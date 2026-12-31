(()=>{var $f="188",ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Jf=0,ah=1,Kf=2;var yo=1,Ka=2,Cr=3,Pr=0,hn=1,Vn=2,Ls=0,bo=1,lh=2,ch=3,hh=4,jf=5;var Ir=100,Qf=101,tp=102,ep=103,np=104,ip=200,sp=201,rp=202,op=203,ap=204,lp=205,cp=206,hp=207,up=208,dp=209,fp=210,pp=211,mp=212,gp=213,_p=214,xp=0,vp=1,yp=2,uh=3,bp=4,Sp=5,Mp=6,wp=7,Tp=0,Ep=1,Ap=2,_i=0,dh=1,fh=2,ph=3,So=4,mh=5,gh=6,_h=7;var Ns=301,ss=302,Mo=303,wo=304,Rp=1000,ja=1001,Cp=1002,Ln=1003,Qa=1004;var xh=1005;var Wn=1006,Pp=1007;var Dr=1008;var ri=1009,Ip=1010,Dp=1011,To=1012,vh=1013,rs=1014,xi=1015,vi=1016,yh=1017,bh=1018,Us=1020,Lp=35902,Np=35899,Up=1021,Op=1022,Fi=1023,Os=1026,Bi=1027,Fp=1028,Sh=1029,Fs=1030,Mh=1031;var wh=1033,tl=33776,el=33777,nl=33778,il=33779,Th=35840,Eh=35841,Ah=35842,Rh=35843,Ch=36196,Ph=37492,Ih=37496,Dh=37488,Lh=37489,sl=37490,Nh=37491,Uh=37808,Oh=37809,Fh=37810,Bh=37811,kh=37812,zh=37813,Gh=37814,Hh=37815,Vh=37816,Wh=37817,Xh=37818,qh=37819,Yh=37820,Zh=37821,$h=36492,Jh=36494,Kh=36495,jh=36283,Qh=36284,rl=36285,tu=36286;var eu=0,Bp=1,Bs="",ol="srgb",nu="srgb-linear",iu="linear",Ce="srgb";var kp=512,zp=513,Gp=514,su=515,Hp=516,Vp=517,ru=518,ou=519;var au="300 es",lu=2000;function z0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var G0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")G0.Float16Array=Float16Array;function H0(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function mo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Wp(){let t=mo("canvas");return t.style.display="block",t}var pf={},Er=null;function cu(...t){let e="THREE."+t.shift();if(Er)Er("log",e,...t);else console.log(e,...t)}function Xp(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function te(...t){t=Xp(t);let e="THREE."+t.shift();if(Er)Er("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Qt(...t){t=Xp(t);let e="THREE."+t.shift();if(Er)Er("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function pi(...t){let e=t.join(" ");if(e in pf)return;pf[e]=!0,te(...t)}function qp(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Yp={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class yi{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mf=1234567,ho=Math.PI/180,Ar=180/Math.PI;function ks(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[t&255]+an[t>>8&255]+an[t>>16&255]+an[t>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[n&63|128]+an[n>>8&255]+"-"+an[n>>16&255]+an[n>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function ae(t,e,n){return Math.max(e,Math.min(n,t))}function hu(t,e){return(t%e+e)%e}function V0(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function W0(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function uo(t,e,n){return(1-n)*t+n*e}function X0(t,e,n,i){return uo(t,e,1-Math.exp(-n*i))}function q0(t,e=1){return e-Math.abs(hu(t,e*2)-e)}function Y0(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function Z0(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function $0(t,e){return t+Math.floor(Math.random()*(e-t+1))}function J0(t,e){return t+Math.random()*(e-t)}function K0(t){return t*(0.5-Math.random())}function j0(t){if(t!==void 0)mf=t;let e=mf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Q0(t){return t*ho}function t_(t){return t*Ar}function e_(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function n_(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function Eo(t){return Math.pow(2,Math.floor(Math.log2(t)))}function i_(t,e,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((e+i)/2),u=o((e+i)/2),f=r((e-i)/2),d=o((e-i)/2),h=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":t.set(a*u,l*f,l*d,a*c);break;case"YZY":t.set(l*d,a*u,l*f,a*c);break;case"ZXZ":t.set(l*f,l*d,a*u,a*c);break;case"XZX":t.set(a*u,l*_,l*h,a*c);break;case"YXY":t.set(l*h,a*u,l*_,a*c);break;case"ZYZ":t.set(l*_,l*h,a*u,a*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uu(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zp(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=uu(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function $p(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=uu(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var du={DEG2RAD:ho,RAD2DEG:Ar,generateUUID:ks,clamp:ae,euclideanModulo:hu,mapLinear:V0,inverseLerp:W0,lerp:uo,damp:X0,pingpong:q0,smoothstep:Y0,smootherstep:Z0,randInt:$0,randFloat:J0,randFloatSpread:K0,seededRandom:j0,degToRad:Q0,radToDeg:t_,isPowerOfTwo:e_,ceilPowerOfTwo:n_,floorPowerOfTwo:Eo,setQuaternionFromProperEuler:i_,normalize:$p,denormalize:Zp};class ht{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _n{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],f=s[r+0],d=s[r+1],h=s[r+2],_=s[r+3];if(u!==_||a!==f||l!==d||c!==h){let b=a*f+l*d+c*h+u*_;if(b<0)f=-f,d=-d,h=-h,_=-_,b=-b;let p=1-o;if(b<0.9995){let g=Math.acos(b),S=Math.sin(g);p=Math.sin(p*g)/S,o=Math.sin(o*g)/S,a=a*p+f*o,l=l*p+d*o,c=c*p+h*o,u=u*p+_*o}else{a=a*p+f*o,l=l*p+d*o,c=c*p+h*o,u=u*p+_*o;let g=1/Math.sqrt(a*a+l*l+c*c+u*u);a*=g,l*=g,c*=g,u*=g}}t[e]=a,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],u=s[r],f=s[r+1],d=s[r+2],h=s[r+3];return t[e]=o*h+c*u+a*d-l*f,t[e+1]=a*h+c*f+l*u-o*d,t[e+2]=l*h+c*d+o*f-a*u,t[e+3]=c*h-o*u-a*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),u=o(s/2),f=a(n/2),d=a(i/2),h=a(s/2);switch(r){case"XYZ":this._x=f*c*u+l*d*h,this._y=l*d*u-f*c*h,this._z=l*c*h+f*d*u,this._w=l*c*u-f*d*h;break;case"YXZ":this._x=f*c*u+l*d*h,this._y=l*d*u-f*c*h,this._z=l*c*h-f*d*u,this._w=l*c*u+f*d*h;break;case"ZXY":this._x=f*c*u-l*d*h,this._y=l*d*u+f*c*h,this._z=l*c*h+f*d*u,this._w=l*c*u-f*d*h;break;case"ZYX":this._x=f*c*u-l*d*h,this._y=l*d*u+f*c*h,this._z=l*c*h-f*d*u,this._w=l*c*u+f*d*h;break;case"YZX":this._x=f*c*u+l*d*h,this._y=l*d*u+f*c*h,this._z=l*c*h-f*d*u,this._w=l*c*u-f*d*h;break;case"XZY":this._x=f*c*u-l*d*h,this._y=l*d*u-f*c*h,this._z=l*c*h+f*d*u,this._w=l*c*u+f*d*h;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10],f=n+o+u;if(f>0){let d=0.5/Math.sqrt(f+1);this._w=0.25/d,this._x=(c-a)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(c-a)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(a+c)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(a+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:l,_w:c}=e;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,o=this.dot(t);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-e;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,e=Math.sin(e*l)/c,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,l=2*(r*i-o*n),c=2*(o*e-s*i),u=2*(s*n-r*e);return this.x=e+a*l+r*u-o*c,this.y=n+a*c+o*l-s*u,this.z=i+a*u+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nc.copy(this).projectOnVector(t),this.sub(Nc)}reflect(t){return this.sub(Nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Nc=new P,gf=new _n;class ie{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l)}set(t,e,n,i,s,r,o,a,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],u=n[7],f=n[2],d=n[5],h=n[8],_=i[0],b=i[3],p=i[6],g=i[1],S=i[4],w=i[7],M=i[2],A=i[5],E=i[8];return s[0]=r*_+o*g+a*M,s[3]=r*b+o*S+a*A,s[6]=r*p+o*w+a*E,s[1]=l*_+c*g+u*M,s[4]=l*b+c*S+u*A,s[7]=l*p+c*w+u*E,s[2]=f*_+d*g+h*M,s[5]=f*b+d*S+h*A,s[8]=f*p+d*w+h*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],u=c*r-o*l,f=o*a-c*s,d=l*s-r*a,h=e*u+n*f+i*d;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/h;return t[0]=u*_,t[1]=(i*l-c*n)*_,t[2]=(o*n-i*r)*_,t[3]=f*_,t[4]=(c*e-i*a)*_,t[5]=(i*s-o*e)*_,t[6]=d*_,t[7]=(n*a-l*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+t,-i*l,i*a,-i*(-l*r+a*o)+o+e,0,0,1),this}scale(t,e){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Uc=new ie,_f=new ie().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),xf=new ie().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function s_(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:_f,fromXYZ:xf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:_f,fromXYZ:xf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var _e=s_();function Oi(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Tr(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var ur;class fu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(ur===void 0)ur=mo("canvas");ur.width=t.width,ur.height=t.height;let i=ur.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Oi(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Oi(e[n]/255)*255);else e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var r_=0;class Ao{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(Oc(i[r].image));else s.push(Oc(i[r]))}else s=Oc(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function Oc(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return fu.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return te("Texture: Unable to serialize Texture."),{}}var o_=0,Fc=new P;class en extends yi{constructor(t=en.DEFAULT_IMAGE,e=en.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=en.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=ks(),this.name="",this.source=new Ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=300;en.DEFAULT_ANISOTROPY=1;class Le{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,o=0.1,a=t.elements,l=a[0],c=a[4],u=a[8],f=a[1],d=a[5],h=a[9],_=a[2],b=a[6],p=a[10];if(Math.abs(c-f)<0.01&&Math.abs(u-_)<0.01&&Math.abs(h-b)<0.01){if(Math.abs(c+f)<0.1&&Math.abs(u+_)<0.1&&Math.abs(h+b)<0.1&&Math.abs(l+d+p-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,w=(d+1)/2,M=(p+1)/2,A=(c+f)/4,E=(u+_)/4,m=(h+b)/4;if(S>w&&S>M)if(S<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(S),i=A/n,s=E/n;else if(w>M)if(w<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(w),n=A/i,s=m/i;else if(M<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(M),n=E/s,i=m/s;return this.set(n,i,s,e),this}let g=Math.sqrt((b-h)*(b-h)+(u-_)*(u-_)+(f-c)*(f-c));if(Math.abs(g)<0.001)g=1;return this.x=(b-h)/g,this.y=(u-_)/g,this.z=(f-c)/g,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pu extends yi{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new en({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=t,a.height=e,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ao(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends pu{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class al extends en{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class mu extends en{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ee{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,o,a,l,c,u,f,d,h,_,b){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l,c,u,f,d,h,_,b)}set(t,e,n,i,s,r,o,a,l,c,u,f,d,h,_,b){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=c,p[10]=u,p[14]=f,p[3]=d,p[7]=h,p[11]=_,p[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/dr.setFromMatrixColumn(t,0).length(),s=1/dr.setFromMatrixColumn(t,1).length(),r=1/dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=r*c,d=r*u,h=o*c,_=o*u;e[0]=a*c,e[4]=-a*u,e[8]=l,e[1]=d+h*l,e[5]=f-_*l,e[9]=-o*a,e[2]=_-f*l,e[6]=h+d*l,e[10]=r*a}else if(t.order==="YXZ"){let f=a*c,d=a*u,h=l*c,_=l*u;e[0]=f+_*o,e[4]=h*o-d,e[8]=r*l,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=d*o-h,e[6]=_+f*o,e[10]=r*a}else if(t.order==="ZXY"){let f=a*c,d=a*u,h=l*c,_=l*u;e[0]=f-_*o,e[4]=-r*u,e[8]=h+d*o,e[1]=d+h*o,e[5]=r*c,e[9]=_-f*o,e[2]=-r*l,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let f=r*c,d=r*u,h=o*c,_=o*u;e[0]=a*c,e[4]=h*l-d,e[8]=f*l+_,e[1]=a*u,e[5]=_*l+f,e[9]=d*l-h,e[2]=-l,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let f=r*a,d=r*l,h=o*a,_=o*l;e[0]=a*c,e[4]=_-f*u,e[8]=h*u+d,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=d*u+h,e[10]=f-_*u}else if(t.order==="XZY"){let f=r*a,d=r*l,h=o*a,_=o*l;e[0]=a*c,e[4]=-u,e[8]=l*c,e[1]=f*u+_,e[5]=r*c,e[9]=d*u-h,e[2]=h*u-d,e[6]=o*c,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a_,t,l_)}lookAt(t,e,n){let i=this.elements;if(In.subVectors(t,e),In.lengthSq()===0)In.z=1;if(In.normalize(),ji.crossVectors(n,In),ji.lengthSq()===0){if(Math.abs(n.z)===1)In.x+=0.0001;else In.z+=0.0001;In.normalize(),ji.crossVectors(n,In)}return ji.normalize(),ba.crossVectors(In,ji),i[0]=ji.x,i[4]=ba.x,i[8]=In.x,i[1]=ji.y,i[5]=ba.y,i[9]=In.y,i[2]=ji.z,i[6]=ba.z,i[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],u=n[5],f=n[9],d=n[13],h=n[2],_=n[6],b=n[10],p=n[14],g=n[3],S=n[7],w=n[11],M=n[15],A=i[0],E=i[4],m=i[8],y=i[12],C=i[1],N=i[5],I=i[9],V=i[13],O=i[2],F=i[6],X=i[10],Q=i[14],k=i[3],et=i[7],G=i[11],Y=i[15];return s[0]=r*A+o*C+a*O+l*k,s[4]=r*E+o*N+a*F+l*et,s[8]=r*m+o*I+a*X+l*G,s[12]=r*y+o*V+a*Q+l*Y,s[1]=c*A+u*C+f*O+d*k,s[5]=c*E+u*N+f*F+d*et,s[9]=c*m+u*I+f*X+d*G,s[13]=c*y+u*V+f*Q+d*Y,s[2]=h*A+_*C+b*O+p*k,s[6]=h*E+_*N+b*F+p*et,s[10]=h*m+_*I+b*X+p*G,s[14]=h*y+_*V+b*Q+p*Y,s[3]=g*A+S*C+w*O+M*k,s[7]=g*E+S*N+w*F+M*et,s[11]=g*m+S*I+w*X+M*G,s[15]=g*y+S*V+w*Q+M*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],l=t[13],c=t[2],u=t[6],f=t[10],d=t[14],h=t[3],_=t[7],b=t[11],p=t[15],g=a*d-l*f,S=o*d-l*u,w=o*f-a*u,M=r*d-l*c,A=r*f-a*c,E=r*u-o*c;return e*(_*g-b*S+p*w)-n*(h*g-b*M+p*A)+i*(h*S-_*M+p*E)-s*(h*w-_*A+b*E)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],a=t[2],l=t[6],c=t[10];return e*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],u=t[9],f=t[10],d=t[11],h=t[12],_=t[13],b=t[14],p=t[15],g=e*o-n*r,S=e*a-i*r,w=e*l-s*r,M=n*a-i*o,A=n*l-s*o,E=i*l-s*a,m=c*_-u*h,y=c*b-f*h,C=c*p-d*h,N=u*b-f*_,I=u*p-d*_,V=f*p-d*b,O=g*V-S*I+w*N+M*C-A*y+E*m;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/O;return t[0]=(o*V-a*I+l*N)*F,t[1]=(i*I-n*V-s*N)*F,t[2]=(_*E-b*A+p*M)*F,t[3]=(f*A-u*E-d*M)*F,t[4]=(a*C-r*V-l*y)*F,t[5]=(e*V-i*C+s*y)*F,t[6]=(b*w-h*E-p*S)*F,t[7]=(c*E-f*w+d*S)*F,t[8]=(r*I-o*C+l*m)*F,t[9]=(n*C-e*I-s*m)*F,t[10]=(h*A-_*w+p*g)*F,t[11]=(u*w-c*A-d*g)*F,t[12]=(o*y-r*N-a*m)*F,t[13]=(e*N-n*y+i*m)*F,t[14]=(_*S-h*M-b*g)*F,t[15]=(c*M-u*S+f*g)*F,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,l=s+s,c=r+r,u=o+o,f=s*l,d=s*c,h=s*u,_=r*c,b=r*u,p=o*u,g=a*l,S=a*c,w=a*u,{x:M,y:A,z:E}=n;return i[0]=(1-(_+p))*M,i[1]=(d+w)*M,i[2]=(h-S)*M,i[3]=0,i[4]=(d-w)*A,i[5]=(1-(f+p))*A,i[6]=(b+g)*A,i[7]=0,i[8]=(h+S)*E,i[9]=(b-g)*E,i[10]=(1-(f+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=dr.set(i[0],i[1],i[2]).length(),o=dr.set(i[4],i[5],i[6]).length(),a=dr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;ei.copy(this);let l=1/r,c=1/o,u=1/a;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=c,ei.elements[5]*=c,ei.elements[6]*=c,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,e.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),h,_;if(a)h=s/(r-s),_=r*s/(r-s);else if(o===2000)h=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===2001)h=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),h,_;if(a)h=1/(r-s),_=r/(r-s);else if(o===2000)h=-2/(r-s),_=-(r+s)/(r-s);else if(o===2001)h=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=h,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var dr=new P,ei=new Ee,a_=new P(0,0,0),l_=new P(1,1,1),ji=new P,ba=new P,In=new P,vf=new Ee,yf=new _n;class gi{constructor(t=0,e=0,n=0,i=gi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":if(this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ae(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,d),this._z=Math.atan2(a,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(f,d),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ae(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(o,d);break;case"XZY":if(this._z=Math.asin(-ae(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return vf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yf.setFromEuler(this),this.setFromQuaternion(yf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gi.DEFAULT_ORDER="XYZ";class ll{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var c_=0,bf=new P,fr=new _n,Pi=new Ee,Sa=new P,io=new P,h_=new P,u_=new _n,Sf=new P(1,0,0),Mf=new P(0,1,0),wf=new P(0,0,1),Tf={type:"added"},d_={type:"removed"},pr={type:"childadded",child:null},Bc={type:"childremoved",child:null},kc=!0,zc=!0;class gn extends yi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();let t=new P,e=new gi,n=new _n,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ie}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=kc,this.matrixWorldAutoUpdate=zc,this.matrixWorldNeedsUpdate=!1,this.layers=new ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.multiply(fr),this}rotateOnWorldAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.premultiply(fr),this}rotateX(t){return this.rotateOnAxis(Sf,t)}rotateY(t){return this.rotateOnAxis(Mf,t)}rotateZ(t){return this.rotateOnAxis(wf,t)}translateOnAxis(t,e){return bf.copy(t).applyQuaternion(this.quaternion),this.position.add(bf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sf,t)}translateY(t){return this.translateOnAxis(Mf,t)}translateZ(t){return this.translateOnAxis(wf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Sa.copy(t);else Sa.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Pi.lookAt(io,Sa,this.up);else Pi.lookAt(Sa,io,this.up);if(this.quaternion.setFromRotationMatrix(Pi),i)Pi.extractRotation(i.matrixWorld),fr.setFromRotationMatrix(Pi),this.quaternion.premultiply(fr.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Qt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tf),pr.child=t,this.dispatchEvent(pr),pr.child=null;else Qt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(d_),Bc.child=t,this.dispatchEvent(Bc),Bc.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld);return t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tf),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,h_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,u_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let u=a[l];s(t.shapes,u)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),l=r(t.textures),c=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),h=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(f.length>0)n.skeletons=f;if(d.length>0)n.animations=d;if(h.length>0)n.nodes=h}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zc=t}}gn.DEFAULT_UP=new P(0,1,0);class me extends gn{constructor(){super();this.isGroup=!0,this.type="Group"}}var f_={type:"move"};class Ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let _ of t.hand.values()){let b=e.getJointPose(_,n),p=this._getHandJoint(l,_);if(b!==null)p.matrix.fromArray(b.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=b.radius;p.visible=b!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=0.02,h=0.005;if(l.inputState.pinching&&f>d+h)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&f<=d-h)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(f_)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var Jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function Gc(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class he{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=_e.workingColorSpace){if(t=hu(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Gc(r,s,t+0.3333333333333333),this.g=Gc(r,s,t),this.b=Gc(r,s,t-0.3333333333333333)}return _e.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)te("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=Jp[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else te("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return _e.workingToColorSpace(ln.copy(this),t),Math.round(ae(ln.r*255,0,255))*65536+Math.round(ae(ln.g*255,0,255))*256+Math.round(ae(ln.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(ln.copy(this),e);let{r:n,g:i,b:s}=ln,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let u=r-o;switch(l=c<=0.5?u/(r+o):u/(2-r-o),r){case n:a=(i-s)/u+(i<s?6:0);break;case i:a=(s-n)/u+2;break;case s:a=(n-i)/u+4;break}a/=6}return t.h=a,t.s=l,t.l=c,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t="srgb"){_e.workingToColorSpace(ln.copy(this),t);let{r:e,g:n,b:i}=ln;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(ni),t.getHSL(Ts),ni.s===0)ni.h=Ts.h;if(Ts.s===0)Ts.h=ni.h;let n=uo(ni.h,Ts.h,e),i=uo(ni.s,Ts.s,e),s=uo(ni.l,Ts.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var ln=new he;he.NAMES=Jp;class Lr extends gn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var ii=new P,Ii=new P,Hc=new P,Di=new P,mr=new P,gr=new P,Ef=new P,Vc=new P,Wc=new P,Xc=new P,qc=new Le,Yc=new Le,Zc=new Le;class Ui{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ii.subVectors(t,e),i.cross(ii);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ii.subVectors(i,e),Ii.subVectors(n,e),Hc.subVectors(t,e);let r=ii.dot(ii),o=ii.dot(Ii),a=ii.dot(Hc),l=Ii.dot(Ii),c=Ii.dot(Hc),u=r*l-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*a-o*c)*f,h=(r*c-o*a)*f;return s.set(1-d-h,h,d)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Di)===null)return!1;return Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,Di)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Di.x),a.addScaledVector(r,Di.y),a.addScaledVector(o,Di.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return qc.setScalar(0),Yc.setScalar(0),Zc.setScalar(0),qc.fromBufferAttribute(t,e),Yc.fromBufferAttribute(t,n),Zc.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(qc,s.x),r.addScaledVector(Yc,s.y),r.addScaledVector(Zc,s.z),r}static isFrontFacing(t,e,n,i){return ii.subVectors(n,e),Ii.subVectors(t,e),ii.cross(Ii).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ii.cross(Ii).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Ui.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ui.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Ui.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Ui.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ui.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;mr.subVectors(i,n),gr.subVectors(s,n),Vc.subVectors(t,n);let a=mr.dot(Vc),l=gr.dot(Vc);if(a<=0&&l<=0)return e.copy(n);Wc.subVectors(t,i);let c=mr.dot(Wc),u=gr.dot(Wc);if(c>=0&&u<=c)return e.copy(i);let f=a*u-c*l;if(f<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),e.copy(n).addScaledVector(mr,r);Xc.subVectors(t,s);let d=mr.dot(Xc),h=gr.dot(Xc);if(h>=0&&d<=h)return e.copy(s);let _=d*l-a*h;if(_<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(gr,o);let b=c*h-d*u;if(b<=0&&u-c>=0&&d-h>=0)return Ef.subVectors(s,i),o=(u-c)/(u-c+(d-h)),e.copy(i).addScaledVector(Ef,o);let p=1/(b+_+f);return r=_*p,o=f*p,e.copy(n).addScaledVector(mr,r).addScaledVector(gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ki{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,si);else si.fromBufferAttribute(s,r);si.applyMatrix4(t.matrixWorld),this.expandByPoint(si)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Ma.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Ma.copy(n.boundingBox)}Ma.applyMatrix4(t.matrixWorld),this.union(Ma)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(so),wa.subVectors(this.max,so),_r.subVectors(t.a,so),xr.subVectors(t.b,so),vr.subVectors(t.c,so),!$c(p_,_r,xr,vr,wa))return!1;Qi.subVectors(xr,_r),ts.subVectors(vr,xr),Es.subVectors(_r,vr);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-Es.z,Es.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,Es.z,0,-Es.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-Es.y,Es.x,0];if(!$c(e,_r,xr,vr,wa))return!1;return Ta.crossVectors(Qi,ts),e=[Ta.x,Ta.y,Ta.z],$c(e,_r,xr,vr,wa)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(si).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Li=[new P,new P,new P,new P,new P,new P,new P,new P],si=new P,Ma=new ki,_r=new P,xr=new P,vr=new P,Qi=new P,ts=new P,Es=new P,so=new P,wa=new P,Ta=new P,As=new P,p_=[1,0,0,0,1,0,0,0,1];function $c(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){As.fromArray(t,r);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=e.dot(As),c=n.dot(As),u=i.dot(As);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var He=new P,Ea=new ht,m_=0;class mi extends yi{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:m_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?uu(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$p(t,this.array)}}class cl extends mi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class hl extends mi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class De extends mi{constructor(t,e,n){super(new Float32Array(t),e,n)}}var g_=new ki,ro=new P,Jc=new P;class zs{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else g_.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let e=ro.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(ro,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(Jc)),this.expandByPoint(ro.copy(t.center).sub(Jc));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var __=0,Gn=new Ee,Kc=new gn,yr=new P,Dn=new ki,oo=new ki,di=new P,Aa=new P,Ra=new P;class Sn extends yi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((z0(t))?hl:cl)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ie().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Kc.lookAt(t),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new ki;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Dn.setFromBufferAttribute(s),this.morphTargetsRelative)Aa.addVectors(this.boundingBox.min,Dn.min),Ra.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Aa),this.boundingBox.expandByPoint(Ra);else this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new zs;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(oo.setFromBufferAttribute(o),this.morphTargetsRelative)Aa.addVectors(Dn.min,oo.min),Ra.addVectors(Dn.max,oo.max),Dn.expandByPoint(Aa),Dn.expandByPoint(Ra);else Dn.expandByPoint(oo.min),Dn.expandByPoint(oo.max)}Dn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)di.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(di));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(di.fromBufferAttribute(o,l),a)yr.fromBufferAttribute(t,l),di.add(yr);i=Math.max(i,n.distanceToSquared(di))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new mi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let y=0;y<n.count;y++)o[y]=new P,a[y]=new P;let c=new P,u=new P,f=new P,d=new ht,h=new ht,_=new ht,b=new P,p=new P;function g(y,C,N){l[y]=l[C]=l[N]=1,c.fromBufferAttribute(n,y),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,N),d.fromBufferAttribute(s,y),h.fromBufferAttribute(s,C),_.fromBufferAttribute(s,N),u.sub(c),f.sub(c),h.sub(d),_.sub(d);let I=1/(h.x*_.y-_.x*h.y);if(!isFinite(I))return;b.copy(u).multiplyScalar(_.y).addScaledVector(f,-h.y).multiplyScalar(I),p.copy(f).multiplyScalar(h.x).addScaledVector(u,-_.x).multiplyScalar(I),o[y].add(b),o[C].add(b),o[N].add(b),a[y].add(p),a[C].add(p),a[N].add(p)}let S=this.groups;if(S.length===0)S=[{start:0,count:t.count}];for(let y=0,C=S.length;y<C;++y){let N=S[y],{start:I,count:V}=N;for(let O=I,F=Math.min(t.count,I+V);O<F;O+=3)g(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new P,M=new P,A=new P,E=new P;function m(y){A.fromBufferAttribute(i,y),E.copy(A);let C=o[y];if(w.copy(C),w.sub(A.multiplyScalar(A.dot(C))).normalize(),w.lengthSq()===0){if(Math.abs(E.x)<0.9)w.set(1,0,0);else w.set(0,1,0);w.crossVectors(E,w).normalize()}M.crossVectors(E,C);let I=M.dot(a[y])<0?-1:1;r.setXYZW(y,w.x,w.y,w.z,I)}for(let y=0,C=n.count;y<C;++y)if(l[y])m(y);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new mi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new P,s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let h=t.getX(f+0),_=t.getX(f+1),b=t.getX(f+2);i.fromBufferAttribute(e,h),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),o.fromBufferAttribute(n,h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),o.add(c),a.add(c),l.add(c),n.setXYZ(h,o.x,o.y,o.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)di.fromBufferAttribute(t,e),di.normalize(),t.setXYZ(e,di.x,di.y,di.z)}toNonIndexed(){function t(o,a){let{array:l,itemSize:c,normalized:u}=o,f=new l.constructor(a.length*c),d=0,h=0;for(let _=0,b=a.length;_<b;_++){if(o.isInterleavedBufferAttribute)d=a[_]*o.data.stride+o.offset;else d=a[_]*c;for(let p=0;p<c;p++)f[h++]=l[d++]}return new mi(f,c,u)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Sn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=t(a,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let f=l[c],d=t(f,n);a.push(d)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)t[l]=a[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];c.push(d.toJSON(t.data))}if(c.length>0)i[a]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere=o.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],u=s[l];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var jc=new P,x_=new P,v_=new ie;class Hn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=jc.subVectors(n,e).cross(x_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(jc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||v_.getNormalMatrix(t),i=this.coplanarPoint(jc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var y_=0;class os extends yi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new he().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new Hn().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ht().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Ni=new P,Qc=new P,Ca=new P,Pa=new P;class Co{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){Qc.copy(t).add(e).multiplyScalar(0.5),Ca.copy(e).sub(t).normalize(),Pa.copy(this.origin).sub(Qc);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(Ca),o=Pa.dot(this.direction),a=-Pa.dot(Ca),l=Pa.lengthSq(),c=Math.abs(1-r*r),u,f,d,h;if(c>0)if(u=r*a-o,f=r*o-a,h=s*c,u>=0)if(f>=-h)if(f<=h){let _=1/c;u*=_,f*=_,d=u*(u+r*f+2*o)+f*(r*u+f+2*a)+l}else f=s,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*a)+l;else f=-s,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*a)+l;else if(f<=-h)u=Math.max(0,-(-r*s+o)),f=u>0?-s:Math.min(Math.max(-s,-a),s),d=-u*u+f*(f+2*a)+l;else if(f<=h)u=0,f=Math.min(Math.max(-s,-a),s),d=f*(f+2*a)+l;else u=Math.max(0,-(r*s+o)),f=u>0?s:Math.min(Math.max(-s,-a),s),d=-u*u+f*(f+2*a)+l;else f=r>0?-s:s,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(Qc).addScaledVector(Ca,f);return d}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);let n=Ni.dot(this.direction),i=Ni.dot(Ni)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;if(l>=0)n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l;else n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l;if(c>=0)s=(t.min.y-f.y)*c,r=(t.max.y-f.y)*c;else s=(t.max.y-f.y)*c,r=(t.min.y-f.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)o=(t.min.z-f.z)*u,a=(t.max.z-f.z)*u;else o=(t.max.z-f.z)*u,a=(t.min.z-f.z)*u;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,u=t.x-r.x,f=t.y-r.y,d=t.z-r.z,h=e.x-r.x,_=e.y-r.y,b=e.z-r.z,p=n.x-r.x,g=n.y-r.y,S=n.z-r.z,w=Math.abs(a),M=Math.abs(l),A=Math.abs(c),E,m,y,C,N,I,V,O,F,X,Q,k;if(w>=M&&w>=A)if(y=a,I=u,F=h,k=p,a>=0)E=l,m=c,C=f,N=d,V=_,O=b,X=g,Q=S;else E=c,m=l,C=d,N=f,V=b,O=_,X=S,Q=g;else if(M>=A)if(y=l,I=f,F=_,k=g,l>=0)E=c,m=a,C=d,N=u,V=b,O=h,X=S,Q=p;else E=a,m=c,C=u,N=d,V=h,O=b,X=p,Q=S;else if(y=c,I=d,F=b,k=S,c>=0)E=a,m=l,C=u,N=f,V=h,O=_,X=p,Q=g;else E=l,m=a,C=f,N=u,V=_,O=h,X=g,Q=p;if(y===0)return null;let et=E/y,G=m/y,Y=1/y,Tt=C-et*I,Mt=N-G*I,K=V-et*F,lt=O-G*F,Dt=X-et*k,ct=Q-G*k,ut=Dt*lt-ct*K,dt=Tt*ct-Mt*Dt,Kt=K*Mt-lt*Tt;if(i){if(ut<0||dt<0||Kt<0)return null}else if((ut<0||dt<0||Kt<0)&&(ut>0||dt>0||Kt>0))return null;let kt=ut+dt+Kt;if(kt===0)return null;let Ot=Y*(ut*I+dt*F+Kt*k);if(kt>0?Ot<0:Ot>0)return null;return this.at(Ot/kt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gs extends os{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Af=new Ee,Rs=new Co,Ia=new zs,Rf=new P,Da=new P,La=new P,Na=new P,Cf=new P,Pf=new P,If=new P,Ua=new ht,Oa=new ht,Fa=new ht,th=new Le,Ba=new Le,Df=new P,ka=new P;class Fe extends gn{constructor(t=new Sn,e=new Gs){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ba.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=a[l];if(u===0)continue;if(th.fromBufferAttribute(r[l],e),o)Ba.addScaledVector(th,u);else Ba.addScaledVector(th.sub(n),u)}n.add(Ba)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Rs.copy(t.ray).recast(t.near),Ia.containsPoint(Rs.origin)===!1){if(Rs.intersectSphere(Ia,Rf)===null)return;if(Rs.origin.distanceToSquared(Rf)>(t.far-t.near)**2)return}if(Af.copy(s).invert(),Rs.copy(t.ray).applyMatrix4(Af),n.boundingBox!==null){if(Rs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Rs)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:f,drawRange:d}=s;if(o!==null)if(Array.isArray(r))for(let h=0,_=f.length;h<_;h++){let b=f[h],p=r[b.materialIndex],g=Math.max(b.start,d.start),S=Math.min(o.count,Math.min(b.start+b.count,d.start+d.count));for(let w=g,M=S;w<M;w+=3){let A=o.getX(w),E=o.getX(w+1),m=o.getX(w+2);if(i=za(this,p,t,n,l,c,u,A,E,m),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let h=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let b=h,p=_;b<p;b+=3){let g=o.getX(b),S=o.getX(b+1),w=o.getX(b+2);if(i=za(this,r,t,n,l,c,u,g,S,w),i)i.faceIndex=Math.floor(b/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let h=0,_=f.length;h<_;h++){let b=f[h],p=r[b.materialIndex],g=Math.max(b.start,d.start),S=Math.min(a.count,Math.min(b.start+b.count,d.start+d.count));for(let w=g,M=S;w<M;w+=3){let A=w,E=w+1,m=w+2;if(i=za(this,p,t,n,l,c,u,A,E,m),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let h=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let b=h,p=_;b<p;b+=3){let g=b,S=b+1,w=b+2;if(i=za(this,r,t,n,l,c,u,g,S,w),i)i.faceIndex=Math.floor(b/3),e.push(i)}}}}function b_(t,e,n,i,s,r,o,a){let l;if(e.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,e.side===0,a);if(l===null)return null;ka.copy(a),ka.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(ka);if(c<n.near||c>n.far)return null;return{distance:c,point:ka.clone(),object:t}}function za(t,e,n,i,s,r,o,a,l,c){t.getVertexAttribute("position",a,Da),t.getVertexAttribute("position",l,La),t.getVertexAttribute("position",c,Na);let u=b_(t,e,n,i,Da,La,Na,Df);if(u){let f=new P;if(Ui.getBarycoord(Df,Da,La,Na,f),s)t.getVertexAttribute("uv",a,Ua),t.getVertexAttribute("uv",l,Oa),t.getVertexAttribute("uv",c,Fa),u.uv=new ht().addScaledVector(Ua,f.x).addScaledVector(Oa,f.y).addScaledVector(Fa,f.z);if(r)t.getVertexAttribute("uv1",a,Ua),t.getVertexAttribute("uv1",l,Oa),t.getVertexAttribute("uv1",c,Fa),u.uv1=new ht().addScaledVector(Ua,f.x).addScaledVector(Oa,f.y).addScaledVector(Fa,f.z);if(o){if(t.getVertexAttribute("normal",a,Cf),t.getVertexAttribute("normal",l,Pf),t.getVertexAttribute("normal",c,If),u.normal=new P().addScaledVector(Cf,f.x).addScaledVector(Pf,f.y).addScaledVector(If,f.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let d={a,b:l,c,normal:new P,materialIndex:0};Ui.getNormal(Da,La,Na,d.normal),u.face=d,u.barycoord=f}return u}class ul extends en{constructor(t=null,e=1,n=1,i,s,r,o,a,l=1003,c=1003,u,f){super(null,r,o,a,l,c,i,s,u,f);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $a extends mi{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var br=new Ee,Lf=new Ee,Ga=[],Nf=new ki,S_=new Ee,ao=new Fe,lo=new zs;class dl extends Fe{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new $a(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,S_)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new ki;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),Nf.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(Nf)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new zs;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),lo.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(lo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(lo.copy(this.boundingSphere),lo.applyMatrix4(n),t.ray.intersectsSphere(lo)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,br),Lf.multiplyMatrices(n,br),ao.matrixWorld=Lf,ao.raycast(t,Ga);for(let r=0,o=Ga.length;r<o;r++){let a=Ga[r];a.instanceId=s,a.object=this,e.push(a)}Ga.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new $a(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new ul(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*t;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Cs=new zs,M_=new ht(0.5,0.5),Ha=new P;class Is{constructor(t=new Hn,e=new Hn,n=new Hn,i=new Hn,s=new Hn,r=new Hn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],f=s[6],d=s[7],h=s[8],_=s[9],b=s[10],p=s[11],g=s[12],S=s[13],w=s[14],M=s[15];if(i[0].setComponents(l-r,d-c,p-h,M-g).normalize(),i[1].setComponents(l+r,d+c,p+h,M+g).normalize(),i[2].setComponents(l+o,d+u,p+_,M+S).normalize(),i[3].setComponents(l-o,d-u,p-_,M-S).normalize(),n)i[4].setComponents(a,f,b,w).normalize(),i[5].setComponents(l-a,d-f,p-b,M-w).normalize();else if(i[4].setComponents(l-a,d-f,p-b,M-w).normalize(),e===2000)i[5].setComponents(l+a,d+f,p+b,M+w).normalize();else if(e===2001)i[5].setComponents(a,f,b,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=M_.distanceTo(t.center);return Cs.radius=0.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ha.x=i.normal.x>0?t.max.x:t.min.x,Ha.y=i.normal.y>0?t.max.y:t.min.y,Ha.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Uf=new Ee;class fl{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Uf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Is;n[i].setFromProjectionMatrix(Uf,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Is;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new fl().copy(this)}}class pl extends en{constructor(t=[],e=301,n,i,s,r,o,a,l,c){super(t,e,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ml extends en{constructor(t,e,n,i,s,r,o,a,l){super(t,e,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class as extends en{constructor(t,e,n=1014,i,s,r,o=1003,a=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ao(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class gl extends as{constructor(t,e=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,o,a,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class _l extends en{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class qn extends Sn{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],u=[],f=0,d=0;h("z","y","x",-1,-1,n,e,t,r,s,0),h("z","y","x",1,-1,n,e,-t,r,s,1),h("x","z","y",1,1,t,n,e,i,r,2),h("x","z","y",1,-1,t,n,-e,i,r,3),h("x","y","z",1,-1,t,e,n,i,s,4),h("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(u,2));function h(_,b,p,g,S,w,M,A,E,m,y){let C=w/E,N=M/m,I=w/2,V=M/2,O=A/2,F=E+1,X=m+1,Q=0,k=0,et=new P;for(let G=0;G<X;G++){let Y=G*N-V;for(let Tt=0;Tt<F;Tt++){let Mt=Tt*C-I;et[_]=Mt*g,et[b]=Y*S,et[p]=O,l.push(et.x,et.y,et.z),et[_]=0,et[b]=0,et[p]=A>0?1:-1,c.push(et.x,et.y,et.z),u.push(Tt/E),u.push(1-G/m),Q+=1}}for(let G=0;G<m;G++)for(let Y=0;Y<E;Y++){let Tt=f+Y+F*G,Mt=f+Y+F*(G+1),K=f+(Y+1)+F*(G+1),lt=f+(Y+1)+F*G;a.push(Tt,Mt,lt),a.push(Mt,K,lt),k+=6}o.addGroup(d,k,y),d+=k,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Nr extends Sn{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],f=[],d=[],h=0,_=[],b=n/2,p=0;if(g(),r===!1){if(t>0)S(!0);if(e>0)S(!1)}this.setIndex(c),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(d,2));function g(){let w=new P,M=new P,A=0,E=(e-t)/n;for(let m=0;m<=s;m++){let y=[],C=m/s,N=C*(e-t)+t;for(let I=0;I<=i;I++){let V=I/i,O=V*a+o,F=Math.sin(O),X=Math.cos(O);M.x=N*F,M.y=-C*n+b,M.z=N*X,u.push(M.x,M.y,M.z),w.set(F,E,X).normalize(),f.push(w.x,w.y,w.z),d.push(V,1-C),y.push(h++)}_.push(y)}for(let m=0;m<i;m++)for(let y=0;y<s;y++){let C=_[y][m],N=_[y+1][m],I=_[y+1][m+1],V=_[y][m+1];if(t>0||y!==0)c.push(C,N,V),A+=3;if(e>0||y!==s-1)c.push(N,I,V),A+=3}l.addGroup(p,A,0),p+=A}function S(w){let M=h,A=new ht,E=new P,m=0,y=w===!0?t:e,C=w===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,b*C,0),f.push(0,C,0),d.push(0.5,0.5),h++;let N=h;for(let I=0;I<=i;I++){let O=I/i*a+o,F=Math.cos(O),X=Math.sin(O);E.x=y*X,E.y=b*C,E.z=y*F,u.push(E.x,E.y,E.z),f.push(0,C,0),A.x=F*0.5+0.5,A.y=X*0.5*C+0.5,d.push(A.x,A.y),h++}for(let I=0;I<i;I++){let V=M+I,O=N+I;if(w===!0)c.push(O,O+1,V);else c.push(O+1,O,V);m+=3}l.addGroup(p,m,w===!0?1:2),p+=m}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],f=n[i+1]-c,d=(r-c)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new ht:new P);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],s=[],r=[],o=new P,a=new Ee;for(let d=0;d<=t;d++){let h=d/t;i[d]=this.getTangentAt(h,new P)}s[0]=new P,r[0]=new P;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(u<=l)l=u,n.set(0,1,0);if(f<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let h=Math.acos(ae(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(o,h))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(ae(s[0].dot(s[t]),-1,1));if(d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0)d=-d;for(let h=1;h<=t;h++)s[h].applyMatrix4(a.makeRotationAxis(i[h],d*h)),r[h].crossVectors(i[h],s[h])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Po extends Yn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new ht){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=a-this.aX,d=l-this.aY;a=f*c-d*u+this.aX,l=f*u+d*c+this.aY}return n.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class gu extends Po{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function _u(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,s(o,a,d,h)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var Of=new P,Ff=new P,eh=new _u,nh=new _u,ih=new _u;class Mn extends Yn{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else Ff.subVectors(i[0],i[1]).add(i[0]),l=Ff;let u=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else Of.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Of;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?0.5:0.25,h=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(c),d);if(_<0.0001)_=1;if(h<0.0001)h=_;if(b<0.0001)b=_;eh.initNonuniformCatmullRom(l.x,u.x,f.x,c.x,h,_,b),nh.initNonuniformCatmullRom(l.y,u.y,f.y,c.y,h,_,b),ih.initNonuniformCatmullRom(l.z,u.z,f.z,c.z,h,_,b)}else if(this.curveType==="catmullrom")eh.initCatmullRom(l.x,u.x,f.x,c.x,this.tension),nh.initCatmullRom(l.y,u.y,f.y,c.y,this.tension),ih.initCatmullRom(l.z,u.z,f.z,c.z,this.tension);return n.set(eh.calc(a),nh.calc(a),ih.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bf(t,e,n,i,s){let r=(i-e)*0.5,o=(s-n)*0.5,a=t*t,l=t*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*t+n}function w_(t,e){let n=1-t;return n*n*e}function T_(t,e){return 2*(1-t)*t*e}function E_(t,e){return t*t*e}function fo(t,e,n,i){return w_(t,e)+T_(t,n)+E_(t,i)}function A_(t,e){let n=1-t;return n*n*n*e}function R_(t,e){let n=1-t;return 3*n*n*t*e}function C_(t,e){return 3*(1-t)*t*t*e}function P_(t,e){return t*t*t*e}function po(t,e,n,i,s){return A_(t,e)+R_(t,n)+C_(t,i)+P_(t,s)}class xl extends Yn{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(po(t,i.x,s.x,r.x,o.x),po(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xu extends Yn{constructor(t=new P,e=new P,n=new P,i=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(po(t,i.x,s.x,r.x,o.x),po(t,i.y,s.y,r.y,o.y),po(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vl extends Yn{constructor(t=new ht,e=new ht){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yl extends Yn{constructor(t=new P,e=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bl extends Yn{constructor(t=new ht,e=new ht,n=new ht){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(fo(t,i.x,s.x,r.x),fo(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sl extends Yn{constructor(t=new P,e=new P,n=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(fo(t,i.x,s.x,r.x),fo(t,i.y,s.y,r.y),fo(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ml extends Yn{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Bf(o,a.x,l.x,c.x,u.x),Bf(o,a.y,l.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var Ja=Object.freeze({__proto__:null,ArcCurve:gu,CatmullRomCurve3:Mn,CubicBezierCurve:xl,CubicBezierCurve3:xu,EllipseCurve:Po,LineCurve:vl,LineCurve3:yl,QuadraticBezierCurve:bl,QuadraticBezierCurve3:Sl,SplineCurve:Ml});class wl extends Yn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ja[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ja[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class go extends wl{constructor(t){super();if(this.type="Path",this.currentPoint=new ht,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new vl(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new bl(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let o=new xl(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ml(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+o,e+a,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,o,a),this}absellipse(t,e,n,i,s,r,o,a){let l=new Po(t,e,n,i,s,r,o,a);if(this.curves.length>0){let u=l.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ls extends go{constructor(t){super(t);this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new go().fromJSON(i))}return this}}function I_(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=Kp(t,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i)r=O_(t,e,r,n);if(t.length>80*n){a=t[0],l=t[1];let u=a,f=l;for(let d=n;d<s;d+=n){let h=t[d],_=t[d+1];if(h<a)a=h;if(_<l)l=_;if(h>u)u=h;if(_>f)f=_}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return _o(r,o,n,a,l,c,0),o}function Kp(t,e,n,i,s){let r;if(s===Y_(t,e,n,i)>0)for(let o=e;o<n;o+=i)r=kf(o/i|0,t[o],t[o+1],r);else for(let o=n-i;o>=e;o-=i)r=kf(o/i|0,t[o],t[o+1],r);if(r&&Rr(r,r.next))vo(r),r=r.next;return r}function Ds(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(Rr(n,n.next)||Ue(n.prev,n,n.next)===0)){if(vo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function _o(t,e,n,i,s,r,o){if(!t)return;if(!o&&r)G_(t,i,s,r);let a=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?L_(t,i,s,r):D_(t)){e.push(l.i,t.i,c.i),vo(t),t=c.next,a=c.next;continue}if(t=c,t===a){if(!o)_o(Ds(t),e,n,i,s,r,1);else if(o===1)t=N_(Ds(t),e),_o(t,e,n,i,s,r,2);else if(o===2)U_(t,e,n,i,s,r);break}}}function D_(t){let e=t.prev,n=t,i=t.next;if(Ue(e,n,i)>=0)return!1;let s=e.x,r=n.x,o=i.x,a=e.y,l=n.y,c=i.y,u=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),h=Math.max(a,l,c),_=i.next;while(_!==e){if(_.x>=u&&_.x<=d&&_.y>=f&&_.y<=h&&co(s,a,r,l,o,c,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function L_(t,e,n,i){let s=t.prev,r=t,o=t.next;if(Ue(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,d=o.y,h=Math.min(a,l,c),_=Math.min(u,f,d),b=Math.max(a,l,c),p=Math.max(u,f,d),g=rh(h,_,e,n,i),S=rh(b,p,e,n,i),{prevZ:w,nextZ:M}=t;while(w&&w.z>=g&&M&&M.z<=S){if(w.x>=h&&w.x<=b&&w.y>=_&&w.y<=p&&w!==s&&w!==o&&co(a,u,l,f,c,d,w.x,w.y)&&Ue(w.prev,w,w.next)>=0)return!1;if(w=w.prevZ,M.x>=h&&M.x<=b&&M.y>=_&&M.y<=p&&M!==s&&M!==o&&co(a,u,l,f,c,d,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(w&&w.z>=g){if(w.x>=h&&w.x<=b&&w.y>=_&&w.y<=p&&w!==s&&w!==o&&co(a,u,l,f,c,d,w.x,w.y)&&Ue(w.prev,w,w.next)>=0)return!1;w=w.prevZ}while(M&&M.z<=S){if(M.x>=h&&M.x<=b&&M.y>=_&&M.y<=p&&M!==s&&M!==o&&co(a,u,l,f,c,d,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function N_(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!Rr(i,s)&&Qp(i,n,n.next,s)&&xo(i,s)&&xo(s,i))e.push(i.i,n.i,s.i),vo(n),vo(n.next),n=t=s;n=n.next}while(n!==t);return Ds(n)}function U_(t,e,n,i,s,r){let o=t;do{let a=o.next.next;while(a!==o.prev){if(o.i!==a.i&&W_(o,a)){let l=tm(o,a);o=Ds(o,o.next),l=Ds(l,l.next),_o(o,e,n,i,s,r,0),_o(l,e,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==t)}function O_(t,e,n,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:t.length,c=Kp(t,a,l,i,!1);if(c===c.next)c.steiner=!0;s.push(V_(c))}s.sort(F_);for(let r=0;r<s.length;r++)n=B_(s[r],n);return n}function F_(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function B_(t,e){let n=k_(t,e);if(!n)return e;let i=tm(n,t);return Ds(i,i.next),Ds(n,n.next)}function k_(t,e){let n=e,{x:i,y:s}=t,r=-1/0,o;if(Rr(t,n))return n;do{if(Rr(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let f=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>r){if(r=f,o=n.x<n.next.x?n:n.next,f===i)return o}}n=n.next}while(n!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&jp(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let f=Math.abs(s-n.y)/(i-n.x);if(xo(n,t)&&(f<u||f===u&&(n.x>o.x||n.x===o.x&&z_(o,n))))o=n,u=f}n=n.next}while(n!==a);return o}function z_(t,e){return Ue(t.prev,t,e.prev)<0&&Ue(e.next,t,t.next)<0}function G_(t,e,n,i){let s=t;do{if(s.z===0)s.z=rh(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,H_(s)}function H_(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let o=i,a=0;for(let c=0;c<n;c++)if(a++,o=o.nextZ,!o)break;let l=n;while(a>0||l>0&&o){if(a!==0&&(l===0||!o||i.z<=o.z))s=i,i=i.nextZ,a--;else s=o,o=o.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=o}r.nextZ=null,n*=2}while(e>1);return t}function rh(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function V_(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function jp(t,e,n,i,s,r,o,a){return(s-o)*(e-a)>=(t-o)*(r-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function co(t,e,n,i,s,r,o,a){return!(t===o&&e===a)&&jp(t,e,n,i,s,r,o,a)}function W_(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!X_(t,e)&&(xo(t,e)&&xo(e,t)&&q_(t,e)&&(Ue(t.prev,t,e.prev)||Ue(t,e.prev,e))||Rr(t,e)&&Ue(t.prev,t,t.next)>0&&Ue(e.prev,e,e.next)>0)}function Ue(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Rr(t,e){return t.x===e.x&&t.y===e.y}function Qp(t,e,n,i){let s=Wa(Ue(t,e,n)),r=Wa(Ue(t,e,i)),o=Wa(Ue(n,i,t)),a=Wa(Ue(n,i,e));if(s!==r&&o!==a)return!0;if(s===0&&Va(t,n,e))return!0;if(r===0&&Va(t,i,e))return!0;if(o===0&&Va(n,t,i))return!0;if(a===0&&Va(n,e,i))return!0;return!1}function Va(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Wa(t){return t>0?1:t<0?-1:0}function X_(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Qp(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function xo(t,e){return Ue(t.prev,t,t.next)<0?Ue(t,e,t.next)>=0&&Ue(t,t.prev,e)>=0:Ue(t,e,t.prev)<0||Ue(t,t.next,e)<0}function q_(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function tm(t,e){let n=oh(t.i,t.x,t.y),i=oh(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function kf(t,e,n,i){let s=oh(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function vo(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function oh(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Y_(t,e,n,i){let s=0;for(let r=e,o=n-i;r<n;r+=i)s+=(t[o]-t[r])*(t[r+1]+t[o+1]),o=r;return s}class em{static triangulate(t,e,n=2){return I_(t,e,n)}}class Ps{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return Ps.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];zf(t),Gf(n,t);let r=t.length;e.forEach(zf);for(let a=0;a<e.length;a++)i.push(r),r+=e[a].length,Gf(n,e[a]);let o=em.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}}function zf(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function Gf(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Tl extends Sn{constructor(t=new ls([new ht(0.5,0.5),new ht(-0.5,0.5),new ht(-0.5,-0.5),new ht(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];r(l)}this.setAttribute("position",new De(i,3)),this.setAttribute("uv",new De(s,2)),this.computeVertexNormals();function r(o){let a=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:0.2,h=e.bevelSize!==void 0?e.bevelSize:d-0.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,b=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:Z_,S,w=!1,M,A,E,m;if(p){S=p.getSpacedPoints(c),w=!0,f=!1;let tt=p.isCatmullRomCurve3?p.closed:!1;M=p.computeFrenetFrames(c,tt),A=new P,E=new P,m=new P}if(!f)b=0,d=0,h=0,_=0;let y=o.extractPoints(l),{shape:C,holes:N}=y;if(!Ps.isClockWise(C))C=C.reverse();for(let tt=0,at=N.length;tt<at;tt++){let ft=N[tt];if(Ps.isClockWise(ft))N[tt]=ft.reverse()}function V(tt){let wt=tt[0];for(let Et=1;Et<=tt.length;Et++){let Vt=Et%tt.length,Wt=tt[Vt],ce=Wt.x-wt.x,de=Wt.y-wt.y,ve=ce*ce+de*de,L=Math.max(Math.abs(Wt.x),Math.abs(Wt.y),Math.abs(wt.x),Math.abs(wt.y)),We=0.000000000000000000010000000000000001*L*L;if(ve<=We){tt.splice(Vt,1),Et--;continue}wt=Wt}}V(C),N.forEach(V);let O=N.length,F=C;for(let tt=0;tt<O;tt++){let at=N[tt];C=C.concat(at)}function X(tt,at,ft){if(!at)Qt("ExtrudeGeometry: vec does not exist");return tt.clone().addScaledVector(at,ft)}let Q=C.length;function k(tt,at,ft){let wt,Et,Vt,Wt=tt.x-at.x,ce=tt.y-at.y,de=ft.x-tt.x,ve=ft.y-tt.y,L=Wt*Wt+ce*ce,We=Wt*ve-ce*de;if(Math.abs(We)>Number.EPSILON){let re=Math.sqrt(L),Be=Math.sqrt(de*de+ve*ve),vt=at.x-ce/re,we=at.y+Wt/re,jt=ft.x-ve/Be,ne=ft.y+de/Be,Xe=((jt-vt)*ve-(ne-we)*de)/(Wt*ve-ce*de);wt=vt+Wt*Xe-tt.x,Et=we+ce*Xe-tt.y;let T=wt*wt+Et*Et;if(T<=2)return new ht(wt,Et);else Vt=Math.sqrt(T/2)}else{let re=!1;if(Wt>Number.EPSILON){if(de>Number.EPSILON)re=!0}else if(Wt<-Number.EPSILON){if(de<-Number.EPSILON)re=!0}else if(Math.sign(ce)===Math.sign(ve))re=!0;if(re)wt=-ce,Et=Wt,Vt=Math.sqrt(L);else wt=Wt,Et=ce,Vt=Math.sqrt(L/2)}return new ht(wt/Vt,Et/Vt)}let et=[];for(let tt=0,at=F.length,ft=at-1,wt=tt+1;tt<at;tt++,ft++,wt++){if(ft===at)ft=0;if(wt===at)wt=0;et[tt]=k(F[tt],F[ft],F[wt])}let G=[],Y,Tt=et.concat();for(let tt=0,at=O;tt<at;tt++){let ft=N[tt];Y=[];for(let wt=0,Et=ft.length,Vt=Et-1,Wt=wt+1;wt<Et;wt++,Vt++,Wt++){if(Vt===Et)Vt=0;if(Wt===Et)Wt=0;Y[wt]=k(ft[wt],ft[Vt],ft[Wt])}G.push(Y),Tt=Tt.concat(Y)}let Mt;if(b===0)Mt=Ps.triangulateShape(F,N);else{let tt=[],at=[];for(let ft=0;ft<b;ft++){let wt=ft/b,Et=d*Math.cos(wt*Math.PI/2),Vt=h*Math.sin(wt*Math.PI/2)+_;for(let Wt=0,ce=F.length;Wt<ce;Wt++){let de=X(F[Wt],et[Wt],Vt);if(dt(de.x,de.y,-Et),wt===0)tt.push(de)}for(let Wt=0,ce=O;Wt<ce;Wt++){let de=N[Wt];Y=G[Wt];let ve=[];for(let L=0,We=de.length;L<We;L++){let re=X(de[L],Y[L],Vt);if(dt(re.x,re.y,-Et),wt===0)ve.push(re)}if(wt===0)at.push(ve)}}Mt=Ps.triangulateShape(tt,at)}let K=Mt.length,lt=h+_;for(let tt=0;tt<Q;tt++){let at=f?X(C[tt],Tt[tt],lt):C[tt];if(!w)dt(at.x,at.y,0);else E.copy(M.normals[0]).multiplyScalar(at.x),A.copy(M.binormals[0]).multiplyScalar(at.y),m.copy(S[0]).add(E).add(A),dt(m.x,m.y,m.z)}for(let tt=1;tt<=c;tt++)for(let at=0;at<Q;at++){let ft=f?X(C[at],Tt[at],lt):C[at];if(!w)dt(ft.x,ft.y,u/c*tt);else E.copy(M.normals[tt]).multiplyScalar(ft.x),A.copy(M.binormals[tt]).multiplyScalar(ft.y),m.copy(S[tt]).add(E).add(A),dt(m.x,m.y,m.z)}for(let tt=b-1;tt>=0;tt--){let at=tt/b,ft=d*Math.cos(at*Math.PI/2),wt=h*Math.sin(at*Math.PI/2)+_;for(let Et=0,Vt=F.length;Et<Vt;Et++){let Wt=X(F[Et],et[Et],wt);dt(Wt.x,Wt.y,u+ft)}for(let Et=0,Vt=N.length;Et<Vt;Et++){let Wt=N[Et];Y=G[Et];for(let ce=0,de=Wt.length;ce<de;ce++){let ve=X(Wt[ce],Y[ce],wt);if(!w)dt(ve.x,ve.y,u+ft);else dt(ve.x,ve.y+S[c-1].y,S[c-1].x+ft)}}}Dt(),ct();function Dt(){let tt=i.length/3;if(f){let at=0,ft=Q*at;for(let wt=0;wt<K;wt++){let Et=Mt[wt];Kt(Et[2]+ft,Et[1]+ft,Et[0]+ft)}at=c+b*2,ft=Q*at;for(let wt=0;wt<K;wt++){let Et=Mt[wt];Kt(Et[0]+ft,Et[1]+ft,Et[2]+ft)}}else{for(let at=0;at<K;at++){let ft=Mt[at];Kt(ft[2],ft[1],ft[0])}for(let at=0;at<K;at++){let ft=Mt[at];Kt(ft[0]+Q*c,ft[1]+Q*c,ft[2]+Q*c)}}n.addGroup(tt,i.length/3-tt,0)}function ct(){let tt=i.length/3,at=0;ut(F,at),at+=F.length;for(let ft=0,wt=N.length;ft<wt;ft++){let Et=N[ft];ut(Et,at),at+=Et.length}n.addGroup(tt,i.length/3-tt,1)}function ut(tt,at){let ft=tt.length;while(--ft>=0){let wt=ft,Et=ft-1;if(Et<0)Et=tt.length-1;for(let Vt=0,Wt=c+b*2;Vt<Wt;Vt++){let ce=Q*Vt,de=Q*(Vt+1),ve=at+wt+ce,L=at+Et+ce,We=at+Et+de,re=at+wt+de;kt(ve,L,We,re)}}}function dt(tt,at,ft){a.push(tt),a.push(at),a.push(ft)}function Kt(tt,at,ft){Ot(tt),Ot(at),Ot(ft);let wt=i.length/3,Et=g.generateTopUV(n,i,wt-3,wt-2,wt-1);Zt(Et[0]),Zt(Et[1]),Zt(Et[2])}function kt(tt,at,ft,wt){Ot(tt),Ot(at),Ot(wt),Ot(at),Ot(ft),Ot(wt);let Et=i.length/3,Vt=g.generateSideWallUV(n,i,Et-6,Et-3,Et-2,Et-1);Zt(Vt[0]),Zt(Vt[1]),Zt(Vt[3]),Zt(Vt[1]),Zt(Vt[2]),Zt(Vt[3])}function Ot(tt){i.push(a[tt*3+0]),i.push(a[tt*3+1]),i.push(a[tt*3+2])}function Zt(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $_(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new Ja[i.type]().fromJSON(i);return new Tl(n,t.options)}}var Z_={generateTopUV:function(t,e,n,i,s){let r=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new ht(r,o),new ht(a,l),new ht(c,u)]},generateSideWallUV:function(t,e,n,i,s,r){let o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[s*3],h=e[s*3+1],_=e[s*3+2],b=e[r*3],p=e[r*3+1],g=e[r*3+2];if(Math.abs(a-u)<Math.abs(o-c))return[new ht(o,1-l),new ht(c,1-f),new ht(d,1-_),new ht(b,1-g)];else return[new ht(a,1-l),new ht(u,1-f),new ht(h,1-_),new ht(p,1-g)]}};function $_(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Nn extends Sn{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,u=t/o,f=e/a,d=[],h=[],_=[],b=[];for(let p=0;p<c;p++){let g=p*f-r;for(let S=0;S<l;S++){let w=S*u-s;h.push(w,-g,0),_.push(0,0,1),b.push(S/o),b.push(1-p/a)}}for(let p=0;p<a;p++)for(let g=0;g<o;g++){let S=g+l*p,w=g+l*(p+1),M=g+1+l*(p+1),A=g+1+l*p;d.push(S,w,A),d.push(w,M,A)}this.setIndex(d),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.width,t.height,t.widthSegments,t.heightSegments)}}class un extends Sn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],u=new P,f=new P,d=[],h=[],_=[],b=[];for(let p=0;p<=n;p++){let g=[],S=p/n,w=r+S*o,M=t*Math.cos(w),A=Math.sqrt(t*t-M*M),E=0;if(p===0&&r===0)E=0.5/e;else if(p===n&&a===Math.PI)E=-0.5/e;for(let m=0;m<=e;m++){let y=m/e,C=i+y*s;u.x=-A*Math.cos(C),u.y=M,u.z=A*Math.sin(C),h.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),b.push(y+E,1-S),g.push(l++)}c.push(g)}for(let p=0;p<n;p++)for(let g=0;g<e;g++){let S=c[p][g+1],w=c[p][g],M=c[p+1][g],A=c[p+1][g+1];if(p!==0||r>0)d.push(S,w,A);if(p!==n-1||a<Math.PI)d.push(w,M,A)}this.setIndex(d),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class cs extends Sn{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],u=[],f=new P,d=new P,h=new P;for(let _=0;_<=n;_++){let b=r+_/n*o;for(let p=0;p<=i;p++){let g=p/i*s;d.x=(t+e*Math.cos(b))*Math.cos(g),d.y=(t+e*Math.cos(b))*Math.sin(g),d.z=e*Math.sin(b),l.push(d.x,d.y,d.z),f.x=t*Math.cos(g),f.y=t*Math.sin(g),h.subVectors(d,f).normalize(),c.push(h.x,h.y,h.z),u.push(p/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let b=1;b<=i;b++){let p=(i+1)*_+b-1,g=(i+1)*(_-1)+b-1,S=(i+1)*(_-1)+b,w=(i+1)*_+b;a.push(p,g,w),a.push(g,S,w)}this.setIndex(a),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class wn extends Sn{constructor(t=new Sl(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new P,a=new P,l=new ht,c=new P,u=[],f=[],d=[],h=[];_(),this.setIndex(h),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(d,2));function _(){for(let S=0;S<e;S++)b(S);b(s===!1?e:0),g(),p()}function b(S){c=t.getPointAt(S/e,c);let w=r.normals[S],M=r.binormals[S];for(let A=0;A<=i;A++){let E=A/i*Math.PI*2,m=Math.sin(E),y=-Math.cos(E);a.x=y*w.x+m*M.x,a.y=y*w.y+m*M.y,a.z=y*w.z+m*M.z,a.normalize(),f.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,u.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=e;S++)for(let w=1;w<=i;w++){let M=(i+1)*(S-1)+(w-1),A=(i+1)*S+(w-1),E=(i+1)*S+w,m=(i+1)*(S-1)+w;h.push(M,A,m),h.push(A,E,m)}}function g(){for(let S=0;S<=e;S++)for(let w=0;w<=i;w++)l.x=S/e,l.y=w/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new wn(new Ja[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Hs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(Hf(s))if(s.isRenderTargetTexture)te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(Hf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function dn(t){let e={};for(let n=0;n<t.length;n++){let i=Hs(t[n]);for(let s in i)e[s]=i[s]}return e}function Hf(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function J_(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function vu(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return _e.workingColorSpace}var nm={clone:Hs,merge:dn},K_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zi extends os{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K_,this.fragmentShader=j_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=J_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(i.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class yu extends zi{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vs extends os{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ur extends os{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bu extends os{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Su extends os{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Sr(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Xa(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Ws{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Mu extends Ws{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,h=(n-e)/(i-e),_=h*h,b=_*h,p=-f*b+2*f*_-f*h,g=(1+f)*b+(-1.5-2*f)*_+(-0.5+f)*h+1,S=(-1-d)*b+(1.5+d)*_+0.5*h,w=d*b-d*_;for(let M=0;M!==o;++M)s[M]=p*r[c+M]+g*r[l+M]+S*r[a+M]+w*r[u+M];return s}}class wu extends Ws{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=(n-e)/(i-e),u=1-c;for(let f=0;f!==o;++f)s[f]=r[l+f]*u+r[a+f]*c;return s}}class Tu extends Ws{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Eu extends Ws{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let h=(n-e)/(i-e),_=1-h;for(let b=0;b!==o;++b)s[b]=r[l+b]*_+r[a+b]*h;return s}let f=o*2,d=t-1;for(let h=0;h!==o;++h){let _=r[l+h],b=r[a+h],p=d*f+h*2,g=u[p],S=u[p+1],w=t*f+h*2,M=c[w],A=c[w+1],E=tx(n,e,g,M,i);s[h]=im(E,_,S,A,b)}return s}}function im(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function Q_(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function tx(t,e,n,i,s){let r=(t-e)/(s-e);for(let o=0;o<8;o++){let a=im(r,e,n,i,s)-t;if(Math.abs(a)<0.0000000001)break;let l=Q_(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Zn{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sr(e,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sr(t.times,Array),values:Sr(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Xa(t.settings))n.settings={inTangents:Sr(t.settings.inTangents,Array),outTangents:Sr(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Eu(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Xa(this.settings))Vf(this.settings.inTangents,t),Vf(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Xa(this.settings))Wf(this.settings.inTangents,t),Wf(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Qt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Qt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){Qt("KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){Qt("KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(H0(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(!i){let u=o*n,f=u-n,d=u+n;for(let h=0;h!==n;++h){let _=e[u+h];if(_!==e[f+h]||_!==e[d+h]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let u=o*n,f=r*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)e[a+l]=e[o+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Xa(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Vf(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Wf(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=2301;class Xs extends Zn{constructor(t,e,n){super(t,e,n)}}Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=2300;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Au extends Zn{constructor(t,e,n,i){super(t,e,n,i)}}Au.prototype.ValueTypeName="color";class Ru extends Zn{constructor(t,e,n,i){super(t,e,n,i)}}Ru.prototype.ValueTypeName="number";class Cu extends Ws{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),l=t*o;for(let c=l+o;l!==c;l+=4)_n.slerpFlat(s,0,r,l-o,r,l,a);return s}}class El extends Zn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Cu(this.times,this.values,this.getValueSize(),t)}}El.prototype.ValueTypeName="quaternion";El.prototype.InterpolantFactoryMethodSmooth=void 0;class qs extends Zn{constructor(t,e,n){super(t,e,n)}}qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=2300;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;class Pu extends Zn{constructor(t,e,n,i){super(t,e,n,i)}}Pu.prototype.ValueTypeName="vector";class Iu{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],h=l[u+1];if(d.global)d.lastIndex=0;if(d.test(c))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var sm=new Iu;class Du{constructor(t){if(this.manager=t!==void 0?t:sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Du.DEFAULT_MATERIAL_NAME="__DEFAULT";class Al extends gn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var sh=new Ee,Xf=new P,qf=new P;class Rl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xf),qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(sh,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);e.multiply(sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var qa=new P,Ya=new _n,fi=new P;class Cl extends gn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(qa,Ya,fi),fi.x===1&&fi.y===1&&fi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(qa,Ya,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(qa,Ya,fi),fi.x===1&&fi.y===1&&fi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(qa,Ya,fi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var es=new P,Yf=new ht,Zf=new ht;class cn extends Cl{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ho*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(ho*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){es.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,Yf,Zf),e.subVectors(Zf,Yf)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ho*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class rm extends Rl{constructor(){super(new cn(90,1,0.5,500));this.isPointLightShadow=!0}}class Pl extends Al{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Il extends Cl{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class om extends Rl{constructor(){super(new Il(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Dl extends Al{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new om}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var Mr=-90,wr=1;class Io extends gn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new cn(Mr,wr,t,e);i.layers=this.layers,this.add(i);let s=new cn(Mr,wr,t,e);s.layers=this.layers,this.add(s);let r=new cn(Mr,wr,t,e);r.layers=this.layers,this.add(r);let o=new cn(Mr,wr,t,e);o.layers=this.layers,this.add(o);let a=new cn(Mr,wr,t,e);a.layers=this.layers,this.add(a);let l=new cn(Mr,wr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),h=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;if(t.isWebGLRenderer===!0)b=t.state.buffers.depth.getReversed();else b=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,3,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,4,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),b&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(u,f,d),t.xr.enabled=h,n.texture.needsPMREMUpdate=!0}}class Lu extends cn{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Nu="\\[\\]\\.:\\/",ex=new RegExp("["+Nu+"]","g"),Uu="[^"+Nu+"]",nx="[^"+Nu.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",Uu),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),ax=new RegExp("^"+ix+sx+rx+ox+"$"),lx=["material","materials","bones","map"],Za=["__proto__","constructor","prototype"];class am{constructor(t,e,n){let i=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Te{constructor(t,e,n){this.path=e,this.parsedPath=n||Te.parseTrackName(e),this.node=Te.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Te(t,e,n);else return new Te.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ex,"")}static parseTrackName(t){let e=ax.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(lx.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Te.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Za.includes(n)||Za.includes(e.objectIndex)||Za.includes(i)||Za.includes(s)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Te.Composite=am;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _M=new Float32Array(1);class Do{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){if(this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(t,n),this.phi=Math.acos(ae(e/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class lm{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}class Ll extends yi{constructor(t,e=null){super();this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(this.domElement!==null)this.disconnect();this.domElement=t}disconnect(){}dispose(){}update(){}}function Ou(t,e,n,i){let s=cx(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function cx(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)te("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Pm(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function hx(t){let e=new WeakMap;function n(l,c){let{array:u,usage:f}=l,d=u.byteLength,h=t.createBuffer();t.bindBuffer(c,h),t.bufferData(c,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=t.HALF_FLOAT;else if(u instanceof Uint16Array)_=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=t.SHORT;else if(u instanceof Uint32Array)_=t.UNSIGNED_INT;else if(u instanceof Int32Array)_=t.INT;else if(u instanceof Int8Array)_=t.BYTE;else if(u instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let{array:f,updateRanges:d}=c;if(t.bindBuffer(u,l),d.length===0)t.bufferSubData(u,0,f);else{d.sort(s);let h=0;for(let _=1;_<d.length;_++){let b=d[h],p=d[_];if(p.start<=b.start+b.count+1)b.count=Math.max(b.count,p.start+p.count-b.start);else++h,d[h]=p}d.length=h+1;for(let _=0,b=d.length;_<b;_++){let p=d[_];t.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let f=e.get(l);if(!f||f.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dx=`#ifdef USE_ALPHAHASH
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
#endif`,fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,px=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_x=`#ifdef USE_AOMAP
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
#endif`,xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vx=`#ifdef USE_BATCHING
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
#endif`,yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wx=`#ifdef USE_IRIDESCENCE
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
#endif`,Tx=`#ifdef USE_BUMPMAP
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nx=`#define PI 3.141592653589793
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
} // validated`,Ux=`vec3 transformedNormal = objectNormal;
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
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kx=`#ifdef USE_GRADIENTMAP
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
}`,jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ev=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nv=`#ifdef USE_ANISOTROPY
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
#endif`,iv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,av=`PhysicalMaterial material;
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
#endif`,lv=`uniform sampler2D dfgLUT;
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
}`,cv=`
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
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
#endif`,uv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_v=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yv=`#if defined( USE_POINTS_UV )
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
#endif`,bv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`#ifdef USE_MORPHTARGETS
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
#endif`,Av=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lv=`#ifdef USE_NORMALMAP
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
#endif`,Nv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ov=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$v=`float getShadowMask() {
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
}`,Jv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qv=`#ifdef USE_SKINNING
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
#endif`,t1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#ifdef USE_TRANSMISSION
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u1=`uniform sampler2D t2D;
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform float backgroundBlurriness;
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`#include <common>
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
}`,_1=`#if DEPTH_PACKING == 3200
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
}`,x1=`#define DISTANCE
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
}`,v1=`#define DISTANCE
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`uniform float scale;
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
}`,M1=`uniform vec3 diffuse;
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
}`,w1=`#include <common>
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
}`,T1=`uniform vec3 diffuse;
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
}`,E1=`#define LAMBERT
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
}`,A1=`#define LAMBERT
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
}`,R1=`#define MATCAP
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
}`,C1=`#define MATCAP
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
}`,P1=`#define NORMAL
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
}`,I1=`#define NORMAL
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
}`,D1=`#define PHONG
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
}`,L1=`#define PHONG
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
}`,N1=`#define STANDARD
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
}`,U1=`#define STANDARD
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
}`,O1=`#define TOON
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
}`,F1=`#define TOON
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
}`,B1=`uniform float size;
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
}`,k1=`uniform vec3 diffuse;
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
}`,z1=`#include <common>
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
}`,G1=`uniform vec3 color;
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
}`,H1=`uniform float rotation;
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
}`,V1=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:ux,alphahash_pars_fragment:dx,alphamap_fragment:fx,alphamap_pars_fragment:px,alphatest_fragment:mx,alphatest_pars_fragment:gx,aomap_fragment:_x,aomap_pars_fragment:xx,batching_pars_vertex:vx,batching_vertex:yx,begin_vertex:bx,beginnormal_vertex:Sx,bsdfs:Mx,iridescence_fragment:wx,bumpmap_pars_fragment:Tx,clipping_planes_fragment:Ex,clipping_planes_pars_fragment:Ax,clipping_planes_pars_vertex:Rx,clipping_planes_vertex:Cx,color_fragment:Px,color_pars_fragment:Ix,color_pars_vertex:Dx,color_vertex:Lx,common:Nx,defaultnormal_vertex:Ux,displacementmap_pars_vertex:Ox,displacementmap_vertex:Fx,emissivemap_fragment:Bx,emissivemap_pars_fragment:kx,colorspace_fragment:zx,colorspace_pars_fragment:Gx,envmap_fragment:Hx,envmap_common_pars_fragment:Vx,envmap_pars_fragment:Wx,envmap_pars_vertex:Xx,envmap_physical_pars_fragment:nv,envmap_vertex:qx,fog_vertex:Yx,fog_pars_vertex:Zx,fog_fragment:$x,fog_pars_fragment:Jx,gradientmap_pars_fragment:Kx,lightmap_pars_fragment:jx,lights_lambert_fragment:Qx,lights_lambert_pars_fragment:tv,lights_pars_begin:ev,lights_toon_fragment:iv,lights_toon_pars_fragment:sv,lights_phong_fragment:rv,lights_phong_pars_fragment:ov,lights_physical_fragment:av,lights_physical_pars_fragment:lv,lights_fragment_begin:cv,lights_fragment_maps:hv,lights_fragment_end:uv,lightprobes_pars_fragment:dv,logdepthbuf_fragment:fv,logdepthbuf_pars_fragment:pv,logdepthbuf_pars_vertex:mv,logdepthbuf_vertex:gv,map_fragment:_v,map_pars_fragment:xv,map_particle_fragment:vv,map_particle_pars_fragment:yv,metalnessmap_fragment:bv,metalnessmap_pars_fragment:Sv,morphinstance_vertex:Mv,morphcolor_vertex:wv,morphnormal_vertex:Tv,morphtarget_pars_vertex:Ev,morphtarget_vertex:Av,normal_fragment_begin:Rv,normal_fragment_maps:Cv,normal_pars_fragment:Pv,normal_pars_vertex:Iv,normal_vertex:Dv,normalmap_pars_fragment:Lv,clearcoat_normal_fragment_begin:Nv,clearcoat_normal_fragment_maps:Uv,clearcoat_pars_fragment:Ov,iridescence_pars_fragment:Fv,opaque_fragment:Bv,packing:kv,premultiplied_alpha_fragment:zv,project_vertex:Gv,dithering_fragment:Hv,dithering_pars_fragment:Vv,roughnessmap_fragment:Wv,roughnessmap_pars_fragment:Xv,shadowmap_pars_fragment:qv,shadowmap_pars_vertex:Yv,shadowmap_vertex:Zv,shadowmask_pars_fragment:$v,skinbase_vertex:Jv,skinning_pars_vertex:Kv,skinning_vertex:jv,skinnormal_vertex:Qv,specularmap_fragment:t1,specularmap_pars_fragment:e1,tonemapping_fragment:n1,tonemapping_pars_fragment:i1,transmission_fragment:s1,transmission_pars_fragment:r1,uv_pars_fragment:o1,uv_pars_vertex:a1,uv_vertex:l1,worldpos_vertex:c1,background_vert:h1,background_frag:u1,backgroundCube_vert:d1,backgroundCube_frag:f1,cube_vert:p1,cube_frag:m1,depth_vert:g1,depth_frag:_1,distance_vert:x1,distance_frag:v1,equirect_vert:y1,equirect_frag:b1,linedashed_vert:S1,linedashed_frag:M1,meshbasic_vert:w1,meshbasic_frag:T1,meshlambert_vert:E1,meshlambert_frag:A1,meshmatcap_vert:R1,meshmatcap_frag:C1,meshnormal_vert:P1,meshnormal_frag:I1,meshphong_vert:D1,meshphong_frag:L1,meshphysical_vert:N1,meshphysical_frag:U1,meshtoon_vert:O1,meshtoon_frag:F1,points_vert:B1,points_frag:k1,shadow_vert:z1,shadow_frag:G1,sprite_vert:H1,sprite_frag:V1};class Fl extends Xn{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new pl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qn(5,5,5),s=new zi({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Ls});s.uniforms.tEquirect.value=e;let r=new Fe(i,s),o=e.minFilter;if(e.minFilter===Dr)e.minFilter=Wn;return new Io(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class zu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Io(1,10,null),this._boxMesh=new Fe(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Ns||t.mapping===ss){if(this._cubemapMaterial===null)this._cubemapMaterial=hm(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=cm(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=hm(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=cm(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ol(t,e,n){return new Fl(t,{minFilter:Dr,generateMipmaps:e,type:vi,colorSpace:nu,depthBuffer:n})}function Fr(t,e,n){return new zi({name:t,uniforms:e,vertexShader:ue.cube_vert,fragmentShader:n,side:hn,blending:Ls,depthTest:!1,depthWrite:!1})}function cm(t){return Fr(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hm(t){return Fr(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var W1=256,um=256,X1=512;class Im{constructor(t){this._cubeMapGenerator=new zu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Eo(6/s),16),W1),o=Math.min(2*r,um),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Ol(r,!1,!1),n.texture.minFilter=Wn;let u=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=q1();let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-0.5/(c*c),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ns||t.mapping===ss?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Eo(i),um),X1);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Ol(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function q1(){return Fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new ht(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Si={basic:{uniforms:dn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:dn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:dn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:dn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:dn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new he(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:dn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:dn([Ct.points,Ct.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:dn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:dn([Ct.common,Ct.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:dn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:dn([Ct.sprite,Ct.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:dn([Ct.common,Ct.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:dn([Ct.lights,Ct.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Si.physical={uniforms:dn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Nl={r:0,b:0,g:0},Y1=new Ee,Dm=new ie;Dm.set(-1,0,0,0,1,0,0,0,1);function Z1(t,e,n,i,s,r){let o=new he(0),a=s===!0?0:1,l,c,u=null,f=0,d=null,h=new WeakMap,_=null;function b(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let m=E.mapping;if((m===Ns||m===ss||m===Mo||m===wo)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1)E=p(A);else E=e.get(E)}return E}function p(A){let E=A.background,m=h.get(A);if(m===void 0)m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},h.set(A,m);let y=A.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==y){let C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;if(_===null)_=new Im(t);if(m.renderTarget=_.fromTexture(E,y,m.renderTarget),m.texture!==E){if(m.texture!==null)m.texture.removeEventListener("dispose",m.onTextureDispose);E.addEventListener("dispose",m.onTextureDispose),m.texture=E}m.version=E.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function g(A){let E=!1,m=b(A);if(m===null)w(o,a);else if(m&&m.isColor)w(m,1),E=!0;let y=t.xr.getEnvironmentBlendMode();if(y==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(y==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function S(A,E){let m=b(E);if(m&&m.isCubeTexture){if(c===void 0)c=new Fe(new qn(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:Hs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Dm);if(c.material.toneMapped=_e.getTransfer(m.colorSpace)!==Ce,u!==m||f!==m.version||d!==t.toneMapping)c.material.needsUpdate=!0,u=m,f=m.version,d=t.toneMapping;c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)}else if(m&&m.isTexture){if(l===void 0)l=new Fe(new Nn(2,2),new zi({name:"BackgroundMaterial",uniforms:Hs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=_e.getTransfer(m.colorSpace)!==Ce,m.matrixAutoUpdate===!0)m.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(m.matrix),u!==m||f!==m.version||d!==t.toneMapping)l.material.needsUpdate=!0,u=m,f=m.version,d=t.toneMapping;l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)}}function w(A,E){A.getRGB(Nl,vu(t)),n.buffers.color.setClear(Nl.r,Nl.g,Nl.b,E,r)}function M(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(h=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),a=E,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,w(o,a)},render:g,addToRenderList:S,dispose:M}}function $1(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,V,O,F,X){let Q=!1,k=f(I,F,O,V);if(r!==k)r=k,c(r.object);if(Q=h(I,F,O,X),Q)_(I,F,O,X);if(X!==null)e.update(X,t.ELEMENT_ARRAY_BUFFER);if(Q||o){if(o=!1,M(I,V,O,F),X!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer)}}function l(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function u(I){return t.deleteVertexArray(I)}function f(I,V,O,F){let X=F.wireframe===!0,Q=i[V.id];if(Q===void 0)Q={},i[V.id]=Q;let k=I.isInstancedMesh===!0?I.id:0,et=Q[k];if(et===void 0)et={},Q[k]=et;let G=et[O.id];if(G===void 0)G={},et[O.id]=G;let Y=G[X];if(Y===void 0)Y=d(l()),G[X]=Y;return Y}function d(I){let V=[],O=[],F=[];for(let X=0;X<n;X++)V[X]=0,O[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:O,attributeDivisors:F,object:I,attributes:{},index:null}}function h(I,V,O,F){let X=r.attributes,Q=V.attributes,k=0,et=O.getAttributes();for(let G in et)if(et[G].location>=0){let Tt=X[G],Mt=Q[G];if(Mt===void 0){if(G==="instanceMatrix"&&I.instanceMatrix)Mt=I.instanceMatrix;if(G==="instanceColor"&&I.instanceColor)Mt=I.instanceColor}if(Tt===void 0)return!0;if(Tt.attribute!==Mt)return!0;if(Mt&&Tt.data!==Mt.data)return!0;k++}if(r.attributesNum!==k)return!0;if(r.index!==F)return!0;return!1}function _(I,V,O,F){let X={},Q=V.attributes,k=0,et=O.getAttributes();for(let G in et)if(et[G].location>=0){let Tt=Q[G];if(Tt===void 0){if(G==="instanceMatrix"&&I.instanceMatrix)Tt=I.instanceMatrix;if(G==="instanceColor"&&I.instanceColor)Tt=I.instanceColor}let Mt={};if(Mt.attribute=Tt,Tt&&Tt.data)Mt.data=Tt.data;X[G]=Mt,k++}r.attributes=X,r.attributesNum=k,r.index=F}function b(){let I=r.newAttributes;for(let V=0,O=I.length;V<O;V++)I[V]=0}function p(I){g(I,0)}function g(I,V){let O=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;if(O[I]=1,F[I]===0)t.enableVertexAttribArray(I),F[I]=1;if(X[I]!==V)t.vertexAttribDivisor(I,V),X[I]=V}function S(){let I=r.newAttributes,V=r.enabledAttributes;for(let O=0,F=V.length;O<F;O++)if(V[O]!==I[O])t.disableVertexAttribArray(O),V[O]=0}function w(I,V,O,F,X,Q,k){if(k===!0)t.vertexAttribIPointer(I,V,O,X,Q);else t.vertexAttribPointer(I,V,O,F,X,Q)}function M(I,V,O,F){b();let X=F.attributes,Q=O.getAttributes(),k=V.defaultAttributeValues;for(let et in Q){let G=Q[et];if(G.location>=0){let Y=X[et];if(Y===void 0){if(et==="instanceMatrix"&&I.instanceMatrix)Y=I.instanceMatrix;if(et==="instanceColor"&&I.instanceColor)Y=I.instanceColor}if(Y!==void 0){let Tt=Y.normalized,Mt=Y.itemSize,K=e.get(Y);if(K===void 0)continue;let{buffer:lt,type:Dt,bytesPerElement:ct}=K,ut=Dt===t.INT||Dt===t.UNSIGNED_INT||Y.gpuType===vh;if(Y.isInterleavedBufferAttribute){let dt=Y.data,Kt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,kt=Y.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Ot=0;Ot<G.locationSize;Ot++)g(G.location+Ot,dt.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=dt.meshPerAttribute*dt.count}else for(let Ot=0;Ot<G.locationSize;Ot++)p(G.location+Ot);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let Ot=0;Ot<G.locationSize;Ot++)w(G.location+Ot,Mt/G.locationSize,Dt,Tt,Kt*ct,(kt+Mt/G.locationSize*Ot)*ct,ut)}else{if(Y.isInstancedBufferAttribute){for(let dt=0;dt<G.locationSize;dt++)g(G.location+dt,Y.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=Y.meshPerAttribute*Y.count}else for(let dt=0;dt<G.locationSize;dt++)p(G.location+dt);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let dt=0;dt<G.locationSize;dt++)w(G.location+dt,Mt/G.locationSize,Dt,Tt,Mt*ct,Mt/G.locationSize*dt*ct,ut)}}else if(k!==void 0){let Tt=k[et];if(Tt!==void 0)switch(Tt.length){case 2:t.vertexAttrib2fv(G.location,Tt);break;case 3:t.vertexAttrib3fv(G.location,Tt);break;case 4:t.vertexAttrib4fv(G.location,Tt);break;default:t.vertexAttrib1fv(G.location,Tt)}}}}S()}function A(){C();for(let I in i){let V=i[I];for(let O in V){let F=V[O];for(let X in F){let Q=F[X];for(let k in Q)u(Q[k].object),delete Q[k];delete F[X]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;let V=i[I.id];for(let O in V){let F=V[O];for(let X in F){let Q=F[X];for(let k in Q)u(Q[k].object),delete Q[k];delete F[X]}}delete i[I.id]}function m(I){for(let V in i){let O=i[V];for(let F in O){let X=O[F];if(X[I.id]===void 0)continue;let Q=X[I.id];for(let k in Q)u(Q[k].object),delete Q[k];delete X[I.id]}}}function y(I){for(let V in i){let O=i[V],F=I.isInstancedMesh===!0?I.id:0,X=O[F];if(X===void 0)continue;for(let Q in X){let k=X[Q];for(let et in k)u(k[et].object),delete k[et];delete X[Q]}if(delete O[F],Object.keys(O).length===0)delete i[V]}}function C(){if(N(),o=!0,r===s)return;r=s,c(r.object)}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:N,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:b,enableAttribute:p,disableUnusedAttributes:S}}function J1(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,u){if(u===0)return;t.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function K1(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){if(m!==Fi&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(m){let y=m===vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(m!==ri&&m!==xi&&!y&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(m){if(m==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";m="mediump"}if(m==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)te("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&f===!1;if(n.reversedDepthBuffer===!0&&f===!1)te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&f===!0)te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),S=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),w=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:E}}function j1(t){let e=this,n=null,i=0,s=!1,r=!1,o=new Hn,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){n=u(f,d,0)},this.setState=function(f,d,h){let{clippingPlanes:_,clipIntersection:b,clipShadows:p}=f,g=t.get(f);if(!s||_===null||_.length===0||r&&!p)if(r)u(null);else c();else{let S=r?0:i,w=S*4,M=g.clippingState||null;l.value=M,M=u(_,d,w,h);for(let A=0;A!==w;++A)M[A]=n[A];g.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function u(f,d,h,_){let b=f!==null?f.length:0,p=null;if(b!==0){if(p=l.value,_!==!0||p===null){let g=h+b*4,S=d.matrixWorldInverse;if(a.getNormalMatrix(S),p===null||p.length<g)p=new Float32Array(g);for(let w=0,M=h;w!==b;++w,M+=4)o.copy(f[w]).applyMatrix4(S,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var dm=256,Q1=3,ty=20,Lm=256,Nm=16,ey=3,ny=new P,iy=new he;class Or{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:o=ny}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:f,autoClearDepth:d,autoClearStencil:h}=a,_=t.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null)t.background=a.getClearColor(iy);let b=new Io(n,i,c);if(b.position.copy(o),b.update(a,t),a.autoClear=u,a.autoClearColor=f,a.autoClearDepth=d,a.autoClearStencil=h,t.background=_,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dm,Eo(t))}_fromTexture(t,e){if(t.mapping===Ns||t.mapping===ss)this._setSize(t.image.length===0?dm:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ol(t,!1,!1),n=Math.log2(t)-Q1;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Ol(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=sy(),this._integrationMaterial=ry();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Nm);for(let r=0;r<=n;r++){let o=Or.lodToRoughness(r,n);if(r>n-ey)s.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let a=o>0?Math.log2(e)+0.5*Math.log2(6/(Lm*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=oy();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function sy(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lm}u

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
	`)}function ry(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nm}},`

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
	`)}function oy(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ty}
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
	`)}function ay(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,h=!1){if(d===null||d===void 0)return null;if(h)return o(d);return r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===Mo||h===wo)if(e.has(d)){let _=e.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let b=new Fl(_.height);return b.fromEquirectangularTexture(t,d),e.set(d,b),d.addEventListener("dispose",c),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,_=h===Mo||h===wo,b=h===Ns||h===ss;if(_||b){let p=n.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g){if(i===null)i=new Or(t);return p=_?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture}else if(p!==void 0)return p.texture;else{let S=d.image;if(_&&S&&S.height>0||b&&S&&l(S)){if(i===null)i=new Or(t);return p=_?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",u),p.texture}else return null}}}return d}function a(d,h){if(h===Mo)d.mapping=Ns;else if(h===wo)d.mapping=ss;return d}function l(d){let h=0,_=6;for(let b=0;b<_;b++)if(d[b]!==void 0)h++;return h===_}function c(d){let h=d.target;h.removeEventListener("dispose",c);let _=e.get(h);if(_!==void 0)e.delete(h),_.dispose()}function u(d){let h=d.target;h.removeEventListener("dispose",u);let _=n.get(h);if(_!==void 0)n.delete(h),_.dispose()}function f(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:f}}function ly(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)pi("WebGLRenderer: "+i+" extension not supported.");return s}}}function cy(t,e,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((_)=>delete s[_]);function a(_){l(_.target)}function l(_){if(_.index!==null)e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let b=r.get(_);if(b)e.remove(b),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,b){if(s[b.id]!==void 0)return b;return b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),n.memory.geometries++,b}function u(_){let b=_.attributes;for(let p in b)e.update(b[p],t.ARRAY_BUFFER)}function f(_){let b=_.index,p=_.attributes.position,g=0;if(p===void 0)return;let S=b!==null?b.count:p.count-1,M=new(p.count>=65535?hl:cl)(Math.ceil(S/3)*6,1),A=M.array;if(b!==null){let m=b.array;g=b.version;for(let y=0,C=0;y<S;y+=3){let N=m[y+0],I=m[y+1],V=m[y+2];A[C++]=N,A[C++]=I,A[C++]=I,A[C++]=V,A[C++]=V,A[C++]=N}}else{g=p.version;for(let m=0,y=0;m<S;m+=3){let C=m+0,N=m+1,I=m+2;A[y++]=C,A[y++]=N,A[y++]=N,A[y++]=I,A[y++]=I,A[y++]=C}}M.version=g;let E=r.get(_);if(E)e.remove(E);r.set(_,M)}function d(_){let b=r.get(_);if(b){let p=_.index;if(p!==null){if(b.version<p.version)f(_)}}else f(_);return r.get(_)}function h(){for(let _ in s){let b=s[_].deref();if(b!==void 0)l(b)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function hy(t,e,n){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){t.drawElements(i,d,r,f*o),n.update(d,i,1)}function c(f,d,h){if(h===0)return;t.drawElementsInstanced(i,d,r,f*o,h),n.update(d,i,h)}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,h);let b=0;for(let p=0;p<h;p++)b+=d[p];n.update(b,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function uy(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function dy(t,e,n){let i=new WeakMap,s=new Le;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let C=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",C)};if(d!==void 0)d.texture.dispose();let h=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],w=0;if(h===!0)w=1;if(_===!0)w=2;if(b===!0)w=3;let M=a.attributes.position.count*w,A=1;if(M>e.maxTextureSize)A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize;let E=new Float32Array(M*A*4*f),m=new al(E,M,A,f);m.type=xi,m.needsUpdate=!0;let y=w*4;for(let N=0;N<f;N++){let I=p[N],V=g[N],O=S[N],F=M*A*4*N;for(let X=0;X<I.count;X++){let Q=X*y;if(h===!0)s.fromBufferAttribute(I,X),E[F+Q+0]=s.x,E[F+Q+1]=s.y,E[F+Q+2]=s.z,E[F+Q+3]=0;if(_===!0)s.fromBufferAttribute(V,X),E[F+Q+4]=s.x,E[F+Q+5]=s.y,E[F+Q+6]=s.z,E[F+Q+7]=0;if(b===!0)s.fromBufferAttribute(O,X),E[F+Q+8]=s.x,E[F+Q+9]=s.y,E[F+Q+10]=s.z,E[F+Q+11]=O.itemSize===4?s.w:1}}d={count:f,texture:m,size:new ht(M,A)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let h=0;for(let b=0;b<c.length;b++)h+=c[b];let _=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function fy(t,e,n,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u)e.update(d),r.set(d,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let h=c.skeleton;if(r.get(h)!==u)h.update(),r.set(h,u)}return d}function a(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:o,dispose:a}}var py={[dh]:"LINEAR_TONE_MAPPING",[fh]:"REINHARD_TONE_MAPPING",[ph]:"CINEON_TONE_MAPPING",[So]:"ACES_FILMIC_TONE_MAPPING",[gh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[mh]:"CUSTOM_TONE_MAPPING"};function my(t,e,n,i,s,r){let o=new Xn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Sn;u.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new De([0,2,0,0,2,0],2));let f=new yu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Fe(u,f),h=new Il(-1,1,1,-1,0,1),_=null,b=null,p=!1,g,S=null,w=[],M=!1,A=performance.now();this.setSize=function(E,m){if(o.setSize(E,m),a!==null)a.setSize(E,m);if(l!==null)l.setSize(E,m);for(let y=0;y<w.length;y++){let C=w[y];if(C.setSize)C.setSize(E,m)}},this.setEffects=function(E){w=E,M=w.length>0&&w[0].isRenderPass===!0;let{width:m,height:y}=o;if(w.length>0&&a===null)a=new Xn(m,y,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(m,y,{type:vi,depthBuffer:!1,stencilBuffer:!1});let C=s===!0&&w.some((N)=>N.needsDepthTexture===!0);if(C!==(o.depthTexture!==null)){if(C===!0&&c===null){if(c=new as(m,y),r===!0)c.format=Bi,c.type=Us}o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C}for(let N=0;N<w.length;N++){let I=w[N];if(I.setSize)I.setSize(m,y);if(C&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(E,m){if(p)return!1;if(E.toneMapping===_i&&w.length===0)return!1;if(S=m,m!==null){let{width:y,height:C}=m;if(o.width!==y||o.height!==C)this.setSize(y,C)}if(M===!1)E.setRenderTarget(o);return g=E.toneMapping,E.toneMapping=_i,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=g,p=!0;let m=performance.now(),y=(m-A)/1000;A=m;let C=o,N=a;for(let I=0;I<w.length;I++){let V=w[I];if(V.enabled===!1)continue;if(V.render(E,N,C,y),V.needsSwap!==!1)C=N,N=N===a?l:a}if(_!==E.outputColorSpace||b!==E.toneMapping){if(_=E.outputColorSpace,b=E.toneMapping,f.defines={},_e.getTransfer(_)===Ce)f.defines.SRGB_TRANSFER="";let I=py[b];if(I)f.defines[I]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(S),E.render(d,h),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),f.dispose()}}var Um=new en,Om=new as(1,1),Fm=new gl(1),Bm=new al,km=new mu,zm=new pl,fm=[],pm=[],mm=new Float32Array(16),gm=new Float32Array(9),_m=new Float32Array(4);function Br(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=fm[s];if(r===void 0)r=new Float32Array(s),fm[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Ye(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ze(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Bl(t,e){let n=pm[e];if(n===void 0)n=new Int32Array(e),pm[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function gy(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function _y(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ye(n,e))return;t.uniform2fv(this.addr,e),Ze(n,e)}}function xy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Ye(n,e))return;t.uniform3fv(this.addr,e),Ze(n,e)}}function vy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ye(n,e))return;t.uniform4fv(this.addr,e),Ze(n,e)}}function yy(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ye(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ze(n,e)}else{if(Ye(n,i))return;_m.set(i),t.uniformMatrix2fv(this.addr,!1,_m),Ze(n,i)}}function by(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ye(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ze(n,e)}else{if(Ye(n,i))return;gm.set(i),t.uniformMatrix3fv(this.addr,!1,gm),Ze(n,i)}}function Sy(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ye(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ze(n,e)}else{if(Ye(n,i))return;mm.set(i),t.uniformMatrix4fv(this.addr,!1,mm),Ze(n,i)}}function My(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function wy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ye(n,e))return;t.uniform2iv(this.addr,e),Ze(n,e)}}function Ty(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ye(n,e))return;t.uniform3iv(this.addr,e),Ze(n,e)}}function Ey(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ye(n,e))return;t.uniform4iv(this.addr,e),Ze(n,e)}}function Ay(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function Ry(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ye(n,e))return;t.uniform2uiv(this.addr,e),Ze(n,e)}}function Cy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ye(n,e))return;t.uniform3uiv(this.addr,e),Ze(n,e)}}function Py(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ye(n,e))return;t.uniform4uiv(this.addr,e),Ze(n,e)}}function kl(t){if(t.version===0)t.compareFunction=ou,t.needsUpdate=!0;return t}function Iy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=kl(Om);else r=Um;n.setTexture2D(e||r,s)}function Dy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||km,s)}function Ly(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=kl(Fm);else r=zm;n.setTextureCube(e||r,s)}function Ny(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||Bm,s)}function Uy(t){switch(t){case 5126:return gy;case 35664:return _y;case 35665:return xy;case 35666:return vy;case 35674:return yy;case 35675:return by;case 35676:return Sy;case 5124:case 35670:return My;case 35667:case 35671:return wy;case 35668:case 35672:return Ty;case 35669:case 35673:return Ey;case 5125:return Ay;case 36294:return Ry;case 36295:return Cy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Ny}}function Oy(t,e){t.uniform1fv(this.addr,e)}function Fy(t,e){let n=Br(e,this.size,2);t.uniform2fv(this.addr,n)}function By(t,e){let n=Br(e,this.size,3);t.uniform3fv(this.addr,n)}function ky(t,e){let n=Br(e,this.size,4);t.uniform4fv(this.addr,n)}function zy(t,e){let n=Br(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Gy(t,e){let n=Br(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Hy(t,e){let n=Br(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Vy(t,e){t.uniform1iv(this.addr,e)}function Wy(t,e){t.uniform2iv(this.addr,e)}function Xy(t,e){t.uniform3iv(this.addr,e)}function qy(t,e){t.uniform4iv(this.addr,e)}function Yy(t,e){t.uniform1uiv(this.addr,e)}function Zy(t,e){t.uniform2uiv(this.addr,e)}function $y(t,e){t.uniform3uiv(this.addr,e)}function Jy(t,e){t.uniform4uiv(this.addr,e)}function Ky(t,e,n){let i=this.cache,s=e.length,r=Bl(n,s);if(!Ye(i,r))t.uniform1iv(this.addr,r),Ze(i,r);let o;if(this.type===t.SAMPLER_2D_SHADOW)o=kl(Om);else o=Um;for(let a=0;a!==s;++a)n.setTexture2D(e[a]||o,r[a])}function jy(t,e,n){let i=this.cache,s=e.length,r=Bl(n,s);if(!Ye(i,r))t.uniform1iv(this.addr,r),Ze(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||km,r[o])}function Qy(t,e,n){let i=this.cache,s=e.length,r=Bl(n,s);if(!Ye(i,r))t.uniform1iv(this.addr,r),Ze(i,r);let o;if(this.type===t.SAMPLER_CUBE_SHADOW)o=kl(Fm);else o=zm;for(let a=0;a!==s;++a)n.setTextureCube(e[a]||o,r[a])}function tb(t,e,n){let i=this.cache,s=e.length,r=Bl(n,s);if(!Ye(i,r))t.uniform1iv(this.addr,r),Ze(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||Bm,r[o])}function eb(t){switch(t){case 5126:return Oy;case 35664:return Fy;case 35665:return By;case 35666:return ky;case 35674:return zy;case 35675:return Gy;case 35676:return Hy;case 5124:case 35670:return Vy;case 35667:case 35671:return Wy;case 35668:case 35672:return Xy;case 35669:case 35673:return qy;case 5125:return Yy;case 36294:return Zy;case 36295:return $y;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return jy;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return tb}}class Gm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Uy(e.type)}}class Hm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eb(e.type)}}class Vm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var Fu=/(\w+)(\])?(\[|\.)?/g;function xm(t,e){t.seq.push(e),t.map[e.id]=e}function nb(t,e,n){let i=t.name,s=i.length;Fu.lastIndex=0;while(!0){let r=Fu.exec(i),o=Fu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){xm(n,c===void 0?new Gm(a,t,e):new Hm(a,t,e));break}else{let f=n.map[a];if(f===void 0)f=new Vm(a),xm(n,f);n=f}}}class Uo{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),a=t.getUniformLocation(e,o.name);nb(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function vm(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var ib=37297,sb=0;function rb(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var ym=new ie;function ob(t){_e._getMatrix(ym,_e.workingColorSpace,t);let e=`mat3( ${ym.elements.map((n)=>n.toFixed(4))} )`;switch(_e.getTransfer(t)){case iu:return[e,"LinearTransferOETF"];case Ce:return[e,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function bm(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+rb(t.getShaderSource(e),a)}else return r}function ab(t,e){let n=ob(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lb={[dh]:"Linear",[fh]:"Reinhard",[ph]:"Cineon",[So]:"ACESFilmic",[gh]:"AgX",[_h]:"Neutral",[mh]:"Custom"};function cb(t,e){let n=lb[e];if(n===void 0)return te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ul=new P;function hb(){_e.getLuminanceCoefficients(Ul);let t=Ul.x.toFixed(4),e=Ul.y.toFixed(4),n=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function ub(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function db(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function fb(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function No(t){return t!==""}function Sm(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(t){return t.replace(pb,mb)}function mb(t,e){let n=ue[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ku(n)}var gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wm(t){return t.replace(gb,_b)}function _b(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tm(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var xb={[yo]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function vb(t){return xb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yb={[ss]:"ENVMAP_MODE_REFRACTION"};function bb(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return yb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sb={[Tp]:"ENVMAP_BLENDING_MULTIPLY",[Ep]:"ENVMAP_BLENDING_MIX",[Ap]:"ENVMAP_BLENDING_ADD"};function Mb(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return Sb[t.combine]||"ENVMAP_BLENDING_NONE"}function wb(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=vb(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=bb(n),f=Mb(n),d=ub(n),h=db(r),_=s.createProgram(),b,p,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(No).join(`
`),b.length>0)b+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(No).join(`
`),p.length>0)p+=`
`}else b=[Tm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),p=[Tm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==_i?"#define TONE_MAPPING":"",n.toneMapping!==_i?ue.tonemapping_pars_fragment:"",n.toneMapping!==_i?cb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,ab("linearToOutputTexel",n.outputColorSpace),hb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(No).join(`
`);if(o=ku(o),o=Sm(o,n),o=Mm(o,n),a=ku(a),a=Sm(a,n),a=Mm(a,n),o=wm(o),a=wm(a),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",n.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let S=g+b+o,w=g+p+a,M=vm(s,s.VERTEX_SHADER,S),A=vm(s,s.FRAGMENT_SHADER,w);if(s.attachShader(_,M),s.attachShader(_,A),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function E(N){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(A)||"",F=I.trim(),X=V.trim(),Q=O.trim(),k=!0,et=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,_,M,A);else{let G=bm(s,M,"vertex"),Y=bm(s,A,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+F+`
`+G+`
`+Y)}else if(F!=="")te("WebGLProgram: Program Info Log:",F);else if(X===""||Q==="")et=!1;if(et)N.diagnostics={runnable:k,programLog:F,vertexShader:{log:X,prefix:b},fragmentShader:{log:Q,prefix:p}}}s.deleteShader(M),s.deleteShader(A),m=new Uo(s,_),y=fb(s,_)}let m;this.getUniforms=function(){if(m===void 0)E(this);return m};let y;this.getAttributes=function(){if(y===void 0)E(this);return y};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=s.getProgramParameter(_,ib);return C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=A,this}var Tb=0;class Wm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new Xm(t),e.set(t,n);return n}}class Xm{constructor(t){this.id=Tb++,this.code=t,this.usedTimes=0}}function Eb(t){return t===Fs||t===sl||t===rl}function Ab(t,e,n,i,s,r){let o=new ll,a=new Wm,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(m){if(l.add(m),m===0)return"uv";return`uv${m}`}function _(m,y,C,N,I,V){let O=N.fog,F=I.geometry,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?N.environment:null,Q=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,k=e.get(m.envMap||X,Q),et=d[m.type],G=i.precision;if(m.precision!==null){if(G=i.getMaxPrecision(m.precision),G!==m.precision)te("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead.")}let Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Tt=Y!==void 0?Y.length:0,Mt=0;if(F.morphAttributes.position!==void 0)Mt=1;if(F.morphAttributes.normal!==void 0)Mt=2;if(F.morphAttributes.color!==void 0)Mt=3;let K,lt,Dt,ct;if(et){let Rt=Si[et];K=Rt.vertexShader,lt=Rt.fragmentShader}else{K=m.vertexShader,lt=m.fragmentShader;let Rt=a.getVertexShaderStage(m),fe=a.getFragmentShaderStage(m);a.update(m,Rt,fe),Dt=Rt.id,ct=fe.id}let ut=t.getRenderTarget(),dt=t.state.buffers.depth.getReversed(),Kt=I.isInstancedMesh===!0,kt=I.isBatchedMesh===!0,Ot=!!m.map,Zt=!!m.matcap,tt=!!k,at=tt&&k.isPMREMTexture===!0,ft=!!m.aoMap,wt=!!m.lightMap,Et=!!m.bumpMap&&m.wireframe===!1,Vt=!!m.normalMap,Wt=!!m.displacementMap,ce=!!m.emissiveMap,de=!!m.metalnessMap,ve=!!m.roughnessMap,L=m.anisotropy>0,We=m.clearcoat>0,re=m.diffuseRoughness>0,Be=m.dispersion>0,vt=m.retroreflectivity>0,we=m.iridescence>0,jt=m.sheen>0,ne=m.transmission>0,Xe=L&&!!m.anisotropyMap,T=We&&!!m.clearcoatMap,x=We&&!!m.clearcoatNormalMap,z=We&&!!m.clearcoatRoughnessMap,ot=re&&!!m.diffuseRoughnessMap,it=we&&!!m.iridescenceMap,gt=we&&!!m.iridescenceThicknessMap,yt=jt&&!!m.sheenColorMap,Z=jt&&!!m.sheenRoughnessMap,j=!!m.specularMap,xt=!!m.specularColorMap,$t=!!m.specularIntensityMap,R=ne&&!!m.transmissionMap,J=ne&&!!m.thicknessMap,st=!!m.gradientMap,pt=!!m.alphaMap,At=m.alphaTest>0,Pt=!!m.alphaHash,Nt=!!m.extensions,_t=_i;if(m.toneMapped){if(ut===null||ut.isXRRenderTarget===!0)_t=t.toneMapping}let oe=at?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Xt={shaderID:et,shaderType:m.type,shaderName:m.name,vertexShader:K,fragmentShader:lt,defines:m.defines,customVertexShaderID:Dt,customFragmentShaderID:ct,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:kt,batchingColor:kt&&I._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&I.instanceColor!==null,instancingMorph:Kt&&I.morphTexture!==null,outputColorSpace:ut===null?t.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ot,matcap:Zt,envMap:tt,envMapMode:tt&&k.mapping,envMapPMREM:at,envMapMaxLod:at?oe.length-1:null,envMapSize:at?oe[0].width:null,aoMap:ft,lightMap:wt,bumpMap:Et,normalMap:Vt,displacementMap:Wt,emissiveMap:ce,normalMapObjectSpace:Vt&&m.normalMapType===Bp,normalMapTangentSpace:Vt&&m.normalMapType===eu,packedNormalMap:Vt&&m.normalMapType===eu&&Eb(m.normalMap.format),metalnessMap:de,roughnessMap:ve,anisotropy:L,anisotropyMap:Xe,clearcoat:We,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:z,diffuseRoughness:re,diffuseRoughnessMap:ot,dispersion:Be,retroreflection:vt,iridescence:we,iridescenceMap:it,iridescenceThicknessMap:gt,sheen:jt,sheenColorMap:yt,sheenRoughnessMap:Z,specularMap:j,specularColorMap:xt,specularIntensityMap:$t,transmission:ne,transmissionMap:R,thicknessMap:J,gradientMap:st,opaque:m.transparent===!1&&m.blending===bo&&m.alphaToCoverage===!1,alphaMap:pt,alphaTest:At,alphaHash:Pt,combine:m.combine,mapUv:Ot&&h(m.map.channel),aoMapUv:ft&&h(m.aoMap.channel),lightMapUv:wt&&h(m.lightMap.channel),bumpMapUv:Et&&h(m.bumpMap.channel),normalMapUv:Vt&&h(m.normalMap.channel),displacementMapUv:Wt&&h(m.displacementMap.channel),emissiveMapUv:ce&&h(m.emissiveMap.channel),metalnessMapUv:de&&h(m.metalnessMap.channel),roughnessMapUv:ve&&h(m.roughnessMap.channel),anisotropyMapUv:Xe&&h(m.anisotropyMap.channel),clearcoatMapUv:T&&h(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&h(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&h(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&h(m.diffuseRoughnessMap.channel),iridescenceMapUv:it&&h(m.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&h(m.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&h(m.sheenColorMap.channel),sheenRoughnessMapUv:Z&&h(m.sheenRoughnessMap.channel),specularMapUv:j&&h(m.specularMap.channel),specularColorMapUv:xt&&h(m.specularColorMap.channel),specularIntensityMapUv:$t&&h(m.specularIntensityMap.channel),transmissionMapUv:R&&h(m.transmissionMap.channel),thicknessMapUv:J&&h(m.thicknessMap.channel),alphaMapUv:pt&&h(m.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Vt||L),vertexNormals:!!F.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Ot||pt),fog:!!O,useFog:m.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||F.attributes.normal===void 0&&Vt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Mt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter((Rt)=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:_t,decodeVideoTexture:Ot&&m.map.isVideoTexture===!0&&_e.getTransfer(m.map.colorSpace)===Ce,decodeVideoTextureEmissive:ce&&m.emissiveMap.isVideoTexture===!0&&_e.getTransfer(m.emissiveMap.colorSpace)===Ce,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Vn,flipSided:m.side===hn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Nt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&m.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function b(m){let y=[];if(m.shaderID)y.push(m.shaderID);else y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID);if(m.defines!==void 0)for(let C in m.defines)y.push(C),y.push(m.defines[C]);if(m.isRawShaderMaterial===!1)p(y,m),g(y,m);return y.push(m.customProgramCacheKey),y.join()}function p(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function g(m,y){if(o.disableAll(),y.instancing)o.enable(0);if(y.instancingColor)o.enable(1);if(y.instancingMorph)o.enable(2);if(y.matcap)o.enable(3);if(y.envMap)o.enable(4);if(y.normalMapObjectSpace)o.enable(5);if(y.normalMapTangentSpace)o.enable(6);if(y.clearcoat)o.enable(7);if(y.iridescence)o.enable(8);if(y.alphaTest)o.enable(9);if(y.vertexColors)o.enable(10);if(y.vertexAlphas)o.enable(11);if(y.vertexUv1s)o.enable(12);if(y.vertexUv2s)o.enable(13);if(y.vertexUv3s)o.enable(14);if(y.vertexTangents)o.enable(15);if(y.anisotropy)o.enable(16);if(y.alphaHash)o.enable(17);if(y.batching)o.enable(18);if(y.dispersion)o.enable(19);if(y.retroreflection)o.enable(24);if(y.diffuseRoughness)o.enable(25);if(y.batchingColor)o.enable(20);if(y.gradientMap)o.enable(21);if(y.packedNormalMap)o.enable(22);if(y.vertexNormals)o.enable(23);if(m.push(o.mask),o.disableAll(),y.fog)o.enable(0);if(y.useFog)o.enable(1);if(y.flatShading)o.enable(2);if(y.logarithmicDepthBuffer)o.enable(3);if(y.reversedDepthBuffer)o.enable(4);if(y.skinning)o.enable(5);if(y.morphTargets)o.enable(6);if(y.morphNormals)o.enable(7);if(y.morphColors)o.enable(8);if(y.premultipliedAlpha)o.enable(9);if(y.shadowMapEnabled)o.enable(10);if(y.doubleSided)o.enable(11);if(y.flipSided)o.enable(12);if(y.useDepthPacking)o.enable(13);if(y.dithering)o.enable(14);if(y.transmission)o.enable(15);if(y.sheen)o.enable(16);if(y.opaque)o.enable(17);if(y.pointsUvs)o.enable(18);if(y.decodeVideoTexture)o.enable(19);if(y.decodeVideoTextureEmissive)o.enable(20);if(y.alphaToCoverage)o.enable(21);if(y.numLightProbeGrids>0)o.enable(22);if(y.hasPositionAttribute)o.enable(23);m.push(o.mask)}function S(m){let y=d[m.type],C;if(y){let N=Si[y];C=nm.clone(N.uniforms)}else C=m.uniforms;return C}function w(m,y){let C=u.get(y);if(C!==void 0)++C.usedTimes;else C=new wb(t,y,m,s),c.push(C),u.set(y,C);return C}function M(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function A(m){a.remove(m)}function E(){a.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:S,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:E}}function Rb(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Cb(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Em(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Am(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(d){let h=0;if(d.isInstancedMesh)h+=2;if(d.isSkinnedMesh)h+=1;return h}function a(d,h,_,b,p,g){let S=t[e];if(S===void 0)S={id:d.id,object:d,geometry:h,material:_,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:p,group:g},t[e]=S;else S.id=d.id,S.object=d,S.geometry=h,S.material=_,S.materialVariant=o(d),S.groupOrder=b,S.renderOrder=d.renderOrder,S.z=p,S.group=g;return e++,S}function l(d,h,_,b,p,g,S){if(S.reversedDepth===!0)p=-p;let w=a(d,h,_,b,p,g);if(_.transmission>0)i.push(w);else if(_.transparent===!0)s.push(w);else n.push(w)}function c(d,h,_,b,p,g){let S=a(d,h,_,b,p,g);if(_.transmission>0)i.unshift(S);else if(_.transparent===!0)s.unshift(S);else n.unshift(S)}function u(d,h){if(n.length>1)n.sort(d||Cb);if(i.length>1)i.sort(h||Em);if(s.length>1)s.sort(h||Em)}function f(){for(let d=e,h=t.length;d<h;d++){let _=t[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Pb(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new Am,t.set(i,[o]);else if(s>=r.length)o=new Am,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Ib(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new he};break;case"SpotLight":n={position:new P,direction:new P,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new he,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new he,groundColor:new he};break;case"RectAreaLight":n={color:new he,position:new P,halfWidth:new P,halfHeight:new P};break}return t[e.id]=n,n}}}function Db(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var Lb=0;function Nb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Ub(t){let e=new Ib,n=Db(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Ee,o=new Ee;function a(c){let u=0,f=0,d=0,h=0,_=0,b=0,p=0,g=0,S=0,w=0,M=0,A=0,E=0,m=0,y=0,C=0;c.sort(Nb);for(let I=0,V=c.length;I<V;I++){let O=c[I],{color:F,intensity:X,distance:Q}=O,k=null;if(O.shadow&&O.shadow.map)if(O.shadow.map.texture.format===Fs)k=O.shadow.map.texture;else k=O.shadow.map.depthTexture||O.shadow.map.texture;if(O.isAmbientLight)u+=F.r*X,f+=F.g*X,d+=F.b*X;else if(O.isSunLight){let et=e.get(O);if(et.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,Y=n.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[_]=Y,i.sunShadowMap[_]=k;let Tt=G.getViewportCount();for(let Mt=0;Mt<Tt;Mt++)i.sunShadowMatrix[b+Mt]=G.getMatrix(Mt),i.sunShadowCascade[b+Mt]=G._cascadeData[Mt];b+=Tt,_++}i.sun[h]=et,h++}else if(O.isDirectionalLight){let et=e.get(O);if(et.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,Y=n.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=O.shadow.matrix,A++}i.directional[p]=et,p++}else if(O.isSpotLight){let et=e.get(O);et.position.setFromMatrixPosition(O.matrixWorld),et.color.copy(F).multiplyScalar(X),et.distance=Q,et.coneCos=Math.cos(O.angle),et.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),et.decay=O.decay,i.spot[S]=et;let G=O.shadow;if(O.map){if(i.spotLightMap[y]=O.map,y++,G.updateMatrices(O),O.castShadow)C++}if(i.spotLightMatrix[S]=G.matrix,O.castShadow){let Y=n.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.spotShadow[S]=Y,i.spotShadowMap[S]=k,m++}S++}else if(O.isRectAreaLight){let et=e.get(O);et.color.copy(F).multiplyScalar(X),et.halfWidth.set(O.width*0.5,0,0),et.halfHeight.set(0,O.height*0.5,0),i.rectArea[w]=et,w++}else if(O.isPointLight){let et=e.get(O);if(et.color.copy(O.color).multiplyScalar(O.intensity),et.distance=O.distance,et.decay=O.decay,O.castShadow){let G=O.shadow,Y=n.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=O.shadow.matrix,E++}i.point[g]=et,g++}else if(O.isHemisphereLight){let et=e.get(O);et.skyColor.copy(O.color).multiplyScalar(X),et.groundColor.copy(O.groundColor).multiplyScalar(X),i.hemi[M]=et,M++}}if(w>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2;else i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let N=i.hash;if(N.sunLength!==h||N.directionalLength!==p||N.pointLength!==g||N.spotLength!==S||N.rectAreaLength!==w||N.hemiLength!==M||N.numSunShadows!==_||N.numDirectionalShadows!==A||N.numPointShadows!==E||N.numSpotShadows!==m||N.numSpotMaps!==y)i.sun.length=h,i.directional.length=p,i.spot.length=S,i.rectArea.length=w,i.point.length=g,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+y-C,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=C,N.sunLength=h,N.directionalLength=p,N.pointLength=g,N.spotLength=S,N.rectAreaLength=w,N.hemiLength=M,N.numSunShadows=_,N.numDirectionalShadows=A,N.numPointShadows=E,N.numSpotShadows=m,N.numSpotMaps=y,i.version=Lb++}function l(c,u){let f=0,d=0,h=0,_=0,b=0,p=0,g=u.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){let M=c[S];if(M.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(M.isSpotLight){let A=i.spot[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),_++}else if(M.isRectAreaLight){let A=i.rectArea[b];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(M.width*0.5,0,0),A.halfHeight.set(0,M.height*0.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),b++}else if(M.isPointLight){let A=i.point[h];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),h++}else if(M.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Rm(t){let e=new Ub(t),n=[],i=[],s=[];function r(f){u.camera=f,n.length=0,i.length=0,s.length=0}function o(f){if(f.isLightProbeGrid)s.push(f);else n.push(f)}function a(f){i.push(f)}function l(){e.setup(n),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(n,f)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ob(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new Rm(t),e.set(s,[a]);else if(r>=o.length)a=new Rm(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}var Fb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bb=`uniform sampler2D shadow_pass;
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
}`,kb=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],zb=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Cm=new Ee,Lo=new P,Bu=new P;function Gb(t,e,n){let i=new Is,s=new ht,r=new ht,o=new Le,a=new bu,l=new Su,c={},u=n.maxTextureSize,f={[Pr]:hn,[hn]:Pr,[Vn]:Vn},d=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Fb,fragmentShader:Bb}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let _=new Sn;_.setAttribute("position",new mi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let b=new Fe(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let g=this.type;this.render=function(E,m,y){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(E.length===0)return;if(this.type===Ka)te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yo;let C=t.getRenderTarget(),N=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),V=t.state;if(V.setBlending(Ls),V.buffers.depth.getReversed()===!0)V.buffers.color.setClear(0,0,0,0);else V.buffers.color.setClear(1,1,1,1);V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=g!==this.type;if(O)m.traverse(function(F){if(F.material)if(Array.isArray(F.material))F.material.forEach((X)=>X.needsUpdate=!0);else F.material.needsUpdate=!0});for(let F=0,X=E.length;F<X;F++){let Q=E[F],k=Q.shadow;if(k===void 0){te("WebGLShadowMap:",Q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let et=k.getFrameExtents();if(s.multiply(et),r.copy(k.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/et.x),s.x=r.x*et.x,k.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/et.y),s.y=r.y*et.y,k.mapSize.y=r.y}let G=t.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||O===!0){if(k.map!==null){if(k.map.depthTexture!==null)k.map.depthTexture.dispose(),k.map.depthTexture=null;k.map.dispose()}if(this.type===Cr){if(Q.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Xn(s.x,s.y,{format:Fs,type:vi,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),k.map.texture.name=Q.name+".shadowMap",k.map.depthTexture=new as(s.x,s.y,xi),k.map.depthTexture.name=Q.name+".shadowMapDepth",k.map.depthTexture.format=Os,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ln,k.map.depthTexture.magFilter=Ln}else{if(Q.isPointLight)k.map=new Fl(s.x),k.map.depthTexture=new gl(s.x,rs);else k.map=new Xn(s.x,s.y),k.map.depthTexture=new as(s.x,s.y,rs);if(k.map.depthTexture.name=Q.name+".shadowMap",k.map.depthTexture.format=Os,this.type===yo)k.map.depthTexture.compareFunction=G?ru:su,k.map.depthTexture.minFilter=Wn,k.map.depthTexture.magFilter=Wn;else k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ln,k.map.depthTexture.magFilter=Ln}k.camera.updateProjectionMatrix()}if(k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y))k.map.setSize(s.x,s.y);let Y=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();if(Q.isPointLight!==!0)k.updateMatrices(Q,y);let Tt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let Mt=0;Mt<Y;Mt++){let K=k.getCamera(Mt);if(Q.isPointLight){let{camera:lt,matrix:Dt}=k,ct=Q.distance||lt.far;if(ct!==lt.far)lt.far=ct,lt.updateProjectionMatrix();Lo.setFromMatrixPosition(Q.matrixWorld),lt.position.copy(Lo),Bu.copy(lt.position),Bu.add(kb[Mt]),lt.up.copy(zb[Mt]),lt.lookAt(Bu),lt.updateMatrixWorld(),Dt.makeTranslation(-Lo.x,-Lo.y,-Lo.z),Cm.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Cm,lt.coordinateSystem,lt.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)t.setRenderTarget(k.map,Mt),t.clear();else{if(Mt===0)t.setRenderTarget(k.map),t.clear();let lt=k.getViewport(Mt);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),V.viewport(o)}i=k.getFrustum(Mt),M(m,y,K,Q,Tt,this.type)}if(k.isPointLightShadow!==!0&&this.type===Cr)S(k,y);k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,t.setRenderTarget(C,N,I)};function S(E,m){let y=e.update(b);if(d.defines.VSM_SAMPLES!==E.blurSamples)d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new Xn(s.x,s.y,{format:Fs,type:vi});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(m,null,y,d,b,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(m,null,y,h,b,null)}function w(E,m,y,C){let N=null,I=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)N=I;else if(N=y.isPointLight===!0?l:a,t.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let V=N.uuid,O=m.uuid,F=c[V];if(F===void 0)F={},c[V]=F;let X=F[O];if(X===void 0)X=N.clone(),F[O]=X,m.addEventListener("dispose",A);N=X}if(N.visible=m.visible,N.wireframe=m.wireframe,C===Cr)N.side=m.shadowSide!==null?m.shadowSide:m.side;else N.side=m.shadowSide!==null?m.shadowSide:f[m.side];if(N.alphaMap=m.alphaMap,N.alphaTest=m.alphaToCoverage===!0?0.5:m.alphaTest,N.map=m.map,N.clipShadows=m.clipShadows,N.clippingPlanes=m.clippingPlanes,N.clipIntersection=m.clipIntersection,N.displacementMap=m.displacementMap,N.displacementScale=m.displacementScale,N.displacementBias=m.displacementBias,N.wireframeLinewidth=m.wireframeLinewidth,N.linewidth=m.linewidth,y.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let V=t.properties.get(N);V.light=y}return N}function M(E,m,y,C,N,I){if(E.visible===!1)return;if(E.layers.test(N)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&I===Cr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let F=e.update(E),X=E.material;if(Array.isArray(X)){let Q=F.groups;for(let k=0,et=Q.length;k<et;k++){let G=Q[k],Y=X[G.materialIndex];if(Y&&Y.visible){let Tt=w(E,Y,C,I);E.onBeforeShadow(t,E,m,y,F,Tt,G),t.renderBufferDirect(y,null,F,Tt,E,G),E.onAfterShadow(t,E,m,y,F,Tt,G)}}}else if(X.visible){let Q=w(E,X,C,I);E.onBeforeShadow(t,E,m,y,F,Q,null),t.renderBufferDirect(y,null,F,Q,E,null),E.onAfterShadow(t,E,m,y,F,Q,null)}}}let O=E.children;for(let F=0,X=O.length;F<X;F++)M(O[F],m,y,C,N,I)}function A(E){E.target.removeEventListener("dispose",A);for(let y in c){let C=c[y],N=E.target.uuid;if(N in C)C[N].dispose(),delete C[N]}}}function Hb(t,e){function n(){let R=!1,J=new Le,st=null,pt=new Le(0,0,0,0);return{setMask:function(At){if(st!==At&&!R)t.colorMask(At,At,At,At),st=At},setLocked:function(At){R=At},setClear:function(At,Pt,Nt,_t,oe){if(oe===!0)At*=_t,Pt*=_t,Nt*=_t;if(J.set(At,Pt,Nt,_t),pt.equals(J)===!1)t.clearColor(At,Pt,Nt,_t),pt.copy(J)},reset:function(){R=!1,st=null,pt.set(-1,0,0,0)}}}function i(){let R=!1,J=!1,st=null,pt=null,At=null;return{setReversed:function(Pt){if(J!==Pt){let Nt=e.get("EXT_clip_control");if(Pt)Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT);else Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);J=Pt;let _t=At;At=null,this.setClear(_t)}},getReversed:function(){return J},setTest:function(Pt){if(Pt)dt(t.DEPTH_TEST);else Kt(t.DEPTH_TEST)},setMask:function(Pt){if(st!==Pt&&!R)t.depthMask(Pt),st=Pt},setFunc:function(Pt){if(J)Pt=Yp[Pt];if(pt!==Pt){switch(Pt){case xp:t.depthFunc(t.NEVER);break;case vp:t.depthFunc(t.ALWAYS);break;case yp:t.depthFunc(t.LESS);break;case uh:t.depthFunc(t.LEQUAL);break;case bp:t.depthFunc(t.EQUAL);break;case Sp:t.depthFunc(t.GEQUAL);break;case Mp:t.depthFunc(t.GREATER);break;case wp:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}pt=Pt}},setLocked:function(Pt){R=Pt},setClear:function(Pt){if(At!==Pt){if(At=Pt,J)Pt=1-Pt;t.clearDepth(Pt)}},reset:function(){R=!1,st=null,pt=null,At=null,J=!1}}}function s(){let R=!1,J=null,st=null,pt=null,At=null,Pt=null,Nt=null,_t=null,oe=null;return{setTest:function(Xt){if(!R)if(Xt)dt(t.STENCIL_TEST);else Kt(t.STENCIL_TEST)},setMask:function(Xt){if(J!==Xt&&!R)t.stencilMask(Xt),J=Xt},setFunc:function(Xt,Rt,fe){if(st!==Xt||pt!==Rt||At!==fe)t.stencilFunc(Xt,Rt,fe),st=Xt,pt=Rt,At=fe},setOp:function(Xt,Rt,fe){if(Pt!==Xt||Nt!==Rt||_t!==fe)t.stencilOp(Xt,Rt,fe),Pt=Xt,Nt=Rt,_t=fe},setLocked:function(Xt){R=Xt},setClear:function(Xt){if(oe!==Xt)t.clearStencil(Xt),oe=Xt},reset:function(){R=!1,J=null,st=null,pt=null,At=null,Pt=null,Nt=null,_t=null,oe=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,u={},f={},d={},h=new WeakMap,_=[],b=null,p=!1,g=null,S=null,w=null,M=null,A=null,E=null,m=null,y=new he(0,0,0),C=0,N=!1,I=null,V=null,O=null,F=null,X=null,Q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,et=0,G=t.getParameter(t.VERSION);if(G.indexOf("WebGL")!==-1)et=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=et>=1;else if(G.indexOf("OpenGL ES")!==-1)et=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=et>=2;let Y=null,Tt={},Mt=t.getParameter(t.SCISSOR_BOX),K=t.getParameter(t.VIEWPORT),lt=new Le().fromArray(Mt),Dt=new Le().fromArray(K);function ct(R,J,st,pt){let At=new Uint8Array(4),Pt=t.createTexture();t.bindTexture(R,Pt),t.texParameteri(R,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(R,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Nt=0;Nt<st;Nt++)if(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)t.texImage3D(J,0,t.RGBA,1,1,pt,0,t.RGBA,t.UNSIGNED_BYTE,At);else t.texImage2D(J+Nt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,At);return Pt}let ut={};ut[t.TEXTURE_2D]=ct(t.TEXTURE_2D,t.TEXTURE_2D,1),ut[t.TEXTURE_CUBE_MAP]=ct(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[t.TEXTURE_2D_ARRAY]=ct(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ut[t.TEXTURE_3D]=ct(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(t.DEPTH_TEST),o.setFunc(uh),Vt(!1),Wt(ah),dt(t.CULL_FACE),wt(Ls);function dt(R){if(u[R]!==!0)t.enable(R),u[R]=!0}function Kt(R){if(u[R]!==!1)t.disable(R),u[R]=!1}function kt(R,J){if(R===t.FRAMEBUFFER){if(d[t.DRAW_FRAMEBUFFER]===J&&d[t.READ_FRAMEBUFFER]===J)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,J),d[t.DRAW_FRAMEBUFFER]=J,d[t.READ_FRAMEBUFFER]=J,!0}if(d[R]===J)return!1;return t.bindFramebuffer(R,J),d[R]=J,!0}function Ot(R){if(R===t.FRAMEBUFFER)R=t.DRAW_FRAMEBUFFER;return d[R]||null}function Zt(R,J){let st=_,pt=!1;if(R){if(st=h.get(J),st===void 0)st=[],h.set(J,st);let At=R.textures;if(st.length!==At.length||st[0]!==t.COLOR_ATTACHMENT0){for(let Pt=0,Nt=At.length;Pt<Nt;Pt++)st[Pt]=t.COLOR_ATTACHMENT0+Pt;st.length=At.length,pt=!0}}else if(st[0]!==t.BACK)st[0]=t.BACK,pt=!0;if(pt)t.drawBuffers(st)}function tt(R){if(b!==R)return t.useProgram(R),b=R,!0;return!1}let at={[Ir]:t.FUNC_ADD,[Qf]:t.FUNC_SUBTRACT,[tp]:t.FUNC_REVERSE_SUBTRACT};at[ep]=t.MIN,at[np]=t.MAX;let ft={[ip]:t.ZERO,[sp]:t.ONE,[rp]:t.SRC_COLOR,[ap]:t.SRC_ALPHA,[fp]:t.SRC_ALPHA_SATURATE,[up]:t.DST_COLOR,[cp]:t.DST_ALPHA,[op]:t.ONE_MINUS_SRC_COLOR,[lp]:t.ONE_MINUS_SRC_ALPHA,[dp]:t.ONE_MINUS_DST_COLOR,[hp]:t.ONE_MINUS_DST_ALPHA,[pp]:t.CONSTANT_COLOR,[mp]:t.ONE_MINUS_CONSTANT_COLOR,[gp]:t.CONSTANT_ALPHA,[_p]:t.ONE_MINUS_CONSTANT_ALPHA};function wt(R,J,st,pt,At,Pt,Nt,_t,oe,Xt){if(R===Ls){if(p===!0)Kt(t.BLEND),p=!1;return}if(p===!1)dt(t.BLEND),p=!0;if(R!==jf){if(R!==g||Xt!==N){if(S!==Ir||A!==Ir)t.blendEquation(t.FUNC_ADD),S=Ir,A=Ir;if(Xt)switch(R){case bo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case lh:t.blendFunc(t.ONE,t.ONE);break;case ch:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case hh:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Qt("WebGLState: Invalid blending: ",R);break}else switch(R){case bo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case lh:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case ch:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",R);break}w=null,M=null,E=null,m=null,y.set(0,0,0),C=0,g=R,N=Xt}return}if(At=At||J,Pt=Pt||st,Nt=Nt||pt,J!==S||At!==A)t.blendEquationSeparate(at[J],at[At]),S=J,A=At;if(st!==w||pt!==M||Pt!==E||Nt!==m)t.blendFuncSeparate(ft[st],ft[pt],ft[Pt],ft[Nt]),w=st,M=pt,E=Pt,m=Nt;if(_t.equals(y)===!1||oe!==C)t.blendColor(_t.r,_t.g,_t.b,oe),y.copy(_t),C=oe;g=R,N=!1}function Et(R,J){R.side===Vn?Kt(t.CULL_FACE):dt(t.CULL_FACE);let st=R.side===hn;if(J)st=!st;Vt(st),R.blending===bo&&R.transparent===!1?wt(Ls):wt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let pt=R.stencilWrite;if(a.setTest(pt),pt)a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);de(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?dt(t.SAMPLE_ALPHA_TO_COVERAGE):Kt(t.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(R){if(I!==R){if(R)t.frontFace(t.CW);else t.frontFace(t.CCW);I=R}}function Wt(R){if(R!==Jf){if(dt(t.CULL_FACE),R!==V)if(R===ah)t.cullFace(t.BACK);else if(R===Kf)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Kt(t.CULL_FACE);V=R}function ce(R){if(R!==O){if(k)t.lineWidth(R);O=R}}function de(R,J,st){if(R){if(dt(t.POLYGON_OFFSET_FILL),F!==J||X!==st){if(F=J,X=st,o.getReversed())J=-J,st=-st;t.polygonOffset(J,st)}}else Kt(t.POLYGON_OFFSET_FILL)}function ve(R){if(R)dt(t.SCISSOR_TEST);else Kt(t.SCISSOR_TEST)}function L(R){if(R===void 0)R=t.TEXTURE0+Q-1;if(Y!==R)t.activeTexture(R),Y=R}function We(R,J,st){if(st===void 0)if(Y===null)st=t.TEXTURE0+Q-1;else st=Y;let pt=Tt[st];if(pt===void 0)pt={type:void 0,texture:void 0},Tt[st]=pt;if(pt.type!==R||pt.texture!==J){if(Y!==st)t.activeTexture(st),Y=st;t.bindTexture(R,J||ut[R]),pt.type=R,pt.texture=J}}function re(){let R=Tt[Y];if(R!==void 0&&R.type!==void 0)t.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function Be(){try{t.compressedTexImage2D(...arguments)}catch(R){Qt("WebGLState:",R)}}function vt(){try{t.compressedTexImage3D(...arguments)}catch(R){Qt("WebGLState:",R)}}function we(){try{t.texSubImage2D(...arguments)}catch(R){Qt("WebGLState:",R)}}function jt(){try{t.texSubImage3D(...arguments)}catch(R){Qt("WebGLState:",R)}}function ne(){try{t.compressedTexSubImage2D(...arguments)}catch(R){Qt("WebGLState:",R)}}function Xe(){try{t.compressedTexSubImage3D(...arguments)}catch(R){Qt("WebGLState:",R)}}function T(){try{t.texStorage2D(...arguments)}catch(R){Qt("WebGLState:",R)}}function x(){try{t.texStorage3D(...arguments)}catch(R){Qt("WebGLState:",R)}}function z(){try{t.texImage2D(...arguments)}catch(R){Qt("WebGLState:",R)}}function ot(){try{t.texImage3D(...arguments)}catch(R){Qt("WebGLState:",R)}}function it(R){if(f[R]!==void 0)return f[R];else return t.getParameter(R)}function gt(R,J){if(f[R]!==J)t.pixelStorei(R,J),f[R]=J}function yt(R){if(lt.equals(R)===!1)t.scissor(R.x,R.y,R.z,R.w),lt.copy(R)}function Z(R){if(Dt.equals(R)===!1)t.viewport(R.x,R.y,R.z,R.w),Dt.copy(R)}function j(R,J){let st=c.get(J);if(st===void 0)st=new WeakMap,c.set(J,st);let pt=st.get(R);if(pt===void 0)pt=t.getUniformBlockIndex(J,R.name),t.uniformBlockBinding(J,pt,pt),st.set(R,pt)}function xt(R,J,st){let At=c.get(J).get(R);if(l[At]!==st)t.bindBufferBase(t.UNIFORM_BUFFER,At,st),l[At]=st}function $t(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},f={},Y=null,Tt={},d={},l={},h=new WeakMap,_=[],b=null,p=!1,g=null,S=null,w=null,M=null,A=null,E=null,m=null,y=new he(0,0,0),C=0,N=!1,I=null,V=null,O=null,F=null,X=null,lt.set(0,0,t.canvas.width,t.canvas.height),Dt.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Kt,bindFramebuffer:kt,getBoundFramebuffer:Ot,drawBuffers:Zt,useProgram:tt,setBlending:wt,setMaterial:Et,setFlipSided:Vt,setCullFace:Wt,setLineWidth:ce,setPolygonOffset:de,setScissorTest:ve,activeTexture:L,bindTexture:We,unbindTexture:re,compressedTexImage2D:Be,compressedTexImage3D:vt,texImage2D:z,texImage3D:ot,pixelStorei:gt,getParameter:it,updateUBOMapping:j,uniformBlockBinding:xt,texStorage2D:T,texStorage3D:x,texSubImage2D:we,texSubImage3D:jt,compressedTexSubImage2D:ne,compressedTexSubImage3D:Xe,scissor:yt,viewport:Z,reset:$t}}function Vb(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,u=new WeakMap,f=new Set,d,h=new WeakMap,_=new Set,b=new FinalizationRegistry((T)=>_.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function g(T,x){return p?new OffscreenCanvas(T,x):mo("canvas")}function S(T,x,z){let ot=1,it=Xe(T);if(it.width>z||it.height>z)ot=z/Math.max(it.width,it.height);if(ot<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let gt=Math.floor(ot*it.width),yt=Math.floor(ot*it.height);if(d===void 0)d=g(gt,yt);let Z=x?g(gt,yt):d;return Z.width=gt,Z.height=yt,Z.getContext("2d").drawImage(T,0,0,gt,yt),te("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+gt+"x"+yt+")."),Z}else{if("data"in T)te("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+").");return T}return T}function w(T){if(T.type===xi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return T.generateMipmaps}function M(T){t.generateMipmap(T)}function A(T){if(T.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function E(T,x,z,ot,it,gt=!1){if(T!==null){if(t[T]!==void 0)return t[T];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let yt;if(ot){if(yt=e.get("EXT_texture_norm16"),!yt)te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Z=x;if(x===t.RED){if(z===t.FLOAT)Z=t.R32F;if(z===t.HALF_FLOAT)Z=t.R16F;if(z===t.UNSIGNED_BYTE)Z=t.R8;if(z===t.UNSIGNED_SHORT&&yt)Z=yt.R16_EXT;if(z===t.SHORT&&yt)Z=yt.R16_SNORM_EXT}if(x===t.RED_INTEGER){if(z===t.UNSIGNED_BYTE)Z=t.R8UI;if(z===t.UNSIGNED_SHORT)Z=t.R16UI;if(z===t.UNSIGNED_INT)Z=t.R32UI;if(z===t.BYTE)Z=t.R8I;if(z===t.SHORT)Z=t.R16I;if(z===t.INT)Z=t.R32I}if(x===t.RG){if(z===t.FLOAT)Z=t.RG32F;if(z===t.HALF_FLOAT)Z=t.RG16F;if(z===t.UNSIGNED_BYTE)Z=t.RG8;if(z===t.UNSIGNED_SHORT&&yt)Z=yt.RG16_EXT;if(z===t.SHORT&&yt)Z=yt.RG16_SNORM_EXT}if(x===t.RG_INTEGER){if(z===t.UNSIGNED_BYTE)Z=t.RG8UI;if(z===t.UNSIGNED_SHORT)Z=t.RG16UI;if(z===t.UNSIGNED_INT)Z=t.RG32UI;if(z===t.BYTE)Z=t.RG8I;if(z===t.SHORT)Z=t.RG16I;if(z===t.INT)Z=t.RG32I}if(x===t.RGB_INTEGER){if(z===t.UNSIGNED_BYTE)Z=t.RGB8UI;if(z===t.UNSIGNED_SHORT)Z=t.RGB16UI;if(z===t.UNSIGNED_INT)Z=t.RGB32UI;if(z===t.BYTE)Z=t.RGB8I;if(z===t.SHORT)Z=t.RGB16I;if(z===t.INT)Z=t.RGB32I}if(x===t.RGBA_INTEGER){if(z===t.UNSIGNED_BYTE)Z=t.RGBA8UI;if(z===t.UNSIGNED_SHORT)Z=t.RGBA16UI;if(z===t.UNSIGNED_INT)Z=t.RGBA32UI;if(z===t.BYTE)Z=t.RGBA8I;if(z===t.SHORT)Z=t.RGBA16I;if(z===t.INT)Z=t.RGBA32I}if(x===t.RGB){if(z===t.UNSIGNED_SHORT&&yt)Z=yt.RGB16_EXT;if(z===t.SHORT&&yt)Z=yt.RGB16_SNORM_EXT;if(z===t.UNSIGNED_INT_5_9_9_9_REV)Z=t.RGB9_E5;if(z===t.UNSIGNED_INT_10F_11F_11F_REV)Z=t.R11F_G11F_B10F}if(x===t.RGBA){let j=gt?iu:_e.getTransfer(it);if(z===t.FLOAT)Z=t.RGBA32F;if(z===t.HALF_FLOAT)Z=t.RGBA16F;if(z===t.UNSIGNED_BYTE)Z=j===Ce?t.SRGB8_ALPHA8:t.RGBA8;if(z===t.UNSIGNED_SHORT&&yt)Z=yt.RGBA16_EXT;if(z===t.SHORT&&yt)Z=yt.RGBA16_SNORM_EXT;if(z===t.UNSIGNED_SHORT_4_4_4_4)Z=t.RGBA4;if(z===t.UNSIGNED_SHORT_5_5_5_1)Z=t.RGB5_A1}if(Z===t.R16F||Z===t.R32F||Z===t.RG16F||Z===t.RG32F||Z===t.RGBA16F||Z===t.RGBA32F)e.get("EXT_color_buffer_float");return Z}function m(T,x){let z;if(T){if(x===null||x===rs||x===Us)z=t.DEPTH24_STENCIL8;else if(x===xi)z=t.DEPTH32F_STENCIL8;else if(x===To)z=t.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(x===null||x===rs||x===Us)z=t.DEPTH_COMPONENT24;else if(x===xi)z=t.DEPTH_COMPONENT32F;else if(x===To)z=t.DEPTH_COMPONENT16;return z}function y(T,x){if(w(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ln&&T.minFilter!==Wn)return Math.log2(Math.max(x.width,x.height))+1;else if(T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return x.mipmaps.length;else return 1}function C(T){let x=new WeakRef(T);i.get(T).__ref=x,_.add(x),b.register(T,x,x)}function N(T){let x=i.get(T).__ref;if(x===void 0)return;_.delete(x),b.unregister(x)}function I(T){O(T.target)}function V(T){F(T.target)}function O(T){if(T.removeEventListener("dispose",I),N(T),Q(T),T.isVideoTexture)u.delete(T);if(T.isHTMLTexture)f.delete(T)}function F(T){T.removeEventListener("dispose",V),N(T),et(T)}function X(){for(let T of _){let x=T.deref();if(x===void 0)continue;if(x.isRenderTarget===!0)F(x);else O(x)}_.clear(),f.clear()}function Q(T){let x=i.get(T);if(x.__webglInit===void 0)return;let z=T.source,ot=h.get(z);if(ot){let it=ot[x.__cacheKey];if(it.usedTimes--,it.usedTimes===0)k(T);if(Object.keys(ot).length===0)h.delete(z)}i.remove(T)}function k(T){let x=i.get(T);t.deleteTexture(x.__webglTexture);let z=T.source,ot=h.get(z);delete ot[x.__cacheKey],o.memory.textures--}function et(T){let x=i.get(T);if(x.__depthDisposeCallback)x.__depthDisposeCallback();let z=T.depthTexture;if(z&&z.renderTarget===T)O(z);if(T.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(x.__webglFramebuffer[it]))for(let gt=0;gt<x.__webglFramebuffer[it].length;gt++)t.deleteFramebuffer(x.__webglFramebuffer[it][gt]);else t.deleteFramebuffer(x.__webglFramebuffer[it]);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer[it])}else{if(Array.isArray(x.__webglFramebuffer))for(let it=0;it<x.__webglFramebuffer.length;it++)t.deleteFramebuffer(x.__webglFramebuffer[it]);else t.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer);if(x.__webglMultisampledFramebuffer)t.deleteFramebuffer(x.__webglMultisampledFramebuffer);if(x.__webglColorRenderbuffer){for(let it=0;it<x.__webglColorRenderbuffer.length;it++)if(x.__webglColorRenderbuffer[it])t.deleteRenderbuffer(x.__webglColorRenderbuffer[it])}if(x.__webglDepthRenderbuffer)t.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ot=T.textures;for(let it=0,gt=ot.length;it<gt;it++){let yt=i.get(ot[it]);if(yt.__webglTexture)t.deleteTexture(yt.__webglTexture),o.memory.textures--;i.remove(ot[it])}i.remove(T)}let G=0;function Y(){G=0}function Tt(){return G}function Mt(T){G=T}function K(){let T=G;if(T>=s.maxTextures)te("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures);return G+=1,T}function lt(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function Dt(T,x){let z=i.get(T);if(T.isVideoTexture)jt(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){let ot=T.image;if(ot===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(z,T,x);return}}else if(T.isExternalTexture)z.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,z.__webglTexture,t.TEXTURE0+x)}function ct(T,x){let z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){wt(z,T,x);return}else if(T.isExternalTexture)z.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,z.__webglTexture,t.TEXTURE0+x)}function ut(T,x){let z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){wt(z,T,x);return}n.bindTexture(t.TEXTURE_3D,z.__webglTexture,t.TEXTURE0+x)}function dt(T,x){let z=i.get(T);if(T.version>0&&z.__version!==T.version){Et(z,T,x);return}n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+x)}let Kt={[Rp]:t.REPEAT,[ja]:t.CLAMP_TO_EDGE,[Cp]:t.MIRRORED_REPEAT},kt={[Ln]:t.NEAREST,[Qa]:t.NEAREST_MIPMAP_NEAREST,[xh]:t.NEAREST_MIPMAP_LINEAR,[Wn]:t.LINEAR,[Pp]:t.LINEAR_MIPMAP_NEAREST,[Dr]:t.LINEAR_MIPMAP_LINEAR},Ot={[kp]:t.NEVER,[ou]:t.ALWAYS,[zp]:t.LESS,[su]:t.LEQUAL,[Gp]:t.EQUAL,[ru]:t.GEQUAL,[Hp]:t.GREATER,[Vp]:t.NOTEQUAL};function Zt(T,x){let{magFilter:z,minFilter:ot}=x;if(x.type===xi&&x.format!==Os&&x.format!==Bi&&e.has("OES_texture_float_linear")===!1){if(z!==Ln||ot!==Ln&&ot!==Qa)pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");z=Ln,ot=ot!==Ln&&ot!==Wn&&x.mipmaps.length>0?Qa:Ln}if(t.texParameteri(T,t.TEXTURE_WRAP_S,Kt[x.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,Kt[x.wrapT]),T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)t.texParameteri(T,t.TEXTURE_WRAP_R,Kt[x.wrapR]);if(t.texParameteri(T,t.TEXTURE_MAG_FILTER,kt[z]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,kt[ot]),x.compareFunction)t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,Ot[x.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ln)return;if(x.minFilter!==xh&&x.minFilter!==Dr)return;if(x.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let it=e.get("EXT_texture_filter_anisotropic");t.texParameterf(T,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function tt(T,x){let z=!1;if(T.__webglInit===void 0)T.__webglInit=!0,x.addEventListener("dispose",I),C(x);let ot=x.source,it=h.get(ot);if(it===void 0)it={},h.set(ot,it);let gt=lt(x);if(gt!==T.__cacheKey){if(it[gt]===void 0)it[gt]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,z=!0;it[gt].usedTimes++;let yt=it[T.__cacheKey];if(yt!==void 0){if(it[T.__cacheKey].usedTimes--,yt.usedTimes===0)k(x)}T.__cacheKey=gt,T.__webglTexture=it[gt].texture}return z}function at(T,x,z){return Math.floor(Math.floor(T/z)/x)}function ft(T,x,z,ot){let gt=T.updateRanges;if(gt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,x.width,x.height,z,ot,x.data);else{gt.sort(($t,R)=>$t.start-R.start);let yt=0;for(let $t=1;$t<gt.length;$t++){let R=gt[yt],J=gt[$t],st=R.start+R.count,pt=at(J.start,x.width,4),At=at(R.start,x.width,4);if(J.start<=st+1&&pt===At&&at(J.start+J.count-1,x.width,4)===pt)R.count=Math.max(R.count,J.start+J.count-R.start);else++yt,gt[yt]=J}gt.length=yt+1;let Z=n.getParameter(t.UNPACK_ROW_LENGTH),j=n.getParameter(t.UNPACK_SKIP_PIXELS),xt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,x.width);for(let $t=0,R=gt.length;$t<R;$t++){let J=gt[$t],st=Math.floor(J.start/4),pt=Math.ceil(J.count/4),At=st%x.width,Pt=Math.floor(st/x.width),Nt=pt,_t=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,At),n.pixelStorei(t.UNPACK_SKIP_ROWS,Pt),n.texSubImage2D(t.TEXTURE_2D,0,At,Pt,Nt,1,z,ot,x.data)}T.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Z),n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,xt)}}function wt(T,x,z){let ot=t.TEXTURE_2D;if(x.isDataArrayTexture||x.isCompressedArrayTexture)ot=t.TEXTURE_2D_ARRAY;if(x.isData3DTexture)ot=t.TEXTURE_3D;let it=tt(T,x),gt=x.source;n.bindTexture(ot,T.__webglTexture,t.TEXTURE0+z);let yt=i.get(gt);if(gt.version!==yt.__version||it===!0){if(n.activeTexture(t.TEXTURE0+z),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let _t=_e.getPrimaries(_e.workingColorSpace),oe=x.colorSpace===Bs?null:_e.getPrimaries(x.colorSpace),Xt=x.colorSpace===Bs||_t===oe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment);let j=S(x.image,!1,s.maxTextureSize);j=ne(x,j);let xt=r.convert(x.format,x.colorSpace),$t=r.convert(x.type),R=E(x.internalFormat,xt,$t,x.normalized,x.colorSpace,x.isVideoTexture);Zt(ot,x);let J,st=x.mipmaps,pt=x.isVideoTexture!==!0,At=yt.__version===void 0||it===!0,Pt=gt.dataReady,Nt=y(x,j);if(x.isDepthTexture){if(R=m(x.format===Bi,x.type),At)if(pt)n.texStorage2D(t.TEXTURE_2D,1,R,j.width,j.height);else n.texImage2D(t.TEXTURE_2D,0,R,j.width,j.height,0,xt,$t,null)}else if(x.isDataTexture)if(st.length>0){if(pt&&At)n.texStorage2D(t.TEXTURE_2D,Nt,R,st[0].width,st[0].height);for(let _t=0,oe=st.length;_t<oe;_t++)if(J=st[_t],pt){if(Pt)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,J.width,J.height,xt,$t,J.data)}else n.texImage2D(t.TEXTURE_2D,_t,R,J.width,J.height,0,xt,$t,J.data);x.generateMipmaps=!1}else if(pt){if(At)n.texStorage2D(t.TEXTURE_2D,Nt,R,j.width,j.height);if(Pt)ft(x,j,xt,$t)}else n.texImage2D(t.TEXTURE_2D,0,R,j.width,j.height,0,xt,$t,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){if(pt&&At)n.texStorage3D(t.TEXTURE_2D_ARRAY,Nt,R,st[0].width,st[0].height,j.depth);for(let _t=0,oe=st.length;_t<oe;_t++)if(J=st[_t],x.format!==Fi)if(xt!==null)if(pt){if(Pt)if(x.layerUpdates.size>0){let Xt=Ou(J.width,J.height,x.format,x.type);for(let Rt of x.layerUpdates){let fe=J.data.subarray(Rt*Xt/J.data.BYTES_PER_ELEMENT,(Rt+1)*Xt/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,Rt,J.width,J.height,1,xt,fe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,0,J.width,J.height,j.depth,xt,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,_t,R,J.width,J.height,j.depth,0,J.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(Pt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,0,J.width,J.height,j.depth,xt,$t,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,_t,R,J.width,J.height,j.depth,0,xt,$t,J.data);if(x.layerUpdates.size>0)x.clearLayerUpdates()}else{if(pt&&At)n.texStorage2D(t.TEXTURE_2D,Nt,R,st[0].width,st[0].height);for(let _t=0,oe=st.length;_t<oe;_t++)if(J=st[_t],x.format!==Fi)if(xt!==null)if(pt){if(Pt)n.compressedTexSubImage2D(t.TEXTURE_2D,_t,0,0,J.width,J.height,xt,J.data)}else n.compressedTexImage2D(t.TEXTURE_2D,_t,R,J.width,J.height,0,J.data);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(Pt)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,J.width,J.height,xt,$t,J.data)}else n.texImage2D(t.TEXTURE_2D,_t,R,J.width,J.height,0,xt,$t,J.data)}else if(x.isDataArrayTexture)if(pt){if(At)n.texStorage3D(t.TEXTURE_2D_ARRAY,Nt,R,j.width,j.height,j.depth);if(Pt)if(x.layerUpdates.size>0){let _t=Ou(j.width,j.height,x.format,x.type);for(let oe of x.layerUpdates){let Xt=j.data.subarray(oe*_t/j.data.BYTES_PER_ELEMENT,(oe+1)*_t/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,oe,j.width,j.height,1,xt,$t,Xt)}x.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,xt,$t,j.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,R,j.width,j.height,j.depth,0,xt,$t,j.data);else if(x.isData3DTexture)if(pt){if(At)n.texStorage3D(t.TEXTURE_3D,Nt,R,j.width,j.height,j.depth);if(Pt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,xt,$t,j.data)}else n.texImage3D(t.TEXTURE_3D,0,R,j.width,j.height,j.depth,0,xt,$t,j.data);else if(x.isFramebufferTexture){if(At)if(pt)n.texStorage2D(t.TEXTURE_2D,Nt,R,j.width,j.height);else{let _t=j.width,oe=j.height;for(let Xt=0;Xt<Nt;Xt++)n.texImage2D(t.TEXTURE_2D,Xt,R,_t,oe,0,xt,$t,null),_t>>=1,oe>>=1}}else if(x.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let _t=t.canvas;if(_t.getAttribute("content")!=="drawable")_t.setAttribute("content","drawable");if(!j.hasAttribute("drawable"))j.setAttribute("drawable","");if(j.parentNode!==_t){_t.appendChild(j),f.add(x),_t.onpaint=(fe)=>{let Ge=fe.changedElements;for(let zn of f)if(Ge.includes(zn.image))zn.needsUpdate=!0},_t.requestPaint();return}let oe;try{oe=_t.getElementImageDefaultSize(j)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;_t.requestPaint();return}let Xt=Math.ceil(oe.width),Rt=Math.ceil(oe.height);if(Xt===0||Rt===0)return;if(At||T.__width!==Xt||T.__height!==Rt)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Xt,Rt,0,t.RGBA,t.UNSIGNED_BYTE,null),T.__width=Xt,T.__height=Rt;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,j,{width:Xt,height:Rt}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(st.length>0){if(pt&&At){let _t=Xe(st[0]);n.texStorage2D(t.TEXTURE_2D,Nt,R,_t.width,_t.height)}for(let _t=0,oe=st.length;_t<oe;_t++)if(J=st[_t],pt){if(Pt)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,xt,$t,J)}else n.texImage2D(t.TEXTURE_2D,_t,R,xt,$t,J);x.generateMipmaps=!1}else if(pt){if(At){let _t=Xe(j);n.texStorage2D(t.TEXTURE_2D,Nt,R,_t.width,_t.height)}if(Pt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,xt,$t,j)}else n.texImage2D(t.TEXTURE_2D,0,R,xt,$t,j);if(w(x)&&x.mipmapsAutoUpdate===!0)M(ot);if(yt.__version=gt.version,x.onUpdate)x.onUpdate(x)}T.__version=x.version}function Et(T,x,z){if(x.image.length!==6)return;let ot=tt(T,x),it=x.source;n.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+z);let gt=i.get(it);if(it.version!==gt.__version||ot===!0){n.activeTexture(t.TEXTURE0+z);let yt=_e.getPrimaries(_e.workingColorSpace),Z=x.colorSpace===Bs?null:_e.getPrimaries(x.colorSpace),j=x.colorSpace===Bs||yt===Z?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let xt=x.isCompressedTexture||x.image[0].isCompressedTexture,$t=x.image[0]&&x.image[0].isDataTexture,R=[];for(let Rt=0;Rt<6;Rt++){if(!xt&&!$t)R[Rt]=S(x.image[Rt],!0,s.maxCubemapSize);else R[Rt]=$t?x.image[Rt].image:x.image[Rt];R[Rt]=ne(x,R[Rt])}let J=R[0],st=r.convert(x.format,x.colorSpace),pt=r.convert(x.type),At=E(x.internalFormat,st,pt,x.normalized,x.colorSpace),Pt=x.isVideoTexture!==!0,Nt=gt.__version===void 0||ot===!0,_t=it.dataReady,oe=y(x,J);Zt(t.TEXTURE_CUBE_MAP,x);let Xt;if(x.isDepthTexture){if(At=m(x.format===Bi,x.type),Nt)if(Pt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,At,J.width,J.height);else for(let Rt=0;Rt<6;Rt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,J.width,J.height,0,st,pt,null)}else if(xt){if(Pt&&Nt)n.texStorage2D(t.TEXTURE_CUBE_MAP,oe,At,J.width,J.height);for(let Rt=0;Rt<6;Rt++){Xt=R[Rt].mipmaps;for(let fe=0;fe<Xt.length;fe++){let Ge=Xt[fe];if(x.format!==Fi)if(st!==null)if(Pt){if(_t)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,0,0,Ge.width,Ge.height,st,Ge.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,At,Ge.width,Ge.height,0,Ge.data);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Pt){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,0,0,Ge.width,Ge.height,st,pt,Ge.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,At,Ge.width,Ge.height,0,st,pt,Ge.data)}}}else{if(Xt=x.mipmaps,Pt&&Nt){if(Xt.length>0)oe++;let Rt=Xe(R[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,oe,At,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if($t){if(Pt){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,R[Rt].width,R[Rt].height,st,pt,R[Rt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,R[Rt].width,R[Rt].height,0,st,pt,R[Rt].data);for(let fe=0;fe<Xt.length;fe++){let zn=Xt[fe].image[Rt].image;if(Pt){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,0,0,zn.width,zn.height,st,pt,zn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,At,zn.width,zn.height,0,st,pt,zn.data)}}else{if(Pt){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,st,pt,R[Rt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,st,pt,R[Rt]);for(let fe=0;fe<Xt.length;fe++){let Ge=Xt[fe];if(Pt){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,0,0,st,pt,Ge.image[Rt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,At,st,pt,Ge.image[Rt])}}}if(w(x)&&x.mipmapsAutoUpdate===!0)M(t.TEXTURE_CUBE_MAP);if(gt.__version=it.version,x.onUpdate)x.onUpdate(x)}T.__version=x.version}function Vt(T,x,z,ot,it,gt){let yt=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),j=E(z.internalFormat,yt,Z,z.normalized,z.colorSpace),xt=i.get(x),$t=i.get(z);if($t.__renderTarget=x,!xt.__hasExternalTextures){let R=Math.max(1,x.width>>gt),J=Math.max(1,x.height>>gt);if(it===t.TEXTURE_3D||it===t.TEXTURE_2D_ARRAY)n.texImage3D(it,gt,j,R,J,x.depth,0,yt,Z,null);else n.texImage2D(it,gt,j,R,J,0,yt,Z,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,T),we(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ot,it,$t.__webglTexture,0,vt(x));else if(it===t.TEXTURE_2D||it>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ot,it,$t.__webglTexture,gt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Wt(T,x,z){if(t.bindRenderbuffer(t.RENDERBUFFER,T),x.depthBuffer){let ot=x.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,gt=m(x.stencilBuffer,it),yt=x.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(we(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(x),gt,x.width,x.height);else if(z)t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(x),gt,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,gt,x.width,x.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,yt,t.RENDERBUFFER,T)}else{let ot=x.textures;for(let it=0;it<ot.length;it++){let gt=ot[it],yt=r.convert(gt.format,gt.colorSpace),Z=r.convert(gt.type),j=E(gt.internalFormat,yt,Z,gt.normalized,gt.colorSpace);if(we(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(x),j,x.width,x.height);else if(z)t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(x),j,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,j,x.width,x.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ce(T,x,z){let ot=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(x.depthTexture);it.__renderTarget=x;let gt=ot?x.depthTexture.image[0]:x.depthTexture.image;if(!it.__webglTexture||gt.width!==x.width||gt.height!==x.height)gt.width=x.width,gt.height=x.height,x.depthTexture.needsUpdate=!0;if(ot)dt(x.depthTexture,0);else Dt(x.depthTexture,0);let yt=it.__webglTexture,Z=vt(x),j=ot?t.TEXTURE_CUBE_MAP_POSITIVE_X+z:t.TEXTURE_2D,xt=x.depthTexture.format===Bi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(x.depthTexture.format===Os)if(we(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xt,j,yt,0,Z);else t.framebufferTexture2D(t.FRAMEBUFFER,xt,j,yt,0);else if(x.depthTexture.format===Bi)if(we(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xt,j,yt,0,Z);else t.framebufferTexture2D(t.FRAMEBUFFER,xt,j,yt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(T){let x=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let ot=T.depthTexture;if(x.__depthDisposeCallback)x.__depthDisposeCallback();if(ot){let it=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),x.__depthDisposeCallback=it}x.__boundDepthTexture=ot}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let ot=0;ot<6;ot++)ce(x.__webglFramebuffer[ot],T,ot);else if(T.texture.mipmaps.length>0)ce(x.__webglFramebuffer[0],T,0);else ce(x.__webglFramebuffer,T,0);else if(z){x.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[ot]),x.__webglDepthbuffer[ot]===void 0)x.__webglDepthbuffer[ot]=t.createRenderbuffer(),Wt(x.__webglDepthbuffer[ot],T,!1);else{let it=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,gt=x.__webglDepthbuffer[ot];t.bindRenderbuffer(t.RENDERBUFFER,gt),t.framebufferRenderbuffer(t.FRAMEBUFFER,it,t.RENDERBUFFER,gt)}}else{if(T.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer);if(x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=t.createRenderbuffer(),Wt(x.__webglDepthbuffer,T,!1);else{let it=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,gt=x.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,gt),t.framebufferRenderbuffer(t.FRAMEBUFFER,it,t.RENDERBUFFER,gt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ve(T,x,z){let ot=i.get(T);if(x!==void 0)Vt(ot.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(z!==void 0)de(T)}function L(T){let x=T.texture,z=i.get(T),ot=i.get(x);T.addEventListener("dispose",V),C(T);let it=T.textures,gt=T.isWebGLCubeRenderTarget===!0,yt=it.length>1;if(!yt){if(ot.__webglTexture===void 0)ot.__webglTexture=t.createTexture();ot.__version=x.version,o.memory.textures++}if(gt){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let j=0;j<x.mipmaps.length;j++)z.__webglFramebuffer[Z][j]=t.createFramebuffer()}else z.__webglFramebuffer[Z]=t.createFramebuffer()}else{if(x.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)z.__webglFramebuffer[Z]=t.createFramebuffer()}else z.__webglFramebuffer=t.createFramebuffer();if(yt)for(let Z=0,j=it.length;Z<j;Z++){let xt=i.get(it[Z]);if(xt.__webglTexture===void 0)xt.__webglTexture=t.createTexture(),o.memory.textures++}if(T.samples>0&&we(T)===!1){z.__webglMultisampledFramebuffer=t.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<it.length;Z++){let j=it[Z];z.__webglColorRenderbuffer[Z]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let xt=r.convert(j.format,j.colorSpace),$t=r.convert(j.type),R=E(j.internalFormat,xt,$t,j.normalized,j.colorSpace,T.isXRRenderTarget===!0),J=vt(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,R,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Z,t.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer)z.__webglDepthRenderbuffer=t.createRenderbuffer(),Wt(z.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(gt){n.bindTexture(t.TEXTURE_CUBE_MAP,ot.__webglTexture),Zt(t.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)Vt(z.__webglFramebuffer[Z][j],T,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else Vt(z.__webglFramebuffer[Z],T,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);if(w(x))M(t.TEXTURE_CUBE_MAP);else if(x.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}else if(yt){for(let Z=0,j=it.length;Z<j;Z++){let xt=it[Z],$t=i.get(xt),R=t.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)R=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(R,$t.__webglTexture),Zt(R,xt),Vt(z.__webglFramebuffer,T,xt,t.COLOR_ATTACHMENT0+Z,R,0),w(xt))M(R)}n.unbindTexture()}else{let Z=t.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)Z=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(Z,ot.__webglTexture),Zt(Z,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)Vt(z.__webglFramebuffer[j],T,x,t.COLOR_ATTACHMENT0,Z,j);else Vt(z.__webglFramebuffer,T,x,t.COLOR_ATTACHMENT0,Z,0);if(w(x))M(Z);else if(x.mipmaps.length>0)t.texParameteri(Z,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}if(T.depthBuffer)de(T)}function We(T){let x=T.textures;for(let z=0,ot=x.length;z<ot;z++){let it=x[z];if(w(it)&&it.mipmapsAutoUpdate===!0){let gt=A(T),yt=i.get(it).__webglTexture;n.bindTexture(gt,yt),M(gt),n.unbindTexture()}}}let re=[];function Be(T){if(T.samples>0){if(we(T)===!1){let{textures:x,width:z,height:ot}=T,it=t.COLOR_BUFFER_BIT,gt=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,yt=i.get(T),Z=x.length>1;if(Z)for(let xt=0;xt<x.length;xt++)n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let xt=0;xt<x.length;xt++){if(T.resolveDepthBuffer){if(T.depthBuffer)it|=t.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)it|=t.STENCIL_BUFFER_BIT}if(Z){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let $t=i.get(x[xt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,$t,0)}if(t.blitFramebuffer(0,0,z,ot,0,0,z,ot,it,t.NEAREST),l===!0){if(re.length=0,re.push(t.COLOR_ATTACHMENT0+xt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)re.push(gt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,re)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Z)for(let xt=0;xt<x.length;xt++){n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xt,t.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let $t=i.get(x[xt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xt,t.TEXTURE_2D,$t,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[x])}}}function vt(T){return Math.min(s.maxSamples,T.samples)}function we(T){let x=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function jt(T){let x=o.render.frame;if(u.get(T)!==x)u.set(T,x),T.update()}function ne(T,x){let{colorSpace:z,format:ot,type:it}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return x;if(z!==nu&&z!==Bs)if(_e.getTransfer(z)===Ce){if(ot!==Fi||it!==ri)te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Qt("WebGLTextures: Unsupported texture color space:",z);return x}function Xe(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)c.width=T.displayWidth,c.height=T.displayHeight;else c.width=T.width,c.height=T.height;return c}this.allocateTextureUnit=K,this.resetTextureUnits=Y,this.getTextureUnits=Tt,this.setTextureUnits=Mt,this.setTexture2D=Dt,this.setTexture2DArray=ct,this.setTexture3D=ut,this.setTextureCube=dt,this.rebindTextures=ve,this.setupRenderTarget=L,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=we,this.dispose=X}function Wb(t,e){function n(i,s=Bs){let r,o=_e.getTransfer(s);if(i===ri)return t.UNSIGNED_BYTE;if(i===yh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===bh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Lp)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Np)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ip)return t.BYTE;if(i===Dp)return t.SHORT;if(i===To)return t.UNSIGNED_SHORT;if(i===vh)return t.INT;if(i===rs)return t.UNSIGNED_INT;if(i===xi)return t.FLOAT;if(i===vi)return t.HALF_FLOAT;if(i===Up)return t.ALPHA;if(i===Op)return t.RGB;if(i===Fi)return t.RGBA;if(i===Os)return t.DEPTH_COMPONENT;if(i===Bi)return t.DEPTH_STENCIL;if(i===Fp)return t.RED;if(i===Sh)return t.RED_INTEGER;if(i===Fs)return t.RG;if(i===Mh)return t.RG_INTEGER;if(i===wh)return t.RGBA_INTEGER;if(i===tl||i===el||i===nl||i===il)if(o===Ce)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===tl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===tl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Th||i===Eh||i===Ah||i===Rh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ch||i===Ph||i===Ih||i===Dh||i===Lh||i===sl||i===Nh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ch||i===Ph)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ih)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dh)return r.COMPRESSED_R11_EAC;if(i===Lh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===sl)return r.COMPRESSED_RG11_EAC;if(i===Nh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Uh||i===Oh||i===Fh||i===Bh||i===kh||i===zh||i===Gh||i===Hh||i===Vh||i===Wh||i===Xh||i===qh||i===Yh||i===Zh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Uh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$h||i===Jh||i===Kh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===$h)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jh||i===Qh||i===rl||i===tu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===jh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Us)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var Xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qb=`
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

}`;class qm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _l(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new zi({vertexShader:Xb,fragmentShader:qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new Nn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ym extends yi{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,u=null,f=null,d=null,h=null,_=typeof XRWebGLBinding<"u",b=new qm,p={},g=e.getContextAttributes(),S=null,w=null,M=[],A=[],E=new ht,m=null,y=null,C=new cn;C.viewport=new Le;let N=new cn;N.viewport=new Le;let I=[C,N],V=new Lu,O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let lt=M[K];if(lt===void 0)lt=new Ro,M[K]=lt;return lt.getTargetRaySpace()},this.getControllerGrip=function(K){let lt=M[K];if(lt===void 0)lt=new Ro,M[K]=lt;return lt.getGripSpace()},this.getHand=function(K){let lt=M[K];if(lt===void 0)lt=new Ro,M[K]=lt;return lt.getHandSpace()};function X(K){let lt=A.indexOf(K.inputSource);if(lt===-1)return;let Dt=M[lt];if(Dt!==void 0)Dt.update(K.inputSource,K.frame,l||r),Dt.dispatchEvent({type:K.type,data:K.inputSource})}function Q(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",k);for(let K=0;K<M.length;K++){let lt=A[K];if(lt===null)continue;A[K]=null,M[K].disconnect(lt)}O=null,F=null,b.reset();for(let K in p)delete p[K];if(t.setRenderTarget(S),d=null,f=null,u=null,i=null,w=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(m),t.setSize(E.width,E.height,!1),y!==null){let K=y.camera;K.fov=y.fov,K.zoom=y.zoom,K.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){if(s=K,n.isPresenting===!0)te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){if(o=K,n.isPresenting===!0)te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){if(u===null&&_)u=new XRWebGLBinding(i,e);return u},this.getFrame=function(){return h},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",k),g.xrCompatible!==!0)await e.makeXRCompatible();if(m=t.getPixelRatio(),t.getSize(E),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Dt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,Dt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Xn(d.framebufferWidth,d.framebufferHeight,{format:Fi,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Dt=null,ct=null,ut=null;if(g.depth)ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=g.stencil?Bi:Os,ct=g.stencil?Us:rs;let dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(dt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Xn(f.textureWidth,f.textureHeight,{format:Fi,type:ri,depthTexture:new as(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),Mt.setContext(i),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function k(K){for(let lt=0;lt<K.removed.length;lt++){let Dt=K.removed[lt],ct=A.indexOf(Dt);if(ct>=0)A[ct]=null,M[ct].disconnect(Dt)}for(let lt=0;lt<K.added.length;lt++){let Dt=K.added[lt],ct=A.indexOf(Dt);if(ct===-1){for(let dt=0;dt<M.length;dt++)if(dt>=A.length){A.push(Dt),ct=dt;break}else if(A[dt]===null){A[dt]=Dt,ct=dt;break}if(ct===-1)break}let ut=M[ct];if(ut)ut.connect(Dt)}}function et(K,lt){if(lt===null)K.matrixWorld.copy(K.matrix);else K.matrixWorld.multiplyMatrices(lt.matrixWorld,K.matrix);K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let{near:lt,far:Dt}=K;if(b.texture!==null){if(b.depthNear>0)lt=b.depthNear;if(b.depthFar>0)Dt=b.depthFar}if(V.near=N.near=C.near=lt,V.far=N.far=C.far=Dt,O!==V.near||F!==V.far)i.updateRenderState({depthNear:V.near,depthFar:V.far}),O=V.near,F=V.far;V.layers.mask=K.layers.mask|6,C.layers.mask=V.layers.mask&-5,N.layers.mask=V.layers.mask&-3;let ct=K.parent,ut=V.cameras;et(V,ct);for(let dt=0;dt<ut.length;dt++)et(ut[dt],ct);if(V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),y===null&&K.isPerspectiveCamera)y={camera:K,fov:K.fov,zoom:K.zoom};G(K,V,ct)};function G(K,lt,Dt){if(Dt===null)K.matrix.copy(lt.matrixWorld);else K.matrix.copy(Dt.matrixWorld),K.matrix.invert(),K.matrix.multiply(lt.matrixWorld);if(K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse),K.isPerspectiveCamera)K.fov=Ar*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1}this.getCamera=function(){return V},this.getFoveation=function(){if(f===null&&d===null)return;return a},this.setFoveation=function(K){if(a=K,f!==null)f.fixedFoveation=K;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=K},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(V)},this.getCameraTexture=function(K){return p[K]};let Y=null;function Tt(K,lt){if(c=lt.getViewerPose(l||r),h=lt,c!==null){let Dt=c.views;if(d!==null)t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w);let ct=!1;if(Dt.length!==V.cameras.length)V.cameras.length=0,ct=!0;for(let kt=0;kt<Dt.length;kt++){let Ot=Dt[kt],Zt=null;if(d!==null)Zt=d.getViewport(Ot);else{let at=u.getViewSubImage(f,Ot);if(Zt=at.viewport,kt===0)t.setRenderTargetTextures(w,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(w)}let tt=I[kt];if(tt===void 0)tt=new cn,tt.layers.enable(kt),tt.viewport=new Le,I[kt]=tt;if(tt.matrix.fromArray(Ot.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ot.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),kt===0)V.matrix.copy(tt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale);if(ct===!0)V.cameras.push(tt)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let kt=u.getDepthInformation(Dt[0]);if(kt&&kt.isValid&&kt.texture)b.init(kt,i.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let kt=0;kt<Dt.length;kt++){let Ot=Dt[kt].camera;if(Ot){let Zt=p[Ot];if(!Zt)Zt=new _l,p[Ot]=Zt;let tt=u.getCameraImage(Ot);Zt.sourceTexture=tt}}}}for(let Dt=0;Dt<M.length;Dt++){let ct=A[Dt],ut=M[Dt];if(ct!==null&&ut!==void 0)ut.update(ct,lt,l||r)}if(Y)Y(K,lt);if(lt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:lt});h=null}let Mt=new Pm;Mt.setAnimationLoop(Tt),this.setAnimationLoop=function(K){Y=K},this.dispose=function(){}}}var Yb=new Ee,Zm=new ie;Zm.set(-1,0,0,0,1,0,0,0,1);function Zb(t,e){function n(p,g){if(p.matrixAutoUpdate===!0)p.updateMatrix();g.value.copy(p.matrix)}function i(p,g){if(g.color.getRGB(p.fogColor.value,vu(t)),g.isFog)p.fogNear.value=g.near,p.fogFar.value=g.far;else if(g.isFogExp2)p.fogDensity.value=g.density}function s(p,g,S,w,M){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(p,g);else if(g.isMeshLambertMaterial){if(r(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(p,g),f(p,g);else if(g.isMeshPhongMaterial){if(r(p,g),u(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(p,g),d(p,g),g.isMeshPhysicalMaterial)h(p,g,M)}else if(g.isMeshMatcapMaterial)r(p,g),_(p,g);else if(g.isMeshDepthMaterial)r(p,g);else if(g.isMeshDistanceMaterial)r(p,g),b(p,g);else if(g.isMeshNormalMaterial)r(p,g);else if(g.isLineBasicMaterial){if(o(p,g),g.isLineDashedMaterial)a(p,g)}else if(g.isPointsMaterial)l(p,g,S,w);else if(g.isSpriteMaterial)c(p,g);else if(g.isShadowMaterial)p.color.value.copy(g.color),p.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(p,g){if(p.opacity.value=g.opacity,g.color)p.diffuse.value.copy(g.color);if(g.emissive)p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.bumpMap){if(p.bumpMap.value=g.bumpMap,n(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===hn)p.bumpScale.value*=-1}if(g.normalMap){if(p.normalMap.value=g.normalMap,n(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===hn)p.normalScale.value.negate()}if(g.displacementMap)p.displacementMap.value=g.displacementMap,n(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias;if(g.emissiveMap)p.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,p.emissiveMapTransform);if(g.specularMap)p.specularMap.value=g.specularMap,n(g.specularMap,p.specularMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest;let S=e.get(g),{envMap:w,envMapRotation:M}=S;if(w){if(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Yb.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(Zm);p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio}if(g.lightMap)p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,p.lightMapTransform);if(g.aoMap)p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,p.aoMapTransform)}function o(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map)p.map.value=g.map,n(g.map,p.mapTransform)}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,w){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=w*0.5,g.map)p.map.value=g.map,n(g.map,p.uvTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function c(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,0.0001)}function f(p,g){if(g.gradientMap)p.gradientMap.value=g.gradientMap}function d(p,g){if(p.metalness.value=g.metalness,g.metalnessMap)p.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=g.roughness,g.roughnessMap)p.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,p.roughnessMapTransform);if(g.envMap)p.envMapIntensity.value=g.envMapIntensity}function h(p,g,S){if(p.ior.value=g.ior,g.diffuseRoughness>0){if(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(g.sheen>0){if(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)p.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,p.sheenColorMapTransform);if(g.sheenRoughnessMap)p.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)p.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,p.clearcoatMapTransform);if(g.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(p.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hn)p.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)p.dispersion.value=g.dispersion;if(g.retroreflectivity>0)p.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)p.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,p.iridescenceMapTransform);if(g.iridescenceThicknessMap)p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(g.transmission>0){if(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap)p.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=g.thickness,g.thicknessMap)p.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)p.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap)p.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,p.specularColorMapTransform);if(g.specularIntensityMap)p.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,p.specularIntensityMapTransform)}function _(p,g){if(g.matcap)p.matcap.value=g.matcap}function b(p,g){let S=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $b(t,e,n,i){let s={},r={};function o(S,w){let M=w.program;i.uniformBlockBinding(S,M,s[S.id])}function a(S,w){let M=s[S.id];if(M===void 0)_(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",p);let A=w.program;i.updateUBOMapping(S,A);let E=e.render.frame;if(r[S.id]!==E)c(S),r[S.id]=E}function l(S){let w=t.createBuffer(),{__size:M,usage:A}=S;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,M,A),t.bindBuffer(t.UNIFORM_BUFFER,null),w}function c(S){let w=s[S.id],{uniforms:M,__cache:A}=S;t.bindBuffer(t.UNIFORM_BUFFER,w);for(let E=0,m=M.length;E<m;E++){let y=M[E];if(Array.isArray(y))for(let C=0,N=y.length;C<N;C++)u(y[C],E,C,A);else u(y,E,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(S,w,M,A){if(d(S,w,M,A)===!0){let{__offset:E,value:m}=S;if(Array.isArray(m)){let y=0;for(let C=0;C<m.length;C++){let N=m[C],I=b(N,!0);f(N,S.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,S.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,S.__data)}}function f(S,w,M){if(typeof S==="number"||typeof S==="boolean")w[M]=S;else if(S.isMatrix3)w[M]=S.elements[0],w[M+1]=S.elements[1],w[M+2]=S.elements[2],w[M+3]=0,w[M+4]=S.elements[3],w[M+5]=S.elements[4],w[M+6]=S.elements[5],w[M+7]=0,w[M+8]=S.elements[6],w[M+9]=S.elements[7],w[M+10]=S.elements[8],w[M+11]=0;else if(ArrayBuffer.isView(S))w.set(S.subarray(0,w.length-M),M);else S.toArray(w,M)}function d(S,w,M,A){let E=S.value,m=w+"_"+M;if(Array.isArray(E)){if(A[m]===void 0)A[m]=[];let y=A[m],C=!1;for(let N=0;N<E.length;N++)if(h(E[N],y,N)===!0)C=!0;return C}return h(E,A,m)}function h(S,w,M){if(w[M]===void 0){if(typeof S==="number"||typeof S==="boolean")w[M]=S;else if(ArrayBuffer.isView(S))w[M]=S.slice();else w[M]=S.clone();return!0}else{let A=w[M];if(typeof S==="number"||typeof S==="boolean"){if(A!==S)return w[M]=S,!0}else if(ArrayBuffer.isView(S))return!0;else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function _(S){let w=S.uniforms,M=0,A=16;for(let m=0,y=w.length;m<y;m++){let C=Array.isArray(w[m])?w[m]:[w[m]];for(let N=0,I=C.length;N<I;N++){let V=C[N],O=Array.isArray(V.value)?V.value:[V.value],F=Array.isArray(w[m])||Array.isArray(V.value),X=M;for(let k=0,et=O.length;k<et;k++){let G=O[k],Y=b(G,F),Tt=M%A,Mt=Tt%Y.boundary,K=Tt+Mt;if(M+=Mt,K!==0&&A-K<Y.storage)M+=A-K;if(k===0)X=M;M+=Y.storage}let Q=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Q((M-X)/Float32Array.BYTES_PER_ELEMENT),V.__offset=X}}let E=M%A;if(E>0)M+=A-E;return S.__size=M,S.__cache={},this}function b(S,w){let M={boundary:0,storage:0};if(typeof S==="number"||typeof S==="boolean")M.boundary=4,M.storage=4;else if(S.isVector2)M.boundary=8,M.storage=8;else if(S.isVector3||S.isColor)M.boundary=16,M.storage=12;else if(S.isVector4)M.boundary=16,M.storage=16;else if(S.isMatrix3)M.boundary=16,M.storage=48;else if(S.isMatrix4)M.boundary=16,M.storage=64;else if(S.isTexture)te("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(S))M.boundary=16,M.storage=S.byteLength;else te("WebGLRenderer: Unsupported uniform value type.",S);if(w===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function p(S){let w=S.target;w.removeEventListener("dispose",p),t.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let S in s)t.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:g}}var Jb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function Kb(){if(bi===null)bi=new ul(Jb,16,16,Fs,vi),bi.name="DFG_LUT",bi.minFilter=Wn,bi.magFilter=Wn,bi.wrapS=ja,bi.wrapT=ja,bi.generateMipmaps=!1,bi.needsUpdate=!0;return bi}class Gu{constructor(t={}){let{canvas:e=Wp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ri}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=r;let _=d,b=new Set([wh,Mh,Sh]),p=new Set([ri,rs,To,Us,yh,bh]),g=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,A=null,E=[],m=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,I=null,V=null,O=null,F=null;this._outputColorSpace=ol;let X=0,Q=0,k=null,et=-1,G=null,Y=new Le,Tt=new Le,Mt=null,K=new he(0),lt=0,{width:Dt,height:ct}=e,ut=1,dt=null,Kt=null,kt=new Le(0,0,Dt,ct),Ot=new Le(0,0,Dt,ct),Zt=!1,tt=new Is,at=new fl,ft=!1,wt=!1,Et=new Ee,Vt=new P,Wt=new Le,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function ve(){return k===null?ut:1}let L=n;function We(v,D){return e.getContext(v,D)}let re,Be,vt,we,jt,ne,Xe,T,x,z,ot,it,gt,yt,Z,j,xt,$t,R,J,st,pt,At;try{let v={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${$f}`);if(e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",Xt,!1),L===null){if(L=We("webgl2",v),L===null)if(We("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(v){throw e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),Qt("WebGLRenderer: "+v.message),v}function Pt(){if(re=new ly(L),re.init(),st=new Wb(L,re),Be=new K1(L,re,t,st),vt=new Hb(L,re),Be.reversedDepthBuffer&&f)vt.buffers.depth.setReversed(!0);V=L.createFramebuffer(),O=L.createFramebuffer(),F=L.createFramebuffer(),we=new uy(L),jt=new Rb,ne=new Vb(L,re,vt,jt,Be,st,we),Xe=new ay(C),T=new hx(L),pt=new $1(L,T),x=new cy(L,T,we,pt),z=new fy(L,x,T,pt,we),$t=new dy(L,Be,ne),Z=new j1(jt),ot=new Ab(C,Xe,re,Be,pt,Z),it=new Zb(C,jt),gt=new Pb,yt=new Ob(re),xt=new Z1(C,Xe,vt,z,h,a),j=new Gb(C,z,Be),At=new $b(L,we,Be,vt),R=new J1(L,re,we),J=new hy(L,re,we),we.programs=ot.programs,C.capabilities=Be,C.extensions=re,C.properties=jt,C.renderLists=gt,C.shadowMap=j,C.state=vt,C.info=we}if(_!==ri)y=new my(_,e.width,e.height,o,i,s);let Nt=new Ym(C,L);this.xr=Nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=re.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=re.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(v){if(v===void 0||v===ut)return;ut=v,this.setSize(Dt,ct,!1)},this.getSize=function(v){return v.set(Dt,ct)},this.setSize=function(v,D,q=!0){if(Nt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Dt=v,ct=D,e.width=Math.floor(v*ut),e.height=Math.floor(D*ut),q===!0)e.style.width=v+"px",e.style.height=D+"px";if(y!==null)y.setSize(e.width,e.height);this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(Dt*ut,ct*ut).floor()},this.setDrawingBufferSize=function(v,D,q){if(Dt=v,ct=D,ut=q,e.width=Math.floor(v*q),e.height=Math.floor(D*q),y!==null)y.setSize(e.width,e.height);this.setViewport(0,0,v,D)},this.setEffects=function(v){if(_===ri){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let D=0;D<v.length;D++)if(v[D].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Y)},this.getViewport=function(v){return v.copy(kt)},this.setViewport=function(v,D,q,H){if(v.isVector4)kt.set(v.x,v.y,v.z,v.w);else kt.set(v,D,q,H);vt.viewport(Y.copy(kt).multiplyScalar(ve()).round())},this.getScissor=function(v){return v.copy(Ot)},this.setScissor=function(v,D,q,H){if(v.isVector4)Ot.set(v.x,v.y,v.z,v.w);else Ot.set(v,D,q,H);vt.scissor(Tt.copy(Ot).multiplyScalar(ve()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(v){vt.setScissorTest(Zt=v)},this.setOpaqueSort=function(v){dt=v},this.setTransparentSort=function(v){Kt=v},this.getClearColor=function(v){return v.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(v=!0,D=!0,q=!0){let H=0;if(v){let W=!1;if(k!==null){let bt=k.texture.format;W=b.has(bt)}if(W){let bt=k.texture.type,Ft=p.has(bt),St=xt.getClearColor(),It=xt.getClearAlpha(),{r:Jt,g:ee,b:ge}=St;if(Ft)g[0]=Jt,g[1]=ee,g[2]=ge,g[3]=It,L.clearBufferuiv(L.COLOR,0,g);else S[0]=Jt,S[1]=ee,S[2]=ge,S[3]=It,L.clearBufferiv(L.COLOR,0,S)}else H|=L.COLOR_BUFFER_BIT}if(D)H|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(q)H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(H!==0)L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),I=v},this.dispose=function(){if(e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),y!==null)y.dispose();xt.dispose(),gt.dispose(),yt.dispose(),ne.dispose(),jt.dispose(),Xe.dispose(),z.dispose(),x.dispose(),pt.dispose(),At.dispose(),ot.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",sf),Nt.removeEventListener("sessionend",rf),Ss.stop()};function _t(v){v.preventDefault(),cu("WebGLRenderer: Context Lost."),N=!0}function oe(){cu("WebGLRenderer: Context Restored."),N=!1;let v=we.autoReset,D=j.enabled,q=j.autoUpdate,H=j.needsUpdate,W=j.type;Pt(),we.autoReset=v,j.enabled=D,j.autoUpdate=q,j.needsUpdate=H,j.type=W}function Xt(v){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Rt(v){let D=v.target;D.removeEventListener("dispose",Rt),fe(D)}function fe(v){Ge(v),jt.remove(v)}function Ge(v){let D=jt.get(v).programs;if(D!==void 0){if(D.forEach(function(q){ot.releaseProgram(q)}),v.isShaderMaterial||v.isNodeMaterial)ot.releaseShaderCache(v)}}this.renderBufferDirect=function(v,D,q,H,W,bt){if(D===null)D=ce;let Ft=W.isMesh&&W.matrixWorld.determinantAffine()<0,St=F0(v,D,q,H,W);vt.setMaterial(H,Ft);let It=q.index,Jt=1;if(H.wireframe===!0){if(It=x.getWireframeAttribute(q),It===void 0)return;Jt=2}let ee=q.drawRange,ge=q.attributes.position,zt=ee.start*Jt,pe=(ee.start+ee.count)*Jt;if(bt!==null)zt=Math.max(zt,bt.start*Jt),pe=Math.min(pe,(bt.start+bt.count)*Jt);if(It!==null)zt=Math.max(zt,0),pe=Math.min(pe,It.count);else if(ge!==void 0&&ge!==null)zt=Math.max(zt,0),pe=Math.min(pe,ge.count);let Oe=pe-zt;if(Oe<0||Oe===1/0)return;pt.setup(W,H,St,q,It);let Pe,Re=R;if(It!==null)Pe=T.get(It),Re=J,Re.setIndex(Pe);if(W.isMesh)if(H.wireframe===!0)vt.setLineWidth(H.wireframeLinewidth*ve()),Re.setMode(L.LINES);else Re.setMode(L.TRIANGLES);else if(W.isLine){let rn=H.linewidth;if(rn===void 0)rn=1;if(vt.setLineWidth(rn*ve()),W.isLineSegments)Re.setMode(L.LINES);else if(W.isLineLoop)Re.setMode(L.LINE_LOOP);else Re.setMode(L.LINE_STRIP)}else if(W.isPoints)Re.setMode(L.POINTS);else if(W.isSprite)Re.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(!re.get("WEBGL_multi_draw")){let{_multiDrawStarts:rn,_multiDrawCounts:Bt,_multiDrawCount:mn}=W,ye=It?T.get(It).bytesPerElement:1,Ms=jt.get(H).currentProgram.getUniforms();for(let on=0;on<mn;on++)Ms.setValue(L,"_gl_DrawID",on),Re.render(rn[on]/ye,Bt[on])}else Re.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)Re.renderInstances(zt,Oe,W.count);else if(q.isInstancedBufferGeometry){let rn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Bt=Math.min(q.instanceCount,rn);Re.renderInstances(zt,Oe,Bt)}else Re.render(zt,Oe)};function zn(v,D,q,H){if(I!==null&&v.isNodeMaterial)I.setObject(H,v);if(ft===!0)Z.setState(v,q,!1);if(v.transparent===!0&&v.side===Vn&&v.forceSinglePass===!1)v.side=hn,v.needsUpdate=!0,no(v,D,H),v.side=Pr,v.needsUpdate=!0,no(v,D,H),v.side=Vn;else no(v,D,H)}this.compile=function(v,D,q=null){if(q===null)q=v;if(I!==null)I.renderStart(v,D,q);if(A=yt.get(q),A.init(D),m.push(A),q.traverseVisible(function(W){if(W.isLight&&W.layers.test(D.layers)){if(A.pushLight(W),W.castShadow)A.pushShadow(W)}}),v!==q)v.traverseVisible(function(W){if(W.isLight&&W.layers.test(D.layers)){if(A.pushLight(W),W.castShadow)A.pushShadow(W)}});if(A.setupLights(),I!==null)I.updateLights(A.state.lightsArray);if(wt=this.localClippingEnabled,ft=Z.init(this.clippingPlanes,wt),ft===!0)Z.setGlobalState(this.clippingPlanes,D);if(I!==null)j.render(A.state.shadowsArray,q,D);let H=new Set;if(v.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let bt=W.material;if(bt)if(Array.isArray(bt))for(let Ft=0;Ft<bt.length;Ft++){let St=bt[Ft];zn(St,q,D,W),H.add(St)}else zn(bt,q,D,W),H.add(bt)}),A=m.pop(),I!==null)I.renderEnd();return H},this.compileAsync=function(v,D,q=null){let H=this.compile(v,D,q);return new Promise((W)=>{function bt(){if(H.forEach(function(Ft){let It=jt.get(Ft).currentProgram;if(It===void 0||It.isReady())H.delete(Ft)}),H.size===0){W(v);return}setTimeout(bt,10)}if(re.get("KHR_parallel_shader_compile")!==null)bt();else setTimeout(bt,10)})};let Dc=null;function U0(v){if(Dc)Dc(v)}function sf(){Ss.stop()}function rf(){Ss.start()}let Ss=new Pm;if(Ss.setAnimationLoop(U0),typeof self<"u")Ss.setContext(self);this.setAnimationLoop=function(v){Dc=v,Nt.setAnimationLoop(v),v===null?Ss.stop():Ss.start()},Nt.addEventListener("sessionstart",sf),Nt.addEventListener("sessionend",rf),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(I!==null)I.renderStart(v,D);let q=Nt.enabled===!0&&Nt.isPresenting===!0,H=y!==null&&(k===null||q)&&y.begin(C,k);if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(Nt.enabled===!0&&Nt.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(Nt.cameraAutoUpdate===!0)Nt.updateCamera(D);D=Nt.getCamera()}if(v.isScene===!0)v.onBeforeRender(C,v,D,k);if(A=yt.get(v,m.length),A.init(D),A.state.textureUnits=ne.getTextureUnits(),m.push(A),Et.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera)at.setFromArrayCamera(D);else tt.setFromProjectionMatrix(Et,lu,D.reversedDepth);if(wt=this.localClippingEnabled,ft=Z.init(this.clippingPlanes,wt),M=gt.get(v,E.length),M.init(),E.push(M),this.info.render.frame++,Nt.enabled===!0&&Nt.isPresenting===!0){let Ft=C.xr.getDepthSensingMesh();if(Ft!==null)Lc(Ft,D,-1/0,C.sortObjects)}if(Lc(v,D,0,C.sortObjects),M.finish(),I!==null)I.updateLights(A.state.lightsArray);if(C.sortObjects===!0)M.sort(dt,Kt);if(de=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,de)xt.addToRenderList(M,v);if(this.info.autoReset===!0)this.info.reset();if(ft===!0)Z.beginShadows();let W=A.state.shadowsArray;if(j.render(W,v,D),ft===!0)Z.endShadows();if((H&&y.hasRenderPass())===!1){let Ft=M.opaque,St=M.transmissive;if(A.setupLights(),D.isArrayCamera){let It=D.cameras;if(St.length>0)for(let Jt=0,ee=It.length;Jt<ee;Jt++){let ge=It[Jt];af(Ft,St,v,ge)}if(de)xt.render(v);for(let Jt=0,ee=It.length;Jt<ee;Jt++){let ge=It[Jt];of(M,v,ge,ge.viewport)}}else{if(St.length>0)af(Ft,St,v,D);if(de)xt.render(v);of(M,v,D)}}if(k!==null&&Q===0)ne.updateMultisampleRenderTarget(k),ne.updateRenderTargetMipmap(k);if(H)y.end(C);if(v.isScene===!0)v.onAfterRender(C,v,D);if(pt.resetDefaultState(),et=-1,G=null,m.pop(),m.length>0){if(A=m[m.length-1],ne.setTextureUnits(A.state.textureUnits),ft===!0)Z.setGlobalState(C.clippingPlanes,A.state.camera)}else A=null;if(E.pop(),E.length>0)M=E[E.length-1];else M=null;if(I!==null)I.renderEnd()};function Lc(v,D,q,H){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)q=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(D)}else if(v.isLight){if(A.pushLight(v),v.castShadow)A.pushShadow(v)}else if(v.isSprite){let Ft=D.isArrayCamera?at:tt;if(!v.frustumCulled||v.intersectsFrustum(Ft)){if(H)Wt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Et);let St=z.update(v),It=v.material;if(It.visible)M.push(v,St,It,q,Wt.z,null,D)}}else if(v.isMesh||v.isLine||v.isPoints){let Ft=D.isArrayCamera?at:tt;if(!v.frustumCulled||v.intersectsFrustum(Ft)){let St=z.update(v),It=v.material;if(H){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();Wt.copy(v.boundingSphere.center)}else{if(St.boundingSphere===null)St.computeBoundingSphere();Wt.copy(St.boundingSphere.center)}Wt.applyMatrix4(v.matrixWorld).applyMatrix4(Et)}if(Array.isArray(It)){let Jt=St.groups;for(let ee=0,ge=Jt.length;ee<ge;ee++){let zt=Jt[ee],pe=It[zt.materialIndex];if(pe&&pe.visible)M.push(v,St,pe,q,Wt.z,zt,D)}}else if(It.visible)M.push(v,St,It,q,Wt.z,null,D)}}}let bt=v.children;for(let Ft=0,St=bt.length;Ft<St;Ft++)Lc(bt[Ft],D,q,H)}function of(v,D,q,H){let{opaque:W,transmissive:bt,transparent:Ft}=v;if(A.setupLightsView(q),ft===!0)Z.setGlobalState(C.clippingPlanes,q);if(H)vt.viewport(Y.copy(H));if(W.length>0)va(W,D,q);if(bt.length>0)va(bt,D,q);if(Ft.length>0)va(Ft,D,q);vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function af(v,D,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let zt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new Xn(1,1,{generateMipmaps:!0,type:zt?vi:ri,minFilter:Dr,samples:Math.max(4,Be.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let bt=A.state.transmissionRenderTarget[H.id],Ft=H.viewport||Y;bt.setSize(Ft.z*C.transmissionResolutionScale,Ft.w*C.transmissionResolutionScale);let St=C.getRenderTarget(),It=C.getActiveCubeFace(),Jt=C.getActiveMipmapLevel();if(C.setRenderTarget(bt),C.getClearColor(K),lt=C.getClearAlpha(),lt<1)C.setClearColor(16777215,0.5);if(C.clear(),de)xt.render(q);let ee=C.toneMapping;C.toneMapping=_i;let ge=H.viewport;if(H.viewport!==void 0)H.viewport=void 0;if(A.setupLightsView(H),ft===!0)Z.setGlobalState(C.clippingPlanes,H);if(va(v,q,H),ne.updateMultisampleRenderTarget(bt),ne.updateRenderTargetMipmap(bt),re.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let pe=0,Oe=D.length;pe<Oe;pe++){let Pe=D[pe],{object:Re,geometry:rn,material:Bt,group:mn}=Pe;if(Bt.side===Vn&&Re.layers.test(H.layers)){let ye=Bt.side;Bt.side=hn,Bt.needsUpdate=!0,lf(Re,q,H,rn,Bt,mn),Bt.side=ye,Bt.needsUpdate=!0,zt=!0}}if(zt===!0)ne.updateMultisampleRenderTarget(bt),ne.updateRenderTargetMipmap(bt)}if(C.setRenderTarget(St,It,Jt),C.setClearColor(K,lt),ge!==void 0)H.viewport=ge;C.toneMapping=ee}function va(v,D,q){let H=D.isScene===!0?D.overrideMaterial:null;for(let W=0,bt=v.length;W<bt;W++){let Ft=v[W],{object:St,geometry:It,group:Jt}=Ft,ee=Ft.material;if(ee.allowOverride===!0&&H!==null)ee=H;if(St.layers.test(q.layers))lf(St,D,q,It,ee,Jt)}}function lf(v,D,q,H,W,bt){if(I!==null&&W.isNodeMaterial)I.setObject(v,W);if(v.onBeforeRender(C,D,q,H,W,bt),v.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),W.onBeforeRender(C,D,q,H,v,bt),W.transparent===!0&&W.side===Vn&&W.forceSinglePass===!1)W.side=hn,W.needsUpdate=!0,C.renderBufferDirect(q,D,H,W,v,bt),W.side=Pr,W.needsUpdate=!0,C.renderBufferDirect(q,D,H,W,v,bt),W.side=Vn;else C.renderBufferDirect(q,D,H,W,v,bt);v.onAfterRender(C,D,q,H,W,bt)}function cf(v){let D=0;for(let q of v)if(q.texture!==null)D++;return D}function no(v,D,q){if(D.isScene!==!0)D=ce;let H=jt.get(v),W=A.state.lights,bt=A.state.shadowsArray,Ft=W.state.version,St=ot.getParameters(v,W.state,bt,D,q,A.state.lightProbeGridArray),It=ot.getProgramCacheKey(St),Jt=H.programs;H.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let ee=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;if(H.envMap=Xe.get(v.envMap||H.environment,ee),H.envMapRotation=H.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Jt===void 0)v.addEventListener("dispose",Rt),Jt=new Map,H.programs=Jt,H.programVariants=new Map;let ge=Jt.get(It);if(ge!==void 0){if(H.currentProgram===ge&&H.lightsStateVersion===Ft)return uf(v,St),ge}else{if(St.uniforms=ot.getUniforms(v),I!==null&&v.isNodeMaterial)I.build(v,q,St);v.onBeforeCompile(St,C),ge=ot.acquireProgram(St,It),Jt.set(It,ge),H.uniforms=St.uniforms}let zt=H.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)zt.clippingPlanes=Z.uniform;if(uf(v,St),H.needsLights=k0(v),H.lightsStateVersion=Ft,H.needsLights)zt.ambientLightColor.value=W.state.ambient,zt.sunLights.value=W.state.sun,zt.sunLightShadows.value=W.state.sunShadow,zt.directionalLights.value=W.state.directional,zt.directionalLightShadows.value=W.state.directionalShadow,zt.spotLights.value=W.state.spot,zt.spotLightShadows.value=W.state.spotShadow,zt.rectAreaLights.value=W.state.rectArea,zt.ltc_1.value=W.state.rectAreaLTC1,zt.ltc_2.value=W.state.rectAreaLTC2,zt.pointLights.value=W.state.point,zt.pointLightShadows.value=W.state.pointShadow,zt.hemisphereLights.value=W.state.hemi,zt.sunShadowMatrix.value=W.state.sunShadowMatrix,zt.sunShadowCascade.value=W.state.sunShadowCascade,zt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,zt.spotLightMatrix.value=W.state.spotLightMatrix,zt.spotLightMap.value=W.state.spotLightMap,zt.pointShadowMatrix.value=W.state.pointShadowMatrix;return H.numLightProbeGrids=cf(A.state.lightProbeGridArray),H.currentProgram=ge,H.uniformsList=null,ge}function O0(v,D,q,H,W){let bt=jt.get(v),Ft=bt.currentProgram.id+","+H+","+W,St=bt.programVariants.get(Ft);if(St===void 0)St=no(v,D,q),bt.programVariants.set(Ft,St);else bt.currentProgram=St,bt.uniformsList=null,bt.outputColorSpace=H,bt.toneMapping=W;return St}function hf(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=Uo.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function uf(v,D){let q=jt.get(v);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function F0(v,D,q,H,W){if(D.isScene!==!0)D=ce;ne.resetTextureUnits();let bt=D.fog,Ft=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,St=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:_e.workingColorSpace,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Jt=Xe.get(H.envMap||Ft,It),ee=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ge=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),zt=!!q.morphAttributes.position,pe=!!q.morphAttributes.normal,Oe=!!q.morphAttributes.color,Pe=_i;if(H.toneMapped){if(k===null||k.isXRRenderTarget===!0)Pe=C.toneMapping}let Re=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,rn=Re!==void 0?Re.length:0,Bt=jt.get(H),mn=A.state.lights;if(ft===!0){if(wt===!0||v!==G){let Ie=v===G&&H.id===et;Z.setState(H,v,Ie)}}let ye=!1,Ms=!1;if(H.version===Bt.__version){if(Bt.needsLights&&Bt.lightsStateVersion!==mn.state.version)ye=!0;else if(W.isBatchedMesh&&Bt.batching===!1)ye=!0;else if(!W.isBatchedMesh&&Bt.batching===!0)ye=!0;else if(W.isBatchedMesh&&Bt.batchingColor===!0&&W._colorsTexture===null)ye=!0;else if(W.isBatchedMesh&&Bt.batchingColor===!1&&W._colorsTexture!==null)ye=!0;else if(W.isInstancedMesh&&Bt.instancing===!1)ye=!0;else if(!W.isInstancedMesh&&Bt.instancing===!0)ye=!0;else if(W.isSkinnedMesh&&Bt.skinning===!1)ye=!0;else if(!W.isSkinnedMesh&&Bt.skinning===!0)ye=!0;else if(W.isInstancedMesh&&Bt.instancingColor===!0&&W.instanceColor===null)ye=!0;else if(W.isInstancedMesh&&Bt.instancingColor===!1&&W.instanceColor!==null)ye=!0;else if(W.isInstancedMesh&&Bt.instancingMorph===!0&&W.morphTexture===null)ye=!0;else if(W.isInstancedMesh&&Bt.instancingMorph===!1&&W.morphTexture!==null)ye=!0;else if(Bt.envMap!==Jt)ye=!0;else if(H.fog===!0&&Bt.fog!==bt)ye=!0;else if(Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==Z.numPlanes||Bt.numIntersection!==Z.numIntersection))ye=!0;else if(Bt.vertexAlphas!==ee)ye=!0;else if(Bt.vertexTangents!==ge)ye=!0;else if(Bt.morphTargets!==zt)ye=!0;else if(Bt.morphNormals!==pe)ye=!0;else if(Bt.morphColors!==Oe)ye=!0;else if(Bt.morphTargetsCount!==rn)ye=!0;else if(Bt.numLightProbeGrids!==cf(A.state.lightProbeGridArray))ye=!0;else if(Bt.outputColorSpace!==St||Bt.toneMapping!==Pe)Ms=!0}else ye=!0,Bt.__version=H.version;let on=Bt.currentProgram;if(ye===!0||Ms===!0){if(on=Ms===!0?O0(H,D,W,St,Pe):no(H,D,W),I&&H.isNodeMaterial)I.onUpdateProgram(H,on,Bt)}let ya=!1,Ki=!1,ws=!1,xe=on.getUniforms(),Je=Bt.uniforms;if(vt.useProgram(on.program))ya=!0,Ki=!0,ws=!0;if(H.id!==et)et=H.id,Ki=!0;if(ya||G!==v){if(vt.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();xe.setValue(L,"projectionMatrix",v.projectionMatrix),xe.setValue(L,"viewMatrix",v.matrixWorldInverse);let qe=xe.map.cameraPosition;if(qe!==void 0)qe.setValue(L,Vt.setFromMatrixPosition(v.matrixWorld));if(Be.logarithmicDepthBuffer)xe.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)xe.setValue(L,"isOrthographic",v.isOrthographicCamera===!0);if(G!==v)G=v,Ki=!0,ws=!0}if(Bt.needsLights){if(mn.state.sunShadowMap.length>0)xe.setValue(L,"sunShadowMap",mn.state.sunShadowMap,ne);if(mn.state.directionalShadowMap.length>0)xe.setValue(L,"directionalShadowMap",mn.state.directionalShadowMap,ne);if(mn.state.spotShadowMap.length>0)xe.setValue(L,"spotShadowMap",mn.state.spotShadowMap,ne);if(mn.state.pointShadowMap.length>0)xe.setValue(L,"pointShadowMap",mn.state.pointShadowMap,ne)}if(W.isSkinnedMesh){xe.setOptional(L,W,"bindMatrix"),xe.setOptional(L,W,"bindMatrixInverse");let Ie=W.skeleton;if(Ie){if(Ie.boneTexture===null)Ie.computeBoneTexture();xe.setValue(L,"boneTexture",Ie.boneTexture,ne)}}if(W.isBatchedMesh){if(xe.setOptional(L,W,"batchingTexture"),xe.setValue(L,"batchingTexture",W._matricesTexture,ne),xe.setOptional(L,W,"batchingIdTexture"),xe.setValue(L,"batchingIdTexture",W._indirectTexture,ne),xe.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null)xe.setValue(L,"batchingColorTexture",W._colorsTexture,ne)}let ti=q.morphAttributes;if(ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)$t.update(W,q,on);if(Ki||Bt.receiveShadow!==W.receiveShadow)Bt.receiveShadow=W.receiveShadow,xe.setValue(L,"receiveShadow",W.receiveShadow);if((H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null)Je.envMapIntensity.value=D.environmentIntensity;if(Je.dfgLUT!==void 0)Je.dfgLUT.value=Kb();if(Ki){if(xe.setValue(L,"toneMappingExposure",C.toneMappingExposure),Bt.needsLights)B0(Je,ws);if(bt&&H.fog===!0)it.refreshFogUniforms(Je,bt);if(it.refreshMaterialUniforms(Je,H,ut,ct,A.state.transmissionRenderTarget[v.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ie=w,qe=0;for(let ui of A.state.lightProbeGridArray){if(ui.texture===null)continue;Ie.textures[qe]=ui.texture,Ie.min[qe]=ui.boundingBox.min,Ie.max[qe]=ui.boundingBox.max,Ie.resolution[qe]=ui.resolution,Ie.intensity[qe]=ui.intensity,qe++}for(let ui in Ie)Ie[ui].length=qe;Je.probesSH.value=Ie.textures,Je.probesMin.value=Ie.min,Je.probesMax.value=Ie.max,Je.probesResolution.value=Ie.resolution,Je.probesIntensity.value=Ie.intensity}Uo.upload(L,hf(Bt),Je,ne)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0)Uo.upload(L,hf(Bt),Je,ne),H.uniformsNeedUpdate=!1;if(H.isSpriteMaterial)xe.setValue(L,"center",W.center);if(xe.setValue(L,"modelViewMatrix",W.modelViewMatrix),xe.setValue(L,"normalMatrix",W.normalMatrix),xe.setValue(L,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Ie=H.uniformsGroups;for(let qe=0,ui=Ie.length;qe<ui;qe++){let ff=Ie[qe];At.update(ff,on),At.bind(ff,on)}}return on}function B0(v,D){v.ambientLightColor.needsUpdate=D,v.sunLights.needsUpdate=D,v.sunLightShadows.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function k0(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(v,D,q){let H=jt.get(v);if(H.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1)H.__useRenderToTexture=!1;jt.get(v.texture).__webglTexture=D,jt.get(v.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,D){let q=jt.get(v);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,q=0){k=v,X=D,Q=q;let H=null,W=!1,bt=!1;if(v){let St=jt.get(v);if(St.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(L.FRAMEBUFFER,St.__webglFramebuffer),Y.copy(v.viewport),Tt.copy(v.scissor),Mt=v.scissorTest,vt.viewport(Y),vt.scissor(Tt),vt.setScissorTest(Mt),et=-1;return}else if(St.__webglFramebuffer===void 0)ne.setupRenderTarget(v);else if(St.__hasExternalTextures)ne.rebindTextures(v,jt.get(v.texture).__webglTexture,jt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let ee=v.depthTexture;if(St.__boundDepthTexture!==ee){if(ee!==null&&jt.has(ee)&&(v.width!==ee.image.width||v.height!==ee.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(v)}}let It=v.texture;if(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)bt=!0;let Jt=jt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Jt[D]))H=Jt[D][q];else H=Jt[D];W=!0}else if(v.samples>0&&ne.useMultisampledRTT(v)===!1)H=jt.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Jt))H=Jt[q];else H=Jt;Y.copy(v.viewport),Tt.copy(v.scissor),Mt=v.scissorTest}else Y.copy(kt).multiplyScalar(ut).round(),Tt.copy(Ot).multiplyScalar(ut).round(),Mt=Zt;if(q!==0)H=V;if(vt.bindFramebuffer(L.FRAMEBUFFER,H))vt.drawBuffers(v,H);if(vt.viewport(Y),vt.scissor(Tt),vt.setScissorTest(Mt),W){let St=jt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,St.__webglTexture,q)}else if(bt){let St=D;for(let It=0;It<v.textures.length;It++){let Jt=jt.get(v.textures[It]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+It,Jt.__webglTexture,q,St)}}else if(v!==null&&q!==0){let St=jt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,St.__webglTexture,q)}et=-1};function df(v){let D=jt.get(v);if(D.__readFormat!==v.format||D.__readType!==v.type)D.__readFormat=v.format,D.__readType=v.type,D.__formatReadable=Be.textureFormatReadable(v.format),D.__typeReadable=Be.textureTypeReadable(v.type);return D}if(this.readRenderTargetPixels=function(v,D,q,H,W,bt,Ft,St=0){if(!(v&&v.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=jt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ft!==void 0)It=It[Ft];if(Array.isArray(It))It=It[0];if(It){let Jt=vt.getBoundFramebuffer(L.READ_FRAMEBUFFER);vt.bindFramebuffer(L.READ_FRAMEBUFFER,It);try{let ee=v.textures[St],{format:ge,type:zt}=ee;if(v.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+St);let pe=df(ee);if(pe.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=v.width-H&&(q>=0&&q<=v.height-W))L.readPixels(D,q,H,W,st.convert(ge),st.convert(zt),bt)}finally{vt.bindFramebuffer(L.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(v,D,q,H,W,bt,Ft,St=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=jt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ft!==void 0)It=It[Ft];if(Array.isArray(It))It=It[0];if(It)if(D>=0&&D<=v.width-H&&(q>=0&&q<=v.height-W)){let Jt=vt.getBoundFramebuffer(L.READ_FRAMEBUFFER);vt.bindFramebuffer(L.READ_FRAMEBUFFER,It);let ee=v.textures[St],{format:ge,type:zt}=ee;if(v.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+St);let pe=df(ee);if(pe.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Oe),L.bufferData(L.PIXEL_PACK_BUFFER,bt.byteLength,L.STREAM_READ),L.readPixels(D,q,H,W,st.convert(ge),st.convert(zt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(L.READ_FRAMEBUFFER,Jt);let Pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await qp(L,Pe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Oe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,bt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Oe),L.deleteSync(Pe),bt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,D=null,q=0){let H=Math.pow(2,-q),W=Math.floor(v.image.width*H),bt=Math.floor(v.image.height*H),Ft=D!==null?D.x:0,St=D!==null?D.y:0;ne.setTexture2D(v,0),vt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,Ft,St,W,bt),vt.unbindTexture()},this.copyTextureToTexture=function(v,D,q=null,H=null,W=0,bt=0){let Ft,St,It,Jt,ee,ge,zt,pe,Oe,Pe=v.isCompressedTexture?v.mipmaps[bt]:v.image;if(q!==null)Ft=q.max.x-q.min.x,St=q.max.y-q.min.y,It=q.isBox3?q.max.z-q.min.z:1,Jt=q.min.x,ee=q.min.y,ge=q.isBox3?q.min.z:0;else{let xe=Math.pow(2,-W);if(Ft=Math.floor(v.width*xe),St=Math.floor(v.height*xe),v.isDataArrayTexture)It=Pe.depth;else if(v.isData3DTexture)It=Math.floor(Pe.depth*xe);else It=1;Jt=0,ee=0,ge=0}if(H!==null)zt=H.x,pe=H.y,Oe=H.z;else zt=0,pe=0,Oe=0;let Re=st.convert(D.format),rn=st.convert(D.type),Bt;if(D.isData3DTexture)ne.setTexture3D(D,0),Bt=L.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)ne.setTexture2DArray(D,0),Bt=L.TEXTURE_2D_ARRAY;else ne.setTexture2D(D,0),Bt=L.TEXTURE_2D;vt.activeTexture(L.TEXTURE0),vt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),vt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),vt.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let mn=vt.getParameter(L.UNPACK_ROW_LENGTH),ye=vt.getParameter(L.UNPACK_IMAGE_HEIGHT),Ms=vt.getParameter(L.UNPACK_SKIP_PIXELS),on=vt.getParameter(L.UNPACK_SKIP_ROWS),ya=vt.getParameter(L.UNPACK_SKIP_IMAGES);vt.pixelStorei(L.UNPACK_ROW_LENGTH,Pe.width),vt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pe.height),vt.pixelStorei(L.UNPACK_SKIP_PIXELS,Jt),vt.pixelStorei(L.UNPACK_SKIP_ROWS,ee),vt.pixelStorei(L.UNPACK_SKIP_IMAGES,ge);let Ki=v.isDataArrayTexture||v.isData3DTexture,ws=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){let xe=jt.get(v),Je=jt.get(D),ti=jt.get(xe.__renderTarget),Ie=jt.get(Je.__renderTarget);vt.bindFramebuffer(L.READ_FRAMEBUFFER,ti.__webglFramebuffer),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let qe=0;qe<It;qe++){if(Ki)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,jt.get(v).__webglTexture,W,ge+qe),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,jt.get(D).__webglTexture,bt,Oe+qe);L.blitFramebuffer(Jt,ee,Jt+Ft,ee+St,zt,pe,zt+Ft,pe+St,L.DEPTH_BUFFER_BIT,L.NEAREST)}vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||v.isRenderTargetTexture||jt.has(v)){let xe=jt.get(v),Je=jt.get(D);vt.bindFramebuffer(L.READ_FRAMEBUFFER,O),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,F);for(let ti=0;ti<It;ti++){if(Ki)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.__webglTexture,W,ge+ti);else L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,W);if(ws)L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Je.__webglTexture,bt,Oe+ti);else L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Je.__webglTexture,bt);if(W!==0)L.blitFramebuffer(Jt,ee,Jt+Ft,ee+St,zt,pe,zt+Ft,pe+St,L.COLOR_BUFFER_BIT,L.NEAREST);else if(ws)L.copyTexSubImage3D(Bt,bt,zt,pe,Oe+ti,Jt,ee,Ft,St);else L.copyTexSubImage2D(Bt,bt,zt,pe,Jt,ee,Ft,St)}vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(ws)if(v.isDataTexture||v.isData3DTexture)L.texSubImage3D(Bt,bt,zt,pe,Oe,Ft,St,It,Re,rn,Pe.data);else if(D.isCompressedArrayTexture)L.compressedTexSubImage3D(Bt,bt,zt,pe,Oe,Pe.width,Pe.height,It,Re,Pe.data);else L.texSubImage3D(Bt,bt,zt,pe,Oe,Ft,St,It,Re,rn,Pe);else if(v.isDataTexture)L.texSubImage2D(L.TEXTURE_2D,bt,zt,pe,Ft,St,Re,rn,Pe.data);else if(v.isCompressedTexture)L.compressedTexSubImage2D(L.TEXTURE_2D,bt,zt,pe,Pe.width,Pe.height,Re,Pe.data);else L.texSubImage2D(L.TEXTURE_2D,bt,zt,pe,Ft,St,Re,rn,Pe);if(vt.pixelStorei(L.UNPACK_ROW_LENGTH,mn),vt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ye),vt.pixelStorei(L.UNPACK_SKIP_PIXELS,Ms),vt.pixelStorei(L.UNPACK_SKIP_ROWS,on),vt.pixelStorei(L.UNPACK_SKIP_IMAGES,ya),bt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0)L.generateMipmap(Bt);vt.unbindTexture()},this.initRenderTarget=function(v){if(jt.get(v).__webglFramebuffer===void 0)ne.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)ne.setTextureCube(v,0);else if(v.isData3DTexture)ne.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)ne.setTexture2DArray(v,0);else ne.setTexture2D(v,0);vt.unbindTexture()},this.resetState=function(){X=0,Q=0,k=null,vt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return lu}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}var $m={type:"change"},Vu={type:"start"},Km={type:"end"},zl=new Co,Jm=new Hn,jb=Math.cos(70*du.DEG2RAD),$e=new P,Tn=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Hu=0.000001;class Wu extends Ll{constructor(t,e=null){super(t,e);if(this.state=be.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ns.ROTATE,MIDDLE:ns.DOLLY,RIGHT:ns.PAN},this.touches={ONE:is.ROTATE,TWO:is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new _n,this._lastTargetPosition=new P,this._quat=new _n().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Do,this._sphericalDelta=new Do,this._scale=1,this._panOffset=new P,this._rotateStart=new ht,this._rotateEnd=new ht,this._rotateDelta=new ht,this._panStart=new ht,this._panEnd=new ht,this._panDelta=new ht,this._dollyStart=new ht,this._dollyEnd=new ht,this._dollyDelta=new ht,this._dollyDirection=new P,this._mouse=new ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=tS.bind(this),this._onPointerDown=Qb.bind(this),this._onPointerUp=eS.bind(this),this._onContextMenu=lS.bind(this),this._onMouseWheel=sS.bind(this),this._onKeyDown=rS.bind(this),this._onTouchStart=oS.bind(this),this._onTouchMove=aS.bind(this),this._onMouseDown=nS.bind(this),this._onMouseMove=iS.bind(this),this._interceptControlDown=cS.bind(this),this._interceptControlUp=hS.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(t){if(this._cursorStyle=t,t==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=be.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent($m),this.update(),this.state=be.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;if($e.copy(e).sub(this.target),$e.applyQuaternion(this._quat),this._spherical.setFromVector3($e),this.autoRotate&&this.state===be.NONE)this._rotateLeft(this._getAutoRotationAngle(t));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Tn;else if(n>Math.PI)n-=Tn;if(i<-Math.PI)i+=Tn;else if(i>Math.PI)i-=Tn;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if($e.setFromSpherical(this._spherical),$e.applyQuaternion(this._quatInverse),e.copy(this.target).add($e),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=$e.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=$e.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(zl.origin.copy(this.object.position),zl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zl.direction))<jb)this.object.lookAt(this.target);else Jm.setFromNormalAndCoplanarPoint(this.object.up,this.target),zl.intersectPlane(Jm,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Hu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Hu||this._lastTargetPosition.distanceToSquared(this.target)>Hu)return this.dispatchEvent($m),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(t){if(t!==null)return Tn/60*this.autoRotateSpeed*t;else return Tn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*0.01);return Math.pow(0.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){$e.setFromMatrixColumn(e,0),$e.multiplyScalar(-t),this._panOffset.add($e)}_panUp(t,e){if(this.screenSpacePanning===!0)$e.setFromMatrixColumn(e,1);else $e.setFromMatrixColumn(e,0),$e.crossVectors(this.object.up,$e);$e.multiplyScalar(t),this._panOffset.add($e)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;$e.copy(i).sub(this.target);let s=$e.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){if(this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){if(this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0)this._dollyIn(this._getZoomScale(t.deltaY));else if(t.deltaY>0)this._dollyOut(this._getZoomScale(t.deltaY));this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);e=!0;break;case this.keys.BOTTOM:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);e=!0;break;case this.keys.LEFT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);e=!0;break;case this.keys.RIGHT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);e=!0;break}if(e)t.preventDefault(),this.update()}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enablePan)this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enableRotate)this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=0.5*(t.pageX+n.x),s=0.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+e.x)*0.5,o=(t.pageY+e.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enablePan)this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enableRotate)this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];if(e===void 0)e=new ht,this._pointerPositions[t.pointerId]=e;e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(t.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function Qb(t){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(t))return;if(this._addPointer(t),t.pointerType==="touch")this._onTouchStart(t);else this._onMouseDown(t);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function tS(t){if(this.enabled===!1)return;if(t.pointerType==="touch")this._onTouchMove(t);else this._onMouseMove(t)}function eS(t){switch(this._removePointer(t),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Km),this.state=be.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function nS(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=be.DOLLY;break;case ns.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=be.ROTATE}break;case ns.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=be.PAN}break;default:this.state=be.NONE}if(this.state!==be.NONE)this.dispatchEvent(Vu)}function iS(t){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function sS(t){if(this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE)return;t.preventDefault(),this.dispatchEvent(Vu),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Km)}function rS(t){if(this.enabled===!1)return;this._handleKeyDown(t)}function oS(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case is.ROTATE:if(this.enableRotate===!1){this.state=be.NONE;break}this._handleTouchStartRotate(t),this.state=be.TOUCH_ROTATE;break;case is.PAN:if(this.enablePan===!1){this.state=be.NONE;break}this._handleTouchStartPan(t),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=be.TOUCH_DOLLY_PAN;break;case is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}if(this.state!==be.NONE)this.dispatchEvent(Vu)}function aS(t){switch(this._trackPointer(t),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=be.NONE}}function lS(t){if(this.enabled===!1)return;t.preventDefault()}function cS(t){if(t.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function hS(t){if(t.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class Xu extends Lr{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new qn;t.deleteAttribute("uv");let e=new Vs({side:hn}),n=new Vs,i=new Pl(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new Fe(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new dl(t,n,6),o=new gn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new Fe(t,kr(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new Fe(t,kr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new Fe(t,kr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let u=new Fe(t,kr(43));u.position.set(-0.462,8.89,14.52),u.scale.set(4.38,5.441,0.088),this.add(u);let f=new Fe(t,kr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,0.1),this.add(f);let d=new Fe(t,kr(100));d.position.set(0,20,0),d.scale.set(1,0.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function kr(t){return new Ur({color:0,emissive:16777215,emissiveIntensity:t})}var Oo=new P;function Jn(t,e,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Oo.copy(e),Oo[i]=0,Oo.normalize();let c=0.5*o/(o+a),u=1-Oo.angleTo(t)/l;if(Math.sign(Oo[n])===1)return u*c;else return a/(o+a)+c+c*(1-u)}class Gl extends qn{constructor(t=1,e=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(t/2,e/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new P,l=new P,c=new P(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,h=u.length/6,_=new P,b=0.5/r;for(let p=0,g=0;p<u.length;p+=3,g+=2)switch(a.fromArray(u,p),l.copy(a),l.x-=Math.sign(l.x)*b,l.y-=Math.sign(l.y)*b,l.z-=Math.sign(l.z)*b,l.normalize(),u[p+0]=c.x*Math.sign(a.x)+l.x*s,u[p+1]=c.y*Math.sign(a.y)+l.y*s,u[p+2]=c.z*Math.sign(a.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/h)){case 0:_.set(1,0,0),d[g+0]=Jn(_,l,"z","y",s,n),d[g+1]=1-Jn(_,l,"y","z",s,e);break;case 1:_.set(-1,0,0),d[g+0]=1-Jn(_,l,"z","y",s,n),d[g+1]=1-Jn(_,l,"y","z",s,e);break;case 2:_.set(0,1,0),d[g+0]=1-Jn(_,l,"x","z",s,t),d[g+1]=Jn(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),d[g+0]=1-Jn(_,l,"x","z",s,t),d[g+1]=1-Jn(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),d[g+0]=1-Jn(_,l,"x","y",s,t),d[g+1]=1-Jn(_,l,"y","x",s,e);break;case 5:_.set(0,0,-1),d[g+0]=Jn(_,l,"x","y",s,t),d[g+1]=1-Jn(_,l,"y","x",s,e);break}}static fromJSON(t){return new Gl(t.width,t.height,t.depth,t.segments,t.radius)}}var Lt=Math.PI,nt=(t,e=0.6,n=0,i={})=>new Vs({color:t,roughness:e,metalness:n,...i}),nn=nt(1513243,0.55),$E=nt(2368554,0.7),le=nt(11843775,0.3,0.95),je=nt(14725194,0.3,0.95),En=nt(1118484,0.4),Ke=nt(11580603,0.35,0.9),Hl=nt(15921902,0.5),mt=(t,e,n,i=0)=>i?new Gl(t,e,n,3,i):new qn(t,e,n),Yt=(t,e,n=32,i=t)=>new Nr(t,i,e,n),B=(t,e,n,i=0,s=0,r=0)=>{let o=new Fe(e,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,t.add(o),o},uS=24,Qe=(t,e,n,i=uS)=>{let s=document.createElement("canvas");s.width=t*i,s.height=e*i;let r=s.getContext("2d"),o=new ml(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,t,e),r.textBaseline="middle",n(r,t,e),o.needsUpdate=!0},o.userData.go(),o.colorSpace=ol,o.anisotropy=8,o},se=(t,e,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{t.save(),t.translate(n,i),t.rotate(a),t.fillStyle=r,t.font=`700 ${s}px Cove,Menlo,monospace`,t.textAlign=o,t.fillText(e,0,0),t.restore()},Mi=(t,e,n,i,s,r=1.6,o)=>{let a=nt(i,0.5),l=(c)=>nt(16777215,0.45,0.05,{map:Qe(e,n,(u)=>{u.fillStyle="#"+new he(i).getHexString(),u.fillRect(0,0,e,n),c(u,e,n)})});return B(t,mt(e,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},Vl=(t,e,n,i=0.85,s="#d8b25a")=>{t.fillStyle=s,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.fillStyle="#1a1a1a",t.beginPath(),t.arc(e,n,i*0.5,0,7),t.fill()},Ys=(t,e,n,i=1.6,s=0.8,r=En)=>{B(t,mt(i,0.6,s),r,e,0.3,n),B(t,mt(i*0.22,0.64,s),Ke,e-i*0.4,0.32,n),B(t,mt(i*0.22,0.64,s),Ke,e+i*0.4,0.32,n)},jm=(t)=>t.traverse((e)=>{for(let n of[].concat(e.material||[]))n.map?.userData.go?.()});function Qm(t=470,e=330){return B(new me,mt(t,3,e,1.4),[0,0,1,0,0,0].map((n)=>n?nt(16777215,0.85,0,{map:Qe(t/10,e/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):nt(1906744,0.9)),0,-1.5,8)}function tg(t,e){let n=new Gu({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=Ka,n.toneMapping=So,n.toneMappingExposure=0.82,t.prepend(n.domElement);let i=new Lr;i.background=new he(1380395),i.environment=new Or(n).fromScene(new Xu,0.04).texture,i.environmentIntensity=0.55;let s=new cn(30,1,5,4000),r=new Wu(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new Dl(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-e,right:e,top:e*0.8,bottom:-e*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var Gt=(t,e,n)=>{let i=Math.max(0,Math.min(1,(t-e)/(n-e)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function eg({G:t,P:e,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:u,sc:f,cam:d,ctl:h}=tg(l,o),_=Qm(...a);_.position.z=6,f.add(_,t);for(let ct in n)f.add(n[ct]);let b=nt(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),p=new Map,g=new P;t.traverse((ct)=>ct.isMesh&&p.set(ct,ct.material));let S=0,w=0,M=0,A=0,E=!1,m=0,y=!1,C=0,N=()=>s[S],I=()=>N().play?.d||0,V=()=>{let ct=N();for(let ut in e)e[ut].visible=ct.on.includes(ut);for(let ut in n)n[ut].visible=ct.loose==ut;t.traverse((ut)=>{if(ut.isMesh)ut.material=p.get(ut)});for(let ut of ct.hot||[])e[ut].traverse((dt)=>{if(dt.isMesh)dt.material=b})},O=()=>{t.rotation.x=w*Lt,t.position.set(0,9+w*13+Math.sin(w*Lt)*22,N().z||0),t.updateMatrixWorld(!0)},F=()=>{let{clientWidth:ct,clientHeight:ut}=l,dt=[...N().lab||[],...N().say?.(m)||[]].map(([Kt,kt,Ot,Zt,tt])=>[Kt,t.localToWorld(new P(kt,Ot,Zt)),tt]);for(let[Kt,kt,Ot,Zt]of i)if(n[Zt].visible)kt.updateWorldMatrix(!0,!1),dt.push([Kt,kt.localToWorld(Ot.clone())]);c.innerHTML=dt.map(([Kt,kt,Ot])=>{g.copy(kt).project(d);let Zt=Kt.length*4.4+12;return`<span class="${Ot||""}" style="left:${Math.max(Zt,Math.min(ct-Zt,(g.x+1)/2*ct)).toFixed(1)}px;top:${((1-g.y)/2*ut).toFixed(1)}px">${Kt}</span>`}).join("")},X=new cn(24,1,5,500),Q=()=>{let ct=N().zoom?.(m);if(!ct?.length)return;let{clientWidth:ut,clientHeight:dt}=l,Kt=Math.round(Math.min(190,ut*0.27,dt*0.34)),kt=Math.round(Kt*0.86),Ot="";u.setScissorTest(!0),ct.forEach((Zt,tt)=>{let at=ct.length>1?Kt:Kt*2+10,ft=Zt.right?ut-10-at:10+tt*(at+10),wt=Zt.low?dt-kt-98:10,Et=t.localToWorld(new P(...Zt.p));X.aspect=at/kt,X.position.copy(Et).add(new P(...Zt.dir||[0,0.95,0.3]).normalize().multiplyScalar(Zt.w/X.aspect/2/Math.tan(X.fov*Lt/360))),X.lookAt(Et),X.updateProjectionMatrix(),X.updateMatrixWorld(),u.setViewport(ft,dt-wt-kt,at,kt),u.setScissor(ft,dt-wt-kt,at,kt),u.render(f,X),Ot+=`<div class="cu ${Zt.c||""}" style="left:${ft}px;top:${wt}px;width:${at}px;height:${kt}px"><b>${Zt.q}</b></div>`+(Zt.marks||[]).map(([Vt,Wt,...ce])=>(g.copy(t.localToWorld(new P(...ce))).project(X),`<span class="mk" style="left:${(ft+(g.x+1)/2*at+Wt*at*0.2).toFixed(1)}px;top:${(wt+(1-g.y)/2*kt).toFixed(1)}px">${Vt}</span>`)).join("")}),u.setScissorTest(!1),u.setViewport(0,0,ut,dt),c.insertAdjacentHTML("beforeend",Ot)},k=()=>{A||=requestAnimationFrame(()=>{A=0,u.render(f,d),F(),Q()})};h.addEventListener("change",k),h.addEventListener("start",()=>E=!0);let et=()=>{},G=()=>{},Y=(ct)=>{et(N().on),m=Math.max(0,Math.min(I(),ct)),N().play?.f(m),G(),t.updateMatrixWorld(!0),r(I()?m/I():1,y),k()},Tt=(ct)=>{if(!y)return;let ut=Math.min(0.25,(ct-C)/1000);if(C=ct,m+ut>=I())y=!1;if(Y(m+ut),y)requestAnimationFrame(Tt)},Mt=()=>{if(!I())return;if(m>=I())Y(0);y=!0,C=performance.now(),r(m/I(),y),requestAnimationFrame(Tt)},K=()=>{y=!1,r(I()?m/I():1,y)},lt=()=>{let ct=N(),ut=l.clientWidth/l.clientHeight,[dt,Kt,kt,Ot=0,Zt=6]=ct.view||[94,84,2],tt=new P(Ot,Zt,kt),at=Math.max(Kt,dt/ut)/2/Math.tan(d.fov*Lt/360)*1.06;return[tt.clone().addScaledVector((ct.dir?new P(...ct.dir):new P(0,1,w>0.5?0.34:ct.tilt??0.8)).normalize(),at),tt]};function Dt(ct=850,ut){cancelAnimationFrame(M);let dt=w,Kt=N().flip?1:0;w=Kt,O();let[kt,Ot]=lt(),Zt=d.position.clone(),tt=h.target.clone(),at=(Et)=>{w=dt+(Kt-dt)*Et,O(),d.position.lerpVectors(Zt,kt,Et),h.target.lerpVectors(tt,Ot,Et),h.update(),k()};if(!ct)return at(1),ut?.();at(0);let ft=performance.now(),wt=(Et)=>{let Vt=Math.max(0,Math.min(1,(Et-ft)/ct));if(at(Gt(Vt,0,1)),Vt<1)M=requestAnimationFrame(wt);else ut?.()};M=requestAnimationFrame(wt)}return new ResizeObserver(()=>{let{clientWidth:ct,clientHeight:ut}=l;if(!ct||!ut)return;if(u.setSize(ct,ut,!1),d.aspect=ct/ut,d.updateProjectionMatrix(),!E)Dt(0);k()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{jm(f),k()}),V(),O(),{STEPS:s,onPose(ct,ut){et=ct,G=ut},repose(){Y(m)},info:()=>{let ct=performance.now();return u.render(f,d),u.getContext().finish(),[+(performance.now()-ct).toFixed(1),u.info.render.calls]},at:Y,play:Mt,pause:K,get f(){return w},get t(){return m},get d(){return I()},get on(){return y},toggle(){y?K():Mt()},home(){E=!1,Dt(600)},step(ct,ut=!0){let dt=!!N().loose!=!!s[ct].loose||!!N().far!=!!s[ct].far;K(),N().play?.f(I()),S=ct,E=!1,m=0,V(),Y(ut?0:I()),Dt(dt?0:850,()=>{if(ut&&S==ct)Mt()})}}}var Zu="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),$u="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),us=(t)=>(t-12.5)*2.54,ds=(t)=>(t-9.5)*2.54,qu=(t)=>23-t,Se={pinBack:1,sockBack:3,sockFront:13,pinFront:15,extra:16,power:18},Ju={"5V":[1,6],"3V3":[8,11],GND:[13,24]},sg=[{k:"mic",n:"Microphone",c:16762967,p:{WS:"4",SCK:"5",SD:"6"}},{k:"amp",n:"Amplifier",c:15763770,p:{DIN:"7",BCLK:"15",LRC:"16"}},{k:"blue",n:"Blue button",c:3516392,p:{A:"17"}},{k:"led",n:"Light bar",c:15329774,p:{DIN:"18"}},{k:"knob",n:"Knob press",c:4177762,p:{SW:"8"}},{k:"touch",n:"Touch",c:10124266,p:{T_IRQ:"12",T_DO:"13",T_CS:"14"}},{k:"turn",n:"Knob",c:4177762,p:{CLK:"1",DT:"2"}},{k:"screen",n:"Screen",c:15229108,p:{LED:"42",CS:"41",DC:"40",RESET:"39"}},{k:"red",n:"Red button",c:14826318,p:{A:"38"}},{k:"bus",n:"Screen and touch",c:15229108,p:{SCK:"21",SDI:"47",T_CLK:"21b",T_DIN:"47b"}}],dS=[...new Set(sg.flatMap((t)=>Object.values(t.p)).map((t)=>t.replace("b","")))],fS=["21","47"],Yu=(t)=>{let e=Zu.indexOf(t);return e>=0?{c:qu(e),r:Se.pinBack,s:Se.sockBack}:{c:qu($u.indexOf(t)),r:Se.pinFront,s:Se.sockFront}},Ku=dS.map((t)=>({v:t,...Yu(t),e:fS.includes(t)?Se.extra:Yu(t).r})).sort((t,e)=>t.r-e.r||e.c-t.c),pS=[[9,12,Se.pinBack],[3,4,Se.pinBack],[7,14,Se.pinFront],[2,6,Se.pinFront],[2,6,Se.extra],...Object.values(Ju).map(([t,e])=>[e-t+1,t,Se.power])],rg=[Se.sockBack,Se.sockFront].flatMap((t)=>[...new Set([2,23,...t==Se.sockBack?[3]:[],...Ku.filter((e)=>e.s==t).map((e)=>e.c)])].sort((e,n)=>e-n).map((e)=>[e,t])),og=[["w_5v","5V",[3,Se.sockBack],[1,Se.power],55],["w_3v3","3V3",[23,Se.sockBack],[11,Se.power],65],["w_gnd","GND",[23,Se.sockFront],[23,Se.power],20]],Zs=(t,e)=>String.fromCharCode(83-e)+t;var Wl=(t,e)=>(e==Se.sockBack?Zu:$u)[23-t],Fo=(t,e)=>[Zs(t,e),"ESP32 socket, "+(/^\d/.test(Wl(t,e))?"pin ":"")+Wl(t,e)],hs=(t,e)=>[Zs(e,Se.power),t+" row"],mS=(t,e)=>t==e,ng=(t)=>{let e=(i)=>rg.some((s)=>s[0]==i&&s[1]==t),n=[];for(let i=22;i>=2;i--)if((e(i)||e(i+1))&&!mS(Wl(i,t),Wl(i+1,t)))n.push([...Fo(i+1,t),...Fo(i,t),[]]);return n},ig=(t)=>Ku.flatMap((e,n)=>e.s!=t?[]:[[...Fo(e.c,t),Zs(e.c,e.r),"wire pin "+e.v,["links:"+n]],...e.e!=e.r?[[...Fo(e.c,t),Zs(e.c,e.e),"second wire pin "+e.v,["links:"+n]]]:[]]),QE=[{k:"jback",n:"Back row: pin wires",ok:1,step:8,p:ig(Se.sockBack)},{k:"jfront",n:"Front row: pin wires",ok:1,step:8,p:ig(Se.sockFront)},{k:"nback",n:"Back row: neighbours",step:8,p:ng(Se.sockBack)},{k:"nfront",n:"Front row: neighbours",step:8,p:ng(Se.sockFront)},{k:"rails",n:"The 3 power rows, end to end",ok:1,step:11,p:Object.entries(Ju).map(([t,[e,n]],i)=>[Zs(e,Se.power),t+" row, first pin",Zs(n,Se.power),t+" row, last pin",["rails:"+i]])},{k:"feeds",n:"ESP32 sockets to the power rows",ok:1,step:11,p:og.map(([t,e,[n,i]])=>[...Fo(n,i),...hs(e,e=="GND"?13:e=="3V3"?8:6),[t]])},{k:"apart",n:"Power rows apart",step:11,p:[[...hs("5V",5),...hs("GND",16),[]],[...hs("3V3",10),...hs("GND",14),[]],[...hs("5V",6),...hs("3V3",8),[]],[Zs(6,Se.extra),"second wire pin 21",...hs("5V",6),[]]]}];var ju=new me,rt={};var qt=(t,e)=>{let n=new me;e(n),ju.add(n),rt[t]=n};var Qu=nt(13666894,0.35,0.85),ag=nt(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8});var Js=new P(0,-1,0),$s=(t,e,n,i)=>t.quaternion.setFromUnitVectors(Js,new P(e,n,i).normalize());qt("iron",(t)=>{let e=new me;B(e,Yt(1.3,7,20,0.25),nt(13209434,0.35,0.8),0,3.5,0),B(e,Yt(2,16),le,0,15,0),B(e,Yt(3.4,3),nt(2763312,0.6),0,24,0),B(e,Yt(3,34),nt(4156415,0.5),0,42,0),$s(e,0.55,1,0.5),t.add(e);let n=new me;B(n,Yt(0.4,40,10),nt(14672874,0.3,0.9),0,20,0),$s(n,-0.9,1,0.35),t.add(n)});var Xl=(t,e)=>{let n=new me;return B(n,Yt(0.7,9,14,0.12),le,0,4.5,0),B(n,Yt(2.1,26,20,1.6),nt(e,0.5),0,22,0),B(n,Yt(2.8,1.6),nt(e,0.5),0,10,0),n.scale.setScalar(0.75),t.add(n),n};qt("probes",(t)=>{$s(Xl(t,14826318),0.45,-1,-0.25),$s(Xl(t,2434348),-0.45,-1,-0.25)});var fn=(t,e)=>t.position.y=e,oi=(t)=>rt[t].children,Bo=rt.iron.children,td=(t,e,n,i=-1.9)=>{Bo[0].position.set(t,i-n,e),Bo[1].position.set(t-0.3,i-0.2-n*1.6,e)};for(let t of Bo)t.scale.setScalar(0.6);Bo[0].quaternion.setFromUnitVectors(Js,new P(-0.5,1,0.45).normalize());Bo[1].quaternion.setFromUnitVectors(Js,new P(0.8,1,0.3).normalize());var sA=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((t)=>new _n().setFromUnitVectors(Js,new P(...t).normalize())),rA=[[0.45,1,0.3],[-0.45,1,0.3]].map((t)=>new _n().setFromUnitVectors(Js,new P(...t).normalize()));var gS=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],_S=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],fs=10,Gi=17,xS=0,id=2,zo=(t)=>t*Lt/10,ql=(t,e)=>[Math.sin(zo(t))*e,id-Math.cos(zo(t))*e],zr=(t)=>new P(...t),sd={red:[23,38],black:[23,52]},ko="",An,Ks,hg,Yl;qt("dmm",(t)=>{An=new me,t.add(An),B(An,mt(70,24,126,5),nt(1710623,0.6),0,12,0);let e=B(An,new Nn(66,122),nt(16777215,0.6,0,{map:Qe(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of _S)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,id,30,zo(s)-Lt/2-0.11,zo(r)-Lt/2+0.11),i.stroke();gS.forEach((s,r)=>{let[o,a]=ql(r,24.6);se(i,s,o,a,r==fs||r==Gi?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=ql(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=ql(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}se(i,"DCV",-27,-25,3.4,"#fff"),se(i,"ACV",27,-25,3.4,"#fff"),se(i,"Ω",-14,32,4.4,"#4fc06a"),se(i,"DT-830B",-18,42,4,"#fff"),se(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),se(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),se(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),se(i,"COM",12.5,52,3.4,"#fff"),se(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);e.rotation.x=-Lt/2,e.castShadow=!1;for(let[i,s]of[[29,32],...Object.values(sd)])B(An,Yt(3.4,0.8),nn,i==29?29:i,24.3,s);let n=B(An,new Nn(50,21),nt(16777215,0.35,0,{map:Qe(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!ko)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle";let s=/^-?1$/.test(ko);i.textAlign=s?"left":"right",i.fillText(ko,s?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Lt/2,n.castShadow=!1,hg=n.material.map,Ks=new me,Ks.position.set(0,24,id),An.add(Ks),B(Ks,Yt(17,4,48),nt(986899,0.5),0,2,0),B(Ks,mt(8,5,32,1.5),nt(2105382,0.5),0,5.5,0),B(Ks,mt(1.6,0.5,9),nt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),Yl=B(An,new cs(4.3,0.55,10,32),nt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),Yl.rotation.x=Lt/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=sd[i];B(An,Yt(3,9),nt(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=Xl(t,i);s.name="tip"}for(let i of[14164783,2434348])B(t,new Sn,nt(i,0.5)).name="lead";for(let i of[0,1]){let s=B(t,new cs(2.6,0.45,8,32),new Gs({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Lt/2}});var rd=(t)=>rt.dmm.children.filter((e)=>e.name==t),ed=rd("tip"),vS=rd("lead"),yS=rd("halo"),bS=(t)=>{if(t!=ko)ko=t,hg.userData.go()},SS=(t)=>{let e=Math.floor(t);return zo(e)+(t-e)*Lt/10},MS=(t)=>{Ks.rotation.y=-SS(t);let[e,n]=ql(Math.round(t),24.6);Yl.position.set(e,24.6,n),Yl.visible=Math.round(t)!=0};var wi=(t,e,n)=>new _n().setFromUnitVectors(Js,zr([t,e,n]).normalize()),wS={1:[wi(0.4,-1,-0.75),wi(-0.4,-1,-0.75)],"-1":[wi(0.4,1,0.75),wi(-0.4,1,0.75)]},Un=2.8,xn=1.5;function Hi(t,{to:e=fs,from:n=e,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:u,lean:f,halo:d=1,lead:h=xn,good:_=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let b=h+t.length*Un+0.2,p=e==Gi?"0.00":"1",g=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],S=(A)=>{let E=Math.floor((A-h)/Un);return A<h?[-1,0]:[Math.min(E,t.length-1),A-h-Math.min(E,t.length-1)*Un]};return{play:{d:b,f:(A)=>{c?.(A),An.position.set(...i),An.scale.setScalar(s),An.rotation.x=o>0?0:Lt;let E=Gt(A,0.2,1.1),[m,y]=S(A),C=(G)=>t[G]?.[8]??e,N=C(Math.max(m,0)),I=N==Gi+1?"00.0":N>=fs&&N<=fs+4?"1":"0.00";MS(m<1?n+(N-n)*E:C(m-1)+(N-C(m-1))*Gt(y,0.1,0.75));let V=m<1?g:t[m-1],O=m<0?g:t[m],F=Gt(y,0,0.85),X=m>=0&&y>0.85&&!t[m][7],Q=m<0?"":t[m][2],k=typeof Q=="function"?Q(y):Q;bS($l&&X?k=="1"?"00.3":I:n==xS&&A<0.5?"":!X?I:y<1.05&&k!="1"&&N==Gi?(+k*0.93).toFixed(2):k),ed.forEach((G,Y)=>{if(G.scale.setScalar(r*0.75),G.quaternion.copy((f||wS[o])[Y]),G.position.set(...[0,1,2].map((Tt)=>V[Y][Tt]+(O[Y][Tt]-V[Y][Tt])*F)),V[Y].some((Tt,Mt)=>Math.abs(Tt-O[Y][Mt])>0.1))G.position.y+=o*Math.sin(F*Lt)*14;if(X&&!Y&&t[m][9])G.position.x+=t[m][9]*Gt(y,1.1,2.6);G.updateMatrix()}),yS.forEach((G,Y)=>{if(G.visible=X,X){if(G.position.set(...O[Y]),G.position.y+=o*0.3,!Y&&t[m][9])G.position.x+=t[m][9]*Gt(y,1.1,2.6);G.scale.setScalar(d*r*(0.75+0.3*Math.abs(Math.sin((y-0.85)*4)))),G.material.color.set($l?16727536:O[3]===!1?16762967:8188570)}}),An.updateMatrix(),vS.forEach((G,Y)=>{let[Tt,Mt]=sd[Y?"black":"red"],K=zr([Tt,32,Mt]).applyMatrix4(An.matrix),lt=zr([0,36,0]).applyMatrix4(ed[Y].matrix),Dt=zr([0,1,0]).applyQuaternion(ed[Y].quaternion),ct=i[1]+o*3,ut=new Mn([K,K.clone().add(zr([5,o*5,0])),zr([K.x+(lt.x-K.x)*0.5,ct+o*(10+Y*3),Math[o>0?"max":"min"](K.z,lt.z)+o*(4+Y*5)]),lt.clone().addScaledVector(Dt,11),lt],!1,"centripetal");G.geometry.dispose(),G.geometry=new wn(ut,48,0.95*r/1.5,8)});let et=new Set(m>=0&&(X||t[m][7]&&y>1.3)?t[m][4]||[]:[]);for(let G of nd)if(!et.has(G))lg(G).material=cg[G],nd.delete(G);for(let G of et){let Y=lg(G);if(Y.material!=Zl)cg[G]=Y.material,Y.material=Zl,nd.add(G)}},lead:h,list:t},say:(A)=>{let[E,m]=S(A);if(E<0)return[];if(t[E][7])return[[t[E][5],...a]];if(t[E][6]==="")return[[t[E][5],...a]];let y=t[E][6]||(t[E][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(u?"":`${E+1} of ${t.length}: `)+t[E][5],...a],[`Good: ${y}`,..._,"good"]]}}}var lg=(t)=>{let[e,n]=t.split(":"),i=rt[e];return n?i.children[n].children[0]:i.children[0]},Zl=nt(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),nd=new Set,cg={};var $l=!1,od=()=>$l,ug=(t)=>{$l=!!t,Zl.color.set(t?16727536:8188570),Zl.emissive.set(t?14684368:4186218)};var Ae=(t,e,n,i,s,r,o)=>({id:t,side:"under",a:e,an:n,b:i,bn:s,col:r,thick:o}),Kl={drvPower:[Ae("v1","K4","BAT row","X11","Driver 1, VM","red",1),Ae("g1","P2","GND row","X13","Driver 1, GND","black",1),Ae("v2","L4","BAT row","X2","Driver 2, VM","red",1),Ae("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[Ae("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),Ae("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),Ae("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),Ae("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),Ae("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),Ae("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[Ae("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),Ae("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[Ae("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),Ae("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),Ae("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),Ae("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[Ae("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),Ae("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),Ae("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),Ae("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[Ae("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[Ae("wl","E4","5V row","whiteL","white lights, resistors","red"),Ae("ws","I6","ESP32 pin 18","whiteS","white lights, short legs","white"),Ae("rs","J6","ESP32 pin 19","redL","red lights, resistors","yellow"),Ae("rg","K2","GND row","redS","red lights, short legs","black"),Ae("ol","C16","ESP32 pin 13","leftL","left yellow light, resistor","orange"),Ae("or","O6","ESP32 pin 23","rightL","right yellow light, resistor","blue"),Ae("og","M2","GND row","turnS","yellow lights, short legs","black")]},Go=(t)=>Kl[t].map((e)=>[e.a,e.an,e.b,e.bn,["w_"+e.id]]),dg=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],fg=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],Jl=(t,e,n,i)=>i.slice(1).map((s,r)=>[n+(e-r),`Driver ${t}, ${i[r]}`,n+(e-r-1),`Driver ${t}, ${s}`,[]]),Gr={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},TS=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:Go("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:Go("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:Go("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:Go("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:Go("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([t,e])=>Gr[t][0]<Gr[e][0]?[...Gr[t],...Gr[e],[]]:[...Gr[e],...Gr[t],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:Jl(1,18,"R",dg)},{k:"d1r",n:"Driver 1, motor side",p:Jl(1,18,"X",fg)},{k:"d2l",n:"Driver 2, ESP32 side",p:Jl(2,9,"R",dg)},{k:"d2r",n:"Driver 2, motor side",p:Jl(2,9,"X",fg)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([t,e,n,i])=>[t,"ESP32 pin "+e,n,"ESP32 pin "+i,[]])}],ES="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),AS="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),pg=(t)=>String.fromCharCode(65+t),mg=(t,e)=>t.map((n,i)=>[pg(i)+e,"ESP32 pin "+n,pg(i+1)+e,i<14?"ESP32 pin "+t[i+1]:"empty leg",[]]),Hr=(t)=>TS.find((e)=>e.k==t),uA=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},Hr("rows"),Hr("apart"),{k:"e16",n:"ESP32 legs, row 16",p:mg(ES,16)},{k:"e6",n:"ESP32 legs, row 6",p:mg(AS,6)},Hr("d1l"),Hr("d1r"),Hr("d2l"),Hr("d2r")],dA={k:"motor",n:"The 4 motors",ok:1,p:Kl.motors.map(([t,e,n,i,s],r)=>[e,`${t}, ${n}`,i,`${t}, ${s}`,[]])},fA={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((t)=>[...t,[]])};var Ti=(t,e,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",t,e],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",e]],Ho=(t)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",t]];var gg="Must be connected",_g="Must not touch",jl="Measure volts";qt("blob",(t)=>{B(t,new un(1,18,12),nt(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var bA=[wi(0.95,1,0.12),wi(-0.95,1,0.12)];var RS=[["A16","A4"],["B6","B2"],["A6","B10"]],SA=[...RS,...["drvPower","drv3v3","standby","front","rear"].flatMap((t)=>Kl[t].map((e)=>[e.a,e.b]))];function xg(t){let e=[];for(let a in rt)if(a.startsWith("w_")){let[,l,c]=rt[a].children;e.push({id:a,o:[rt[a]],e:[l.position,c.position]})}for(let a of["mbred","mbblk"])if(rt[a])e.push({id:a,o:[rt[a]],e:[]});if(rt.links?.children.forEach((a,l)=>e.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),rt.mstub)for(let a=0;a<rt.mstub.children.length;a+=2){let[l,c]=rt.mstub.children.slice(a,a+2);e.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>rt[a]?a=="dmm"?rt[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):rt[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(rt).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return t.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of e)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((u)=>o(c,u)))))l.o.forEach(a)}),t.show=(a)=>{Object.assign(i,a),t.repose()},t.shown=()=>e.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||rt.links.visible)&&(a.id!="mstub"||rt.mstub.visible)).map((a)=>a.id),t}var vg=(t,e,n)=>B(t,Yt(0.35,1.5,14,0.95),Ke,us(e),-2.3,ds(n)).rotation.x=Lt,ad=(t,e,n,i,s)=>{for(let r=0;r<n;r++){let o=us(e+r),a=ds(i);if(s)B(t,mt(2.44,8.5,2.5),nn,o,4.25,a),B(t,mt(1.1,0.2,1.1),nt(328966,0.9),o,8.5,a),B(t,mt(0.6,3.4,0.3),je,o,-1.5,a);else B(t,mt(2.44,2.5,2.5),nn,o,1.25,a),B(t,mt(0.64,8.5,0.64),je,o,4.25,a),B(t,mt(0.64,3.2,0.64),je,o,-1.5,a)}},LA=nt(13666894,0.35,0.85);var Ql=24,tc=18,vn=(t,e)=>String.fromCharCode(64+e)+t,Rn=(t)=>[+t.slice(1),t.charCodeAt(0)-64],Ht=us,Vo=(t)=>19-t,Ut=(t)=>ds(Vo(t)),hd="5V CMD SD3 SD2 G13 GND G12 G14 G27 G26 G25 G33 G32 G35 G34 SN SP EN 3V3".split(" "),ud="CLK SD0 SD1 G15 G2 G0 G4 G16 G17 G5 G18 G19 GND G21 RXD TXD G22 G23 GND".split(" "),Ei=-3,jn=17,li=7,Vi=15,Wo="GND PWMB BIN2 BIN1 STBY AIN1 AIN2 PWMA".split(" "),dd="GND BO1 BO2 AO2 AO1 GND VCC VM".split(" "),Ai=[18,24],Ri=[18,9],Wi={};hd.forEach((t,e)=>Ei+e>0&&(Wi[vn(Ei+e,jn)]="ESP32 "+t));ud.forEach((t,e)=>Ei+e>0&&(Wi[vn(Ei+e,li)]="ESP32 "+t));Ri.forEach((t,e)=>{Wo.forEach((n,i)=>Wi[vn(Ai[0],t-i)]=`Driver ${e+1}, ${n}`),dd.forEach((n,i)=>Wi[vn(Ai[1],t-i)]=`Driver ${e+1}, ${n}`)});var cd={GND:[1,16,2],BAT:[1,10,4]};for(let t in cd){let[e,n,i]=cd[t];for(let s=e;s<=n;s++)Wi[vn(s,i)]=t+" row"}Wi.C1="the 2 resistors";var sn=(t,e,n,i,s,r={})=>({id:t,net:e,col:n,thick:i,a:s[0],b:s.at(-1),way:s.slice(1,-1),...r}),Vr=(t,e,n,i)=>sn(t,e,"copper",0,n,{bare:1,dots:i}),Cn={gnd:[Vr("g1","GND",["B1","B16"],["B1","B3","B5","B10","B16"]),Vr("g2","GND",["G15","G16","I16","I18"],["G15","G16","I16","I17","I18"]),sn("g3","GND","black",1,["B16","G16"],{top:1}),sn("g4","GND","black",1,["I17","R17"],{top:1,bend:"R18"})],bat:[Vr("p1","BAT",["D1","D10"],["D1","D3","D5","D7","D10"]),Vr("p2","BAT",["A22","A24","B24"],["A22","A23","A24","B24"]),sn("p3","BAT","red",1,["D7",[7,1.6],[7.8,1],[21,1],"A22"],{top:1}),sn("p4","BAT","red",1,["A23",[21.6,2.4],[21.6,8.6],"J23"],{top:1,bend:"K24"})],v33:[Vr("v1","3V3",["Q18","Q19","B19","B18"],["Q18","Q19","N19","L19","K19","H19","E19","C19","B19","B18"]),...["N","K","H","E"].map((t,e)=>Vr("v"+(e+2),"3V3",[t+19,t+18],[t+18])),sn("v6","3V3","orange",0,["Q15","Q18"]),sn("v7","3V3","orange",0,["L19","L24"]),sn("v8","3V3","orange",0,["C19","C24"])],front:[sn("f1","G32","yellow",0,["Q9",[9.3,16],[17.3,16],"P18"]),sn("f2","G33","green",0,["Q8",[8,15.6],[8.6,15],[17.3,15],"O18"]),sn("f3","G25","blue",0,["Q7",[7,13.6],[7.6,13],[17.3,13],"M18"]),sn("f4","G26","purple",0,["Q6",[6,12.6],[6.6,12],[17.3,12],"L18"])],rear:[sn("r1","G23","yellow",0,["G14",[14.5,6.1],[17.1,6.1],"G18"]),sn("r2","G22","green",0,["G13",[13.4,5.2],[17.2,5.2],"F18"]),sn("r3","G21","blue",0,["G10",[11.2,6],[12.7,4],[17.3,4],"D18"]),sn("r4","G19","purple",0,["G8",[8.7,6],[10.8,5.5],[12.1,3],[17.3,3],"C18"])],sense:[sn("n1","G34","white",0,["C1",[0,3.7],[0,16.2],[0.2,18.2],[0.8,18.65],[9.8,18.65],[10.7,18.1],"Q11"])]},Xo=["D10","B10"],Sg=[["D1","C1","33k"],["C1","B1","5k"]],ai=(t,e,n,i,s,r,o,a,l)=>({id:t,net:e,h:n,to:i,col:s,thick:r,n:o,old:a,dir:l}),ps={power:[ai("sb","BAT","D3","D3","red",1,"Switch, the battery +","J4","f"),ai("pg","GND","B3","B3","black",1,"Protection board P-","G2","f"),ai("ip","BAT","D5","D5","red",1,"5V module IN+","K4","f"),ai("im","GND","B5","B5","black",1,"5V module IN-","J2","f")],motors:[["Front left",14,"AO1",15,"AO2","X14","X15"],["Front right",17,"BO1",16,"BO2","X17","X16"],["Rear left",5,"AO1",6,"AO2","X5","X6"],["Rear right",8,"BO1",7,"BO2","X8","X7"]].flatMap(([t,e,n,i,s,r,o],a)=>[ai("m"+a+0,`D${a<2?1:2} ${n}`,null,vn(24,e),"red",1,`${t} motor, tab 1`,r,"r"),ai("m"+a+1,`D${a<2?1:2} ${s}`,null,vn(24,i),"black",1,`${t} motor, tab 2`,o,"r")]),lights:[ai("ws","G13","R1","Q1","white",0,"White lights, short legs","I6","b"),ai("lg","GND","R2","Q2","black",0,"Red and yellow lights, short legs","K2 and M2","b"),ai("ol","G12","R3","Q3","orange",0,"Left yellow light, resistor","C16","b"),ai("or","G14","R4","Q4","blue",0,"Right yellow light, resistor","O6","b"),ai("rs","G27","R5","Q5","yellow",0,"Red lights, resistors","J6","b")]},ec=Object.values(Cn).flat(),CS=Object.values(ps).flat(),PS=(t)=>typeof t=="string"?Rn(t):t,fd=(t)=>[t.a,...t.way,t.b].map(PS),Mg=(t)=>{let e=fd(t),n=0;for(let i=1;i<e.length;i++)n+=Math.hypot(e[i][0]-e[i-1][0],e[i][1]-e[i-1][1])*2.54;return Math.ceil((n+(t.bare?5:t.top?12:9))/5)*5},IS=new Set([...ec.flatMap((t)=>t.dots||[t.a,t.b]),...CS.map((t)=>t.to)]),Xr=[jn,li].flatMap((t)=>Array.from({length:Vi},(e,n)=>n+1).filter((e)=>e==1||e==Vi||IS.has(vn(e,t))).map((e)=>[e,t])),nc=Ri.flatMap((t)=>Ai.flatMap((e)=>Wo.map((n,i)=>[e,t-i]))),Kn=(t,e,n=[])=>[t,Wi[t],e,Wi[e],n.map((i)=>"w_"+i)],ld=(t)=>Cn[t].map((e)=>Kn(e.a,e.b,[e.id])),yg=(t)=>{let e=(i)=>Xr.some((s)=>s[0]==i&&s[1]==t),n=[];for(let i=1;i<Vi;i++)if(e(i)||e(i+1))n.push(Kn(vn(i,t),vn(i+1,t)));return n},Wr=(t,e)=>Wo.slice(1).map((n,i)=>Kn(vn(e,Ri[t]-i),vn(e,Ri[t]-i-1))),bg=[["D8","B8"],["D8","Q18"],["Q18","R18"],["K24","L24"],["B24","C24"],["K24","I24"]].map(([t,e])=>Kn(t,e)),pd=[{k:"eback",n:"ESP32 socket, row Q",at:"legs",p:yg(jn)},{k:"efront",n:"ESP32 socket, row G",at:"legs",p:yg(li)},{k:"d1l",n:"Driver 1, number 18",at:"legs",p:Wr(0,18)},{k:"d1r",n:"Driver 1, number 24",at:"legs",p:Wr(0,24)},{k:"d2l",n:"Driver 2, number 18",at:"legs",p:Wr(1,18)},{k:"d2r",n:"Driver 2, number 24",at:"legs",p:Wr(1,24)},{k:"gnd",n:"GND, the black line",ok:1,at:"lines",p:[Kn("B1","B16",["g1"]),Kn("B8","G15",["g1","g2","g3"]),Kn("B8","I18",["g1","g2","g3"]),Kn("B8","R18",["g1","g2","g3","g4"])]},{k:"bat",n:"Battery power, the red line",ok:1,at:"lines",p:[Kn("D1","D10",["p1"]),Kn("D8","B24",["p1","p2","p3"]),Kn("D8","K24",["p1","p2","p3","p4"])]},{k:"v33",n:"3.3V, the orange line",ok:1,at:"lines",p:["Q18","N18","L24","K18","H18","E18","C24","B18"].map((t,e)=>Kn("Q15",t,["v6","v1",...[[],["v2"],["v7"],["v3"],["v4"],["v5"],["v8"],[]][e]]))},{k:"apart",n:"The 3 lines must be apart",at:"lines",p:bg},{k:"front",n:"Signals for the front wheels",ok:1,at:"wires",p:ld("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,at:"wires",p:ld("rear")},{k:"sense",n:"Battery check wire",ok:1,at:"wires",p:ld("sense")},{k:"again",n:"The 3 lines again",at:"wires",p:bg},{k:"s1",n:"Driver 1, number 18, again",at:"wires",p:Wr(0,18)},{k:"s2",n:"Driver 2, number 18, again",at:"wires",p:Wr(1,18)}];var Ci=70,qo=50,Eg=(t)=>String.fromCharCode(64+t),ke=(t)=>{let[e,n]=Rn(t);return[Ht(e),-2.9,Ut(n)]},gd=(t)=>{let[e,n]=Rn(t);return[Ht(e),0.4,Ut(n)]},ms={red:14826318,black:4867680,orange:15763770,white:15658738,yellow:15911244,green:4177762,blue:3516392,purple:10124266},DS={GND:nt(10195908,0.3,0.8),BAT:nt(14715530,0.3,0.8),"3V3":nt(15250042,0.3,0.8)},Yo=(t)=>new P(...t),_d=(t,e,n)=>{B(t,new cs(1.15,0.28,8,24),ag,Ht(e),0.3,Ut(n)).rotation.x=Lt/2},wg=(t,e,n,i,s,r,o)=>{t.fillStyle=r,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.fillStyle=o,t.beginPath(),t.arc(e,n,s,0,7),t.fill()},Tg=(t,e)=>{let n=(i)=>qo/2+(e?-i:i);for(let i=1;i<=Ql;i++)for(let s=1;s<=tc;s++)wg(t,Ci/2+Ht(i),n(Ut(s)),0.98,0.5,"#dfe5e8","#0a0d12");t.fillStyle="#c3cbce";for(let i of[1.7,Ci-1.7])for(let s=0;s<16;s++)t.beginPath(),t.roundRect(i-1.6,n((s-7.5)*2.7)-1.05,3.2,2.1,1.05),t.fill();for(let i of[1.8,Ci-1.8])for(let s of[1.9,qo-1.9])wg(t,i,s,1.35,1.15,"#59626b","#0a0d12");if(e)return;for(let i=1;i<=Ql;i++)se(t,String(i),Ci/2+Ht(i),48.75,1.2,"#cdd6dc","center",-Lt/2);for(let i=1;i<=tc;i++)se(t,Eg(i),4.35,qo/2+Ut(i),1.15,"#cdd6dc","center",-Lt/2);se(t,"50*70MM",32.3,1.2,1.5,"#e6ecf0")};qt("board",(t)=>Mi(t,Ci,qo,1778219,(e)=>Tg(e),1.6,(e)=>Tg(e,!0)));qt("ruler",(t)=>{for(let e of[1,-1]){let n=B(t,new Nn(84,62),nt(16777215,0.6,0,{transparent:!0,map:Qe(84,62,(i)=>{for(let s=1;s<=Ql;s++)for(let r of[2.6,59.4])se(i,String(s),42+Ht(s),r,1.75,"#ffc857");for(let s=1;s<=tc;s++)for(let r of[3.4,80.6])se(i,Eg(s),r,31+e*Ut(s),1.8,"#7cf29a")})}),0,e>0?-0.2:-1.4,0);n.rotation.x=-e*Lt/2,n.castShadow=!1}});var Zo=()=>{let t=new me,e=(o)=>(o-9)*2.54,i=e(0)-4.07,s=(o,a,l,c)=>a.forEach((u,f)=>{Vl(o,e(f)-i,l),se(o,u=="5V"?"V5":u,e(f)-i,l+c*2.8,u.length>2?1.1:1.4,"#fff","center",c>0?0:0)});Mi(t,53.9,28.4,1381658,(o)=>{s(o,hd,1.5,1),s(o,ud,26.9,-1)},1.4),B(t,mt(18,3,16.4,0.4),le,11.6,1.5,0);let r=B(t,new Nn(15,14),nt(16777215,0.4,0.5,{map:Qe(15,14,(o)=>{o.fillStyle="#cfc7ae",o.fillRect(0,0,15,14),se(o,"ESP-32",7.5,4,2.2,"#444"),se(o,"WiFi  CE  FCC",7.5,8,1.2,"#555"),se(o,"XX5R69",7.5,11,1.3,"#555")})}),11.6,3.03,0);r.rotation.x=-Lt/2,B(t,mt(6,0.8,17),nt(3816770,0.6),23.8,0.4,0),B(t,mt(8.2,3.2,9,1.3),le,i+1.6,1.7,0),B(t,mt(0.3,1.7,6.6,0.1),En,i-2.55,1.7,0);for(let o of[-7.4,7.4])B(t,mt(4.2,1.6,3.2,0.3),le,i+3,0.8,o),B(t,Yt(0.9,0.6),nn,i+3,1.8,o);B(t,mt(3.6,1.6,6.2),En,i+11.8,0.8,-5.6),B(t,mt(1.8,1.7,3.6,0.2),le,i+14.6,0.85,-5.6),B(t,mt(5,1,5),En,i+13,0.5,2.4),B(t,mt(2.8,1.8,4.6,0.3),nt(4165568,0.5),i+18,0.9,-2),B(t,mt(1.8,1.5,4,0.3),nt(4165568,0.5),i+21.6,0.8,-1.6);for(let o=0;o<8;o++)Ys(t,i+25.2,-5.6+o*1.9,2.4,0.9);for(let o of[3.4,7])B(t,mt(1.6,1.1,2.6),En,i+21,0.55,o);for(let o of[-12.7,12.7])for(let a=0;a<19;a++)B(t,Yt(0.75,0.9,10),Ke,e(a),0.4,o),B(t,mt(0.6,8,0.6),je,e(a),-5,o),B(t,mt(2.44,2.5,2.5),nn,e(a),-2.65,o);return t},ic=()=>{let t=new me;Mi(t,18.4,21,11735580,(e)=>[[Wo,1.58,1],[dd,16.82,-1]].forEach(([n,i,s])=>n.forEach((r,o)=>{let a=10.5+(o-3.5)*2.54;Vl(e,i,a,0.95),se(e,r,i+s*1.35,a,1.05,"#fff",s>0?"left":"right")})),1.4),B(t,mt(4.6,1.1,6.6),En,0,0.6,-1.5),B(t,mt(3,1.8,2),nt(13208124,0.5),0,0.9,7.4),Ys(t,1.6,4.6),Ys(t,-1.6,4.6);for(let e of[-7.62,7.62])for(let n=0;n<8;n++){let i=(n-3.5)*2.54;B(t,Yt(0.7,0.9,10),Ke,e,0.4,i),B(t,mt(0.6,8,0.6),je,e,-5,i),B(t,mt(2.5,2.5,2.44),nn,e,-2.65,i)}return t},$o=()=>{let t=new me;B(t,Yt(4,11.5),nt(16777215,0.45,0,{map:Qe(25,11.5,(n)=>{n.fillStyle="#10131f",n.fillRect(0,0,25,11.5);for(let i of[3.2,15.8])se(n,"330µF",i+3,4.4,2.1),se(n,"25V",i+3,7.4,2.1)})}),0,7,0),B(t,Yt(3.7,0.3),le,0,12.8,0);let e=B(t,new Nr(4.04,4.04,11.3,16,1,!0,-0.4,0.8),nt(15132910,0.5,0,{side:Vn}),0,7,0);e.castShadow=!1;for(let[n,i]of[[-1.8,3.4],[1.8,2.6]])B(t,Yt(0.35,i),le,0,1.3-i/2+0.6,n);return t};qt("sockEsp",(t)=>{for(let e of[jn,li]){let n=new me;ad(n,1,Vi,Vo(e),1),t.add(n)}});qt("sockDrv",(t)=>{for(let e of Ri){let n=new me;for(let i of Ai)for(let s=0;s<8;s++)ad(n,i,1,Vo(e-s),1);t.add(n)}});qt("joints",(t)=>{for(let[e,n]of[...Xr,...nc])vg(t,e,Vo(n))});var Ag=[Ht(Ei+9),12.5,Ut((jn+li)/2)];qt("esp",(t)=>{let e=Zo();e.position.set(...Ag),t.add(e)});qt("drv",(t)=>{for(let e of Ri){let n=ic();n.position.set(Ht((Ai[0]+Ai[1])/2),12.5,Ut(e-3.5)),t.add(n)}});qt("cap",(t)=>{let e=$o(),[n,i]=Rn(Xo[0]),s=Rn(Xo[1])[1];e.position.set(Ht(n),0,(Ut(i)+Ut(s))/2),t.add(e)});qt("capDots",(t)=>{for(let e of Xo){let[n,,i]=ke(e);B(t,new un(1.1,16,12),Ke,n,-2.5,i).scale.y=0.8}});qt("usb",(t)=>{B(t,mt(8,2.4,8.4,1),le,-4,0,0),B(t,mt(17,6,11,1.6),nt(3355451,0.6),-15.5,0,0),B(t,new wn(new Mn([[-23,0,0],[-34,-2,0],[-50,-10,8],[-75,-14.5,26]].map(Yo)),40,1.7,12),nt(3355451,0.6))});var LS={"33k":[15764012,15764012,1118481,13639712,8014368],"5k":[3120708,8014368,1118481,8014368,8014368]};qt("rsense",(t)=>Sg.forEach(([e,n,i],s)=>{let[r,,o]=gd(e),a=new me,l=gd(n)[2]-o,c=s?1:0;a.position.set(r,0,o);let u=new me;u.position.set(0,6,c*l),B(u,Yt(1.25,6.4,20),nt(9226208,0.5)),LS[i].forEach((f,d)=>B(u,Yt(1.32,0.7,20),nt(f,0.5),0,2.3-d*1.15,0)),a.add(u),B(a,Yt(0.3,3),le,0,1.4,c*l),B(a,new wn(new Mn([[0,9,c*l],[0,11,l*0.5],[0,9,(1-c)*l],[0,0,(1-c)*l]].map(Yo)),24,0.3,8),le),t.add(a)}));qt("senseDots",(t)=>{for(let e of["D1","C1","B1"]){let[n,,i]=ke(e);B(t,new un(1.05,16,12),Ke,n,-2.4,i).scale.y=0.8}});class Rg extends wl{constructor(t){super();for(let e=1;e<t.length;e++)this.add(new yl(Yo(t[e-1]),Yo(t[e])))}}var md=(t,e,n,i,s)=>B(t,new wn(s?new Rg(e):new Mn(e.map(Yo),!1,"centripetal",0.5),s?160:120,i,10),n),js=(t,e,n)=>{let i=B(t,new un(n,16,12),Ke,...e);return i.scale.y=0.8,i};for(let t of ec)qt("w_"+t.id,(e)=>{let n=fd(t),i=ke(t.a),s=ke(t.b);if(t.bare){md(e,n.map(([l,c])=>[Ht(l),-2.35,Ut(c)]),DS[t.net],0.5,!0),js(e,[i[0],-2.35,i[2]],1.1),js(e,[s[0],-2.35,s[2]],1.1);for(let l of t.dots)if(l!=t.a&&l!=t.b){let c=ke(l);js(e,[c[0],-2.35,c[2]],1.1)}return}if(t.top){let l=ke(t.bend||t.b);md(e,[[i[0],-2.4,i[2]],[i[0],0.2,i[2]],...n.slice(1,-1).map(([c,u])=>[Ht(c),1.15,Ut(u)]),...n.length<3?[[i[0],1.15,i[2]+(s[2]-i[2])*0.12],[i[0],1.15,s[2]-(s[2]-i[2])*0.12]]:[],[s[0],0.2,s[2]],[s[0],-2.4,s[2]],...t.bend?[[l[0],-2.7,l[2]]]:[]],nt(ms[t.col],0.45),0.95),js(e,[i[0],-2.6,i[2]],1.25),js(e,[l[0],-2.7,l[2]],1.25);return}let r=t.net=="3V3"?-3.5:-3.6,o=n.length<3?[[i[0]+(s[0]-i[0])*0.15,r,i[2]+(s[2]-i[2])*0.15],[s[0]-(s[0]-i[0])*0.15,r,s[2]-(s[2]-i[2])*0.15]]:n.slice(1,-1).map(([a,l])=>[Ht(a),r,Ut(l)]);md(e,[i,...o,s],nt(ms[t.col],0.45),0.62),js(e,i,1),js(e,s,1)});var Cg=[Ht(Ei),8.6,Ut(jn)];qt("drvSolo",(t)=>{let e=ic();e.position.set(0,12.5,0),t.add(e)});qt("tEsp",(t)=>{for(let e of[jn,li]){let n=new me;for(let i=1;i<=Vi;i++)_d(n,i,e);t.add(n)}});qt("tDrv",(t)=>{for(let e of Ri){let n=new me;for(let i of Ai)for(let s=0;s<8;s++)_d(n,i,e-s);t.add(n)}});qt("tCap",(t)=>{for(let e of Xo)_d(t,...Rn(e))});var qr=new Ur({color:16101376}),NS=new Ur({color:13209344}),sc=nt(3812352,0.9),xd=nt(1315863,0.38),US=nt(12172482,0.38,0.75),Pg=nt(14262362,0.3,0.85),Ig=nt(15331826,0.3,0,{transparent:!0,opacity:0.62,side:Vn}),Lg=(t,e,n)=>new Fe(new Tl(t,{depth:e,bevelEnabled:!1,curveSegments:20}),n),rc=(t,e,n,i,s)=>{let r=Lg(e,n,s);return r.rotation.x=Lt/2,r.position.y=i+n,r.castShadow=r.receiveShadow=!0,t.add(r),r},oc=(t,e,n,i,s)=>{let r=Lg(e,i,s);return r.rotation.y=Lt/2,r.position.set(n,9.4,0),r.castShadow=r.receiveShadow=!0,t.add(r),r},Dg=(t,e,n,i,s)=>{let r=new ls;return r.moveTo(t+i,-n),r.lineTo(e-s,-n),r.quadraticCurveTo(e,-n,e,-n+s),r.lineTo(e,n-s),r.quadraticCurveTo(e,n,e-s,n),r.lineTo(t+i,n),r.quadraticCurveTo(t,n,t,n-i),r.lineTo(t,-n+i),r.quadraticCurveTo(t,-n,t+i,-n),r},ac=(t,e)=>{let n=new go;return e(n),t.holes.push(n),t},vd=(t,e)=>{let n=new ls,i=Math.asin(e/t);return n.absarc(0,0,t,-i,i,!1),n.absarc(0,0,t,Lt-i,Lt+i,!1),n},Jo=[[-21.2,18.1,-8.9],[-21.2,18.1,8.9]];function lc(){let t=new me;rc(t,Dg(0,37.4,11.25,0.6,4),18.8,0,qr),oc(t,vd(11.4,9.2),-10.5,10.6,qr),B(t,mt(10,15,19.6,0.8),qr,-5.2,9.4,0);{let e=Dg(37,42.2,2.8,0.2,1.2);ac(e,(n)=>n.absarc(39.8,0,1.5,0,Lt*2,!0)),rc(t,e,2.2,8.3,qr)}B(t,mt(37.2,0.12,22.7),NS,18.7,9.4,0);for(let e of[18.85,-0.05])for(let n of[-8.8,8.8])B(t,Yt(1.6,0.1,20),sc,5.4,e,n).castShadow=!1;for(let e of[-9.2,9.2])B(t,Yt(0.9,0.1,16),sc,1.6,18.85,e).castShadow=!1,B(t,Yt(0.7,0.1,16),sc,34.6,18.85,e).castShadow=!1,B(t,Yt(1.7,0.5,16),le,2.6,-0.2,e*0.66);B(t,Yt(1.9,1.6,20),qr,14.4,-0.7,0);{let e=B(t,new Nn(6,12),nt(16777215,0.6,0,{transparent:!0,map:Qe(6,12,(n)=>{n.strokeStyle="#d99f00",n.lineWidth=0.5,n.beginPath(),n.roundRect(0.6,0.6,4.8,10.8,1.6),n.stroke(),n.beginPath();for(let[i,s,r,o]of[[1.7,3,4.3,3],[1.7,5,4.3,5],[3,3,3,5],[1.7,7,4.3,7],[1.7,9,4.3,9],[3,7,3,9]])n.moveTo(i,s),n.lineTo(r,o);n.stroke()})}),4.4,18.87,0);e.rotation.x=-Lt/2,e.castShadow=!1}B(t,Yt(2.7,37,24),Hl,25.3,9.4,0),B(t,Yt(1,0.1,16),sc,25.3,27.95,0),oc(t,vd(10,7.7),-18.6,8.4,US),oc(t,vd(10.05,7.75),-23.6,5.2,xd);{let e=B(t,Yt(6,1.6,32),xd,-24.2,9.4,0);e.rotation.z=Lt/2;let n=B(t,Yt(1,1.6,16),le,-25.6,9.4,0);n.rotation.z=Lt/2}for(let e of[-9.9,9.9])B(t,mt(3,3.6,0.5),xd,-19.4,9.4,e);for(let e of[18.5,-0.5]){let n=new ls;for(let[i,[s,r]]of[[-25.4,-4.4],[-13.4,-4.4],[-12.2,-6],[-3.4,-6],[-3.4,6],[-12.2,6],[-13.4,4.4],[-25.4,4.4]].entries())n[i?"lineTo":"moveTo"](s,r);ac(n,(i)=>{i.moveTo(-10.8,-3.2),i.lineTo(-10.8,3.2),i.lineTo(-5.2,3.2),i.lineTo(-5.2,-3.2)}),rc(t,n,0.8,e,Ig).castShadow=!1,B(t,mt(2.6,1.8,4.6,0.3),qr,-7,e>0?19.2:-0.4,0)}{let e=new ls;e.absellipse(0,0,8,9.9,0,Lt*2,!1),ac(e,(n)=>n.absellipse(0,0,4.9,6.3,0,Lt*2,!0)),oc(t,e,-26,0.8,Ig).castShadow=!1}for(let e of[-1,1]){let n=new ls;n.moveTo(-22.5,e*4.2),n.lineTo(-19.9,e*4.2),n.lineTo(-19.9,e*10.2),n.lineTo(-20.6,e*10.9),n.lineTo(-21.8,e*10.9),n.lineTo(-22.5,e*10.2),ac(n,(s)=>s.absellipse(-21.2,e*8.9,0.75,1.1,0,Lt*2,!0));let i=rc(t,n,0.4,17.5,Pg);i.material=Pg}return t}function cc(){let t=new me,e=B(t,new un(3.4,28,18),nt(13202474,0.5),-21.2,21,0);e.scale.y=0.42;let n=B(t,new Nn(5,2.6),nt(16777215,0.6,0,{transparent:!0,map:Qe(5,2.6,(i)=>se(i,"104",2.5,1.3,2,"#2a1408"),24)}),-21.2,22.5,0);n.rotation.set(-Lt/2,0,-Lt/2),n.castShadow=!1;for(let[i,s,r]of Jo)B(t,new wn(new Mn([[i,20.6,Math.sign(r)*2.6],[i,20.7,Math.sign(r)*5.4],[i,19.6,r*0.92],[i,s-0.8,r]].map((o)=>new P(...o)),!1,"centripetal"),24,0.3,8),le);return t}var Ng=0.213,Ug=3.5,Ko=(t,e,n,i,s)=>{let r=new me;return r.position.set(e,n,i),r.rotation.y=s,t.position.y=Ug,t.rotation.z=Ng,r.add(t),r},hc=(t,e,n,i,s)=>{let r=new P(...t).applyAxisAngle(new P(0,0,1),Ng);return r.y+=Ug,r.applyAxisAngle(new P(0,1,0),s),[r.x+e,r.y+n,r.z+i]};var OS=(t)=>new P(...t),Og=(t,e,n,i)=>B(t,new wn(new Mn(e.map(OS),!1,"centripetal"),40,n,10),i),Qs=(t,e,n,i,s,r,o,a=28)=>{let l=B(t,Yt(e,n,a),i,s,r,o);return l.rotation.x=Lt/2,l},FS=nt(1052692,0.7),BS=[15759900,15759900,7027222,13214266],jo=(t,e)=>[t-3,e,51],uc=(t,e)=>[t-3,e,38],dc=(t,e)=>[t+3,e,55];function fc(t,e,n,i){let s=i==16777215;qt(t+"A",(r)=>{let o=nt(s?15331583:i,0.18,0,{transparent:!0,opacity:s?0.55:0.72,emissive:i,emissiveIntensity:s?0.06:0.18});Qs(r,2.9,1,o,e,n,71),Qs(r,2.5,5.6,o,e,n,74.2),B(r,new un(2.5,28,18),o,e,n,77),B(r,mt(1.5,0.5,3.4),le,e-1,n,73.4),B(r,mt(0.9,0.5,4.2),le,e+1,n,73.8),Og(r,[[e-1.27,n,71],[e-1.27,n,68.4],[e-3,n,65],[e-3,n,58],[e-3,n,50.6]],0.32,le),Og(r,[[e+1.27,n,71],[e+1.27,n,68.4],[e+3,n,65],[e+3,n,60],[e+3,n,54.8]],0.32,le)}),qt(t+"R",(r)=>{let o=nt(14205588,0.55);Qs(r,0.3,13.6,le,e-3,n,44.6,10),Qs(r,1.05,4.4,o,e-3,n,44.6);for(let a of[-1,1])Qs(r,1.3,1.5,o,e-3,n,44.6+a*2.4);BS.forEach((a,l)=>Qs(r,l==3?1.33:1.09,0.55,nt(a,0.5),e-3,n,[46.5,45.4,44.2,42.2][l]))}),qt(t+"B",(r)=>{let o=B(r,new un(0.85,18,12),Ke,...jo(e,n));o.scale.z=1.8}),qt(t+"H",(r)=>[[jo(e,n),5],[uc(e,n),6],[dc(e,n),6]].forEach(([o,a])=>Qs(r,1.05,a,FS,o[0],o[1],o[2]-0.4,20))),qt(t+"G",(r)=>{for(let[o,a]of[[4,0.5],[7,0.2]]){let l=B(r,new un(o,24,16),new Gs({color:s?16777215:i,transparent:!0,opacity:a,depthWrite:!1}),e,n,76);l.castShadow=l.receiveShadow=!1}})}var On=-9,Qo=(t)=>new P(...t),nr=(t,e,n,i)=>qt(t,(s)=>{let r=new me;r.position.set(e,On,n),i(r),s.add(r)}),yd=(t,e,n,i,s,r)=>{let o=B(t,new Nn(e,n),nt(16777215,0.6,0,{transparent:!0,map:Qe(e,n,s,r)}),0,i,0);return o.rotation.x=-Lt/2,o.castShadow=!1,o};nr("holder",-150,-36,(t)=>{B(t,mt(77,2,41,0.6),nn,0,1,0);for(let e of[-20,0,20])B(t,mt(77,14,1.6,0.4),nn,0,8,e);for(let e of[-37.8,37.8])B(t,mt(1.6,14,41,0.4),nn,e,8,0);for(let[e,n]of[[-36,-10],[36,10]])for(let i=0;i<4;i++){let s=B(t,new cs(5.4-i*0.9,0.5,8,24),le,e-Math.sign(e)*i*1.3,10,n);s.rotation.y=Lt/2}for(let[e,n]of[[36,-10],[-36,10]])B(t,Yt(3.6,1.6),je,e,10,n).rotation.z=Lt/2;for(let[e,n]of[[39,-10],[39,10],[-39,10]])B(t,Yt(2.6,0.9,6),je,e,10,n).rotation.z=Lt/2;B(t,Yt(0.45,20),le,-36,7.5,0).rotation.x=Lt/2,yd(t,70,38,2.1,(e)=>{e.save(),se(e,"-",14,9,7,"#c9c5dd"),se(e,"+",58,9,7,"#c9c5dd"),se(e,"+",12,29,7,"#c9c5dd"),se(e,"-",56,29,7,"#c9c5dd"),e.restore()})});nr("cells",-150,-36,(t)=>{for(let[e,n]of[[-10,1],[10,-1]]){let i=new me,s=B(i,Yt(9.1,65,40),nt(16777215,0.45,0,{map:Qe(57,65,(r)=>{r.fillStyle="#2f9e52",r.fillRect(0,0,57,65);for(let o of[14,42])se(r,"18650",o,26,5,"#fff"),se(r,"3.7V",o,34,5,"#fff")},10)}));B(i,Yt(9.12,0.8,40),nt(15263976,0.5),0,32.6,0),B(i,Yt(3,1.6),le,0,33.6,0),i.rotation.z=-n*Lt/2,i.position.set(0,11.4,e),t.add(i);for(let[r,o]of[["+",n*25],["-",-n*25]]){let a=yd(t,12,12,20.6,(l)=>{l.fillStyle=r=="+"?"#d42b3a":"#15151a",l.beginPath(),l.arc(6,6,5.4,0,7),l.fill(),se(l,r,6,6.3,9,"#fff")});a.position.x=o,a.position.z=e}}});nr("fuse",-92,28,(t)=>{let e=(n,i,s,r)=>{B(t,Yt(n,i,32),s,r,7,0).rotation.z=Lt/2};e(6.4,13,nt(1776416,0.5),11),e(7.6,3,nt(2763312,0.5),3.5),e(7,1.6,nt(10134445,0.5),1),e(5.4,9,nt(1776416,0.5),-4),e(4.6,9,nt(2105382,0.5),-12),B(t,mt(6,0.6,3.6),le,-20,7,0),B(t,mt(4,0.6,6),le,-10,9,5.4)});var Fn={bm:["B-",-18.5,-7.4],mid:["BM",-18.5,0],bp:["B+",-18.5,7.4],pm:["P-",18.5,-4.4],pp:["P+",18.5,4.4]};nr("bms",-76,-6,(t)=>{t.position.y=On+1.6,Mi(t,44,22,1195924,(e)=>{for(let n in Fn){let[i,s,r]=Fn[n];e.fillStyle="#c9ced4",e.fillRect(22+s-2.6,11+r-1.9,5.2,3.8),se(e,i,22+s+(s<0?5.6:-5.6),11+r,3,"#fff")}se(e,"HX-2S-JH20",22,19.4,2.6,"#cfe0ff")},1.6);for(let e of[-3,6])for(let n of[-6.4,1])B(t,mt(6,2.2,6,0.3),En,e,1.1,n),B(t,mt(1.4,0.8,5),le,e+3.6,0.5,n)});nr("switch",-46,56,(t)=>{B(t,mt(21,2,15,0.6),nt(1776416,0.5),0,13,0),B(t,mt(19,12,12.6,0.6),nt(2105382,0.6),0,6.5,0);let e=B(t,mt(16,4,10,1),nt(2894899,0.4),0,14.4,0);e.rotation.z=0.16,yd(e,14,8,2.05,(n)=>{se(n,"I",3.4,4,5,"#fff"),se(n,"O",10.6,4,5,"#fff")});for(let n of[-10.5,10.5])B(t,mt(5,0.7,4),le,n+Math.sign(n)*1.6,5,0);B(t,mt(24,1.6,18,0.6),nt(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),0,11.6,0).name="lit"});qt("press",(t)=>{let e=nt(16762967,0.35,0,{emissive:16753183,emissiveIntensity:0.5}),n=B(t,Yt(3.4,8,24,0.1),e,0,4,0);B(t,Yt(1.5,12),e,0,13,0)});var tr={ip:["IN+",-9.3,6.6],im:["IN-",-9.3,-6.6],op:["OUT+",9.3,6.6],om:["OUT-",9.3,-6.6]};nr("buck",26,58,(t)=>{t.position.y=On+1.6,Mi(t,22.1,16.8,1018445,(n)=>{for(let i in tr){let[s,r,o]=tr[i],a=11.05+r,l=Math.sign(o);n.strokeStyle="#f2f5f2",n.lineWidth=0.22,n.strokeRect(a-1.25,8.4+(l>0?2.8:-7.85),2.5,5.05);for(let c of[4.06,6.6]){let u=8.4+l*c;if(n.fillStyle="#d6dade",l>0)n.fillRect(a-0.85,u-0.85,1.7,1.7);else n.beginPath(),n.arc(a,u,0.9,0,7),n.fill();n.fillStyle="#10141a",n.beginPath(),n.arc(a,u,0.5,0,7),n.fill()}se(n,s,a-Math.sign(r)*3.2,8.4+l*7.3,1.35,"#fff")}},1.4),B(t,mt(7.4,3.8,7.4,0.7),nt(9276038,0.5,0.3),3.6,1.9,-1.2);let e=B(t,new Nn(6,4),nt(16777215,0.6,0,{transparent:!0,map:Qe(6,4,(n)=>se(n,"4R7",3,2.1,2.8,"#26262a"),40)}),3.6,3.83,-1.2);e.rotation.x=-Lt/2,e.castShadow=!1,B(t,mt(4.9,1.5,3.9,0.2),En,-3.4,0.75,0.4);for(let n of[-1.8,2.6])for(let i=0;i<4;i++)B(t,mt(0.45,0.3,1),le,-5.3+i*1.27,0.2,n);B(t,mt(4.4,1.6,2.3,0.2),En,-3.8,0.8,-3.5);for(let n of[-9.3,9.3]){B(t,mt(1.6,1.2,2),nt(12159578,0.5),n,0.6,0);for(let i of[-1.3,1.3])B(t,mt(1.6,1.25,0.6),Ke,n,0.6,i)}for(let n of[-5.6,-3,-0.4])Ys(t,n,5.2)});var er={gnd:["GND",17.4,-6.6],bat:["BAT",17.4,6.6]};nr("charge",-76,-56,(t)=>{t.position.y=On+1.6,Mi(t,39,18,1220698,(e)=>{for(let n in er){let[i,s,r]=er[n];e.fillStyle="#d6dade",e.beginPath(),e.arc(19.5+s,9+r,1.5,0,7),e.fill(),se(e,i,19.5+s-4.2,9+r,2.3,"#fff")}},1.6),B(t,mt(8,3.2,9,1.2),le,-17.4,1.6,0),B(t,mt(7,4,7,0.5),nt(10396070,0.5),-5,2,4.4),B(t,mt(5,1.5,4),En,-2,0.7,-4),B(t,mt(5,1.5,4),En,5,0.7,-4)});var bd=[0,On,-6,Lt/2],Yr=Jo.map((t)=>hc(t,...bd));qt("mbig",(t)=>t.add(Ko(lc(),...bd)));qt("mbcap",(t)=>t.add(Ko(cc(),...bd)));[["mbred","red",0],["mbblk","black",1]].forEach(([t,e,n])=>qt(t,(i)=>{let[s,r,o]=Yr[n],a=n?1:-1;B(i,new wn(new Mn([[s,r+0.3,o],[s+a*4,r+1.6,o+1.5],[s+a*11,r-4,o+6],[s+a*16,On+2,o+16],[s+a*15,On+1.4,o+44]].map(Qo),!1,"centripetal"),70,0.95,12),nt({red:14688300,black:2434348}[e],0.45));let l=new Mn([[s-a*1,r-0.4,o],[s,r+0.3,o],[s+a*1.4,r+1.1,o+0.5]].map(Qo));B(i,new wn(l,12,0.5,8),Qu)}));qt("mbdot",(t)=>Yr.forEach(([e,n,i])=>{let s=B(t,new un(1.5,18,12),Ke,e,n+0.3,i);s.scale.y=0.6}));qt("mbglue",(t)=>Yr.forEach(([e,n,i],s)=>{B(t,new un(4.2,24,16),nt(16774876,0.25,0,{transparent:!0,opacity:0.5}),e+(s?0.8:-0.8),n+0.6,i+0.4).scale.set(0.85,0.55,0.8)}));qt("iron2",(t)=>{let e=new me;B(e,Yt(1.3,7,20,0.25),nt(13209434,0.35,0.8),0,3.5,0),B(e,Yt(2,16),le,0,15,0),B(e,Yt(3.4,3),nt(2763312,0.6),0,24,0),B(e,Yt(3,34),nt(4156415,0.5),0,42,0),e.scale.setScalar(0.7),t.add(e)});qt("plug",(t)=>{let e=new me;e.position.set(-97,On+3.2,-56),B(e,mt(7,2.6,8.4,1),le,-1.5,0,0),B(e,mt(7,6,11,1.6),nt(15921902,0.5),-8,0,0),B(e,new wn(new Mn([[-9,0,-4],[-9,1,-14],[-6,0,-30],[6,-1,-52]].map(Qo)),40,1.8,12),nt(15921902,0.5)),t.add(e)});qt("chled",(t)=>B(t,mt(2.4,1.2,1.6),nt(16724016,0.3,0,{emissive:16719904,emissiveIntensity:3}),-66,On+2.4,-50));var yn=(t,e,n)=>{let i=rt[t].children[0].position,[,s,r]=e[n];return[i.x+s,On+2,i.z+r]},Bn=(t)=>{let e=rt.switch.children[0];e.children[2].rotation.z=t?0.27:-0.27,e.children.find((n)=>n.name=="lit").visible=!!t},ta=(t,e,n,i)=>{rt.press.visible=t>e&&t<n+0.7,rt.press.position.set(i?-40.5:-51.5,On+16+22*(1-Gt(t,e,n))+22*Gt(t,n+0.2,n+0.7),56)};var U=On,bn=(t)=>t.map((e)=>"w_"+e),Id=(t,e,n)=>{let[i,s,r]=yn(t,e,n);return[i,s+0.4,r]},qi={},Yg=(t,e,n)=>{let i=B(t,new un(n,16,12),Ke,...e);return i.scale.y=0.8,i},Me=(t,e,n,i,s,r,o={})=>{qi[t]={id:t,col:e,from:s,to:r,...o},qt("w_"+t,(a)=>{let l=qi[t].c=new Mn(i.map(Qo),!1,"centripetal",0.5),c=[i[0],i.at(-1)];if(o.board)c.reverse();B(a,new wn(l,Math.max(60,Math.round(l.getLength())),n?0.95:0.62,10),nt(ms[e],0.45));for(let u of c)Yg(a,u,n?1.2:1);o.more?.(a)})},Sc=(t,e=8)=>{let[n,i]=Rn(t),s=Ht(n),r=Ut(i);return[[s,e,r+2],[s,0.4,r],[s,-2.5,r]]};Me("mid","white",0,[[-189.8,U+10,-26],[-196,U+6,-16],[-172,U+2,4],[-120,U+2,4],[-104,U+4,-4],yn("bms",Fn,"mid")],"gold contact outside","BM");Me("hp","red",1,[[-111,U+8,-34],[-106,U+6,-26],[-112,U+2,-8],[-122,U+2,12],[-122,U+6,26],[-113,U+7,28]],"red wire of the holder","fuse, end tab");Me("fb","red",1,[[-102,U+9.4,34],[-102,U+9,42],[-74,U+3,42],[-70,U+3,18],[-86,U+6,10],yn("bms",Fn,"bp")],"fuse, side tab","B+");Me("hm","black",1,[[-111,U+8,-38],[-104,U+7,-38],[-100,U+4,-24],yn("bms",Fn,"bm")],"black wire of the holder","B-");Me("ps","red",1,[yn("bms",Fn,"pp"),[-50,U+6,2],[-48,U+2,22],[-66,U+2,40],[-68,U+5,54],[-59,U+5,56]],"P+","switch, first tab");Me("cb","red",1,[yn("charge",er,"bat"),[-50,U+6,-46],[-46,U+4,-14],[-50,U+6,0],yn("bms",Fn,"pp")],"BAT","P+");Me("cg","black",1,[yn("charge",er,"gnd"),[-46,U+6,-60],[-42,U+4,-34],[-48,U+6,-12],yn("bms",Fn,"pm")],"GND, beside BAT","P-");Me("Lsb","red",1,[[-33,U+5,56],[-26,U+6,55],[-23,U+7,40],[-24,4,24],...Sc("D3")],"switch, second tab","D3",{board:1});Me("Lpg","black",1,[yn("bms",Fn,"pm"),[-50,U+7,-4],[-46,U+4,16],[-38,U+7,30],[-28,2,29],...Sc("B3",5)],"P-","B3",{board:1});Me("Lip","red",1,[yn("buck",tr,"ip"),[8,U+6,64],[-6,U+9,50],[-16,3,30],...Sc("D5")],"5V module IN+","D5",{board:1});Me("Lim","black",1,[yn("buck",tr,"im"),[8,U+5,48],[-4,U+7,38],[-16,2,29],...Sc("B5",5)],"5V module IN-","B5",{board:1});var Qr=yn("buck",tr,"op"),[Yi,,xs]=Cg;Me("Lop","red",0,[Qr,[42,U+5,70],[32,U+1.6,78],[4,U+1.6,78],[-16,U+1.6,68],[-28,U+1.4,42],[-42,U+1.4,22],[-47,U+1.4,-4],[-45,U+0.9,-16],[Yi,U+1.1,xs],[Yi,-5,xs]],"5V module OUT+","pin V5",{more:(t)=>B(t,mt(2.5,14,2.5,0.15),nt(7829388,0.5),Yi,1.5,xs)});var _s=9,Pn=U+1.6,Qn=92,Zg=nt(4473935,0.5),Dd=nt(14258778,0.35,0.8),$g=nt(7039872,0.55),Zi=(t,e,n,i,s)=>{let r=B(t,Yt(e,i-n,14),s,(n+i)/2,0,0);return r.rotation.z=Lt/2,r},Jg=(t)=>{B(t,mt(14,2.5,2.5,0.15),Zg,-32,0,0),B(t,mt(0.1,1.7,1.7),je,-39.02,0,0),B(t,mt(0.12,1,1),nt(328967,0.9),-39.04,0,0),B(t,mt(3.4,0.1,1.1),je,-30.5,1.24,0),Zi(t,0.62,-25,-5,nt(ms.red,0.45))},$i=(t,e)=>{let n=new me;return n.position.set(_s,Pn,Qn),e(n),t.add(n),n},Kg=[Qr,[42,U+5,68.5],[47,Pn+0.6,80],[40,Pn,91.4],[31,Pn,Qn],[22,Pn,Qn],[14,Pn,Qn]];Me("Lfree","red",1,Kg,"5V module OUT+","the 5V plug",{more:(t)=>{t.children[2].scale.setScalar(0.01),$i(t,(e)=>{Jg(e),Zi(e,1.45,-8,8,$g)})}});Me("PA","red",1,Kg,"5V module OUT+","its free end",{more:(t)=>{t.children[2].scale.setScalar(0.01),$i(t,(e)=>Zi(e,0.5,-4,5,Dd))}});qt("pIns",(t)=>{$i(t,(e)=>Zi(e,0.95,-4,5,nt(ms.red,0.45))),$i(t,(e)=>Zi(e,0.62,-5,3,nt(ms.red,0.45)))});qt("pJ",(t)=>$i(t,(e)=>{Jg(e),Zi(e,0.34,-5,3,Dd)}));qt("pOff",(t)=>$i(t,(e)=>{Zi(e,0.62,3,12,nt(ms.red,0.45)),B(e,mt(8,2.5,2.5,0.15),Zg,16,0,0),Zi(e,0.32,20,26,je)}));qt("pTw",(t)=>$i(t,(e)=>{for(let n of[0,1])B(e,new wn(new Mn(Array.from({length:40},(i,s)=>new P(-4.5+s*0.23,Math.sin(s*0.55+n*Lt)*0.5,Math.cos(s*0.55+n*Lt)*0.5))),90,0.3,8),Dd)}));qt("pSol",(t)=>$i(t,(e)=>{B(e,new un(1.1,20,14),Ke).scale.set(4,0.95,0.95)}));qt("pSl",(t)=>$i(t,(e)=>Zi(e,1.9,-8,8,$g)));qt("snip",(t)=>{let e=new me;for(let n of[-1,1]){let i=new me;B(i,mt(2,3,14,0.4),le,0,0,5),B(i,mt(4,5,34,1.6),nt(14688300,0.5),n*1.5,0,28),e.add(i)}e.scale.setScalar(0.6),t.add(e)});var Ld=-44,jg=54,aa=Ld-22.86,la=jg-12.7;qt("espT",(t)=>{let e=Zo();e.position.set(Ld,0,jg),t.add(e);let n=B(t,new cs(2.3,0.4,10,32),new Gs({color:16762967}),aa,-5,la);n.rotation.x=Lt/2,n.castShadow=!1});qt("ghost",(t)=>{let e=nt(16762967,0.4,0,{transparent:!0,opacity:0.7});B(t,mt(2.5,14,2.5,0.15),e,aa,-7,la),B(t,Yt(0.62,5),e,aa,-16.5,la)});var yc=["holder","fuse","bms","switch","buck","charge"],ra=["mid","hp","fb","hm","ps","cb","cg"],Ed=["Lsb","Lpg","Lip","Lim"];qt("glass",(t)=>{let e=new me;e.position.set(-88,U+7,28),e.rotation.z=Lt/2,B(e,Yt(2.4,14),nt(14676991,0.1,0,{transparent:!0,opacity:0.45}));for(let n of[-8,8])B(e,Yt(2.6,4),le,0,n,0);B(e,Yt(0.25,13,8),le),t.add(e)});var kS=(t,e)=>{let n=Gt(t,e,e+1),i=Gt(t,e+0.8,e+1.8);rt.glass.visible=i<0.99,rt.glass.children[0].position.x=-88+46*(1-n),rt.fuse.children[0].children[0].position.x=11+58*(1-i)},sa=(t,e,n)=>t.children.forEach((i,s)=>{let r=Math.floor(s/3);i.position.y=(s%3?20.6:11.4)+44*(1-Gt(e,n+r*0.9,n+0.9+r*0.9))}),oa=([t,e,n])=>[t,13-e,-n],Mc=(t)=>{t.rotation.x=Lt,t.position.y=13},Ad={holder:[-48,-74],bms:[30,-78],fuse:[16,-104],switch:[74,-70],buck:[62,-34]},Qg=(t,e,[n,i])=>{let s=rt[e].children[0].clone();return s.position.x=n,s.position.z=i,s.name=e,t.add(s),s},Rd;qt("uset",(t)=>{Mc(t);for(let e in Ad){let n=Qg(t,e,Ad[e]);if(e=="switch")Rd=n}});qt("ucells",(t)=>{Mc(t),Qg(t,"cells",Ad.holder)});qt("upress",(t)=>{Mc(t);let e=rt.press.clone();e.visible=!0,e.position.set(68.5,U+16,-70),t.add(e)});var Nd=(t)=>{Rd.children[2].rotation.z=t?0.27:-0.27,Rd.children.find((e)=>e.name=="lit").visible=!!t},hi=(t,e,n,i,s)=>Me(t,e,n,i.map(oa),"","",s),wc=(t,e=5)=>{let[n,i]=Rn(t);return[[Ht(n),e,-Ut(i)-3],[Ht(n),12.6,-Ut(i)],[Ht(n),15.5,-Ut(i)]]};hi("Umid","white",0,[[-87.8,U+10,-64],[-92,U+5,-56],[-80,U+2,-46],[-20,U+2,-46],[0,U+4,-62],[11.5,U+2,-78]]);hi("Uhp","red",1,[[-9,U+8,-72],[-4,U+9,-80],[-12,U+6,-96],[-5,U+7,-104]]);hi("Uhm","black",1,[[-9,U+8,-76],[0,U+7,-82],[11.5,U+2,-85.4]]);hi("Ufb","red",1,[[6,U+9.4,-98],[4,U+12,-90],[4,U+12,-76],[11.5,U+2,-70.6]]);hi("Ups","red",1,[[48.5,U+2,-73.6],[54,U+6,-72],[61,U+5,-70]]);hi("Usb","red",1,[[87,U+5,-70],[94,U+4,-62],[84,U+2,-53],[50,U+2,-51],[10,U+2,-44],[-16,U+6,-34],...wc("D3")],{board:1});hi("Upg","black",1,[[48.5,U+2,-82.4],[55,U+8,-84],[54,U+8,-64],[20,U+6,-57],[-20,U+6,-42],...wc("B3",4)],{board:1});hi("Uip","red",1,[[52.7,U+2,-27.4],[44,U+5,-28],[20,U+4,-26],[-8,U+6,-20],...wc("D5")],{board:1});hi("Uim","black",1,[[52.7,U+2,-40.6],[44,U+4,-40],[14,U+3,-36],[-10,U+6,-29],...wc("B5",4)],{board:1});hi("Uplug","red",0,[[71.3,U+2,-27.4],[80,U+5,-26],[98,U+3,-20],[106,U+3,-8],[98,U+2.5,-4]],{more:(t)=>{B(t,mt(14,2.5,2.5,0.15),nt(3881798,0.5),91,13-U-2.5,4),B(t,mt(0.4,1,1),je,83.95,13-U-2.5,4)}});hi("Uv5","red",0,[[71.3,U+2,-27.4],[84,U+4,-20],[84,U+2,14],[52,U+2,34],[0,U+3,38],[-34,U+14,34],[Yi-1,21,26],[Yi,23.5,-xs],[Yi,18,-xs]],{more:(t)=>B(t,mt(2.5,14,2.5,0.15),nt(7829388,0.5),Yi,1.5,xs)});var zS=["Umid","Uhp","Uhm","Ufb","Ups","Usb","Upg","Uip","Uim"],Ud=["uset",...bn(zS)],Od=[204,200,-42,8],Fd={cap:[80,14,-13],good:[80,14,-26]},ha={pg:oa([48.5,U+2.4,-82.4]),sb:oa([88.6,U+5.4,-70]),plug:oa([83.7,U+2.5,-4])},Bd=[["Batteries",-48,13-U-22,74],["Switch",74,13-U-20,84],["5V module",62,13-U,19]],kd=5.2,Tc=(t)=>{sa(rt.ucells.children[0],t,0.3),rt.upress.visible=t>2.3&&t<3.9,rt.upress.children[0].position.y=U+16+22*(1-Gt(t,2.3,3.1))+22*Gt(t,3.3,3.9),Nd(t>3.1)},t0=()=>Nd(!1),Ec=104,ca=[-16,-48,48,16],zd=["Front left","Front right","Rear left","Rear right"],e0=(t,e)=>qt(t,(n)=>{if(e)Mc(n);for(let i of ca)for(let s of[lc(),cc()])n.add(Ko(s,Ec,U,e?-i:i,0))});e0("motL",0);e0("motU",1);ps.motors.forEach((t,e)=>{let n=e>>1,i=e&1,s=Rn(t.to)[1],r=Ht(Rn(t.to)[0]),o=Ut(s),a=s>9?o+0.35:o-0.25;for(let l of[0,1]){let c=hc(Jo[i],Ec,U,l?-ca[n]:ca[n],0);if(l)c=oa(c);let u=l?13-U-14:U+2,f=(c[2]+o)/2;Me((l?"U":"L")+t.id,t.col,1,[c,[c[0]-8,c[1]+(l?-0.8:0.8),c[2]],[64,u,f+(c[2]-o)*0.22],[50,l?1:U+3,o+(c[2]-o)*0.16],[Ci/2+5,-3.4,o*1.04],[Ci/2-1.7,-2.9,a],[r,-2.8,o]],zd[n]+" motor",t.to,{board:1,more:(d)=>{d.children[1].scale.set(1,0.7,0.8),Yg(d,[Ci/2-1.9,-2.5,a],1.5).scale.set(1.15,0.7,0.8)}})}});var GS=zd.map((t,e)=>[t,Ec+8,26,ca[e]]),HS=zd.map((t,e)=>[t,Ec+8,-13,ca[e]]),Fg=ps.motors.map((t)=>({...t,id:"U"+t.id})),VS=ps.motors.map((t)=>"L"+t.id),ze=U+2.9,Gd=[["w1",-46,16777215],["w2",-30,16777215],["yl",-10,16757760],["yr",8,16757760],["r1",30,16722474],["r2",46,16722474]],WS=[..."ARBHG"];for(let[t,e,n]of Gd){fc("c"+t,-e,ze,n);for(let i of WS)rt["c"+t+i].rotation.y=Lt}fc("cbat",62,ze,16722474);var n0=(t)=>[-t[0],t[1],-t[2]],i0=Object.fromEntries(Gd.map((t)=>[t[0],t[1]])),vs=(t)=>n0(uc(-i0[t],ze)),ci=(t)=>n0(dc(-i0[t],ze)),Bg=ze+3.4,ua=(t)=>{let[e,n]=Rn(t),i=Ht(e),s=Ut(n);return[[i,2,s-13],[i,6,s-3],[i,0.4,s],[i,-2.4,s],[i,-2.8,Ut(n-1)]]},Ac=(t,e)=>[t,[t[0]+(e[0]-t[0])*0.2,Bg,t[2]-2],[t[0]+(e[0]-t[0])*0.8,Bg,e[2]-2],e],s0=yn("buck",tr,"om"),r0=[Qr[0],Qr[1],62.1];Me("Lws2","white",0,Ac(ci("w1"),ci("w2")),"short leg, white 1","short leg, white 2");Me("Lws","white",0,[ci("w2"),[ci("w2")[0]+1.5,ze+1,-47],[-31,U+6,-38],...ua("R1")],"short legs of the white lights","R1",{board:1});Me("Lwr","red",0,[vs("w1"),[-41,ze+1,-34],[-31,ze+1,-34],vs("w2")],"resistor, white 1","resistor, white 2");Me("Lw5","red",0,[vs("w2"),[-22,U+1.6,-33],[0,U+1.4,-33],[40,U+1.4,-32],[49,U+1.4,-20],[50,U+1.4,24],[47,U+3,52],r0],"resistors of the white lights","OUT+");Me("Lg3","black",0,Ac(ci("r2"),ci("r1")),"short leg, red 2","short leg, red 1");Me("Lg2","black",0,Ac(ci("r1"),ci("yr")),"short leg, red 1","short leg, right yellow");Me("Lg1","black",0,Ac(ci("yr"),ci("yl")),"short leg, right yellow","short leg, left yellow");Me("Llg","black",0,[ci("yl"),[-15,ze+1,-48],[-21,U+5,-41],...ua("R2")],"short legs of red and yellow","R2",{board:1});Me("Lol","orange",0,[vs("yl"),[-11,U+4,-35],...ua("R3")],"left yellow, resistor","R3",{board:1});Me("Lor","blue",0,[vs("yr"),[2,U+4,-35],[-10,U+7,-33],...ua("R4")],"right yellow, resistor","R4",{board:1});Me("Lrr","yellow",0,[vs("r2"),[47,ze+1,-34],[35,ze+1,-34],vs("r1")],"resistor, red 2","resistor, red 1");Me("Lrs","yellow",0,[vs("r1"),[26,U+4,-34],[4,U+5,-31],[-9,U+9,-29],...ua("R5")],"resistors of the red lights","R5",{board:1});Me("Lb1","red",0,[uc(62,ze),[56,ze+1,34],[48,ze+2,42],[43,ze+1,56],r0],"battery light, resistor","OUT+");Me("Lb2","black",0,[dc(62,ze),[62,ze+1.4,50],[50,ze-0.6,48],s0],"battery light, short leg","OUT-");var Sd=["Lwr","Lw5","Lws2","Lws","Lol","Lor","Lrr","Lrs","Lg3","Lg2","Lg1","Llg","Lb1","Lb2"],kg=[...Gd.map((t)=>t[0]),"bat"].flatMap((t)=>[..."ARBH"].map((e)=>"c"+t+e)),zg=[["2 white",-38],["2 yellow",-1],["2 red",38]].map(([t,e])=>[t,e,U+4,-92]),Cd=[16777215,16777215,16722474,16722474,16757760,16757760,16722474],sr=(t)=>-45+t*15;Cd.forEach((t,e)=>fc("p"+e,sr(e),ze,t));var Gg=2.6,xc=()=>{rt.iron2.visible=!1},vc=(t,e)=>{let n=24*(1-Gt(e,0,0.28))+24*Gt(e,0.78,1),i=rt.iron2.children[0];if(rt.iron2.visible=e>0&&e<1,!rt.iron2.visible)return!1;return i.position.set(t[0]+n*0.5,t[1]+0.6+n,t[2]+n*0.3),$s(i,-0.5,-1,-0.3),!0},Zr=(t,{t0:e=0,cap:n=[-110,U,70],also:i,also0:s,step:r=Gg,title:o}={})=>({play:{d:e+t.length*r+0.5,f:(a)=>{let l=!1;if(s?.(a),t.forEach((c,u)=>{let f=e+u*r,d=r/Gg,h=rt["w_"+c],[_,b,p]=h.children,g=qi[c].board?p:b,S=qi[c].board?b:p,w=_.geometry.index.count;h.visible=a>f,_.geometry.setDrawRange(0,Math.floor(w*Gt(a,f+0.4*d,f+1.5*d)/60)*60),g.visible=a>f+0.4*d,S.visible=a>f+1.9*d;for(let[M,A,E]of[[g,f],[S,f+1.6*d,qi[c].board]])if(!E&&a>A&&a<A+0.9*d)l=vc(M.position.toArray(),(a-A)/(0.9*d))||l}),!l)xc();i?.(a)}},say:(a)=>{if(a<e)return o?[[o,...n]]:[];let l=Math.min(t.length-1,Math.floor((a-e)/r)),c=qi[t[l]];return a>=e+t.length*r+0.3?[]:[[`${t.length>1?`${l+1} of ${t.length}: `:""}${c.from} to ${c.to}`,...n]]}}),ys=(t,e,n,i=16)=>[t,e,i,n],Xi=ys("Battery holder",-150,-36,U+8),ea=ys("Fuse, 5A",-92,54,U),na=ys("Blue board",-72,11,U),ir=ys("Switch",-46,72,0),pc=ys("Charging board",-76,-40,U),$r=ys("5V module",26,79,U),Hg=(t,e)=>()=>[{p:t[0],w:t[1],q:t[2],c:t[3]},{p:e[0],w:e[1],q:e[2]}];qt("pulse",(t)=>{for(let[e,n,i]of[[8,16758062,0.4],[3.6,16773304,1]]){let s=B(t,new un(e,24,16),new Gs({color:n,transparent:!0,opacity:i,depthTest:!1}));s.renderOrder=9+i,s.castShadow=s.receiveShadow=!1}});var Md=[["hp",0,"1. Out of the batteries, on the red wire"],["fb",0,"2. Through the 5A fuse"],["ps",0,"3. Through the blue protection board"],["Lsb",0,"4. Through the switch, to row D of your board"],["Lip",1,"5. From row D to the 5V module"],["Lop",0,"6. As 5 volts to the ESP32"]],Jr=1.9,gs=3.4;qt("cap2",(t)=>{let e=$o();e.rotation.x=-Lt/2,e.position.set(66,U+4.2,70),t.add(e)});var Vg=(t)=>[...t,...yc,"cells",...bn([...ra,...Ed])],XS=[["holder","cells"],["fuse"],["bms"],["switch"],["charge"],["buck"]],qS=[350,190,-2,-26],Rc={gold:[-115.4,U+12,-46],spring:[-118,U+14,-26],mid:[-190.4,U+11,-26]},c2=[-58.1,U+5.5,56],YS=[-33.9,U+5.5,56],rr=(t)=>Id("bms",Fn,t),ZS=(t,e)=>(n)=>{let[i,,s,,]=t[Math.max(0,Math.min(t.length-1,Math.floor((n-e)/Un)))];return[{p:i[0],w:26,q:"Red tip: "+i[1],c:"rd"},{p:s[0],w:26,q:"Black tip: "+s[1]}]},mc=(t,e,n={})=>({hide:1,on:[...e,"dmm"],far:1,view:[206,182,-12,-112],lab:[],zoom:ZS(t,n.lead||xn),...Hi(t.map((i)=>[i[0][0],i[2][0],i[4],i[5],bn(i[6]||[]),i[7],i[8]]),{plain:1,cap:[-66,U,-80],good:[-66,U,-92],...n})}),$S=[Rc.gold,"gold contact"],JS=[Rc.spring,"spring"],KS=[Rc.mid,"gold contact, other end"],Ne=Object.fromEntries(Object.keys(Fn).map((t)=>[t,[rr(t),Fn[t][0]]]));var bc=[YS,"second tab"],Pd=[Id("charge",er,"bat"),"BAT"],jS=[Id("charge",er,"gnd"),"GND"],Kr="00.0 to 03.0",gc="only a 1, or above 50",jr=[[$S,"holder, end with the red wire",Ne.bp,"blue board","00.6",!0,["hp","fb"],"Holder plus to B+, through the fuse",Kr],[JS,"holder, same end",Ne.bm,"blue board","00.4",!0,["hm"],"Holder minus to B-",Kr],[KS,"holder, outside, at the end without wires",Ne.mid,"blue board","00.5",!0,["mid"],"White wire to BM",Kr],[Ne.pp,"blue board",bc,"switch, the tab for the cable to D3","00.5",!0,["ps"],"P+ through the switch, I pressed",Kr],[Ne.pp,"blue board",bc,"switch, the tab for the cable to D3","1",!1,[],"The same, O pressed","only a 1"],[Pd,"charging board",Ne.pp,"blue board","00.4",!0,["cb"],"BAT to P+",Kr],[jS,"charging board, beside BAT",Ne.pm,"blue board","00.4",!0,["cg"],"GND to P-",Kr],[Ne.bp,"blue board",Ne.bm,"blue board","1",!1,[],"B+ and B-, not connected",gc],[Ne.mid,"blue board",Ne.bm,"blue board","1",!1,[],"BM and B-, not connected",gc],[Ne.bp,"blue board",Ne.mid,"blue board","1",!1,[],"B+ and BM, not connected",gc],[Ne.pp,"blue board",Ne.pm,"blue board","1",!1,[],"P+ and P-, not connected",gc]],Wg="3.0 to 4.2 V",wd="6.4 to 8.4 V",ia=[[Ne.mid,"blue board",Ne.bm,"blue board","3.80",!0,[],"Battery 1: BM and B-",Wg],[Ne.bp,"blue board",Ne.mid,"blue board","3.80",!0,[],"Battery 2: B+ and BM",Wg],[Ne.bp,"blue board",Ne.bm,"blue board","7.60",!0,[],"Both together: B+ and B-",wd],[Ne.pp,"blue board",Ne.pm,"blue board","7.60",!0,[],"After the blue board: P+ and P-",wd],[bc,"switch, the tab for the cable to D3",Ne.pm,"blue board","7.60",!0,[],"After the switch, I pressed",wd],[bc,"switch, the tab for the cable to D3",Ne.pm,"blue board","0.00",!0,[],"After the switch, O pressed","close to 0"]],_c=[...yc.filter((t)=>t!="buck"),...bn(ra)],Xg=3.4,Td=(t,e)=>Math.floor((t-e)/Un),qg=(t)=>`<b>Batteries out</b>, then test this wire again. ${t} Is the wire good? Then a battery does not touch its contacts: push it down and turn it a little.<a class="fx" href="battery/#check-alone-1">Show me: test one battery alone</a>`,QS=(t,e)=>[[t,"g","ok"],["A minus in front","r","bad","First check your tips: red on the first name, black on the second. Are they right? Then a battery is the wrong way around. Take <b>both batteries out</b> now. The flat end goes to the spring."],["Something else","r","bad",e]];Bn(!1);Nd(!1);var o0=Object.keys(qi).map((t)=>"w_"+t);function a0({b10:t,grow:e}){let n={};n.all={on:[...Vg(t),"esp","drv","w_Lop","motL",...bn(VS),...kg,...bn(Sd),"pulse"],far:1,view:qS,get lab(){return innerWidth<901?[["Batteries",-160,U+20,-70],["Fuse",-100,U,54],ir,$r,["Lights",0,U+4,-98],["Motors",112,U+30,-80]]:[Xi,ea,na,ir,pc,$r,ys("Your board",16,34,0),...GS,...zg,["Battery light",62,U+4,84]]},play:{d:gs+Md.length*Jr+0.4,f:(h)=>{XS.forEach((g,S)=>g.forEach((w)=>fn(rt[w],46*(1-Gt(h,S*0.35,S*0.35+0.8)))));let _=Math.floor((h-gs)/Jr),b=Gt(h-gs-_*Jr,0.1,Jr-0.15),p=Md[_];if(rt.pulse.visible=!!p&&h>gs,p){let g=qi[p[0]].c.getPointAt(p[1]?1-b:b);rt.pulse.position.set(g.x,g.y+1.4,g.z)}Bn(h>gs+2.6*Jr)}},say:(h)=>{let _=Md[Math.floor((h-gs)/Jr)];return[[_&&h>gs?_[2]:h<gs?"All parts of your car":"This is the way of the power",-40,U,96]]}},n.holder={on:["holder","bms","w_mid","iron2"],far:1,view:[176,134,-26,-124],lab:[Xi,na],zoom:Hg([Rc.mid,34,"Gold contact"],[rr("mid"),20,"BM"]),...Zr(["mid"],{step:4,cap:[-168,U,24]})},n.fuse={on:["holder","bms","fuse","glass",...bn(["mid","hp","fb"]),"iron2"],far:1,view:[176,146,-16,-118],lab:[Xi,na],zoom:(h)=>h<2.8?[{p:[-82,U+7,28],w:74,q:"The glass fuse goes in, then the cap"}]:[{p:[-112,U+7,28],w:26,q:"End tab"},{p:[-102,U+9,34],w:26,q:"Side tab"}],...Zr(["hp","fb"],{t0:2.8,title:"5A fuse in, cap on, turn it closed",cap:[-168,U,24],also0:(h)=>kS(h,0.4)})},n.bms={on:["holder","bms","fuse",...bn(["mid","hp","fb","hm"]),"iron2"],far:1,view:[176,146,-16,-118],lab:[Xi,ea],zoom:(h)=>[{p:[rr("mid")[0]+6,rr("mid")[1],rr("mid")[2]+1],w:50,q:"B- black, BM white, B+ red"}],...Zr(["hm"],{step:4,cap:[-168,U,24]})},n.switch={on:["holder","cells","bms","fuse","switch","press",...bn(["mid","hp","fb","hm","ps"]),"iron2"].filter((h)=>h!="cells"),far:1,view:[184,164,-8,-106],lab:[Xi,ea,na,ir],zoom:()=>[{p:[-46,U+12,56],w:44,q:"I = ON, O = OFF"}],...Zr(["ps"],{step:3,cap:[-168,U,24],also:(h)=>{if(ta(h,3.4,4.2),h>5.2)ta(h,5.4,6.2,1);Bn(h>4.2&&h<6.2)}})},n.switch.play.d=7.2;let i=n.switch.say;n.switch.say=(h)=>h<3.2?i(h):[[h<5.3?"Press I: ON":"Press O: OFF. Leave it like this",-168,U,24]],n.charge={on:["holder","bms","fuse","switch","charge",...bn(ra),"iron2"],far:1,view:[184,172,-14,-106],lab:[Xi,ea,ir,pc],zoom:Hg([[Pd[0][0]-2,Pd[0][1],-56],26,"End without USB"],[[rr("pp")[0]-2,rr("pp")[1],-6],26,"P- and P+"]),...Zr(["cb","cg"],{cap:[-168,U,24]})},n.charge.play.f=((h)=>(_)=>{Bn(!1),h(_)})(n.charge.play.f);let s={before:(h)=>Bn(Td(h,xn)==3)},r={to:Gi,from:fs,lead:Xg,before:(h)=>{sa(rt.cells.children[0],h,0.8),Bn(Td(h,Xg)==4)}};n.testOhm={...mc([jr[0],jr[1],jr[3],jr[7]],_c,{before:(h)=>Bn(Td(h,xn)==2)}),hide:0},n.testVolt={...mc([ia[0],ia[2],ia[3]],[..._c,"cells"],{...r,before:(h)=>{sa(rt.cells.children[0],h,0.8),Bn(!1)}}),hide:0},n.cables={on:[...t,...yc,...bn([...ra,...Ed]),"iron"],far:1,view:[262,196,-14,-74],lab:[Xi,ea,na,pc,ys("Switch",-46,74,0),$r],zoom:()=>[{p:[-21.6,0,17],w:30,q:"Red in row D, black in row B",marks:[["D3",-1,Ht(3),0,Ut(4)],["B3",-1,Ht(3),0,Ut(2)],["D5",1,Ht(5),0,Ut(4)],["B5",1,Ht(5),0,Ut(2)]]}],...e(ps.power.map((h)=>({...h,id:"L"+h.id})),2.8,[-60,U,92])};let o=[[3,"1. Cut a jumper wire. Keep the half with the hole"],[5.4,"2. Take off 5 mm of plastic at both ends"],[7.6,"3. Push heat shrink on the red cable first"],[9.8,"4. Twist the 2 metal ends together"],[12,"5. Solder them"],[14.4,"6. Heat shrink over the joint, then warm it"],[99,"7. Later, in step 33: from below, on pin V5"]];n.cables.play.f=((h)=>(_)=>{Bn(!1),h(_)})(n.cables.play.f),n.plug={on:[...t,"buck",...bn(["Lip","Lim","PA"]),"pIns","pJ","pOff","pTw","pSol","pSl","snip","espT","ghost","iron2"],far:1,view:[176,186,40,-22],lab:[["5V module",24,U,78],["OUT+",53,U+2,62],["OUT- stays empty",60,U+2,50],["ESP32, still out of the board",Ld,U,76]],say:(h)=>[[o.find((_)=>h<_[0])[1],-12,U,108]],zoom:(h)=>h<3?[{p:[-24,Pn,Qn],w:76,q:"Socket with a hole: keep. Pin: not needed"}]:h<5.4?[{p:[-4,Pn,Qn],w:52,q:"5 mm of bare metal on both"}]:h<7.6?[{p:[20,Pn,Qn],w:46,q:"Heat shrink goes on first"}]:h<12?[{p:[_s,Pn,Qn],w:32,q:h<9.8?"Twist them":"Solder them"}]:h<14.4?[{p:[14,Pn,Qn],w:42,q:"No bare metal may be visible"}]:[{p:[aa+7,9,la+2],w:46,q:"First pin at the USB end",dir:[-0.9,0.3,-0.8],marks:[["V5",-0.4,aa,17,la]]}],play:{d:18.5,f:(h)=>{let _=(y)=>rt[y].children[0],b=_s-30*(1-Gt(h,7.8,9.2));_("pJ").position.x=b;let p=rt.snip.children[0],g=0.24*(1-Gt(h,1.5,1.7));rt.snip.visible=h>0.4&&h<2.3,p.position.set(_s-27,Pn,Qn+3+34*(1-Gt(h,0.5,1.3))+34*Gt(h,1.8,2.3)),p.children[0].rotation.y=-g,p.children[1].rotation.y=g,rt.pOff.visible=h<3,_("pOff").position.set(_s-30+10*Gt(h,1.7,2.8),Pn,Qn+12*Gt(h,1.7,2.8));let S=Gt(h,3.4,4.8),[w,M]=rt.pIns.children;rt.pIns.visible=h<4.8,w.position.x=_s-9*S,M.position.x=_s-30+9*S,rt.pSl.visible=h>5.5;let A=_("pSl");A.position.x=h<12?-2+28*Gt(h,5.7,7.2):26-17*Gt(h,12.1,13.2);let E=1-0.24*Gt(h,13.4,14.2);if(A.scale.set(1,E,E),rt.pTw.visible=h>9.1,rt.pSol.visible=h>11,!(h>9.9&&h<11.8&&vc([_s,Pn+0.8,Qn],(h-9.9)/1.9)))xc();let m=Gt(h,14.5,15.7);fn(rt.espT,21*m),rt.ghost.visible=h>15.5,fn(rt.ghost,21-24*(1-Gt(h,15.7,17.2)))}}},n.motor={on:["mbig","mbcap","mbred","mbblk","mbdot","mbglue","iron2"],far:1,view:[104,80,2],lab:[],say:(h)=>{let[_,b]=Yr,p=[["Tab 1, left",_[0]-13,_[1],_[2]-1],["Tab 2, right",b[0]+13,b[1],b[2]-1]],g=h<1.4?"Logo side up, black end to you":h<3?"1. Capacitor 104 on the clear strap":h<4.6?"2. Red wire in tab 1":h<6.2?"3. Black wire in tab 2":h<9.6?"4. Solder both tabs, 2 seconds each":"5. Hot glue on both tabs";return[...p,[g,0,U,32]]},play:{d:11,f:(h)=>{rt.mbcap.visible=h>1.4,fn(rt.mbcap,26*(1-Gt(h,1.5,2.6))),[["mbred",3],["mbblk",4.6]].forEach(([b,p])=>{let[g,S]=rt[b].children,w=g.geometry.index.count;rt[b].visible=h>p,g.geometry.setDrawRange(0,Math.floor(w*Gt(h,p,p+1.2)/72)*72),S.visible=h>p+0.1});let _=!1;if(Yr.forEach((b,p)=>{let g=6.3+p*1.6;if(rt.mbdot.children[p].visible=h>g+0.8,h>g&&h<g+1.5)_=vc(b,(h-g)/1.5)}),!_)xc();rt.mbglue.visible=h>9.7}}},n.motors={on:[...t,"motU",...Fg.map((h)=>"w_"+h.id),"iron"],flip:1,far:1,view:[184,142,0,52],lab:HS,...e(Fg,2,[6,-4,40])},n.lamp={on:[...Cd.flatMap((h,_)=>[..."ARBH"].map((b)=>"p"+_+b)),"iron2"],far:1,view:[124,70,58],lab:[["2 white",sr(0.5),U,84],["2 red",sr(2.5),U,84],["2 yellow",sr(4.5),U,84],["Battery light",sr(6),U,84]],say:(h)=>{let _=Math.floor((h-0.8)/1.3);return[[h<0.8?"7 lights, long leg on the left":_<7?`Light ${_+1}: 330 ohm on the long leg`:"Heat shrink over every bare leg",0,U,28]]},zoom:(h)=>{let _=Math.max(0,Math.min(6,Math.floor((h-0.8)/1.3)));return[{p:jo(sr(_),ze),w:24,q:"Long leg and resistor"}]},play:{d:12,f:(h)=>{let _=!1;if(Cd.forEach((b,p)=>{let g=h-0.8-p*1.3,S=(M)=>rt["p"+p+M];if(S("R").visible=g>0,S("R").position.z=-24*(1-Gt(g,0,0.5)),S("B").visible=g>0.9,g>0.5&&g<1.3)_=vc(jo(sr(p),ze),(g-0.5)/0.8)||_;let w=Gt(h,10.1+p*0.08,11+p*0.08);S("H").visible=w>0.01,S("H").position.z=-14*(1-w)}),!_)xc()}}},n.lamps={on:[...t,"buck",...kg,...bn(Sd),"iron2"],far:1,view:[152,218,-22,8],lab:[...zg,["Battery light",62,U+4,84],$r],zoom:(h)=>h<19.200000000000003?[{p:[Ht(3),6,Ut(18)-2],w:34,q:"Row R, holes 1 to 5",dir:[0,0.8,-0.6],marks:[["1",0,Ht(1),1,Ut(18)-4.5],["5",0,Ht(5),1,Ut(18)-4.5]]}]:[{p:[30,U+2,60],w:46,q:"OUT+ red, OUT- black",marks:[["OUT+",0.5,...Qr],["OUT-",0.5,...s0]]}],...Zr(Sd,{step:1.6,cap:[-28,U,48]})},n.full={on:[...Vg(t),"esp","drv","w_Lop","w_Lfree","press"],far:1,view:[262,196,-14,-74],lab:[Xi,ir,$r],zoom:(h)=>h<3?[{p:[Yi+3,4,xs+3],w:52,q:"From below, on pin V5",dir:[-1,0.28,-0.75],marks:[["V5",-0.5,Yi,9,xs]]}]:[{p:[Ht(21),8,Ut(9.5)],w:60,q:"PWMA side to the ESP32"}],say:(h)=>[[h<1.6?"1. The ESP32, 3V3 in Q15":h<3?"2. The 5V plug on pin V5":h<5.6?"3. The 2 drivers":h<7.8?"4. Batteries in":"5. Press I",-20,U,84]],play:{d:9.6,f:(h)=>{rt.esp.position.y=26*(1-Gt(h,0.2,1.5));let _=Gt(h,1.7,2.6),b=rt.w_Lop.children;rt.w_Lfree.visible=h<1.7,rt.w_Lop.visible=h>1.7,b[3].position.y=1.5-9*(1-_),rt.drv.children.forEach((p,g)=>{let S=3.1+g*1.2;p.visible=h>S,fn(p,12.5+24*(1-Gt(h,S,S+1.1)))}),rt.cells.visible=h>5.6,sa(rt.cells.children[0],h,5.7),ta(h,7.8,8.6),Bn(h>8.6)}}};let a=[["Lsb",0,"Battery power goes to row D"],[0,"cap","Motors pull hard: this capacitor helps"],["Lip",1,"The 5V module makes 5 volts"],["Lop",0,"Now 5 volts skip the board"],[0,"cap2","No 5V row, so this one is a spare"]],l=2.6;n.one={hide:1,on:[...t,"esp","switch","buck",...bn([...Ed,"Lop"]),"cap2","pulse"].filter((h)=>h!="w_Lpg"),far:1,view:[170,176,4,6],lab:[ir,$r,["Spare",66,U,84]],zoom:(h)=>h<2*l?[{p:[Ht(10),8,Ut(3)],w:34,q:"Stays: battery row, D10 and B10"}]:h<4*l?[{p:[30,U+2,60],w:46,q:"5 volts leave here",marks:[["OUT+",0.5,...Qr]]}]:[{p:[66,U+4,66],w:44,q:"Old board: it sat on the 5V row"}],say:(h)=>[[a[Math.min(4,Math.floor(h/l))].at(-1),2,U,40]],play:{d:5*l,f:(h)=>{Bn(!0);let _=Math.min(4,Math.floor(h/l)),b=Gt(h-_*l,0.15,l-0.5),p=a[_],g=h-_*l;for(let S of["cap","cap2"])fn(rt[S],p[1]==S&&g<1.8?Math.abs(Math.sin(g/0.6*Lt))*7:0);if(rt.pulse.visible=!!p[0],p[0]){let S=qi[p[0]].c.getPointAt(p[1]?1-b:b);rt.pulse.position.set(S.x,S.y+1.4,S.z)}}}},n.load={on:[...yc.filter((h)=>h!="buck"),"cells",...bn(ra),"plug","chled","press"],far:1,view:[200,184,-16,-112],lab:[Xi,pc,ir],zoom:()=>[{p:[-92,U+3,-56],w:46,q:"USB-C of the charging board"}],say:(h)=>[[h<1.8?"1. Switch on O = OFF":h<4?"2. Charger in the charging board":"The red light: it charges",-168,U,24]],play:{d:5.4,f:(h)=>{sa(rt.cells.children[0],9,0),ta(h,0.3,1.2,1),Bn(h<1.2);let _=Gt(h,2,3.4),b=rt.plug.children[0];rt.plug.visible=h>1.9,b.position.set(-97-26*(1-_),U+3.2+10*(1-_),-56),rt.chled.visible=h>3.6}}};let c=["The <b>fuse</b> first: is a 5A fuse inside, and is the cap turned closed? Take the fuse out and measure it alone: 00.0 to 03.0 is good, only a 1 means it is blown. Fuse good? Then heat the red wires on both fuse tabs and on B+ again.","The black wire from the holder to <b>B-</b> has no contact. Heat both ends again.","The white wire to <b>BM</b> has no contact. Heat both ends again, only 2 seconds on the holder.","Is the switch on <b>I</b>? Then the red wire from <b>P+</b> to the first tab has no contact. Heat both ends again.","","The red wire from <b>BAT</b> to <b>P+</b> has no contact. Heat both ends again.","The black wire from <b>GND</b> to <b>P-</b> has no contact. Heat both ends again."],u=(h)=>({a:[h[0][1],h[1]],b:[h[2][1],h[3]],nm:h[7]}),f=[qg("BM and B- have the white and the black wire."),qg("B+ and BM have the red wire with the fuse, and the white wire."),"Were the first 2 places good? Then press the tips harder on B+ and B-. If one of them was wrong, fix that one first.","Are the first 3 places good? Then the blue board is <b>asleep</b>. That is normal. Plug the charger into the charging board for 10 seconds, pull it out, and measure again.","Is the switch really on <b>I</b>? Then heat the red wire from P+ to the switch again, with the <b>batteries out</b>.","Press <b>O</b> again. Still a voltage? The 2 tabs of the switch are joined, or your cable is on the wrong tab. Take the <b>batteries out</b> first."],d=[{k:"pw",all:1,at:"testOhm",n:"All wires and the fuse, no batteries",g:"Test the power parts",sc:mc(jr,_c,s),set:"Batteries <b>out</b>, charger out, no ESP32, no drivers. Dial on <b>200 Ω</b>. Touch the 2 tips together first: about 00.4.",end:'<div class="box ok"><b>The fuse and all wires are good</b>Now go to the next step. There you put the batteries in.</div>',items:jr.map((h,_)=>({...u(h),more:_==3?"Press <b>I</b> on the switch.":_==4?"Now press <b>O</b>. Leave it on O after this test.":"",q:_==4?[["Only a 1","g","ok"],["A number","r","bad","Is the switch really on <b>O</b>? Then its 2 tabs are joined. Look for solder or a loose strand between them."]]:_<7?Ti(c[_]):Ho(`<b>${h[0][1]}</b> and <b>${h[2][1]}</b> are joined. Do <b>not</b> put in the batteries. Look for solder or a loose strand between them on the blue board, and send me a photo.`)}))},{k:"pv",all:1,at:"testVolt",n:"The batteries, step by step",g:"Test the power parts",sc:mc(ia,[..._c,"cells"],r),set:"Switch on <b>O</b>. Turn the dial to <b>20 DCV</b> first. Then put both batteries in, opposite ways: the flat end goes to the spring. The 2 tips must never touch each other now.",end:'<div class="box ok"><b>Your batteries, fuse and switch are good</b>Press <b>O</b> and take <b>both batteries out</b> now. Then go to the next step.</div>',items:ia.map((h,_)=>({...u(h),more:_==4?"Press <b>I</b> on the switch.":_==5?"Now press <b>O</b>.":"",q:_==5?[["Close to 0","g","ok"],["6 volts or more","r","bad",f[5]]]:QS(_<2?"3.0 to 4.2":"6.4 to 8.4",f[_])}))}];return{S:n,LISTS:d}}var Cc={},_0=[],tM=nt(328966,0.9),x0=(t,e)=>{let n=new me;e(n,(i,s,r,o,a)=>_0.push([i,s,new P(r,o,a),t])),Cc[t]=n},Vd=(t,e,n,i)=>{let s=new me;s.position.set(n,0,i);for(let r=0;r<e;r++){let o=(r+0.5)*2.54;B(s,mt(2.44,2.5,8.5),nn,o,1.25,0),B(s,mt(1.1,1.1,0.2),tM,o,1.25,4.2),B(s,mt(0.5,0.3,3.2),je,o,1.25,-5.8)}return t.add(s),s};x0("whole",(t,e)=>{let n=Zo();n.position.set(78,10,-22),t.add(n),e("ESP32, 38 pins",n,0,6,-19);for(let r of[0,1]){let o=ic();if(o.position.set(-90+r*27,10,-22),t.add(o),r)e("2 motor drivers",o,-13,6,-15)}let i=$o();i.rotation.x=-Lt/2,i.position.set(44,5,76),t.add(i),e("1 capacitor, 330uF",i,0,0,18);let s=Vd(t,40,-104,56);Vd(t,40,-104,74),e("2 socket strips, 40 holes",s,50,4,-12)});var v0=[[15,-58,52],[15,-14,52],[8,30,52],[8,-58,78],[8,-28,78],[8,2,78]],l0=[-52,-11.36,29.28,-52,-29.14,-6.280000000000001];x0("cut",(t,e)=>v0.forEach(([n,i,s])=>e(n+" holes",Vd(t,n,i,s),n*1.27,4,9)));var eM=(t)=>"w_"+t.id,bs=(t,e=()=>!0)=>Cn[t].filter(e).map(eM),Pc=(t)=>t.bare,Ic=(t)=>t.top;var nM=["board","ruler"],y0=[...nM,"sockEsp"],b0=[...y0,"sockDrv"],$d=[...b0,"joints"],S0=[...$d,...bs("gnd",Pc),...bs("bat",Pc)],M0=[...S0,...bs("v33")],w0=[...M0,...bs("gnd",Ic),...bs("bat",Ic)],Ji=[...w0,"cap","capDots"],T0=[...Ji,...bs("front")],E0=[...T0,...bs("rear")],cr=[...E0,"rsense","senseDots",...bs("sense")],ma=[96,84,2],or=[96,88,2],Jd=[...Xr,...nc],iM=(t,e)=>Jd.findIndex((n)=>n[0]==t&&n[1]==e),A0=[[1,jn],[Vi,jn],[1,li],[Vi,li],...Ri.flatMap((t)=>Ai.flatMap((e)=>[[e,t],[e,t-7]]))].map((t)=>iM(...t)),sM=Jd.map((t,e)=>e).filter((t)=>!A0.includes(t)),Wd=[...A0.map((t,e)=>[t,0.3+e*0.45,0.45]),...sM.map((t,e)=>[t,5.9+e*0.16,0.16])],da=Wd.at(-1)[1]+0.5,rM={d:da+0.6,f:(t)=>{let e=Wd[0],n=oi("joints");for(let r of Wd)if(n[r[0]].visible=t>r[1]+r[2]*0.5,t>=r[1]-0.05)e=r;rt.iron.visible=t<da;let i=n[e[0]].position,s=e[2]>0.3;td(i.x,i.z,(1-Gt(t,0,0.3))*25+(s?Math.max(0,Math.cos((t-e[1])/e[2]*Lt*2))*3:0)+Gt(t,da-0.3,da)*25)}},fa=(t)=>t&&t.replace(/^(ESP32 )?G(\d+)$/,"$1pin $2"),oM={GND:"GND",BAT:"battery","3V3":"3.3V"},ar=(t,e=2,n=[0,-8,Ut(10)])=>({play:{d:t.length*e+0.5,f:(i)=>{let s=null;if(t.forEach((r,o)=>{let a=o*e,l=rt["w_"+r.id],[c,u,f,...d]=l.children,h=c.geometry.index.count,_="to"in r,b=r.top?0.55:0.62;l.visible=i>a,c.geometry.setDrawRange(0,Math.floor(h*Gt(i,a+0.25,a+e*b)/60)*60);let p=_?[[u,0.66]]:r.top?[[u,0.58],[f,0.76]]:[[u,0.02],[f,0.64]];if(u.visible=i>a+e*p[0][1]+0.1,f.visible=_||i>a+e*p[1][1]+0.1,d.forEach((g,S)=>{g.visible=_||i>a+e*(0.7+0.25*S/Math.max(1,d.length))}),!r.top){for(let[g,S]of p)if(i>a+e*S&&i<a+e*(S+0.22))s=g.position}}),rt.iron.visible=!!s,s)td(s.x,s.z,0,-3)}},say:(i)=>{let s=Math.min(t.length-1,Math.floor(i/e)),r=t[s];return i>=t.length*e+0.3?[]:[[`${s+1} of ${t.length}: `+("to"in r?r.h&&r.h!=r.to?`${r.n}, in ${r.h}, then to ${r.to}`:`${r.n}, ${r.to}`:`${oM[r.net]||fa(r.net)}, hole ${r.a} to ${r.bend||r.b}`),...n]]}}),Ve=[{on:cr,flip:1,view:or,lab:[["ESP32 pins",Ht(3),-8,Ut(17)],["ESP32 pins",Ht(3),-8,Ut(7)],["Driver 1",Ht(21.4),-8,Ut(15.4)],["Driver 2",Ht(21.4),-8,Ut(6)]]},{on:["board"],loose:"whole",z:-22,view:[240,150,18],lab:[["Your black board",0,4,-31]],play:{d:2.4,f:(t)=>Cc.whole.children.forEach((e,n)=>{e.userData.y??=e.position.y,fn(e,e.userData.y+(1-Gt(t,n*0.2,n*0.2+0.7))*45)})}},{on:[],loose:"cut",view:[140,78,62],play:{d:3.6,f:(t)=>Cc.cut.children.forEach((e,n)=>{let i=0.5+n*0.45;e.position.x=l0[n]+(v0[n][1]-l0[n])*Gt(t,i,i+0.6)})}},{on:[...y0,"esp","tEsp"],view:[116,92,2,-8],lab:[["USB end hangs over the edge",Ht(-2.6),24,Ut(12)],["Row Q, 1 to 15",Ht(9),16,Ut(19.6)],["Row G, 1 to 15",Ht(9),8,Ut(4.6)]],play:{d:4.2,f:(t)=>{let e=23*(1-Gt(t,1.9,3.7));rt.esp.position.y=e,fn(rt.sockEsp,e-11*(1-Gt(t,0.4,1.5))),rt.tEsp.visible=t<3.5}}},{on:[...b0,"esp","drv","tDrv"],view:[116,92,2,-8],lab:[["Driver 1, front wheels",Ht(21),18,Ut(20)],["Driver 2, rear wheels",Ht(21),14,Ut(-0.2)]],play:{d:5.4,f:(t)=>[0,1].forEach((e)=>{let n=e*2.3,i=22*(1-Gt(t,n+1.2,n+2.5));fn(oi("drv")[e],12.5+i),fn(oi("sockDrv")[e],i-11*(1-Gt(t,n+0.2,n+1))),oi("tDrv")[e].visible=t<n+2.4,oi("drv")[e].visible=oi("sockDrv")[e].visible=!e||t>1.9})}},{on:[...$d,"iron"],flip:1,hot:["joints"],view:or,say:(t)=>[[t<5.8?"First: the 2 ends of every piece":t<da?"Then only the glowing legs":Jd.length+" legs done",0,-9,Ut(12)]],play:rM},null,{on:[...S0,"iron"],flip:1,view:or,...ar([...Cn.gnd.filter(Pc),...Cn.bat.filter(Pc)],2.8)},{on:[...M0,"iron"],flip:1,view:or,...ar(Cn.v33,2.2)},{on:[...w0,"iron"],view:ma,...ar([...Cn.gnd.filter(Ic),...Cn.bat.filter(Ic)],2.8,[Ht(8),14,Ut(12)])},{on:[...Ji,"tCap"],view:ma,lab:[["Long leg, D10",Ht(5.6),6,Ut(5.6)],["Stripe side, B10",Ht(5.4),6,Ut(1)]],play:{d:2.6,f:(t)=>{let e=oi("cap")[0];fn(e,24*(1-Gt(t,0.8,2.1))),e.rotation.y=-Lt*0.9*(1-Gt(t,0.1,1.1)),rt.tCap.visible=t<2,rt.capDots.visible=t>2.3}}},null,null,{on:[...T0,"iron"],flip:1,view:or,...ar(Cn.front,2.4,[Ht(8),-8,Ut(9.4)])},{on:[...E0,"iron"],flip:1,view:or,...ar(Cn.rear,2.4,[Ht(8),-8,Ut(9.4)])},{on:[...cr,"iron"],view:ma,lab:[["33k: D1 and C1",Ht(5.2),10,Ut(5.4)],["5k: C1 and B1",Ht(5),6,Ut(0.6)]],zoom:()=>[{p:[Ht(1),5,Ut(3)],w:30,q:"33k at the back, 5k in front"}],play:{d:3.2,f:(t)=>{rt.iron.visible=!1,oi("rsense").forEach((e,n)=>{let i=n*1.4+0.2;e.visible=t>i,fn(e,26*(1-Gt(t,i+0.1,i+1.2)))})}}},null,null,null,null,null,null],Kd=[wi(0.95,1,0.12),wi(-0.95,1,0.12)],Xd=([t,e])=>Math.hypot(t[0]-e[0],t[2]-e[2])<4,jd=[146,100,5,-22],hr=(t,e,n=xn)=>Math.max(0,Math.min(e-1,Math.floor((t-n)/Un))),xa=(t,e,{ok:n,to:i=fs,extra:s,lead:r=xn,view:o=jd,lab:a=[],...l}={})=>{let c=t.map((f)=>[f[8]||ke(f[0]),ke(f[2])]),u=t.map((f,d)=>[...c[d],f[5]||(n?"00.4":"1"),n??!0,f[4]||[],f[6]||(n?`${f[0]} to ${f[2]}`:`${f[0]} and ${f[2]}, not connected`),f[7]]);return{on:[...e,"dmm","blob"],flip:1,far:1,view:o,lab:a,zoom:(f)=>{let d=hr(f,t.length,r),[h,_]=c[d],[b,,p]=t[d];return Xd(c[d])?[{p:h.map((g,S)=>(g+_[S])/2),w:24,q:`Red ${b}, black ${p}`,marks:Math.abs(h[0]-_[0])<1?[]:[[b,-1,...h],[p,1,..._]]}]:[{p:h,w:15,q:`Red tip: ${b}`,c:"rd"},{p:_,w:15,q:`Black tip: ${p}`}]},...Hi(u,{plain:1,to:i,lead:r,sg:-1,spot:[-68,22,-12],scale:0.54,size:0.9,halo:0.6,lean:Kd,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-46,19,-10],[-46,19,-18]],before:(f)=>{let d=hr(f,t.length,r),[h,_]=c[d],b=rt.blob.children[0];rt.blob.visible=od()&&n===!1&&Xd([h,_]),b.position.set((h[0]+_[0])/2,-2.9,(h[2]+_[2])/2),b.rotation.y=Math.abs(h[0]-_[0])>1?Lt/2:0,s?.(f)},...l})}},R0={legs:[6,$d],lines:[11,Ji],wires:[16,cr]},C0="Nothing is plugged in: no ESP32, no drivers, no cable, no batteries. Turn the board over, front to back, so 1 stays on the left. Dial on <b>200 Ω</b>. Tips together first: about 00.4.",pn=[];for(let t of pd){let[e,n]=R0[t.at];pn.push({k:t.k,n:t.n,g:t.ok?gg:_g,step:e,sc:{hide:1,...xa(t.p,n,{ok:!!t.ok})},set:C0+(t.ok?"":" Wait until the number stops."),items:t.p.map(([i,s,r,o])=>({a:[i,fa(s)],b:[r,fa(o)],q:t.ok?Ti(`Press the tips harder on bare solder. Still a 1? A joint between <b>${i}</b> and <b>${r}</b> has no contact. Look at the glowing wires in the picture. Heat their joints again and add a little solder.`):Ho(Xd([ke(i),ke(r)])?`<b>${i}</b> and <b>${r}</b> are joined, but they must be apart. Look for solder or a thin loose strand between them. Clean the iron tip, add flux and pull the tip through the gap. Test again before you go on.`:`The ${fa(s)} and the ${fa(o)} are joined. Do <b>not</b> put in the batteries or the ESP32. Wait 5 seconds and read again, because the capacitor can move the number first. Still below 50? Send me a photo of this side.`)}))})}var qd=Ht(10),Yd=(Ut(4)+Ut(2))/2,c0="<b>No batteries, no power.</b> It is the wrong way round. Heat its 2 joints underneath and pull it out. Turn it around: the leg on the <b>stripe</b> side goes in <b>B10</b>, the other leg in <b>D10</b>. Did it already get battery power this way? Then take a new one.";pn.push({k:"capway",n:"The capacitor: which way round",g:"Test the capacitor",step:10,sc:{hide:1,on:[...Ji,"tCap"],view:ma,lab:[],zoom:(t)=>hr(t,2)?[{p:[qd,1,Yd],w:22,q:"Stripe leg B10, other leg D10"}]:[{p:[qd,20,Yd+3],w:22,q:"The light stripe is minus"}],say:(t)=>hr(t,2)?[["Long leg, D10",Ht(5.6),6,Ut(5.6)],["Stripe side, B10",Ht(5.4),6,Ut(1)]]:[["Stripe to row B, the front edge",Ht(8),34,Ut(2)]],play:{d:xn+2*Un+0.2,lead:xn,list:[],f:(t)=>{let e=oi("cap")[0],n=t-xn-Un;fn(e,14*(1-Gt(n,0.3,1.3))),e.rotation.y=-Lt*0.95*(1-Gt(t,0.5,2.2)),rt.tCap.visible=n>0&&n<1.3,rt.capDots.visible=n>1.4}}},set:"No batteries, no USB cable. Letters up, 1 on the left. You only look, no multimeter yet.",items:[{nm:"The stripe",a:["Stripe","light, with minus signs, from top to bottom"],b:["Row B","side of the board edge, where A is"],lab:["Look for","It must be at"],ask:"Where is the stripe on your capacitor?",q:[["At row B, the board edge","g","ok"],["At row D, the ESP32 side","r","bad",c0],["I see no stripe","","bad","Look at it from all sides, it can face the drivers. The stripe is light and has minus signs. Still nothing? <b>No batteries.</b> Send me a photo."]]},{nm:"The 2 holes",a:["D10","leg without the stripe, battery +"],b:["B10","leg on the stripe side, GND"],lab:["Plus leg","Minus leg"],ask:"Are the 2 legs in D10 and B10?",q:[["Yes","g","ok"],["The other way round","r","bad",c0],["Another hole","","bad","Any hole of <b>row D, 1 to 10</b> is good for the plus leg, and any hole of <b>row B, 1 to 16</b> for the stripe leg, if it is soldered to the bare wire there. Another row? Move that leg."]]}]});var h0=(t,e,n,i)=>(s)=>{let r=t+(e-t)*Math.min(1,Math.max(0,s-0.85)/n)**1.4;return s<0.85||r>=e?"1":(r<0?"-":"")+Math.abs(r).toFixed(i).padStart(4,"0")},tn=[ke("D10"),ke("B10")];pn.push({k:"cap",n:"The capacitor: measure it",g:"Test the capacitor",step:10,sc:{hide:1,on:[...Ji,"dmm","blob"],flip:1,far:1,view:jd,lab:[],zoom:(t)=>{let e=hr(t,5),[n,i]=[[tn[0],ke("D1")],[tn[1],ke("B1")],tn,tn,[tn[1],tn[0]]][e],s=[["D10","D1"],["B10","B1"],["D10","B10"],["D10","B10"],["B10","D10"]][e];return[{p:n,w:15,q:`Red tip: ${s[0]}`,c:"rd"},{p:i,w:15,q:`Black tip: ${s[1]}`}]},...Hi([[tn[0],ke("D1"),"00.4",!0,["w_p1"],"Plus leg and battery row","00.0 to 03.0"],[tn[1],ke("B1"),"00.4",!0,["w_g1"],"Stripe leg and GND row","00.0 to 03.0"],[...tn,"1",!0,[],"The 2 legs, not joined","only a 1"],[...tn,h0(0.4,20,1.5,2),!0,[],"Dial on 20k: it fills up","the number climbs, then a 1",0,12],[tn[1],tn[0],h0(-9,20,1.5,2),!0,[],"Tips swapped: it moves again","the number moves, then a 1",0,12]],{plain:1,sg:-1,spot:[-68,22,-12],scale:0.54,size:0.9,halo:0.6,lean:Kd,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-46,19,-10],[-46,19,-18]],before:()=>{rt.blob.visible=!1}})},set:C0,end:'<div class="box ok"><b>The capacitor is right</b>The stripe is on GND, both legs have contact, nothing is joined, and it fills up. You can go on.</div>',items:[{nm:"Plus leg to battery row",a:["D10","the end of the leg itself"],b:["D1","battery row"],q:Ti("The plus leg has no contact. Heat D10 again for 2 seconds and add a little solder, until it flows onto the leg <b>and</b> the bare wire.")},{nm:"Stripe leg to GND row",a:["B10","the end of the leg itself"],b:["B1","GND row"],q:Ti("The stripe leg has no contact. Heat B10 again for 2 seconds and add a little solder, until it flows onto the leg <b>and</b> the bare wire.")},{nm:"The 2 legs are not joined",a:["D10","plus leg"],b:["B10","stripe leg"],more:"Dial on <b>200 Ω</b>. It is right when nothing moves: here the capacitor fills up too fast to see.",q:[["Only a 1","g","ok"],["It stays at a number below 50","r","bad","<b>No batteries.</b> Battery and GND are joined. Look for solder between row B and row D, also at C10. Clean it with flux and a clean iron tip. Still the same with clean joints? The capacitor is broken: take a new one."]]},{nm:"It fills up",a:["D10","plus leg"],b:["B10","stripe leg"],more:"Turn the dial to <b>20k</b> in the Ω part. Look at the screen first, then touch both legs and hold.",ask:"What does the number do?",q:[["It climbs, then only a 1","g","ok"],["A 1 at once","","ok"],["It stops at a number and stays","r","bad","Hold it for 30 seconds. Still no 1? If the 2 resistors are not on the board yet, the capacitor leaks: take a new one."]]},{nm:"Swap the tips",a:["B10","stripe leg"],b:["D10","plus leg"],more:"Dial stays on <b>20k</b>. Now red and black change places. Look at the screen in the <b>first second</b>. Every time you swap, it must move again. This is safe for the capacitor.",ask:"Does the number move, before the 1?",q:[["Yes, it moves","g","ok"],["No, always a 1 at once","r","bad","Is the dial really on <b>20k</b>? Press both tips hard on the leg ends, and swap 2 more times. Still no movement? Were the first 2 places of this list good (00.0 to 03.0)? Then the capacitor does not work: take a new one. Were they not good? Then heat that leg again."]]}]});var u0=(t,e,n)=>`<span style="display:block;background:var(--panel);border-top:5px solid ${e?"var(--green)":"#ff8b9b"};padding:10px"><svg viewBox="0 0 120 74" style="width:100%;display:block" aria-hidden="true"><rect y="46" width="120" height="16" fill="#23262e"/><rect x="26" y="42" width="68" height="5" fill="#d9d9e2"/><rect x="54" y="${e?8:4}" width="12" height="66" fill="#a9adb8"/>${n}</svg><span style="display:block;font-size:14px;line-height:1.35;margin-top:6px"><b style="color:${e?"var(--green)":"#ff8b9b"}">${e?"Strong":"Weak"}</b><br>${t}</span></span>`,aM=`<span style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px">${u0("Like a small hill. It lies flat on the ring, and closes all around the leg.",1,'<path d="M26 43Q50 38 53 14H67Q70 38 94 43Z" fill="#c9ccd6"/><path d="M36 40Q52 34 55 18" stroke="#fff" stroke-width="3" fill="none"/>')}${u0("Like a ball on the leg. It does not hold the ring, or you see a dark gap.",0,'<circle cx="60" cy="24" r="16" fill="#8e929e"/><path d="M40 41H80" stroke="#0d0821" stroke-width="4"/>')}</span>`,d0=(t)=>Ti(`The push opened the joint. Heat <b>${t}</b> for 2 seconds, add a little solder, and hold the capacitor still for 5 seconds while it cools.`);pn.push({k:"capfirm",n:"Strong joints: push it",g:"Test the capacitor",step:10,sc:{hide:1,on:Ji,view:ma,lab:[["Push gently",Ht(5.2),16,Ut(3)]],zoom:()=>[{p:[qd,5,Yd+2],w:26,q:"It must not wobble"}],play:{d:xn+Un+0.2,lead:xn,list:[],f:(t)=>{let e=oi("cap")[0],n=Math.max(0,t-0.8);e.rotation.z=Math.sin(n*5)*0.035*Math.exp(-(n%1.6*1.2))}}},set:"No batteries, no USB cable. Letters up. Push the capacitor softly with one finger, left and right. Do not pull hard: the legs are thin.",items:[{nm:"Push it gently",a:["Push","softly, with one finger"],b:["Firm","it stands still"],lab:["Do","Good"],ask:"Does it stand still?",q:[["Yes, it is firm","g","ok"],["It wobbles","r","bad","Press the capacitor down onto the board. Turn the board over and heat one leg for 2 seconds, let it cool, then the other leg. A little space under the capacitor is no problem when the 2 joints are good. A drop of <b>hot glue</b> on its side also keeps it still."]]}]});pn.push({k:"capjoin",n:"Strong joints: look and measure",g:"Test the capacitor",step:10,sc:{hide:1,on:[...Ji,"dmm","blob"],flip:1,far:1,view:jd,lab:[],zoom:(t)=>[[{p:tn[0],w:13,q:"D10: like a small hill"},{p:tn[1],w:13,q:"B10: like a small hill"}],[{p:tn[0],w:15,q:"Red tip: D10",c:"rd"},{p:ke("D1"),w:15,q:"Black tip: D1"}],[{p:tn[1],w:15,q:"Red tip: B10",c:"rd"},{p:ke("B1"),w:15,q:"Black tip: B1"}]][hr(t,3)],...Hi([[[-26,0,-44],[-18,0,-50],"1",!0,["w_p1","w_g1"],"Look at D10 and B10","",1],[tn[0],ke("D1"),"00.4",!0,["w_p1"],"Plus leg, after the push","00.0 to 03.0"],[tn[1],ke("B1"),"00.4",!0,["w_g1"],"Stripe leg, after the push","00.0 to 03.0"]],{plain:1,sg:-1,spot:[-68,22,-12],scale:0.54,size:0.9,halo:0.6,lean:Kd,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-46,19,-10],[-46,19,-18]],before:()=>{rt.blob.visible=!1}})},set:"Nothing is plugged in. Turn the board over, front to back, so 1 stays on the left.",end:'<div class="box ok"><b>The capacitor is strong</b>It stands still, both joints hold the ring and the leg, and the numbers are still good after the push.</div>',items:[{nm:"Look at the 2 joints",more:aM,a:["D10","plus leg"],b:["B10","stripe leg"],lab:["Joint 1","Joint 2"],ask:"What do your 2 joints look like?",q:[["Both like a small hill","g","ok"],["One is a ball, or has a gap","r","bad","Put a little flux on it. Hold the iron on the <b>ring and the leg</b> together for 2 seconds, then touch it with a little solder until it flows flat. Take the iron away and do not move anything for 5 seconds."]]},{nm:"Plus leg, after the push",a:["D10","the end of the leg itself"],b:["D1","battery row"],more:"Dial on <b>200 Ω</b>. Push the capacitor once more, then measure.",q:d0("D10")},{nm:"Stripe leg, after the push",a:["B10","the end of the leg itself"],b:["B1","GND row"],q:d0("B10")}]});pn.push({k:"pol",all:1,n:"Red and black are not swapped",g:"Before the batteries",step:17,sc:{hide:1,...xa([["P-","blue board","B10","stripe leg",["w_Upg"],"00.4","P- of the blue board and the stripe leg","00.0 to 03.0",ha.pg],["Switch","tab with the cable to D3","D10","plus leg",["w_Usb"],"00.4","Switch tab and the plus leg","00.0 to 03.0",ha.sb],["P-","blue board","D10","plus leg",[],"1","P- and the plus leg, not connected","only a 1, or above 50",ha.pg]],[...cr,...Ud],{view:Od,lab:Bd.slice(1),extra:t0,...Fd})},set:"Batteries <b>out</b>, no USB cable, no ESP32, no drivers. Dial on <b>200 Ω</b>. The red tip goes to the <b>other end</b> of the cable, away from this board.",end:'<div class="box ok"><b>Plus and minus are right</b>The batteries cannot reach the capacitor the wrong way round.</div>',items:[{nm:"P- to the stripe leg",a:["P-","blue protection board"],b:["B10","stripe leg of the capacitor"],q:Ti("The black cable from P- has no contact, or it is not in row <b>B</b>. It must go in <b>B3</b>.")},{nm:"Switch to the plus leg",a:["Switch","the tab with the cable to D3"],b:["D10","plus leg of the capacitor"],q:Ti("The red cable from the switch has no contact, or it is not in row <b>D</b>. It must go in <b>D3</b>.")},{nm:"P- away from the plus leg",a:["P-","blue protection board"],b:["D10","plus leg of the capacitor"],q:Ho("<b>No batteries.</b> Black and red are swapped or joined. Black belongs in <b>B3</b>, red in <b>D3</b>. With batteries the capacitor could burst.")}]});var to=(t)=>(t-3.5)*2.54,f0=(t,e)=>[t?7.62:-7.62,13.6,to(e)],lM=[["VM",1,7,"VCC",1,6],["VCC",1,6,"GND",1,5],["VM",1,7,"GND",1,5],["GND",0,0,"GND",1,0],["GND",0,0,"GND",1,5]];var cM=["Driver 1","Driver 2"],p0=(t,e,n)=>t=="VM"?"corner pin, beside VCC":t=="VCC"?"between VM and GND":n==5?"beside VCC":e?"corner, beside BO1":"corner, beside PWMB",m0=cM.flatMap((t)=>lM.map((e)=>[t,...e]));pn.push({k:"drv",n:"Each red driver alone",g:"Test the old drivers",step:1,sc:{hide:1,on:["drvSolo","dmm"],view:[96,62,2,-20],lab:[["PWMA side",-15,16,0],["VM",14,15,to(7)],["VCC",15,15,to(6)],["GND",15,15,to(5)],["GND",14,15,to(0)],["GND",-14,15,to(0)]],...Hi(m0.map(([t,e,n,i,s,r,o])=>[f0(n,i),f0(r,o),e==s?"00.4":"1",e==s,[],`${t}: ${e} and ${s}`]),{plain:1,spot:[-58,-9,8],scale:0.54,size:0.6,halo:0.5,cap:[2,0,22],good:[2,0,28],rest:[[-32,-6,14],[-32,-6,24]]})},set:"The drivers were in the old board when the ESP32 broke. Take them <b>out</b> and lay one on the table. Dial on <b>200 Ω</b>. Touch the silver points on top. The names are printed underneath.",end:'<div class="box ok"><b>Both drivers are good</b>Write 1 and 2 on them, and go on.</div>',items:m0.map(([t,e,n,i,s,r,o])=>({nm:`${t}: ${e} and ${s}`+(e==s?o?", beside VCC":", 2 corners":""),a:[e,`${t}, ${p0(e,n,i)}`],b:[s,`${t}, ${p0(s,r,o)}`],q:e==s?Ti(`These GND pins must be one metal. If ${t} never shows a number here, do not use it. Tell me.`):[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",`Swap the red and the black tip and read again. Still below 50? <b>${t} is broken</b>. Do not use it: it can break the new ESP32. Buy the same red TB6612FNG with 8 pins on each side.`]]}))});var g0=(t,e)=>[Ht(Ei+t),13.6,Ut(e)],hM=[["V5",0],["3V3",18]].reverse().map(([t,e])=>[g0(e,jn),g0(18,li),"1",!1,[],t+" and GND"]);pn.push({k:"alone",n:"The ESP32 alone, before it goes in",g:"Test the ESP32",step:12,sc:{hide:1,on:["esp","dmm"],view:[150,90,4,-30],lab:[["3V3",Ht(15.4),17,Ut(19.2)],["V5",Ht(-3.4),17,Ut(19.2)],["GND",Ht(15.4),17,Ut(4.8)]],...Hi(hM,{plain:1,spot:[-84,-9,8],scale:0.54,size:0.9,cap:[6,20,-34],good:[6,20,-26],rest:[[-56,-6,14],[-56,-6,24]]})},set:"The ESP32 lies <b>alone</b> on the table, no cable. Dial on <b>200 Ω</b>. Touch the small silver points on top, beside the names.",items:[["3V3","last pin, antenna end"],["V5","first pin, USB end"]].map(([t,e])=>({a:[t,e],b:["GND","other row, antenna end"],q:[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad","Swap the red and the black tip and read again. Still below 50? This ESP32 has a <b>short inside</b>, like the old one. Do not put it in the board and do not connect USB. Tell me the number."]]}))});var Qd=(t,e,n,i)=>({hide:1,...xa(t,e,{to:Gi,extra:n,...i})}),tf=[...cr,...Ud,"ucells","upress"],ef={lead:kd,view:Od,lab:Bd,...Fd},lr="B8",P0=[["Close to 0","g","ok"],["1 volt or more","r","bad","Pull the cable out, or press the switch to O, <b>now</b>. Power is where it must not be. Do not put anything in. Send me a photo of the underside and tell me the number."]],Zd=[["3.2 to 3.4","g","ok"],["Something else","r","bad","Take the power off: pull the USB cable out, or press the switch to O. Take out the part that you put in last. If the ESP32 was warm, leave it out and tell me the number."]],kn=(t,e,n,i,s,r)=>[t,e,lr,"GND row",[],n,i,s,r],I0=()=>{rt.usb.position.set(Ht(Ei)-4.6,14.2,Ut(12)),rt.usb.visible=!0},uM=[kn("H19","3.3V line","3.30","3.3V line","3.2 to 3.4 V"),kn("D8","BAT row","0.02","BAT row","close to 0")];pn.push({k:"usb",n:"First power, with USB",g:jl,step:12,sc:Qd(uM,[...Ji,"esp","usb"],I0),set:"Only the ESP32 is in, <b>USB on the left</b> when you look from the top. No drivers, no batteries. Lay the board upside down on something that is not metal, then connect the USB cable. Dial on <b>20 DCV</b>. The black tip stays on the GND row.",items:[{a:["H19","3.3V line"],b:[lr,"GND row"],q:Zd},{a:["D8","BAT row"],b:[lr,"GND row"],q:P0}]});var D0=[["6.4 to 8.4","g","ok"],["A minus in front, like -7.6","r","bad","Press the switch to O <b>now</b> and take the batteries out. Are the 2 tips swapped? Black belongs on the GND row. If the tips are right, the red and black cables are swapped, and the capacitor got power the wrong way round: take a new capacitor, and put red in <b>D3</b>, black in <b>B3</b>."],["0","r","bad","Press the switch to O. Test the battery itself first: B+ and B- must show 6.4 to 8.4. Is that good? Then the red cable from the switch to <b>D3</b> has no contact, or the protection board is asleep: plug the charger in for 5 seconds."],["Something else","","bad","Press the switch to O and charge the batteries first. Then test again."]],dM=[["4.8 to 5.2","g","ok"],["Above 5.5","r","bad","Press the switch to O <b>now</b>. IN and OUT of the 5V module are swapped, or the red wires are mixed up. This plug must <b>not</b> go on the ESP32. Send me a photo."],["0","","bad","Press the switch to O. Check the cables of the 5V module: IN+ from <b>D5</b>, IN- from <b>B5</b>, and the plug wire on OUT+."]],eo=[kn("D8","BAT row","7.60","BAT row","6.4 to 8.4 V"),kn("K24","Driver 1, VM","7.60","Driver 1, VM","6.4 to 8.4 V"),kn("L24","Driver 1, VCC","0.00","Driver 1, VCC","close to 0"),kn("B24","Driver 2, VM","7.60","Driver 2, VM","6.4 to 8.4 V"),kn("C24","Driver 2, VCC","0.00","Driver 2, VCC","close to 0"),kn("Q15","ESP32 3V3","0.00","Socket hole for 3V3","close to 0"),kn("C1","the 2 resistors","1.00","Battery check","0.80 to 1.15 V"),kn("Plug","inside the 5V plug","5.02","The 5V plug","4.8 to 5.2 V",ha.plug)];pn.push({k:"batt",n:"Battery power, all sockets empty",g:jl,step:20,sc:Qd(eo,[...tf,"w_Uplug"],Tc,ef),set:"ESP32 and both drivers <b>out</b>, the 5V plug hangs free and touches nothing. No USB cable. Board upside down on something that is not metal, wheels in the air. Dial on <b>20 DCV</b>. Batteries in, press <b>I</b>. Each tip touches <b>only one</b> solder point.",end:'<div class="box ok"><b>The board is safe</b>Press the switch to O and take the batteries out. Then go to the last step.</div>',items:eo.map((t)=>({a:[t[0],t[1]],b:[lr,"GND row"],q:t[0]=="C1"?[["0.80 to 1.15","g","ok"],["1.45 to 2.00","","ok"],["Above 2.5","r","bad","Press the switch to O. The 33k and the 5k are swapped, or the 5k has no contact at C1 or B1. Pin 34 must never get more than 3.3 V."],["0","","bad","The 33k has no contact at D1 or C1. Heat both again."]]:/^7/.test(t[5])?D0:/^5/.test(t[5])?dM:P0}))});var fM=[kn("H19","3.3V line","3.30","ESP32 in: 3.3V line","3.2 to 3.4 V"),kn("H19","3.3V line","3.30","Drivers in too: 3.3V line","3.2 to 3.4 V"),kn("D8","BAT row","7.60","Drivers in too: BAT row","6.4 to 8.4 V")];pn.push({k:"final",n:"ESP32 first, then the drivers",g:jl,step:21,sc:Qd(fM,[...tf,"esp","drv","w_Uv5"],(t)=>{Tc(t),rt.drv.visible=hr(t,3,kd)>0},ef),set:"Batteries <b>out</b>. Push in only the ESP32, USB on the left from the top. Push the <b>5V plug</b> on its first pin, V5. Then batteries in, press <b>I</b>, dial on <b>20 DCV</b>. Something hot? Press O at once.",items:[{nm:"ESP32 in",a:["H19","3.3V line"],b:[lr,"GND row"],q:Zd},{nm:"Drivers in too: 3.3V line",more:"Press <b>O</b>, batteries out. Push in both drivers, <b>PWMA side to the ESP32</b>, GND ends at the back. Batteries in, press <b>I</b>.",a:["H19","3.3V line"],b:[lr,"GND row"],q:Zd},{nm:"Drivers in too: BAT row",a:["D8","BAT row"],b:[lr,"GND row"],q:D0}]});var nf=(t,e,n)=>xa(e.map(([i,s])=>pd.find((r)=>r.k==i).p[s]),R0[t][1],{ok:n});Ve[6]=nf("legs",[["eback",4],["efront",7],["d1l",0],["d2r",6]],!1);Ve[11]=nf("lines",[["gnd",0],["gnd",3],["bat",2],["v33",7]],!0);Ve[16]=nf("wires",[["front",0],["front",1],["rear",0],["sense",0]],!0);Ve[12]={on:[...Ji,"esp","usb"],view:[140,100,2,-14],lab:[["3V3 in hole Q15",Ht(15),20,Ut(19.4)]],play:{d:3,f:(t)=>{rt.esp.position.y=24*(1-Gt(t,0.2,1.4)),I0(),rt.usb.position.x-=45*(1-Gt(t,1.5,2.6)),rt.usb.visible=t>1.3}}};Ve[20]=xa([eo[0],eo[1],eo[2],eo[7]],[...tf,"w_Uplug"],{to:Gi,extra:Tc,...ef});var L0;{let{S:t,LISTS:e}=a0({b10:cr,grow:ar}),n=["all","holder","fuse","bms","switch","charge","testOhm","testVolt","cables","plug","motor","motors","lamp","lamps",20,"full","load"],i=Object.fromEntries(n.map((o,a)=>[o,17+a])),s={17:i.cables,20:i[20],21:i.full};L0=t.one;let r=Ve[20];Ve.splice(17,5,...n.map((o)=>o==20?r:t[o]));for(let o of pn)o.step=s[o.step]??o.step;for(let{at:o,...a}of e)pn.push({...a,step:i[o]})}var pM=Ve.length,N0={under:Ve.length};Ve.push({hide:1,on:[...cr,"iron"],flip:1,view:or,...ar(Cn.sense,3.4,[Ht(12),-8,Ut(12)])});N0.one=Ve.length;Ve.push(L0);pn.sort((t,e)=>t.step-e.step);for(let t of pn)t.s=Ve.length,Ve.push(t.sc),delete t.sc;if(Ve.some((t)=>!t))throw Error("empty step");var _a={};for(let[t,e]of Object.entries(Cn))for(let n of e)_a["w_"+n.id]={gnd:"gnd",bat:"bat",v33:"v33"}[t]||"sig";for(let t of o0)_a[t]="cab";var pa=new Set,Hd=new Set,ga=eg({G:ju,P:rt,loose:Cc,tags:_0,STEPS:Ve,onPlay:(t,e)=>dispatchEvent(new CustomEvent("guide",{detail:[t,e]}))}),mM=ga.onPose;ga.onPose=(t,e)=>mM((n)=>{for(let i of Hd)rt[i].visible=n.includes(i);Hd.clear(),t(n)},()=>{if(e(),!document.body.classList.contains("ckon")){for(let n in _a)if(pa.has(_a[n])&&rt[n].visible)rt[n].visible=!1,Hd.add(n)}});var gM=(t,e=()=>!0)=>(Cn[t]||ps[t]).filter(e).map((n)=>("to"in n)?{...n}:{id:n.id,col:n.col,net:n.net,bare:n.bare,top:n.top,a:n.a,b:n.b,bend:n.bend,mm:Mg(n)});window.B1=Object.assign(xg(ga),{N:pM,SCENE:N0,fault:ug,LEAD:xn,DM:Un,CHECKS:pn,rowsOf:gM,LEGS:Xr,H:vn,SIDE:["Top: 1 on the left, A in front","Underside: 1 on the left, A at the back"],hidden:pa,job(t){pa.has(t)?pa.delete(t):pa.add(t),ga.repose()},jobs:(t)=>[...new Set(Ve[t].on.map((e)=>_a[e]).filter(Boolean))],turn(t){return Ve[t].flip=Ve[t].flip?0:1,ga.home(),Ve[t].flip}});})();
