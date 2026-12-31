(()=>{var vf="188",xs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yf=0,jc=1,Sf=2;var Uo=1,Xa=2,Xr=3,qr=0,Un=1,hi=2,er=0,Oo=1,Qc=2,eh=3,th=4,wf=5;var Yr=100,Mf=101,Tf=102,Ef=103,Af=104,Rf=200,Cf=201,Pf=202,If=203,Df=204,Lf=205,Nf=206,Uf=207,Of=208,Ff=209,Bf=210,kf=211,zf=212,Gf=213,Vf=214,Hf=0,Wf=1,Xf=2,nh=3,qf=4,Yf=5,$f=6,Zf=7,Jf=0,Kf=1,jf=2,Vi=0,ih=1,sh=2,rh=3,Fo=4,oh=5,ah=6,lh=7;var tr=301,ys=302,Bo=303,ko=304,Qf=1000,qa=1001,ep=1002,ii=1003,Ya=1004;var ch=1005;var ui=1006,tp=1007;var $r=1008;var Ci=1009,np=1010,ip=1011,zo=1012,hh=1013,Ss=1014,Hi=1015,Wi=1016,uh=1017,dh=1018,nr=1020,sp=35902,rp=35899,op=1021,ap=1022,rs=1023,ir=1026,os=1027,lp=1028,fh=1029,sr=1030,ph=1031;var mh=1033,$a=33776,Za=33777,Ja=33778,Ka=33779,gh=35840,_h=35841,bh=35842,xh=35843,vh=36196,yh=37492,Sh=37496,wh=37488,Mh=37489,ja=37490,Th=37491,Eh=37808,Ah=37809,Rh=37810,Ch=37811,Ph=37812,Ih=37813,Dh=37814,Lh=37815,Nh=37816,Uh=37817,Oh=37818,Fh=37819,Bh=37820,kh=37821,zh=36492,Gh=36494,Vh=36495,Hh=36283,Wh=36284,Qa=36285,Xh=36286;var qh=0,cp=1,rr="",el="srgb",Yh="srgb-linear",$h="linear",$t="srgb";var hp=512,up=513,dp=514,Zh=515,fp=516,pp=517,Jh=518,Kh=519;var jh="300 es",Qh=2000;function t0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var n0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")n0.Float16Array=Float16Array;function i0(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Po(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function mp(){let e=Po("canvas");return e.style.display="block",e}var Bd={},Vr=null;function eu(...e){let t="THREE."+e.shift();if(Vr)Vr("log",t,...e);else console.log(t,...e)}function gp(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function nt(...e){e=gp(e);let t="THREE."+e.shift();if(Vr)Vr("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function tt(...e){e=gp(e);let t="THREE."+e.shift();if(Vr)Vr("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function ki(...e){let t=e.join(" ");if(t in Bd)return;Bd[t]=!0,nt(...e)}function _p(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var bp={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Xi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kd=1234567,Eo=Math.PI/180,Hr=180/Math.PI;function or(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[e&255]+Dn[e>>8&255]+Dn[e>>16&255]+Dn[e>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[n&63|128]+Dn[n>>8&255]+"-"+Dn[n>>16&255]+Dn[n>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function pt(e,t,n){return Math.max(t,Math.min(n,e))}function tu(e,t){return(e%t+t)%t}function s0(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function r0(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Ao(e,t,n){return(1-n)*e+n*t}function o0(e,t,n,i){return Ao(e,t,1-Math.exp(-n*i))}function a0(e,t=1){return t-Math.abs(tu(e,t*2)-t)}function l0(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function c0(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function h0(e,t){return e+Math.floor(Math.random()*(t-e+1))}function u0(e,t){return e+Math.random()*(t-e)}function d0(e){return e*(0.5-Math.random())}function f0(e){if(e!==void 0)kd=e;let t=kd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function p0(e){return e*Eo}function m0(e){return e*Hr}function g0(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function _0(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Go(e){return Math.pow(2,Math.floor(Math.log2(e)))}function b0(e,t,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),d=o((t-i)/2),m=r((i-t)/2),_=o((i-t)/2);switch(s){case"XYX":e.set(a*u,l*h,l*d,a*c);break;case"YZY":e.set(l*d,a*u,l*h,a*c);break;case"ZXZ":e.set(l*h,l*d,a*u,a*c);break;case"XZX":e.set(a*u,l*_,l*m,a*c);break;case"YXY":e.set(l*m,a*u,l*_,a*c);break;case"ZYZ":e.set(l*_,l*m,a*u,a*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nu(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xp(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=nu(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function vp(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=nu(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var iu={DEG2RAD:Eo,RAD2DEG:Hr,generateUUID:or,clamp:pt,euclideanModulo:tu,mapLinear:s0,inverseLerp:r0,lerp:Ao,damp:o0,pingpong:a0,smoothstep:l0,smootherstep:c0,randInt:h0,randFloat:u0,randFloatSpread:d0,seededRandom:f0,degToRad:p0,radToDeg:m0,isPowerOfTwo:g0,ceilPowerOfTwo:_0,floorPowerOfTwo:Go,setQuaternionFromProperEuler:b0,normalize:vp,denormalize:xp};class he{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],h=s[r+0],d=s[r+1],m=s[r+2],_=s[r+3];if(u!==_||a!==h||l!==d||c!==m){let x=a*h+l*d+c*m+u*_;if(x<0)h=-h,d=-d,m=-m,_=-_,x=-x;let f=1-o;if(x<0.9995){let g=Math.acos(x),M=Math.sin(g);f=Math.sin(f*g)/M,o=Math.sin(o*g)/M,a=a*f+h*o,l=l*f+d*o,c=c*f+m*o,u=u*f+_*o}else{a=a*f+h*o,l=l*f+d*o,c=c*f+m*o,u=u*f+_*o;let g=1/Math.sqrt(a*a+l*l+c*c+u*u);a*=g,l*=g,c*=g,u*=g}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],u=s[r],h=s[r+1],d=s[r+2],m=s[r+3];return e[t]=o*m+c*u+a*d-l*h,e[t+1]=a*m+c*h+l*u-o*d,e[t+2]=l*m+c*d+o*h-a*u,e[t+3]=c*m-o*u-a*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),u=o(s/2),h=a(n/2),d=a(i/2),m=a(s/2);switch(r){case"XYZ":this._x=h*c*u+l*d*m,this._y=l*d*u-h*c*m,this._z=l*c*m+h*d*u,this._w=l*c*u-h*d*m;break;case"YXZ":this._x=h*c*u+l*d*m,this._y=l*d*u-h*c*m,this._z=l*c*m-h*d*u,this._w=l*c*u+h*d*m;break;case"ZXY":this._x=h*c*u-l*d*m,this._y=l*d*u+h*c*m,this._z=l*c*m+h*d*u,this._w=l*c*u-h*d*m;break;case"ZYX":this._x=h*c*u-l*d*m,this._y=l*d*u+h*c*m,this._z=l*c*m-h*d*u,this._w=l*c*u+h*d*m;break;case"YZX":this._x=h*c*u+l*d*m,this._y=l*d*u+h*c*m,this._z=l*c*m-h*d*u,this._w=l*c*u-h*d*m;break;case"XZY":this._x=h*c*u-l*d*m,this._y=l*d*u-h*c*m,this._z=l*c*m+h*d*u,this._w=l*c*u+h*d*m;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10],h=n+o+u;if(h>0){let d=0.5/Math.sqrt(h+1);this._w=0.25/d,this._x=(c-a)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(c-a)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(a+c)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(a+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:a,_z:l,_w:c}=t;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,o=this.dot(e);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-t;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=e,l=2*(r*i-o*n),c=2*(o*t-s*i),u=2*(s*n-r*t);return this.x=t+a*l+r*u-o*c,this.y=n+a*c+o*l-s*u,this.z=i+a*u+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:a}=t;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Tc=new P,zd=new Wn;class ct{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],u=n[7],h=n[2],d=n[5],m=n[8],_=i[0],x=i[3],f=i[6],g=i[1],M=i[4],w=i[7],v=i[2],E=i[5],T=i[8];return s[0]=r*_+o*g+a*v,s[3]=r*x+o*M+a*E,s[6]=r*f+o*w+a*T,s[1]=l*_+c*g+u*v,s[4]=l*x+c*M+u*E,s[7]=l*f+c*w+u*T,s[2]=h*_+d*g+m*v,s[5]=h*x+d*M+m*E,s[8]=h*f+d*w+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],u=c*r-o*l,h=o*a-c*s,d=l*s-r*a,m=t*u+n*h+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(i*l-c*n)*_,e[2]=(o*n-i*r)*_,e[3]=h*_,e[4]=(c*t-i*a)*_,e[5]=(i*s-o*t)*_,e[6]=d*_,e[7]=(n*a-l*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ec.makeScale(e,t)),this}rotate(e){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ec.makeRotation(-e)),this}translate(e,t){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ec.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Ec=new ct,Gd=new ct().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Vd=new ct().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function x0(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Gd,fromXYZ:Vd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Gd,fromXYZ:Vd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Tt=x0();function ss(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Gr(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ar;class su{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ar===void 0)Ar=Po("canvas");Ar.width=e.width,Ar.height=e.height;let i=Ar.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ss(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(ss(t[n]/255)*255);else t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var v0=0;class Vo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(Ac(i[r].image));else s.push(Ac(i[r]))}else s=Ac(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ac(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return su.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return nt("Texture: Unable to serialize Texture."),{}}var y0=0,Rc=new P;class En extends Xi{constructor(e=En.DEFAULT_IMAGE,t=En.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=En.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=or(),this.name="",this.source=new Vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=300;En.DEFAULT_ANISOTROPY=1;class en{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,o=0.1,a=e.elements,l=a[0],c=a[4],u=a[8],h=a[1],d=a[5],m=a[9],_=a[2],x=a[6],f=a[10];if(Math.abs(c-h)<0.01&&Math.abs(u-_)<0.01&&Math.abs(m-x)<0.01){if(Math.abs(c+h)<0.1&&Math.abs(u+_)<0.1&&Math.abs(m+x)<0.1&&Math.abs(l+d+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,w=(d+1)/2,v=(f+1)/2,E=(c+h)/4,T=(u+_)/4,p=(m+x)/4;if(M>w&&M>v)if(M<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(M),i=E/n,s=T/n;else if(w>v)if(w<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(w),n=E/i,s=p/i;else if(v<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(v),n=T/s,i=p/s;return this.set(n,i,s,t),this}let g=Math.sqrt((x-m)*(x-m)+(u-_)*(u-_)+(h-c)*(h-c));if(Math.abs(g)<0.001)g=1;return this.x=(x-m)/g,this.y=(u-_)/g,this.z=(h-c)/g,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ru extends Xi{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new En({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=e,a.height=t,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Vo(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends ru{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class tl extends En{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ou extends En{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Vt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,o,a,l,c,u,h,d,m,_,x){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l,c,u,h,d,m,_,x)}set(e,t,n,i,s,r,o,a,l,c,u,h,d,m,_,x){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=o,f[13]=a,f[2]=l,f[6]=c,f[10]=u,f[14]=h,f[3]=d,f[7]=m,f[11]=_,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Rr.setFromMatrixColumn(e,0).length(),s=1/Rr.setFromMatrixColumn(e,1).length(),r=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=r*c,d=r*u,m=o*c,_=o*u;t[0]=a*c,t[4]=-a*u,t[8]=l,t[1]=d+m*l,t[5]=h-_*l,t[9]=-o*a,t[2]=_-h*l,t[6]=m+d*l,t[10]=r*a}else if(e.order==="YXZ"){let h=a*c,d=a*u,m=l*c,_=l*u;t[0]=h+_*o,t[4]=m*o-d,t[8]=r*l,t[1]=r*u,t[5]=r*c,t[9]=-o,t[2]=d*o-m,t[6]=_+h*o,t[10]=r*a}else if(e.order==="ZXY"){let h=a*c,d=a*u,m=l*c,_=l*u;t[0]=h-_*o,t[4]=-r*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=r*c,t[9]=_-h*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let h=r*c,d=r*u,m=o*c,_=o*u;t[0]=a*c,t[4]=m*l-d,t[8]=h*l+_,t[1]=a*u,t[5]=_*l+h,t[9]=d*l-m,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let h=r*a,d=r*l,m=o*a,_=o*l;t[0]=a*c,t[4]=_-h*u,t[8]=m*u+d,t[1]=u,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=d*u+m,t[10]=h-_*u}else if(e.order==="XZY"){let h=r*a,d=r*l,m=o*a,_=o*l;t[0]=a*c,t[4]=-u,t[8]=l*c,t[1]=h*u+_,t[5]=r*c,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*c,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S0,e,w0)}lookAt(e,t,n){let i=this.elements;if(ti.subVectors(e,t),ti.lengthSq()===0)ti.z=1;if(ti.normalize(),ms.crossVectors(n,ti),ms.lengthSq()===0){if(Math.abs(n.z)===1)ti.x+=0.0001;else ti.z+=0.0001;ti.normalize(),ms.crossVectors(n,ti)}return ms.normalize(),ma.crossVectors(ti,ms),i[0]=ms.x,i[4]=ma.x,i[8]=ti.x,i[1]=ms.y,i[5]=ma.y,i[9]=ti.y,i[2]=ms.z,i[6]=ma.z,i[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],u=n[5],h=n[9],d=n[13],m=n[2],_=n[6],x=n[10],f=n[14],g=n[3],M=n[7],w=n[11],v=n[15],E=i[0],T=i[4],p=i[8],y=i[12],C=i[1],N=i[5],I=i[9],V=i[13],U=i[2],O=i[6],W=i[10],Q=i[14],F=i[3],te=i[7],z=i[11],q=i[15];return s[0]=r*E+o*C+a*U+l*F,s[4]=r*T+o*N+a*O+l*te,s[8]=r*p+o*I+a*W+l*z,s[12]=r*y+o*V+a*Q+l*q,s[1]=c*E+u*C+h*U+d*F,s[5]=c*T+u*N+h*O+d*te,s[9]=c*p+u*I+h*W+d*z,s[13]=c*y+u*V+h*Q+d*q,s[2]=m*E+_*C+x*U+f*F,s[6]=m*T+_*N+x*O+f*te,s[10]=m*p+_*I+x*W+f*z,s[14]=m*y+_*V+x*Q+f*q,s[3]=g*E+M*C+w*U+v*F,s[7]=g*T+M*N+w*O+v*te,s[11]=g*p+M*I+w*W+v*z,s[15]=g*y+M*V+w*Q+v*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],u=e[6],h=e[10],d=e[14],m=e[3],_=e[7],x=e[11],f=e[15],g=a*d-l*h,M=o*d-l*u,w=o*h-a*u,v=r*d-l*c,E=r*h-a*c,T=r*u-o*c;return t*(_*g-x*M+f*w)-n*(m*g-x*v+f*E)+i*(m*M-_*v+f*T)-s*(m*w-_*E+x*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],a=e[2],l=e[6],c=e[10];return t*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],u=e[9],h=e[10],d=e[11],m=e[12],_=e[13],x=e[14],f=e[15],g=t*o-n*r,M=t*a-i*r,w=t*l-s*r,v=n*a-i*o,E=n*l-s*o,T=i*l-s*a,p=c*_-u*m,y=c*x-h*m,C=c*f-d*m,N=u*x-h*_,I=u*f-d*_,V=h*f-d*x,U=g*V-M*I+w*N+v*C-E*y+T*p;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return e[0]=(o*V-a*I+l*N)*O,e[1]=(i*I-n*V-s*N)*O,e[2]=(_*T-x*E+f*v)*O,e[3]=(h*E-u*T-d*v)*O,e[4]=(a*C-r*V-l*y)*O,e[5]=(t*V-i*C+s*y)*O,e[6]=(x*w-m*T-f*M)*O,e[7]=(c*T-h*w+d*M)*O,e[8]=(r*I-o*C+l*p)*O,e[9]=(n*C-t*I-s*p)*O,e[10]=(m*E-_*w+f*g)*O,e[11]=(u*w-c*E-d*g)*O,e[12]=(o*y-r*N-a*p)*O,e[13]=(t*N-n*y+i*p)*O,e[14]=(_*M-m*v-x*g)*O,e[15]=(c*v-u*M+h*g)*O,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:a}=e,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=t,l=s+s,c=r+r,u=o+o,h=s*l,d=s*c,m=s*u,_=r*c,x=r*u,f=o*u,g=a*l,M=a*c,w=a*u,{x:v,y:E,z:T}=n;return i[0]=(1-(_+f))*v,i[1]=(d+w)*v,i[2]=(m-M)*v,i[3]=0,i[4]=(d-w)*E,i[5]=(1-(h+f))*E,i[6]=(x+g)*E,i[7]=0,i[8]=(m+M)*T,i[9]=(x-g)*T,i[10]=(1-(h+_))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Rr.set(i[0],i[1],i[2]).length(),o=Rr.set(i[4],i[5],i[6]).length(),a=Rr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Ti.copy(this);let l=1/r,c=1/o,u=1/a;return Ti.elements[0]*=l,Ti.elements[1]*=l,Ti.elements[2]*=l,Ti.elements[4]*=c,Ti.elements[5]*=c,Ti.elements[6]*=c,Ti.elements[8]*=u,Ti.elements[9]*=u,Ti.elements[10]*=u,t.setFromRotationMatrix(Ti),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),m,_;if(a)m=s/(r-s),_=r*s/(r-s);else if(o===2000)m=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===2001)m=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(t-e),u=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),m,_;if(a)m=1/(r-s),_=r/(r-s);else if(o===2000)m=-2/(r-s),_=-(r+s)/(r-s);else if(o===2001)m=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Rr=new P,Ti=new Vt,S0=new P(0,0,0),w0=new P(1,1,1),ms=new P,ma=new P,ti=new P,Hd=new Vt,Wd=new Wn;class Gi{constructor(e=0,t=0,n=0,i=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],u=i[2],h=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(h,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-pt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,d),this._z=Math.atan2(a,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(pt(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(h,d),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(pt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(o,d);break;case"XZY":if(this._z=Math.asin(-pt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(h,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class nl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var M0=0,Xd=new P,Cr=new Wn,ji=new Vt,ga=new P,xo=new P,T0=new P,E0=new Wn,qd=new P(1,0,0),Yd=new P(0,1,0),$d=new P(0,0,1),Zd={type:"added"},A0={type:"removed"},Pr={type:"childadded",child:null},Cc={type:"childremoved",child:null},Pc=!0,Ic=!0;class Hn extends Xi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hn.DEFAULT_UP.clone();let e=new P,t=new Gi,n=new Wn,i=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Vt},normalMatrix:{value:new ct}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Pc,this.matrixWorldAutoUpdate=Ic,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(qd,e)}rotateY(e){return this.rotateOnAxis(Yd,e)}rotateZ(e){return this.rotateOnAxis($d,e)}translateOnAxis(e,t){return Xd.copy(e).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qd,e)}translateY(e){return this.translateOnAxis(Yd,e)}translateZ(e){return this.translateOnAxis($d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)ga.copy(e);else ga.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ji.lookAt(xo,ga,this.up);else ji.lookAt(ga,xo,this.up);if(this.quaternion.setFromRotationMatrix(ji),i)ji.extractRotation(i.matrixWorld),Cr.setFromRotationMatrix(ji),this.quaternion.premultiply(Cr.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return tt("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zd),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null;else tt("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(A0),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld);return e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zd),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,T0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,E0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let u=a[l];s(e.shapes,u)}else s(e.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),u=r(e.shapes),h=r(e.skeletons),d=r(e.animations),m=r(e.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(h.length>0)n.skeletons=h;if(d.length>0)n.animations=d;if(m.length>0)n.nodes=m}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic=e}}Hn.DEFAULT_UP=new P(0,1,0);class bt extends Hn{constructor(){super();this.isGroup=!0,this.type="Group"}}var R0={type:"move"};class Ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,n),f=this._getHandJoint(l,_);if(x!==null)f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius;f.visible=x!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=0.02,m=0.005;if(l.inputState.pinching&&h>d+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&h<=d-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(R0)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},qs={h:0,s:0,l:0};function Dc(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class xt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Tt.workingColorSpace){if(e=tu(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Dc(r,s,e+0.3333333333333333),this.g=Dc(r,s,e),this.b=Dc(r,s,e-0.3333333333333333)}return Tt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)nt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=yp[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else nt("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Tt.workingToColorSpace(Ln.copy(this),e),Math.round(pt(Ln.r*255,0,255))*65536+Math.round(pt(Ln.g*255,0,255))*256+Math.round(pt(Ln.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Ln.copy(this),t);let{r:n,g:i,b:s}=Ln,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let u=r-o;switch(l=c<=0.5?u/(r+o):u/(2-r-o),r){case n:a=(i-s)/u+(i<s?6:0);break;case i:a=(s-n)/u+2;break;case s:a=(n-i)/u+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e="srgb"){Tt.workingToColorSpace(Ln.copy(this),e);let{r:t,g:n,b:i}=Ln;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Ei),e.getHSL(qs),Ei.s===0)Ei.h=qs.h;if(qs.s===0)qs.h=Ei.h;let n=Ao(Ei.h,qs.h,t),i=Ao(Ei.s,qs.s,t),s=Ao(Ei.l,qs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ln=new xt;xt.NAMES=yp;class Zr extends Hn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Ai=new P,Qi=new P,Lc=new P,es=new P,Ir=new P,Dr=new P,Jd=new P,Nc=new P,Uc=new P,Oc=new P,Fc=new en,Bc=new en,kc=new en;class is{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ai.subVectors(e,t),i.cross(Ai);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ai.subVectors(i,t),Qi.subVectors(n,t),Lc.subVectors(e,t);let r=Ai.dot(Ai),o=Ai.dot(Qi),a=Ai.dot(Lc),l=Qi.dot(Qi),c=Qi.dot(Lc),u=r*l-o*o;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(l*a-o*c)*h,m=(r*c-o*a)*h;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,es)===null)return!1;return es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,i,s,r,o,a){if(this.getBarycoord(e,t,n,i,es)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,es.x),a.addScaledVector(r,es.y),a.addScaledVector(o,es.z),a}static getInterpolatedAttribute(e,t,n,i,s,r){return Fc.setScalar(0),Bc.setScalar(0),kc.setScalar(0),Fc.fromBufferAttribute(e,t),Bc.fromBufferAttribute(e,n),kc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Fc,s.x),r.addScaledVector(Bc,s.y),r.addScaledVector(kc,s.z),r}static isFrontFacing(e,t,n,i){return Ai.subVectors(n,t),Qi.subVectors(e,t),Ai.cross(Qi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Ai.cross(Qi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return is.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return is.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return is.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return is.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return is.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;Ir.subVectors(i,n),Dr.subVectors(s,n),Nc.subVectors(e,n);let a=Ir.dot(Nc),l=Dr.dot(Nc);if(a<=0&&l<=0)return t.copy(n);Uc.subVectors(e,i);let c=Ir.dot(Uc),u=Dr.dot(Uc);if(c>=0&&u<=c)return t.copy(i);let h=a*u-c*l;if(h<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),t.copy(n).addScaledVector(Ir,r);Oc.subVectors(e,s);let d=Ir.dot(Oc),m=Dr.dot(Oc);if(m>=0&&d<=m)return t.copy(s);let _=d*l-a*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Dr,o);let x=c*m-d*u;if(x<=0&&u-c>=0&&d-m>=0)return Jd.subVectors(s,i),o=(u-c)/(u-c+(d-m)),t.copy(i).addScaledVector(Jd,o);let f=1/(x+_+h);return r=_*f,o=h*f,t.copy(n).addScaledVector(Ir,r).addScaledVector(Dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class as{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ri.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,Ri);else Ri.fromBufferAttribute(s,r);Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();_a.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();_a.copy(n.boundingBox)}_a.applyMatrix4(e.matrixWorld),this.union(_a)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(vo),ba.subVectors(this.max,vo),Lr.subVectors(e.a,vo),Nr.subVectors(e.b,vo),Ur.subVectors(e.c,vo),!zc(C0,Lr,Nr,Ur,ba))return!1;gs.subVectors(Nr,Lr),_s.subVectors(Ur,Nr),Ys.subVectors(Lr,Ur);let t=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-Ys.z,Ys.y,gs.z,0,-gs.x,_s.z,0,-_s.x,Ys.z,0,-Ys.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-Ys.y,Ys.x,0];if(!zc(t,Lr,Nr,Ur,ba))return!1;return xa.crossVectors(gs,_s),t=[xa.x,xa.y,xa.z],zc(t,Lr,Nr,Ur,ba)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Ri).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var ts=[new P,new P,new P,new P,new P,new P,new P,new P],Ri=new P,_a=new as,Lr=new P,Nr=new P,Ur=new P,gs=new P,_s=new P,Ys=new P,vo=new P,ba=new P,xa=new P,$s=new P,C0=[1,0,0,0,1,0,0,0,1];function zc(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){$s.fromArray(e,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=n.dot($s),u=i.dot($s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var mn=new P,va=new he,P0=0;class zi extends Xi{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?nu(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vp(e,this.array)}}class il extends zi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class sl extends zi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Qt extends zi{constructor(e,t,n){super(new Float32Array(e),t,n)}}var I0=new as,yo=new P,Gc=new P;class ar{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else I0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);let t=yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(yo,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(Gc)),this.expandByPoint(yo.copy(e.center).sub(Gc));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var D0=0,li=new Vt,Vc=new Hn,Or=new P,ni=new as,So=new as,Fi=new P,ya=new P,Sa=new P;class Zn extends Xi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((t0(e))?sl:il)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ct().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,n){return li.makeTranslation(e,t,n),this.applyMatrix4(li),this}scale(e,t,n){return li.makeScale(e,t,n),this.applyMatrix4(li),this}lookAt(e){return Vc.lookAt(e),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new as;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(ni.setFromBufferAttribute(s),this.morphTargetsRelative)ya.addVectors(this.boundingBox.min,ni.min),Sa.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(ya),this.boundingBox.expandByPoint(Sa);else this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ar;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(So.setFromBufferAttribute(o),this.morphTargetsRelative)ya.addVectors(ni.min,So.min),Sa.addVectors(ni.max,So.max),ni.expandByPoint(ya),ni.expandByPoint(Sa);else ni.expandByPoint(So.min),ni.expandByPoint(So.max)}ni.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Fi.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Fi));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(Fi.fromBufferAttribute(o,l),a)Or.fromBufferAttribute(e,l),Fi.add(Or);i=Math.max(i,n.distanceToSquared(Fi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new zi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let y=0;y<n.count;y++)o[y]=new P,a[y]=new P;let c=new P,u=new P,h=new P,d=new he,m=new he,_=new he,x=new P,f=new P;function g(y,C,N){l[y]=l[C]=l[N]=1,c.fromBufferAttribute(n,y),u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,N),d.fromBufferAttribute(s,y),m.fromBufferAttribute(s,C),_.fromBufferAttribute(s,N),u.sub(c),h.sub(c),m.sub(d),_.sub(d);let I=1/(m.x*_.y-_.x*m.y);if(!isFinite(I))return;x.copy(u).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(I),f.copy(h).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(I),o[y].add(x),o[C].add(x),o[N].add(x),a[y].add(f),a[C].add(f),a[N].add(f)}let M=this.groups;if(M.length===0)M=[{start:0,count:e.count}];for(let y=0,C=M.length;y<C;++y){let N=M[y],{start:I,count:V}=N;for(let U=I,O=Math.min(e.count,I+V);U<O;U+=3)g(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let w=new P,v=new P,E=new P,T=new P;function p(y){E.fromBufferAttribute(i,y),T.copy(E);let C=o[y];if(w.copy(C),w.sub(E.multiplyScalar(E.dot(C))).normalize(),w.lengthSq()===0){if(Math.abs(T.x)<0.9)w.set(1,0,0);else w.set(0,1,0);w.crossVectors(T,w).normalize()}v.crossVectors(T,C);let I=v.dot(a[y])<0?-1:1;r.setXYZW(y,w.x,w.y,w.z,I)}for(let y=0,C=n.count;y<C;++y)if(l[y])p(y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new P,s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),_=e.getX(h+1),x=e.getX(h+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),o.fromBufferAttribute(n,m),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),o.add(c),a.add(c),l.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fi.fromBufferAttribute(e,t),Fi.normalize(),e.setXYZ(t,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:c,normalized:u}=o,h=new l.constructor(a.length*c),d=0,m=0;for(let _=0,x=a.length;_<x;_++){if(o.isInterleavedBufferAttribute)d=a[_]*o.data.stride+o.offset;else d=a[_]*c;for(let f=0;f<c;f++)h[m++]=l[d++]}return new zi(h,c,u)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Zn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let h=l[c],d=e(h,n);a.push(d)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];c.push(d.toJSON(e.data))}if(c.length>0)i[a]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let h=0,d=u.length;h<d;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Hc=new P,L0=new P,N0=new ct;class ci{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Hc.subVectors(n,t).cross(L0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Hc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||N0.getNormalMatrix(e),i=this.coplanarPoint(Hc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var U0=0;class ws extends Xi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=or(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new xt().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new ci().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new he().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var ns=new P,Wc=new P,wa=new P,Ma=new P;class Wo{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Wc.copy(e).add(t).multiplyScalar(0.5),wa.copy(t).sub(e).normalize(),Ma.copy(this.origin).sub(Wc);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(wa),o=Ma.dot(this.direction),a=-Ma.dot(wa),l=Ma.lengthSq(),c=Math.abs(1-r*r),u,h,d,m;if(c>0)if(u=r*a-o,h=r*o-a,m=s*c,u>=0)if(h>=-m)if(h<=m){let _=1/c;u*=_,h*=_,d=u*(u+r*h+2*o)+h*(r*u+h+2*a)+l}else h=s,u=Math.max(0,-(r*h+o)),d=-u*u+h*(h+2*a)+l;else h=-s,u=Math.max(0,-(r*h+o)),d=-u*u+h*(h+2*a)+l;else if(h<=-m)u=Math.max(0,-(-r*s+o)),h=u>0?-s:Math.min(Math.max(-s,-a),s),d=-u*u+h*(h+2*a)+l;else if(h<=m)u=0,h=Math.min(Math.max(-s,-a),s),d=h*(h+2*a)+l;else u=Math.max(0,-(r*s+o)),h=u>0?s:Math.min(Math.max(-s,-a),s),d=-u*u+h*(h+2*a)+l;else h=r>0?-s:s,u=Math.max(0,-(r*h+o)),d=-u*u+h*(h+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(Wc).addScaledVector(wa,h);return d}intersectSphere(e,t){if(e.radius<0)return null;ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),i=ns.dot(ns)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,t);return this.at(o,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;if(l>=0)n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l;else n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l;if(c>=0)s=(e.min.y-h.y)*c,r=(e.max.y-h.y)*c;else s=(e.max.y-h.y)*c,r=(e.min.y-h.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)o=(e.min.z-h.z)*u,a=(e.max.z-h.z)*u;else o=(e.max.z-h.z)*u,a=(e.min.z-h.z)*u;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,u=e.x-r.x,h=e.y-r.y,d=e.z-r.z,m=t.x-r.x,_=t.y-r.y,x=t.z-r.z,f=n.x-r.x,g=n.y-r.y,M=n.z-r.z,w=Math.abs(a),v=Math.abs(l),E=Math.abs(c),T,p,y,C,N,I,V,U,O,W,Q,F;if(w>=v&&w>=E)if(y=a,I=u,O=m,F=f,a>=0)T=l,p=c,C=h,N=d,V=_,U=x,W=g,Q=M;else T=c,p=l,C=d,N=h,V=x,U=_,W=M,Q=g;else if(v>=E)if(y=l,I=h,O=_,F=g,l>=0)T=c,p=a,C=d,N=u,V=x,U=m,W=M,Q=f;else T=a,p=c,C=u,N=d,V=m,U=x,W=f,Q=M;else if(y=c,I=d,O=x,F=M,c>=0)T=a,p=l,C=u,N=h,V=m,U=_,W=f,Q=g;else T=l,p=a,C=h,N=u,V=_,U=m,W=g,Q=f;if(y===0)return null;let te=T/y,z=p/y,q=1/y,Ee=C-te*I,Se=N-z*I,K=V-te*O,le=U-z*O,Ne=W-te*F,ce=Q-z*F,ue=Ne*le-ce*K,de=Ee*ce-Se*Ne,Qe=K*Se-le*Ee;if(i){if(ue<0||de<0||Qe<0)return null}else if((ue<0||de<0||Qe<0)&&(ue>0||de>0||Qe>0))return null;let Ge=ue+de+Qe;if(Ge===0)return null;let Fe=q*(ue*I+de*O+Qe*F);if(Ge>0?Fe<0:Fe>0)return null;return this.at(Fe/Ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xo extends ws{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Kd=new Vt,Zs=new Wo,Ta=new ar,jd=new P,Ea=new P,Aa=new P,Ra=new P,Qd=new P,ef=new P,tf=new P,Ca=new he,Pa=new he,Ia=new he,Xc=new en,Da=new en,nf=new P,La=new P;class ln extends Hn{constructor(e=new Zn,t=new Xo){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Da.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=a[l];if(u===0)continue;if(Xc.fromBufferAttribute(r[l],t),o)Da.addScaledVector(Xc,u);else Da.addScaledVector(Xc.sub(n),u)}n.add(Da)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Zs.copy(e.ray).recast(e.near),Ta.containsPoint(Zs.origin)===!1){if(Zs.intersectSphere(Ta,jd)===null)return;if(Zs.origin.distanceToSquared(jd)>(e.far-e.near)**2)return}if(Kd.copy(s).invert(),Zs.copy(e.ray).applyMatrix4(Kd),n.boundingBox!==null){if(Zs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Zs)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:h,drawRange:d}=s;if(o!==null)if(Array.isArray(r))for(let m=0,_=h.length;m<_;m++){let x=h[m],f=r[x.materialIndex],g=Math.max(x.start,d.start),M=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let w=g,v=M;w<v;w+=3){let E=o.getX(w),T=o.getX(w+1),p=o.getX(w+2);if(i=Na(this,f,e,n,l,c,u,E,T,p),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let x=m,f=_;x<f;x+=3){let g=o.getX(x),M=o.getX(x+1),w=o.getX(x+2);if(i=Na(this,r,e,n,l,c,u,g,M,w),i)i.faceIndex=Math.floor(x/3),t.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,_=h.length;m<_;m++){let x=h[m],f=r[x.materialIndex],g=Math.max(x.start,d.start),M=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let w=g,v=M;w<v;w+=3){let E=w,T=w+1,p=w+2;if(i=Na(this,f,e,n,l,c,u,E,T,p),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let x=m,f=_;x<f;x+=3){let g=x,M=x+1,w=x+2;if(i=Na(this,r,e,n,l,c,u,g,M,w),i)i.faceIndex=Math.floor(x/3),t.push(i)}}}}function O0(e,t,n,i,s,r,o,a){let l;if(t.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,t.side===0,a);if(l===null)return null;La.copy(a),La.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(La);if(c<n.near||c>n.far)return null;return{distance:c,point:La.clone(),object:e}}function Na(e,t,n,i,s,r,o,a,l,c){e.getVertexAttribute("position",a,Ea),e.getVertexAttribute("position",l,Aa),e.getVertexAttribute("position",c,Ra);let u=O0(e,t,n,i,Ea,Aa,Ra,nf);if(u){let h=new P;if(is.getBarycoord(nf,Ea,Aa,Ra,h),s)e.getVertexAttribute("uv",a,Ca),e.getVertexAttribute("uv",l,Pa),e.getVertexAttribute("uv",c,Ia),u.uv=new he().addScaledVector(Ca,h.x).addScaledVector(Pa,h.y).addScaledVector(Ia,h.z);if(r)e.getVertexAttribute("uv1",a,Ca),e.getVertexAttribute("uv1",l,Pa),e.getVertexAttribute("uv1",c,Ia),u.uv1=new he().addScaledVector(Ca,h.x).addScaledVector(Pa,h.y).addScaledVector(Ia,h.z);if(o){if(e.getVertexAttribute("normal",a,Qd),e.getVertexAttribute("normal",l,ef),e.getVertexAttribute("normal",c,tf),u.normal=new P().addScaledVector(Qd,h.x).addScaledVector(ef,h.y).addScaledVector(tf,h.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let d={a,b:l,c,normal:new P,materialIndex:0};is.getNormal(Ea,Aa,Ra,d.normal),u.face=d,u.barycoord=h}return u}class rl extends En{constructor(e=null,t=1,n=1,i,s,r,o,a,l=1003,c=1003,u,h){super(null,r,o,a,l,c,i,s,u,h);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ha extends zi{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Fr=new Vt,sf=new Vt,Ua=[],rf=new as,F0=new Vt,wo=new ln,Mo=new ar;class ol extends ln{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Ha(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,F0)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new as;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),rf.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new ar;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Mo.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Mo.copy(this.boundingSphere),Mo.applyMatrix4(n),e.ray.intersectsSphere(Mo)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Fr),sf.multiplyMatrices(n,Fr),wo.matrixWorld=sf,wo.raycast(e,Ua);for(let r=0,o=Ua.length;r<o;r++){let a=Ua[r];a.instanceId=s,a.object=this,t.push(a)}Ua.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new rl(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Js=new ar,B0=new he(0.5,0.5),Oa=new P;class js{constructor(e=new ci,t=new ci,n=new ci,i=new ci,s=new ci,r=new ci){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],m=s[8],_=s[9],x=s[10],f=s[11],g=s[12],M=s[13],w=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,f-m,v-g).normalize(),i[1].setComponents(l+r,d+c,f+m,v+g).normalize(),i[2].setComponents(l+o,d+u,f+_,v+M).normalize(),i[3].setComponents(l-o,d-u,f-_,v-M).normalize(),n)i[4].setComponents(a,h,x,w).normalize(),i[5].setComponents(l-a,d-h,f-x,v-w).normalize();else if(i[4].setComponents(l-a,d-h,f-x,v-w).normalize(),t===2000)i[5].setComponents(l+a,d+h,f+x,v+w).normalize();else if(t===2001)i[5].setComponents(a,h,x,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){Js.center.set(0,0,0);let t=B0.distanceTo(e.center);return Js.radius=0.7071067811865476+t,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Oa.x=i.normal.x>0?e.max.x:e.min.x,Oa.y=i.normal.y>0?e.max.y:e.min.y,Oa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var of=new Vt;class al{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(of.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new js;n[i].setFromProjectionMatrix(of,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new js;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new al().copy(this)}}class ll extends En{constructor(e=[],t=301,n,i,s,r,o,a,l,c){super(e,t,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cl extends En{constructor(e,t,n,i,s,r,o,a,l){super(e,t,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ms extends En{constructor(e,t,n=1014,i,s,r,o=1003,a=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class hl extends Ms{constructor(e,t=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,o,a,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ul extends En{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class fi extends Zn{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],u=[],h=0,d=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(u,2));function m(_,x,f,g,M,w,v,E,T,p,y){let C=w/T,N=v/p,I=w/2,V=v/2,U=E/2,O=T+1,W=p+1,Q=0,F=0,te=new P;for(let z=0;z<W;z++){let q=z*N-V;for(let Ee=0;Ee<O;Ee++){let Se=Ee*C-I;te[_]=Se*g,te[x]=q*M,te[f]=U,l.push(te.x,te.y,te.z),te[_]=0,te[x]=0,te[f]=E>0?1:-1,c.push(te.x,te.y,te.z),u.push(Ee/T),u.push(1-z/p),Q+=1}}for(let z=0;z<p;z++)for(let q=0;q<T;q++){let Ee=h+q+O*z,Se=h+q+O*(z+1),K=h+(q+1)+O*(z+1),le=h+(q+1)+O*z;a.push(Ee,Se,le),a.push(Se,K,le),F+=6}o.addGroup(d,F,y),d+=F,h+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Jr extends Zn{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],h=[],d=[],m=0,_=[],x=n/2,f=0;if(g(),r===!1){if(e>0)M(!0);if(t>0)M(!1)}this.setIndex(c),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function g(){let w=new P,v=new P,E=0,T=(t-e)/n;for(let p=0;p<=s;p++){let y=[],C=p/s,N=C*(t-e)+e;for(let I=0;I<=i;I++){let V=I/i,U=V*a+o,O=Math.sin(U),W=Math.cos(U);v.x=N*O,v.y=-C*n+x,v.z=N*W,u.push(v.x,v.y,v.z),w.set(O,T,W).normalize(),h.push(w.x,w.y,w.z),d.push(V,1-C),y.push(m++)}_.push(y)}for(let p=0;p<i;p++)for(let y=0;y<s;y++){let C=_[y][p],N=_[y+1][p],I=_[y+1][p+1],V=_[y][p+1];if(e>0||y!==0)c.push(C,N,V),E+=3;if(t>0||y!==s-1)c.push(N,I,V),E+=3}l.addGroup(f,E,0),f+=E}function M(w){let v=m,E=new he,T=new P,p=0,y=w===!0?e:t,C=w===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,x*C,0),h.push(0,C,0),d.push(0.5,0.5),m++;let N=m;for(let I=0;I<=i;I++){let U=I/i*a+o,O=Math.cos(U),W=Math.sin(U);T.x=y*W,T.y=x*C,T.z=y*O,u.push(T.x,T.y,T.z),h.push(0,C,0),E.x=O*0.5+0.5,E.y=W*0.5*C+0.5,d.push(E.x,E.y),m++}for(let I=0;I<i;I++){let V=v+I,U=N+I;if(w===!0)c.push(U,U+1,V);else c.push(U+1,U,V);p+=3}l.addGroup(f,p,w===!0?1:2),f+=p}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],h=n[i+1]-c,d=(r-c)/h;return(i+d)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new he:new P);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],s=[],r=[],o=new P,a=new Vt;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new P)}s[0]=new P,r[0]=new P;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),h=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(u<=l)l=u,n.set(0,1,0);if(h<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(pt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(o,m))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(pt(s[0].dot(s[e]),-1,1));if(d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0)d=-d;for(let m=1;m<=e;m++)s[m].applyMatrix4(a.makeRotationAxis(i[m],d*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class qo extends pi{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new he){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=a-this.aX,d=l-this.aY;a=h*c-d*u+this.aX,l=h*u+d*c+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class au extends qo{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function lu(){let e=0,t=0,n=0,i=0;function s(r,o,a,l){e=r,t=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,m*=u,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var af=new P,lf=new P,qc=new lu,Yc=new lu,$c=new lu;class On extends pi{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else lf.subVectors(i[0],i[1]).add(i[0]),l=lf;let u=i[o%s],h=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else af.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=af;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?0.5:0.25,m=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(c),d);if(_<0.0001)_=1;if(m<0.0001)m=_;if(x<0.0001)x=_;qc.initNonuniformCatmullRom(l.x,u.x,h.x,c.x,m,_,x),Yc.initNonuniformCatmullRom(l.y,u.y,h.y,c.y,m,_,x),$c.initNonuniformCatmullRom(l.z,u.z,h.z,c.z,m,_,x)}else if(this.curveType==="catmullrom")qc.initCatmullRom(l.x,u.x,h.x,c.x,this.tension),Yc.initCatmullRom(l.y,u.y,h.y,c.y,this.tension),$c.initCatmullRom(l.z,u.z,h.z,c.z,this.tension);return n.set(qc.calc(a),Yc.calc(a),$c.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function cf(e,t,n,i,s){let r=(i-t)*0.5,o=(s-n)*0.5,a=e*e,l=e*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*e+n}function k0(e,t){let n=1-e;return n*n*t}function z0(e,t){return 2*(1-e)*e*t}function G0(e,t){return e*e*t}function Ro(e,t,n,i){return k0(e,t)+z0(e,n)+G0(e,i)}function V0(e,t){let n=1-e;return n*n*n*t}function H0(e,t){let n=1-e;return 3*n*n*e*t}function W0(e,t){return 3*(1-e)*e*e*t}function X0(e,t){return e*e*e*t}function Co(e,t,n,i,s){return V0(e,t)+H0(e,n)+W0(e,i)+X0(e,s)}class dl extends pi{constructor(e=new he,t=new he,n=new he,i=new he){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Co(e,i.x,s.x,r.x,o.x),Co(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cu extends pi{constructor(e=new P,t=new P,n=new P,i=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Co(e,i.x,s.x,r.x,o.x),Co(e,i.y,s.y,r.y,o.y),Co(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fl extends pi{constructor(e=new he,t=new he){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hu extends pi{constructor(e=new P,t=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pl extends pi{constructor(e=new he,t=new he,n=new he){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ro(e,i.x,s.x,r.x),Ro(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ml extends pi{constructor(e=new P,t=new P,n=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ro(e,i.x,s.x,r.x),Ro(e,i.y,s.y,r.y),Ro(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gl extends pi{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(cf(o,a.x,l.x,c.x,u.x),cf(o,a.y,l.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new he().fromArray(i))}return this}}var Wa=Object.freeze({__proto__:null,ArcCurve:au,CatmullRomCurve3:On,CubicBezierCurve:dl,CubicBezierCurve3:cu,EllipseCurve:qo,LineCurve:fl,LineCurve3:hu,QuadraticBezierCurve:pl,QuadraticBezierCurve3:ml,SplineCurve:gl});class uu extends pi{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Wa[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Io extends uu{constructor(e){super();if(this.type="Path",this.currentPoint=new he,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fl(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new pl(this.currentPoint.clone(),new he(e,t),new he(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let o=new dl(this.currentPoint.clone(),new he(e,t),new he(n,i),new he(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new gl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,t+a,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,o,a),this}absellipse(e,t,n,i,s,r,o,a){let l=new qo(e,t,n,i,s,r,o,a);if(this.curves.length>0){let u=l.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ts extends Io{constructor(e){super(e);this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Io().fromJSON(i))}return this}}function q0(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Sp(e,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i)r=K0(e,t,r,n);if(e.length>80*n){a=e[0],l=e[1];let u=a,h=l;for(let d=n;d<s;d+=n){let m=e[d],_=e[d+1];if(m<a)a=m;if(_<l)l=_;if(m>u)u=m;if(_>h)h=_}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Do(r,o,n,a,l,c,0),o}function Sp(e,t,n,i,s){let r;if(s===l_(e,t,n,i)>0)for(let o=t;o<n;o+=i)r=hf(o/i|0,e[o],e[o+1],r);else for(let o=n-i;o>=t;o-=i)r=hf(o/i|0,e[o],e[o+1],r);if(r&&Wr(r,r.next))No(r),r=r.next;return r}function Qs(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Wr(n,n.next)||nn(n.prev,n,n.next)===0)){if(No(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Do(e,t,n,i,s,r,o){if(!e)return;if(!o&&r)n_(e,i,s,r);let a=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?$0(e,i,s,r):Y0(e)){t.push(l.i,e.i,c.i),No(e),e=c.next,a=c.next;continue}if(e=c,e===a){if(!o)Do(Qs(e),t,n,i,s,r,1);else if(o===1)e=Z0(Qs(e),t),Do(e,t,n,i,s,r,2);else if(o===2)J0(e,t,n,i,s,r);break}}}function Y0(e){let t=e.prev,n=e,i=e.next;if(nn(t,n,i)>=0)return!1;let s=t.x,r=n.x,o=i.x,a=t.y,l=n.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),m=Math.max(a,l,c),_=i.next;while(_!==t){if(_.x>=u&&_.x<=d&&_.y>=h&&_.y<=m&&To(s,a,r,l,o,c,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function $0(e,t,n,i){let s=e.prev,r=e,o=e.next;if(nn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,m=Math.min(a,l,c),_=Math.min(u,h,d),x=Math.max(a,l,c),f=Math.max(u,h,d),g=Jc(m,_,t,n,i),M=Jc(x,f,t,n,i),{prevZ:w,nextZ:v}=e;while(w&&w.z>=g&&v&&v.z<=M){if(w.x>=m&&w.x<=x&&w.y>=_&&w.y<=f&&w!==s&&w!==o&&To(a,u,l,h,c,d,w.x,w.y)&&nn(w.prev,w,w.next)>=0)return!1;if(w=w.prevZ,v.x>=m&&v.x<=x&&v.y>=_&&v.y<=f&&v!==s&&v!==o&&To(a,u,l,h,c,d,v.x,v.y)&&nn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}while(w&&w.z>=g){if(w.x>=m&&w.x<=x&&w.y>=_&&w.y<=f&&w!==s&&w!==o&&To(a,u,l,h,c,d,w.x,w.y)&&nn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}while(v&&v.z<=M){if(v.x>=m&&v.x<=x&&v.y>=_&&v.y<=f&&v!==s&&v!==o&&To(a,u,l,h,c,d,v.x,v.y)&&nn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Z0(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!Wr(i,s)&&Mp(i,n,n.next,s)&&Lo(i,s)&&Lo(s,i))t.push(i.i,n.i,s.i),No(n),No(n.next),n=e=s;n=n.next}while(n!==e);return Qs(n)}function J0(e,t,n,i,s,r){let o=e;do{let a=o.next.next;while(a!==o.prev){if(o.i!==a.i&&r_(o,a)){let l=Tp(o,a);o=Qs(o,o.next),l=Qs(l,l.next),Do(o,t,n,i,s,r,0),Do(l,t,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==e)}function K0(e,t,n,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:e.length,c=Sp(e,a,l,i,!1);if(c===c.next)c.steiner=!0;s.push(s_(c))}s.sort(j0);for(let r=0;r<s.length;r++)n=Q0(s[r],n);return n}function j0(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function Q0(e,t){let n=e_(e,t);if(!n)return t;let i=Tp(n,e);return Qs(i,i.next),Qs(n,n.next)}function e_(e,t){let n=t,{x:i,y:s}=e,r=-1/0,o;if(Wr(e,n))return n;do{if(Wr(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let h=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>r){if(r=h,o=n.x<n.next.x?n:n.next,h===i)return o}}n=n.next}while(n!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&wp(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let h=Math.abs(s-n.y)/(i-n.x);if(Lo(n,e)&&(h<u||h===u&&(n.x>o.x||n.x===o.x&&t_(o,n))))o=n,u=h}n=n.next}while(n!==a);return o}function t_(e,t){return nn(e.prev,e,t.prev)<0&&nn(t.next,e,e.next)<0}function n_(e,t,n,i){let s=e;do{if(s.z===0)s.z=Jc(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,i_(s)}function i_(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let o=i,a=0;for(let c=0;c<n;c++)if(a++,o=o.nextZ,!o)break;let l=n;while(a>0||l>0&&o){if(a!==0&&(l===0||!o||i.z<=o.z))s=i,i=i.nextZ,a--;else s=o,o=o.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=o}r.nextZ=null,n*=2}while(t>1);return e}function Jc(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function s_(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function wp(e,t,n,i,s,r,o,a){return(s-o)*(t-a)>=(e-o)*(r-a)&&(e-o)*(i-a)>=(n-o)*(t-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function To(e,t,n,i,s,r,o,a){return!(e===o&&t===a)&&wp(e,t,n,i,s,r,o,a)}function r_(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!o_(e,t)&&(Lo(e,t)&&Lo(t,e)&&a_(e,t)&&(nn(e.prev,e,t.prev)||nn(e,t.prev,t))||Wr(e,t)&&nn(e.prev,e,e.next)>0&&nn(t.prev,t,t.next)>0)}function nn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Wr(e,t){return e.x===t.x&&e.y===t.y}function Mp(e,t,n,i){let s=Ba(nn(e,t,n)),r=Ba(nn(e,t,i)),o=Ba(nn(n,i,e)),a=Ba(nn(n,i,t));if(s!==r&&o!==a)return!0;if(s===0&&Fa(e,n,t))return!0;if(r===0&&Fa(e,i,t))return!0;if(o===0&&Fa(n,e,i))return!0;if(a===0&&Fa(n,t,i))return!0;return!1}function Fa(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ba(e){return e>0?1:e<0?-1:0}function o_(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Mp(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Lo(e,t){return nn(e.prev,e,e.next)<0?nn(e,t,e.next)>=0&&nn(e,e.prev,t)>=0:nn(e,t,e.prev)<0||nn(e,e.next,t)<0}function a_(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Tp(e,t){let n=Kc(e.i,e.x,e.y),i=Kc(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function hf(e,t,n,i){let s=Kc(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function No(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Kc(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l_(e,t,n,i){let s=0;for(let r=t,o=n-i;r<n;r+=i)s+=(e[o]-e[r])*(e[r+1]+e[o+1]),o=r;return s}class Ep{static triangulate(e,t,n=2){return q0(e,t,n)}}class Ks{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return Ks.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];uf(e),df(n,e);let r=e.length;t.forEach(uf);for(let a=0;a<t.length;a++)i.push(r),r+=t[a].length,df(n,t[a]);let o=Ep.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}}function uf(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function df(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class _l extends Zn{constructor(e=new Ts([new he(0.5,0.5),new he(-0.5,0.5),new he(-0.5,-0.5),new he(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,a=e.length;o<a;o++){let l=e[o];r(l)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(s,2)),this.computeVertexNormals();function r(o){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:0.2,m=t.bevelSize!==void 0?t.bevelSize:d-0.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:c_,M,w=!1,v,E,T,p;if(f){M=f.getSpacedPoints(c),w=!0,h=!1;let ee=f.isCatmullRomCurve3?f.closed:!1;v=f.computeFrenetFrames(c,ee),E=new P,T=new P,p=new P}if(!h)x=0,d=0,m=0,_=0;let y=o.extractPoints(l),{shape:C,holes:N}=y;if(!Ks.isClockWise(C))C=C.reverse();for(let ee=0,ae=N.length;ee<ae;ee++){let fe=N[ee];if(Ks.isClockWise(fe))N[ee]=fe.reverse()}function V(ee){let we=ee[0];for(let Ae=1;Ae<=ee.length;Ae++){let We=Ae%ee.length,Xe=ee[We],_t=Xe.x-we.x,yt=Xe.y-we.y,Dt=_t*_t+yt*yt,L=Math.max(Math.abs(Xe.x),Math.abs(Xe.y),Math.abs(we.x),Math.abs(we.y)),_n=0.000000000000000000010000000000000001*L*L;if(Dt<=_n){ee.splice(We,1),Ae--;continue}we=Xe}}V(C),N.forEach(V);let U=N.length,O=C;for(let ee=0;ee<U;ee++){let ae=N[ee];C=C.concat(ae)}function W(ee,ae,fe){if(!ae)tt("ExtrudeGeometry: vec does not exist");return ee.clone().addScaledVector(ae,fe)}let Q=C.length;function F(ee,ae,fe){let we,Ae,We,Xe=ee.x-ae.x,_t=ee.y-ae.y,yt=fe.x-ee.x,Dt=fe.y-ee.y,L=Xe*Xe+_t*_t,_n=Xe*Dt-_t*yt;if(Math.abs(_n)>Number.EPSILON){let dt=Math.sqrt(L),un=Math.sqrt(yt*yt+Dt*Dt),be=ae.x-_t/dt,Ft=ae.y+Xe/dt,et=fe.x-Dt/un,rt=fe.y+yt/un,bn=((et-be)*Dt-(rt-Ft)*yt)/(Xe*Dt-_t*yt);we=be+Xe*bn-ee.x,Ae=Ft+_t*bn-ee.y;let A=we*we+Ae*Ae;if(A<=2)return new he(we,Ae);else We=Math.sqrt(A/2)}else{let dt=!1;if(Xe>Number.EPSILON){if(yt>Number.EPSILON)dt=!0}else if(Xe<-Number.EPSILON){if(yt<-Number.EPSILON)dt=!0}else if(Math.sign(_t)===Math.sign(Dt))dt=!0;if(dt)we=-_t,Ae=Xe,We=Math.sqrt(L);else we=Xe,Ae=_t,We=Math.sqrt(L/2)}return new he(we/We,Ae/We)}let te=[];for(let ee=0,ae=O.length,fe=ae-1,we=ee+1;ee<ae;ee++,fe++,we++){if(fe===ae)fe=0;if(we===ae)we=0;te[ee]=F(O[ee],O[fe],O[we])}let z=[],q,Ee=te.concat();for(let ee=0,ae=U;ee<ae;ee++){let fe=N[ee];q=[];for(let we=0,Ae=fe.length,We=Ae-1,Xe=we+1;we<Ae;we++,We++,Xe++){if(We===Ae)We=0;if(Xe===Ae)Xe=0;q[we]=F(fe[we],fe[We],fe[Xe])}z.push(q),Ee=Ee.concat(q)}let Se;if(x===0)Se=Ks.triangulateShape(O,N);else{let ee=[],ae=[];for(let fe=0;fe<x;fe++){let we=fe/x,Ae=d*Math.cos(we*Math.PI/2),We=m*Math.sin(we*Math.PI/2)+_;for(let Xe=0,_t=O.length;Xe<_t;Xe++){let yt=W(O[Xe],te[Xe],We);if(de(yt.x,yt.y,-Ae),we===0)ee.push(yt)}for(let Xe=0,_t=U;Xe<_t;Xe++){let yt=N[Xe];q=z[Xe];let Dt=[];for(let L=0,_n=yt.length;L<_n;L++){let dt=W(yt[L],q[L],We);if(de(dt.x,dt.y,-Ae),we===0)Dt.push(dt)}if(we===0)ae.push(Dt)}}Se=Ks.triangulateShape(ee,ae)}let K=Se.length,le=m+_;for(let ee=0;ee<Q;ee++){let ae=h?W(C[ee],Ee[ee],le):C[ee];if(!w)de(ae.x,ae.y,0);else T.copy(v.normals[0]).multiplyScalar(ae.x),E.copy(v.binormals[0]).multiplyScalar(ae.y),p.copy(M[0]).add(T).add(E),de(p.x,p.y,p.z)}for(let ee=1;ee<=c;ee++)for(let ae=0;ae<Q;ae++){let fe=h?W(C[ae],Ee[ae],le):C[ae];if(!w)de(fe.x,fe.y,u/c*ee);else T.copy(v.normals[ee]).multiplyScalar(fe.x),E.copy(v.binormals[ee]).multiplyScalar(fe.y),p.copy(M[ee]).add(T).add(E),de(p.x,p.y,p.z)}for(let ee=x-1;ee>=0;ee--){let ae=ee/x,fe=d*Math.cos(ae*Math.PI/2),we=m*Math.sin(ae*Math.PI/2)+_;for(let Ae=0,We=O.length;Ae<We;Ae++){let Xe=W(O[Ae],te[Ae],we);de(Xe.x,Xe.y,u+fe)}for(let Ae=0,We=N.length;Ae<We;Ae++){let Xe=N[Ae];q=z[Ae];for(let _t=0,yt=Xe.length;_t<yt;_t++){let Dt=W(Xe[_t],q[_t],we);if(!w)de(Dt.x,Dt.y,u+fe);else de(Dt.x,Dt.y+M[c-1].y,M[c-1].x+fe)}}}Ne(),ce();function Ne(){let ee=i.length/3;if(h){let ae=0,fe=Q*ae;for(let we=0;we<K;we++){let Ae=Se[we];Qe(Ae[2]+fe,Ae[1]+fe,Ae[0]+fe)}ae=c+x*2,fe=Q*ae;for(let we=0;we<K;we++){let Ae=Se[we];Qe(Ae[0]+fe,Ae[1]+fe,Ae[2]+fe)}}else{for(let ae=0;ae<K;ae++){let fe=Se[ae];Qe(fe[2],fe[1],fe[0])}for(let ae=0;ae<K;ae++){let fe=Se[ae];Qe(fe[0]+Q*c,fe[1]+Q*c,fe[2]+Q*c)}}n.addGroup(ee,i.length/3-ee,0)}function ce(){let ee=i.length/3,ae=0;ue(O,ae),ae+=O.length;for(let fe=0,we=N.length;fe<we;fe++){let Ae=N[fe];ue(Ae,ae),ae+=Ae.length}n.addGroup(ee,i.length/3-ee,1)}function ue(ee,ae){let fe=ee.length;while(--fe>=0){let we=fe,Ae=fe-1;if(Ae<0)Ae=ee.length-1;for(let We=0,Xe=c+x*2;We<Xe;We++){let _t=Q*We,yt=Q*(We+1),Dt=ae+we+_t,L=ae+Ae+_t,_n=ae+Ae+yt,dt=ae+we+yt;Ge(Dt,L,_n,dt)}}}function de(ee,ae,fe){a.push(ee),a.push(ae),a.push(fe)}function Qe(ee,ae,fe){Fe(ee),Fe(ae),Fe(fe);let we=i.length/3,Ae=g.generateTopUV(n,i,we-3,we-2,we-1);Ze(Ae[0]),Ze(Ae[1]),Ze(Ae[2])}function Ge(ee,ae,fe,we){Fe(ee),Fe(ae),Fe(we),Fe(ae),Fe(fe),Fe(we);let Ae=i.length/3,We=g.generateSideWallUV(n,i,Ae-6,Ae-3,Ae-2,Ae-1);Ze(We[0]),Ze(We[1]),Ze(We[3]),Ze(We[1]),Ze(We[2]),Ze(We[3])}function Fe(ee){i.push(a[ee*3+0]),i.push(a[ee*3+1]),i.push(a[ee*3+2])}function Ze(ee){s.push(ee.x),s.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return h_(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new Wa[i.type]().fromJSON(i);return new _l(n,e.options)}}var c_={generateTopUV:function(e,t,n,i,s){let r=t[n*3],o=t[n*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new he(r,o),new he(a,l),new he(c,u)]},generateSideWallUV:function(e,t,n,i,s,r){let o=t[n*3],a=t[n*3+1],l=t[n*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],d=t[s*3],m=t[s*3+1],_=t[s*3+2],x=t[r*3],f=t[r*3+1],g=t[r*3+2];if(Math.abs(a-u)<Math.abs(o-c))return[new he(o,1-l),new he(c,1-h),new he(d,1-_),new he(x,1-g)];else return[new he(a,1-l),new he(u,1-h),new he(m,1-_),new he(f,1-g)]}};function h_(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Xn extends Zn{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,u=e/o,h=t/a,d=[],m=[],_=[],x=[];for(let f=0;f<c;f++){let g=f*h-r;for(let M=0;M<l;M++){let w=M*u-s;m.push(w,-g,0),_.push(0,0,1),x.push(M/o),x.push(1-f/a)}}for(let f=0;f<a;f++)for(let g=0;g<o;g++){let M=g+l*f,w=g+l*(f+1),v=g+1+l*(f+1),E=g+1+l*f;d.push(M,w,E),d.push(w,v,E)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fn extends Zn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],u=new P,h=new P,d=[],m=[],_=[],x=[];for(let f=0;f<=n;f++){let g=[],M=f/n,w=r+M*o,v=e*Math.cos(w),E=Math.sqrt(e*e-v*v),T=0;if(f===0&&r===0)T=0.5/t;else if(f===n&&a===Math.PI)T=-0.5/t;for(let p=0;p<=t;p++){let y=p/t,C=i+y*s;u.x=-E*Math.cos(C),u.y=v,u.z=E*Math.sin(C),m.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),x.push(y+T,1-M),g.push(l++)}c.push(g)}for(let f=0;f<n;f++)for(let g=0;g<t;g++){let M=c[f][g+1],w=c[f][g],v=c[f+1][g],E=c[f+1][g+1];if(f!==0||r>0)d.push(M,w,E);if(f!==n-1||a<Math.PI)d.push(w,v,E)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Es extends Zn{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],u=[],h=new P,d=new P,m=new P;for(let _=0;_<=n;_++){let x=r+_/n*o;for(let f=0;f<=i;f++){let g=f/i*s;d.x=(e+t*Math.cos(x))*Math.cos(g),d.y=(e+t*Math.cos(x))*Math.sin(g),d.z=t*Math.sin(x),l.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),m.subVectors(d,h).normalize(),c.push(m.x,m.y,m.z),u.push(f/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let x=1;x<=i;x++){let f=(i+1)*_+x-1,g=(i+1)*(_-1)+x-1,M=(i+1)*(_-1)+x,w=(i+1)*_+x;a.push(f,g,w),a.push(g,M,w)}this.setIndex(a),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Es(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Bn extends Zn{constructor(e=new ml(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new P,a=new P,l=new he,c=new P,u=[],h=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function _(){for(let M=0;M<t;M++)x(M);x(s===!1?t:0),g(),f()}function x(M){c=e.getPointAt(M/t,c);let w=r.normals[M],v=r.binormals[M];for(let E=0;E<=i;E++){let T=E/i*Math.PI*2,p=Math.sin(T),y=-Math.cos(T);a.x=y*w.x+p*v.x,a.y=y*w.y+p*v.y,a.z=y*w.z+p*v.z,a.normalize(),h.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,u.push(o.x,o.y,o.z)}}function f(){for(let M=1;M<=t;M++)for(let w=1;w<=i;w++){let v=(i+1)*(M-1)+(w-1),E=(i+1)*M+(w-1),T=(i+1)*M+w,p=(i+1)*(M-1)+w;m.push(v,E,p),m.push(E,T,p)}}function g(){for(let M=0;M<=t;M++)for(let w=0;w<=i;w++)l.x=M/t,l.y=w/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Bn(new Wa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function lr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(ff(s))if(s.isRenderTargetTexture)nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(ff(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function kn(e){let t={};for(let n=0;n<e.length;n++){let i=lr(e[n]);for(let s in i)t[s]=i[s]}return t}function ff(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function u_(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function du(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Tt.workingColorSpace}var Ap={clone:lr,merge:kn},d_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ls extends ws{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d_,this.fragmentShader=f_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=u_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new xt().setHex(i.value);break;case"v2":this.uniforms[n].value=new he().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new en().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class fu extends ls{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class cr extends ws{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kr extends ws{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pu extends ws{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mu extends ws{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Br(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function ka(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class hr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class gu extends hr{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*n-t;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),_=m*m,x=_*m,f=-h*x+2*h*_-h*m,g=(1+h)*x+(-1.5-2*h)*_+(-0.5+h)*m+1,M=(-1-d)*x+(1.5+d)*_+0.5*m,w=d*x-d*_;for(let v=0;v!==o;++v)s[v]=f*r[c+v]+g*r[l+v]+M*r[a+v]+w*r[u+v];return s}}class _u extends hr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),u=1-c;for(let h=0;h!==o;++h)s[h]=r[l+h]*u+r[a+h]*c;return s}}class bu extends hr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class xu extends hr{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let m=(n-t)/(i-t),_=1-m;for(let x=0;x!==o;++x)s[x]=r[l+x]*_+r[a+x]*m;return s}let h=o*2,d=e-1;for(let m=0;m!==o;++m){let _=r[l+m],x=r[a+m],f=d*h+m*2,g=u[f],M=u[f+1],w=e*h+m*2,v=c[w],E=c[w+1],T=m_(n,t,g,v,i);s[m]=Rp(T,_,M,E,x)}return s}}function Rp(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function p_(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function m_(e,t,n,i,s){let r=(e-t)/(s-t);for(let o=0;o<8;o++){let a=Rp(r,t,n,i,s)-e;if(Math.abs(a)<0.0000000001)break;let l=p_(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class mi{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Br(t,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Br(e.times,Array),values:Br(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(ka(e.settings))n.settings={inTangents:Br(e.settings.inTangents,Array),outTangents:Br(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xu(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(ka(this.settings))pf(this.settings.inTangents,e),pf(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(ka(this.settings))mf(this.settings.inTangents,e),mf(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)tt("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)tt("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){tt("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){tt("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0){if(i0(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){tt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(!i){let u=o*n,h=u-n,d=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[h+m]||_!==t[d+m]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let u=o*n,h=r*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,ka(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function pf(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function mf(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=2301;class ur extends mi{constructor(e,t,n){super(e,t,n)}}ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=2300;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;class vu extends mi{constructor(e,t,n,i){super(e,t,n,i)}}vu.prototype.ValueTypeName="color";class yu extends mi{constructor(e,t,n,i){super(e,t,n,i)}}yu.prototype.ValueTypeName="number";class Su extends hr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)Wn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class bl extends mi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Su(this.times,this.values,this.getValueSize(),e)}}bl.prototype.ValueTypeName="quaternion";bl.prototype.InterpolantFactoryMethodSmooth=void 0;class dr extends mi{constructor(e,t,n){super(e,t,n)}}dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=2300;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;class wu extends mi{constructor(e,t,n,i){super(e,t,n,i)}}wu.prototype.ValueTypeName="vector";class Mu{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],m=l[u+1];if(d.global)d.lastIndex=0;if(d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Cp=new Mu;class Tu{constructor(e){if(this.manager=e!==void 0?e:Cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Tu.DEFAULT_MATERIAL_NAME="__DEFAULT";class xl extends Hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var Zc=new Vt,gf=new P,_f=new P;class vl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(gf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var za=new P,Ga=new Wn,Bi=new P;class yl extends Hn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(za,Ga,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(za,Ga,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(za,Ga,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(za,Ga,Bi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var bs=new P,bf=new he,xf=new he;class Nn extends yl{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eo*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Eo*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,bf,xf),t.subVectors(xf,bf)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eo*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Pp extends vl{constructor(){super(new Nn(90,1,0.5,500));this.isPointLightShadow=!0}}class Sl extends xl{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Pp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class wl extends yl{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Ip extends vl{constructor(){super(new wl(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ml extends xl{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new Ip}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var kr=-90,zr=1;class Yo extends Hn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Nn(kr,zr,e,t);i.layers=this.layers,this.add(i);let s=new Nn(kr,zr,e,t);s.layers=this.layers,this.add(s);let r=new Nn(kr,zr,e,t);r.layers=this.layers,this.add(r);let o=new Nn(kr,zr,e,t);o.layers=this.layers,this.add(o);let a=new Nn(kr,zr,e,t);a.layers=this.layers,this.add(a);let l=new Nn(kr,zr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;if(e.isWebGLRenderer===!0)x=e.state.buffers.depth.getReversed();else x=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,3,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,4,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),x&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(u,h,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Eu extends Nn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Au="\\[\\]\\.:\\/",g_=new RegExp("["+Au+"]","g"),Ru="[^"+Au+"]",__="[^"+Au.replace("\\.","")+"]",b_=/((?:WC+[\/:])*)/.source.replace("WC",Ru),x_=/(WCOD+)?/.source.replace("WCOD",__),v_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),y_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),S_=new RegExp("^"+b_+x_+v_+y_+"$"),w_=["material","materials","bones","map"],Va=["__proto__","constructor","prototype"];class Dp{constructor(e,t,n){let i=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Bt{constructor(e,t,n){this.path=t,this.parsedPath=n||Bt.parseTrackName(t),this.node=Bt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Bt(e,t,n);else return new Bt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g_,"")}static parseTrackName(e){let t=S_.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(w_.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Bt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Va.includes(n)||Va.includes(t.objectIndex)||Va.includes(i)||Va.includes(s)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Bt.Composite=Dp;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AS=new Float32Array(1);class $o{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=pt(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(pt(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Lp{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}class Tl extends Xi{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function Cu(e,t,n,i){let s=M_(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function M_(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)nt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function tm(){let e=null,t=!1,n=null,i=null;function s(r,o){i=e.requestAnimationFrame(s),n(r,o)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function T_(e){let t=new WeakMap;function n(l,c){let{array:u,usage:h}=l,d=u.byteLength,m=e.createBuffer();e.bindBuffer(c,m),e.bufferData(c,u,h),l.onUploadCallback();let _;if(u instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=e.HALF_FLOAT;else if(u instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=e.SHORT;else if(u instanceof Uint32Array)_=e.UNSIGNED_INT;else if(u instanceof Int32Array)_=e.INT;else if(u instanceof Int8Array)_=e.BYTE;else if(u instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let{array:h,updateRanges:d}=c;if(e.bindBuffer(u,l),d.length===0)e.bufferSubData(u,0,h);else{d.sort(s);let m=0;for(let _=1;_<d.length;_++){let x=d[m],f=d[_];if(f.start<=x.start+x.count+1)x.count=Math.max(x.count,f.start+f.count-x.start);else++m,d[m]=f}d.length=m+1;for(let _=0,x=d.length;_<x;_++){let f=d[_];e.bufferSubData(u,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let h=t.get(l);if(!h||h.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var E_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A_=`#ifdef USE_ALPHAHASH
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
#endif`,R_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D_=`#ifdef USE_AOMAP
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
#endif`,L_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N_=`#ifdef USE_BATCHING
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
#endif`,U_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k_=`#ifdef USE_IRIDESCENCE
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
#endif`,z_=`#ifdef USE_BUMPMAP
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
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Z_=`#define PI 3.141592653589793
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
} // validated`,J_=`vec3 transformedNormal = objectNormal;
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
#endif`,K_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",nb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ib=`#ifdef USE_ENVMAP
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
#endif`,sb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rb=`#ifdef USE_ENVMAP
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
#endif`,ob=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ab=`#ifdef USE_ENVMAP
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
#endif`,lb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ub=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,db=`#ifdef USE_GRADIENTMAP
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
}`,fb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_b=`#ifdef USE_ANISOTROPY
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
#endif`,bb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sb=`PhysicalMaterial material;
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
#endif`,wb=`uniform sampler2D dfgLUT;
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
}`,Mb=`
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
#endif`,Tb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ab=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ib=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Db=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ub=`#if defined( USE_POINTS_UV )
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
#endif`,Ob=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kb=`#if defined( USE_MORPHCOLORS )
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
#endif`,zb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gb=`#ifdef USE_MORPHTARGETS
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
#endif`,Vb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$b=`#ifdef USE_NORMALMAP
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
#endif`,Zb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hx=`float getShadowMask() {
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
}`,ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,px=`#ifdef USE_SKINNING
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
#endif`,mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ex=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`uniform float backgroundBlurriness;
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`#include <common>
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
}`,Dx=`#if DEPTH_PACKING == 3200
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
}`,Lx=`#define DISTANCE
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
}`,Nx=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,zx=`uniform vec3 diffuse;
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define LAMBERT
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
}`,Hx=`#define MATCAP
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define NORMAL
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
}`,qx=`#define NORMAL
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
}`,Yx=`#define PHONG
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
}`,$x=`#define PHONG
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
}`,Zx=`#define STANDARD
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
}`,Jx=`#define STANDARD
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
}`,Kx=`#define TOON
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
}`,jx=`#define TOON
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
}`,Qx=`uniform float size;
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
}`,e1=`uniform vec3 diffuse;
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
}`,t1=`#include <common>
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
}`,n1=`uniform vec3 color;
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
}`,i1=`uniform float rotation;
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
}`,s1=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:E_,alphahash_pars_fragment:A_,alphamap_fragment:R_,alphamap_pars_fragment:C_,alphatest_fragment:P_,alphatest_pars_fragment:I_,aomap_fragment:D_,aomap_pars_fragment:L_,batching_pars_vertex:N_,batching_vertex:U_,begin_vertex:O_,beginnormal_vertex:F_,bsdfs:B_,iridescence_fragment:k_,bumpmap_pars_fragment:z_,clipping_planes_fragment:G_,clipping_planes_pars_fragment:V_,clipping_planes_pars_vertex:H_,clipping_planes_vertex:W_,color_fragment:X_,color_pars_fragment:q_,color_pars_vertex:Y_,color_vertex:$_,common:Z_,defaultnormal_vertex:J_,displacementmap_pars_vertex:K_,displacementmap_vertex:j_,emissivemap_fragment:Q_,emissivemap_pars_fragment:eb,colorspace_fragment:tb,colorspace_pars_fragment:nb,envmap_fragment:ib,envmap_common_pars_fragment:sb,envmap_pars_fragment:rb,envmap_pars_vertex:ob,envmap_physical_pars_fragment:_b,envmap_vertex:ab,fog_vertex:lb,fog_pars_vertex:cb,fog_fragment:hb,fog_pars_fragment:ub,gradientmap_pars_fragment:db,lightmap_pars_fragment:fb,lights_lambert_fragment:pb,lights_lambert_pars_fragment:mb,lights_pars_begin:gb,lights_toon_fragment:bb,lights_toon_pars_fragment:xb,lights_phong_fragment:vb,lights_phong_pars_fragment:yb,lights_physical_fragment:Sb,lights_physical_pars_fragment:wb,lights_fragment_begin:Mb,lights_fragment_maps:Tb,lights_fragment_end:Eb,lightprobes_pars_fragment:Ab,logdepthbuf_fragment:Rb,logdepthbuf_pars_fragment:Cb,logdepthbuf_pars_vertex:Pb,logdepthbuf_vertex:Ib,map_fragment:Db,map_pars_fragment:Lb,map_particle_fragment:Nb,map_particle_pars_fragment:Ub,metalnessmap_fragment:Ob,metalnessmap_pars_fragment:Fb,morphinstance_vertex:Bb,morphcolor_vertex:kb,morphnormal_vertex:zb,morphtarget_pars_vertex:Gb,morphtarget_vertex:Vb,normal_fragment_begin:Hb,normal_fragment_maps:Wb,normal_pars_fragment:Xb,normal_pars_vertex:qb,normal_vertex:Yb,normalmap_pars_fragment:$b,clearcoat_normal_fragment_begin:Zb,clearcoat_normal_fragment_maps:Jb,clearcoat_pars_fragment:Kb,iridescence_pars_fragment:jb,opaque_fragment:Qb,packing:ex,premultiplied_alpha_fragment:tx,project_vertex:nx,dithering_fragment:ix,dithering_pars_fragment:sx,roughnessmap_fragment:rx,roughnessmap_pars_fragment:ox,shadowmap_pars_fragment:ax,shadowmap_pars_vertex:lx,shadowmap_vertex:cx,shadowmask_pars_fragment:hx,skinbase_vertex:ux,skinning_pars_vertex:dx,skinning_vertex:fx,skinnormal_vertex:px,specularmap_fragment:mx,specularmap_pars_fragment:gx,tonemapping_fragment:_x,tonemapping_pars_fragment:bx,transmission_fragment:xx,transmission_pars_fragment:vx,uv_pars_fragment:yx,uv_pars_vertex:Sx,uv_vertex:wx,worldpos_vertex:Mx,background_vert:Tx,background_frag:Ex,backgroundCube_vert:Ax,backgroundCube_frag:Rx,cube_vert:Cx,cube_frag:Px,depth_vert:Ix,depth_frag:Dx,distance_vert:Lx,distance_frag:Nx,equirect_vert:Ux,equirect_frag:Ox,linedashed_vert:Fx,linedashed_frag:Bx,meshbasic_vert:kx,meshbasic_frag:zx,meshlambert_vert:Gx,meshlambert_frag:Vx,meshmatcap_vert:Hx,meshmatcap_frag:Wx,meshnormal_vert:Xx,meshnormal_frag:qx,meshphong_vert:Yx,meshphong_frag:$x,meshphysical_vert:Zx,meshphysical_frag:Jx,meshtoon_vert:Kx,meshtoon_frag:jx,points_vert:Qx,points_frag:e1,shadow_vert:t1,shadow_frag:n1,sprite_vert:i1,sprite_frag:s1};class Cl extends di{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ll(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new fi(5,5,5),s=new ls({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:er});s.uniforms.tEquirect.value=t;let r=new ln(i,s),o=t.minFilter;if(t.minFilter===$r)t.minFilter=ui;return new Yo(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Lu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Yo(1,10,null),this._boxMesh=new ln(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===tr||e.mapping===ys){if(this._cubemapMaterial===null)this._cubemapMaterial=Up(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Np(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Up(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Np(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Rl(e,t,n){return new Cl(e,{minFilter:$r,generateMipmaps:t,type:Wi,colorSpace:Yh,depthBuffer:n})}function Qr(e,t,n){return new ls({name:e,uniforms:t,vertexShader:vt.cube_vert,fragmentShader:n,side:Un,blending:er,depthTest:!1,depthWrite:!1})}function Np(e){return Qr(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Up(e){return Qr(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r1=256,Op=256,o1=512;class nm{constructor(e){this._cubeMapGenerator=new Lu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Go(6/s),16),r1),o=Math.min(2*r,Op),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Rl(r,!1,!1),n.texture.minFilter=ui;let u=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=a1();let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-0.5/(c*c),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===tr||e.mapping===ys?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Go(i),Op),o1);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Rl(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function a1(){return Qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new he(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Yi={basic:{uniforms:kn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:kn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:kn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:kn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:kn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new xt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:kn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:kn([Pe.points,Pe.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:kn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:kn([Pe.common,Pe.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:kn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:kn([Pe.sprite,Pe.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:kn([Pe.common,Pe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:kn([Pe.lights,Pe.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Yi.physical={uniforms:kn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var El={r:0,b:0,g:0},l1=new Vt,im=new ct;im.set(-1,0,0,0,1,0,0,0,1);function c1(e,t,n,i,s,r){let o=new xt(0),a=s===!0?0:1,l,c,u=null,h=0,d=null,m=new WeakMap,_=null;function x(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let p=T.mapping;if((p===tr||p===ys||p===Bo||p===ko)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=f(E);else T=t.get(T)}return T}function f(E){let T=E.background,p=m.get(E);if(p===void 0)p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(E,p);let y=E.backgroundBlurriness;if(p.texture!==T||p.version!==T.pmremVersion||p.blurriness!==y){let C=T.image;if(!(C&&(T.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;if(_===null)_=new nm(e);if(p.renderTarget=_.fromTexture(T,y,p.renderTarget),p.texture!==T){if(p.texture!==null)p.texture.removeEventListener("dispose",p.onTextureDispose);T.addEventListener("dispose",p.onTextureDispose),p.texture=T}p.version=T.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function g(E){let T=!1,p=x(E);if(p===null)w(o,a);else if(p&&p.isColor)w(p,1),T=!0;let y=e.xr.getEnvironmentBlendMode();if(y==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(y==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||T)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function M(E,T){let p=x(T);if(p&&p.isCubeTexture){if(c===void 0)c=new ln(new fi(1,1,1),new ls({name:"BackgroundCubeMaterial",uniforms:lr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(l1.makeRotationFromEuler(T.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(im);if(c.material.toneMapped=Tt.getTransfer(p.colorSpace)!==$t,u!==p||h!==p.version||d!==e.toneMapping)c.material.needsUpdate=!0,u=p,h=p.version,d=e.toneMapping;c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)}else if(p&&p.isTexture){if(l===void 0)l=new ln(new Xn(2,2),new ls({name:"BackgroundMaterial",uniforms:lr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(p.colorSpace)!==$t,p.matrixAutoUpdate===!0)p.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(p.matrix),u!==p||h!==p.version||d!==e.toneMapping)l.material.needsUpdate=!0,u=p,h=p.version,d=e.toneMapping;l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)}}function w(E,T){E.getRGB(El,du(e)),n.buffers.color.setClear(El.r,El.g,El.b,T,r)}function v(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),a=T,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,w(o,a)},render:g,addToRenderList:M,dispose:v}}function h1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,V,U,O,W){let Q=!1,F=h(I,O,U,V);if(r!==F)r=F,c(r.object);if(Q=m(I,O,U,W),Q)_(I,O,U,W);if(W!==null)t.update(W,e.ELEMENT_ARRAY_BUFFER);if(Q||o){if(o=!1,v(I,V,U,O),W!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer)}}function l(){return e.createVertexArray()}function c(I){return e.bindVertexArray(I)}function u(I){return e.deleteVertexArray(I)}function h(I,V,U,O){let W=O.wireframe===!0,Q=i[V.id];if(Q===void 0)Q={},i[V.id]=Q;let F=I.isInstancedMesh===!0?I.id:0,te=Q[F];if(te===void 0)te={},Q[F]=te;let z=te[U.id];if(z===void 0)z={},te[U.id]=z;let q=z[W];if(q===void 0)q=d(l()),z[W]=q;return q}function d(I){let V=[],U=[],O=[];for(let W=0;W<n;W++)V[W]=0,U[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:U,attributeDivisors:O,object:I,attributes:{},index:null}}function m(I,V,U,O){let W=r.attributes,Q=V.attributes,F=0,te=U.getAttributes();for(let z in te)if(te[z].location>=0){let Ee=W[z],Se=Q[z];if(Se===void 0){if(z==="instanceMatrix"&&I.instanceMatrix)Se=I.instanceMatrix;if(z==="instanceColor"&&I.instanceColor)Se=I.instanceColor}if(Ee===void 0)return!0;if(Ee.attribute!==Se)return!0;if(Se&&Ee.data!==Se.data)return!0;F++}if(r.attributesNum!==F)return!0;if(r.index!==O)return!0;return!1}function _(I,V,U,O){let W={},Q=V.attributes,F=0,te=U.getAttributes();for(let z in te)if(te[z].location>=0){let Ee=Q[z];if(Ee===void 0){if(z==="instanceMatrix"&&I.instanceMatrix)Ee=I.instanceMatrix;if(z==="instanceColor"&&I.instanceColor)Ee=I.instanceColor}let Se={};if(Se.attribute=Ee,Ee&&Ee.data)Se.data=Ee.data;W[z]=Se,F++}r.attributes=W,r.attributesNum=F,r.index=O}function x(){let I=r.newAttributes;for(let V=0,U=I.length;V<U;V++)I[V]=0}function f(I){g(I,0)}function g(I,V){let U=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;if(U[I]=1,O[I]===0)e.enableVertexAttribArray(I),O[I]=1;if(W[I]!==V)e.vertexAttribDivisor(I,V),W[I]=V}function M(){let I=r.newAttributes,V=r.enabledAttributes;for(let U=0,O=V.length;U<O;U++)if(V[U]!==I[U])e.disableVertexAttribArray(U),V[U]=0}function w(I,V,U,O,W,Q,F){if(F===!0)e.vertexAttribIPointer(I,V,U,W,Q);else e.vertexAttribPointer(I,V,U,O,W,Q)}function v(I,V,U,O){x();let W=O.attributes,Q=U.getAttributes(),F=V.defaultAttributeValues;for(let te in Q){let z=Q[te];if(z.location>=0){let q=W[te];if(q===void 0){if(te==="instanceMatrix"&&I.instanceMatrix)q=I.instanceMatrix;if(te==="instanceColor"&&I.instanceColor)q=I.instanceColor}if(q!==void 0){let Ee=q.normalized,Se=q.itemSize,K=t.get(q);if(K===void 0)continue;let{buffer:le,type:Ne,bytesPerElement:ce}=K,ue=Ne===e.INT||Ne===e.UNSIGNED_INT||q.gpuType===hh;if(q.isInterleavedBufferAttribute){let de=q.data,Qe=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Ge=q.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Fe=0;Fe<z.locationSize;Fe++)g(z.location+Fe,de.meshPerAttribute);if(I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=de.meshPerAttribute*de.count}else for(let Fe=0;Fe<z.locationSize;Fe++)f(z.location+Fe);e.bindBuffer(e.ARRAY_BUFFER,le);for(let Fe=0;Fe<z.locationSize;Fe++)w(z.location+Fe,Se/z.locationSize,Ne,Ee,Qe*ce,(Ge+Se/z.locationSize*Fe)*ce,ue)}else{if(q.isInstancedBufferAttribute){for(let de=0;de<z.locationSize;de++)g(z.location+de,q.meshPerAttribute);if(I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=q.meshPerAttribute*q.count}else for(let de=0;de<z.locationSize;de++)f(z.location+de);e.bindBuffer(e.ARRAY_BUFFER,le);for(let de=0;de<z.locationSize;de++)w(z.location+de,Se/z.locationSize,Ne,Ee,Se*ce,Se/z.locationSize*de*ce,ue)}}else if(F!==void 0){let Ee=F[te];if(Ee!==void 0)switch(Ee.length){case 2:e.vertexAttrib2fv(z.location,Ee);break;case 3:e.vertexAttrib3fv(z.location,Ee);break;case 4:e.vertexAttrib4fv(z.location,Ee);break;default:e.vertexAttrib1fv(z.location,Ee)}}}}M()}function E(){C();for(let I in i){let V=i[I];for(let U in V){let O=V[U];for(let W in O){let Q=O[W];for(let F in Q)u(Q[F].object),delete Q[F];delete O[W]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let V=i[I.id];for(let U in V){let O=V[U];for(let W in O){let Q=O[W];for(let F in Q)u(Q[F].object),delete Q[F];delete O[W]}}delete i[I.id]}function p(I){for(let V in i){let U=i[V];for(let O in U){let W=U[O];if(W[I.id]===void 0)continue;let Q=W[I.id];for(let F in Q)u(Q[F].object),delete Q[F];delete W[I.id]}}}function y(I){for(let V in i){let U=i[V],O=I.isInstancedMesh===!0?I.id:0,W=U[O];if(W===void 0)continue;for(let Q in W){let F=W[Q];for(let te in F)u(F[te].object),delete F[te];delete W[Q]}if(delete U[O],Object.keys(U).length===0)delete i[V]}}function C(){if(N(),o=!0,r===s)return;r=s,c(r.object)}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:N,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:f,disableUnusedAttributes:M}}function u1(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,u){if(u===0)return;e.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let m=0;m<u;m++)d+=c[m];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function d1(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){if(p!==rs&&i.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(p){let y=p===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(p!==Ci&&p!==Hi&&!y&&i.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(p){if(p==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";p="mediump"}if(p==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;if(n.reversedDepthBuffer===!0&&h===!1)nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&h===!0)nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:v,maxSamples:E,samples:T}}function f1(e){let t=this,n=null,i=0,s=!1,r=!1,o=new ci,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||i!==0||s;return s=d,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,m){let{clippingPlanes:_,clipIntersection:x,clipShadows:f}=h,g=e.get(h);if(!s||_===null||_.length===0||r&&!f)if(r)u(null);else c();else{let M=r?0:i,w=M*4,v=g.clippingState||null;l.value=v,v=u(_,d,w,m);for(let E=0;E!==w;++E)v[E]=n[E];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(h,d,m,_){let x=h!==null?h.length:0,f=null;if(x!==0){if(f=l.value,_!==!0||f===null){let g=m+x*4,M=d.matrixWorldInverse;if(a.getNormalMatrix(M),f===null||f.length<g)f=new Float32Array(g);for(let w=0,v=m;w!==x;++w,v+=4)o.copy(h[w]).applyMatrix4(M,a),o.normal.toArray(f,v),f[v+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var Fp=256,p1=3,m1=20,sm=256,rm=16,g1=3,_1=new P,b1=new xt;class jr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:o=_1}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:h,autoClearDepth:d,autoClearStencil:m}=a,_=e.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null)e.background=a.getClearColor(b1);let x=new Yo(n,i,c);if(x.position.copy(o),x.update(a,e),a.autoClear=u,a.autoClearColor=h,a.autoClearDepth=d,a.autoClearStencil=m,e.background=_,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fp,Go(e))}_fromTexture(e,t){if(e.mapping===tr||e.mapping===ys)this._setSize(e.image.length===0?Fp:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rl(e,!1,!1),n=Math.log2(e)-p1;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Rl(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=x1(),this._integrationMaterial=v1();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/rm);for(let r=0;r<=n;r++){let o=jr.lodToRoughness(r,n);if(r>n-g1)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let a=o>0?Math.log2(t)+0.5*Math.log2(6/(sm*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=y1();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function x1(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sm}u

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
	`)}function v1(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rm}},`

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
	`)}function y1(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m1}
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
	`)}function S1(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,m=!1){if(d===null||d===void 0)return null;if(m)return o(d);return r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Bo||m===ko)if(t.has(d)){let _=t.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let x=new Cl(_.height);return x.fromEquirectangularTexture(e,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,_=m===Bo||m===ko,x=m===tr||m===ys;if(_||x){let f=n.get(d),g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g){if(i===null)i=new jr(e);return f=_?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,n.set(d,f),f.texture}else if(f!==void 0)return f.texture;else{let M=d.image;if(_&&M&&M.height>0||x&&M&&l(M)){if(i===null)i=new jr(e);return f=_?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,n.set(d,f),d.addEventListener("dispose",u),f.texture}else return null}}}return d}function a(d,m){if(m===Bo)d.mapping=tr;else if(m===ko)d.mapping=ys;return d}function l(d){let m=0,_=6;for(let x=0;x<_;x++)if(d[x]!==void 0)m++;return m===_}function c(d){let m=d.target;m.removeEventListener("dispose",c);let _=t.get(m);if(_!==void 0)t.delete(m),_.dispose()}function u(d){let m=d.target;m.removeEventListener("dispose",u);let _=n.get(m);if(_!==void 0)n.delete(m),_.dispose()}function h(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:h}}function w1(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)ki("WebGLRenderer: "+i+" extension not supported.");return s}}}function M1(e,t,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((_)=>delete s[_]);function a(_){l(_.target)}function l(_){if(_.index!==null)t.remove(_.index);for(let f in _.attributes)t.remove(_.attributes[f]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let x=r.get(_);if(x)t.remove(x),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,x){if(s[x.id]!==void 0)return x;return x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),n.memory.geometries++,x}function u(_){let x=_.attributes;for(let f in x)t.update(x[f],e.ARRAY_BUFFER)}function h(_){let x=_.index,f=_.attributes.position,g=0;if(f===void 0)return;let M=x!==null?x.count:f.count-1,v=new(f.count>=65535?sl:il)(Math.ceil(M/3)*6,1),E=v.array;if(x!==null){let p=x.array;g=x.version;for(let y=0,C=0;y<M;y+=3){let N=p[y+0],I=p[y+1],V=p[y+2];E[C++]=N,E[C++]=I,E[C++]=I,E[C++]=V,E[C++]=V,E[C++]=N}}else{g=f.version;for(let p=0,y=0;p<M;p+=3){let C=p+0,N=p+1,I=p+2;E[y++]=C,E[y++]=N,E[y++]=N,E[y++]=I,E[y++]=I,E[y++]=C}}v.version=g;let T=r.get(_);if(T)t.remove(T);r.set(_,v)}function d(_){let x=r.get(_);if(x){let f=_.index;if(f!==null){if(x.version<f.version)h(_)}}else h(_);return r.get(_)}function m(){for(let _ in s){let x=s[_].deref();if(x!==void 0)l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:m}}function T1(e,t,n){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){e.drawElements(i,d,r,h*o),n.update(d,i,1)}function c(h,d,m){if(m===0)return;e.drawElementsInstanced(i,d,r,h*o,m),n.update(d,i,m)}function u(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,m);let x=0;for(let f=0;f<m;f++)x+=d[f];n.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function E1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function A1(e,t,n){let i=new WeakMap,s=new en;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let C=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",C)};if(d!==void 0)d.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;if(m===!0)w=1;if(_===!0)w=2;if(x===!0)w=3;let v=a.attributes.position.count*w,E=1;if(v>t.maxTextureSize)E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize;let T=new Float32Array(v*E*4*h),p=new tl(T,v,E,h);p.type=Hi,p.needsUpdate=!0;let y=w*4;for(let N=0;N<h;N++){let I=f[N],V=g[N],U=M[N],O=v*E*4*N;for(let W=0;W<I.count;W++){let Q=W*y;if(m===!0)s.fromBufferAttribute(I,W),T[O+Q+0]=s.x,T[O+Q+1]=s.y,T[O+Q+2]=s.z,T[O+Q+3]=0;if(_===!0)s.fromBufferAttribute(V,W),T[O+Q+4]=s.x,T[O+Q+5]=s.y,T[O+Q+6]=s.z,T[O+Q+7]=0;if(x===!0)s.fromBufferAttribute(U,W),T[O+Q+8]=s.x,T[O+Q+9]=s.y,T[O+Q+10]=s.z,T[O+Q+11]=U.itemSize===4?s.w:1}}d={count:h,texture:p,size:new he(v,E)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function R1(e,t,n,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u)t.update(d),r.set(d,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==u)m.update(),r.set(m,u)}return d}function a(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:o,dispose:a}}var C1={[ih]:"LINEAR_TONE_MAPPING",[sh]:"REINHARD_TONE_MAPPING",[rh]:"CINEON_TONE_MAPPING",[Fo]:"ACES_FILMIC_TONE_MAPPING",[ah]:"AGX_TONE_MAPPING",[lh]:"NEUTRAL_TONE_MAPPING",[oh]:"CUSTOM_TONE_MAPPING"};function P1(e,t,n,i,s,r){let o=new di(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Zn;u.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let h=new fu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ln(u,h),m=new wl(-1,1,1,-1,0,1),_=null,x=null,f=!1,g,M=null,w=[],v=!1,E=performance.now();this.setSize=function(T,p){if(o.setSize(T,p),a!==null)a.setSize(T,p);if(l!==null)l.setSize(T,p);for(let y=0;y<w.length;y++){let C=w[y];if(C.setSize)C.setSize(T,p)}},this.setEffects=function(T){w=T,v=w.length>0&&w[0].isRenderPass===!0;let{width:p,height:y}=o;if(w.length>0&&a===null)a=new di(p,y,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),l=new di(p,y,{type:Wi,depthBuffer:!1,stencilBuffer:!1});let C=s===!0&&w.some((N)=>N.needsDepthTexture===!0);if(C!==(o.depthTexture!==null)){if(C===!0&&c===null){if(c=new Ms(p,y),r===!0)c.format=os,c.type=nr}o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C}for(let N=0;N<w.length;N++){let I=w[N];if(I.setSize)I.setSize(p,y);if(C&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(T,p){if(f)return!1;if(T.toneMapping===Vi&&w.length===0)return!1;if(M=p,p!==null){let{width:y,height:C}=p;if(o.width!==y||o.height!==C)this.setSize(y,C)}if(v===!1)T.setRenderTarget(o);return g=T.toneMapping,T.toneMapping=Vi,!0},this.hasRenderPass=function(){return v},this.end=function(T){T.toneMapping=g,f=!0;let p=performance.now(),y=(p-E)/1000;E=p;let C=o,N=a;for(let I=0;I<w.length;I++){let V=w[I];if(V.enabled===!1)continue;if(V.render(T,N,C,y),V.needsSwap!==!1)C=N,N=N===a?l:a}if(_!==T.outputColorSpace||x!==T.toneMapping){if(_=T.outputColorSpace,x=T.toneMapping,h.defines={},Tt.getTransfer(_)===$t)h.defines.SRGB_TRANSFER="";let I=C1[x];if(I)h.defines[I]="";h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,T.setRenderTarget(M),T.render(d,m),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),h.dispose()}}var om=new En,am=new Ms(1,1),lm=new hl(1),cm=new tl,hm=new ou,um=new ll,Bp=[],kp=[],zp=new Float32Array(16),Gp=new Float32Array(9),Vp=new Float32Array(4);function eo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Bp[s];if(r===void 0)r=new Float32Array(s),Bp[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function vn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function yn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Pl(e,t){let n=kp[t];if(n===void 0)n=new Int32Array(t),kp[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function I1(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function D1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(vn(n,t))return;e.uniform2fv(this.addr,t),yn(n,t)}}function L1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(vn(n,t))return;e.uniform3fv(this.addr,t),yn(n,t)}}function N1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(vn(n,t))return;e.uniform4fv(this.addr,t),yn(n,t)}}function U1(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(vn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),yn(n,t)}else{if(vn(n,i))return;Vp.set(i),e.uniformMatrix2fv(this.addr,!1,Vp),yn(n,i)}}function O1(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(vn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),yn(n,t)}else{if(vn(n,i))return;Gp.set(i),e.uniformMatrix3fv(this.addr,!1,Gp),yn(n,i)}}function F1(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(vn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),yn(n,t)}else{if(vn(n,i))return;zp.set(i),e.uniformMatrix4fv(this.addr,!1,zp),yn(n,i)}}function B1(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function k1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(vn(n,t))return;e.uniform2iv(this.addr,t),yn(n,t)}}function z1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(vn(n,t))return;e.uniform3iv(this.addr,t),yn(n,t)}}function G1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(vn(n,t))return;e.uniform4iv(this.addr,t),yn(n,t)}}function V1(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function H1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(vn(n,t))return;e.uniform2uiv(this.addr,t),yn(n,t)}}function W1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(vn(n,t))return;e.uniform3uiv(this.addr,t),yn(n,t)}}function X1(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(vn(n,t))return;e.uniform4uiv(this.addr,t),yn(n,t)}}function Il(e){if(e.version===0)e.compareFunction=Kh,e.needsUpdate=!0;return e}function q1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Il(am);else r=om;n.setTexture2D(t||r,s)}function Y1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||hm,s)}function $1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Il(lm);else r=um;n.setTextureCube(t||r,s)}function Z1(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||cm,s)}function J1(e){switch(e){case 5126:return I1;case 35664:return D1;case 35665:return L1;case 35666:return N1;case 35674:return U1;case 35675:return O1;case 35676:return F1;case 5124:case 35670:return B1;case 35667:case 35671:return k1;case 35668:case 35672:return z1;case 35669:case 35673:return G1;case 5125:return V1;case 36294:return H1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return Z1}}function K1(e,t){e.uniform1fv(this.addr,t)}function j1(e,t){let n=eo(t,this.size,2);e.uniform2fv(this.addr,n)}function Q1(e,t){let n=eo(t,this.size,3);e.uniform3fv(this.addr,n)}function ev(e,t){let n=eo(t,this.size,4);e.uniform4fv(this.addr,n)}function tv(e,t){let n=eo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function nv(e,t){let n=eo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function iv(e,t){let n=eo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function sv(e,t){e.uniform1iv(this.addr,t)}function rv(e,t){e.uniform2iv(this.addr,t)}function ov(e,t){e.uniform3iv(this.addr,t)}function av(e,t){e.uniform4iv(this.addr,t)}function lv(e,t){e.uniform1uiv(this.addr,t)}function cv(e,t){e.uniform2uiv(this.addr,t)}function hv(e,t){e.uniform3uiv(this.addr,t)}function uv(e,t){e.uniform4uiv(this.addr,t)}function dv(e,t,n){let i=this.cache,s=t.length,r=Pl(n,s);if(!vn(i,r))e.uniform1iv(this.addr,r),yn(i,r);let o;if(this.type===e.SAMPLER_2D_SHADOW)o=Il(am);else o=om;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function fv(e,t,n){let i=this.cache,s=t.length,r=Pl(n,s);if(!vn(i,r))e.uniform1iv(this.addr,r),yn(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||hm,r[o])}function pv(e,t,n){let i=this.cache,s=t.length,r=Pl(n,s);if(!vn(i,r))e.uniform1iv(this.addr,r),yn(i,r);let o;if(this.type===e.SAMPLER_CUBE_SHADOW)o=Il(lm);else o=um;for(let a=0;a!==s;++a)n.setTextureCube(t[a]||o,r[a])}function mv(e,t,n){let i=this.cache,s=t.length,r=Pl(n,s);if(!vn(i,r))e.uniform1iv(this.addr,r),yn(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||cm,r[o])}function gv(e){switch(e){case 5126:return K1;case 35664:return j1;case 35665:return Q1;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}class dm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=J1(t.type)}}class fm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gv(t.type)}}class pm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var Pu=/(\w+)(\])?(\[|\.)?/g;function Hp(e,t){e.seq.push(t),e.map[t.id]=t}function _v(e,t,n){let i=e.name,s=i.length;Pu.lastIndex=0;while(!0){let r=Pu.exec(i),o=Pu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){Hp(n,c===void 0?new dm(a,e,t):new fm(a,e,t));break}else{let h=n.map[a];if(h===void 0)h=new pm(a),Hp(n,h);n=h}}}class Ko{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);_v(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Wp(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var bv=37297,xv=0;function vv(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Xp=new ct;function yv(e){Tt._getMatrix(Xp,Tt.workingColorSpace,e);let t=`mat3( ${Xp.elements.map((n)=>n.toFixed(4))} )`;switch(Tt.getTransfer(e)){case $h:return[t,"LinearTransferOETF"];case $t:return[t,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function qp(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+vv(e.getShaderSource(t),a)}else return r}function Sv(e,t){let n=yv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wv={[ih]:"Linear",[sh]:"Reinhard",[rh]:"Cineon",[Fo]:"ACESFilmic",[ah]:"AgX",[lh]:"Neutral",[oh]:"Custom"};function Mv(e,t){let n=wv[t];if(n===void 0)return nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Al=new P;function Tv(){Tt.getLuminanceCoefficients(Al);let e=Al.x.toFixed(4),t=Al.y.toFixed(4),n=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Ev(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function Av(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Rv(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;if(r.type===e.FLOAT_MAT2)a=2;if(r.type===e.FLOAT_MAT3)a=3;if(r.type===e.FLOAT_MAT4)a=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Jo(e){return e!==""}function Yp(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $p(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(e){return e.replace(Cv,Pv)}function Pv(e,t){let n=vt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Du(n)}var Iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zp(e){return e.replace(Iv,Dv)}function Dv(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jp(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}var Lv={[Uo]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function Nv(e){return Lv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uv={[ys]:"ENVMAP_MODE_REFRACTION"};function Ov(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Uv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fv={[Jf]:"ENVMAP_BLENDING_MULTIPLY",[Kf]:"ENVMAP_BLENDING_MIX",[jf]:"ENVMAP_BLENDING_ADD"};function Bv(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Fv[e.combine]||"ENVMAP_BLENDING_NONE"}function kv(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=Nv(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ov(n),h=Bv(n),d=Ev(n),m=Av(r),_=s.createProgram(),x,f,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Jo).join(`
`),x.length>0)x+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Jo).join(`
`),f.length>0)f+=`
`}else x=[Jp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),f=[Jp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Vi?"#define TONE_MAPPING":"",n.toneMapping!==Vi?vt.tonemapping_pars_fragment:"",n.toneMapping!==Vi?Mv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,Sv("linearToOutputTexel",n.outputColorSpace),Tv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Jo).join(`
`);if(o=Du(o),o=Yp(o,n),o=$p(o,n),a=Du(a),a=Yp(a,n),a=$p(a,n),o=Zp(o),a=Zp(a),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",n.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let M=g+x+o,w=g+f+a,v=Wp(s,s.VERTEX_SHADER,M),E=Wp(s,s.FRAGMENT_SHADER,w);if(s.attachShader(_,v),s.attachShader(_,E),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function T(N){if(e.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(E)||"",O=I.trim(),W=V.trim(),Q=U.trim(),F=!0,te=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,v,E);else{let z=qp(s,v,"vertex"),q=qp(s,E,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+O+`
`+z+`
`+q)}else if(O!=="")nt("WebGLProgram: Program Info Log:",O);else if(W===""||Q==="")te=!1;if(te)N.diagnostics={runnable:F,programLog:O,vertexShader:{log:W,prefix:x},fragmentShader:{log:Q,prefix:f}}}s.deleteShader(v),s.deleteShader(E),p=new Ko(s,_),y=Rv(s,_)}let p;this.getUniforms=function(){if(p===void 0)T(this);return p};let y;this.getAttributes=function(){if(y===void 0)T(this);return y};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=s.getProgramParameter(_,bv);return C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=E,this}var zv=0;class mm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new gm(e),t.set(e,n);return n}}class gm{constructor(e){this.id=zv++,this.code=e,this.usedTimes=0}}function Gv(e){return e===sr||e===ja||e===Qa}function Vv(e,t,n,i,s,r){let o=new nl,a=new mm,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){if(l.add(p),p===0)return"uv";return`uv${p}`}function _(p,y,C,N,I,V){let U=N.fog,O=I.geometry,W=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?N.environment:null,Q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,F=t.get(p.envMap||W,Q),te=d[p.type],z=i.precision;if(p.precision!==null){if(z=i.getMaxPrecision(p.precision),z!==p.precision)nt("WebGLProgram.getParameters:",p.precision,"not supported, using",z,"instead.")}let q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ee=q!==void 0?q.length:0,Se=0;if(O.morphAttributes.position!==void 0)Se=1;if(O.morphAttributes.normal!==void 0)Se=2;if(O.morphAttributes.color!==void 0)Se=3;let K,le,Ne,ce;if(te){let Ce=Yi[te];K=Ce.vertexShader,le=Ce.fragmentShader}else{K=p.vertexShader,le=p.fragmentShader;let Ce=a.getVertexShaderStage(p),St=a.getFragmentShaderStage(p);a.update(p,Ce,St),Ne=Ce.id,ce=St.id}let ue=e.getRenderTarget(),de=e.state.buffers.depth.getReversed(),Qe=I.isInstancedMesh===!0,Ge=I.isBatchedMesh===!0,Fe=!!p.map,Ze=!!p.matcap,ee=!!F,ae=ee&&F.isPMREMTexture===!0,fe=!!p.aoMap,we=!!p.lightMap,Ae=!!p.bumpMap&&p.wireframe===!1,We=!!p.normalMap,Xe=!!p.displacementMap,_t=!!p.emissiveMap,yt=!!p.metalnessMap,Dt=!!p.roughnessMap,L=p.anisotropy>0,_n=p.clearcoat>0,dt=p.diffuseRoughness>0,un=p.dispersion>0,be=p.retroreflectivity>0,Ft=p.iridescence>0,et=p.sheen>0,rt=p.transmission>0,bn=L&&!!p.anisotropyMap,A=_n&&!!p.clearcoatMap,b=_n&&!!p.clearcoatNormalMap,k=_n&&!!p.clearcoatRoughnessMap,se=dt&&!!p.diffuseRoughnessMap,ne=Ft&&!!p.iridescenceMap,me=Ft&&!!p.iridescenceThicknessMap,xe=et&&!!p.sheenColorMap,Z=et&&!!p.sheenRoughnessMap,j=!!p.specularMap,_e=!!p.specularColorMap,Je=!!p.specularIntensityMap,R=rt&&!!p.transmissionMap,J=rt&&!!p.thicknessMap,ie=!!p.gradientMap,pe=!!p.alphaMap,Re=p.alphaTest>0,Ie=!!p.alphaHash,Ue=!!p.extensions,ge=Vi;if(p.toneMapped){if(ue===null||ue.isXRRenderTarget===!0)ge=e.toneMapping}let ft=ae?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,qe={shaderID:te,shaderType:p.type,shaderName:p.name,vertexShader:K,fragmentShader:le,defines:p.defines,customVertexShaderID:Ne,customFragmentShaderID:ce,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:z,batching:Ge,batchingColor:Ge&&I._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&I.instanceColor!==null,instancingMorph:Qe&&I.morphTexture!==null,outputColorSpace:ue===null?e.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Fe,matcap:Ze,envMap:ee,envMapMode:ee&&F.mapping,envMapPMREM:ae,envMapMaxLod:ae?ft.length-1:null,envMapSize:ae?ft[0].width:null,aoMap:fe,lightMap:we,bumpMap:Ae,normalMap:We,displacementMap:Xe,emissiveMap:_t,normalMapObjectSpace:We&&p.normalMapType===cp,normalMapTangentSpace:We&&p.normalMapType===qh,packedNormalMap:We&&p.normalMapType===qh&&Gv(p.normalMap.format),metalnessMap:yt,roughnessMap:Dt,anisotropy:L,anisotropyMap:bn,clearcoat:_n,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:dt,diffuseRoughnessMap:se,dispersion:un,retroreflection:be,iridescence:Ft,iridescenceMap:ne,iridescenceThicknessMap:me,sheen:et,sheenColorMap:xe,sheenRoughnessMap:Z,specularMap:j,specularColorMap:_e,specularIntensityMap:Je,transmission:rt,transmissionMap:R,thicknessMap:J,gradientMap:ie,opaque:p.transparent===!1&&p.blending===Oo&&p.alphaToCoverage===!1,alphaMap:pe,alphaTest:Re,alphaHash:Ie,combine:p.combine,mapUv:Fe&&m(p.map.channel),aoMapUv:fe&&m(p.aoMap.channel),lightMapUv:we&&m(p.lightMap.channel),bumpMapUv:Ae&&m(p.bumpMap.channel),normalMapUv:We&&m(p.normalMap.channel),displacementMapUv:Xe&&m(p.displacementMap.channel),emissiveMapUv:_t&&m(p.emissiveMap.channel),metalnessMapUv:yt&&m(p.metalnessMap.channel),roughnessMapUv:Dt&&m(p.roughnessMap.channel),anisotropyMapUv:bn&&m(p.anisotropyMap.channel),clearcoatMapUv:A&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:b&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:me&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(p.sheenRoughnessMap.channel),specularMapUv:j&&m(p.specularMap.channel),specularColorMapUv:_e&&m(p.specularColorMap.channel),specularIntensityMapUv:Je&&m(p.specularIntensityMap.channel),transmissionMapUv:R&&m(p.transmissionMap.channel),thicknessMapUv:J&&m(p.thicknessMap.channel),alphaMapUv:pe&&m(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(We||L),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Fe||pe),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&We===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Se,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter((Ce)=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:ge,decodeVideoTexture:Fe&&p.map.isVideoTexture===!0&&Tt.getTransfer(p.map.colorSpace)===$t,decodeVideoTextureEmissive:_t&&p.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(p.emissiveMap.colorSpace)===$t,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===hi,flipSided:p.side===Un,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ue&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&p.extensions.multiDraw===!0||Ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function x(p){let y=[];if(p.shaderID)y.push(p.shaderID);else y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID);if(p.defines!==void 0)for(let C in p.defines)y.push(C),y.push(p.defines[C]);if(p.isRawShaderMaterial===!1)f(y,p),g(y,p);return y.push(p.customProgramCacheKey),y.join()}function f(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function g(p,y){if(o.disableAll(),y.instancing)o.enable(0);if(y.instancingColor)o.enable(1);if(y.instancingMorph)o.enable(2);if(y.matcap)o.enable(3);if(y.envMap)o.enable(4);if(y.normalMapObjectSpace)o.enable(5);if(y.normalMapTangentSpace)o.enable(6);if(y.clearcoat)o.enable(7);if(y.iridescence)o.enable(8);if(y.alphaTest)o.enable(9);if(y.vertexColors)o.enable(10);if(y.vertexAlphas)o.enable(11);if(y.vertexUv1s)o.enable(12);if(y.vertexUv2s)o.enable(13);if(y.vertexUv3s)o.enable(14);if(y.vertexTangents)o.enable(15);if(y.anisotropy)o.enable(16);if(y.alphaHash)o.enable(17);if(y.batching)o.enable(18);if(y.dispersion)o.enable(19);if(y.retroreflection)o.enable(24);if(y.diffuseRoughness)o.enable(25);if(y.batchingColor)o.enable(20);if(y.gradientMap)o.enable(21);if(y.packedNormalMap)o.enable(22);if(y.vertexNormals)o.enable(23);if(p.push(o.mask),o.disableAll(),y.fog)o.enable(0);if(y.useFog)o.enable(1);if(y.flatShading)o.enable(2);if(y.logarithmicDepthBuffer)o.enable(3);if(y.reversedDepthBuffer)o.enable(4);if(y.skinning)o.enable(5);if(y.morphTargets)o.enable(6);if(y.morphNormals)o.enable(7);if(y.morphColors)o.enable(8);if(y.premultipliedAlpha)o.enable(9);if(y.shadowMapEnabled)o.enable(10);if(y.doubleSided)o.enable(11);if(y.flipSided)o.enable(12);if(y.useDepthPacking)o.enable(13);if(y.dithering)o.enable(14);if(y.transmission)o.enable(15);if(y.sheen)o.enable(16);if(y.opaque)o.enable(17);if(y.pointsUvs)o.enable(18);if(y.decodeVideoTexture)o.enable(19);if(y.decodeVideoTextureEmissive)o.enable(20);if(y.alphaToCoverage)o.enable(21);if(y.numLightProbeGrids>0)o.enable(22);if(y.hasPositionAttribute)o.enable(23);p.push(o.mask)}function M(p){let y=d[p.type],C;if(y){let N=Yi[y];C=Ap.clone(N.uniforms)}else C=p.uniforms;return C}function w(p,y){let C=u.get(y);if(C!==void 0)++C.usedTimes;else C=new kv(e,y,p,s),c.push(C),u.set(y,C);return C}function v(p){if(--p.usedTimes===0){let y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function E(p){a.remove(p)}function T(){a.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:M,acquireProgram:w,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:T}}function Hv(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Wv(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Kp(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function jp(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(d){let m=0;if(d.isInstancedMesh)m+=2;if(d.isSkinnedMesh)m+=1;return m}function a(d,m,_,x,f,g){let M=e[t];if(M===void 0)M={id:d.id,object:d,geometry:m,material:_,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:f,group:g},e[t]=M;else M.id=d.id,M.object=d,M.geometry=m,M.material=_,M.materialVariant=o(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=f,M.group=g;return t++,M}function l(d,m,_,x,f,g,M){if(M.reversedDepth===!0)f=-f;let w=a(d,m,_,x,f,g);if(_.transmission>0)i.push(w);else if(_.transparent===!0)s.push(w);else n.push(w)}function c(d,m,_,x,f,g){let M=a(d,m,_,x,f,g);if(_.transmission>0)i.unshift(M);else if(_.transparent===!0)s.unshift(M);else n.unshift(M)}function u(d,m){if(n.length>1)n.sort(d||Wv);if(i.length>1)i.sort(m||Kp);if(s.length>1)s.sort(m||Kp)}function h(){for(let d=t,m=e.length;d<m;d++){let _=e[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Xv(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new jp,e.set(i,[o]);else if(s>=r.length)o=new jp,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function qv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new xt};break;case"SpotLight":n={position:new P,direction:new P,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new xt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":n={color:new xt,position:new P,halfWidth:new P,halfHeight:new P};break}return e[t.id]=n,n}}}function Yv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var $v=0;function Zv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Jv(e){let t=new qv,n=Yv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Vt,o=new Vt;function a(c){let u=0,h=0,d=0,m=0,_=0,x=0,f=0,g=0,M=0,w=0,v=0,E=0,T=0,p=0,y=0,C=0;c.sort(Zv);for(let I=0,V=c.length;I<V;I++){let U=c[I],{color:O,intensity:W,distance:Q}=U,F=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===sr)F=U.shadow.map.texture;else F=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)u+=O.r*W,h+=O.g*W,d+=O.b*W;else if(U.isSunLight){let te=t.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let z=U.shadow,q=n.get(U);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[_]=q,i.sunShadowMap[_]=F;let Ee=z.getViewportCount();for(let Se=0;Se<Ee;Se++)i.sunShadowMatrix[x+Se]=z.getMatrix(Se),i.sunShadowCascade[x+Se]=z._cascadeData[Se];x+=Ee,_++}i.sun[m]=te,m++}else if(U.isDirectionalLight){let te=t.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let z=U.shadow,q=n.get(U);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,i.directionalShadow[f]=q,i.directionalShadowMap[f]=F,i.directionalShadowMatrix[f]=U.shadow.matrix,E++}i.directional[f]=te,f++}else if(U.isSpotLight){let te=t.get(U);te.position.setFromMatrixPosition(U.matrixWorld),te.color.copy(O).multiplyScalar(W),te.distance=Q,te.coneCos=Math.cos(U.angle),te.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),te.decay=U.decay,i.spot[M]=te;let z=U.shadow;if(U.map){if(i.spotLightMap[y]=U.map,y++,z.updateMatrices(U),U.castShadow)C++}if(i.spotLightMatrix[M]=z.matrix,U.castShadow){let q=n.get(U);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,i.spotShadow[M]=q,i.spotShadowMap[M]=F,p++}M++}else if(U.isRectAreaLight){let te=t.get(U);te.color.copy(O).multiplyScalar(W),te.halfWidth.set(U.width*0.5,0,0),te.halfHeight.set(0,U.height*0.5,0),i.rectArea[w]=te,w++}else if(U.isPointLight){let te=t.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),te.distance=U.distance,te.decay=U.decay,U.castShadow){let z=U.shadow,q=n.get(U);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,q.shadowCameraNear=z.camera.near,q.shadowCameraFar=z.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=U.shadow.matrix,T++}i.point[g]=te,g++}else if(U.isHemisphereLight){let te=t.get(U);te.skyColor.copy(U.color).multiplyScalar(W),te.groundColor.copy(U.groundColor).multiplyScalar(W),i.hemi[v]=te,v++}}if(w>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2;else i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let N=i.hash;if(N.sunLength!==m||N.directionalLength!==f||N.pointLength!==g||N.spotLength!==M||N.rectAreaLength!==w||N.hemiLength!==v||N.numSunShadows!==_||N.numDirectionalShadows!==E||N.numPointShadows!==T||N.numSpotShadows!==p||N.numSpotMaps!==y)i.sun.length=m,i.directional.length=f,i.spot.length=M,i.rectArea.length=w,i.point.length=g,i.hemi.length=v,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+y-C,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=C,N.sunLength=m,N.directionalLength=f,N.pointLength=g,N.spotLength=M,N.rectAreaLength=w,N.hemiLength=v,N.numSunShadows=_,N.numDirectionalShadows=E,N.numPointShadows=T,N.numSpotShadows=p,N.numSpotMaps=y,i.version=$v++}function l(c,u){let h=0,d=0,m=0,_=0,x=0,f=0,g=u.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let v=c[M];if(v.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),h++}else if(v.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(v.isSpotLight){let E=i.spot[_];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),_++}else if(v.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(v.width*0.5,0,0),E.halfHeight.set(0,v.height*0.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let E=i.point[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),m++}else if(v.isHemisphereLight){let E=i.hemi[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),f++}}}return{setup:a,setupView:l,state:i}}function Qp(e){let t=new Jv(e),n=[],i=[],s=[];function r(h){u.camera=h,n.length=0,i.length=0,s.length=0}function o(h){if(h.isLightProbeGrid)s.push(h);else n.push(h)}function a(h){i.push(h)}function l(){t.setup(n),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(n,h)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Kv(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;if(o===void 0)a=new Qp(e),t.set(s,[a]);else if(r>=o.length)a=new Qp(e),o.push(a);else a=o[r];return a}function i(){t=new WeakMap}return{get:n,dispose:i}}var jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`,ey=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],ty=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],em=new Vt,Zo=new P,Iu=new P;function ny(e,t,n){let i=new js,s=new he,r=new he,o=new en,a=new pu,l=new mu,c={},u=n.maxTextureSize,h={[qr]:Un,[Un]:qr,[hi]:hi},d=new ls({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:jv,fragmentShader:Qv}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new Zn;_.setAttribute("position",new zi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let x=new ln(_,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uo;let g=this.type;this.render=function(T,p,y){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(T.length===0)return;if(this.type===Xa)nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Uo;let C=e.getRenderTarget(),N=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),V=e.state;if(V.setBlending(er),V.buffers.depth.getReversed()===!0)V.buffers.color.setClear(0,0,0,0);else V.buffers.color.setClear(1,1,1,1);V.buffers.depth.setTest(!0),V.setScissorTest(!1);let U=g!==this.type;if(U)p.traverse(function(O){if(O.material)if(Array.isArray(O.material))O.material.forEach((W)=>W.needsUpdate=!0);else O.material.needsUpdate=!0});for(let O=0,W=T.length;O<W;O++){let Q=T[O],F=Q.shadow;if(F===void 0){nt("WebGLShadowMap:",Q,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let te=F.getFrameExtents();if(s.multiply(te),r.copy(F.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/te.x),s.x=r.x*te.x,F.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/te.y),s.y=r.y*te.y,F.mapSize.y=r.y}let z=e.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||U===!0){if(F.map!==null){if(F.map.depthTexture!==null)F.map.depthTexture.dispose(),F.map.depthTexture=null;F.map.dispose()}if(this.type===Xr){if(Q.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new di(s.x,s.y,{format:sr,type:Wi,minFilter:ui,magFilter:ui,generateMipmaps:!1}),F.map.texture.name=Q.name+".shadowMap",F.map.depthTexture=new Ms(s.x,s.y,Hi),F.map.depthTexture.name=Q.name+".shadowMapDepth",F.map.depthTexture.format=ir,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ii,F.map.depthTexture.magFilter=ii}else{if(Q.isPointLight)F.map=new Cl(s.x),F.map.depthTexture=new hl(s.x,Ss);else F.map=new di(s.x,s.y),F.map.depthTexture=new Ms(s.x,s.y,Ss);if(F.map.depthTexture.name=Q.name+".shadowMap",F.map.depthTexture.format=ir,this.type===Uo)F.map.depthTexture.compareFunction=z?Jh:Zh,F.map.depthTexture.minFilter=ui,F.map.depthTexture.magFilter=ui;else F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ii,F.map.depthTexture.magFilter=ii}F.camera.updateProjectionMatrix()}if(F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y))F.map.setSize(s.x,s.y);let q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();if(Q.isPointLight!==!0)F.updateMatrices(Q,y);let Ee=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:y.layers;for(let Se=0;Se<q;Se++){let K=F.getCamera(Se);if(Q.isPointLight){let{camera:le,matrix:Ne}=F,ce=Q.distance||le.far;if(ce!==le.far)le.far=ce,le.updateProjectionMatrix();Zo.setFromMatrixPosition(Q.matrixWorld),le.position.copy(Zo),Iu.copy(le.position),Iu.add(ey[Se]),le.up.copy(ty[Se]),le.lookAt(Iu),le.updateMatrixWorld(),Ne.makeTranslation(-Zo.x,-Zo.y,-Zo.z),em.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),F._frustum.setFromProjectionMatrix(em,le.coordinateSystem,le.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)e.setRenderTarget(F.map,Se),e.clear();else{if(Se===0)e.setRenderTarget(F.map),e.clear();let le=F.getViewport(Se);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),V.viewport(o)}i=F.getFrustum(Se),v(p,y,K,Q,Ee,this.type)}if(F.isPointLightShadow!==!0&&this.type===Xr)M(F,y);F.needsUpdate=!1}g=this.type,f.needsUpdate=!1,e.setRenderTarget(C,N,I)};function M(T,p){let y=t.update(x);if(d.defines.VSM_SAMPLES!==T.blurSamples)d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new di(s.x,s.y,{format:sr,type:Wi});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(p,null,y,d,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(p,null,y,m,x,null)}function w(T,p,y,C){let N=null,I=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)N=I;else if(N=y.isPointLight===!0?l:a,e.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let V=N.uuid,U=p.uuid,O=c[V];if(O===void 0)O={},c[V]=O;let W=O[U];if(W===void 0)W=N.clone(),O[U]=W,p.addEventListener("dispose",E);N=W}if(N.visible=p.visible,N.wireframe=p.wireframe,C===Xr)N.side=p.shadowSide!==null?p.shadowSide:p.side;else N.side=p.shadowSide!==null?p.shadowSide:h[p.side];if(N.alphaMap=p.alphaMap,N.alphaTest=p.alphaToCoverage===!0?0.5:p.alphaTest,N.map=p.map,N.clipShadows=p.clipShadows,N.clippingPlanes=p.clippingPlanes,N.clipIntersection=p.clipIntersection,N.displacementMap=p.displacementMap,N.displacementScale=p.displacementScale,N.displacementBias=p.displacementBias,N.wireframeLinewidth=p.wireframeLinewidth,N.linewidth=p.linewidth,y.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let V=e.properties.get(N);V.light=y}return N}function v(T,p,y,C,N,I){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&I===Xr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let O=t.update(T),W=T.material;if(Array.isArray(W)){let Q=O.groups;for(let F=0,te=Q.length;F<te;F++){let z=Q[F],q=W[z.materialIndex];if(q&&q.visible){let Ee=w(T,q,C,I);T.onBeforeShadow(e,T,p,y,O,Ee,z),e.renderBufferDirect(y,null,O,Ee,T,z),T.onAfterShadow(e,T,p,y,O,Ee,z)}}}else if(W.visible){let Q=w(T,W,C,I);T.onBeforeShadow(e,T,p,y,O,Q,null),e.renderBufferDirect(y,null,O,Q,T,null),T.onAfterShadow(e,T,p,y,O,Q,null)}}}let U=T.children;for(let O=0,W=U.length;O<W;O++)v(U[O],p,y,C,N,I)}function E(T){T.target.removeEventListener("dispose",E);for(let y in c){let C=c[y],N=T.target.uuid;if(N in C)C[N].dispose(),delete C[N]}}}function iy(e,t){function n(){let R=!1,J=new en,ie=null,pe=new en(0,0,0,0);return{setMask:function(Re){if(ie!==Re&&!R)e.colorMask(Re,Re,Re,Re),ie=Re},setLocked:function(Re){R=Re},setClear:function(Re,Ie,Ue,ge,ft){if(ft===!0)Re*=ge,Ie*=ge,Ue*=ge;if(J.set(Re,Ie,Ue,ge),pe.equals(J)===!1)e.clearColor(Re,Ie,Ue,ge),pe.copy(J)},reset:function(){R=!1,ie=null,pe.set(-1,0,0,0)}}}function i(){let R=!1,J=!1,ie=null,pe=null,Re=null;return{setReversed:function(Ie){if(J!==Ie){let Ue=t.get("EXT_clip_control");if(Ie)Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT);else Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);J=Ie;let ge=Re;Re=null,this.setClear(ge)}},getReversed:function(){return J},setTest:function(Ie){if(Ie)de(e.DEPTH_TEST);else Qe(e.DEPTH_TEST)},setMask:function(Ie){if(ie!==Ie&&!R)e.depthMask(Ie),ie=Ie},setFunc:function(Ie){if(J)Ie=bp[Ie];if(pe!==Ie){switch(Ie){case Hf:e.depthFunc(e.NEVER);break;case Wf:e.depthFunc(e.ALWAYS);break;case Xf:e.depthFunc(e.LESS);break;case nh:e.depthFunc(e.LEQUAL);break;case qf:e.depthFunc(e.EQUAL);break;case Yf:e.depthFunc(e.GEQUAL);break;case $f:e.depthFunc(e.GREATER);break;case Zf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pe=Ie}},setLocked:function(Ie){R=Ie},setClear:function(Ie){if(Re!==Ie){if(Re=Ie,J)Ie=1-Ie;e.clearDepth(Ie)}},reset:function(){R=!1,ie=null,pe=null,Re=null,J=!1}}}function s(){let R=!1,J=null,ie=null,pe=null,Re=null,Ie=null,Ue=null,ge=null,ft=null;return{setTest:function(qe){if(!R)if(qe)de(e.STENCIL_TEST);else Qe(e.STENCIL_TEST)},setMask:function(qe){if(J!==qe&&!R)e.stencilMask(qe),J=qe},setFunc:function(qe,Ce,St){if(ie!==qe||pe!==Ce||Re!==St)e.stencilFunc(qe,Ce,St),ie=qe,pe=Ce,Re=St},setOp:function(qe,Ce,St){if(Ie!==qe||Ue!==Ce||ge!==St)e.stencilOp(qe,Ce,St),Ie=qe,Ue=Ce,ge=St},setLocked:function(qe){R=qe},setClear:function(qe){if(ft!==qe)e.clearStencil(qe),ft=qe},reset:function(){R=!1,J=null,ie=null,pe=null,Re=null,Ie=null,Ue=null,ge=null,ft=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,u={},h={},d={},m=new WeakMap,_=[],x=null,f=!1,g=null,M=null,w=null,v=null,E=null,T=null,p=null,y=new xt(0,0,0),C=0,N=!1,I=null,V=null,U=null,O=null,W=null,Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,te=0,z=e.getParameter(e.VERSION);if(z.indexOf("WebGL")!==-1)te=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=te>=1;else if(z.indexOf("OpenGL ES")!==-1)te=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=te>=2;let q=null,Ee={},Se=e.getParameter(e.SCISSOR_BOX),K=e.getParameter(e.VIEWPORT),le=new en().fromArray(Se),Ne=new en().fromArray(K);function ce(R,J,ie,pe){let Re=new Uint8Array(4),Ie=e.createTexture();e.bindTexture(R,Ie),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ue=0;Ue<ie;Ue++)if(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texImage3D(J,0,e.RGBA,1,1,pe,0,e.RGBA,e.UNSIGNED_BYTE,Re);else e.texImage2D(J+Ue,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Re);return Ie}let ue={};ue[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(e.DEPTH_TEST),o.setFunc(nh),We(!1),Xe(jc),de(e.CULL_FACE),we(er);function de(R){if(u[R]!==!0)e.enable(R),u[R]=!0}function Qe(R){if(u[R]!==!1)e.disable(R),u[R]=!1}function Ge(R,J){if(R===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===J&&d[e.READ_FRAMEBUFFER]===J)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,J),d[e.DRAW_FRAMEBUFFER]=J,d[e.READ_FRAMEBUFFER]=J,!0}if(d[R]===J)return!1;return e.bindFramebuffer(R,J),d[R]=J,!0}function Fe(R){if(R===e.FRAMEBUFFER)R=e.DRAW_FRAMEBUFFER;return d[R]||null}function Ze(R,J){let ie=_,pe=!1;if(R){if(ie=m.get(J),ie===void 0)ie=[],m.set(J,ie);let Re=R.textures;if(ie.length!==Re.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let Ie=0,Ue=Re.length;Ie<Ue;Ie++)ie[Ie]=e.COLOR_ATTACHMENT0+Ie;ie.length=Re.length,pe=!0}}else if(ie[0]!==e.BACK)ie[0]=e.BACK,pe=!0;if(pe)e.drawBuffers(ie)}function ee(R){if(x!==R)return e.useProgram(R),x=R,!0;return!1}let ae={[Yr]:e.FUNC_ADD,[Mf]:e.FUNC_SUBTRACT,[Tf]:e.FUNC_REVERSE_SUBTRACT};ae[Ef]=e.MIN,ae[Af]=e.MAX;let fe={[Rf]:e.ZERO,[Cf]:e.ONE,[Pf]:e.SRC_COLOR,[Df]:e.SRC_ALPHA,[Bf]:e.SRC_ALPHA_SATURATE,[Of]:e.DST_COLOR,[Nf]:e.DST_ALPHA,[If]:e.ONE_MINUS_SRC_COLOR,[Lf]:e.ONE_MINUS_SRC_ALPHA,[Ff]:e.ONE_MINUS_DST_COLOR,[Uf]:e.ONE_MINUS_DST_ALPHA,[kf]:e.CONSTANT_COLOR,[zf]:e.ONE_MINUS_CONSTANT_COLOR,[Gf]:e.CONSTANT_ALPHA,[Vf]:e.ONE_MINUS_CONSTANT_ALPHA};function we(R,J,ie,pe,Re,Ie,Ue,ge,ft,qe){if(R===er){if(f===!0)Qe(e.BLEND),f=!1;return}if(f===!1)de(e.BLEND),f=!0;if(R!==wf){if(R!==g||qe!==N){if(M!==Yr||E!==Yr)e.blendEquation(e.FUNC_ADD),M=Yr,E=Yr;if(qe)switch(R){case Oo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Qc:e.blendFunc(e.ONE,e.ONE);break;case eh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case th:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:tt("WebGLState: Invalid blending: ",R);break}else switch(R){case Oo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Qc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case eh:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",R);break}w=null,v=null,T=null,p=null,y.set(0,0,0),C=0,g=R,N=qe}return}if(Re=Re||J,Ie=Ie||ie,Ue=Ue||pe,J!==M||Re!==E)e.blendEquationSeparate(ae[J],ae[Re]),M=J,E=Re;if(ie!==w||pe!==v||Ie!==T||Ue!==p)e.blendFuncSeparate(fe[ie],fe[pe],fe[Ie],fe[Ue]),w=ie,v=pe,T=Ie,p=Ue;if(ge.equals(y)===!1||ft!==C)e.blendColor(ge.r,ge.g,ge.b,ft),y.copy(ge),C=ft;g=R,N=!1}function Ae(R,J){R.side===hi?Qe(e.CULL_FACE):de(e.CULL_FACE);let ie=R.side===Un;if(J)ie=!ie;We(ie),R.blending===Oo&&R.transparent===!1?we(er):we(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let pe=R.stencilWrite;if(a.setTest(pe),pe)a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);yt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?de(e.SAMPLE_ALPHA_TO_COVERAGE):Qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function We(R){if(I!==R){if(R)e.frontFace(e.CW);else e.frontFace(e.CCW);I=R}}function Xe(R){if(R!==yf){if(de(e.CULL_FACE),R!==V)if(R===jc)e.cullFace(e.BACK);else if(R===Sf)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Qe(e.CULL_FACE);V=R}function _t(R){if(R!==U){if(F)e.lineWidth(R);U=R}}function yt(R,J,ie){if(R){if(de(e.POLYGON_OFFSET_FILL),O!==J||W!==ie){if(O=J,W=ie,o.getReversed())J=-J,ie=-ie;e.polygonOffset(J,ie)}}else Qe(e.POLYGON_OFFSET_FILL)}function Dt(R){if(R)de(e.SCISSOR_TEST);else Qe(e.SCISSOR_TEST)}function L(R){if(R===void 0)R=e.TEXTURE0+Q-1;if(q!==R)e.activeTexture(R),q=R}function _n(R,J,ie){if(ie===void 0)if(q===null)ie=e.TEXTURE0+Q-1;else ie=q;let pe=Ee[ie];if(pe===void 0)pe={type:void 0,texture:void 0},Ee[ie]=pe;if(pe.type!==R||pe.texture!==J){if(q!==ie)e.activeTexture(ie),q=ie;e.bindTexture(R,J||ue[R]),pe.type=R,pe.texture=J}}function dt(){let R=Ee[q];if(R!==void 0&&R.type!==void 0)e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function un(){try{e.compressedTexImage2D(...arguments)}catch(R){tt("WebGLState:",R)}}function be(){try{e.compressedTexImage3D(...arguments)}catch(R){tt("WebGLState:",R)}}function Ft(){try{e.texSubImage2D(...arguments)}catch(R){tt("WebGLState:",R)}}function et(){try{e.texSubImage3D(...arguments)}catch(R){tt("WebGLState:",R)}}function rt(){try{e.compressedTexSubImage2D(...arguments)}catch(R){tt("WebGLState:",R)}}function bn(){try{e.compressedTexSubImage3D(...arguments)}catch(R){tt("WebGLState:",R)}}function A(){try{e.texStorage2D(...arguments)}catch(R){tt("WebGLState:",R)}}function b(){try{e.texStorage3D(...arguments)}catch(R){tt("WebGLState:",R)}}function k(){try{e.texImage2D(...arguments)}catch(R){tt("WebGLState:",R)}}function se(){try{e.texImage3D(...arguments)}catch(R){tt("WebGLState:",R)}}function ne(R){if(h[R]!==void 0)return h[R];else return e.getParameter(R)}function me(R,J){if(h[R]!==J)e.pixelStorei(R,J),h[R]=J}function xe(R){if(le.equals(R)===!1)e.scissor(R.x,R.y,R.z,R.w),le.copy(R)}function Z(R){if(Ne.equals(R)===!1)e.viewport(R.x,R.y,R.z,R.w),Ne.copy(R)}function j(R,J){let ie=c.get(J);if(ie===void 0)ie=new WeakMap,c.set(J,ie);let pe=ie.get(R);if(pe===void 0)pe=e.getUniformBlockIndex(J,R.name),e.uniformBlockBinding(J,pe,pe),ie.set(R,pe)}function _e(R,J,ie){let Re=c.get(J).get(R);if(l[Re]!==ie)e.bindBufferBase(e.UNIFORM_BUFFER,Re,ie),l[Re]=ie}function Je(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,Ee={},d={},l={},m=new WeakMap,_=[],x=null,f=!1,g=null,M=null,w=null,v=null,E=null,T=null,p=null,y=new xt(0,0,0),C=0,N=!1,I=null,V=null,U=null,O=null,W=null,le.set(0,0,e.canvas.width,e.canvas.height),Ne.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Qe,bindFramebuffer:Ge,getBoundFramebuffer:Fe,drawBuffers:Ze,useProgram:ee,setBlending:we,setMaterial:Ae,setFlipSided:We,setCullFace:Xe,setLineWidth:_t,setPolygonOffset:yt,setScissorTest:Dt,activeTexture:L,bindTexture:_n,unbindTexture:dt,compressedTexImage2D:un,compressedTexImage3D:be,texImage2D:k,texImage3D:se,pixelStorei:me,getParameter:ne,updateUBOMapping:j,uniformBlockBinding:_e,texStorage2D:A,texStorage3D:b,texSubImage2D:Ft,texSubImage3D:et,compressedTexSubImage2D:rt,compressedTexSubImage3D:bn,scissor:xe,viewport:Z,reset:Je}}function sy(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,u=new WeakMap,h=new Set,d,m=new WeakMap,_=new Set,x=new FinalizationRegistry((A)=>_.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function g(A,b){return f?new OffscreenCanvas(A,b):Po("canvas")}function M(A,b,k){let se=1,ne=bn(A);if(ne.width>k||ne.height>k)se=k/Math.max(ne.width,ne.height);if(se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let me=Math.floor(se*ne.width),xe=Math.floor(se*ne.height);if(d===void 0)d=g(me,xe);let Z=b?g(me,xe):d;return Z.width=me,Z.height=xe,Z.getContext("2d").drawImage(A,0,0,me,xe),nt("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+me+"x"+xe+")."),Z}else{if("data"in A)nt("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+").");return A}return A}function w(A){if(A.type===Hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function v(A){e.generateMipmap(A)}function E(A){if(A.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function T(A,b,k,se,ne,me=!1){if(A!==null){if(e[A]!==void 0)return e[A];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let xe;if(se){if(xe=t.get("EXT_texture_norm16"),!xe)nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Z=b;if(b===e.RED){if(k===e.FLOAT)Z=e.R32F;if(k===e.HALF_FLOAT)Z=e.R16F;if(k===e.UNSIGNED_BYTE)Z=e.R8;if(k===e.UNSIGNED_SHORT&&xe)Z=xe.R16_EXT;if(k===e.SHORT&&xe)Z=xe.R16_SNORM_EXT}if(b===e.RED_INTEGER){if(k===e.UNSIGNED_BYTE)Z=e.R8UI;if(k===e.UNSIGNED_SHORT)Z=e.R16UI;if(k===e.UNSIGNED_INT)Z=e.R32UI;if(k===e.BYTE)Z=e.R8I;if(k===e.SHORT)Z=e.R16I;if(k===e.INT)Z=e.R32I}if(b===e.RG){if(k===e.FLOAT)Z=e.RG32F;if(k===e.HALF_FLOAT)Z=e.RG16F;if(k===e.UNSIGNED_BYTE)Z=e.RG8;if(k===e.UNSIGNED_SHORT&&xe)Z=xe.RG16_EXT;if(k===e.SHORT&&xe)Z=xe.RG16_SNORM_EXT}if(b===e.RG_INTEGER){if(k===e.UNSIGNED_BYTE)Z=e.RG8UI;if(k===e.UNSIGNED_SHORT)Z=e.RG16UI;if(k===e.UNSIGNED_INT)Z=e.RG32UI;if(k===e.BYTE)Z=e.RG8I;if(k===e.SHORT)Z=e.RG16I;if(k===e.INT)Z=e.RG32I}if(b===e.RGB_INTEGER){if(k===e.UNSIGNED_BYTE)Z=e.RGB8UI;if(k===e.UNSIGNED_SHORT)Z=e.RGB16UI;if(k===e.UNSIGNED_INT)Z=e.RGB32UI;if(k===e.BYTE)Z=e.RGB8I;if(k===e.SHORT)Z=e.RGB16I;if(k===e.INT)Z=e.RGB32I}if(b===e.RGBA_INTEGER){if(k===e.UNSIGNED_BYTE)Z=e.RGBA8UI;if(k===e.UNSIGNED_SHORT)Z=e.RGBA16UI;if(k===e.UNSIGNED_INT)Z=e.RGBA32UI;if(k===e.BYTE)Z=e.RGBA8I;if(k===e.SHORT)Z=e.RGBA16I;if(k===e.INT)Z=e.RGBA32I}if(b===e.RGB){if(k===e.UNSIGNED_SHORT&&xe)Z=xe.RGB16_EXT;if(k===e.SHORT&&xe)Z=xe.RGB16_SNORM_EXT;if(k===e.UNSIGNED_INT_5_9_9_9_REV)Z=e.RGB9_E5;if(k===e.UNSIGNED_INT_10F_11F_11F_REV)Z=e.R11F_G11F_B10F}if(b===e.RGBA){let j=me?$h:Tt.getTransfer(ne);if(k===e.FLOAT)Z=e.RGBA32F;if(k===e.HALF_FLOAT)Z=e.RGBA16F;if(k===e.UNSIGNED_BYTE)Z=j===$t?e.SRGB8_ALPHA8:e.RGBA8;if(k===e.UNSIGNED_SHORT&&xe)Z=xe.RGBA16_EXT;if(k===e.SHORT&&xe)Z=xe.RGBA16_SNORM_EXT;if(k===e.UNSIGNED_SHORT_4_4_4_4)Z=e.RGBA4;if(k===e.UNSIGNED_SHORT_5_5_5_1)Z=e.RGB5_A1}if(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)t.get("EXT_color_buffer_float");return Z}function p(A,b){let k;if(A){if(b===null||b===Ss||b===nr)k=e.DEPTH24_STENCIL8;else if(b===Hi)k=e.DEPTH32F_STENCIL8;else if(b===zo)k=e.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===Ss||b===nr)k=e.DEPTH_COMPONENT24;else if(b===Hi)k=e.DEPTH_COMPONENT32F;else if(b===zo)k=e.DEPTH_COMPONENT16;return k}function y(A,b){if(w(A)===!0||A.isFramebufferTexture&&A.minFilter!==ii&&A.minFilter!==ui)return Math.log2(Math.max(b.width,b.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return b.mipmaps.length;else return 1}function C(A){let b=new WeakRef(A);i.get(A).__ref=b,_.add(b),x.register(A,b,b)}function N(A){let b=i.get(A).__ref;if(b===void 0)return;_.delete(b),x.unregister(b)}function I(A){U(A.target)}function V(A){O(A.target)}function U(A){if(A.removeEventListener("dispose",I),N(A),Q(A),A.isVideoTexture)u.delete(A);if(A.isHTMLTexture)h.delete(A)}function O(A){A.removeEventListener("dispose",V),N(A),te(A)}function W(){for(let A of _){let b=A.deref();if(b===void 0)continue;if(b.isRenderTarget===!0)O(b);else U(b)}_.clear(),h.clear()}function Q(A){let b=i.get(A);if(b.__webglInit===void 0)return;let k=A.source,se=m.get(k);if(se){let ne=se[b.__cacheKey];if(ne.usedTimes--,ne.usedTimes===0)F(A);if(Object.keys(se).length===0)m.delete(k)}i.remove(A)}function F(A){let b=i.get(A);e.deleteTexture(b.__webglTexture);let k=A.source,se=m.get(k);delete se[b.__cacheKey],o.memory.textures--}function te(A){let b=i.get(A);if(b.__depthDisposeCallback)b.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A)U(k);if(A.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let me=0;me<b.__webglFramebuffer[ne].length;me++)e.deleteFramebuffer(b.__webglFramebuffer[ne][me]);else e.deleteFramebuffer(b.__webglFramebuffer[ne]);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)e.deleteFramebuffer(b.__webglFramebuffer[ne]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)e.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)if(b.__webglColorRenderbuffer[ne])e.deleteRenderbuffer(b.__webglColorRenderbuffer[ne])}if(b.__webglDepthRenderbuffer)e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let se=A.textures;for(let ne=0,me=se.length;ne<me;ne++){let xe=i.get(se[ne]);if(xe.__webglTexture)e.deleteTexture(xe.__webglTexture),o.memory.textures--;i.remove(se[ne])}i.remove(A)}let z=0;function q(){z=0}function Ee(){return z}function Se(A){z=A}function K(){let A=z;if(A>=s.maxTextures)nt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return z+=1,A}function le(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function Ne(A,b){let k=i.get(A);if(A.isVideoTexture)et(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let se=A.image;if(se===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(k,A,b);return}}else if(A.isExternalTexture)k.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+b)}function ce(A,b){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){we(k,A,b);return}else if(A.isExternalTexture)k.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+b)}function ue(A,b){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){we(k,A,b);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+b)}function de(A,b){let k=i.get(A);if(A.version>0&&k.__version!==A.version){Ae(k,A,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+b)}let Qe={[Qf]:e.REPEAT,[qa]:e.CLAMP_TO_EDGE,[ep]:e.MIRRORED_REPEAT},Ge={[ii]:e.NEAREST,[Ya]:e.NEAREST_MIPMAP_NEAREST,[ch]:e.NEAREST_MIPMAP_LINEAR,[ui]:e.LINEAR,[tp]:e.LINEAR_MIPMAP_NEAREST,[$r]:e.LINEAR_MIPMAP_LINEAR},Fe={[hp]:e.NEVER,[Kh]:e.ALWAYS,[up]:e.LESS,[Zh]:e.LEQUAL,[dp]:e.EQUAL,[Jh]:e.GEQUAL,[fp]:e.GREATER,[pp]:e.NOTEQUAL};function Ze(A,b){let{magFilter:k,minFilter:se}=b;if(b.type===Hi&&b.format!==ir&&b.format!==os&&t.has("OES_texture_float_linear")===!1){if(k!==ii||se!==ii&&se!==Ya)ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");k=ii,se=se!==ii&&se!==ui&&b.mipmaps.length>0?Ya:ii}if(e.texParameteri(A,e.TEXTURE_WRAP_S,Qe[b.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,Qe[b.wrapT]),A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)e.texParameteri(A,e.TEXTURE_WRAP_R,Qe[b.wrapR]);if(e.texParameteri(A,e.TEXTURE_MAG_FILTER,Ge[k]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,Ge[se]),b.compareFunction)e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,Fe[b.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ii)return;if(b.minFilter!==ch&&b.minFilter!==$r)return;if(b.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let ne=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ee(A,b){let k=!1;if(A.__webglInit===void 0)A.__webglInit=!0,b.addEventListener("dispose",I),C(b);let se=b.source,ne=m.get(se);if(ne===void 0)ne={},m.set(se,ne);let me=le(b);if(me!==A.__cacheKey){if(ne[me]===void 0)ne[me]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,k=!0;ne[me].usedTimes++;let xe=ne[A.__cacheKey];if(xe!==void 0){if(ne[A.__cacheKey].usedTimes--,xe.usedTimes===0)F(b)}A.__cacheKey=me,A.__webglTexture=ne[me].texture}return k}function ae(A,b,k){return Math.floor(Math.floor(A/k)/b)}function fe(A,b,k,se){let me=A.updateRanges;if(me.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,k,se,b.data);else{me.sort((Je,R)=>Je.start-R.start);let xe=0;for(let Je=1;Je<me.length;Je++){let R=me[xe],J=me[Je],ie=R.start+R.count,pe=ae(J.start,b.width,4),Re=ae(R.start,b.width,4);if(J.start<=ie+1&&pe===Re&&ae(J.start+J.count-1,b.width,4)===pe)R.count=Math.max(R.count,J.start+J.count-R.start);else++xe,me[xe]=J}me.length=xe+1;let Z=n.getParameter(e.UNPACK_ROW_LENGTH),j=n.getParameter(e.UNPACK_SKIP_PIXELS),_e=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let Je=0,R=me.length;Je<R;Je++){let J=me[Je],ie=Math.floor(J.start/4),pe=Math.ceil(J.count/4),Re=ie%b.width,Ie=Math.floor(ie/b.width),Ue=pe,ge=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ie),n.texSubImage2D(e.TEXTURE_2D,0,Re,Ie,Ue,1,k,se,b.data)}A.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Z),n.pixelStorei(e.UNPACK_SKIP_PIXELS,j),n.pixelStorei(e.UNPACK_SKIP_ROWS,_e)}}function we(A,b,k){let se=e.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)se=e.TEXTURE_2D_ARRAY;if(b.isData3DTexture)se=e.TEXTURE_3D;let ne=ee(A,b),me=b.source;n.bindTexture(se,A.__webglTexture,e.TEXTURE0+k);let xe=i.get(me);if(me.version!==xe.__version||ne===!0){if(n.activeTexture(e.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ge=Tt.getPrimaries(Tt.workingColorSpace),ft=b.colorSpace===rr?null:Tt.getPrimaries(b.colorSpace),qe=b.colorSpace===rr||ge===ft?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let j=M(b.image,!1,s.maxTextureSize);j=rt(b,j);let _e=r.convert(b.format,b.colorSpace),Je=r.convert(b.type),R=T(b.internalFormat,_e,Je,b.normalized,b.colorSpace,b.isVideoTexture);Ze(se,b);let J,ie=b.mipmaps,pe=b.isVideoTexture!==!0,Re=xe.__version===void 0||ne===!0,Ie=me.dataReady,Ue=y(b,j);if(b.isDepthTexture){if(R=p(b.format===os,b.type),Re)if(pe)n.texStorage2D(e.TEXTURE_2D,1,R,j.width,j.height);else n.texImage2D(e.TEXTURE_2D,0,R,j.width,j.height,0,_e,Je,null)}else if(b.isDataTexture)if(ie.length>0){if(pe&&Re)n.texStorage2D(e.TEXTURE_2D,Ue,R,ie[0].width,ie[0].height);for(let ge=0,ft=ie.length;ge<ft;ge++)if(J=ie[ge],pe){if(Ie)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,J.width,J.height,_e,Je,J.data)}else n.texImage2D(e.TEXTURE_2D,ge,R,J.width,J.height,0,_e,Je,J.data);b.generateMipmaps=!1}else if(pe){if(Re)n.texStorage2D(e.TEXTURE_2D,Ue,R,j.width,j.height);if(Ie)fe(b,j,_e,Je)}else n.texImage2D(e.TEXTURE_2D,0,R,j.width,j.height,0,_e,Je,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(pe&&Re)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ue,R,ie[0].width,ie[0].height,j.depth);for(let ge=0,ft=ie.length;ge<ft;ge++)if(J=ie[ge],b.format!==rs)if(_e!==null)if(pe){if(Ie)if(b.layerUpdates.size>0){let qe=Cu(J.width,J.height,b.format,b.type);for(let Ce of b.layerUpdates){let St=J.data.subarray(Ce*qe/J.data.BYTES_PER_ELEMENT,(Ce+1)*qe/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,Ce,J.width,J.height,1,_e,St)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,J.width,J.height,j.depth,_e,J.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ge,R,J.width,J.height,j.depth,0,J.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pe){if(Ie)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,J.width,J.height,j.depth,_e,Je,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ge,R,J.width,J.height,j.depth,0,_e,Je,J.data);if(b.layerUpdates.size>0)b.clearLayerUpdates()}else{if(pe&&Re)n.texStorage2D(e.TEXTURE_2D,Ue,R,ie[0].width,ie[0].height);for(let ge=0,ft=ie.length;ge<ft;ge++)if(J=ie[ge],b.format!==rs)if(_e!==null)if(pe){if(Ie)n.compressedTexSubImage2D(e.TEXTURE_2D,ge,0,0,J.width,J.height,_e,J.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ge,R,J.width,J.height,0,J.data);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pe){if(Ie)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,J.width,J.height,_e,Je,J.data)}else n.texImage2D(e.TEXTURE_2D,ge,R,J.width,J.height,0,_e,Je,J.data)}else if(b.isDataArrayTexture)if(pe){if(Re)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ue,R,j.width,j.height,j.depth);if(Ie)if(b.layerUpdates.size>0){let ge=Cu(j.width,j.height,b.format,b.type);for(let ft of b.layerUpdates){let qe=j.data.subarray(ft*ge/j.data.BYTES_PER_ELEMENT,(ft+1)*ge/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ft,j.width,j.height,1,_e,Je,qe)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,_e,Je,j.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,R,j.width,j.height,j.depth,0,_e,Je,j.data);else if(b.isData3DTexture)if(pe){if(Re)n.texStorage3D(e.TEXTURE_3D,Ue,R,j.width,j.height,j.depth);if(Ie)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,_e,Je,j.data)}else n.texImage3D(e.TEXTURE_3D,0,R,j.width,j.height,j.depth,0,_e,Je,j.data);else if(b.isFramebufferTexture){if(Re)if(pe)n.texStorage2D(e.TEXTURE_2D,Ue,R,j.width,j.height);else{let ge=j.width,ft=j.height;for(let qe=0;qe<Ue;qe++)n.texImage2D(e.TEXTURE_2D,qe,R,ge,ft,0,_e,Je,null),ge>>=1,ft>>=1}}else if(b.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let ge=e.canvas;if(ge.getAttribute("content")!=="drawable")ge.setAttribute("content","drawable");if(!j.hasAttribute("drawable"))j.setAttribute("drawable","");if(j.parentNode!==ge){ge.appendChild(j),h.add(b),ge.onpaint=(St)=>{let pn=St.changedElements;for(let ai of h)if(pn.includes(ai.image))ai.needsUpdate=!0},ge.requestPaint();return}let ft;try{ft=ge.getElementImageDefaultSize(j)}catch(St){if(St.name!=="InvalidStateError")throw St;ge.requestPaint();return}let qe=Math.ceil(ft.width),Ce=Math.ceil(ft.height);if(qe===0||Ce===0)return;if(Re||A.__width!==qe||A.__height!==Ce)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,qe,Ce,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=qe,A.__height=Ce;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,j,{width:qe,height:Ce}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ie.length>0){if(pe&&Re){let ge=bn(ie[0]);n.texStorage2D(e.TEXTURE_2D,Ue,R,ge.width,ge.height)}for(let ge=0,ft=ie.length;ge<ft;ge++)if(J=ie[ge],pe){if(Ie)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,_e,Je,J)}else n.texImage2D(e.TEXTURE_2D,ge,R,_e,Je,J);b.generateMipmaps=!1}else if(pe){if(Re){let ge=bn(j);n.texStorage2D(e.TEXTURE_2D,Ue,R,ge.width,ge.height)}if(Ie)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_e,Je,j)}else n.texImage2D(e.TEXTURE_2D,0,R,_e,Je,j);if(w(b)&&b.mipmapsAutoUpdate===!0)v(se);if(xe.__version=me.version,b.onUpdate)b.onUpdate(b)}A.__version=b.version}function Ae(A,b,k){if(b.image.length!==6)return;let se=ee(A,b),ne=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+k);let me=i.get(ne);if(ne.version!==me.__version||se===!0){n.activeTexture(e.TEXTURE0+k);let xe=Tt.getPrimaries(Tt.workingColorSpace),Z=b.colorSpace===rr?null:Tt.getPrimaries(b.colorSpace),j=b.colorSpace===rr||xe===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let _e=b.isCompressedTexture||b.image[0].isCompressedTexture,Je=b.image[0]&&b.image[0].isDataTexture,R=[];for(let Ce=0;Ce<6;Ce++){if(!_e&&!Je)R[Ce]=M(b.image[Ce],!0,s.maxCubemapSize);else R[Ce]=Je?b.image[Ce].image:b.image[Ce];R[Ce]=rt(b,R[Ce])}let J=R[0],ie=r.convert(b.format,b.colorSpace),pe=r.convert(b.type),Re=T(b.internalFormat,ie,pe,b.normalized,b.colorSpace),Ie=b.isVideoTexture!==!0,Ue=me.__version===void 0||se===!0,ge=ne.dataReady,ft=y(b,J);Ze(e.TEXTURE_CUBE_MAP,b);let qe;if(b.isDepthTexture){if(Re=p(b.format===os,b.type),Ue)if(Ie)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Re,J.width,J.height);else for(let Ce=0;Ce<6;Ce++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Re,J.width,J.height,0,ie,pe,null)}else if(_e){if(Ie&&Ue)n.texStorage2D(e.TEXTURE_CUBE_MAP,ft,Re,J.width,J.height);for(let Ce=0;Ce<6;Ce++){qe=R[Ce].mipmaps;for(let St=0;St<qe.length;St++){let pn=qe[St];if(b.format!==rs)if(ie!==null)if(Ie){if(ge)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St,0,0,pn.width,pn.height,ie,pn.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St,Re,pn.width,pn.height,0,pn.data);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ie){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St,0,0,pn.width,pn.height,ie,pe,pn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St,Re,pn.width,pn.height,0,ie,pe,pn.data)}}}else{if(qe=b.mipmaps,Ie&&Ue){if(qe.length>0)ft++;let Ce=bn(R[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ft,Re,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Je){if(Ie){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,R[Ce].width,R[Ce].height,ie,pe,R[Ce].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Re,R[Ce].width,R[Ce].height,0,ie,pe,R[Ce].data);for(let St=0;St<qe.length;St++){let ai=qe[St].image[Ce].image;if(Ie){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St+1,0,0,ai.width,ai.height,ie,pe,ai.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St+1,Re,ai.width,ai.height,0,ie,pe,ai.data)}}else{if(Ie){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ie,pe,R[Ce])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Re,ie,pe,R[Ce]);for(let St=0;St<qe.length;St++){let pn=qe[St];if(Ie){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St+1,0,0,ie,pe,pn.image[Ce])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,St+1,Re,ie,pe,pn.image[Ce])}}}if(w(b)&&b.mipmapsAutoUpdate===!0)v(e.TEXTURE_CUBE_MAP);if(me.__version=ne.version,b.onUpdate)b.onUpdate(b)}A.__version=b.version}function We(A,b,k,se,ne,me){let xe=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),j=T(k.internalFormat,xe,Z,k.normalized,k.colorSpace),_e=i.get(b),Je=i.get(k);if(Je.__renderTarget=b,!_e.__hasExternalTextures){let R=Math.max(1,b.width>>me),J=Math.max(1,b.height>>me);if(ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY)n.texImage3D(ne,me,j,R,J,b.depth,0,xe,Z,null);else n.texImage2D(ne,me,j,R,J,0,xe,Z,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,A),Ft(b))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,ne,Je.__webglTexture,0,be(b));else if(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,se,ne,Je.__webglTexture,me);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Xe(A,b,k){if(e.bindRenderbuffer(e.RENDERBUFFER,A),b.depthBuffer){let se=b.depthTexture,ne=se&&se.isDepthTexture?se.type:null,me=p(b.stencilBuffer,ne),xe=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(Ft(b))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(b),me,b.width,b.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,be(b),me,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,me,b.width,b.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,A)}else{let se=b.textures;for(let ne=0;ne<se.length;ne++){let me=se[ne],xe=r.convert(me.format,me.colorSpace),Z=r.convert(me.type),j=T(me.internalFormat,xe,Z,me.normalized,me.colorSpace);if(Ft(b))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(b),j,b.width,b.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,be(b),j,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,j,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _t(A,b,k){let se=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(b.depthTexture);ne.__renderTarget=b;let me=se?b.depthTexture.image[0]:b.depthTexture.image;if(!ne.__webglTexture||me.width!==b.width||me.height!==b.height)me.width=b.width,me.height=b.height,b.depthTexture.needsUpdate=!0;if(se)de(b.depthTexture,0);else Ne(b.depthTexture,0);let xe=ne.__webglTexture,Z=be(b),j=se?e.TEXTURE_CUBE_MAP_POSITIVE_X+k:e.TEXTURE_2D,_e=b.depthTexture.format===os?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===ir)if(Ft(b))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,j,xe,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,_e,j,xe,0);else if(b.depthTexture.format===os)if(Ft(b))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,j,xe,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,_e,j,xe,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(A){let b=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(se){let ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,se.removeEventListener("dispose",ne)};se.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=se}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let se=0;se<6;se++)_t(b.__webglFramebuffer[se],A,se);else if(A.texture.mipmaps.length>0)_t(b.__webglFramebuffer[0],A,0);else _t(b.__webglFramebuffer,A,0);else if(k){b.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[se]),b.__webglDepthbuffer[se]===void 0)b.__webglDepthbuffer[se]=e.createRenderbuffer(),Xe(b.__webglDepthbuffer[se],A,!1);else{let ne=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer[se];e.bindRenderbuffer(e.RENDERBUFFER,me),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,me)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer);if(b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),Xe(b.__webglDepthbuffer,A,!1);else{let ne=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,me),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,me)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Dt(A,b,k){let se=i.get(A);if(b!==void 0)We(se.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(k!==void 0)yt(A)}function L(A){let b=A.texture,k=i.get(A),se=i.get(b);A.addEventListener("dispose",V),C(A);let ne=A.textures,me=A.isWebGLCubeRenderTarget===!0,xe=ne.length>1;if(!xe){if(se.__webglTexture===void 0)se.__webglTexture=e.createTexture();se.__version=b.version,o.memory.textures++}if(me){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let j=0;j<b.mipmaps.length;j++)k.__webglFramebuffer[Z][j]=e.createFramebuffer()}else k.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)k.__webglFramebuffer[Z]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(xe)for(let Z=0,j=ne.length;Z<j;Z++){let _e=i.get(ne[Z]);if(_e.__webglTexture===void 0)_e.__webglTexture=e.createTexture(),o.memory.textures++}if(A.samples>0&&Ft(A)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<ne.length;Z++){let j=ne[Z];k.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let _e=r.convert(j.format,j.colorSpace),Je=r.convert(j.type),R=T(j.internalFormat,_e,Je,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),J=be(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,J,R,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer)k.__webglDepthRenderbuffer=e.createRenderbuffer(),Xe(k.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(me){n.bindTexture(e.TEXTURE_CUBE_MAP,se.__webglTexture),Ze(e.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)We(k.__webglFramebuffer[Z][j],A,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else We(k.__webglFramebuffer[Z],A,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);if(w(b))v(e.TEXTURE_CUBE_MAP);else if(b.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}else if(xe){for(let Z=0,j=ne.length;Z<j;Z++){let _e=ne[Z],Je=i.get(_e),R=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)R=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(R,Je.__webglTexture),Ze(R,_e),We(k.__webglFramebuffer,A,_e,e.COLOR_ATTACHMENT0+Z,R,0),w(_e))v(R)}n.unbindTexture()}else{let Z=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)Z=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Z,se.__webglTexture),Ze(Z,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)We(k.__webglFramebuffer[j],A,b,e.COLOR_ATTACHMENT0,Z,j);else We(k.__webglFramebuffer,A,b,e.COLOR_ATTACHMENT0,Z,0);if(w(b))v(Z);else if(b.mipmaps.length>0)e.texParameteri(Z,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)yt(A)}function _n(A){let b=A.textures;for(let k=0,se=b.length;k<se;k++){let ne=b[k];if(w(ne)&&ne.mipmapsAutoUpdate===!0){let me=E(A),xe=i.get(ne).__webglTexture;n.bindTexture(me,xe),v(me),n.unbindTexture()}}}let dt=[];function un(A){if(A.samples>0){if(Ft(A)===!1){let{textures:b,width:k,height:se}=A,ne=e.COLOR_BUFFER_BIT,me=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=i.get(A),Z=b.length>1;if(Z)for(let _e=0;_e<b.length;_e++)n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(A.resolveDepthBuffer){if(A.depthBuffer)ne|=e.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)ne|=e.STENCIL_BUFFER_BIT}if(Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);let Je=i.get(b[_e]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Je,0)}if(e.blitFramebuffer(0,0,k,se,0,0,k,se,ne,e.NEAREST),l===!0){if(dt.length=0,dt.push(e.COLOR_ATTACHMENT0+_e),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)dt.push(me);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,dt)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let _e=0;_e<b.length;_e++){n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);let Je=i.get(b[_e]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,Je,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function be(A){return Math.min(s.maxSamples,A.samples)}function Ft(A){let b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function et(A){let b=o.render.frame;if(u.get(A)!==b)u.set(A,b),A.update()}function rt(A,b){let{colorSpace:k,format:se,type:ne}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return b;if(k!==Yh&&k!==rr)if(Tt.getTransfer(k)===$t){if(se!==rs||ne!==Ci)nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else tt("WebGLTextures: Unsupported texture color space:",k);return b}function bn(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=K,this.resetTextureUnits=q,this.getTextureUnits=Ee,this.setTextureUnits=Se,this.setTexture2D=Ne,this.setTexture2DArray=ce,this.setTexture3D=ue,this.setTextureCube=de,this.rebindTextures=Dt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=_n,this.updateMultisampleRenderTarget=un,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=We,this.useMultisampledRTT=Ft,this.dispose=W}function ry(e,t){function n(i,s=rr){let r,o=Tt.getTransfer(s);if(i===Ci)return e.UNSIGNED_BYTE;if(i===uh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===dh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===sp)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===rp)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===np)return e.BYTE;if(i===ip)return e.SHORT;if(i===zo)return e.UNSIGNED_SHORT;if(i===hh)return e.INT;if(i===Ss)return e.UNSIGNED_INT;if(i===Hi)return e.FLOAT;if(i===Wi)return e.HALF_FLOAT;if(i===op)return e.ALPHA;if(i===ap)return e.RGB;if(i===rs)return e.RGBA;if(i===ir)return e.DEPTH_COMPONENT;if(i===os)return e.DEPTH_STENCIL;if(i===lp)return e.RED;if(i===fh)return e.RED_INTEGER;if(i===sr)return e.RG;if(i===ph)return e.RG_INTEGER;if(i===mh)return e.RGBA_INTEGER;if(i===$a||i===Za||i===Ja||i===Ka)if(o===$t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gh||i===_h||i===bh||i===xh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_h)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vh||i===yh||i===Sh||i===wh||i===Mh||i===ja||i===Th)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vh||i===yh)return o===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wh)return r.COMPRESSED_R11_EAC;if(i===Mh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ja)return r.COMPRESSED_RG11_EAC;if(i===Th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Eh||i===Ah||i===Rh||i===Ch||i===Ph||i===Ih||i===Dh||i===Lh||i===Nh||i===Uh||i===Oh||i===Fh||i===Bh||i===kh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ah)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ch)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ph)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ih)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zh||i===Gh||i===Vh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zh)return o===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hh||i===Wh||i===Qa||i===Xh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===nr)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ay=`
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

}`;class _m{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ul(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new ls({vertexShader:oy,fragmentShader:ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ln(new Xn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bm extends Xi{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,u=null,h=null,d=null,m=null,_=typeof XRWebGLBinding<"u",x=new _m,f={},g=t.getContextAttributes(),M=null,w=null,v=[],E=[],T=new he,p=null,y=null,C=new Nn;C.viewport=new en;let N=new Nn;N.viewport=new en;let I=[C,N],V=new Eu,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let le=v[K];if(le===void 0)le=new Ho,v[K]=le;return le.getTargetRaySpace()},this.getControllerGrip=function(K){let le=v[K];if(le===void 0)le=new Ho,v[K]=le;return le.getGripSpace()},this.getHand=function(K){let le=v[K];if(le===void 0)le=new Ho,v[K]=le;return le.getHandSpace()};function W(K){let le=E.indexOf(K.inputSource);if(le===-1)return;let Ne=v[le];if(Ne!==void 0)Ne.update(K.inputSource,K.frame,l||r),Ne.dispatchEvent({type:K.type,data:K.inputSource})}function Q(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",F);for(let K=0;K<v.length;K++){let le=E[K];if(le===null)continue;E[K]=null,v[K].disconnect(le)}U=null,O=null,x.reset();for(let K in f)delete f[K];if(e.setRenderTarget(M),d=null,h=null,u=null,i=null,w=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(p),e.setSize(T.width,T.height,!1),y!==null){let K=y.camera;K.fov=y.fov,K.zoom=y.zoom,K.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){if(s=K,n.isPresenting===!0)nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){if(o=K,n.isPresenting===!0)nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){if(u===null&&_)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",F),g.xrCompatible!==!0)await t.makeXRCompatible();if(p=e.getPixelRatio(),e.getSize(T),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Ne),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new di(d.framebufferWidth,d.framebufferHeight,{format:rs,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ne=null,ce=null,ue=null;if(g.depth)ue=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=g.stencil?os:ir,ce=g.stencil?nr:Ss;let de={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(de),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new di(h.textureWidth,h.textureHeight,{format:rs,type:Ci,depthTexture:new Ms(h.textureWidth,h.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),Se.setContext(i),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(K){for(let le=0;le<K.removed.length;le++){let Ne=K.removed[le],ce=E.indexOf(Ne);if(ce>=0)E[ce]=null,v[ce].disconnect(Ne)}for(let le=0;le<K.added.length;le++){let Ne=K.added[le],ce=E.indexOf(Ne);if(ce===-1){for(let de=0;de<v.length;de++)if(de>=E.length){E.push(Ne),ce=de;break}else if(E[de]===null){E[de]=Ne,ce=de;break}if(ce===-1)break}let ue=v[ce];if(ue)ue.connect(Ne)}}function te(K,le){if(le===null)K.matrixWorld.copy(K.matrix);else K.matrixWorld.multiplyMatrices(le.matrixWorld,K.matrix);K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let{near:le,far:Ne}=K;if(x.texture!==null){if(x.depthNear>0)le=x.depthNear;if(x.depthFar>0)Ne=x.depthFar}if(V.near=N.near=C.near=le,V.far=N.far=C.far=Ne,U!==V.near||O!==V.far)i.updateRenderState({depthNear:V.near,depthFar:V.far}),U=V.near,O=V.far;V.layers.mask=K.layers.mask|6,C.layers.mask=V.layers.mask&-5,N.layers.mask=V.layers.mask&-3;let ce=K.parent,ue=V.cameras;te(V,ce);for(let de=0;de<ue.length;de++)te(ue[de],ce);if(V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),y===null&&K.isPerspectiveCamera)y={camera:K,fov:K.fov,zoom:K.zoom};z(K,V,ce)};function z(K,le,Ne){if(Ne===null)K.matrix.copy(le.matrixWorld);else K.matrix.copy(Ne.matrixWorld),K.matrix.invert(),K.matrix.multiply(le.matrixWorld);if(K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse),K.isPerspectiveCamera)K.fov=Hr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1}this.getCamera=function(){return V},this.getFoveation=function(){if(h===null&&d===null)return;return a},this.setFoveation=function(K){if(a=K,h!==null)h.fixedFoveation=K;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=K},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(V)},this.getCameraTexture=function(K){return f[K]};let q=null;function Ee(K,le){if(c=le.getViewerPose(l||r),m=le,c!==null){let Ne=c.views;if(d!==null)e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w);let ce=!1;if(Ne.length!==V.cameras.length)V.cameras.length=0,ce=!0;for(let Ge=0;Ge<Ne.length;Ge++){let Fe=Ne[Ge],Ze=null;if(d!==null)Ze=d.getViewport(Fe);else{let ae=u.getViewSubImage(h,Fe);if(Ze=ae.viewport,Ge===0)e.setRenderTargetTextures(w,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(w)}let ee=I[Ge];if(ee===void 0)ee=new Nn,ee.layers.enable(Ge),ee.viewport=new en,I[Ge]=ee;if(ee.matrix.fromArray(Fe.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Fe.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Ge===0)V.matrix.copy(ee.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale);if(ce===!0)V.cameras.push(ee)}let ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ge=u.getDepthInformation(Ne[0]);if(Ge&&Ge.isValid&&Ge.texture)x.init(Ge,i.renderState)}if(ue&&ue.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Ge=0;Ge<Ne.length;Ge++){let Fe=Ne[Ge].camera;if(Fe){let Ze=f[Fe];if(!Ze)Ze=new ul,f[Fe]=Ze;let ee=u.getCameraImage(Fe);Ze.sourceTexture=ee}}}}for(let Ne=0;Ne<v.length;Ne++){let ce=E[Ne],ue=v[Ne];if(ce!==null&&ue!==void 0)ue.update(ce,le,l||r)}if(q)q(K,le);if(le.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:le});m=null}let Se=new tm;Se.setAnimationLoop(Ee),this.setAnimationLoop=function(K){q=K},this.dispose=function(){}}}var ly=new Vt,xm=new ct;xm.set(-1,0,0,0,1,0,0,0,1);function cy(e,t){function n(f,g){if(f.matrixAutoUpdate===!0)f.updateMatrix();g.value.copy(f.matrix)}function i(f,g){if(g.color.getRGB(f.fogColor.value,du(e)),g.isFog)f.fogNear.value=g.near,f.fogFar.value=g.far;else if(g.isFogExp2)f.fogDensity.value=g.density}function s(f,g,M,w,v){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(f,g);else if(g.isMeshLambertMaterial){if(r(f,g),g.envMap)f.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(f,g),h(f,g);else if(g.isMeshPhongMaterial){if(r(f,g),u(f,g),g.envMap)f.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(f,g),d(f,g),g.isMeshPhysicalMaterial)m(f,g,v)}else if(g.isMeshMatcapMaterial)r(f,g),_(f,g);else if(g.isMeshDepthMaterial)r(f,g);else if(g.isMeshDistanceMaterial)r(f,g),x(f,g);else if(g.isMeshNormalMaterial)r(f,g);else if(g.isLineBasicMaterial){if(o(f,g),g.isLineDashedMaterial)a(f,g)}else if(g.isPointsMaterial)l(f,g,M,w);else if(g.isSpriteMaterial)c(f,g);else if(g.isShadowMaterial)f.color.value.copy(g.color),f.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(f,g){if(f.opacity.value=g.opacity,g.color)f.diffuse.value.copy(g.color);if(g.emissive)f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)f.map.value=g.map,n(g.map,f.mapTransform);if(g.alphaMap)f.alphaMap.value=g.alphaMap,n(g.alphaMap,f.alphaMapTransform);if(g.bumpMap){if(f.bumpMap.value=g.bumpMap,n(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Un)f.bumpScale.value*=-1}if(g.normalMap){if(f.normalMap.value=g.normalMap,n(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Un)f.normalScale.value.negate()}if(g.displacementMap)f.displacementMap.value=g.displacementMap,n(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias;if(g.emissiveMap)f.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,f.emissiveMapTransform);if(g.specularMap)f.specularMap.value=g.specularMap,n(g.specularMap,f.specularMapTransform);if(g.alphaTest>0)f.alphaTest.value=g.alphaTest;let M=t.get(g),{envMap:w,envMapRotation:v}=M;if(w){if(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1)f.envMapRotation.value.premultiply(xm);f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio}if(g.lightMap)f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,f.lightMapTransform);if(g.aoMap)f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,f.aoMapTransform)}function o(f,g){if(f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map)f.map.value=g.map,n(g.map,f.mapTransform)}function a(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,M,w){if(f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*M,f.scale.value=w*0.5,g.map)f.map.value=g.map,n(g.map,f.uvTransform);if(g.alphaMap)f.alphaMap.value=g.alphaMap,n(g.alphaMap,f.alphaMapTransform);if(g.alphaTest>0)f.alphaTest.value=g.alphaTest}function c(f,g){if(f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map)f.map.value=g.map,n(g.map,f.mapTransform);if(g.alphaMap)f.alphaMap.value=g.alphaMap,n(g.alphaMap,f.alphaMapTransform);if(g.alphaTest>0)f.alphaTest.value=g.alphaTest}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,0.0001)}function h(f,g){if(g.gradientMap)f.gradientMap.value=g.gradientMap}function d(f,g){if(f.metalness.value=g.metalness,g.metalnessMap)f.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=g.roughness,g.roughnessMap)f.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,f.roughnessMapTransform);if(g.envMap)f.envMapIntensity.value=g.envMapIntensity}function m(f,g,M){if(f.ior.value=g.ior,g.diffuseRoughness>0){if(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform)}if(g.sheen>0){if(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)f.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,f.sheenColorMapTransform);if(g.sheenRoughnessMap)f.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)f.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,f.clearcoatMapTransform);if(g.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(f.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Un)f.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)f.dispersion.value=g.dispersion;if(g.retroreflectivity>0)f.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)f.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,f.iridescenceMapTransform);if(g.iridescenceThicknessMap)f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(g.transmission>0){if(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap)f.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=g.thickness,g.thicknessMap)f.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)f.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap)f.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,f.specularColorMapTransform);if(g.specularIntensityMap)f.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,f.specularIntensityMapTransform)}function _(f,g){if(g.matcap)f.matcap.value=g.matcap}function x(f,g){let M=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hy(e,t,n,i){let s={},r={};function o(M,w){let v=w.program;i.uniformBlockBinding(M,v,s[M.id])}function a(M,w){let v=s[M.id];if(v===void 0)_(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",f);let E=w.program;i.updateUBOMapping(M,E);let T=t.render.frame;if(r[M.id]!==T)c(M),r[M.id]=T}function l(M){let w=e.createBuffer(),{__size:v,usage:E}=M;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,v,E),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],{uniforms:v,__cache:E}=M;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let T=0,p=v.length;T<p;T++){let y=v[T];if(Array.isArray(y))for(let C=0,N=y.length;C<N;C++)u(y[C],T,C,E);else u(y,T,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(M,w,v,E){if(d(M,w,v,E)===!0){let{__offset:T,value:p}=M;if(Array.isArray(p)){let y=0;for(let C=0;C<p.length;C++){let N=p[C],I=x(N,!0);h(N,M.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,M.__data)}}function h(M,w,v){if(typeof M==="number"||typeof M==="boolean")w[v]=M;else if(M.isMatrix3)w[v]=M.elements[0],w[v+1]=M.elements[1],w[v+2]=M.elements[2],w[v+3]=0,w[v+4]=M.elements[3],w[v+5]=M.elements[4],w[v+6]=M.elements[5],w[v+7]=0,w[v+8]=M.elements[6],w[v+9]=M.elements[7],w[v+10]=M.elements[8],w[v+11]=0;else if(ArrayBuffer.isView(M))w.set(M.subarray(0,w.length-v),v);else M.toArray(w,v)}function d(M,w,v,E){let T=M.value,p=w+"_"+v;if(Array.isArray(T)){if(E[p]===void 0)E[p]=[];let y=E[p],C=!1;for(let N=0;N<T.length;N++)if(m(T[N],y,N)===!0)C=!0;return C}return m(T,E,p)}function m(M,w,v){if(w[v]===void 0){if(typeof M==="number"||typeof M==="boolean")w[v]=M;else if(ArrayBuffer.isView(M))w[v]=M.slice();else w[v]=M.clone();return!0}else{let E=w[v];if(typeof M==="number"||typeof M==="boolean"){if(E!==M)return w[v]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function _(M){let w=M.uniforms,v=0,E=16;for(let p=0,y=w.length;p<y;p++){let C=Array.isArray(w[p])?w[p]:[w[p]];for(let N=0,I=C.length;N<I;N++){let V=C[N],U=Array.isArray(V.value)?V.value:[V.value],O=Array.isArray(w[p])||Array.isArray(V.value),W=v;for(let F=0,te=U.length;F<te;F++){let z=U[F],q=x(z,O),Ee=v%E,Se=Ee%q.boundary,K=Ee+Se;if(v+=Se,K!==0&&E-K<q.storage)v+=E-K;if(F===0)W=v;v+=q.storage}let Q=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Q((v-W)/Float32Array.BYTES_PER_ELEMENT),V.__offset=W}}let T=v%E;if(T>0)v+=E-T;return M.__size=v,M.__cache={},this}function x(M,w){let v={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")v.boundary=4,v.storage=4;else if(M.isVector2)v.boundary=8,v.storage=8;else if(M.isVector3||M.isColor)v.boundary=16,v.storage=12;else if(M.isVector4)v.boundary=16,v.storage=16;else if(M.isMatrix3)v.boundary=16,v.storage=48;else if(M.isMatrix4)v.boundary=16,v.storage=64;else if(M.isTexture)nt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))v.boundary=16,v.storage=M.byteLength;else nt("WebGLRenderer: Unsupported uniform value type.",M);if(w===!0)v.boundary=16,v.storage=Math.ceil(v.storage/16)*16;return v}function f(M){let w=M.target;w.removeEventListener("dispose",f),e.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let M in s)e.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var uy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function dy(){if(qi===null)qi=new rl(uy,16,16,sr,Wi),qi.name="DFG_LUT",qi.minFilter=ui,qi.magFilter=ui,qi.wrapS=qa,qi.wrapT=qa,qi.generateMipmaps=!1,qi.needsUpdate=!0;return qi}class Nu{constructor(e={}){let{canvas:t=mp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Ci}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let _=d,x=new Set([mh,ph,fh]),f=new Set([Ci,Ss,zo,nr,uh,dh]),g=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,E=null,T=[],p=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,I=null,V=null,U=null,O=null;this._outputColorSpace=el;let W=0,Q=0,F=null,te=-1,z=null,q=new en,Ee=new en,Se=null,K=new xt(0),le=0,{width:Ne,height:ce}=t,ue=1,de=null,Qe=null,Ge=new en(0,0,Ne,ce),Fe=new en(0,0,Ne,ce),Ze=!1,ee=new js,ae=new al,fe=!1,we=!1,Ae=new Vt,We=new P,Xe=new en,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Dt(){return F===null?ue:1}let L=n;function _n(S,D){return t.getContext(S,D)}let dt,un,be,Ft,et,rt,bn,A,b,k,se,ne,me,xe,Z,j,_e,Je,R,J,ie,pe,Re;try{let S={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${vf}`);if(t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",qe,!1),L===null){if(L=_n("webgl2",S),L===null)if(_n("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(S){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),tt("WebGLRenderer: "+S.message),S}function Ie(){if(dt=new w1(L),dt.init(),ie=new ry(L,dt),un=new d1(L,dt,e,ie),be=new iy(L,dt),un.reversedDepthBuffer&&h)be.buffers.depth.setReversed(!0);V=L.createFramebuffer(),U=L.createFramebuffer(),O=L.createFramebuffer(),Ft=new E1(L),et=new Hv,rt=new sy(L,dt,be,et,un,ie,Ft),bn=new S1(C),A=new T_(L),pe=new h1(L,A),b=new M1(L,A,Ft,pe),k=new R1(L,b,A,pe,Ft),Je=new A1(L,un,rt),Z=new f1(et),se=new Vv(C,bn,dt,un,pe,Z),ne=new cy(C,et),me=new Xv,xe=new Kv(dt),_e=new c1(C,bn,be,k,m,a),j=new ny(C,k,un),Re=new hy(L,Ft,un,be),R=new u1(L,dt,Ft),J=new T1(L,dt,Ft),Ft.programs=se.programs,C.capabilities=un,C.extensions=dt,C.properties=et,C.renderLists=me,C.shadowMap=j,C.state=be,C.info=Ft}if(_!==Ci)y=new P1(_,t.width,t.height,o,i,s);let Ue=new bm(C,L);this.xr=Ue,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=dt.get("WEBGL_lose_context");if(S)S.loseContext()},this.forceContextRestore=function(){let S=dt.get("WEBGL_lose_context");if(S)S.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(S){if(S===void 0||S===ue)return;ue=S,this.setSize(Ne,ce,!1)},this.getSize=function(S){return S.set(Ne,ce)},this.setSize=function(S,D,X=!0){if(Ue.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Ne=S,ce=D,t.width=Math.floor(S*ue),t.height=Math.floor(D*ue),X===!0)t.style.width=S+"px",t.style.height=D+"px";if(y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(Ne*ue,ce*ue).floor()},this.setDrawingBufferSize=function(S,D,X){if(Ne=S,ce=D,ue=X,t.width=Math.floor(S*X),t.height=Math.floor(D*X),y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,S,D)},this.setEffects=function(S){if(_===Ci){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(q)},this.getViewport=function(S){return S.copy(Ge)},this.setViewport=function(S,D,X,G){if(S.isVector4)Ge.set(S.x,S.y,S.z,S.w);else Ge.set(S,D,X,G);be.viewport(q.copy(Ge).multiplyScalar(Dt()).round())},this.getScissor=function(S){return S.copy(Fe)},this.setScissor=function(S,D,X,G){if(S.isVector4)Fe.set(S.x,S.y,S.z,S.w);else Fe.set(S,D,X,G);be.scissor(Ee.copy(Fe).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(S){be.setScissorTest(Ze=S)},this.setOpaqueSort=function(S){de=S},this.setTransparentSort=function(S){Qe=S},this.getClearColor=function(S){return S.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,X=!0){let G=0;if(S){let H=!1;if(F!==null){let ve=F.texture.format;H=x.has(ve)}if(H){let ve=F.texture.type,Be=f.has(ve),ye=_e.getClearColor(),De=_e.getClearAlpha(),{r:Ke,g:it,b:Mt}=ye;if(Be)g[0]=Ke,g[1]=it,g[2]=Mt,g[3]=De,L.clearBufferuiv(L.COLOR,0,g);else M[0]=Ke,M[1]=it,M[2]=Mt,M[3]=De,L.clearBufferiv(L.COLOR,0,M)}else G|=L.COLOR_BUFFER_BIT}if(D)G|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(X)G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(G!==0)L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),I=S},this.dispose=function(){if(t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),y!==null)y.dispose();_e.dispose(),me.dispose(),xe.dispose(),rt.dispose(),et.dispose(),bn.dispose(),k.dispose(),b.dispose(),pe.dispose(),Re.dispose(),se.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",Rd),Ue.removeEventListener("sessionend",Cd),Hs.stop()};function ge(S){S.preventDefault(),eu("WebGLRenderer: Context Lost."),N=!0}function ft(){eu("WebGLRenderer: Context Restored."),N=!1;let S=Ft.autoReset,D=j.enabled,X=j.autoUpdate,G=j.needsUpdate,H=j.type;Ie(),Ft.autoReset=S,j.enabled=D,j.autoUpdate=X,j.needsUpdate=G,j.type=H}function qe(S){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ce(S){let D=S.target;D.removeEventListener("dispose",Ce),St(D)}function St(S){pn(S),et.remove(S)}function pn(S){let D=et.get(S).programs;if(D!==void 0){if(D.forEach(function(X){se.releaseProgram(X)}),S.isShaderMaterial||S.isNodeMaterial)se.releaseShaderCache(S)}}this.renderBufferDirect=function(S,D,X,G,H,ve){if(D===null)D=_t;let Be=H.isMesh&&H.matrixWorld.determinantAffine()<0,ye=jg(S,D,X,G,H);be.setMaterial(G,Be);let De=X.index,Ke=1;if(G.wireframe===!0){if(De=b.getWireframeAttribute(X),De===void 0)return;Ke=2}let it=X.drawRange,Mt=X.attributes.position,Ve=it.start*Ke,wt=(it.start+it.count)*Ke;if(ve!==null)Ve=Math.max(Ve,ve.start*Ke),wt=Math.min(wt,(ve.start+ve.count)*Ke);if(De!==null)Ve=Math.max(Ve,0),wt=Math.min(wt,De.count);else if(Mt!==void 0&&Mt!==null)Ve=Math.max(Ve,0),wt=Math.min(wt,Mt.count);let an=wt-Ve;if(an<0||an===1/0)return;pe.setup(H,G,ye,X,De);let Jt,Yt=R;if(De!==null)Jt=A.get(De),Yt=J,Yt.setIndex(Jt);if(H.isMesh)if(G.wireframe===!0)be.setLineWidth(G.wireframeLinewidth*Dt()),Yt.setMode(L.LINES);else Yt.setMode(L.TRIANGLES);else if(H.isLine){let Pn=G.linewidth;if(Pn===void 0)Pn=1;if(be.setLineWidth(Pn*Dt()),H.isLineSegments)Yt.setMode(L.LINES);else if(H.isLineLoop)Yt.setMode(L.LINE_LOOP);else Yt.setMode(L.LINE_STRIP)}else if(H.isPoints)Yt.setMode(L.POINTS);else if(H.isSprite)Yt.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(!dt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Pn,_multiDrawCounts:ke,_multiDrawCount:Vn}=H,Lt=De?A.get(De).bytesPerElement:1,Ws=et.get(G).currentProgram.getUniforms();for(let In=0;In<Vn;In++)Ws.setValue(L,"_gl_DrawID",In),Yt.render(Pn[In]/Lt,ke[In])}else Yt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)Yt.renderInstances(Ve,an,H.count);else if(X.isInstancedBufferGeometry){let Pn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ke=Math.min(X.instanceCount,Pn);Yt.renderInstances(Ve,an,ke)}else Yt.render(Ve,an)};function ai(S,D,X,G){if(I!==null&&S.isNodeMaterial)I.setObject(G,S);if(fe===!0)Z.setState(S,X,!1);if(S.transparent===!0&&S.side===hi&&S.forceSinglePass===!1)S.side=Un,S.needsUpdate=!0,bo(S,D,G),S.side=qr,S.needsUpdate=!0,bo(S,D,G),S.side=hi;else bo(S,D,G)}this.compile=function(S,D,X=null){if(X===null)X=S;if(I!==null)I.renderStart(S,D,X);if(E=xe.get(X),E.init(D),p.push(E),X.traverseVisible(function(H){if(H.isLight&&H.layers.test(D.layers)){if(E.pushLight(H),H.castShadow)E.pushShadow(H)}}),S!==X)S.traverseVisible(function(H){if(H.isLight&&H.layers.test(D.layers)){if(E.pushLight(H),H.castShadow)E.pushShadow(H)}});if(E.setupLights(),I!==null)I.updateLights(E.state.lightsArray);if(we=this.localClippingEnabled,fe=Z.init(this.clippingPlanes,we),fe===!0)Z.setGlobalState(this.clippingPlanes,D);if(I!==null)j.render(E.state.shadowsArray,X,D);let G=new Set;if(S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ve=H.material;if(ve)if(Array.isArray(ve))for(let Be=0;Be<ve.length;Be++){let ye=ve[Be];ai(ye,X,D,H),G.add(ye)}else ai(ve,X,D,H),G.add(ve)}),E=p.pop(),I!==null)I.renderEnd();return G},this.compileAsync=function(S,D,X=null){let G=this.compile(S,D,X);return new Promise((H)=>{function ve(){if(G.forEach(function(Be){let De=et.get(Be).currentProgram;if(De===void 0||De.isReady())G.delete(Be)}),G.size===0){H(S);return}setTimeout(ve,10)}if(dt.get("KHR_parallel_shader_compile")!==null)ve();else setTimeout(ve,10)})};let wc=null;function Jg(S){if(wc)wc(S)}function Rd(){Hs.stop()}function Cd(){Hs.start()}let Hs=new tm;if(Hs.setAnimationLoop(Jg),typeof self<"u")Hs.setContext(self);this.setAnimationLoop=function(S){wc=S,Ue.setAnimationLoop(S),S===null?Hs.stop():Hs.start()},Ue.addEventListener("sessionstart",Rd),Ue.addEventListener("sessionend",Cd),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(I!==null)I.renderStart(S,D);let X=Ue.enabled===!0&&Ue.isPresenting===!0,G=y!==null&&(F===null||X)&&y.begin(C,F);if(S.matrixWorldAutoUpdate===!0)S.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(Ue.enabled===!0&&Ue.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(Ue.cameraAutoUpdate===!0)Ue.updateCamera(D);D=Ue.getCamera()}if(S.isScene===!0)S.onBeforeRender(C,S,D,F);if(E=xe.get(S,p.length),E.init(D),E.state.textureUnits=rt.getTextureUnits(),p.push(E),Ae.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera)ae.setFromArrayCamera(D);else ee.setFromProjectionMatrix(Ae,Qh,D.reversedDepth);if(we=this.localClippingEnabled,fe=Z.init(this.clippingPlanes,we),v=me.get(S,T.length),v.init(),T.push(v),this.info.render.frame++,Ue.enabled===!0&&Ue.isPresenting===!0){let Be=C.xr.getDepthSensingMesh();if(Be!==null)Mc(Be,D,-1/0,C.sortObjects)}if(Mc(S,D,0,C.sortObjects),v.finish(),I!==null)I.updateLights(E.state.lightsArray);if(C.sortObjects===!0)v.sort(de,Qe);if(yt=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,yt)_e.addToRenderList(v,S);if(this.info.autoReset===!0)this.info.reset();if(fe===!0)Z.beginShadows();let H=E.state.shadowsArray;if(j.render(H,S,D),fe===!0)Z.endShadows();if((G&&y.hasRenderPass())===!1){let Be=v.opaque,ye=v.transmissive;if(E.setupLights(),D.isArrayCamera){let De=D.cameras;if(ye.length>0)for(let Ke=0,it=De.length;Ke<it;Ke++){let Mt=De[Ke];Id(Be,ye,S,Mt)}if(yt)_e.render(S);for(let Ke=0,it=De.length;Ke<it;Ke++){let Mt=De[Ke];Pd(v,S,Mt,Mt.viewport)}}else{if(ye.length>0)Id(Be,ye,S,D);if(yt)_e.render(S);Pd(v,S,D)}}if(F!==null&&Q===0)rt.updateMultisampleRenderTarget(F),rt.updateRenderTargetMipmap(F);if(G)y.end(C);if(S.isScene===!0)S.onAfterRender(C,S,D);if(pe.resetDefaultState(),te=-1,z=null,p.pop(),p.length>0){if(E=p[p.length-1],rt.setTextureUnits(E.state.textureUnits),fe===!0)Z.setGlobalState(C.clippingPlanes,E.state.camera)}else E=null;if(T.pop(),T.length>0)v=T[T.length-1];else v=null;if(I!==null)I.renderEnd()};function Mc(S,D,X,G){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD){if(S.autoUpdate===!0)S.update(D)}else if(S.isLight){if(E.pushLight(S),S.castShadow)E.pushShadow(S)}else if(S.isSprite){let Be=D.isArrayCamera?ae:ee;if(!S.frustumCulled||S.intersectsFrustum(Be)){if(G)Xe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ae);let ye=k.update(S),De=S.material;if(De.visible)v.push(S,ye,De,X,Xe.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let Be=D.isArrayCamera?ae:ee;if(!S.frustumCulled||S.intersectsFrustum(Be)){let ye=k.update(S),De=S.material;if(G){if(S.boundingSphere!==void 0){if(S.boundingSphere===null)S.computeBoundingSphere();Xe.copy(S.boundingSphere.center)}else{if(ye.boundingSphere===null)ye.computeBoundingSphere();Xe.copy(ye.boundingSphere.center)}Xe.applyMatrix4(S.matrixWorld).applyMatrix4(Ae)}if(Array.isArray(De)){let Ke=ye.groups;for(let it=0,Mt=Ke.length;it<Mt;it++){let Ve=Ke[it],wt=De[Ve.materialIndex];if(wt&&wt.visible)v.push(S,ye,wt,X,Xe.z,Ve,D)}}else if(De.visible)v.push(S,ye,De,X,Xe.z,null,D)}}}let ve=S.children;for(let Be=0,ye=ve.length;Be<ye;Be++)Mc(ve[Be],D,X,G)}function Pd(S,D,X,G){let{opaque:H,transmissive:ve,transparent:Be}=S;if(E.setupLightsView(X),fe===!0)Z.setGlobalState(C.clippingPlanes,X);if(G)be.viewport(q.copy(G));if(H.length>0)fa(H,D,X);if(ve.length>0)fa(ve,D,X);if(Be.length>0)fa(Be,D,X);be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Id(S,D,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Ve=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new di(1,1,{generateMipmaps:!0,type:Ve?Wi:Ci,minFilter:$r,samples:Math.max(4,un.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let ve=E.state.transmissionRenderTarget[G.id],Be=G.viewport||q;ve.setSize(Be.z*C.transmissionResolutionScale,Be.w*C.transmissionResolutionScale);let ye=C.getRenderTarget(),De=C.getActiveCubeFace(),Ke=C.getActiveMipmapLevel();if(C.setRenderTarget(ve),C.getClearColor(K),le=C.getClearAlpha(),le<1)C.setClearColor(16777215,0.5);if(C.clear(),yt)_e.render(X);let it=C.toneMapping;C.toneMapping=Vi;let Mt=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(E.setupLightsView(G),fe===!0)Z.setGlobalState(C.clippingPlanes,G);if(fa(S,X,G),rt.updateMultisampleRenderTarget(ve),rt.updateRenderTargetMipmap(ve),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let wt=0,an=D.length;wt<an;wt++){let Jt=D[wt],{object:Yt,geometry:Pn,material:ke,group:Vn}=Jt;if(ke.side===hi&&Yt.layers.test(G.layers)){let Lt=ke.side;ke.side=Un,ke.needsUpdate=!0,Dd(Yt,X,G,Pn,ke,Vn),ke.side=Lt,ke.needsUpdate=!0,Ve=!0}}if(Ve===!0)rt.updateMultisampleRenderTarget(ve),rt.updateRenderTargetMipmap(ve)}if(C.setRenderTarget(ye,De,Ke),C.setClearColor(K,le),Mt!==void 0)G.viewport=Mt;C.toneMapping=it}function fa(S,D,X){let G=D.isScene===!0?D.overrideMaterial:null;for(let H=0,ve=S.length;H<ve;H++){let Be=S[H],{object:ye,geometry:De,group:Ke}=Be,it=Be.material;if(it.allowOverride===!0&&G!==null)it=G;if(ye.layers.test(X.layers))Dd(ye,D,X,De,it,Ke)}}function Dd(S,D,X,G,H,ve){if(I!==null&&H.isNodeMaterial)I.setObject(S,H);if(S.onBeforeRender(C,D,X,G,H,ve),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(C,D,X,G,S,ve),H.transparent===!0&&H.side===hi&&H.forceSinglePass===!1)H.side=Un,H.needsUpdate=!0,C.renderBufferDirect(X,D,G,H,S,ve),H.side=qr,H.needsUpdate=!0,C.renderBufferDirect(X,D,G,H,S,ve),H.side=hi;else C.renderBufferDirect(X,D,G,H,S,ve);S.onAfterRender(C,D,X,G,H,ve)}function Ld(S){let D=0;for(let X of S)if(X.texture!==null)D++;return D}function bo(S,D,X){if(D.isScene!==!0)D=_t;let G=et.get(S),H=E.state.lights,ve=E.state.shadowsArray,Be=H.state.version,ye=se.getParameters(S,H.state,ve,D,X,E.state.lightProbeGridArray),De=se.getProgramCacheKey(ye),Ke=G.programs;G.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let it=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;if(G.envMap=bn.get(S.envMap||G.environment,it),G.envMapRotation=G.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Ke===void 0)S.addEventListener("dispose",Ce),Ke=new Map,G.programs=Ke,G.programVariants=new Map;let Mt=Ke.get(De);if(Mt!==void 0){if(G.currentProgram===Mt&&G.lightsStateVersion===Be)return Ud(S,ye),Mt}else{if(ye.uniforms=se.getUniforms(S),I!==null&&S.isNodeMaterial)I.build(S,X,ye);S.onBeforeCompile(ye,C),Mt=se.acquireProgram(ye,De),Ke.set(De,Mt),G.uniforms=ye.uniforms}let Ve=G.uniforms;if(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)Ve.clippingPlanes=Z.uniform;if(Ud(S,ye),G.needsLights=e0(S),G.lightsStateVersion=Be,G.needsLights)Ve.ambientLightColor.value=H.state.ambient,Ve.sunLights.value=H.state.sun,Ve.sunLightShadows.value=H.state.sunShadow,Ve.directionalLights.value=H.state.directional,Ve.directionalLightShadows.value=H.state.directionalShadow,Ve.spotLights.value=H.state.spot,Ve.spotLightShadows.value=H.state.spotShadow,Ve.rectAreaLights.value=H.state.rectArea,Ve.ltc_1.value=H.state.rectAreaLTC1,Ve.ltc_2.value=H.state.rectAreaLTC2,Ve.pointLights.value=H.state.point,Ve.pointLightShadows.value=H.state.pointShadow,Ve.hemisphereLights.value=H.state.hemi,Ve.sunShadowMatrix.value=H.state.sunShadowMatrix,Ve.sunShadowCascade.value=H.state.sunShadowCascade,Ve.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ve.spotLightMatrix.value=H.state.spotLightMatrix,Ve.spotLightMap.value=H.state.spotLightMap,Ve.pointShadowMatrix.value=H.state.pointShadowMatrix;return G.numLightProbeGrids=Ld(E.state.lightProbeGridArray),G.currentProgram=Mt,G.uniformsList=null,Mt}function Kg(S,D,X,G,H){let ve=et.get(S),Be=ve.currentProgram.id+","+G+","+H,ye=ve.programVariants.get(Be);if(ye===void 0)ye=bo(S,D,X),ve.programVariants.set(Be,ye);else ve.currentProgram=ye,ve.uniformsList=null,ve.outputColorSpace=G,ve.toneMapping=H;return ye}function Nd(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=Ko.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Ud(S,D){let X=et.get(S);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function jg(S,D,X,G,H){if(D.isScene!==!0)D=_t;rt.resetTextureUnits();let ve=D.fog,Be=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,ye=F===null?C.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Tt.workingColorSpace,De=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ke=bn.get(G.envMap||Be,De),it=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Mt=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ve=!!X.morphAttributes.position,wt=!!X.morphAttributes.normal,an=!!X.morphAttributes.color,Jt=Vi;if(G.toneMapped){if(F===null||F.isXRRenderTarget===!0)Jt=C.toneMapping}let Yt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Pn=Yt!==void 0?Yt.length:0,ke=et.get(G),Vn=E.state.lights;if(fe===!0){if(we===!0||S!==z){let jt=S===z&&G.id===te;Z.setState(G,S,jt)}}let Lt=!1,Ws=!1;if(G.version===ke.__version){if(ke.needsLights&&ke.lightsStateVersion!==Vn.state.version)Lt=!0;else if(H.isBatchedMesh&&ke.batching===!1)Lt=!0;else if(!H.isBatchedMesh&&ke.batching===!0)Lt=!0;else if(H.isBatchedMesh&&ke.batchingColor===!0&&H._colorsTexture===null)Lt=!0;else if(H.isBatchedMesh&&ke.batchingColor===!1&&H._colorsTexture!==null)Lt=!0;else if(H.isInstancedMesh&&ke.instancing===!1)Lt=!0;else if(!H.isInstancedMesh&&ke.instancing===!0)Lt=!0;else if(H.isSkinnedMesh&&ke.skinning===!1)Lt=!0;else if(!H.isSkinnedMesh&&ke.skinning===!0)Lt=!0;else if(H.isInstancedMesh&&ke.instancingColor===!0&&H.instanceColor===null)Lt=!0;else if(H.isInstancedMesh&&ke.instancingColor===!1&&H.instanceColor!==null)Lt=!0;else if(H.isInstancedMesh&&ke.instancingMorph===!0&&H.morphTexture===null)Lt=!0;else if(H.isInstancedMesh&&ke.instancingMorph===!1&&H.morphTexture!==null)Lt=!0;else if(ke.envMap!==Ke)Lt=!0;else if(G.fog===!0&&ke.fog!==ve)Lt=!0;else if(ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Z.numPlanes||ke.numIntersection!==Z.numIntersection))Lt=!0;else if(ke.vertexAlphas!==it)Lt=!0;else if(ke.vertexTangents!==Mt)Lt=!0;else if(ke.morphTargets!==Ve)Lt=!0;else if(ke.morphNormals!==wt)Lt=!0;else if(ke.morphColors!==an)Lt=!0;else if(ke.morphTargetsCount!==Pn)Lt=!0;else if(ke.numLightProbeGrids!==Ld(E.state.lightProbeGridArray))Lt=!0;else if(ke.outputColorSpace!==ye||ke.toneMapping!==Jt)Ws=!0}else Lt=!0,ke.__version=G.version;let In=ke.currentProgram;if(Lt===!0||Ws===!0){if(In=Ws===!0?Kg(G,D,H,ye,Jt):bo(G,D,H),I&&G.isNodeMaterial)I.onUpdateProgram(G,In,ke)}let pa=!1,ps=!1,Xs=!1,Ct=In.getUniforms(),Mn=ke.uniforms;if(be.useProgram(In.program))pa=!0,ps=!0,Xs=!0;if(G.id!==te)te=G.id,ps=!0;if(pa||z!==S){if(be.buffers.depth.getReversed()&&S.reversedDepth!==!0)S._reversedDepth=!0,S.updateProjectionMatrix();Ct.setValue(L,"projectionMatrix",S.projectionMatrix),Ct.setValue(L,"viewMatrix",S.matrixWorldInverse);let xn=Ct.map.cameraPosition;if(xn!==void 0)xn.setValue(L,We.setFromMatrixPosition(S.matrixWorld));if(un.logarithmicDepthBuffer)Ct.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)Ct.setValue(L,"isOrthographic",S.isOrthographicCamera===!0);if(z!==S)z=S,ps=!0,Xs=!0}if(ke.needsLights){if(Vn.state.sunShadowMap.length>0)Ct.setValue(L,"sunShadowMap",Vn.state.sunShadowMap,rt);if(Vn.state.directionalShadowMap.length>0)Ct.setValue(L,"directionalShadowMap",Vn.state.directionalShadowMap,rt);if(Vn.state.spotShadowMap.length>0)Ct.setValue(L,"spotShadowMap",Vn.state.spotShadowMap,rt);if(Vn.state.pointShadowMap.length>0)Ct.setValue(L,"pointShadowMap",Vn.state.pointShadowMap,rt)}if(H.isSkinnedMesh){Ct.setOptional(L,H,"bindMatrix"),Ct.setOptional(L,H,"bindMatrixInverse");let jt=H.skeleton;if(jt){if(jt.boneTexture===null)jt.computeBoneTexture();Ct.setValue(L,"boneTexture",jt.boneTexture,rt)}}if(H.isBatchedMesh){if(Ct.setOptional(L,H,"batchingTexture"),Ct.setValue(L,"batchingTexture",H._matricesTexture,rt),Ct.setOptional(L,H,"batchingIdTexture"),Ct.setValue(L,"batchingIdTexture",H._indirectTexture,rt),Ct.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null)Ct.setValue(L,"batchingColorTexture",H._colorsTexture,rt)}let Mi=X.morphAttributes;if(Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)Je.update(H,X,In);if(ps||ke.receiveShadow!==H.receiveShadow)ke.receiveShadow=H.receiveShadow,Ct.setValue(L,"receiveShadow",H.receiveShadow);if((G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null)Mn.envMapIntensity.value=D.environmentIntensity;if(Mn.dfgLUT!==void 0)Mn.dfgLUT.value=dy();if(ps){if(Ct.setValue(L,"toneMappingExposure",C.toneMappingExposure),ke.needsLights)Qg(Mn,Xs);if(ve&&G.fog===!0)ne.refreshFogUniforms(Mn,ve);if(ne.refreshMaterialUniforms(Mn,G,ue,ce,E.state.transmissionRenderTarget[S.id]),ke.needsLights&&ke.numLightProbeGrids>0){let jt=w,xn=0;for(let Oi of E.state.lightProbeGridArray){if(Oi.texture===null)continue;jt.textures[xn]=Oi.texture,jt.min[xn]=Oi.boundingBox.min,jt.max[xn]=Oi.boundingBox.max,jt.resolution[xn]=Oi.resolution,jt.intensity[xn]=Oi.intensity,xn++}for(let Oi in jt)jt[Oi].length=xn;Mn.probesSH.value=jt.textures,Mn.probesMin.value=jt.min,Mn.probesMax.value=jt.max,Mn.probesResolution.value=jt.resolution,Mn.probesIntensity.value=jt.intensity}Ko.upload(L,Nd(ke),Mn,rt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)Ko.upload(L,Nd(ke),Mn,rt),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)Ct.setValue(L,"center",H.center);if(Ct.setValue(L,"modelViewMatrix",H.modelViewMatrix),Ct.setValue(L,"normalMatrix",H.normalMatrix),Ct.setValue(L,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let jt=G.uniformsGroups;for(let xn=0,Oi=jt.length;xn<Oi;xn++){let Fd=jt[xn];Re.update(Fd,In),Re.bind(Fd,In)}}return In}function Qg(S,D){S.ambientLightColor.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function e0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(S,D,X){let G=et.get(S);if(G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;et.get(S.texture).__webglTexture=D,et.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let X=et.get(S);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,X=0){F=S,W=D,Q=X;let G=null,H=!1,ve=!1;if(S){let ye=et.get(S);if(ye.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(L.FRAMEBUFFER,ye.__webglFramebuffer),q.copy(S.viewport),Ee.copy(S.scissor),Se=S.scissorTest,be.viewport(q),be.scissor(Ee),be.setScissorTest(Se),te=-1;return}else if(ye.__webglFramebuffer===void 0)rt.setupRenderTarget(S);else if(ye.__hasExternalTextures)rt.rebindTextures(S,et.get(S.texture).__webglTexture,et.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let it=S.depthTexture;if(ye.__boundDepthTexture!==it){if(it!==null&&et.has(it)&&(S.width!==it.image.width||S.height!==it.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(S)}}let De=S.texture;if(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)ve=!0;let Ke=et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget){if(Array.isArray(Ke[D]))G=Ke[D][X];else G=Ke[D];H=!0}else if(S.samples>0&&rt.useMultisampledRTT(S)===!1)G=et.get(S).__webglMultisampledFramebuffer;else if(Array.isArray(Ke))G=Ke[X];else G=Ke;q.copy(S.viewport),Ee.copy(S.scissor),Se=S.scissorTest}else q.copy(Ge).multiplyScalar(ue).round(),Ee.copy(Fe).multiplyScalar(ue).round(),Se=Ze;if(X!==0)G=V;if(be.bindFramebuffer(L.FRAMEBUFFER,G))be.drawBuffers(S,G);if(be.viewport(q),be.scissor(Ee),be.setScissorTest(Se),H){let ye=et.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,ye.__webglTexture,X)}else if(ve){let ye=D;for(let De=0;De<S.textures.length;De++){let Ke=et.get(S.textures[De]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+De,Ke.__webglTexture,X,ye)}}else if(S!==null&&X!==0){let ye=et.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ye.__webglTexture,X)}te=-1};function Od(S){let D=et.get(S);if(D.__readFormat!==S.format||D.__readType!==S.type)D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=un.textureFormatReadable(S.format),D.__typeReadable=un.textureTypeReadable(S.type);return D}if(this.readRenderTargetPixels=function(S,D,X,G,H,ve,Be,ye=0){if(!(S&&S.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Be!==void 0)De=De[Be];if(Array.isArray(De))De=De[0];if(De){let Ke=be.getBoundFramebuffer(L.READ_FRAMEBUFFER);be.bindFramebuffer(L.READ_FRAMEBUFFER,De);try{let it=S.textures[ye],{format:Mt,type:Ve}=it;if(S.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+ye);let wt=Od(it);if(wt.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=S.width-G&&(X>=0&&X<=S.height-H))L.readPixels(D,X,G,H,ie.convert(Mt),ie.convert(Ve),ve)}finally{be.bindFramebuffer(L.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(S,D,X,G,H,ve,Be,ye=0){if(!(S&&S.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Be!==void 0)De=De[Be];if(Array.isArray(De))De=De[0];if(De)if(D>=0&&D<=S.width-G&&(X>=0&&X<=S.height-H)){let Ke=be.getBoundFramebuffer(L.READ_FRAMEBUFFER);be.bindFramebuffer(L.READ_FRAMEBUFFER,De);let it=S.textures[ye],{format:Mt,type:Ve}=it;if(S.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+ye);let wt=Od(it);if(wt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,an),L.bufferData(L.PIXEL_PACK_BUFFER,ve.byteLength,L.STREAM_READ),L.readPixels(D,X,G,H,ie.convert(Mt),ie.convert(Ve),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(L.READ_FRAMEBUFFER,Ke);let Jt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _p(L,Jt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,an),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ve),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(an),L.deleteSync(Jt),ve}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,X=0){let G=Math.pow(2,-X),H=Math.floor(S.image.width*G),ve=Math.floor(S.image.height*G),Be=D!==null?D.x:0,ye=D!==null?D.y:0;rt.setTexture2D(S,0),be.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Be,ye,H,ve),be.unbindTexture()},this.copyTextureToTexture=function(S,D,X=null,G=null,H=0,ve=0){let Be,ye,De,Ke,it,Mt,Ve,wt,an,Jt=S.isCompressedTexture?S.mipmaps[ve]:S.image;if(X!==null)Be=X.max.x-X.min.x,ye=X.max.y-X.min.y,De=X.isBox3?X.max.z-X.min.z:1,Ke=X.min.x,it=X.min.y,Mt=X.isBox3?X.min.z:0;else{let Ct=Math.pow(2,-H);if(Be=Math.floor(S.width*Ct),ye=Math.floor(S.height*Ct),S.isDataArrayTexture)De=Jt.depth;else if(S.isData3DTexture)De=Math.floor(Jt.depth*Ct);else De=1;Ke=0,it=0,Mt=0}if(G!==null)Ve=G.x,wt=G.y,an=G.z;else Ve=0,wt=0,an=0;let Yt=ie.convert(D.format),Pn=ie.convert(D.type),ke;if(D.isData3DTexture)rt.setTexture3D(D,0),ke=L.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)rt.setTexture2DArray(D,0),ke=L.TEXTURE_2D_ARRAY;else rt.setTexture2D(D,0),ke=L.TEXTURE_2D;be.activeTexture(L.TEXTURE0),be.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),be.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),be.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let Vn=be.getParameter(L.UNPACK_ROW_LENGTH),Lt=be.getParameter(L.UNPACK_IMAGE_HEIGHT),Ws=be.getParameter(L.UNPACK_SKIP_PIXELS),In=be.getParameter(L.UNPACK_SKIP_ROWS),pa=be.getParameter(L.UNPACK_SKIP_IMAGES);be.pixelStorei(L.UNPACK_ROW_LENGTH,Jt.width),be.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Jt.height),be.pixelStorei(L.UNPACK_SKIP_PIXELS,Ke),be.pixelStorei(L.UNPACK_SKIP_ROWS,it),be.pixelStorei(L.UNPACK_SKIP_IMAGES,Mt);let ps=S.isDataArrayTexture||S.isData3DTexture,Xs=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let Ct=et.get(S),Mn=et.get(D),Mi=et.get(Ct.__renderTarget),jt=et.get(Mn.__renderTarget);be.bindFramebuffer(L.READ_FRAMEBUFFER,Mi.__webglFramebuffer),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let xn=0;xn<De;xn++){if(ps)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,et.get(S).__webglTexture,H,Mt+xn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,et.get(D).__webglTexture,ve,an+xn);L.blitFramebuffer(Ke,it,Ke+Be,it+ye,Ve,wt,Ve+Be,wt+ye,L.DEPTH_BUFFER_BIT,L.NEAREST)}be.bindFramebuffer(L.READ_FRAMEBUFFER,null),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||et.has(S)){let Ct=et.get(S),Mn=et.get(D);be.bindFramebuffer(L.READ_FRAMEBUFFER,U),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,O);for(let Mi=0;Mi<De;Mi++){if(ps)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.__webglTexture,H,Mt+Mi);else L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ct.__webglTexture,H);if(Xs)L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mn.__webglTexture,ve,an+Mi);else L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mn.__webglTexture,ve);if(H!==0)L.blitFramebuffer(Ke,it,Ke+Be,it+ye,Ve,wt,Ve+Be,wt+ye,L.COLOR_BUFFER_BIT,L.NEAREST);else if(Xs)L.copyTexSubImage3D(ke,ve,Ve,wt,an+Mi,Ke,it,Be,ye);else L.copyTexSubImage2D(ke,ve,Ve,wt,Ke,it,Be,ye)}be.bindFramebuffer(L.READ_FRAMEBUFFER,null),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Xs)if(S.isDataTexture||S.isData3DTexture)L.texSubImage3D(ke,ve,Ve,wt,an,Be,ye,De,Yt,Pn,Jt.data);else if(D.isCompressedArrayTexture)L.compressedTexSubImage3D(ke,ve,Ve,wt,an,Jt.width,Jt.height,De,Yt,Jt.data);else L.texSubImage3D(ke,ve,Ve,wt,an,Be,ye,De,Yt,Pn,Jt);else if(S.isDataTexture)L.texSubImage2D(L.TEXTURE_2D,ve,Ve,wt,Be,ye,Yt,Pn,Jt.data);else if(S.isCompressedTexture)L.compressedTexSubImage2D(L.TEXTURE_2D,ve,Ve,wt,Jt.width,Jt.height,Yt,Jt.data);else L.texSubImage2D(L.TEXTURE_2D,ve,Ve,wt,Be,ye,Yt,Pn,Jt);if(be.pixelStorei(L.UNPACK_ROW_LENGTH,Vn),be.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Lt),be.pixelStorei(L.UNPACK_SKIP_PIXELS,Ws),be.pixelStorei(L.UNPACK_SKIP_ROWS,In),be.pixelStorei(L.UNPACK_SKIP_IMAGES,pa),ve===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0)L.generateMipmap(ke);be.unbindTexture()},this.initRenderTarget=function(S){if(et.get(S).__webglFramebuffer===void 0)rt.setupRenderTarget(S)},this.initTexture=function(S){if(S.isCubeTexture)rt.setTextureCube(S,0);else if(S.isData3DTexture)rt.setTexture3D(S,0);else if(S.isDataArrayTexture||S.isCompressedArrayTexture)rt.setTexture2DArray(S,0);else rt.setTexture2D(S,0);be.unbindTexture()},this.resetState=function(){W=0,Q=0,F=null,be.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}}var vm={type:"change"},Ou={type:"start"},Sm={type:"end"},Dl=new Wo,ym=new ci,fy=Math.cos(70*iu.DEG2RAD),Sn=new P,Jn=2*Math.PI,Nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Uu=0.000001;class Fu extends Tl{constructor(e,t=null){super(e,t);if(this.state=Nt.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xs.ROTATE,MIDDLE:xs.DOLLY,RIGHT:xs.PAN},this.touches={ONE:vs.ROTATE,TWO:vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Wn,this._lastTargetPosition=new P,this._quat=new Wn().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $o,this._sphericalDelta=new $o,this._scale=1,this._panOffset=new P,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new P,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=my.bind(this),this._onPointerDown=py.bind(this),this._onPointerUp=gy.bind(this),this._onContextMenu=wy.bind(this),this._onMouseWheel=xy.bind(this),this._onKeyDown=vy.bind(this),this._onTouchStart=yy.bind(this),this._onTouchMove=Sy.bind(this),this._onMouseDown=_y.bind(this),this._onMouseMove=by.bind(this),this._interceptControlDown=My.bind(this),this._interceptControlUp=Ty.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(e){if(this._cursorStyle=e,e==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=Nt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(vm),this.update(),this.state=Nt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;if(Sn.copy(t).sub(this.target),Sn.applyQuaternion(this._quat),this._spherical.setFromVector3(Sn),this.autoRotate&&this.state===Nt.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Jn;else if(n>Math.PI)n-=Jn;if(i<-Math.PI)i+=Jn;else if(i>Math.PI)i-=Jn;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Sn.setFromSpherical(this._spherical),Sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Sn),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=Sn.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=Sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(Dl.origin.copy(this.object.position),Dl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Dl.direction))<fy)this.object.lookAt(this.target);else ym.setFromNormalAndCoplanarPoint(this.object.up,this.target),Dl.intersectPlane(ym,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Uu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Uu||this._lastTargetPosition.distanceToSquared(this.target)>Uu)return this.dispatchEvent(vm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return Jn/60*this.autoRotateSpeed*e;else return Jn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Sn.setFromMatrixColumn(t,0),Sn.multiplyScalar(-e),this._panOffset.add(Sn)}_panUp(e,t){if(this.screenSpacePanning===!0)Sn.setFromMatrixColumn(t,1);else Sn.setFromMatrixColumn(t,0),Sn.crossVectors(this.object.up,Sn);Sn.multiplyScalar(e),this._panOffset.add(Sn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Sn.copy(i).sub(this.target);let s=Sn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(Jn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-Jn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(Jn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-Jn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,o=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new he,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function py(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function my(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function gy(e){switch(this._removePointer(e),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sm),this.state=Nt.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function _y(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Nt.DOLLY;break;case xs.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Nt.ROTATE}break;case xs.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Nt.PAN}break;default:this.state=Nt.NONE}if(this.state!==Nt.NONE)this.dispatchEvent(Ou)}function by(e){switch(this.state){case Nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function xy(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==Nt.NONE)return;e.preventDefault(),this.dispatchEvent(Ou),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Sm)}function vy(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function yy(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case vs.ROTATE:if(this.enableRotate===!1){this.state=Nt.NONE;break}this._handleTouchStartRotate(e),this.state=Nt.TOUCH_ROTATE;break;case vs.PAN:if(this.enablePan===!1){this.state=Nt.NONE;break}this._handleTouchStartPan(e),this.state=Nt.TOUCH_PAN;break;default:this.state=Nt.NONE}break;case 2:switch(this.touches.TWO){case vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Nt.TOUCH_DOLLY_PAN;break;case vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Nt.TOUCH_DOLLY_ROTATE;break;default:this.state=Nt.NONE}break;default:this.state=Nt.NONE}if(this.state!==Nt.NONE)this.dispatchEvent(Ou)}function Sy(e){switch(this._trackPointer(e),this.state){case Nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Nt.NONE}}function wy(e){if(this.enabled===!1)return;e.preventDefault()}function My(e){if(e.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Ty(e){if(e.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class Bu extends Zr{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let e=new fi;e.deleteAttribute("uv");let t=new cr({side:Un}),n=new cr,i=new Sl(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new ln(e,t);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new ol(e,n,6),o=new Hn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new ln(e,to(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new ln(e,to(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new ln(e,to(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let u=new ln(e,to(43));u.position.set(-0.462,8.89,14.52),u.scale.set(4.38,5.441,0.088),this.add(u);let h=new ln(e,to(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,0.1),this.add(h);let d=new ln(e,to(100));d.position.set(0,20,0),d.scale.set(1,0.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse((t)=>{if(t.isMesh)e.add(t.geometry),e.add(t.material)});for(let t of e)t.dispose()}}function to(e){return new Kr({color:0,emissive:16777215,emissiveIntensity:e})}var jo=new P;function gi(e,t,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;jo.copy(t),jo[i]=0,jo.normalize();let c=0.5*o/(o+a),u=1-jo.angleTo(e)/l;if(Math.sign(jo[n])===1)return u*c;else return a/(o+a)+c+c*(1-u)}class Ll extends fi{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new P,l=new P,c=new P(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,_=new P,x=0.5/r;for(let f=0,g=0;f<u.length;f+=3,g+=2)switch(a.fromArray(u,f),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[f+0]=c.x*Math.sign(a.x)+l.x*s,u[f+1]=c.y*Math.sign(a.y)+l.y*s,u[f+2]=c.z*Math.sign(a.z)+l.z*s,h[f+0]=l.x,h[f+1]=l.y,h[f+2]=l.z,Math.floor(f/m)){case 0:_.set(1,0,0),d[g+0]=gi(_,l,"z","y",s,n),d[g+1]=1-gi(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),d[g+0]=1-gi(_,l,"z","y",s,n),d[g+1]=1-gi(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),d[g+0]=1-gi(_,l,"x","z",s,e),d[g+1]=gi(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),d[g+0]=1-gi(_,l,"x","z",s,e),d[g+1]=1-gi(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),d[g+0]=1-gi(_,l,"x","y",s,e),d[g+1]=1-gi(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),d[g+0]=gi(_,l,"x","y",s,e),d[g+1]=1-gi(_,l,"y","x",s,t);break}}static fromJSON(e){return new Ll(e.width,e.height,e.depth,e.segments,e.radius)}}var Oe=Math.PI,oe=(e,t=0.6,n=0,i={})=>new cr({color:e,roughness:t,metalness:n,...i}),An=oe(1513243,0.55),r2=oe(2368554,0.7),mt=oe(11843775,0.3,0.95),_i=oe(14725194,0.3,0.95),Kn=oe(1118484,0.4),Tn=oe(11580603,0.35,0.9),no=oe(15921902,0.5),Le=(e,t,n,i=0)=>i?new Ll(e,t,n,3,i):new fi(e,t,n),Ye=(e,t,n=32,i=e)=>new Jr(e,i,t,n),B=(e,t,n,i=0,s=0,r=0)=>{let o=new ln(t,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,e.add(o),o},Ey=24,dn=(e,t,n,i=Ey)=>{let s=document.createElement("canvas");s.width=e*i,s.height=t*i;let r=s.getContext("2d"),o=new cl(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,e,t),r.textBaseline="middle",n(r,e,t),o.needsUpdate=!0},o.userData.go(),o.colorSpace=el,o.anisotropy=8,o},ot=(e,t,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{e.save(),e.translate(n,i),e.rotate(a),e.fillStyle=r,e.font=`700 ${s}px Cove,Menlo,monospace`,e.textAlign=o,e.fillText(t,0,0),e.restore()},bi=(e,t,n,i,s,r=1.6,o)=>{let a=oe(i,0.5),l=(c)=>oe(16777215,0.45,0.05,{map:dn(t,n,(u)=>{u.fillStyle="#"+new xt(i).getHexString(),u.fillRect(0,0,t,n),c(u,t,n)})});return B(e,Le(t,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},Nl=(e,t,n,i=0.85,s="#d8b25a")=>{e.fillStyle=s,e.beginPath(),e.arc(t,n,i,0,7),e.fill(),e.fillStyle="#1a1a1a",e.beginPath(),e.arc(t,n,i*0.5,0,7),e.fill()},As=(e,t,n,i=1.6,s=0.8,r=Kn)=>{B(e,Le(i,0.6,s),r,t,0.3,n),B(e,Le(i*0.22,0.64,s),Tn,t-i*0.4,0.32,n),B(e,Le(i*0.22,0.64,s),Tn,t+i*0.4,0.32,n)},wm=(e)=>e.traverse((t)=>{for(let n of[].concat(t.material||[]))n.map?.userData.go?.()});function Mm(e=470,t=330){return B(new bt,Le(e,3,t,1.4),[0,0,1,0,0,0].map((n)=>n?oe(16777215,0.85,0,{map:dn(e/10,t/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):oe(1906744,0.9)),0,-1.5,8)}function Tm(e,t){let n=new Nu({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=Xa,n.toneMapping=Fo,n.toneMappingExposure=0.82,e.prepend(n.domElement);let i=new Zr;i.background=new xt(1380395),i.environment=new jr(n).fromScene(new Bu,0.04).texture,i.environmentIntensity=0.55;let s=new Nn(30,1,5,4000),r=new Fu(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new Ml(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-t,right:t,top:t*0.8,bottom:-t*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var Gu="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),Vu="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),Rt=(e)=>(e-12.5)*2.54,kt=(e)=>(e-9.5)*2.54,ku=(e)=>23-e,Ot={pinBack:1,sockBack:3,sockFront:13,pinFront:15,extra:16,power:18},Hu={"5V":[1,6],"3V3":[8,11],GND:[13,24]},Rm=[{k:"mic",n:"Microphone",c:16762967,p:{WS:"4",SCK:"5",SD:"6"}},{k:"amp",n:"Amplifier",c:15763770,p:{DIN:"7",BCLK:"15",LRC:"16"}},{k:"blue",n:"Blue button",c:3516392,p:{A:"17"}},{k:"led",n:"Light bar",c:15329774,p:{DIN:"18"}},{k:"knob",n:"Knob press",c:4177762,p:{SW:"8"}},{k:"touch",n:"Touch",c:10124266,p:{T_IRQ:"12",T_DO:"13",T_CS:"14"}},{k:"turn",n:"Knob",c:4177762,p:{CLK:"1",DT:"2"}},{k:"screen",n:"Screen",c:15229108,p:{LED:"42",CS:"41",DC:"40",RESET:"39"}},{k:"red",n:"Red button",c:14826318,p:{A:"38"}},{k:"bus",n:"Screen and touch",c:15229108,p:{SCK:"21",SDI:"47",T_CLK:"21b",T_DIN:"47b"}}],Ay=[...new Set(Rm.flatMap((e)=>Object.values(e.p)).map((e)=>e.replace("b","")))],Ry=["21","47"],zu=(e)=>{let t=Gu.indexOf(e);return t>=0?{c:ku(t),r:Ot.pinBack,s:Ot.sockBack}:{c:ku(Vu.indexOf(e)),r:Ot.pinFront,s:Ot.sockFront}},Wu=Ay.map((e)=>({v:e,...zu(e),e:Ry.includes(e)?Ot.extra:zu(e).r})).sort((e,t)=>e.r-t.r||t.c-e.c),Cy=[[9,12,Ot.pinBack],[3,4,Ot.pinBack],[7,14,Ot.pinFront],[2,6,Ot.pinFront],[2,6,Ot.extra],...Object.values(Hu).map(([e,t])=>[t-e+1,e,Ot.power])],Cm=[Ot.sockBack,Ot.sockFront].flatMap((e)=>[...new Set([2,23,...e==Ot.sockBack?[3]:[],...Wu.filter((t)=>t.s==e).map((t)=>t.c)])].sort((t,n)=>t-n).map((t)=>[t,e])),Pm=[["w_5v","5V",[3,Ot.sockBack],[1,Ot.power],55],["w_3v3","3V3",[23,Ot.sockBack],[11,Ot.power],65],["w_gnd","GND",[23,Ot.sockFront],[23,Ot.power],20]],fr=(e,t)=>String.fromCharCode(83-t)+e;var Ul=(e,t)=>(t==Ot.sockBack?Gu:Vu)[23-e],Qo=(e,t)=>[fr(e,t),"ESP32 socket, "+(/^\d/.test(Ul(e,t))?"pin ":"")+Ul(e,t)],Rs=(e,t)=>[fr(t,Ot.power),e+" row"],Py=(e,t)=>e==t,Em=(e)=>{let t=(i)=>Cm.some((s)=>s[0]==i&&s[1]==e),n=[];for(let i=22;i>=2;i--)if((t(i)||t(i+1))&&!Py(Ul(i,e),Ul(i+1,e)))n.push([...Qo(i+1,e),...Qo(i,e),[]]);return n},Am=(e)=>Wu.flatMap((t,n)=>t.s!=e?[]:[[...Qo(t.c,e),fr(t.c,t.r),"wire pin "+t.v,["links:"+n]],...t.e!=t.r?[[...Qo(t.c,e),fr(t.c,t.e),"second wire pin "+t.v,["links:"+n]]]:[]]),a2=[{k:"jback",n:"Back row: pin wires",ok:1,step:8,p:Am(Ot.sockBack)},{k:"jfront",n:"Front row: pin wires",ok:1,step:8,p:Am(Ot.sockFront)},{k:"nback",n:"Back row: neighbours",step:8,p:Em(Ot.sockBack)},{k:"nfront",n:"Front row: neighbours",step:8,p:Em(Ot.sockFront)},{k:"rails",n:"The 3 power rows, end to end",ok:1,step:11,p:Object.entries(Hu).map(([e,[t,n]],i)=>[fr(t,Ot.power),e+" row, first pin",fr(n,Ot.power),e+" row, last pin",["rails:"+i]])},{k:"feeds",n:"ESP32 sockets to the power rows",ok:1,step:11,p:Pm.map(([e,t,[n,i]])=>[...Qo(n,i),...Rs(t,t=="GND"?13:t=="3V3"?8:6),[e]])},{k:"apart",n:"Power rows apart",step:11,p:[[...Rs("5V",5),...Rs("GND",16),[]],[...Rs("3V3",10),...Rs("GND",14),[]],[...Rs("5V",6),...Rs("3V3",8),[]],[fr(6,Ot.extra),"second wire pin 21",...Rs("5V",6),[]]]}];var Im=(e)=>String.fromCharCode(64+e);var Dm=(e,t,n,i,s,r,o)=>{e.fillStyle=r,e.beginPath(),e.arc(t,n,i,0,7),e.fill(),e.fillStyle=o,e.beginPath(),e.arc(t,n,s,0,7),e.fill()},Iy=(e,t,n,i,s)=>{for(let r=1;r<=24;r++)for(let o=1;o<=18;o++)Dm(e,35+Rt(r),t(kt(o)),0.92,s,"#e9ecea","#0b2018");e.fillStyle=n;for(let r of[i,70-i])for(let o=2;o<=17;o++)e.beginPath(),e.roundRect(r-1.5,t(kt(o))-0.85,3,1.7,0.85),e.fill();for(let r of[2.7,67.3])for(let o of[2.7,47.3])Dm(e,r,o,1.45,1.1,"#cfe3d8","#0b2018")},Lm={color:748359,col:(e,t)=>Im(t?25-e:e),row:(e)=>String(19-e),face(e,t){Iy(e,(n)=>25+(t?-n:n),"#e8d9a0",2.7,0.5);for(let n=1;n<=24;n++)for(let i of[1.4,48.6])if(!(t&&i<9&&n>10&&n<15))ot(e,Im(t?25-n:n),35+Rt(n),i,1.25,"#bfe6d2");if(t)ot(e,"5X7CM",35,1.4,1.5,"#bfe6d2")}};var Xu=(e,t,n)=>B(e,Ye(0.35,1.5,14,0.95),Tn,Rt(t),-2.3,kt(n)).rotation.x=Oe,Ol=(e,t,n,i,s)=>{for(let r=0;r<n;r++){let o=Rt(t+r),a=kt(i);if(s)B(e,Le(2.44,8.5,2.5),An,o,4.25,a),B(e,Le(1.1,0.2,1.1),oe(328966,0.9),o,8.5,a),B(e,Le(0.6,3.4,0.3),_i,o,-1.5,a);else B(e,Le(2.44,2.5,2.5),An,o,1.25,a),B(e,Le(0.64,8.5,0.64),_i,o,4.25,a),B(e,Le(0.64,3.2,0.64),_i,o,-1.5,a)}},g2=oe(13666894,0.35,0.85);var Me=(e,t,n)=>{let i=Math.max(0,Math.min(1,(e-t)/(n-t)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function Nm({G:e,P:t,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:u,sc:h,cam:d,ctl:m}=Tm(l,o),_=Mm(...a);_.position.z=6,h.add(_,e);for(let ce in n)h.add(n[ce]);let x=oe(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),f=new Map,g=new P;e.traverse((ce)=>ce.isMesh&&f.set(ce,ce.material));let M=0,w=0,v=0,E=0,T=!1,p=0,y=!1,C=0,N=()=>s[M],I=()=>N().play?.d||0,V=()=>{let ce=N();for(let ue in t)t[ue].visible=ce.on.includes(ue);for(let ue in n)n[ue].visible=ce.loose==ue;e.traverse((ue)=>{if(ue.isMesh)ue.material=f.get(ue)});for(let ue of ce.hot||[])t[ue].traverse((de)=>{if(de.isMesh)de.material=x})},U=()=>{e.rotation.x=w*Oe,e.position.set(0,9+w*13+Math.sin(w*Oe)*22,N().z||0),e.updateMatrixWorld(!0)},O=()=>{let{clientWidth:ce,clientHeight:ue}=l,de=[...N().lab||[],...N().say?.(p)||[]].map(([Qe,Ge,Fe,Ze,ee])=>[Qe,e.localToWorld(new P(Ge,Fe,Ze)),ee]);for(let[Qe,Ge,Fe,Ze]of i)if(n[Ze].visible)Ge.updateWorldMatrix(!0,!1),de.push([Qe,Ge.localToWorld(Fe.clone())]);c.innerHTML=de.map(([Qe,Ge,Fe])=>{g.copy(Ge).project(d);let Ze=Qe.length*4.4+12;return`<span class="${Fe||""}" style="left:${Math.max(Ze,Math.min(ce-Ze,(g.x+1)/2*ce)).toFixed(1)}px;top:${((1-g.y)/2*ue).toFixed(1)}px">${Qe}</span>`}).join("")},W=new Nn(24,1,5,500),Q=()=>{let ce=N().zoom?.(p);if(!ce?.length)return;let{clientWidth:ue,clientHeight:de}=l,Qe=Math.round(Math.min(190,ue*0.27,de*0.34)),Ge=Math.round(Qe*0.86),Fe="";u.setScissorTest(!0),ce.forEach((Ze,ee)=>{let ae=ce.length>1?Qe:Qe*2+10,fe=Ze.right?ue-10-ae:10+ee*(ae+10),we=Ze.low?de-Ge-98:10,Ae=e.localToWorld(new P(...Ze.p));W.aspect=ae/Ge,W.position.copy(Ae).add(new P(0,0.95,0.3).normalize().multiplyScalar(Ze.w/W.aspect/2/Math.tan(W.fov*Oe/360))),W.lookAt(Ae),W.updateProjectionMatrix(),W.updateMatrixWorld(),u.setViewport(fe,de-we-Ge,ae,Ge),u.setScissor(fe,de-we-Ge,ae,Ge),u.render(h,W),Fe+=`<div class="cu ${Ze.c||""}" style="left:${fe}px;top:${we}px;width:${ae}px;height:${Ge}px"><b>${Ze.q}</b></div>`+(Ze.marks||[]).map(([We,Xe,..._t])=>(g.copy(e.localToWorld(new P(..._t))).project(W),`<span class="mk" style="left:${(fe+(g.x+1)/2*ae+Xe*ae*0.2).toFixed(1)}px;top:${(we+(1-g.y)/2*Ge).toFixed(1)}px">${We}</span>`)).join("")}),u.setScissorTest(!1),u.setViewport(0,0,ue,de),c.insertAdjacentHTML("beforeend",Fe)},F=()=>{E||=requestAnimationFrame(()=>{E=0,u.render(h,d),O(),Q()})};m.addEventListener("change",F),m.addEventListener("start",()=>T=!0);let te=()=>{},z=()=>{},q=(ce)=>{te(N().on),p=Math.max(0,Math.min(I(),ce)),N().play?.f(p),z(),e.updateMatrixWorld(!0),r(I()?p/I():1,y),F()},Ee=(ce)=>{if(!y)return;let ue=Math.min(0.25,(ce-C)/1000);if(C=ce,p+ue>=I())y=!1;if(q(p+ue),y)requestAnimationFrame(Ee)},Se=()=>{if(!I())return;if(p>=I())q(0);y=!0,C=performance.now(),r(p/I(),y),requestAnimationFrame(Ee)},K=()=>{y=!1,r(I()?p/I():1,y)},le=()=>{let ce=N(),ue=l.clientWidth/l.clientHeight,[de,Qe,Ge,Fe=0,Ze=6]=ce.view||[94,84,2],ee=new P(Fe,Ze,Ge),ae=Math.max(Qe,de/ue)/2/Math.tan(d.fov*Oe/360)*1.06;return[ee.clone().addScaledVector((ce.dir?new P(...ce.dir):new P(0,1,w>0.5?0.34:ce.tilt??0.8)).normalize(),ae),ee]};function Ne(ce=850,ue){cancelAnimationFrame(v);let de=w,Qe=N().flip?1:0;w=Qe,U();let[Ge,Fe]=le(),Ze=d.position.clone(),ee=m.target.clone(),ae=(Ae)=>{w=de+(Qe-de)*Ae,U(),d.position.lerpVectors(Ze,Ge,Ae),m.target.lerpVectors(ee,Fe,Ae),m.update(),F()};if(!ce)return ae(1),ue?.();ae(0);let fe=performance.now(),we=(Ae)=>{let We=Math.max(0,Math.min(1,(Ae-fe)/ce));if(ae(Me(We,0,1)),We<1)v=requestAnimationFrame(we);else ue?.()};v=requestAnimationFrame(we)}return new ResizeObserver(()=>{let{clientWidth:ce,clientHeight:ue}=l;if(!ce||!ue)return;if(u.setSize(ce,ue,!1),d.aspect=ce/ue,d.updateProjectionMatrix(),!T)Ne(0);F()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{wm(h),F()}),V(),U(),{STEPS:s,onPose(ce,ue){te=ce,z=ue},repose(){q(p)},info:()=>{let ce=performance.now();return u.render(h,d),u.getContext().finish(),[+(performance.now()-ce).toFixed(1),u.info.render.calls]},at:q,play:Se,pause:K,get f(){return w},get t(){return p},get d(){return I()},get on(){return y},toggle(){y?K():Se()},home(){T=!1,Ne(600)},step(ce,ue=!0){let de=!!N().loose!=!!s[ce].loose||!!N().far!=!!s[ce].far;K(),N().play?.f(I()),M=ce,T=!1,p=0,V(),q(ue?0:I()),Ne(de?0:850,()=>{if(ue&&M==ce)Se()})}}}var qu=new bt,Y={};var He=(e,t)=>{let n=new bt;t(n),qu.add(n),Y[e]=n},Um=(e)=>{He("board",(t)=>bi(t,70,50,e.color,(n)=>e.face(n),1.6,(n)=>e.face(n,!0))),He("ruler",(t)=>{for(let n of[1,-1]){let i=B(t,new Xn(84,62),oe(16777215,0.6,0,{transparent:!0,map:dn(84,62,(s)=>{for(let r=1;r<=24;r++)for(let o of[2.6,59.4]){let a=e.col(r,n<0);ot(s,a,42+Rt(r),o,a.length>1?1.75:2.1,"#ffc857")}for(let r=1;r<=18;r++)for(let o of[3.4,80.6])ot(s,e.row(r),o,31+n*kt(r),1.8,"#7cf29a")})}),0,n>0?-0.2:-1.4,0);i.rotation.x=-n*Oe/2,i.castShadow=!1}})},Cs=oe(13666894,0.35,0.85),Om=oe(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8}),ta=(e,t,n)=>{B(e,new Es(1.15,0.28,8,24),Om,Rt(t),0.3,kt(n)).rotation.x=Oe/2},Ps=new P(0,-1,0),cs=(e,t,n,i)=>e.quaternion.setFromUnitVectors(Ps,new P(t,n,i).normalize());He("iron",(e)=>{let t=new bt;B(t,Ye(1.3,7,20,0.25),oe(13209434,0.35,0.8),0,3.5,0),B(t,Ye(2,16),mt,0,15,0),B(t,Ye(3.4,3),oe(2763312,0.6),0,24,0),B(t,Ye(3,34),oe(4156415,0.5),0,42,0),cs(t,0.55,1,0.5),e.add(t);let n=new bt;B(n,Ye(0.4,40,10),oe(14672874,0.3,0.9),0,20,0),cs(n,-0.9,1,0.35),e.add(n)});var Fl=(e,t)=>{let n=new bt;return B(n,Ye(0.7,9,14,0.12),mt,0,4.5,0),B(n,Ye(2.1,26,20,1.6),oe(t,0.5),0,22,0),B(n,Ye(2.8,1.6),oe(t,0.5),0,10,0),n.scale.setScalar(0.75),e.add(n),n};He("probes",(e)=>{cs(Fl(e,14826318),0.45,-1,-0.25),cs(Fl(e,2434348),-0.45,-1,-0.25)});var tn=(e,t)=>e.position.y=t,jn=(e)=>Y[e].children,ea=Y.iron.children,Fm=(e,t,n,i=-1.9)=>{ea[0].position.set(e,i-n,t),ea[1].position.set(e-0.3,i-0.2-n*1.6,t)};for(let e of ea)e.scale.setScalar(0.6);ea[0].quaternion.setFromUnitVectors(Ps,new P(-0.5,1,0.45).normalize());ea[1].quaternion.setFromUnitVectors(Ps,new P(0.8,1,0.3).normalize());var M2=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((e)=>new Wn().setFromUnitVectors(Ps,new P(...e).normalize())),T2=[[0.45,1,0.3],[-0.45,1,0.3]].map((e)=>new Wn().setFromUnitVectors(Ps,new P(...e).normalize()));var Dy="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),Ly="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),pr=1,Et=3,at=13,$i={"5V":[1,7,15],BAT:[9,16,15],GND:[1,16,17],"3V3":[2,9,9]},Bl=[1,10],Yu=[18,24],Bm=[[4,"5V"],[14,"BAT"]],Ny="GND PWMB BIN2 BIN1 STBY AIN1 AIN2 PWMA".split(" "),Uy="GND BO1 BO2 AO2 AO1 GND VCC VM".split(" "),Oy={"5V":"#ff9f5a",BAT:"#ff5d73",GND:"#9a8fd0","3V3":"#ffe08a"},Fy=()=>{let e=new bt,s=(a)=>(a-7)*2.54,r=new bt;r.position.x=-2.080000000000002,e.add(r),bi(r,50.4,28,1381658,(a)=>{[[Dy,1.3,1],[Ly,26.7,-1]].forEach(([l,c,u])=>l.forEach((h,d)=>{let m=s(d)- -27.28;Nl(a,m,c),ot(a,h,m,c+u*2.8,h.length>2?1.1:1.4,"#fff","center",-Oe/2)}))},1.4),B(e,Le(18,3,16,0.4),mt,10.4,1.5,0);let o=B(e,new Xn(15,14),oe(16777215,0.4,0.5,{map:dn(15,14,(a)=>{a.fillStyle="#c3bcb6",a.fillRect(0,0,15,14),ot(a,"ESP-32",7.5,4,2.2,"#444"),ot(a,"WiFi  FCC  CE",7.5,8,1.2,"#555"),ot(a,"ROHS",7.5,11,1.6,"#555")})}),10.4,3.03,0);o.rotation.x=-Oe/2,B(e,Le(7.6,3.2,9,1.3),mt,-24.68,1.7,0),B(e,Le(0.3,1.7,6.6,0.1),Kn,-28.53,1.7,0);for(let a of[-9.5,9.5])B(e,Le(3,1.6,4,0.3),mt,-22.78,0.8,a),B(e,Ye(0.8,0.6),An,-22.78,1.8,a);B(e,Le(5,1,5),Kn,-14,0.5,4),B(e,Le(6,1.6,3.6),Kn,-13.5,0.8,-5);for(let[a,l]of[[-8,-7],[-8,7],[-5,-4],[-5,0],[-5,4]])As(e,a,l);for(let a of[-12.7,12.7])for(let l=0;l<15;l++)B(e,Ye(0.75,0.9,10),Tn,s(l),0.4,a),B(e,Le(0.6,8,0.6),_i,s(l),-5,a),B(e,Le(2.44,2.5,2.5),An,s(l),-2.65,a);return e},By=()=>{let e=new bt;bi(e,18.4,21,11735580,(n)=>{[[Ny,1.58,1],[Uy,16.82,-1]].forEach(([i,s,r])=>i.forEach((o,a)=>{let l=10.5+(a-3.5)*2.54;Nl(n,s,l,0.95),ot(n,o,s+r*1.35,l,1.05,"#fff",r>0?"left":"right")}))},1.4),B(e,Le(4.6,1.1,6.6),Kn,0,0.6,-1.5),B(e,Le(3,1.8,2),oe(13208124,0.5),0,0.9,7.4),As(e,1.6,4.6),As(e,-1.6,4.6);for(let n of[-7.62,7.62])for(let i=0;i<8;i++){let s=(i-3.5)*2.54;B(e,Ye(0.7,0.9,10),Tn,n,0.4,s),B(e,Le(0.6,8,0.6),_i,n,-5,s),B(e,Le(2.5,2.5,2.44),An,n,-2.65,s)}return e},ky=()=>{let e=new bt;B(e,Ye(4,11.5),oe(16777215,0.45,0,{map:dn(25,11.5,(n)=>{n.fillStyle="#10131f",n.fillRect(0,0,25,11.5);for(let i of[3.2,15.8])ot(n,"330µF",i+3,4.4,2.1),ot(n,"25V",i+3,7.4,2.1)})}),0,7,0),B(e,Ye(3.7,0.3),mt,0,12.8,0);let t=B(e,new Jr(4.04,4.04,11.3,16,1,!0,-0.4,0.8),oe(15132910,0.5,0,{side:hi}),0,7,0);t.castShadow=!1;for(let[n,i]of[[-1.8,3.4],[1.8,2.6]])B(e,Ye(0.35,i),mt,0,1.3-i/2+0.6,n);return e};Um(Lm);He("marks",(e)=>{let t=B(e,new Xn(70,50),oe(16777215,0.5,0,{transparent:!0,map:dn(70,50,(n)=>{for(let i in $i){let[s,r,o]=$i[i],a=35+Rt(s)-1.2,l=Rt(r)-Rt(s)+2.4;n.strokeStyle=Oy[i],n.lineWidth=0.5,n.strokeRect(a,25+kt(o)-1.2,l,2.4)}})}),0,0.06,0);t.rotation.x=-Oe/2,t.castShadow=!1});He("sockEsp",(e)=>{Ol(e,pr,16,Et,1),Ol(e,pr,16,at,1)});He("sockDrv",(e)=>{for(let t of Bl){let n=new bt;for(let i of Yu)for(let s=0;s<8;s++)Ol(n,i,1,t+s,1);e.add(n)}});He("joints",(e)=>{for(let t of[Et,at])for(let n=0;n<16;n++)Xu(e,pr+n,t);for(let t of Bl)for(let n of Yu)for(let i=0;i<8;i++)Xu(e,n,t+i)});He("rails",(e)=>{for(let t in $i){let[n,i,s]=$i[t],r=new bt,o=Rt(i)-Rt(n);r.position.set((Rt(n)+Rt(i))/2,-2.3,kt(s)),B(r,Ye(0.55,o),Cs).rotation.z=Oe/2;for(let a of[-1,1])B(r,new Fn(0.55,12,8),Cs,a*o/2,0,0),B(r,Ye(0.5,3.4),Cs,a*o/2,1.7,0);e.add(r)}});He("railDots",(e)=>{for(let t in $i){let[n,i,s]=$i[t];for(let r of[n,Math.round((n+i)/2),i]){let o=B(e,new Fn(1.15,16,12),Tn,Rt(r),-2.2,kt(s));o.scale.y=0.8}}});He("sleeves",(e)=>{for(let t in $i){let[n,i]=$i[t];B(e,Ye(1.05,Rt(i)-Rt(n)+1.4),oe(14688300,0.45)).rotation.z=Oe/2}});He("tRail",(e)=>{for(let t in $i){let[n,i,s]=$i[t],r=new bt;for(let o of[n,i])B(r,new Es(1.25,0.3,8,24),oe(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8}),Rt(o),-1.9,kt(s)).rotation.x=Oe/2;e.add(r)}});He("caps",(e)=>{for(let[t]of Bm){let n=ky();n.position.set(Rt(t),0,kt(16)),e.add(n)}});He("links",(e)=>{let t=(n,i,s,r,o,a=0.6)=>{let l=new bt,c=new P(Rt(n),-2.4,kt(i)),u=new P(Rt(s),-2.4,kt(r)),h=new On([c,new P(c.x+a,-4.4,c.z+Math.sign(u.z-c.z)*2.2),new P(u.x+a,-4.4,u.z-Math.sign(u.z-c.z)*2.2),u],!1,"centripetal");B(l,new Bn(h,50,0.85,12),o);for(let d of[c,u])B(l,new Fn(1.1,14,10),Tn,d.x,d.y,d.z);e.add(l)};t(1,Et,1,15,oe(14826318,0.45),-1.6),t(2,at,2,17,oe(2894390,0.45)),t(1,at,2,9,oe(15911244,0.45),0.3)});He("tEsp",(e)=>{for(let t of[Et,at])for(let n=0;n<15;n++)ta(e,pr+n,t)});He("tDrv",(e)=>{for(let t of Bl){let n=new bt;for(let i of Yu)for(let s=0;s<8;s++)ta(n,i,t+s);e.add(n)}});He("tCap",(e)=>{for(let[t]of Bm){let n=new bt;ta(n,t,15),ta(n,t,17),e.add(n)}});He("usb",(e)=>{B(e,Le(8,2.4,8.4,1),mt,-4,0,0),B(e,Le(17,6,11,1.6),oe(3355451,0.6),-15.5,0,0);let t=new On([new P(-23,0,0),new P(-34,-2,0),new P(-50,-10,8),new P(-75,-14.5,26)]);B(e,new Bn(t,40,1.7,12),oe(3355451,0.6))});He("led",(e)=>{B(e,Le(1.4,0.8,0.9),oe(16722474,0.3,0,{emissive:16720418,emissiveIntensity:3}),-14.6,13,kt(8)+9.2)});He("esp",(e)=>{let t=Fy();t.position.set(Rt(pr+7),12.5,kt(8)),e.add(t)});He("drv",(e)=>{for(let t of Bl){let n=By();n.position.set(Rt(21),12.5,kt(t+3.5)),e.add(n)}});var sn=(e)=>String.fromCharCode(153-e.charCodeAt(0))+e.slice(1),Ht=(e,t,n,i,s,r,o)=>({id:e,side:"under",a:t,an:n,b:i,bn:s,col:r,thick:o}),Zi={drvPower:[Ht("v1","K4","BAT row","X11","Driver 1, VM","red",1),Ht("g1","P2","GND row","X13","Driver 1, GND","black",1),Ht("v2","L4","BAT row","X2","Driver 2, VM","red",1),Ht("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[Ht("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),Ht("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),Ht("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),Ht("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),Ht("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),Ht("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[Ht("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),Ht("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[Ht("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),Ht("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),Ht("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),Ht("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[Ht("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),Ht("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),Ht("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),Ht("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[Ht("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[Ht("wl","E4","5V row","whiteL","white lights, resistors","red"),Ht("ws","I6","ESP32 pin 18","whiteS","white lights, short legs","white"),Ht("rs","J6","ESP32 pin 19","redL","red lights, resistors","yellow"),Ht("rg","K2","GND row","redS","red lights, short legs","black"),Ht("ol","C16","ESP32 pin 13","leftL","left yellow light, resistor","orange"),Ht("or","O6","ESP32 pin 23","rightL","right yellow light, resistor","blue"),Ht("og","M2","GND row","turnS","yellow lights, short legs","black")]},na=(e)=>Zi[e].map((t)=>[t.a,t.an,t.b,t.bn,["w_"+t.id]]),km=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],zm=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],kl=(e,t,n,i)=>i.slice(1).map((s,r)=>[n+(t-r),`Driver ${e}, ${i[r]}`,n+(t-r-1),`Driver ${e}, ${s}`,[]]),io={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},$u=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:na("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:na("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:na("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:na("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:na("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([e,t])=>io[e][0]<io[t][0]?[...io[e],...io[t],[]]:[...io[t],...io[e],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:kl(1,18,"R",km)},{k:"d1r",n:"Driver 1, motor side",p:kl(1,18,"X",zm)},{k:"d2l",n:"Driver 2, ESP32 side",p:kl(2,9,"R",km)},{k:"d2r",n:"Driver 2, motor side",p:kl(2,9,"X",zm)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([e,t,n,i])=>[e,"ESP32 pin "+t,n,"ESP32 pin "+i,[]])}],zy="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),Gy="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),Gm=(e)=>String.fromCharCode(65+e),Vm=(e,t)=>e.map((n,i)=>[Gm(i)+t,"ESP32 pin "+n,Gm(i+1)+t,i<14?"ESP32 pin "+e[i+1]:"empty leg",[]]),so=(e)=>$u.find((t)=>t.k==e),L2=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},so("rows"),so("apart"),{k:"e16",n:"ESP32 legs, row 16",p:Vm(zy,16)},{k:"e6",n:"ESP32 legs, row 6",p:Vm(Gy,6)},so("d1l"),so("d1r"),so("d2l"),so("d2r")],zl={k:"motor",n:"The 4 motors",ok:1,p:Zi.motors.map(([e,t,n,i,s],r)=>[t,`${e}, ${n}`,i,`${e}, ${s}`,[]])},Zu={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((e)=>[...e,[]])},Ju={k:"lgap",n:"Light wires touch nothing else",p:[["I6","ESP32 pin 18","J6","ESP32 pin 19",[]],["H6","ESP32 pin 5","I6","ESP32 pin 18",[]],["J6","ESP32 pin 19","K6","ESP32 pin 21",[]],["I6","ESP32 pin 18","I4","BAT row, row 4",[]],["J6","ESP32 pin 19","J4","BAT row, row 4",[]],["E4","5V row, row 4","E2","GND row, row 2",[]]]},Ku={k:"ygap",n:"Yellow wires touch nothing else",p:[["O6","ESP32 pin 23","N6","ESP32 pin 22",[]],["C16","ESP32 pin 13","D16","ESP32 pin 12",[]],["A16","ESP32 pin VIN","C16","ESP32 pin 13",[]],["O6","ESP32 pin 23","O4","BAT row, row 4",[]]]};var vi=(e,t)=>String.fromCharCode(64+t)+e;var Vy="5V CMD SD3 SD2 G13 GND G12 G14 G27 G26 G25 G33 G32 G35 G34 SN SP EN 3V3".split(" "),Hy="CLK SD0 SD1 G15 G2 G0 G4 G16 G17 G5 G18 G19 GND G21 RXD TXD G22 G23 GND".split(" "),Gl=-3,td=17,nd=7,Qu=15,id="GND PWMB BIN2 BIN1 STBY AIN1 AIN2 PWMA".split(" "),Wy="GND BO1 BO2 AO2 AO1 GND VCC VM".split(" "),ed=[18,24],Vl=[18,9],Is={};Vy.forEach((e,t)=>Gl+t>0&&(Is[vi(Gl+t,td)]="ESP32 "+e));Hy.forEach((e,t)=>Gl+t>0&&(Is[vi(Gl+t,nd)]="ESP32 "+e));Vl.forEach((e,t)=>{id.forEach((n,i)=>Is[vi(ed[0],e-i)]=`Driver ${t+1}, ${n}`),Wy.forEach((n,i)=>Is[vi(ed[1],e-i)]=`Driver ${t+1}, ${n}`)});var Hm={GND:[1,16,2],BAT:[1,10,4]};for(let e in Hm){let[t,n,i]=Hm[e];for(let s=t;s<=n;s++)Is[vi(s,i)]=e+" row"}Is.C1="the 2 resistors";var Rn=(e,t,n,i,s,r={})=>({id:e,net:t,col:n,thick:i,a:s[0],b:s.at(-1),way:s.slice(1,-1),...r}),ro=(e,t,n,i)=>Rn(e,t,"copper",0,n,{bare:1,dots:i}),qm={gnd:[ro("g1","GND",["B1","B16"],["B1","B3","B5","B10","B16"]),ro("g2","GND",["G15","G16","I16","I18"],["G15","G16","I16","I17","I18"]),Rn("g3","GND","black",1,["B16","G16"],{top:1}),Rn("g4","GND","black",1,["I17","R17"],{top:1,bend:"R18"})],bat:[ro("p1","BAT",["D1","D10"],["D1","D3","D5","D7","D10"]),ro("p2","BAT",["A22","A24","B24"],["A22","A23","A24","B24"]),Rn("p3","BAT","red",1,["D7",[7,1.6],[7.8,1],[21,1],"A22"],{top:1}),Rn("p4","BAT","red",1,["A23",[21.6,2.4],[21.6,8.6],"J23"],{top:1,bend:"K24"})],v33:[ro("v1","3V3",["Q18","Q19","B19","B18"],["Q18","Q19","N19","L19","K19","H19","E19","C19","B19","B18"]),...["N","K","H","E"].map((e,t)=>ro("v"+(t+2),"3V3",[e+19,e+18],[e+18])),Rn("v6","3V3","orange",0,["Q15","Q18"]),Rn("v7","3V3","orange",0,["L19","L24"]),Rn("v8","3V3","orange",0,["C19","C24"])],front:[Rn("f1","G32","yellow",0,["Q9",[9.3,16],[17.3,16],"P18"]),Rn("f2","G33","green",0,["Q8",[8,15.6],[8.6,15],[17.3,15],"O18"]),Rn("f3","G25","blue",0,["Q7",[7,13.6],[7.6,13],[17.3,13],"M18"]),Rn("f4","G26","purple",0,["Q6",[6,12.6],[6.6,12],[17.3,12],"L18"])],rear:[Rn("r1","G23","yellow",0,["G14",[14.5,6.1],[17.1,6.1],"G18"]),Rn("r2","G22","green",0,["G13",[13.4,5.2],[17.2,5.2],"F18"]),Rn("r3","G21","blue",0,["G10",[11.2,6],[12.7,4],[17.3,4],"D18"]),Rn("r4","G19","purple",0,["G8",[8.7,6],[10.8,5.5],[12.1,3],[17.3,3],"C18"])],sense:[Rn("n1","G34","white",0,["C1",[0,3.7],[0,16.2],[0.2,18.2],[0.8,18.65],[9.8,18.65],[10.7,18.1],"Q11"])]};var Ii=(e,t,n,i,s,r,o,a,l)=>({id:e,net:t,h:n,to:i,col:s,thick:r,n:o,old:a,dir:l}),sd={power:[Ii("sb","BAT","D3","D3","red",1,"Switch, the battery +","J4","f"),Ii("pg","GND","B3","B3","black",1,"Protection board P-","G2","f"),Ii("ip","BAT","D5","D5","red",1,"5V module IN+","K4","f"),Ii("im","GND","B5","B5","black",1,"5V module IN-","J2","f")],motors:[["Front left",14,"AO1",15,"AO2","X14","X15"],["Front right",17,"BO1",16,"BO2","X17","X16"],["Rear left",5,"AO1",6,"AO2","X5","X6"],["Rear right",8,"BO1",7,"BO2","X8","X7"]].flatMap(([e,t,n,i,s,r,o],a)=>[Ii("m"+a+0,`D${a<2?1:2} ${n}`,null,vi(24,t),"red",1,`${e} motor, tab 1`,r,"r"),Ii("m"+a+1,`D${a<2?1:2} ${s}`,null,vi(24,i),"black",1,`${e} motor, tab 2`,o,"r")]),lights:[Ii("ws","G13","R1","Q1","white",0,"White lights, short legs","I6","b"),Ii("lg","GND","R2","Q2","black",0,"Red and yellow lights, short legs","K2 and M2","b"),Ii("ol","G12","R3","Q3","orange",0,"Left yellow light, resistor","C16","b"),Ii("or","G14","R4","Q4","blue",0,"Right yellow light, resistor","O6","b"),Ii("rs","G27","R5","Q5","yellow",0,"Red lights, resistors","J6","b")]},Xy=Object.values(qm).flat(),qy=Object.values(sd).flat();var Yy=new Set([...Xy.flatMap((e)=>e.dots||[e.a,e.b]),...qy.map((e)=>e.to)]),$y=[td,nd].flatMap((e)=>Array.from({length:Qu},(t,n)=>n+1).filter((t)=>t==1||t==Qu||Yy.has(vi(t,e))).map((t)=>[t,e])),O2=Vl.flatMap((e)=>ed.flatMap((t)=>id.map((n,i)=>[t,e-i]))),xi=(e,t,n=[])=>[e,Is[e],t,Is[t],n.map((i)=>"w_"+i)],ju=(e)=>qm[e].map((t)=>xi(t.a,t.b,[t.id])),Wm=(e)=>{let t=(i)=>$y.some((s)=>s[0]==i&&s[1]==e),n=[];for(let i=1;i<Qu;i++)if(t(i)||t(i+1))n.push(xi(vi(i,e),vi(i+1,e)));return n},oo=(e,t)=>id.slice(1).map((n,i)=>xi(vi(t,Vl[e]-i),vi(t,Vl[e]-i-1))),Xm=[["D8","B8"],["D8","Q18"],["Q18","R18"],["K24","L24"],["B24","C24"],["K24","I24"]].map(([e,t])=>xi(e,t)),F2=[{k:"eback",n:"ESP32 socket, row Q",at:"legs",p:Wm(td)},{k:"efront",n:"ESP32 socket, row G",at:"legs",p:Wm(nd)},{k:"d1l",n:"Driver 1, number 18",at:"legs",p:oo(0,18)},{k:"d1r",n:"Driver 1, number 24",at:"legs",p:oo(0,24)},{k:"d2l",n:"Driver 2, number 18",at:"legs",p:oo(1,18)},{k:"d2r",n:"Driver 2, number 24",at:"legs",p:oo(1,24)},{k:"gnd",n:"GND, the black line",ok:1,at:"lines",p:[xi("B1","B16",["g1"]),xi("B8","G15",["g1","g2","g3"]),xi("B8","I18",["g1","g2","g3"]),xi("B8","R18",["g1","g2","g3","g4"])]},{k:"bat",n:"Battery power, the red line",ok:1,at:"lines",p:[xi("D1","D10",["p1"]),xi("D8","B24",["p1","p2","p3"]),xi("D8","K24",["p1","p2","p3","p4"])]},{k:"v33",n:"3.3V, the orange line",ok:1,at:"lines",p:["Q18","N18","L24","K18","H18","E18","C24","B18"].map((e,t)=>xi("Q15",e,["v6","v1",...[[],["v2"],["v7"],["v3"],["v4"],["v5"],["v8"],[]][t]]))},{k:"apart",n:"The 3 lines must be apart",at:"lines",p:Xm},{k:"front",n:"Signals for the front wheels",ok:1,at:"wires",p:ju("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,at:"wires",p:ju("rear")},{k:"sense",n:"Battery check wire",ok:1,at:"wires",p:ju("sense")},{k:"again",n:"The 3 lines again",at:"wires",p:Xm},{k:"s1",n:"Driver 1, number 18, again",at:"wires",p:oo(0,18)},{k:"s2",n:"Driver 2, number 18, again",at:"wires",p:oo(1,18)}];var Zy=(e)=>new P(...e),Ym=(e,t,n,i)=>B(e,new Bn(new On(t.map(Zy),!1,"centripetal"),40,n,10),i),mr=(e,t,n,i,s,r,o,a=28)=>{let l=B(e,Ye(t,n,a),i,s,r,o);return l.rotation.x=Oe/2,l},Jy=oe(1052692,0.7),Ky=[15759900,15759900,7027222,13214266],ao=(e,t)=>[e-3,t,51],gr=(e,t)=>[e-3,t,38],_r=(e,t)=>[e+3,t,55];function Hl(e,t,n,i){let s=i==16777215;He(e+"A",(r)=>{let o=oe(s?15331583:i,0.18,0,{transparent:!0,opacity:s?0.55:0.72,emissive:i,emissiveIntensity:s?0.06:0.18});mr(r,2.9,1,o,t,n,71),mr(r,2.5,5.6,o,t,n,74.2),B(r,new Fn(2.5,28,18),o,t,n,77),B(r,Le(1.5,0.5,3.4),mt,t-1,n,73.4),B(r,Le(0.9,0.5,4.2),mt,t+1,n,73.8),Ym(r,[[t-1.27,n,71],[t-1.27,n,68.4],[t-3,n,65],[t-3,n,58],[t-3,n,50.6]],0.32,mt),Ym(r,[[t+1.27,n,71],[t+1.27,n,68.4],[t+3,n,65],[t+3,n,60],[t+3,n,54.8]],0.32,mt)}),He(e+"R",(r)=>{let o=oe(14205588,0.55);mr(r,0.3,13.6,mt,t-3,n,44.6,10),mr(r,1.05,4.4,o,t-3,n,44.6);for(let a of[-1,1])mr(r,1.3,1.5,o,t-3,n,44.6+a*2.4);Ky.forEach((a,l)=>mr(r,l==3?1.33:1.09,0.55,oe(a,0.5),t-3,n,[46.5,45.4,44.2,42.2][l]))}),He(e+"B",(r)=>{let o=B(r,new Fn(0.85,18,12),Tn,...ao(t,n));o.scale.z=1.8}),He(e+"H",(r)=>[[ao(t,n),5],[gr(t,n),6],[_r(t,n),6]].forEach(([o,a])=>mr(r,1.05,a,Jy,o[0],o[1],o[2]-0.4,20))),He(e+"G",(r)=>{for(let[o,a]of[[4,0.5],[7,0.2]]){let l=B(r,new Fn(o,24,16),new Xo({color:s?16777215:i,transparent:!0,opacity:a,depthWrite:!1}),t,n,76);l.castShadow=l.receiveShadow=!1}})}function $m(e){let t=[];for(let a in Y)if(a.startsWith("w_")){let[,l,c]=Y[a].children;t.push({id:a,o:[Y[a]],e:[l.position,c.position]})}for(let a of["mbred","mbblk"])if(Y[a])t.push({id:a,o:[Y[a]],e:[]});if(Y.links?.children.forEach((a,l)=>t.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),Y.mstub)for(let a=0;a<Y.mstub.children.length;a+=2){let[l,c]=Y.mstub.children.slice(a,a+2);t.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>Y[a]?a=="dmm"?Y[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):Y[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(Y).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return e.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of t)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((u)=>o(c,u)))))l.o.forEach(a)}),e.show=(a)=>{Object.assign(i,a),e.repose()},e.shown=()=>t.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||Y.links.visible)&&(a.id!="mstub"||Y.mstub.visible)).map((a)=>a.id),e}var lo=new Kr({color:16101376}),jy=new Kr({color:13209344}),Wl=oe(3812352,0.9),rd=oe(1315863,0.38),Qy=oe(12172482,0.38,0.75),Zm=oe(14262362,0.3,0.85),Jm=oe(15331826,0.3,0,{transparent:!0,opacity:0.62,side:hi}),jm=(e,t,n)=>new ln(new _l(e,{depth:t,bevelEnabled:!1,curveSegments:20}),n),Xl=(e,t,n,i,s)=>{let r=jm(t,n,s);return r.rotation.x=Oe/2,r.position.y=i+n,r.castShadow=r.receiveShadow=!0,e.add(r),r},ql=(e,t,n,i,s)=>{let r=jm(t,i,s);return r.rotation.y=Oe/2,r.position.set(n,9.4,0),r.castShadow=r.receiveShadow=!0,e.add(r),r},Km=(e,t,n,i,s)=>{let r=new Ts;return r.moveTo(e+i,-n),r.lineTo(t-s,-n),r.quadraticCurveTo(t,-n,t,-n+s),r.lineTo(t,n-s),r.quadraticCurveTo(t,n,t-s,n),r.lineTo(e+i,n),r.quadraticCurveTo(e,n,e,n-i),r.lineTo(e,-n+i),r.quadraticCurveTo(e,-n,e+i,-n),r},Yl=(e,t)=>{let n=new Io;return t(n),e.holes.push(n),e},od=(e,t)=>{let n=new Ts,i=Math.asin(t/e);return n.absarc(0,0,e,-i,i,!1),n.absarc(0,0,e,Oe-i,Oe+i,!1),n},ia=[[-21.2,18.1,-8.9],[-21.2,18.1,8.9]];function $l(){let e=new bt;Xl(e,Km(0,37.4,11.25,0.6,4),18.8,0,lo),ql(e,od(11.4,9.2),-10.5,10.6,lo),B(e,Le(10,15,19.6,0.8),lo,-5.2,9.4,0);{let t=Km(37,42.2,2.8,0.2,1.2);Yl(t,(n)=>n.absarc(39.8,0,1.5,0,Oe*2,!0)),Xl(e,t,2.2,8.3,lo)}B(e,Le(37.2,0.12,22.7),jy,18.7,9.4,0);for(let t of[18.85,-0.05])for(let n of[-8.8,8.8])B(e,Ye(1.6,0.1,20),Wl,5.4,t,n).castShadow=!1;for(let t of[-9.2,9.2])B(e,Ye(0.9,0.1,16),Wl,1.6,18.85,t).castShadow=!1,B(e,Ye(0.7,0.1,16),Wl,34.6,18.85,t).castShadow=!1,B(e,Ye(1.7,0.5,16),mt,2.6,-0.2,t*0.66);B(e,Ye(1.9,1.6,20),lo,14.4,-0.7,0);{let t=B(e,new Xn(6,12),oe(16777215,0.6,0,{transparent:!0,map:dn(6,12,(n)=>{n.strokeStyle="#d99f00",n.lineWidth=0.5,n.beginPath(),n.roundRect(0.6,0.6,4.8,10.8,1.6),n.stroke(),n.beginPath();for(let[i,s,r,o]of[[1.7,3,4.3,3],[1.7,5,4.3,5],[3,3,3,5],[1.7,7,4.3,7],[1.7,9,4.3,9],[3,7,3,9]])n.moveTo(i,s),n.lineTo(r,o);n.stroke()})}),4.4,18.87,0);t.rotation.x=-Oe/2,t.castShadow=!1}B(e,Ye(2.7,37,24),no,25.3,9.4,0),B(e,Ye(1,0.1,16),Wl,25.3,27.95,0),ql(e,od(10,7.7),-18.6,8.4,Qy),ql(e,od(10.05,7.75),-23.6,5.2,rd);{let t=B(e,Ye(6,1.6,32),rd,-24.2,9.4,0);t.rotation.z=Oe/2;let n=B(e,Ye(1,1.6,16),mt,-25.6,9.4,0);n.rotation.z=Oe/2}for(let t of[-9.9,9.9])B(e,Le(3,3.6,0.5),rd,-19.4,9.4,t);for(let t of[18.5,-0.5]){let n=new Ts;for(let[i,[s,r]]of[[-25.4,-4.4],[-13.4,-4.4],[-12.2,-6],[-3.4,-6],[-3.4,6],[-12.2,6],[-13.4,4.4],[-25.4,4.4]].entries())n[i?"lineTo":"moveTo"](s,r);Yl(n,(i)=>{i.moveTo(-10.8,-3.2),i.lineTo(-10.8,3.2),i.lineTo(-5.2,3.2),i.lineTo(-5.2,-3.2)}),Xl(e,n,0.8,t,Jm).castShadow=!1,B(e,Le(2.6,1.8,4.6,0.3),lo,-7,t>0?19.2:-0.4,0)}{let t=new Ts;t.absellipse(0,0,8,9.9,0,Oe*2,!1),Yl(t,(n)=>n.absellipse(0,0,4.9,6.3,0,Oe*2,!0)),ql(e,t,-26,0.8,Jm).castShadow=!1}for(let t of[-1,1]){let n=new Ts;n.moveTo(-22.5,t*4.2),n.lineTo(-19.9,t*4.2),n.lineTo(-19.9,t*10.2),n.lineTo(-20.6,t*10.9),n.lineTo(-21.8,t*10.9),n.lineTo(-22.5,t*10.2),Yl(n,(s)=>s.absellipse(-21.2,t*8.9,0.75,1.1,0,Oe*2,!0));let i=Xl(e,n,0.4,17.5,Zm);i.material=Zm}return e}function Zl(){let e=new bt,t=B(e,new Fn(3.4,28,18),oe(13202474,0.5),-21.2,21,0);t.scale.y=0.42;let n=B(e,new Xn(5,2.6),oe(16777215,0.6,0,{transparent:!0,map:dn(5,2.6,(i)=>ot(i,"104",2.5,1.3,2,"#2a1408"),24)}),-21.2,22.5,0);n.rotation.set(-Oe/2,0,-Oe/2),n.castShadow=!1;for(let[i,s,r]of ia)B(e,new Bn(new On([[i,20.6,Math.sign(r)*2.6],[i,20.7,Math.sign(r)*5.4],[i,19.6,r*0.92],[i,s-0.8,r]].map((o)=>new P(...o)),!1,"centripetal"),24,0.3,8),mt);return e}var Qm=0.213,eg=3.5,co=(e,t,n,i,s)=>{let r=new bt;return r.position.set(t,n,i),r.rotation.y=s,e.position.y=eg,e.rotation.z=Qm,r.add(e),r},Jl=(e,t,n,i,s)=>{let r=new P(...e).applyAxisAngle(new P(0,0,1),Qm);return r.y+=eg,r.applyAxisAngle(new P(0,1,0),s),[r.x+t,r.y+n,r.z+i]};var re=-9,hs=(e)=>new P(...e),Ls=(e,t,n,i)=>He(e,(s)=>{let r=new bt;r.position.set(t,re,n),i(r),s.add(r)}),Kl=(e,t,n,i,s,r)=>{let o=B(e,new Xn(t,n),oe(16777215,0.6,0,{transparent:!0,map:dn(t,n,s,r)}),0,i,0);return o.rotation.x=-Oe/2,o.castShadow=!1,o};Ls("holder",-150,-36,(e)=>{B(e,Le(77,2,41,0.6),An,0,1,0);for(let t of[-20,0,20])B(e,Le(77,14,1.6,0.4),An,0,8,t);for(let t of[-37.8,37.8])B(e,Le(1.6,14,41,0.4),An,t,8,0);for(let[t,n]of[[-36,-10],[36,10]])for(let i=0;i<4;i++){let s=B(e,new Es(5.4-i*0.9,0.5,8,24),mt,t-Math.sign(t)*i*1.3,10,n);s.rotation.y=Oe/2}for(let[t,n]of[[36,-10],[-36,10]])B(e,Ye(3.6,1.6),_i,t,10,n).rotation.z=Oe/2;for(let[t,n]of[[39,-10],[39,10],[-39,10]])B(e,Ye(2.6,0.9,6),_i,t,10,n).rotation.z=Oe/2;B(e,Ye(0.45,20),mt,-36,7.5,0).rotation.x=Oe/2,Kl(e,70,38,2.1,(t)=>{t.save(),ot(t,"-",14,9,7,"#c9c5dd"),ot(t,"+",58,9,7,"#c9c5dd"),ot(t,"+",12,29,7,"#c9c5dd"),ot(t,"-",56,29,7,"#c9c5dd"),t.restore()})});Ls("cells",-150,-36,(e)=>{for(let[t,n]of[[-10,1],[10,-1]]){let i=new bt,s=B(i,Ye(9.1,65,40),oe(16777215,0.45,0,{map:dn(57,65,(r)=>{r.fillStyle="#2f9e52",r.fillRect(0,0,57,65);for(let o of[14,42])ot(r,"18650",o,26,5,"#fff"),ot(r,"3.7V",o,34,5,"#fff")},10)}));B(i,Ye(9.12,0.8,40),oe(15263976,0.5),0,32.6,0),B(i,Ye(3,1.6),mt,0,33.6,0),i.rotation.z=-n*Oe/2,i.position.set(0,11.4,t),e.add(i);for(let[r,o]of[["+",n*25],["-",-n*25]]){let a=Kl(e,12,12,20.6,(l)=>{l.fillStyle=r=="+"?"#d42b3a":"#15151a",l.beginPath(),l.arc(6,6,5.4,0,7),l.fill(),ot(l,r,6,6.3,9,"#fff")});a.position.x=o,a.position.z=t}}});Ls("fuse",-92,28,(e)=>{let t=(n,i,s,r)=>{B(e,Ye(n,i,32),s,r,7,0).rotation.z=Oe/2};t(6.4,13,oe(1776416,0.5),11),t(7.6,3,oe(2763312,0.5),3.5),t(7,1.6,oe(10134445,0.5),1),t(5.4,9,oe(1776416,0.5),-4),t(4.6,9,oe(2105382,0.5),-12),B(e,Le(6,0.6,3.6),mt,-20,7,0),B(e,Le(4,0.6,6),mt,-10,9,5.4)});var ze={bm:["B-",-18.5,-7.4],mid:["BM",-18.5,0],bp:["B+",-18.5,7.4],pm:["P-",18.5,-4.4],pp:["P+",18.5,4.4]};Ls("bms",-76,-6,(e)=>{e.position.y=re+1.6,bi(e,44,22,1195924,(t)=>{for(let n in ze){let[i,s,r]=ze[n];t.fillStyle="#c9ced4",t.fillRect(22+s-2.6,11+r-1.9,5.2,3.8),ot(t,i,22+s+(s<0?5.6:-5.6),11+r,3,"#fff")}ot(t,"HX-2S-JH20",22,19.4,2.6,"#cfe0ff")},1.6);for(let t of[-3,6])for(let n of[-6.4,1])B(e,Le(6,2.2,6,0.3),Kn,t,1.1,n),B(e,Le(1.4,0.8,5),mt,t+3.6,0.5,n)});Ls("switch",-46,56,(e)=>{B(e,Le(21,2,15,0.6),oe(1776416,0.5),0,13,0),B(e,Le(19,12,12.6,0.6),oe(2105382,0.6),0,6.5,0);let t=B(e,Le(16,4,10,1),oe(2894899,0.4),0,14.4,0);t.rotation.z=0.16,Kl(t,14,8,2.05,(n)=>{ot(n,"I",3.4,4,5,"#fff"),ot(n,"O",10.6,4,5,"#fff")});for(let n of[-10.5,10.5])B(e,Le(5,0.7,4),mt,n+Math.sign(n)*1.6,5,0);B(e,Le(24,1.6,18,0.6),oe(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),0,11.6,0).name="lit"});He("press",(e)=>{let t=oe(16762967,0.35,0,{emissive:16753183,emissiveIntensity:0.5}),n=B(e,Ye(3.4,8,24,0.1),t,0,4,0);B(e,Ye(1.5,12),t,0,13,0)});var Ds={ip:["IN+",-9.3,6.6],im:["IN-",-9.3,-6.6],op:["OUT+",9.3,6.6],om:["OUT-",9.3,-6.6]};Ls("buck",26,58,(e)=>{e.position.y=re+1.6,bi(e,22.1,16.8,1018445,(n)=>{for(let i in Ds){let[s,r,o]=Ds[i],a=11.05+r,l=Math.sign(o);n.strokeStyle="#f2f5f2",n.lineWidth=0.22,n.strokeRect(a-1.25,8.4+(l>0?2.8:-7.85),2.5,5.05);for(let c of[4.06,6.6]){let u=8.4+l*c;if(n.fillStyle="#d6dade",l>0)n.fillRect(a-0.85,u-0.85,1.7,1.7);else n.beginPath(),n.arc(a,u,0.9,0,7),n.fill();n.fillStyle="#10141a",n.beginPath(),n.arc(a,u,0.5,0,7),n.fill()}ot(n,s,a-Math.sign(r)*3.2,8.4+l*7.3,1.35,"#fff")}},1.4),B(e,Le(7.4,3.8,7.4,0.7),oe(9276038,0.5,0.3),3.6,1.9,-1.2);let t=B(e,new Xn(6,4),oe(16777215,0.6,0,{transparent:!0,map:dn(6,4,(n)=>ot(n,"4R7",3,2.1,2.8,"#26262a"),40)}),3.6,3.83,-1.2);t.rotation.x=-Oe/2,t.castShadow=!1,B(e,Le(4.9,1.5,3.9,0.2),Kn,-3.4,0.75,0.4);for(let n of[-1.8,2.6])for(let i=0;i<4;i++)B(e,Le(0.45,0.3,1),mt,-5.3+i*1.27,0.2,n);B(e,Le(4.4,1.6,2.3,0.2),Kn,-3.8,0.8,-3.5);for(let n of[-9.3,9.3]){B(e,Le(1.6,1.2,2),oe(12159578,0.5),n,0.6,0);for(let i of[-1.3,1.3])B(e,Le(1.6,1.25,0.6),Tn,n,0.6,i)}for(let n of[-5.6,-3,-0.4])As(e,n,5.2)});var br={gnd:["GND",17.4,-6.6],bat:["BAT",17.4,6.6]};Ls("charge",-76,-56,(e)=>{e.position.y=re+1.6,bi(e,39,18,1220698,(t)=>{for(let n in br){let[i,s,r]=br[n];t.fillStyle="#d6dade",t.beginPath(),t.arc(19.5+s,9+r,1.5,0,7),t.fill(),ot(t,i,19.5+s-4.2,9+r,2.3,"#fff")}},1.6),B(e,Le(8,3.2,9,1.2),mt,-17.4,1.6,0),B(e,Le(7,4,7,0.5),oe(10396070,0.5),-5,2,4.4),B(e,Le(5,1.5,4),Kn,-2,0.7,-4),B(e,Le(5,1.5,4),Kn,5,0.7,-4)});var jl=[0,re,-6,Oe/2],xr=ia.map((e)=>Jl(e,...jl));He("mbig",(e)=>e.add(co($l(),...jl)));He("mbcap",(e)=>e.add(co(Zl(),...jl)));[["mbred","red",0],["mbblk","black",1]].forEach(([e,t,n])=>He(e,(i)=>{let[s,r,o]=xr[n],a=n?1:-1;B(i,new Bn(new On([[s,r+0.3,o],[s+a*4,r+1.6,o+1.5],[s+a*11,r-4,o+6],[s+a*16,re+2,o+16],[s+a*15,re+1.4,o+44]].map(hs),!1,"centripetal"),70,0.95,12),oe({red:14688300,black:2434348}[t],0.45));let l=new On([[s-a*1,r-0.4,o],[s,r+0.3,o],[s+a*1.4,r+1.1,o+0.5]].map(hs));B(i,new Bn(l,12,0.5,8),Cs)}));He("mbdot",(e)=>xr.forEach(([t,n,i])=>{let s=B(e,new Fn(1.5,18,12),Tn,t,n+0.3,i);s.scale.y=0.6}));He("mbglue",(e)=>xr.forEach(([t,n,i],s)=>{B(e,new Fn(4.2,24,16),oe(16774876,0.25,0,{transparent:!0,opacity:0.5}),t+(s?0.8:-0.8),n+0.6,i+0.4).scale.set(0.85,0.55,0.8)}));He("iron2",(e)=>{let t=new bt;B(t,Ye(1.3,7,20,0.25),oe(13209434,0.35,0.8),0,3.5,0),B(t,Ye(2,16),mt,0,15,0),B(t,Ye(3.4,3),oe(2763312,0.6),0,24,0),B(t,Ye(3,34),oe(4156415,0.5),0,42,0),t.scale.setScalar(0.7),e.add(t)});He("plug",(e)=>{let t=new bt;t.position.set(-97,re+3.2,-56),B(t,Le(7,2.6,8.4,1),mt,-1.5,0,0),B(t,Le(7,6,11,1.6),oe(15921902,0.5),-8,0,0),B(t,new Bn(new On([[-9,0,-4],[-9,1,-14],[-6,0,-30],[6,-1,-52]].map(hs)),40,1.8,12),oe(15921902,0.5)),e.add(t)});He("chled",(e)=>B(e,Le(2.4,1.2,1.6),oe(16724016,0.3,0,{emissive:16719904,emissiveIntensity:3}),-66,re+2.4,-50));var vr=(e,t)=>{let n=24*(1-Me(t,0,0.28))+24*Me(t,0.78,1),i=Y.iron2.children[0];if(Y.iron2.visible=t>0&&t<1,!Y.iron2.visible)return!1;return i.position.set(e[0]+n*0.5,e[1]-0.6-n,e[2]+n*0.25),cs(i,-0.5,1,-0.3),!0},qn=(e,t,n)=>{let i=Y[e].children[0].position,[,s,r]=t[n];return[i.x+s,re+2,i.z+r]},tg=(e)=>{let t=Y.switch.children[0];t.children[2].rotation.z=e?0.27:-0.27,t.children.find((n)=>n.name=="lit").visible=!!e},us=(e,t,n,i)=>{Y.press.visible=e>t&&e<n+0.7,Y.press.position.set(i?-40.5:-51.5,re+16+22*(1-Me(e,t,n))+22*Me(e,n+0.2,n+0.7),56)};var eS=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],tS=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],rn=10,Pt=17,ud=0,cd=2,ra=(e)=>e*Oe/10,Ql=(e,t)=>[Math.sin(ra(e))*t,cd-Math.cos(ra(e))*t],ho=(e)=>new P(...e),hd={red:[23,38],black:[23,52]},sa="",Qn,yr,sg,ec;He("dmm",(e)=>{Qn=new bt,e.add(Qn),B(Qn,Le(70,24,126,5),oe(1710623,0.6),0,12,0);let t=B(Qn,new Xn(66,122),oe(16777215,0.6,0,{map:dn(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of tS)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,cd,30,ra(s)-Oe/2-0.11,ra(r)-Oe/2+0.11),i.stroke();eS.forEach((s,r)=>{let[o,a]=Ql(r,24.6);ot(i,s,o,a,r==rn||r==Pt?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=Ql(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=Ql(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}ot(i,"DCV",-27,-25,3.4,"#fff"),ot(i,"ACV",27,-25,3.4,"#fff"),ot(i,"Ω",-14,32,4.4,"#4fc06a"),ot(i,"DT-830B",-18,42,4,"#fff"),ot(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),ot(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),ot(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),ot(i,"COM",12.5,52,3.4,"#fff"),ot(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);t.rotation.x=-Oe/2,t.castShadow=!1;for(let[i,s]of[[29,32],...Object.values(hd)])B(Qn,Ye(3.4,0.8),An,i==29?29:i,24.3,s);let n=B(Qn,new Xn(50,21),oe(16777215,0.35,0,{map:dn(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!sa)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle";let s=/^-?1$/.test(sa);i.textAlign=s?"left":"right",i.fillText(sa,s?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Oe/2,n.castShadow=!1,sg=n.material.map,yr=new bt,yr.position.set(0,24,cd),Qn.add(yr),B(yr,Ye(17,4,48),oe(986899,0.5),0,2,0),B(yr,Le(8,5,32,1.5),oe(2105382,0.5),0,5.5,0),B(yr,Le(1.6,0.5,9),oe(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),ec=B(Qn,new Es(4.3,0.55,10,32),oe(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),ec.rotation.x=Oe/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=hd[i];B(Qn,Ye(3,9),oe(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=Fl(e,i);s.name="tip"}for(let i of[14164783,2434348])B(e,new Zn,oe(i,0.5)).name="lead";for(let i of[0,1]){let s=B(e,new Es(2.6,0.45,8,32),new Xo({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Oe/2}});var dd=(e)=>Y.dmm.children.filter((t)=>t.name==e),ad=dd("tip"),nS=dd("lead"),iS=dd("halo"),sS=(e)=>{if(e!=sa)sa=e,sg.userData.go()},rS=(e)=>{let t=Math.floor(e);return ra(t)+(e-t)*Oe/10},oS=(e)=>{yr.rotation.y=-rS(e);let[t,n]=Ql(Math.round(e),24.6);ec.position.set(t,24.6,n),ec.visible=Math.round(e)!=0};var Ji=(e,t,n)=>new Wn().setFromUnitVectors(Ps,ho([e,t,n]).normalize()),aS={1:[Ji(0.4,-1,-0.75),Ji(-0.4,-1,-0.75)],"-1":[Ji(0.4,1,0.75),Ji(-0.4,1,0.75)]},ht=2.8,Zt=1.5;function gt(e,{to:t=rn,from:n=t,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:u,lean:h,halo:d=1,lead:m=Zt,good:_=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let x=m+e.length*ht+0.2,f=t==Pt?"0.00":"1",g=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],M=(E)=>{let T=Math.floor((E-m)/ht);return E<m?[-1,0]:[Math.min(T,e.length-1),E-m-Math.min(T,e.length-1)*ht]};return{play:{d:x,f:(E)=>{c?.(E),Qn.position.set(...i),Qn.scale.setScalar(s),Qn.rotation.x=o>0?0:Oe;let T=Me(E,0.2,1.1),[p,y]=M(E),C=(z)=>e[z]?.[8]??t,N=C(Math.max(p,0)),I=N==Pt+1?"00.0":N>=rn&&N<=rn+4?"1":"0.00";oS(p<1?n+(N-n)*T:C(p-1)+(N-C(p-1))*Me(y,0.1,0.75));let V=p<1?g:e[p-1],U=p<0?g:e[p],O=Me(y,0,0.85),W=p>=0&&y>0.85&&!e[p][7],Q=p<0?"":e[p][2],F=typeof Q=="function"?Q(y):Q;sS(nc&&W?F=="1"?"00.3":I:n==ud&&E<0.5?"":!W?I:y<1.05&&F!="1"&&N==Pt?(+F*0.93).toFixed(2):F),ad.forEach((z,q)=>{if(z.scale.setScalar(r*0.75),z.quaternion.copy((h||aS[o])[q]),z.position.set(...[0,1,2].map((Ee)=>V[q][Ee]+(U[q][Ee]-V[q][Ee])*O)),V[q].some((Ee,Se)=>Math.abs(Ee-U[q][Se])>0.1))z.position.y+=o*Math.sin(O*Oe)*14;if(W&&!q&&e[p][9])z.position.x+=e[p][9]*Me(y,1.1,2.6);z.updateMatrix()}),iS.forEach((z,q)=>{if(z.visible=W,W){if(z.position.set(...U[q]),z.position.y+=o*0.3,!q&&e[p][9])z.position.x+=e[p][9]*Me(y,1.1,2.6);z.scale.setScalar(d*r*(0.75+0.3*Math.abs(Math.sin((y-0.85)*4)))),z.material.color.set(nc?16727536:U[3]===!1?16762967:8188570)}}),Qn.updateMatrix(),nS.forEach((z,q)=>{let[Ee,Se]=hd[q?"black":"red"],K=ho([Ee,32,Se]).applyMatrix4(Qn.matrix),le=ho([0,36,0]).applyMatrix4(ad[q].matrix),Ne=ho([0,1,0]).applyQuaternion(ad[q].quaternion),ce=i[1]+o*3,ue=new On([K,K.clone().add(ho([5,o*5,0])),ho([K.x+(le.x-K.x)*0.5,ce+o*(10+q*3),Math[o>0?"max":"min"](K.z,le.z)+o*(4+q*5)]),le.clone().addScaledVector(Ne,11),le],!1,"centripetal");z.geometry.dispose(),z.geometry=new Bn(ue,48,0.95*r/1.5,8)});let te=new Set(p>=0&&(W||e[p][7]&&y>1.3)?e[p][4]||[]:[]);for(let z of ld)if(!te.has(z))ng(z).material=ig[z],ld.delete(z);for(let z of te){let q=ng(z);if(q.material!=tc)ig[z]=q.material,q.material=tc,ld.add(z)}},lead:m,list:e},say:(E)=>{let[T,p]=M(E);if(T<0)return[];if(e[T][7])return[[e[T][5],...a]];if(e[T][6]==="")return[[e[T][5],...a]];let y=e[T][6]||(e[T][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(u?"":`${T+1} of ${e.length}: `)+e[T][5],...a],[`Good: ${y}`,..._,"good"]]}}}var ng=(e)=>{let[t,n]=e.split(":"),i=Y[t];return n?i.children[n].children[0]:i.children[0]},tc=oe(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),ld=new Set,ig={};var nc=!1,rg=()=>nc,og=(e)=>{nc=!!e,tc.color.set(e?16727536:8188570),tc.emissive.set(e?14684368:4186218)};var fd=(e)=>[Rt(e.charCodeAt(0)-64),-2.9,kt(19-+e.slice(1))],Di=(e,t,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",e,t],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",t]],oa=(e)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",e]],sc="Batteries, ESP32 and drivers <b>out</b>, no USB cable. Dial on <b>200 Ω</b>.",uo="Must be connected",rc="Must not touch",Li="Measure volts",oc="Measure parts";He("blob",(e)=>{B(e,new Fn(1,18,12),oe(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var pd=(e)=>/ row/.test(e),lS=[Ji(0.95,1,0.12),Ji(-0.95,1,0.12)],ic=([e,t])=>Math.hypot(e[0]-t[0],e[2]-t[2])<4;function Sr(e,t,n={}){let i=n.at||fd,s=n.name||sn,r=e.p.map(([l,,c])=>[i(l),i(c)]),o=(l)=>Math.max(0,Math.min(e.p.length-1,Math.floor((l-Zt)/ht))),a=e.p.map(([l,,c,,u],h)=>[...r[h],n.read||(e.ok?"00.4":"1"),!!e.ok,u,e.ok?`${s(l)} to ${s(c)}`:`${s(l)} and ${s(c)}, not connected`,n.good]);return{hide:1,h:"",t:"",on:[...t,"dmm","blob"],flip:1,far:1,view:n.view||[134,92,5,-20],lab:[],zoom:(l)=>{let c=o(l),[u,h]=r[c],d=s(e.p[c][0]),m=s(e.p[c][2]);return ic(r[c])?[{p:u.map((_,x)=>(_+h[x])/2),w:24,q:`Red ${d}, black ${m}`,marks:[[d,-1,...u],[m,1,...h]]}]:[{p:u,w:15,q:`Red tip: ${d}`,c:"rd"},{p:h,w:15,q:`Black tip: ${m}`}]},...gt(a,{plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,halo:ic(r[0])?0.5:0.75,lean:lS,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:(l)=>{let[c,u]=r[o(l)],h=Y.blob.children[0];Y.blob.visible=rg()&&!e.ok&&ic([c,u]),h.position.set((c[0]+u[0])/2,-2.9,(c[2]+u[2])/2),h.rotation.y=Math.abs(c[0]-u[0])>1?Oe/2:0}})}}var ag=(e)=>e.split(",")[0],cg=[["A16","A4"],["B6","B2"],["A6","B10"]],hg=[...cg,...["drvPower","drv3v3","standby","front","rear"].flatMap((e)=>Zi[e].map((t)=>[t.a,t.b]))],lg=(e,t,n)=>{if(pd(t))return"";let i=n.flatMap(([s,r])=>s==e?[sn(r)]:r==e?[sn(s)]:[]);return i.length?`${i.length} wire${i.length>1?"s":""} here: to ${i.join(" and ")}`:n==hg?"No wire here":""},cS=(e,t)=>e.p.map(([n,i,s,r],o)=>{let a=sn(n),l=sn(s);return{a:[a,i,t&&lg(n,i,t)],b:[l,r,t&&lg(s,r,t)],q:e.ok?Di(e.wire===0?`The bare wire is not joined at <b>${a}</b> or <b>${l}</b>. Heat both places again and add solder.`:`First press the tips harder on bare solder. Still a 1? One end must be at <b>${a}</b>, the other at <b>${l}</b>. Count the holes again.${pd(i)||pd(r)?" On the row side, any hole of that row is fine.":""} Then solder the loose end again.`):oa(ic([fd(n),fd(s)])?`<b>${a}</b> and <b>${l}</b> are joined, but they must be apart. Look for solder or a thin loose strand between them. Clean the iron, then pull its tip through the gap. Do not put in the batteries, the ESP32 or the drivers before this is fixed.`:`The ${ag(i)} and the ${ag(r)} are joined. Do <b>not</b> put in the batteries. Wait 5 seconds and read again, because the number can jump first. Still below 50? Send me a photo of this side of the board.`)}}),wr=(e,t,n,i,s=sc+" Turn the board over, X at the USB end.")=>({k:e.k,n:e.n,g:e.ok?uo:rc,step:t,s:n,set:e.k=="apart"?s+" Wait until the number stops.":s,items:cS(e,i==1?cg:i==3?hg:0)});var Md={red:14688300,black:2434348,white:15790314,orange:15764012,yellow:15910962,green:3650394,blue:3836896,purple:10117848},qt=(e,t)=>[Rt(e.charCodeAt(0)-64),t,kt(19-+e.slice(1))],ks=[["Front left",-92,-44],["Front right",92,-44],["Rear left",-92,44],["Rear right",92,44]],Td=(e)=>e<0?Oe:0,hS=(e,t)=>Jl(ia[t],ks[e][1],re,ks[e][2],Td(ks[e][1]));He("motors",(e)=>ks.forEach(([,t,n])=>e.add(co($l(),t,re,n,Td(t)))));He("mcaps",(e)=>ks.forEach(([,t,n])=>e.add(co(Zl(),t,re,n,Td(t)))));var Sg=(e,t,n,i,s)=>{let r=new bt;return r.position.set(t,n,i),B(r,Ye(1.25,6.4,20),oe(9226208,0.5)),s.forEach((o,a)=>B(r,Ye(1.32,0.7,20),oe(o,0.5),0,2.3-a*1.15,0)),e.add(r),r};var wg=[15764012,15764012,1118481,13639712,8014368],Mg=[3120708,8014368,1118481,8014368,8014368],Wt=19.1,zs=re+2.9,go=[["w1",-36,16777215],["w2",-13,16777215],["r1",14,16722474],["r2",37,16722474]],ri=-14;for(let[e,t]of[["b",Wt],["t",zs]]){for(let[n,i,s]of go)Hl(e+n,i,t,s);Hl(e+"bat",ri,t,16722474);for(let[n,i]of[["yl",-28],["yr",28]])Hl(e+n,i,t,16757760)}var Yn=(e,t,n)=>t.flatMap((i)=>[...n].map((s)=>e+i+s)),Si=["w1","w2"],Us=["r1","r2"],ha=["yl","yr"];He("rsense",(e)=>{for(let[t,n,i]of[["L4","L3",wg],["L3","L2",Mg]]){let s=qt(t,0),r=qt(n,0),o=new bt,a=t=="L4"?0:1;Sg(o,0,6,a?0:0,i),o.position.set(s[0]+(a?0:0),0,a?r[2]:s[2]),B(o,Ye(0.3,3),mt,0,1.4,0);let l=a?-2.54:2.54,c=new On([[0,9,0],[0,11,l*0.5],[0,9,l],[0,0,l]].map(hs));B(o,new Bn(c,24,0.3,8),mt),e.add(o)}});var cn={},zt=(e,t,n,i,s,r,o,a)=>{cn[e]={id:e,col:n,from:s,to:r,under:o,note:a,a:t[0],b:t[t.length-1]},He("w_"+e,(l)=>{let c=new On(t.map(hs),!1,"centripetal");B(l,new Bn(c,90,i?0.95:0.62,10),oe(Md[n],0.45));for(let u of[t[0],t[t.length-1]])B(l,new Fn(i?1.15:0.95,14,10),Tn,...u)})},uS=0,dS=(e)=>{let t=qt(e.a,-2.5),n=qt(e.b,-2.5),i=uS++,s=-4.2-i%4*0.55,r=n[0]-t[0],o=n[2]-t[2],a=Math.abs(r)<2?-3.4-i%3:0;zt(e.id,[t,[t[0]+r*0.12+a*0.7,s,t[2]+o*0.2],[t[0]+r*0.5+a,s-0.4,t[2]+o*0.55],[n[0]-r*0.12+a*0.7,s,n[2]-o*0.15],n],e.col,e.thick,e.an+" "+sn(e.a),e.bn+" "+sn(e.b),!0)};for(let e of["drvPower","drv3v3","standby","front","rear","sense"])Zi[e].forEach(dS);var Cn=re+2,_o=(e,t=9)=>{let n=qt(e,0);return[[n[0],t,n[2]+2],[n[0],0.4,n[2]]]};zt("mid",[[-189.8,re+10,-26],[-196,re+6,-16],[-172,Cn,4],[-120,Cn,4],[-104,re+4,-4],qn("bms",ze,"mid")],"white",0,"Holder, gold contact outside, at the end without wires","Protection board BM");zt("hm",[[-111,re+8,-38],[-104,re+7,-38],[-100,Cn+2,-24],qn("bms",ze,"bm")],"black",1,"Holder, black wire","Protection board B-");zt("hp",[[-111,re+8,-34],[-106,re+6,-26],[-112,Cn,-8],[-122,Cn,12],[-122,re+6,26],[-113,re+7,28]],"red",1,"Holder, red wire","Fuse holder, end tab");zt("fb",[[-102,re+9.4,34],[-102,re+9,42],[-74,Cn+1,42],[-70,Cn+1,18],[-86,re+6,10],qn("bms",ze,"bp")],"red",1,"Fuse holder, side tab","Protection board B+");zt("ps",[qn("bms",ze,"pp"),[-50,re+6,2],[-48,Cn,22],[-66,Cn,40],[-68,re+5,54],[-59,re+5,56]],"red",1,"Protection board P+","Switch, one tab");zt("sb",[[-33,re+5,56],[-24,re+5,56],[-14,Cn,48],[-6,6,30],..._o("J4")],"red",1,"Switch, other tab","BAT row, J4");zt("pg",[qn("bms",ze,"pm"),[-48,re+7,-8],[-43,Cn+1,12],[-40,2,34],[-20,7,32],..._o("G2")],"black",1,"Protection board P-","GND row, G2");zt("ip",[qn("buck",Ds,"ip"),[8,re+6,66],[0,re+9,52],[-1,7,34],..._o("K4",11)],"red",1,"BAT row, K4","5V module IN+");zt("im",[qn("buck",Ds,"im"),[9,re+7,47],[0,4,34],..._o("J2",6)],"black",1,"GND row, J2","5V module IN-");zt("op",[qn("buck",Ds,"op"),[44,re+7,68],[48,re+9,44],[28,10,36],[-6,12,30],..._o("F4",12)],"red",1,"5V module OUT+","5V row, F4");zt("om",[qn("buck",Ds,"om"),[41,re+6,46],[28,4,35],[6,5,32],..._o("L2",5)],"black",1,"5V module OUT-","GND row, L2");zt("cb",[qn("charge",br,"bat"),[-50,re+6,-46],[-46,Cn+2,-14],[-50,re+6,0],qn("bms",ze,"pp")],"red",1,"Charging board BAT","Protection board P+");zt("cg",[qn("charge",br,"gnd"),[-46,re+6,-60],[-42,Cn+2,-34],[-48,re+6,-12],qn("bms",ze,"pm")],"black",1,"Charging board GND","Protection board P-");Zi.motors.forEach(([e,t,n,i,s],r)=>{let[,o,a]=ks[r],l=o<0?1:-1;[[t,n,"red"],[i,s,"black"]].forEach(([c,u,h],d)=>{let m=qt(c,-2.6),_=hS(r,d),x=(_[2]-a)*0.55,f=l<0?[[40,-6,m[2]],[48,Cn+1,(m[2]+a)/2+x]]:[[41,-6,m[2]],[44,Cn,Math.sign(a)*34+x*0.5],[0,Cn,Math.sign(a)*38+x*0.5],[-40,Cn+1,a+x]];zt("m"+r+d,[_,[_[0]+l*7,_[1]+0.6,_[2]],...f.reverse(),m],h,1,e+" motor, "+(d?"tab 2":"tab 1"),`Driver ${r<2?1:2}, ${u} ${sn(c)}`)})});for(let[e,t]of[["",Wt],["t",zs]]){let n=Object.fromEntries(go.map((c)=>[c[0],c[1]])),i=e?-6.2:6,s=(c)=>qt(c,-2.5),r=e?-5.6:-6.4,o=(c,u=s(c)[0])=>[[u,i,27],[u,r,s(c)[2]+6],s(c)],a=(c)=>gr(n[c],t),l=(c)=>_r(n[c],t);zt(e+"wl2",[a("w1"),[n.w1+2,t,33],[n.w2-8,t,33],a("w2")],"red",0,"White light 1, resistor","White light 2, resistor",1),zt(e+"wl",[a("w2"),[-18,t,33],...o("E4")],"red",0,"White light 2, resistor","5V row, T4",1),zt(e+"ws2",[l("w1"),[n.w1+8,t,51],[n.w2-6,t-(e?-1.6:1.6),53],l("w2")],"white",0,"White light 1, short leg","White light 2, short leg",1),zt(e+"ws",[l("w2"),[n.w2+4,t,48],...o("I6")],"white",0,"White light 2, short leg","ESP32 pin 18, P6",1),zt(e+"rs2",[a("r2"),[n.r2-6,t,34],[n.r1+5,t,36],a("r1")],"yellow",0,"Red light 2, resistor","Red light 1, resistor",1),zt(e+"rs",[a("r1"),[4,t,36],...o("J6")],"yellow",0,"Red light 1, resistor","ESP32 pin 19, O6",1),zt(e+"rg2",[l("r2"),[n.r2,t,50],[n.r1+9,t-(e?-1.6:1.6),52],l("r1")],"black",0,"Red light 2, short leg","Red light 1, short leg",1),zt(e+"rg",[l("r1"),[n.r1+4,t,44],[10,t,30],...o("K2")],"black",0,"Red light 1, short leg","GND row, N2",1),zt(e+"ol",[gr(-28,t),[-31,t,34],[-31,i,27],[-29,r,19],[-21.6,r,6],[-21.6,r,-10],s("C16")],"orange",0,"Left yellow light, resistor","ESP32 pin 13, V16",1),zt(e+"or",[gr(28,t),[20,t,35],...o("O6")],"blue",0,"Right yellow light, resistor","ESP32 pin 23, J6",1),zt(e+"og2",[_r(-28,t),[-14,t,50],[12,t-(e?-1.6:1.6),52],_r(28,t)],"black",0,"Left yellow light, short leg","Right yellow light, short leg",1),zt(e+"og",[_r(28,t),[26,t,44],[10,t,38],...o("M2")],"black",0,"Right yellow light, short leg","GND row, L2",1),zt(e+"bl1",[gr(ri,t),[-22,t,34],[-27,i,27],[-27,r,19],s("C4")],"red",0,"Resistor on the long leg","5V row, V4",1),zt(e+"bl2",[_r(ri,t),[ri+3,t,44],[-16,i,30],[-20.5,r,23],s("C2")],"black",0,"Short leg","GND row, V2",1)}var st=["board","ruler","sockEsp","sockDrv","joints","marks","rails","railDots","caps","links"],Kt=(e)=>e.map((t)=>"w_"+t),ac=1.9,Ns=(e,t={})=>({play:{d:e.length*ac+0.6,f:(n)=>{let i=null;if(e.forEach((s,r)=>{let o=r*ac,a=Y["w_"+s],[l,c,u]=a.children,h=l.geometry.index.count,d=cn[s];if(a.visible=n>o,l.geometry.setDrawRange(0,Math.floor(h*Me(n,o+0.35,o+1.2)/60)*60),c.visible=n>o+0.2,u.visible=n>o+1.25,d.under){for(let[m,_]of[[c,o+0.02],[u,o+1.2]])if(n>_&&n<_+0.42)i=m.position}}),Y.iron.visible=!!i)Fm(i.x,i.z,0,-3);t.also?.(n)}},say:(n)=>{let i=Math.min(e.length-1,Math.floor(n/ac)),s=cn[e[i]];return n>=e.length*ac+0.5?[]:[[`${i+1} of ${e.length}: ${s.from} to ${s.to}`,...t.cap||[0,-4,kt(t.row||10)]]]}}),yi=(e,t,n,i=16)=>[e,t,i,n],lc=[yi("Battery holder",-150,-66),yi("Fuse",-92,28,8),yi("Protection board",-76,-6,4)],Mr=[262,158,4,-74];var je=(e,t,n)=>{let i=qn(e,t,n);return[i[0],i[1]+0.4,i[2]]},ug=(e)=>qt(e,0.5),ei=(e)=>`<table><tr><th>Wire</th><th>From</th><th>To</th></tr>${e.map((t)=>`<tr><td>${cn[t].col}</td><td>${cn[t].from}</td><td style="font-weight:400">${cn[t].to}</td></tr>`).join("")}</table>`,wn=(e)=>`<div class="box ok"><b>Check</b>${e}</div>`,Xt=(e)=>`<div class="box no"><b>Careful</b>${e}</div>`,It=(e)=>`<ol class="do">${e.map((t)=>`<li>${t}</li>`).join("")}</ol>`,Ni=(e)=>`<table><tr><th>Red tip, black tip</th><th>Must show</th></tr>${e.map(([t,n,i])=>`<tr><td>${t}</td><td class="${i||"y"}" style="white-space:nowrap">${n}</td></tr>`).join("")}</table>`,fo=(e,t,n)=>`<figure><img src="../img/${e}.jpg" alt="" width="200" height="200"><figcaption><b>${t}</b>${n}</figcaption></figure>`,fS="Turn the board over: text 5X7CM at the back, X at the USB end. The hole names here are the letters <b>on that side</b>.",Gt=["holder","fuse","bms","switch","buck","charge"],Tg=Kt(["mid"]),Eg=[...Tg,...Kt(["hm","hp","fb"])],Ag=[...Eg,...Kt(["ps","sb","pg"])],Rg=[...Ag,...Kt(["cb","cg"])],Cg=[...Rg,...Kt(["ip","im"])],hn=[...Cg,...Kt(["op","om"])],Ui={gold:[-115.4,re+12,-46],spring:[-118,re+14,-26],mid:[-190.4,re+11,-26]},ut=Object.fromEntries(Object.entries(Ds).map(([e,[,t,n]])=>[e,[26+t,re+2,58+Math.sign(n)*4.06]])),$e=(e,t)=>[Rt(pr+e),13.4,kt(t)],gn=(e)=>qt(e,-2.9),Er=[286,180,4,-68],mo=[206,156,6,-112],vd=null,fn=(e)=>{vd=!!e,tg(e)},Pg=[["5V","A4",-5,0],["BAT","P4",6,0],["GND","P2",6,0],["3V3","I10",7,0]].map(([e,t,n])=>{let i=qt(t,-4);return[e,i[0]+n,i[1],i[2]]}),$n=[{h:"Your power parts",t:`<div class="pics">${fo("bms","Protection board","HX-2S-JH20. P-, P+ on one end, B-, BM, B+ on the other")}${fo("charge","Charging board","2S, 2A. BAT and GND at the end without USB")}${fo("buck","5V module, back side","The names are only on the back")}${fo("fuse","Fuse holder","one tab at the end, one on the side")}${fo("switch","Switch","I is on, O is off")}${fo("holder","Battery holder","spring is minus, gold contact is plus")}</div>`+wn("These are your own photos, and all of them match the plan.")+Xt("<b>You need 2 batteries of the same kind.</b> Your LetStore receipt shows only 1 EVE 18650 2500 mAh. Do not mix it with another brand, size or an old battery.")+It(["Unscrew the fuse holder and check that a <b>5A</b> fuse is inside.","Keep the batteries out until step 13."]),on:[...st,...Gt],far:1,view:Mr,lab:[...lc,yi("Switch",-46,56,12),yi("5V module",26,72,0),yi("Charging board",-76,-72,4)],play:{d:2.6,f:(e)=>Gt.forEach((t,n)=>tn(Y[t],(1-Me(e,n*0.3,n*0.3+0.8))*50))}},{h:"Add the middle wire to the holder",t:`<figure class="map"><svg viewBox="0 0 620 540" role="img" aria-label="Your battery holder from above with the battery directions, and its end from outside with the gold contact for the white wire"><rect width="620" height="540" fill="#1b1438"/><image href="../img/holder-map.jpg" width="270" height="520"/>${[[31,"+","-"],[144,"-","+"]].map(([e,t,n])=>`<rect x="${e}" y="84" width="92" height="336" rx="9" fill="#2f9e52" fill-opacity=".42" stroke="#7cf29a" stroke-width="3"/>${[[112,t],[392,n]].map(([i,s])=>`<circle cx="${e+46}" cy="${i}" r="22" fill="${s=="+"?"#d42b3a":"#15151a"}" stroke="#fff" stroke-width="2"/><text x="${e+46}" y="${i+11}" font-size="33">${s}</text>`).join("")}`).join("")}<g font-size="24"><rect x="290" y="14" width="320" height="44" fill="#ff5d73"/><text x="450" y="44" style="fill:#1a1230">red +, to the fuse</text><rect x="290" y="68" width="320" height="44" fill="#c9c5dd"/><text x="450" y="98" style="fill:#1a1230">black -, to B-</text><text x="450" y="196">The other end,</text><text x="450" y="226">from outside</text></g><image href="../img/holder-end.jpg" x="290" y="246" width="320" height="162"/><path d="M193 474H529V358" fill="none" stroke="#ffc857" stroke-width="4" stroke-dasharray="9 7"/><circle cx="193" cy="474" r="17" fill="none" stroke="#ffc857" stroke-width="5"/><circle cx="529" cy="325" r="33" fill="none" stroke="#ffc857" stroke-width="6"/><rect x="290" y="486" width="320" height="44" fill="#fff"/><text x="450" y="516" font-size="24" style="fill:#1a1230">solder white wire here</text></svg></figure>`+It(["Batteries out. Look at the end <b>without</b> the red and black wires.","Outside there is only <b>one gold contact</b>, shaped like a flower. Inside, the thin spring wire joins it to the other slot.","Multimeter on <b>200 Ω</b>: one tip on this gold contact, the other on the spring at the same end. It must show <b>00.0 to 03.0</b>.","Put a little flux and solder on the gold contact. Then solder a thin wire to it, about 15 cm. White, or any rainbow color.","Touch it for only 2 seconds, then let it cool. The plastic melts and the contact can get loose.","Cover <b>both ends</b> of the holder with thick tape or hot glue."])+wn("The gold contact still sits tight, and the white wire is not connected to the red or the black wire. The multimeter shows only a 1.")+Xt("Do not solder on the spring. Solder does not stick well to it, and heat makes it soft.")+'<div class="box no"><b>The car base is metal</b>At the wire end, 2 gold contacts and 2 metal pins stick out. If they touch the base, the batteries can short circuit. That is why both ends need tape or glue.</div>',on:[...st,...Gt,...Tg],far:1,view:Mr,lab:lc,...Ns(["mid"],{cap:[-140,12,10]})},{h:"Connect the holder to the protection board",t:It(["Batteries still out.","Put a piece of heat shrink on each wire <b>before</b> you solder it to the fuse holder.","Black wire of the holder to <b>B-</b>.","Red wire of the holder to the end tab of the fuse holder. Then a red wire from the side tab to <b>B+</b>.","White wire from the single gold contact to <b>BM</b>.","Put the 5A fuse in its holder."])+ei(["hm","hp","fb","mid"])+Xt("B- and B+ must never be swapped. Pull the heat shrink over both fuse tabs."),on:[...st,...Gt,...Eg],far:1,view:Mr,lab:lc,...Ns(["hm","hp","fb","mid"],{cap:[-130,14,56]})},{h:"Connect the switch and the board",t:It(["Take the ESP32 and both drivers out of the solder board.","Red wire from <b>P+</b> to one switch tab. Red wire from the other tab to hole <b>J4</b>, the BAT row.","Black wire from <b>P-</b> to hole <b>G2</b>, the GND row.","These hole names are on the <b>top</b> side. Solder them underneath to the bare wire.","Heat shrink on both switch tabs."])+ei(["ps","sb","pg"])+Xt("Use the thick red and black wire here, not rainbow wire."),on:[...st,...Gt,...Ag],far:1,view:Mr,lab:[...lc,yi("Switch",-46,56,12)],...Ns(["ps","sb","pg"],{cap:[-110,14,66]})},{h:"Connect the charging board",t:It(["Use the end <b>without</b> the USB port. It says BAT on one side and GND on the other.","Red wire from <b>BAT</b> to <b>P+</b>. It shares P+ with the switch wire.","Black wire from <b>GND</b>, beside BAT, to <b>P-</b>."])+ei(["cb","cg"])+wn("It charges both batteries through USB-C later. It can also wake up the protection board.")+Xt("There is a second GND beside the USB port. Do not use that one, and leave VIN empty."),on:[...st,...Gt,...Rg],far:1,view:Mr,lab:[yi("Protection board",-76,-6,4),yi("Charging board",-76,-72,4)],...Ns(["cb","cg"],{cap:[-110,14,30]})},{h:"Connect the input of the 5V module",t:It(["Turn the 5V module over and read the names on its <b>back</b>. The arrow goes from IN to OUT. Write + and - on the front with a pen, because the sides change when you turn it.","Front side: the gray <b>4R7</b> block is near the OUT end. Each name has 2 holes, and you can use either one.","Red wire from hole <b>K4</b>, the BAT row, to <b>IN+</b>.","Black wire from hole <b>J2</b>, the GND row, to <b>IN-</b>."])+ei(["ip","im"]),on:[...st,...Gt,...Cg],far:1,view:Mr,lab:[yi("5V module",26,74,0)],...Ns(["ip","im"],{cap:[-60,14,70]})},{h:"Connect the output of the 5V module",t:It(["Red wire from <b>OUT+</b> to hole <b>F4</b>, the 5V row.","Black wire from <b>OUT-</b> to hole <b>L2</b>, the GND row.","Batteries, ESP32 and drivers stay <b>out</b>. The next steps test everything."])+ei(["op","om"])+Xt("F4 is the 5V row and K4 is the BAT row. Look twice before you solder."),on:[...st,...Gt,...hn],far:1,view:Mr,lab:[yi("5V module",26,74,0)],...Ns(["op","om"],{cap:[-60,14,70]})},{h:"Measure 1: get the multimeter ready",t:'<figure class="map"><img src="../img/dmm.jpg" alt="The DT-830B multimeter with its red and black test wires" width="560" height="437" style="display:block;width:100%;height:auto"></figure>'+It(["Black wire into <b>COM</b>, the bottom hole. Red wire into <b>VΩmA</b>, the middle hole.","Turn the dial to <b>200</b> in the green Ω part, straight down from OFF.","Touch the 2 metal tips together, then take them apart."])+Ni([["Tips together","00.0 to 02.0"],["Tips apart","1, alone on the left"]])+'<div class="box"><b>How to read it</b>A number with a dot, like 00.4, means <b>connected</b>. A single 1 on the left means <b>not connected</b>.</div>'+Xt("Never use the 10A hole, and never measure batteries while the dial is on Ω.")+'<p style="margin-top:12px;color:var(--mut)">This is the DT-830B from your shopping list. It has no beep. If yours is a different one, tell me.</p>',on:["dmm"],far:1,view:[150,104,2,6],lab:[],...gt([[[36,2,8],[38.6,2,8.6],"00.4",!0,[],"tips together","00.0 to 02.0"],[[20,2,8],[56,2,8.6],"1",!1,[],"tips apart","only a 1"]],{from:ud,spot:[-36,-9,0],scale:0.72,size:1.3,cap:[36,6,-36],good:[36,6,-25],rest:[[20,2,8],[56,2,8.6]]})},{h:"Measure 2: the battery wires",t:It(["Batteries, ESP32 and drivers <b>out</b>. No USB cable. Fuse in.","Dial on <b>200 Ω</b>. Follow the picture, one test at a time.","Press the tip on shiny metal or solder, not on plastic."])+'<div class="box"><b>Your number will be different</b>The number on the 3D meter is only an example. Any number in the green <b>Good</b> range is fine. Touch the 2 tips together first and remember that number: your result should be less than 1 above it.</div>'+Ni([["Gold contact at the red wire end, B+","00.0 to 03.0"],["Spring at the same end, B-","00.0 to 03.0"],["Gold contact at the other end, BM","00.0 to 03.0"],["Charging board BAT, P+","00.0 to 03.0"],["Charging board GND, P-","00.0 to 03.0"]])+Xt("Only a 1? That wire has no contact. In the first test, check the <b>fuse</b> first. Then heat the solder on both ends again.")+'<button class="fx" data-fix="batt">Test 1 shows only a 1: find the fault</button>',on:[...st,...Gt,...hn,"dmm"],far:1,view:mo,lab:[],...gt([[Ui.gold,je("bms",ze,"bp"),"00.6",!0,["w_hp","w_fb"],"holder + to B+, through the fuse"],[Ui.spring,je("bms",ze,"bm"),"00.4",!0,["w_hm"],"holder - to B-"],[Ui.mid,je("bms",ze,"mid"),"00.5",!0,["w_mid"],"middle wire to BM"],[je("charge",br,"bat"),je("bms",ze,"pp"),"00.4",!0,["w_cb"],"charging board BAT to P+"],[je("charge",br,"gnd"),je("bms",ze,"pm"),"00.4",!0,["w_cg"],"charging board GND to P-"]],{cap:[-112,24,-76]})},{h:"Measure 3: the switch and the 5V module",t:It(["Same setting, <b>200 Ω</b>. Batteries still out.","Red tip on <b>P+</b>, black tip on <b>IN+</b>. Press the switch on, then off.","Then P- and IN-. The switch does not matter there."])+Ni([["P+, IN+, switch <b>on</b>","00.0 to 03.0"],["P+, IN+, switch <b>off</b>","1"],["P-, IN-","00.0 to 03.0"]])+wn("This tests the switch, the BAT row, the GND row and 5 wires at once.")+Xt("Always a 1? Check the 2 switch tabs, then J4 and K4. Never a 1? The 2 switch tabs touch each other.")+'<button class="fx" data-fix="plus">P+ to IN+ shows only a 1: find the fault</button><button class="fx" data-fix="minus">P- to IN- shows only a 1: find the fault</button>',on:[...st,...Gt,...hn,"dmm"],far:1,view:Er,lab:[],...gt([[je("bms",ze,"pp"),ut.ip,"00.6",!0,["w_ps","w_sb","w_ip"],"P+ to IN+, switch on"],[je("bms",ze,"pp"),ut.ip,"1",!1,[],"P+ to IN+, switch off"],[je("bms",ze,"pm"),ut.im,"00.4",!0,["w_pg","w_im"],"P- to IN-"]],{before:(e)=>fn(e<Zt+ht+0.5)})},{h:"Measure 4: no short on the battery side",t:It(["Same setting, <b>200 Ω</b>. Switch <b>off</b>, batteries out.","Now these places must <b>not</b> be connected.","The number may jump for 2 seconds. Wait until it stops."])+Ni([["B+, B-","1"],["BM, B-","1"],["B+, BM","1"],["P+, P-","1"]])+wn("A number above 50 is also fine. The small chips can cause it.")+Xt("A number near 0 is a <b>short circuit</b>. Do not put in the batteries. Look for solder or a loose wire between the 2 places, and send me a photo."),on:[...st,...Gt,...hn,"dmm"],far:1,view:mo,lab:[],...gt([[je("bms",ze,"bp"),je("bms",ze,"bm"),"1",!1,[],"B+ and B-"],[je("bms",ze,"mid"),je("bms",ze,"bm"),"1",!1,[],"BM and B-"],[je("bms",ze,"bp"),je("bms",ze,"mid"),"1",!1,[],"B+ and BM"],[je("bms",ze,"pp"),je("bms",ze,"pm"),"1",!1,[],"P+ and P-"]],{cap:[-112,24,-76]})},{h:"Measure 5: no short on the solder board",t:It(["Same setting, <b>200 Ω</b>. Switch off. ESP32, drivers and batteries <b>out</b>.","Turn the solder board over, USB end to the left. Touch the <b>bare wire</b> of each row.","Red tip on the first name, black tip on the second."])+"<table><tr><th>Row underneath</th><th>Letters</th></tr><tr><td>5V, row 4</td><td>R to X</td></tr><tr><td>BAT, row 4</td><td>I to P</td></tr><tr><td>GND, row 2</td><td>I to X</td></tr><tr><td>3V3, row 10</td><td>P to W</td></tr></table>"+Ni([["BAT, GND","1"],["5V, GND","1"],["BAT, 5V","1"],["3V3, GND","1"],["BAT, 3V3","1"],["5V, 3V3","1"]])+wn("A number above 50 is also fine. This also tests the 10 driver wires you already soldered in Part 3. They are not in this picture.")+Xt("Near 0 is a short circuit. For <b>3V3 and GND</b>, look first at G8 and G9, then at A12 and A13. Do not put in the batteries."),on:[...st,"dmm"],flip:1,far:1,view:[158,92,2,-18],lab:Pg,...gt([["K4","K2","BAT and GND"],["D4","D2","5V and GND"],["J4","F4","BAT and 5V"],["E10","E2","3V3 and GND"],["L4","H10","BAT and 3V3"],["C4","C10","5V and 3V3"]].map(([e,t,n])=>[gn(e),gn(t),"1",!1,[],n]),{sg:-1,spot:[-72,22,-4],size:1,cap:[0,-4,-34],good:[0,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{h:"Measure 6: put in the batteries",t:It(["Do this only when measure 1 to 5 are <b>all good</b>.","Turn the board back. ESP32 and drivers <b>out</b>, switch <b>off</b>. No metal or wire may lie under the board.","First turn the dial to <b>20</b> in the white <b>DCV</b> part.","The two batteries point <b>opposite ways</b>. The flat end goes to the spring. Nothing may get warm."])+Ni([["B+, B-","6.4 to 8.4"],["BM, B-","3.2 to 4.2, half of it"],["P+, P-","same as B+, B-"]])+'<div class="box"><b>B+ or BM is wrong?</b>Take both batteries out and do <b>not</b> plug in the charger. If BM shows about 0 or a small minus number, the battery between B- and BM is missing, empty or not touching. Measure each battery alone: 3.0 to 4.2 is good.</div><div class="box"><b>Only P+ and P- are low?</b>If B+ and BM are both good, the protection board is asleep. That is normal after the first connection. Plug a 5V charger into the USB-C port of the charging board for about 10 seconds, unplug it, then measure again.</div><button class="fx" data-fix="wake">Only P+ and P- are low: wake up the blue board</button><div class="box"><b>A minus sign?</b>The red and black tips are swapped. If they are not, a battery is the wrong way around: take both out.</div>'+Xt("Hot, smell or smoke: take the batteries out at once. The 2 tips must never touch each other here.")+'<button class="fx" data-fix="cell">A number is wrong: check the batteries</button>',on:[...st,...Gt,...hn,"cells","dmm"],far:1,view:mo,lab:[],...gt([[je("bms",ze,"bp"),je("bms",ze,"bm"),"7.60",!0,[],"B+ and B-","6.4 to 8.4 V"],[je("bms",ze,"mid"),je("bms",ze,"bm"),"3.80",!0,[],"BM and B-","3.2 to 4.2 V"],[je("bms",ze,"pp"),je("bms",ze,"pm"),"7.60",!0,[],"P+ and P-","same as B+, B-"]],{from:rn,to:Pt,lead:3.4,cap:[-112,24,-76],before:(e)=>Y.cells.children[0].children.forEach((t,n)=>{let i=Math.floor(n/3);t.position.y=(n%3?20.6:11.4)+40*(1-Me(e,1.1+i*0.9,2+i*0.9))})})},{h:"Measure 7: switch on, check 5V",t:It(["ESP32 and drivers still <b>out</b>. Dial on <b>20 DCV</b>.","Switch <b>on</b>.","Measure the input, then the output of the 5V module.","Switch off again."])+Ni([["IN+, IN-","6.4 to 8.4"],["OUT+, OUT-","4.8 to 5.2"]])+Xt("If OUT shows more than 5.3, switch off and stop. It would break the ESP32. Tell me the number.")+'<div class="box"><b>IN is good but OUT shows 0?</b>IN and OUT may be swapped. Read the names on the back of the module again.</div>',on:[...st,...Gt,...hn,"cells","dmm"],far:1,view:Er,lab:[],...gt([[ut.ip,ut.im,"7.60",!0,[],"IN+ and IN-","6.4 to 8.4 V"],[ut.op,ut.om,"5.02",!0,[],"OUT+ and OUT-","4.8 to 5.2 V"]],{to:Pt,lead:2,before:(e)=>fn(e>0.9)})},{h:"Measure 8: start the ESP32",t:It(["Switch <b>off</b>. Push in the ESP32, USB to the left. Leave the drivers out.","<b>No USB cable</b> in the ESP32.","Switch on. The small red light on the ESP32 turns on.","Touch the pins on top of the ESP32. Use the GND in the <b>other</b> row, so the tips stay far apart."])+Ni([["3V3, GND","3.2 to 3.4"],["VIN, GND","4.8 to 5.2"]])+Xt("Never use the batteries and a USB cable in the ESP32 at the same time. Switch the car off first.")+wn("Part 2 is done and measured. Switch off, and take the batteries out before you solder Part 3."),on:[...st,...Gt,...hn,"cells","esp","led","dmm"],far:1,view:[164,96,6,-20],lab:[],...gt([[$e(0,at),$e(1,Et),"3.30",!0,[],"3V3 and GND","3.2 to 3.4 V"],[$e(0,Et),$e(1,at),"5.02",!0,[],"VIN and GND","4.8 to 5.2 V"]],{to:Pt,lead:3.2,spot:[-74,-9,2],size:1,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:(e)=>{tn(Y.esp,22*(1-Me(e,0.3,1.5))),Y.led.visible=e>2,fn(e>1.8)}})}];He("plate",(e)=>{let t=new bt;t.position.set(-26,18,-42),t.rotation.x=Oe,bi(t,34,13,1195924,(n)=>{for(let[i,s]of[["P-",8],["P+",26]])n.fillStyle="#c9ced4",n.fillRect(s-3,1.4,6,4.4),ot(n,i,s,9.4,4,"#fff")},1.6),e.add(t)});var Tr=je("bms",ze,"pp"),ua=je("bms",ze,"pm"),yd=(e)=>[e[0]+1.6,e[1],e[2]+0.8],dg=[[-58.1,re+5.5,56],[-33.9,re+5.5,56]],xc={end:[-112,re+7.4,28],side:[-102,re+9.4,33.6]},fg=[-17,17.7,-38.7],pg=[-35,17.7,-38.7],zn=(e,t,n,i=[])=>[e,t,"00.6",!0,i,n,"00.0 to 05.0"],pS=[zn(Tr,yd(Tr),"both tips on P+"),zn(Tr,dg[0],"P+ to the first switch tab",["w_ps"]),zn(Tr,dg[1],"P+ to the second switch tab",["w_ps"]),zn(Tr,ut.ip,"P+ to IN+",["w_ip"]),zn(ua,yd(ua),"both tips on P-"),zn(ua,ut.im,"P- to IN-",["w_im"])],Ig=[zn(Ui.gold,yd(Ui.gold),"both tips on the gold contact"),zn(Ui.gold,xc.end,"gold contact to the end tab",["w_hp"]),zn(Ui.gold,xc.side,"gold contact to the side tab",["w_hp"]),zn(Ui.gold,je("bms",ze,"bp"),"gold contact to B+",["w_fb"])],mS=[zn(fg,gn("J4"),"P+ to O4, under the board"),zn(fg,gn("K4"),"P+ to N4, under the board"),zn(pg,gn("G2"),"P- to R2, under the board"),zn(pg,gn("J2"),"P- to O2, under the board")];Ig.push(zn(Ui.spring,je("bms",ze,"bm"),"spring to B-",["w_hm"]),zn(Ui.mid,je("bms",ze,"mid"),"gold contact to BM",["w_mid"]));var gS=Y.cells.children[0].children.map((e)=>e.position.clone()),md=[[70,-2.3,62],[70,-2.3,74]],fs=(e)=>Y.cells.children[0].children.forEach((t,n)=>{let i=Math.floor(n/3),s=e?e(i):0,r=gS[n];t.position.set(r.x+md[i][0]*s,r.y+md[i][1]*s+Math.sin(s*Oe)*34,r.z+md[i][2]*s)}),Gs=[[-128,-4,62],[-128,-4,74]],Vs=(e,t,n,i,s)=>[e,t,n,!0,[],i,s],vc=(e)=>[...Gs,"0.00",!0,[],e,"",1],_S=[vc("take both batteries out"),Vs([-45.4,re+10,16],[-112.8,re+10,16],"3.80","battery 1 alone","3.0 to 4.2 V"),Vs([-114.6,re+10,48],[-47.2,re+10,48],"3.80","battery 2 alone","3.0 to 4.2 V")],bS=[vc("put both batteries back, opposite ways"),Vs(je("bms",ze,"mid"),je("bms",ze,"bm"),"3.80","BM and B-","3.0 to 4.2 V"),Vs(je("bms",ze,"bp"),je("bms",ze,"mid"),"3.80","B+ and BM","3.0 to 4.2 V"),Vs(je("bms",ze,"bp"),je("bms",ze,"bm"),"7.60","B+ and B-","6.4 to 8.4 V")],xS=(e)=>{fn(!1);let t=Zt+ht,n=Me(e,t+0.1,t+1.2)*(1-Me(e,t+ht+0.1,t+ht+1.2));Y.plug.children[0].position.set(-97-10*(1-n),re+3.2+34*(1-n),-56),Y.plug.visible=n>0.01,Y.chled.visible=n>0.97},vS=[vc("switch off, batteries in"),[...Gs,"0.00",!0,["w_cb","w_cg"],"charger in, wait 10 seconds","",1],vc("charger out again"),Vs(Tr,ua,"7.60","P+ and P-","6.4 to 8.4 V"),Vs(Tr,je("bms",ze,"bm"),"7.60","P+ and B-","6.4 to 8.4 V"),Vs(je("bms",ze,"bp"),ua,"7.60","B+ and P-","6.4 to 8.4 V")];$n.push({hide:1,h:"",t:"",on:[...st,"bms","switch","buck",...Kt(["ps","sb","pg","ip","im","op","om"]),"dmm"],far:1,view:[200,124,12,-50],lab:[],...gt(pS,{plain:1,spot:[-126,-9,14],cap:[-50,24,-44],before:()=>fn(!0)})},{hide:1,h:"",t:"",on:[...st,"plate","dmm"],flip:1,far:1,view:[160,104,7,-18],lab:Pg.slice(1,3),...gt(mS,{plain:1,sg:-1,spot:[-72,22,-4],size:1,cap:[26,-4,-36],good:[26,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{hide:1,h:"",t:"",on:["holder","fuse","bms",...Kt(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],...gt(Ig,{plain:1,cap:[-122,24,-76]})},{hide:1,h:"",t:"",on:["holder","cells","dmm"],far:1,view:[176,156,8,-112],lab:[],...gt(_S,{plain:1,to:Pt,rest:Gs,cap:[-90,24,-66],before:(e)=>fs((t)=>Me(e,Zt+0.2+t*0.9,Zt+1.5+t*0.9))})},{hide:1,h:"",t:"",on:["holder","fuse","bms","cells",...Kt(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],...gt(bS,{plain:1,to:Pt,rest:Gs,cap:[-122,24,-76],before:(e)=>fs((t)=>1-Me(e,Zt+0.2+t*0.9,Zt+1.5+t*0.9))})},{hide:1,h:"",t:"",on:[...st,...Gt,...hn,"cells","plug","chled","dmm"],far:1,view:[206,166,-2,-112],lab:[],...gt(vS,{plain:1,to:Pt,rest:Gs,cap:[-112,24,-86],before:xS})});for(let e of $n.slice(0,-6)){let t=e.play.f;e.play.f=(n)=>{fn(!1),fs(),t(n)}}var aa=(e)=>Zi[e].map((t)=>t.id),Os=[aa("drvPower"),aa("drv3v3"),aa("standby"),aa("front"),aa("rear")],oi=(e)=>Kt(Os.slice(0,e+1).flat()),yS=[94,88,2],la=(e,t,n)=>({h:t,t:n,on:[...st,...oi(e),"iron"],flip:1,view:yS,lab:[],...Ns(Os[e],{row:0.4})}),yE=Os.flat(),cc=ks.flatMap((e,t)=>[`m${t}0`,`m${t}1`]),mg=[284,138,4],gg=ks.map(([e,t,n])=>[e,t,24,n-14]),_g=(e)=>qt(e,-2.9),SS=[["J16","R13","00.4","pin 32 to AIN1"],["F6","R4","00.4","RX2 to AIN1"],["E6","R14","00.5","pin 4 to STBY"],["R13","R12","1","AIN1 and AIN2"],["X11","X12","1","VM and VCC"],["X2","X3","1","VM and VCC"]].map(([e,t,n,i])=>[_g(e),_g(t),n,n!="1",[],i]),lt=[{h:"Battery power to the drivers",t:It(["Batteries <b>out</b>. Take the ESP32 and drivers out too.",fS,"Use the <b>thick</b> red and black wire. Solder each end onto the leg or the bare wire."])+ei(Os[0])+Xt("VM gets battery power. It sits right beside VCC, which gets only 3.3V. The solder must not touch both."),...{},...(({h:e,t,...n})=>n)(la(0,"",""))},la(1,"3.3V to the drivers",It(["Same side. Use rainbow wires: cut off the plugs and take off 3 mm of plastic.","Any color is fine. Orange is only for the picture.","Two wires can share one leg."])+ei(Os[1])+wn("PWMA and PWMB stay on 3.3V all the time. The ESP32 controls the speed with the other pins.")),la(2,"The on signal",It(["One wire goes from the ESP32 to driver 2, and one more from there to driver 1.","With this signal the motors stay off until the ESP32 is ready."])+ei(Os[2])),la(3,"Signals for the front wheels",It(["4 thin wires from the back row of the ESP32 to driver 1.","Do one wire, then check it on the picture, then do the next."])+ei(Os[3])),la(4,"Signals for the rear wheels",It(["4 thin wires from the front row of the ESP32 to driver 2."])+ei(Os[4])+Xt("RX2 is pin 16 and TX2 is pin 17. Do not use RX0 or TX0.")),{h:"Check all the wires",t:It(["Nothing plugged in, batteries out. Multimeter on <b>200 Ω</b>.","Press the gold button. It shows <b>one place at a time</b>, and you tell it what your multimeter shows.","You can stop any time. Your ticks are saved."])+Xt("Do not skip the second half. Battery power on a 3.3V pin breaks the ESP32 and the drivers."),on:[...st,...oi(4),"dmm"],flip:1,far:1,view:[158,92,2,-18],lab:[],...gt(SS,{sg:-1,spot:[-72,22,-4],size:1,cap:[0,-4,-34],good:[0,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{h:"Prepare the 4 motors",t:'<figure class="map"><svg viewBox="0 0 704 784" role="img" aria-label="Your motor with the logo side up and the black end to you: tab 1 is left, tab 2 is right"><image href="../img/motor-tabs.jpg" width="704" height="784"/><g font-size="38"><circle cx="246" cy="620" r="50" fill="none" stroke="#ff5d73" stroke-width="8"/><circle cx="600" cy="560" r="50" fill="none" stroke="#fff" stroke-width="8"/><rect x="16" y="700" width="262" height="60" fill="#ff5d73"/><text x="147" y="743" style="fill:#1a1230">tab 1, red</text><rect x="410" y="700" width="280" height="60" fill="#fff"/><text x="550" y="743" style="fill:#1a1230">tab 2, black</text></g></svg></figure>'+It(["Lay the motor with the <b>logo side up</b>. That is the side without screws. Turn the black end towards you.","Now you see 2 copper tabs, left and right of the clear strap. <b>Left is tab 1, right is tab 2.</b> Do it the same way on all 4 motors.","Lay one capacitor marked <b>104</b> on the clear strap. Put one leg in the hole of each tab.","Cut 4 red and 4 black wires, <b>20 cm</b> each, and take 3 mm of plastic off both ends. Use the thick wire (22AWG).","Red wire in tab 1, black wire in tab 2. Solder each tab for only <b>2 seconds</b>, because the strap melts.","Put a little hot glue on both tabs, so nothing pulls on them. They <b>break easily</b>."])+'<button class="fx" data-scene="cut">Show me: cut the wires, 20 cm</button><div class="box"><b>Why 20 cm?</b>In the car, the longest way from a motor to the board is about 10 cm. The rest lets you turn the board over to solder. For all 8 you need 80 cm of red and 80 cm of black. Not enough wire? 15 cm also works, but do not go shorter.</div>'+wn("The 104 capacitor has no direction.")+Xt("The legs must not touch the <b>silver metal</b>. Keep the wires and the glue away from the <b>small pin in the middle</b>, because it turns."),on:["mbig","mbcap","mbred","mbblk","mbdot","mbglue","iron2"],far:1,view:[104,80,2],lab:[],say:(e)=>{let[t,n]=xr,i=[["Tab 1, left",t[0]-13,t[1],t[2]-1],["Tab 2, right",n[0]+13,n[1],n[2]-1]],s=e<1.4?"Logo side up, black end to you":e<3?"1. Capacitor 104 on the clear strap":e<4.6?"2. Red wire in tab 1":e<6.2?"3. Black wire in tab 2":e<9.6?"4. Solder both tabs, 2 seconds each":"5. Hot glue on both tabs";if(e<1.4)i.push(["This pin turns, keep it free",0,re+4,22.5]);return[...i,[s,0,re,32]]},play:{d:11.4,f:(e)=>{let t=(u,h,d=26)=>{Y[u].visible=e>h,tn(Y[u],d*(1-Me(e,h,h+1.1)))};tn(Y.mbig,30*(1-Me(e,0,0.9))),t("mbcap",1.4);for(let[u,h,d]of[["mbred",3,-1],["mbblk",4.6,1]])Y[u].visible=e>h,Y[u].position.set(d*30*(1-Me(e,h,h+1.1)),12*(1-Me(e,h,h+1.1)),0);let n=e<7.8?0:1,i=6.2+n*1.6,s=e-i,r=24*(1-Me(s,0,0.4))+24*Me(s,1.25,1.6),o=Y.iron2.children[0],[a,l,c]=xr[n];Y.iron2.visible=e>6.2&&e<9.4,o.position.set(a+(n?1:-1)*r*0.5,l+0.6+r,c),cs(o,n?-0.8:0.8,-1,-0.25),jn("mbdot").forEach((u,h)=>{u.visible=e>6.2+h*1.6+0.9}),Y.mbglue.visible=e>9.6,jn("mbglue").forEach((u,h)=>{let d=Me(e,9.6+h*0.7,10.4+h*0.7);u.visible=d>0.01,u.scale.set(0.85*d,0.55*d,0.8*d)})}}},{h:"Connect the motors",t:It(["Red is tab 1 and black is tab 2, like in step 7. Solder the other ends on the underside, in column <b>A</b> there. The names in the table are underside letters.","Front is the end of the car with the white lights.","Hot glue the 8 wires to the edge of the board."])+ei(cc)+wn("If a wheel turns the wrong way later, we change it in the software. You do not have to solder again."),on:[...st,...oi(4),"motors","mcaps",...Kt(cc)],far:1,view:mg,lab:gg,...Ns(cc,{cap:[0,14,60]})},{h:"Plug in the drivers and switch on",t:It(["Switch off. Push in the <b>ESP32</b> and <b>both drivers</b>. The gold part on each driver is closest to you, and PWMA is beside the ESP32.","Put the car on something, so the wheels hang free.","Batteries in, switch on. Hold a finger near the drivers for 10 seconds.","Measure on 20 V."])+Ni([["5V row, GND row","4.8 to 5.2"],["3V3 row, GND row","3.2 to 3.4"]])+wn("The motors do <b>not</b> turn yet. That is right, because there is no software on the ESP32.")+Xt("If a driver gets hot, switch off at once and check its direction."),on:[...st,...oi(4),"motors","mcaps",...Kt(cc),"esp","drv","led"],far:1,view:mg,lab:gg,play:{d:4.4,f:(e)=>{tn(Y.esp,22*(1-Me(e,0.3,1.4))),jn("drv").forEach((t,n)=>{t.position.y=12.5+22*(1-Me(e,1.2+n*0.6,2.3+n*0.6))}),Y.led.visible=e>3.5}}}],wi=["wl2","wl","ws2","ws"],ds=["rs2","rs","rg2","rg"],Bs=["ol","or","og2","og"],wS=[...st,...oi(4)];He("cutrule",(e)=>{let t=B(e,new Xn(212,20),oe(16777215,0.6,0,{map:dn(212,20,(n)=>{n.fillStyle="#ffc857",n.fillRect(0,0,212,20),n.fillStyle="#1a1230";for(let i=0;i<=200;i+=5)n.fillRect(6+i-0.2,0,0.4,i%10?3.4:6);for(let i=0;i<=20;i++)if(i%5==0||i%1==0)ot(n,String(i),6+i*10,i%5?10:11.4,i%5?4.4:7.4,"#1a1230")},8)}),0,re+0.3,12);t.rotation.x=-Oe/2});var Sd=(e)=>-4-e*7;He("cutw",(e)=>{for(let t=0;t<8;t++){let n=new bt,i=oe(t%2?7632010:Md.red,0.45),s=(r,o,a,l)=>{let c=B(n,Ye(r,o,14),a,l,0,0);return c.rotation.z=Oe/2,c};if(n.position.set(0,re+1.2,Sd(t)),s(0.95,194,i,0),s(0.55,200,Cs,0),s(1,3,i,-98.5),s(1,3,i,98.5),!t)s(0.95,60,i,130);e.add(n)}});He("cutter",(e)=>{let t=new bt;for(let n of[-1,1]){let i=new bt;B(i,Le(2,3,14,0.4),mt,0,0,5),B(i,Le(4,5,34,1.6),oe(14688300,0.5),n*1.5,0,28),i.name="arm",t.add(i)}e.add(t)});var MS=lt.length;lt.push({hide:1,h:"",t:"",on:["cutrule","cutw","cutter"],far:1,view:[244,110,0],lab:[["0",-100,re,27],["20 cm",100,re,27]],say:(e)=>[[e<1.6?"1. Lay the red wire along a ruler":e<3?"2. Cut it at 20 cm":e<4.8?"3. Take 3 mm of plastic off both ends":e<7.6?"4. Make 4 red and 4 black wires":"Done: 4 red and 4 black, 20 cm each",0,re,40]],play:{d:8.4,f:(e)=>{let t=jn("cutw"),n=t[0].children;t.forEach((r,o)=>{r.visible=!o||e>4.8+o*0.34,r.position.x=o?0:230*(1-Me(e,0,1.4)),r.position.z=Sd(o)+(o?30*(1-Me(e,4.8+o*0.34,5.3+o*0.34)):0);for(let[a,l]of[[2,-1],[3,1]]){let c=o?1:Me(e,3.2,4.4);r.children[a].position.x=l*(98.5+c*14),r.children[a].visible=c<0.98}}),n[4].position.x=130+70*Me(e,2.6,3.4),n[4].visible=e<3.4;let i=Y.cutter.children[0],s=1-Me(e,2,2.4)+Me(e,2.8,3.2);Y.cutter.visible=e>1.5&&e<3.6,i.position.set(100,re+3+26*(1-Me(e,1.5,2))+30*Me(e,3,3.6),Sd(0)+1),i.children.forEach((r,o)=>{r.rotation.y=(o?1:-1)*(0.05+0.32*s)})}}});var gd=(e,t,n,i=26)=>{Y[e].visible=t>n,tn(Y[e],-i*(1-Me(t,n,n+0.8)))},si=3,Dg={wl:"T4",ws:"P6",rs:"O6",rg:"N2",bl1:"V4",bl2:"V2",ol:"V16",or:"J6",og:"L2"},TS={ol:"left light to V16",or:"right light to J6",og2:"join the 2 short legs",og:"black wire to L2",wl2:"join the 2 resistors",wl:"red wire to T4",ws2:"join the 2 short legs",ws:"white wire to P6",rs2:"join the 2 resistors",rs:"yellow wire to O6",rg2:"join the 2 short legs",rg:"black wire to N2",bl1:"red wire to V4",bl2:"black wire to V2"},Sc=(e,t=0,n=0)=>{let i=(s)=>{let r=Math.max(0,Math.min(e.length-1,Math.floor((s-t)/si)));return[e[r],s-t-r*si,r]};return{d:t+e.length*si+0.4+n,f:(s)=>{let r=!1;if(e.forEach((o,a)=>{let l=s-t-a*si,[c,u,h]=Y["w_"+o].children,d=c.geometry.index.count;if(Y["w_"+o].visible=l>0,c.geometry.setDrawRange(0,Math.floor(d*Me(l,0.7,1.7)/60)*60),u.visible=l>0.45,h.visible=l>2.3,l>0&&l<si)r=vr(l<1.4?cn[o].a:cn[o].b,l<1.4?l/0.9:(l-1.6)/1.2)||r}),!r)Y.iron2.visible=!1},zoom:(s)=>{let[r,o]=i(s),a=Dg[r];return o<1.5?[{p:cn[r].a,w:24,low:1,q:cn[r].from}]:[{p:cn[r].b,w:a?19:24,low:1,q:a?`Solder on ${a}`:cn[r].to,marks:a?[[a,1.4,...cn[r].b]]:[]}]},say:(s)=>{let[r,,o]=i(s);return s>t+e.length*si+0.2?[]:[[`${o+1} of ${e.length}: ${TS[r]}`,0,Wt,92]]}}},hc=[100,124,-31],Ki=(e,t,n=0,i=0)=>[e,qt(t,0)[0]+n,-4,qt(t,0)[2]+i],bg="Batteries, ESP32 and drivers <b>out</b>. Lay the board on its back, <b>letter X at the USB end</b>.",_d='<p style="margin-top:12px;color:var(--mut)">The 20 driver wires on your board are hidden here, so you can see the new ones.</p>';He("rdots",(e)=>["L4","L3","L2"].forEach((t)=>B(e,new Fn(1.1,18,12),Tn,...qt(t,-2.5))));He("jump",(e)=>{for(let[t,n,i]of[[$e(8,at),$e(1,at),3523690],[$e(0,Et),$e(9,at),16747295]]){let s=new bt,o=oe(i,0.45),a=[(t[0]+n[0])/2,30,(t[2]+n[2])/2];B(s,new Bn(new On([[t[0],15,t[2]],[t[0],22,t[2]],a,[n[0],22,n[2]],[n[0],15,n[2]]].map(hs),!1,"centripetal"),60,0.7,10),o);for(let l of[t,n])B(s,Le(2.3,7,2.3,0.3),An,l[0],13,l[2]),B(s,Ye(0.35,5),mt,l[0],8,l[2]);e.add(s)}});He("jump2",(e)=>{for(let[t,n,i]of[[$e(0,Et),$e(2,Et),16757760],[$e(0,Et),$e(14,at),16757760]]){let s=new bt,o=oe(i,0.45);B(s,new Bn(new On([[t[0],15,t[2]],[t[0],22,t[2]],[(t[0]+n[0])/2,30,(t[2]+n[2])/2],[n[0],22,n[2]],[n[0],15,n[2]]].map(hs),!1,"centripetal"),60,0.7,10),o);for(let a of[t,n])B(s,Le(2.3,7,2.3,0.3),An,a[0],13,a[2]),B(s,Ye(0.35,5),mt,a[0],8,a[2]);e.add(s)}});He("chled2",(e)=>B(e,Le(2.4,1.2,1.6),oe(3211120,0.3,0,{emissive:2162512,emissiveIntensity:3}),-66,re+2.4,-60));var uc=Sc(["bl1","bl2"],4.4,1.6),dc=Sc(wi,0,1),fc=Sc(ds,0,1),pc=Sc(Bs,2.6,1),mc=(e,t,n)=>e.forEach((i,s)=>{let r=Me(t,n+s*0.2,n+0.8+s*0.2);Y["b"+i+"H"].visible=r>0.01,Y["b"+i+"H"].position.z=-14*(1-r)}),_c=(e,t=1.6)=>{let[n,,i]=qt(e,0);return[n,t,i]},Lg=[...st,...Gt,...hn,"cells","press","rsense","w_n1",...Yn("t",["bat"],"ARBHG"),"w_tbl1","w_tbl2","dmm"],Ng=()=>Y.rsense.children.forEach((e)=>{e.visible=!0,tn(e,0)}),gc=6.4,Ug=(e,t)=>(n)=>{let i=Math.max(0,Math.min(e.length-1,Math.floor((n-t)/ht))),s=e[i];return[{p:s[0],w:24,q:"Red tip: "+s[1],c:"rd"},{p:s[2],w:24,q:"Black tip: "+s[3]}]},Og=()=>{let e=[[ut.op,"OUT+",ut.om,"OUT-"],[_c("L3",2.4),"L3",ut.om,"OUT-"]],t=gt([[e[0][0],ut.om,"5.02",!0,[],"Is the power on? OUT+ and OUT-","4.80 to 5.20 V"],[e[1][0],ut.om,"1.00",!0,[],"Red tip to L3, black stays on OUT-","0.80 to 1.15 V"]],{from:rn,to:Pt,lead:gc,cap:[-30,24,-76],before:(i)=>{Ng(),tn(Y.cells,46*(1-Me(i,0.5,2))),us(i,2.8,3.8),fn(i>3.9),Y.tbatG.visible=i>4}}),n=Ug(e,gc);return{on:Lg,far:1,view:Er,lab:[],...t,say:(i)=>i<gc?[[i<2.5?"1. Put both batteries in":i<4?"2. Press I on the switch":"3. The battery light turns on",-60,24,-76]]:t.say(i),zoom:(i)=>i<2.5?[{p:[-152,re+8,-36],w:110,q:"1. Both batteries in"}]:i<4?[{p:[-46,re+8,56],w:40,q:"2. Press I"}]:i<gc?[{p:[ri,zs,70],w:44,low:1,q:"3. Light on: power is good"}]:n(i)}},Fs=-92,po=50;He("pw8",(e)=>{for(let n of["holder","cells"]){let i=Y[n].clone();i.position.set(58,0,28),e.add(i)}let t=Y.switch.clone();t.position.set(Fs+46,0,po-56),e.add(t)});var yc='<b class="pon">I = ON</b>',bd='<b class="pof">O = OFF</b>',Fg=(e)=>{let t=Y.pw8.children[2].children[0];t.children[2].rotation.z=e?0.27:-0.27,t.children.find((n)=>n.name=="lit").visible=e},Bg=[-118,0,34],xg=(e)=>e.map((t,n)=>t+Bg[n]);He("bk8",(e)=>{let t=Y.buck.clone();t.position.set(...Bg),e.add(t)});var wd=(e,t,n,i)=>{let s=0,r=t.map((u,h)=>{let d=s,m=h?1.7:3.1;return s+=m+6.5,{...u,a:d,bat:h?0:1,i:d+m,on:d+m+1,o:d+m+3.8,off:d+m+4.8,out:d+m+5.1,end:s}}),o=(u)=>r.find((h)=>u<h.end)||r.at(-1),a=(u)=>r.some((h)=>u>h.on&&u<h.off),l=(u)=>!!i&&u>=s,c=(u)=>{let h=o(u),d=r.indexOf(h);return[h,d,u<h.a+1.5?0:u<h.i?1:u<h.o?2:3]};return{on:[...st,e,"pw8","press"],far:1,view:[184,140,30,-43],lab:[],say:(u)=>{if(l(u))return i.say(u-s);let[h,,d]=c(u),m=a(u);return[[d==0?`Power OFF. ${h.wire}`:d==1?h.bat?"Put both batteries in":"Now press I":d==2?m?`ON: ${h.see}`:"Press I = ON":m?"Press O = OFF":"OFF. Take the wire out",-4,10,-41,d>1?m?"swn":d==3?"swf":"":""],[m?"Power ON":"Power OFF",Fs,re+2,po+19,m?"swn":"swf"],...d<2?h.lab:[]]},zoom:(u)=>{if(l(u))return[];let[h,,d]=c(u);return d==1&&h.bat?[{p:[Fs,re+8,-8],w:100,q:"Both batteries in"}]:u>h.i-0.3&&u<h.on+0.2?[{p:[Fs,re+10,po],w:44,q:"Press I = ON"}]:u>h.o-0.1&&u<h.off+0.3?[{p:[Fs,re+10,po],w:44,q:"Press O = OFF"}]:u>h.on&&u<h.off?[{p:[h.x,zs,74],w:h.wide||62,q:"ON: "+h.see}]:[]},play:{d:s+(i?.d||0),f:(u)=>{let h=l(u),[d,m,_]=c(u),x=!h&&a(u);jn(e).forEach((M,w)=>{let v=r.length>w?r[w]:r[0],E=r.length>w?0:0.3;M.visible=u>v.a+E&&u<v.out+1.1,tn(M,40*(1-Me(u,v.a+E+0.1,v.a+E+1.1))+40*Me(u,v.out,v.out+1))}),Y.pw8.children[1].position.y=46*(1-Me(u,1.6,2.8)),Y.pw8.children[1].visible=u>1.5,Fg(x);let f=u<d.o-0.2?d.i:d.o,g=24*(1-Me(u,f,f+0.9))+24*Me(u,f+1.1,f+1.6);Y.press.visible=!h&&u>f&&u<f+1.6,Y.press.position.set(Fs+(f==d.i?-5.5:5.5),re+16+g,po);for(let M of r)for(let w of M.lamps)Y["t"+w+"G"].visible=u>M.on&&u<M.off;i?.f(u-s),document.querySelectorAll("#side ol.do > li").forEach((M,w)=>M.classList.toggle("now",w===n?.[m][_]))}}}},At=[{h:"Battery light: build this first",t:'<p style="margin-top:12px">This small red light shows if the battery power is good, <b>before</b> you put the ESP32 in. You need 1 red light and 1 beige <b>330 ohm</b> resistor.</p>'+It([bg,"Solder the resistor to the <b>long</b> leg of the light. The direction of the resistor does not matter.","<b>Red</b> wire: from the other end of the resistor to <b>V4</b>, the 5V row.","<b>Black</b> wire: from the <b>short</b> leg to <b>V2</b>, the GND row.","Slide heat shrink over every bare part."])+'<button class="fx" data-scene="blight">Show me: what the light says</button>'+wn("V4 and V2 on 200 Ω: only a 1, or above 50. Then batteries in, press <b>I</b>: the light turns on.")+Xt("The light shows that 5 volts is there. It does <b>not</b> show a short circuit to 3V3. Before the ESP32 goes in, <b>X6</b> and the GND row must show about 0.")+_d,on:[...st,...Yn("b",["bat"],"ARBH"),"w_bl1","w_bl2","iron2"],flip:1,far:1,view:hc,lab:[Ki("V4: 5V","C4",-15),Ki("V2: GND","C2",-16)],say:(e)=>e<4.4?[...e>0.6?[["Long leg: +",ri-14,Wt,60],["Short leg: -",ri+15,Wt,60]]:[],[e<1.2?"A red light has a long and a short leg":e<2.6?"1. The resistor goes on the long leg":"2. Solder it, 2 seconds",0,Wt,92]]:e>10.6?[["5. Heat shrink over every bare part",0,Wt,92]]:[[uc.say(e)[0]?.[0].replace(/^(\d) of 2/,(t,n)=>+n+2+"").replace(/^(\d):/,"$1.")||"",0,Wt,92]],zoom:(e)=>e<0.8?[]:e<4.4?[{p:[ri,Wt,50],w:42,low:1,q:"Resistor on the long leg"}]:e>10.6?[{p:[ri,Wt,47],w:42,low:1,q:"No bare metal left"}]:uc.zoom(e),play:{d:uc.d,f:(e)=>{if(uc.f(e),gd("bbatA",e,0),Y.bbatR.visible=e>1.2,Y.bbatR.position.set(0,0,-30*(1-Me(e,1.2,2.4))),Y.bbatB.visible=e>3.3,e<4.3)vr(ao(ri,Wt),(e-2.6)/1.6);mc(["bat"],e,10.7)}}},{h:"Resistors on the 4 lights",t:It(["You need 2 white lights, 2 red lights and 4 beige <b>330 ohm</b> resistors.","Find the <b>long leg</b> of each light. It is plus.","Solder one resistor to the <b>long leg</b>. It is the same for all 4 lights.","Hold the light and the resistor with tape or tweezers. Touch for only 2 seconds."])+wn("Dial on <b>2000 Ω</b>. Each resistor shows about 330.")+Xt("Never connect a light without its resistor. It burns out at once."),on:[...Yn("b",Si,"ARB"),...Yn("b",Us,"ARB"),"iron2"],flip:1,far:1,view:[106,66,-56],lab:[["White 1",-36,Wt,85],["White 2",-13,Wt,85],["Red 1",14,Wt,85],["Red 2",37,Wt,85]],say:(e)=>{let t=Math.min(3,Math.floor(Math.max(0,e-1.4)/2.2)),n=go[t][1];return e<1.4?[["4 lights, long leg on the left",0,Wt,31]]:e>10.2?[["All 4 the same: resistor on the long leg",0,Wt,31]]:[["Long leg",n-11,Wt,58],[`${t+1} of 4: resistor on the long leg`,0,Wt,31]]},play:{d:10.8,f:(e)=>{let t=!1;if(go.forEach(([n,i],s)=>{let r=e-1.4-s*2.2;if(gd("b"+n+"A",e,s*0.2),Y["b"+n+"R"].visible=r>0,Y["b"+n+"R"].position.z=-26*(1-Me(r,0,0.8)),Y["b"+n+"B"].visible=r>1.4,r>0.8&&r<2.1)t=vr(ao(i,Wt),(r-0.8)/1.3)||t}),!t)Y.iron2.visible=!1}}},{h:"Connect the white lights",t:It([bg,"Red wire: join the 2 <b>resistors</b>, then go to <b>T4</b>, the 5V row.","White wire: join the 2 <b>short legs</b>, then go to <b>P6</b>, the solder point of pin 18.","Heat shrink over every bare part."])+'<div class="box"><b>How long?</b>Between the 2 lights: as long as your car is wide, plus 2 cm. From the lights to the board: 20 cm. In the picture they are short, so you can see everything.</div>'+ei(wi)+wn("Only 2 wires go to the board: <b>T4</b> and <b>P6</b>.")+Xt("P6 is close to the BAT wire in row 4. Your solder must not touch it.")+_d,on:[...st,...Yn("b",Si,"ARBH"),...Kt(wi),"iron2"],flip:1,far:1,view:hc,lab:[Ki("T4: 5V row","E4",-26),Ki("P6: pin 18","I6",15)],say:(e)=>e>wi.length*si+0.2?[["Heat shrink over every bare part",0,Wt,92]]:dc.say(e),zoom:dc.zoom,play:{d:dc.d,f:(e)=>{dc.f(e),mc(Si,e,wi.length*si)}}},{h:"Connect the red lights",t:It(["Yellow wire: join the 2 <b>resistors</b>, then go to <b>O6</b>, the solder point of pin 19.","Black wire: join the 2 <b>short legs</b>, then go to <b>N2</b>, the GND row.","Heat shrink over every bare part."])+ei(ds)+wn("Again only 2 wires go to the board: <b>O6</b> and <b>N2</b>.")+Xt("O6 and P6 are next to each other. They must not touch.")+_d,on:[...st,...Yn("b",[...Si,...Us],"ARBH"),...Kt(wi),...Kt(ds),"iron2"],flip:1,far:1,view:hc,lab:[Ki("O6: pin 19","J6",15),Ki("N2: GND","K2",15)],say:(e)=>e>ds.length*si+0.2?[["Heat shrink over every bare part",0,Wt,92]]:fc.say(e),zoom:fc.zoom,play:{d:fc.d,f:(e)=>{fc.f(e),mc(Us,e,ds.length*si)}}},{h:"Add the 2 yellow turn signals",t:It(["You need 2 <b>yellow</b> lights and 2 beige <b>330 ohm</b> resistors. Solder a resistor to the <b>long</b> leg of each, like before.","Mark them <b>L</b> and <b>R</b> with tape: left and right side of the car, seen from the driver.","<b>Left</b> light: a wire from its resistor to <b>V16</b>, pin 13.","<b>Right</b> light: a wire from its resistor to <b>J6</b>, pin 23.","Black wire: join the 2 <b>short legs</b>, then go to <b>L2</b>, the GND row.","Heat shrink over every bare part. Use wires of about 20 cm to the board."])+'<button class="fx" data-scene="ytest">Show me: test the yellow lights</button>'+ei(Bs)+'<div class="box"><b>Do you have 4 yellow lights?</b>Then use 2 on each side, front and back. Give each one its own resistor. Join resistor to resistor and short leg to short leg, like the white lights. The wires to the board stay the same.</div>'+wn("Each yellow light has its <b>own</b> pin. So the software can blink only left or only right.")+Xt("Do not join the 2 resistors here. Then both sides blink together.")+'<p style="margin-top:12px;color:var(--mut)">The white, red and driver wires are hidden here.</p>',on:[...st,...Yn("b",ha,"ARBH"),...Kt(Bs),"iron2"],flip:1,far:1,view:hc,lab:[["L, left",-28,Wt,85],["R, right",28,Wt,85],Ki("J6: pin 23","O6",14),Ki("L2: GND","M2",13)],say:(e)=>e<2.6?[["Resistor on the long leg, mark L and R",0,Wt,92]]:e>2.6+Bs.length*si+0.2?[["Heat shrink over every bare part",0,Wt,92]]:pc.say(e),zoom:(e)=>e<2.6?[]:pc.zoom(e).map((t)=>({...t,right:e<2.6+si})),play:{d:pc.d,f:(e)=>{pc.f(e),ha.forEach((t,n)=>{gd("b"+t+"A",e,n*0.3),Y["b"+t+"R"].visible=e>1.2,Y["b"+t+"R"].position.z=-26*(1-Me(e,1.2,2.2)),Y["b"+t+"B"].visible=e>2.2}),mc(ha,e,2.6+Bs.length*si)}}},{h:"Add the battery check",t:It(["Turn the board back, letters up. Take your <b>33k</b> and your <b>5k</b> resistor. Measure both first, so you do not mix them.","<b>33k</b>: one leg in <b>L4</b>, the other leg in <b>L3</b>.","<b>5k</b>: one leg in the same hole <b>L3</b>, the other leg in <b>L2</b>.","Turn the board over. Solder the 3 holes, then one thin wire from <b>M3</b> to <b>M16</b>, pin 34."])+'<button class="fx" data-scene="sense">Show me: solder it on the back</button>'+wn("Measure them before you solder, on <b>200k Ω</b>: 33k shows about 33, 5k shows about 05.0. The colour rings on your 5k can be different from the picture. The meter number counts.")+Xt("Do not swap them. The other way around, pin 34 gets more than 5V and breaks."),on:[...st,"rsense"],far:1,view:[74,62,8,-1],lab:[["L4: BAT",qt("L4",0)[0]-9,2,qt("L4",0)[2]-2],["L3",qt("L3",0)[0]-6,2,qt("L3",0)[2]+0.4],["L2: GND",qt("L2",0)[0]-9,2,qt("L2",0)[2]+2.6]],say:(e)=>[[e<2?"33k: from L4 to L3":e<4?"5k: from L3 to L2":"L3 holds one leg of both",-1,2,-20]],zoom:(e)=>[{p:[qt("L3",0)[0],7,qt("L3",0)[2]-1],w:30,low:1,q:e<2?"33k: L4 and L3":"5k: L3 and L2"}],play:{d:5,f:(e)=>{Y.rsense.children.forEach((t,n)=>{let i=0.3+n*2;t.visible=e>i,t.position.y=24*(1-Me(e,i,i+1.3))})}}},{h:"Test the battery check",t:It(["Take the <b>ESP32</b> and <b>both drivers</b> out.","Put <b>both batteries</b> in.","Press <b>I</b> on the switch. The small battery light turns on.","Dial on <b>20 DCV</b>. Black tip on <b>OUT-</b> of the 5V module. It stays there.","Red tip on <b>OUT+</b>: about 5. Now you know that the power is on.","Move the red tip to the metal leg in <b>L3</b>."])+Ni([["OUT+, OUT-","4.80 to 5.20"],["L3, OUT-","0.80 to 1.15"]])+Xt("If L3 shows more than 1.15, switch off. More than 5 means that the 2 resistors are swapped, or that a leg of the 5k has no contact. Do not plug in the ESP32."),...Og()},{h:"Test the 4 lights",t:It([`Switch on ${bd}. Take the ESP32 and both drivers <b>out</b>. Letters up.`,"<b>White test.</b> Push a jumper wire from <b>front</b> hole <b>I</b> (9th) to <b>front</b> hole <b>B</b> (2nd). The letters are on the board, A is at the USB end.","Put <b>both batteries</b> in.",`Press ${yc}. Both <b>white</b> lights turn on.`,`Press ${bd}. Then take the jumper wire out.`,"<b>Red test.</b> Push the jumper wire from <b>back</b> hole <b>A</b> (1st) to <b>front</b> hole <b>J</b> (10th).",`Press ${yc}. Both <b>red</b> lights turn on.`,`Press ${bd}. Then take the jumper wire out.`])+'<button class="fx" data-scene="both">Show me: test white and red together</button><button class="fx" data-ck="list" data-v="wdark">White lights stay dark? Find out why</button>'+wn("No light at all? First look at the small <b>battery light</b>. If it is off, the power is off: push the batteries in and press I.")+Xt("Move the jumper wire only when the switch is <b>OFF</b>. Take it <b>out</b> before the ESP32 goes in. It would break pin 18 or pin 19."),...((e)=>({...e,on:[...e.on,...Yn("t",[...Si,...Us],"ARBHG"),...Kt([...wi,...ds].map((t)=>"t"+t))]}))(wd("jump",[{wire:"Wire: front I to front B",see:"both white lights",lamps:Si,x:-24,lab:[["I: 9th hole",$e(8,at)[0]+13,12,$e(8,at)[2]],["B: 2nd hole",$e(1,at)[0]-12,12,$e(1,at)[2]+1]]},{wire:"Wire: back A to front J",see:"both red lights",lamps:Us,x:26,lab:[["A: 1st hole",$e(0,Et)[0]-12,12,$e(0,Et)[2]],["J: 10th hole",$e(9,at)[0]+13,12,$e(9,at)[2]]]}],[[1,2,3,4],[5,6,6,7]]))},{h:"First charge",t:It(["Press <b>O</b>, so the switch is <b>off</b>. Batteries in.","Plug your 5V 2A charger into the USB-C port of the <b>charging board</b>, not the ESP32.","One light on the charging board shows that it charges. The other one shows that it is full.","Your board is the 2A version, so a full charge takes about 3 hours. The board and the charger get warm.","Stay in the room for the first charge, and touch the batteries every 10 minutes."])+'<button class="fx" data-ck="list" data-v="chg">Show me: is it charging?</button><button class="fx" data-ck="list" data-v="spd">Show me: how fast does it charge?</button><button class="fx" data-scene="warm">Show me: how hot is normal?</button>'+Ni([["B+, B-, when full","8.2 to 8.4"],["BM, B-, when full","4.1 to 4.2"]])+Xt("The charging board may get hot, but you can keep a finger on it for 3 seconds. A battery may only get a little warm. Too hot, or a burnt smell? Pull out the charger. Never charge on a bed or near paper.")+wn("All the wiring is done. The next part is the software and your Xbox controller."),on:[...st,...Gt,...hn,"cells","plug","chled","chled2"],far:1,view:[206,150,-8,-96],lab:[yi("Charging board",-76,-84,4)],say:(e)=>{let t=Math.round(40+60*Me(e,3,7.6));return[[e<1.2?"1. Switch off, batteries in":e<2.8?"2. Charger into the charging board":e<7.6?"3. Charging, about 3 hours":e<8.4?"4. The full light turns on":"5. Take the charger out",-60,14,-122],[`Batteries: ${t}%`,-150,30,-36,t>99?"swn":""]]},zoom:(e)=>e>1&&e<8.6?[{p:[-80,re+3,-56],w:52,low:1,q:e<2.8?"USB-C goes in here":e<7.6?"This light: charging":"The other light: full"}]:[],play:{d:9.8,f:(e)=>{fn(!1);let t=Me(e,1.4,2.6)*(1-Me(e,8.6,9.6));Y.plug.children[0].position.set(-97-26*(1-t),re+3.2+8*(1-t),-56),Y.chled.visible=e>2.7&&e<7.6,Y.chled2.visible=e>7.6&&e<8.7}}}],ca="Batteries, ESP32 and drivers <b>out</b>. Dial on <b>200 Ω</b>.",Gn=(e,t)=>e.findIndex((n)=>n.h.startsWith(t)),on={2:[],3:[],4:[]},Ut=(e,...t)=>[[e,"g","ok"],...t.map(([n,i,s])=>[n,"r","bad",i,s])],Te=(e,t,n,i,s,r)=>({a:[e,t],b:[n,i],q:s,more:r}),vg=(e,t)=>oa(`${e} and ${t} are joined. Do <b>not</b> put in the batteries. Look for solder or a loose wire between them, and send me a photo.`),yg=["A minus number","First check the tips: red on the first name, black on the second. If they are right, a battery is the <b>wrong way around</b>. Take both batteries out now."],kg='<button class="fx" data-scene="dial">Show me: turn the dial to 20</button>',zg="The screen must show <b>2 digits after the dot</b>, like 3.30."+kg,Gg='Switch off <b>now</b> and take both batteries out. Let everything cool, then take the ESP32 and both drivers out.<button class="fx" data-ck="list" data-v="hot">Find out where the high voltage comes from</button>',Ed=(e)=>[["3.20 to 3.40","g","ok"],["03.0 or 03.3, only 1 digit after the dot","r","bad","The dial is on <b>200</b>. That is not exact enough. Take the tips away, turn the dial to <b>20 DCV</b> and test again."+kg],["2.50 to 3.19","r","bad","A little low. Test <b>VIN</b> and <b>GND</b> now. It must show 4.8 to 5.2. Then switch off"+(e?", take both drivers out and test 3V3 again":"")+". Tell me the numbers."],...e?[["Above 3.40, or something gets hot","r","bad",Gg]]:[],[e?"Below 2.50, like 0.50":"Below 2.50, like 0.50, or above 3.40","r","bad",`Is the switch on <b>I</b>? With the switch off, a small number like 0.5 is normal. If it was on: switch off at once. Take the ESP32${e?" and both drivers":""} out. Then find where the power stops.<button class="fx" data-ck="list" data-v="${e?"pstop":"vbat"}">Find where the power stops</button>`]];{let e=(i)=>Gn($n,"Measure "+i),t=on[2],n=(i,s,r,o,a,l)=>t.push({k:i,n:s,g:r,step:e(o),s:e(o),set:a,items:l});n("tips","The multimeter itself",uo,1,"Dial on <b>200 Ω</b>.",[Te("Tip","red","Tip","touching each other",Di("The multimeter is not on 200 Ω, a wire is in the wrong hole, or its battery is empty.")),Te("Tip","red","Tip","apart",oa("The 2 tips still touch each other. Take them apart."))]),n("holder","Battery and charging wires",uo,2,ca+" Fuse in.",[Te("Gold","holder, red wire end","B+","blue board",Di("Check the <b>fuse</b> first: a 5A fuse is inside and the cap is screwed in fully.","batt")),Te("Spring","holder, red wire end","B-","blue board",Di("Solder the <b>black</b> wire of the holder again on B-.")),Te("Gold","holder, other end","BM","blue board",Di("Solder the <b>white</b> wire again on the gold contact and on BM.")),Te("BAT","charging board","P+","blue board",Di("Solder the red wire again on BAT and on P+.")),Te("GND","charging board","P-","blue board",Di("Solder the black wire again on GND and on P-."))]),n("switch","Switch and 5V module",uo,3,ca,[Te("P+","blue board","IN+","5V module",Di("One of the wires, or the switch, has no contact.","plus"),"Switch <b>on</b>."),Te("P+","blue board","IN+","5V module",oa("Press the other side of the switch and test again. Still a number? Then the 2 switch tabs touch each other."),"Switch <b>off</b>."),Te("P-","blue board","IN-","5V module",Di("One of the black wires has no contact.","minus"))]),n("sbat","Battery side",rc,4,ca+" Switch <b>off</b>. The number may jump first, so wait 2 seconds.",[["B+","B-"],["BM","B-"],["B+","BM"],["P+","P-"]].map(([i,s])=>Te(i,"blue board",s,"blue board",vg(i,s)))),n("sboard","Rows of the solder board",rc,5,ca+" Turn the board over, X at the USB end. Wait 2 seconds each time.",[["K4","BAT","K2","GND"],["D4","5V","D2","GND"],["J4","BAT","F4","5V"],["E10","3V3","E2","GND"],["L4","BAT","H10","3V3"],["C4","5V","C10","3V3"]].map(([i,s,r,o])=>Te(sn(i),s+" row",sn(r),o+" row",vg(`The ${s} row`,`the ${o} row`)))),n("vbat","Batteries",Li,6,"Only when every no-touch check was good. ESP32 and drivers <b>out</b>, switch <b>off</b>. Dial on <b>20 DCV</b>, then put in the batteries. The 2 tips must never touch each other.",[Te("B+","blue board","B-","blue board",Ut("6.4 to 8.4",["Lower than 6.4, or 0","A battery is empty, or it does not touch its contacts. Do not plug in the charger.","cell"],yg)),Te("BM","blue board","B-","blue board",Ut("3.2 to 4.2",["Lower than 3.2, or 0","The battery between B- and BM is empty, or it does not touch its contacts. Do not plug in the charger.","cell"],yg)),Te("P+","blue board","P-","blue board",Ut("6.4 to 8.4",["Lower, like 2.5","If B+ and BM were good, the blue board is asleep. The charger wakes it up.","wake"]))]),n("v5","5V module",Li,7,"ESP32 and drivers <b>out</b>. Dial on <b>20 DCV</b>. Switch <b>on</b>.",[Te("IN+","5V module","IN-","5V module",Ut("6.4 to 8.4",["0, or much lower","Press the other side of the switch and test again. Still 0? Then a wire between P+ and IN+ has no contact. Take the batteries out first.","plus"],["A minus number","First check the tips. If they are right, IN+ and IN- are swapped. Switch off and tell me."])),Te("OUT+","5V module","OUT-","5V module",Ut("4.8 to 5.2",["Above 5.2","Switch off now. Do <b>not</b> plug in the ESP32. Tell me the number."],["Lower than 4.8, or 0","Switch off. IN and OUT may be swapped: read the names on the back of the module again. If they are right, tell me the number."]))]),n("vesp","ESP32 with battery power",Li,8,"Switch off, push in the ESP32, <b>no USB cable</b>, then switch <b>on</b>. Dial on <b>20 DCV</b>.",[Te("3V3","ESP32, front row","GND","ESP32, back row",Ed(0),zg),Te("VIN","ESP32, back row","GND","ESP32, front row",Ut("4.8 to 5.2",["Something else","Switch off and take the ESP32 out. Measure OUT+ and OUT- of the 5V module again."]))])}{let e=on[3],t=[...st,...oi(4)],n=Gn(lt,"Check all"),i=Gn(lt,"Connect the motors"),s=Gn(lt,"Plug in");for(let r of $u)e.push(wr(r,n,lt.length,3)),lt.push(Sr(r,t));He("mstub",(r)=>Zi.motors.forEach(([,o,,a])=>[o,a].forEach((l,c)=>{let[u,h,d]=qt(l,-2.6);B(r,new Bn(new On([[u,h,d],[u+5,h-2.4,d],[u+12,h-1,d*1.12],[u+34,h+3,d*1.5]].map(hs)),30,0.85,8),oe(Md[c?"black":"red"],0.45)),B(r,new Fn(1.1,12,8),Tn,u,h,d)}))),e.push({k:"mtab",n:"Each motor alone",g:oc,step:Gn(lt,"Prepare"),s:lt.length,set:"Motor on the table, not connected to the board. Dial on <b>200 Ω</b>. The white shaft must stand still.",items:["Motor 1","Motor 2","Motor 3","Motor 4"].map((r)=>Te("Tab 1",r+", red","Tab 2",r+", black",[["A number, 01.0 to 40.0","g","ok"],["Only a 1","r","bad","Turn the white shaft a little and test again. Still a 1? Solder the tab again. If it stays 1, the motor is bad."],["Below 01.0, like the tips together","r","bad","The 2 tabs are joined. A leg of the capacitor touches the silver metal or the other leg, or solder runs between the tabs. This can break the driver."]]))}),lt.push({hide:1,h:"",t:"",on:["mbig","mbcap","mbred","mbblk","mbdot","dmm"],far:1,view:[134,92,9,-30],lab:[],...gt([1,2,3,4].map((r)=>[...xr.map(([o,a,l])=>[o,a+1,l]),"05.2",!0,["mbred","mbblk"],`motor ${r}, tab 1 and tab 2`,"01.0 to 40.0"]),{plain:1,spot:[-72,-9,12],scale:0.54,size:0.9,cap:[2,-9,38],good:[2,-9,46],rest:[[-46,-4,20],[-46,-4,28]],before:()=>{for(let r of["mbig","mbcap","mbred","mbblk"])Y[r].position.set(0,0,0);jn("mbdot").forEach((r)=>{r.visible=!0})}})}),e.push({...wr(zl,i,lt.length,0,ca+" Turn the board over. The wheels must stand still."),items:zl.p.map(([r,o,a,l])=>Te(sn(r),o,sn(a),l,[["A number, 01.0 to 40.0","g","ok"],["Only a 1","r","bad",`Turn this wheel a little and test again. Still a 1? A wire is loose at <b>${sn(r)}</b>, at <b>${sn(a)}</b>, or on the motor tabs. Solder it again.`],["Below 01.0, like the tips together","r","bad",`<b>${sn(r)}</b> and <b>${sn(a)}</b> touch each other, or the 2 motor tabs do. Look for solder or a loose strand. This can break the driver.`]]))}),lt.push(Sr(zl,[...t,"mstub"],{read:"05.2",good:"01.0 to 40.0"})),e.push(wr(Zu,i,lt.length)),lt.push(Sr(Zu,[...t,"mstub"])),e.push({k:"von",n:"Everything plugged in",g:Li,step:s,s:lt.length,set:"ESP32 and both drivers in, wheels in the air, <b>no USB cable</b>. Dial on <b>20 DCV</b>. Press <b>I</b> on the switch: I is on, O is off.",items:[Te("3V3","ESP32, front row","GND","ESP32, back row",Ed(1),zg),Te("VIN","ESP32, back row","GND","ESP32, front row",Ut("4.8 to 5.2",["Something else","Switch off at once. Take both drivers out and measure again. Tell me both numbers."]))]}),lt.push({hide:1,h:"",t:"",on:[...t,...Gt,...hn,"cells","esp","drv","led","press","dmm"],far:1,view:[164,96,6,-20],lab:[],...gt([[$e(0,at),$e(1,Et),"3.30",!0,[],"3V3 and GND","3.2 to 3.4 V"],[$e(0,Et),$e(1,at),"5.02",!0,[],"VIN and GND","4.8 to 5.2 V"]],{to:Pt,plain:1,spot:[-74,-9,2],size:1,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],lead:3,before:(r)=>{tn(Y.esp,0),jn("drv").forEach((o)=>tn(o,12.5)),Y.led.visible=r>1.6,fn(r>1.4),us(r,0.4,1.3)}})})}var Vg={};for(let[e,t,n]of[[2,$n,0],[3,lt,1]]){Vg[e]=t.length;let i=$e(0,at),s=$e(1,Et);t.push({hide:1,h:"",t:"",on:[...st,...n?oi(4):[],...Gt,...hn,"cells","esp",...n?["drv"]:[],"led","dmm"],far:1,view:[164,96,6,-20],lab:[],...gt([[i,s,"03.0",!1,[],"1. Dial on 200: 1 digit after the dot, not exact","",!1,Pt+1],[i,s,"3.30",!0,[],"2. Dial on 20: 2 digits after the dot","3.20 to 3.40 V"],[$e(0,Et),$e(1,at),"5.02",!0,[],"3. Then VIN and GND","4.80 to 5.20 V"]],{from:Pt+1,to:Pt,plain:1,spot:[-74,-9,2],size:1,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:()=>{if(tn(Y.esp,0),n)jn("drv").forEach((r)=>tn(r,12.5));Y.led.visible=!0,fn(!0)}})})}{let e=[[-45.4,re+10,16],[-112.8,re+10,16]],t=[[-114.6,re+10,48],[-47.2,re+10,48]],n=[["3.0 to 4.2","g","ok"],["2.5 to 3.0","r","bad","Nearly empty. Do not use the charger yet. Tell me the number."],["Below 2.5, or about 0","r","bad","First press both tips harder on clean metal and test again. The same? This battery is finished. Do <b>not</b> charge it and do not use it again. Buy 2 new ones of the same kind."],["A minus number","r","bad","Your 2 tips are swapped. Red goes on the small bump, black on the flat end. Swap them and test again."]],i=Gn($n,"Measure 6");on[2].push({k:"alone",all:1,n:"One battery alone",g:Li,step:i,s:$n.length,set:"Switch <b>off</b>, charger out. Take <b>both</b> batteries out and lay them on the table, away from metal. Dial on <b>20 DCV</b>.",end:'<div class="box ok"><b>Both batteries are good</b>Then the break is in the holder, the fuse or a wire. Put both batteries back, opposite ways, flat end on the spring.</div><button class="big" data-ck="list" data-v="walk">Find the bad contact</button>',items:[{...Te("+ end","the small bump","- end","the flat side",n,"Take the battery with its + end <b>beside the red wire</b>. Hold it at the plastic. Never let one tip touch both ends."),nm:"Battery beside the red wire"},{...Te("+ end","the small bump","- end","the flat side",n,"Now the other battery. Its + end was beside the white wire."),nm:"The other battery"}]}),$n.push({hide:1,h:"",t:"",on:["holder","cells","dmm"],far:1,view:[172,156,6,-112],lab:[["Red wire side",-92,4,-52],["White wire side",-186,4,-4]],zoom:(s)=>{if(s<3.2)return[];let[r,o]=s<3.2+ht?e:t;return[{p:r,w:30,q:"Red: the bump",c:"rd"},{p:o,w:30,q:"Black: flat end"}]},...gt([[...e,"3.80",!0,[],"Battery beside the red wire","3.0 to 4.2 V"],[...t,"3.80",!0,[],"The other battery","3.0 to 4.2 V"]],{plain:1,from:rn,to:Pt,lead:3.2,rest:Gs,cap:[-80,10,64],good:[-80,10,74],before:(s)=>fs((r)=>Me(s,0.5+r*0.9,1.8+r*0.9))})})}{let e=je("bms",ze,"bm"),n=(r,o)=>Ut("6.4 to 8.4",["About 3.5, or much lower",r,o],["A minus number","Check your tips: black on B-, red on this place. The same? A battery is the <b>wrong way around</b>. Take both out now."]);on[2].push({k:"walk",all:1,n:"Batteries good, B+ too low",g:Li,step:Gn($n,"Measure 6"),s:$n.length,set:"Switch <b>off</b>, charger out. Both batteries <b>in</b>, opposite ways, flat end on the spring. Dial on <b>20 DCV</b>. The black tip stays on <b>B-</b> all the time.",end:'<div class="box ok"><b>The path from the batteries to the blue board is good</b>Now measure P+ and P-. If they are low, wake up the blue board.</div><button class="big" data-ck="list" data-v="vbat">Measure the blue board</button>',items:[{...Te("BM","blue board, white wire","B-","blue board, black wire",Ut("3.2 to 4.2",["Lower, or 0","Take the batteries out before you repair. The battery beside the white wire has no contact. Clean its gold contact and its spring, pull the spring out a little, and push the battery in fully. Then check the white wire and the black wire."])),nm:"1. BM"},{...Te("Gold","holder, contact with the red wire","B-","blue board",n("Take the batteries out before you repair. The battery beside the red wire has no contact. Clean its gold contact and the <b>spring at its other end</b>, pull the spring out a little, and push the battery in fully. If that does not help, the thin wire that joins the 2 slots inside the holder is broken."),"The red tip touches only this gold contact, not the black wire beside it."),nm:"2. Gold contact, red wire"},{...Te("End tab","fuse holder, wire from the batteries","B-","blue board",n("Take the batteries out before you repair. The red wire from the holder to the fuse has no contact. Solder both ends again."),"Slide the heat shrink back a little, so the tip reaches the metal."),nm:"3. Fuse holder, end tab"},{...Te("Side tab","fuse holder, wire to B+","B-","blue board",n("Take the batteries out before you repair. "+"The <b>fuse</b> is blown, missing, or its cap is loose. Unscrew the cap, take the fuse out and measure it alone on <b>200 Ω</b>: 00.0 to 03.0 is good, only a 1 means blown. Use only a new <b>5A</b> fuse. Never put a wire in its place.")),nm:"4. Fuse holder, side tab"},{...Te("B+","blue board","B-","blue board",n("Take the batteries out before you repair. The red wire from the fuse to B+ has no contact. Solder both ends again.")),nm:"5. B+"}]});let i=[je("bms",ze,"mid"),Ui.gold,xc.end,xc.side,je("bms",ze,"bp")],s=["BM","Gold contact, red wire","Fuse, end tab","Fuse, side tab","B+"];$n.push({hide:1,h:"",t:"",on:["holder","cells","fuse","bms",...Kt(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],zoom:(r)=>{let o=Math.max(0,Math.min(4,Math.floor((r-2.6)/ht)));return r<2.6?[]:[{p:i[o],w:34,q:`Red tip: ${s[o]}`,c:"rd"}]},...gt(i.map((r,o)=>[r,e,o?"7.10":"3.55",!0,[[],["w_mid"],["w_hp"],[],["w_fb"]][o],`${o+1} of 5: ${s[o]}`,o?"6.4 to 8.4 V":"3.2 to 4.2 V"]),{plain:1,from:rn,to:Pt,lead:2.6,rest:Gs,cap:[-70,10,58],good:[-70,10,68],before:(r)=>{Y.cells.position.y=40*(1-Me(r,0.3,1.5))}})})}{let e=je("bms",ze,"bm"),t=je("bms",ze,"mid"),n=[-184.2,re+14.4,-26],i=[-117.4,re+18,-26];on[2].push({k:"ends",all:1,n:"Which battery end does not touch",g:Li,step:Gn($n,"Measure 6"),s:$n.length,set:"Switch <b>off</b>, charger out, both batteries <b>in</b>. Dial on <b>20 DCV</b>. This is about the battery with its <b>+ end at the white wire</b>.",end:'<div class="box ok"><b>Both ends work when you press them</b>Then the contacts are too loose. Pull the spring out a little, clean both contacts, and measure BM and B- again.</div><button class="big" data-ck="list" data-v="walk">Measure BM and B- again</button>',items:[{...Te("+ end","the middle of this battery, not its rim","B-","blue board",Ut("3.0 to 4.2",["About 0","The <b>flat end</b> does not touch its spring. Take both batteries out first. Pull the spring out a little, wipe it and the flat end clean, and push the battery in fully."]),"Touch only the <b>middle</b> of the + end. The rim around it is minus, so touching both makes a short circuit."),nm:"Is the flat end on the spring?"},{...Te("BM","blue board, white wire","- end","the flat side of this battery",Ut("3.0 to 4.2",["About 0","The <b>+ end</b> does not touch its gold contact. Take both batteries out first. Look at the + end. If it is flat, without a bump, it may not reach the gold contact. Bend the gold contact out a little and clean it. Do not put loose metal in between."])),nm:"Is the + end on the gold contact?"}]}),$n.push({hide:1,h:"",t:"",on:["holder","cells","fuse","bms",...Kt(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],zoom:(r)=>r<1.5?[]:r<1.5+ht?[{p:n,w:30,q:"Red: + middle",c:"rd"},{p:e,w:26,q:"Black: B-"}]:[{p:t,w:26,q:"Red: BM",c:"rd"},{p:i,w:30,q:"Black: flat end"}],...gt([[n,e,"3.55",!0,[],"1 of 2: + end and B-","3.0 to 4.2 V"],[t,i,"3.55",!0,[],"2 of 2: BM and flat end","3.0 to 4.2 V"]],{plain:1,to:Pt,size:1,halo:0.8,rest:Gs,cap:[-70,10,58],good:[-70,10,68]})})}{let e=Gn(lt,"Plug in"),t=je("bms",ze,"pp"),n=je("bms",ze,"pm");on[3].push({k:"pstop",all:1,n:"Find where the power stops",g:Li,step:e,s:lt.length,end:'<div class="box ok"><b>The 5V module gives 5 volts</b>Now test the empty VIN hole again. Still about 0? Then the wire from the 5V row to the VIN hole, or your test wire in the hole, has no contact.</div><button class="big" data-ck="list" data-v="empty">Test the empty holes again</button>',set:"Switch <b>off</b> first. ESP32 and both drivers <b>out</b>. Batteries in. Dial on <b>20 DCV</b>, and the screen shows 2 digits after the dot.",items:[Te("P+","blue board","P-","blue board",Ut("6.4 to 8.4",["Lower, like 2.5 or 0.5",'The blue board is asleep, so no power comes out. Wake it up with the charger, then test this place again.<a class="fx" href="../power/#fix-wake">Show me: wake up the blue board</a>']),"Switch stays <b>off</b>. After a short circuit the blue board often switches itself off, and then this number is low."),Te("IN+","5V module","IN-","5V module",Ut("6.4 to 8.4",["Lower, or 0",'Press the other side of the switch and test again. Still low? Switch off and take the batteries out. A wire between P+ and IN+, or between P- and IN-, has no contact.<a class="fx" href="../power/#fix-plus">Show me: test this wire</a>'],["A minus number","Switch off and take the batteries out. IN+ and IN- are swapped. Tell me."]),"Now press <b>I</b> on the switch. I is on, O is off."),Te("OUT+","5V module","OUT-","5V module",Ut("4.8 to 5.2",["Above 5.2",Gg],["Lower than 4.8, or 0","Switch off and take the batteries out. IN and OUT may be swapped, or the 5V row touches the GND row. Send me a photo of the back of the module."]),"Switch stays <b>on</b>.")]}),lt.push({hide:1,h:"",t:"",on:[...st,...oi(4),...Gt,...hn,"cells","press","dmm"],far:1,view:Er,lab:[],...gt([[t,n,"7.60",!0,[],"P+ and P-, switch off","6.4 to 8.4 V"],[ut.ip,ut.im,"7.60",!0,[],"IN+ and IN-, switch on","6.4 to 8.4 V"],[ut.op,ut.om,"5.02",!0,[],"OUT+ and OUT-","4.8 to 5.2 V"]],{from:rn,to:Pt,before:(s)=>{let r=s-Zt;fn(r>ht+0.6),us(r,ht+0.02,ht+0.55)}})})}{let e=Gn(lt,"Plug in"),t=je("bms",ze,"pp"),n=[14,-13,-66],i=(h)=>h.map((d,m)=>d+n[m]),s=(h,d)=>{let[m,,_]=$e(h,d);return[m,9,_]},l=(h)=>[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad",h]],c={k:"hot",all:1,n:"Too hot, or too many volts",g:"After a hot ESP32",step:e,s:lt.length,set:"Batteries, ESP32 and both drivers <b>out</b>. No USB cable. Dial on <b>200 Ω</b>.",end:'<div class="box ok"><b>The power side is good</b>Do not plug the ESP32 in yet. Tell me, and send me a photo of how it sat on the board.</div>',items:[Te("P+","blue board","IN+","5V module, name on its back",[["00.0 to 03.0","g","ok"],["Only a 1","r","bad","Press the other side of the switch and test again. Still a 1? Then the module may be <b>backwards</b>: battery power goes into OUT. Do <b>not</b> put in the batteries. Send me a photo of both sides of the 5V module and of the underside of the board."]],"Press <b>I</b> on the switch, and leave it on for the next tests. Read the names on the <b>back</b> of the 5V module."),Te("P+","blue board","OUT+","5V module, name on its back",l("Battery power goes straight to the 5V side. The module is backwards, or the BAT row touches the 5V row. Do <b>not</b> put in the batteries. Send me a photo of both sides of the 5V module and of the underside of the board."),"Wait 5 seconds, until the number stops."),Te("P+","blue board","3V3 hole","front socket, USB end",l('Battery power touches the 3V3 row. This breaks an ESP32. Do <b>not</b> put in the batteries. There are only a few places where these two are close together.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>'),"Push a short wire into the first socket hole of the front row, at the USB end. Touch that wire."),Te("OUT+","5V module","3V3 hole","front socket, USB end",l("The 5V row touches the 3V3 row. This breaks an ESP32. Do <b>not</b> put in the batteries. Send me a photo of both sides of the 5V module and of the underside of the board."),"The same wire in the same hole."),Te("3V3","ESP32, lying on the table","GND","ESP32, other row",l("This ESP32 has a short circuit inside. Do not use it again, also not with USB. You need a new one."),"The ESP32 is cold and lies alone on the table."),Te("OUT+","5V module","OUT-","5V module",Ut("4.8 to 5.2",["Above 5.2","Switch off and take the batteries out. The 5V module is broken or not a 5V one. Do not use it. You need a new one."],["Lower than 4.8, or 0","Switch off and take the batteries out. Tell me the number."]),"Only when all 5 tests before were good. ESP32 and drivers stay <b>out</b>. Dial on <b>20 DCV</b>, batteries in, switch on.")]};on[3].splice(on[3].findIndex((h)=>h.k=="von"),0,c);let u=on[3].splice(on[3].findIndex((h)=>h.k=="pstop"),1)[0];on[3].splice(on[3].findIndex((h)=>h.k=="von"),0,u),lt.push({hide:1,h:"",t:"",on:[...st,...oi(4),...Gt,...hn,"cells","esp","led","press","dmm"],far:1,view:Er,lab:[],...gt([[t,ut.ip,"00.6",!0,[],"P+ and IN+, switch on","00.0 to 03.0",!1,rn],[t,ut.op,"1",!0,[],"P+ and OUT+ must not touch","",!1,rn],[t,s(0,at),"1",!0,[],"P+ and 3V3 must not touch","",!1,rn],[ut.op,s(0,at),"1",!0,[],"OUT+ and 3V3 must not touch","",!1,rn],[i($e(0,at)),i($e(1,Et)),"1",!0,[],"ESP32 alone: 3V3 and GND must not touch","",!1,rn],[ut.op,ut.om,"5.02",!0,[],"Batteries in: OUT+ and OUT-","4.8 to 5.2 V"]].map((h)=>{if(h[6]==="")h[6]="only a 1, or above 50";return h}),{from:rn,to:Pt,lead:3,before:(h)=>{let d=h-3,m=d>ht*5-0.05,_=Me(h,0.2,1.2);fn(h>2.4),us(h,1.3,2.3),Y.cells.visible=m,tn(Y.cells,m?40*(1-Me(d,ht*5,ht*5+0.8)):0),Y.led.visible=!1,Y.esp.position.set(n[0]*_,n[1]*_+26*Math.sin(_*Oe),n[2]*_)}})})}var Hg=0;{let e=Gn(lt,"Plug in"),t=[...st,...oi(4)],s=["Place 1","Place 2"],r=gn("X12"),o=gn("X11"),a=gn("X3"),l=gn("X2"),c=(x,f)=>x.map((g,M)=>(g+f[M])/2),u=(x,f)=>[[`A clean gap, thick red wire on ${f}`,"g","ok"],["Solder or a thin strand joins them","r","bad",'This is the short circuit. Heat the solder and pull the clean tip out through the gap.<button class="fx" data-scene="fix33">Show me: take the solder away</button>'],[`The thick red wire is on ${x}`,"r","bad",`Wrong place: ${x} is the 3.3V pin. Take the thick red wire off ${x} and solder it on <b>${f}</b>.`]],h={k:"b33",all:1,n:"P+ touches 3V3",g:"After a hot ESP32",step:e,s:lt.length,set:"Batteries, ESP32 and both drivers <b>out</b>. Turn the board over, letter X at the USB end. Use a bright light and your phone camera to zoom in.",end:'<div class="box ok"><b>The short circuit is gone</b>Now do the tests for a hot ESP32 again, from the first one.</div><button class="big" data-ck="list" data-v="hot">Continue the hot ESP32 tests</button><button class="fx" data-ck="list" data-v="rboard">Or check everything for a new ESP32</button>',items:[{...Te("A12","Driver 1, VCC, thin orange wire","A11","Driver 1, VM, thick red wire",u("A12","A11")),ask:"What do you see on your board?",lab:s},{...Te("A3","Driver 2, VCC, thin orange wire","A2","Driver 2, VM, thick red wire",u("A3","A2")),ask:"What do you see on your board?",lab:s},{...Te("Red","the 2 thick wires to A11 and A2","Orange","the thin wires on G8, G2 and A3",[["The plastic is whole everywhere","g","ok"],["Plastic is melted, or bare metal touches","r","bad","Move the wires apart. Put heat shrink or tape on the bare part, or change that wire."]]),ask:"What do you see on your board?",lab:["Wire 1","Wire 2"]},Te("L4","BAT row","T10","3V3 row",[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad","Still joined. Do <b>not</b> put in the batteries. Send me a close photo of this side of the board, near A2 to A12 and G2 to G17."]],"Dial on <b>200 Ω</b>. Wait 5 seconds. Before the repair it was about 2.3.")]};h.items[3].a[1]+=", the bare wire",h.items[3].b[1]+=", the bare wire";let d=(x,f)=>{let g=Y.blob.children[0],M=c(x,f);g.position.set(M[0],-2.9,M[2]),g.rotation.y=0};on[3].splice(on[3].findIndex((x)=>x.k=="pstop"),0,h);let m=(x)=>Math.max(0,Math.min(3,Math.floor((x-Zt)/ht)));lt.push({hide:1,h:"",t:"",on:[...t,"dmm","blob"],flip:1,far:1,view:[134,92,5,-20],lab:[],zoom:(x)=>[[{p:c(r,o),w:24,q:"Driver 1: like this?",marks:[["A12",-1,...r],["A11",1,...o]]}],[{p:c(a,l),w:24,q:"Driver 2: like this?",marks:[["A3",-1,...a],["A2",1,...l]]}],[{p:gn("R8"),w:26,q:"Crossing at G8"},{p:gn("R3"),w:26,q:"Crossing at G3"}],[]][m(x)],...gt([[r,o,"",!0,[],"Look between A12 and A11","",!0],[a,l,"",!0,[],"Look between A3 and A2","",!0],[gn("R8"),gn("R3"),"",!0,[],"Look where red crosses orange","",!0],[gn("M4"),gn("E10"),"1",!1,[],"L4 and T10, not connected","only a 1, or above 50"]],{plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:(x)=>{let f=m(x);if(Y.dmm.visible=f==3,Y.blob.visible=f<2&&Math.sin(x*5)>-0.5,f<2)f?d(a,l):d(r,o)}})}),Hg=lt.length;let _=c(r,o);lt.push({hide:1,h:"",t:"",on:[...t,"blob","iron2"],flip:1,far:1,view:[134,92,5,-10],lab:[],zoom:()=>[{p:_,w:26,q:"A12 and A11, seen close",marks:[["A12",-1,...r],["A11",1,...o]]}],say:(x)=>[[x<1.6?"1. Batteries out. Wipe the hot tip clean":x<3.6?"2. Touch the extra solder for 2 seconds":x<5.4?"3. Pull the tip out through the gap":x<6.6?"4. Some solder left? Wipe the tip, do it again":"Done: a clean gap between A12 and A11",14,-4,-37]],play:{d:7.4,f:(x)=>{let f=Y.iron2.children[0],g=Y.blob.children[0],M=Me(x,3.6,5.2),w=26*(1-Me(x,0.8,1.8));d(r,o),Y.iron2.visible=x<6.2,f.position.set(_[0]+M*16,-3.2-w-M*5-20*Me(x,5.2,6.2),_[2]),cs(f,-0.6,1,0);let v=1-Me(x,3.7,4.7);if(Y.blob.visible=v>0.03,g.scale.set(0.9*v,0.7*v,1.7*v),x<0.01||x>=7.39)g.scale.set(0.9,0.7,1.7)}}})}{let e=Gn(lt,"Plug in"),t=(r,o=0.9)=>{let[a,,l]=qt(r,0);return[a,o,l]},n=[["Driver 1","X11","X12","X13"],["Driver 2","X2","X3","X4"]],i=(r,o,a)=>[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad",`<b>${r} has a short circuit inside</b>, between ${o} and ${a}. Do not use it again. You need a new one.`]],s=[["VM","VCC",1,2],["VCC","GND",2,3],["VM","GND",1,3]];on[3].splice(on[3].findIndex((r)=>r.k=="pstop"),0,{k:"drv1",n:"2. Each red driver alone",g:"Ready for the new ESP32",step:e,s:lt.length,set:"Take both drivers <b>out</b> of the board and lay them on the table. Use the end pins: VM, VCC and GND are side by side. Dial on <b>200 Ω</b>.",end:'<div class="box ok"><b>No short circuit in the drivers</b>If your board still has a short, it is on the solder side.</div><button class="big" data-ck="list" data-v="empty">Next: 3. What the new ESP32 will get</button><button class="fx" data-ck="list" data-v="b33">The board still has a short: find it</button>',items:n.flatMap((r)=>s.map(([o,a])=>({...Te(o,r[0],a,r[0],i(r[0],o,a)),nm:`${r[0]}: ${o} and ${a}`})))}),lt.push({hide:1,h:"",t:"",on:["drv","dmm"],far:1,view:[140,100,-4,4],zoom:(r)=>{let o=Math.max(0,Math.min(5,Math.floor((r-Zt)/ht))),a=n[Math.floor(o/3)],[l,c,u,h]=s[o%3],d=t(a[u]),m=t(a[h]);return[{p:d.map((_,x)=>(_+m[x])/2-(x?0:3)),w:19,q:`${a[0]}: ${l} and ${c}`}]},lab:[["Driver 1",Rt(20.5),-4,kt(0)-3],["Driver 2",Rt(20.5),-4,kt(18)+3]],...gt(n.flatMap((r)=>s.map(([o,a,l,c])=>[t(r[l]),t(r[c]),"1",!0,[],`${r[0]}: ${o} and ${a}`,"only a 1, or above 50"])),{spot:[-34,-9,2],scale:0.62,size:0.8,halo:0.5,plain:1,lean:[Ji(-0.95,-1,-0.2),Ji(-0.95,-1,0.5)],cap:[26,-6,40],good:[20,-6,49],rest:[[4,-6,14],[4,-6,22]],before:()=>jn("drv").forEach((r)=>tn(r,0))})})}{let t=Gn(lt,"Plug in"),n=[...st,...oi(4)],i=(w,v)=>{let[E,,T]=$e(w,v);return[E,9,T]},s=[14,-13,-66],r=(w)=>w.map((v,E)=>v+s[E]),l=(w,v,E)=>`<div class="box ok"><b>${w}</b></div><button class="big" data-ck="list" data-v="${v}">Next: ${E}</button>`,c={k:"rboard",n:"1. No short on the board",p:[["M4","BAT row, row 4","E10","3V3 row, row 10",[]],["M4","BAT row, row 4","C4","5V row, row 4",[]],["M4","BAT row, row 4","H2","GND row, row 2",[]],["C4","5V row, row 4","H2","GND row, row 2",[]],["E10","3V3 row, row 10","H2","GND row, row 2",[]],["C4","5V row, row 4","E10","3V3 row, row 10",[]],["X12","Driver 1, VCC","X11","Driver 1, VM",[]],["X13","Driver 1, GND","X12","Driver 1, VCC",[]],["X3","Driver 2, VCC","X2","Driver 2, VM",[]],["X4","Driver 2, GND","X3","Driver 2, VCC",[]]]},u={...wr(c,t,lt.length,3,sc+" Turn the board over, X at the USB end. Do the solder repair first. Wait 5 seconds at each place, until the number stops."),g:"Ready for the new ESP32",end:l("The solder board has no short","drv1","2. Each red driver alone")};u.items[0].q[1][3]='Battery power still touches 3V3. Do <b>not</b> put in the batteries.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>',lt.push(Sr(c,n));let h=(w,v)=>[[`0.00 to ${w}`,"g","ok"],[`Above ${w}`,"r","bad","Switch off and take the batteries out <b>now</b>. "+v]],d="Red: push one short wire into the hole and touch it. Black: the same with a second wire in a GND hole. The 2 wires must never touch each other.",m={k:"empty",all:1,n:"3. What the new ESP32 will get",g:"Ready for the new ESP32",step:t,s:lt.length,set:"Only when lists 1 and 2 are all good. ESP32 and drivers <b>out</b>. Dial on <b>20 DCV</b>, batteries in, press <b>I</b>.",end:l("The sockets are safe for a new ESP32","newesp","4. Put in the new ESP32"),items:[{...Te("VIN hole","back socket, 1st hole at the USB end","GND hole","front socket, 2nd hole",Ut("4.80 to 5.20",["Above 5.20","Switch off and take the batteries out <b>now</b>. The 5V module gives too much. It would break the new ESP32 too. Tell me the number."],["Lower, or 0",'Is the switch on <b>I</b>? If yes, find where the power stops.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>']),d),nm:"VIN hole: 5 volts"},{...Te("3V3 hole","front socket, 1st hole at the USB end","OUT-","5V module",h("0.20",'Power still reaches the 3V3 line. This is what broke the old ESP32.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>'),"Black tip on <b>OUT-</b> of the 5V module, and it stays there for all the next tests. This hole must be <b>empty</b> of power. The new ESP32 makes the 3.3 V itself."),nm:"3V3 hole: no power"},{...Te("Front row","every other hole, one after the other","OUT-","5V module",h("0.20","Power reaches a signal pin. Tell me which hole, counted from the USB end."),"Move only the red wire, from hole 3 to hole 15."),nm:"Front row: no power"},{...Te("Back row","every other hole, one after the other","OUT-","5V module",h("0.20","Power reaches a signal pin. Tell me which hole, counted from the USB end."),"Move only the red wire, from hole 3 to hole 15."),nm:"Back row: no power"},{...Te("3V3 hole","front socket, 1st hole at the USB end","OUT-","5V module",h("0.50","A driver lets battery power through to 3V3. Take both drivers out, then test with one driver at a time. Tell me which one is bad."),"Switch <b>off</b>. Push in both red drivers, the ESP32 stays <b>out</b>. Wheels in the air. Switch <b>on</b>. A driver gets hot? Switch off."),nm:"Drivers in, 3V3 hole: no power"},{...Te("Both rows","every other hole, not VIN","OUT-","5V module",h("0.50","A driver lets power through to a signal pin. Tell me which hole, counted from the USB end."),"Drivers still in. Test each hole of the front row, then of the back row, but not VIN. Then switch off."),nm:"Drivers in, all holes: no power"}]};lt.push({hide:1,h:"",t:"",on:[...n,...Gt,...hn,"cells","drv","press","dmm"],far:1,view:[164,96,6,-20],lab:[],zoom:(w)=>{let v=Math.max(0,Math.min(5,Math.floor((w-3)/ht))),E=v==0||v==3?Et:at;return[{p:i(v==2||v==3||v==5?7:1,E),w:v==2||v==3||v==5?46:20,q:["Back: VIN hole","Front: 3V3 hole","Front: holes 3 to 15","Back: holes 3 to 15","Front: 3V3 hole","Front, then back"][v]}]},...gt([[i(0,Et),i(1,at),"5.02",!0,[],"VIN hole and GND","4.80 to 5.20 V"],[i(0,at),ut.om,"0.00",!0,[],"3V3 hole must have no power","0.00 to 0.20 V"],[i(2,at),ut.om,"0.00",!0,[],"Front row, hole by hole","0.00 to 0.20 V",!1,Pt,30.48],[i(2,Et),ut.om,"0.00",!0,[],"Back row, hole by hole","0.00 to 0.20 V",!1,Pt,30.48],[i(0,at),ut.om,"0.00",!0,[],"Drivers in: 3V3 hole, no power","0.00 to 0.50 V"],[i(2,at),ut.om,"0.00",!0,[],"Drivers in: every hole except VIN","0.00 to 0.50 V",!1,Pt,30.48]],{from:rn,to:Pt,lead:3,plain:1,spot:[-74,-9,2],size:0.8,halo:0.6,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:(w)=>{let v=w-3,E=v>ht*4-0.05;tn(Y.cells,40*(1-Me(w,0.3,1.2))),us(w,1.3,2.3),fn(w>2.4&&!(E&&v<ht*4+0.8)),Y.drv.visible=E,jn("drv").forEach((T)=>tn(T,12.5+22*(1-Me(v,ht*4,ht*4+0.7))))}})});let _=(w)=>[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad",w]],x="This new ESP32 is bad. Do not plug it in. Take it back to the shop unused and ask for another one.",f={k:"newesp",all:1,n:"4. Put in the new ESP32",g:"Ready for the new ESP32",step:t,s:lt.length,set:"Batteries out. The new ESP32 lies <b>alone</b> on the table. Dial on <b>200 Ω</b>.",end:l("The new ESP32 works on battery power","von","Everything plugged in"),items:[{...Te("3V3","new ESP32, front row","GND","new ESP32, back row",_(x),"You can do this test in the shop, before you pay."),nm:"New ESP32 alone: 3V3 and GND"},{...Te("VIN","new ESP32, back row","GND","new ESP32, front row",_(x)),nm:"New ESP32 alone: VIN and GND"},{...Te("VIN","ESP32, back row","GND","ESP32, front row",Ut("4.8 to 5.2",["Something else, or it gets hot","Switch off and take the batteries out <b>now</b>. Take the ESP32 out. Tell me the number."]),"Only when list 3 is all good. Drivers out, switch off. Push in the ESP32 with the <b>USB port at the edge of the board</b>, and no empty socket hole at the USB end. No USB cable. Dial on <b>20 DCV</b>, batteries in, switch on. Hold a finger near the ESP32 for 10 seconds."),nm:"ESP32 in: VIN and GND"},{...Te("3V3","ESP32, front row","GND","ESP32, back row",Ed(0),"The red light on the ESP32 is on, and it stays cool."),nm:"ESP32 in: 3V3 and GND"}]};lt.push({hide:1,h:"",t:"",on:[...n,...Gt,...hn,"cells","esp","led","press","dmm"],far:1,view:Er,lab:[],...gt([[r($e(0,at)),r($e(1,Et)),"1",!0,[],"New ESP32 alone: 3V3 and GND","only a 1, or above 50",!1,rn],[r($e(0,Et)),r($e(1,at)),"1",!0,[],"New ESP32 alone: VIN and GND","only a 1, or above 50",!1,rn],[$e(0,Et),$e(1,at),"5.02",!0,[],"ESP32 in: VIN and GND","4.8 to 5.2 V"],[$e(0,at),$e(1,Et),"3.30",!0,[],"ESP32 in: 3V3 and GND","3.20 to 3.40 V"]],{from:rn,to:Pt,plain:1,before:(w)=>{let v=w-Zt-ht*2,E=1-Me(v,0,0.45),T=v>-0.05;Y.esp.position.set(s[0]*E,s[1]*E+24*Math.sin(E*Oe),s[2]*E),Y.cells.visible=T,tn(Y.cells,T?30*(1-Me(v,0.1,0.5)):0),us(v,0.35,0.7),fn(v>0.7),Y.led.visible=v>0.8}})});let g=on[3],M=g.splice(g.findIndex((w)=>w.k=="drv1"),1)[0];g.splice(g.findIndex((w)=>w.k=="hot"),0,u,M,m,f)}var Wg=0,Xg=0,qg=0,Yg=0,$g=0;{let e=(o,a,l)=>o>a&&o<l&&(o-a)%0.8<0.45;qg=At.length,At.push(((o)=>({hide:1,h:"",t:"",...o,on:[...o.on,...Yn("t",ha,"ARBHG"),...Kt(Bs.map((a)=>"t"+a))]}))(wd("jump2",[{wire:"Wire: back A to back C",see:"the LEFT light",lamps:["yl"],x:-28,lab:[["A: 1st hole",$e(0,Et)[0]-12,12,$e(0,Et)[2]],["C: 3rd hole",$e(2,Et)[0]+13,12,$e(2,Et)[2]+2]]},{wire:"Wire: back A to front O",see:"the RIGHT light",lamps:["yr"],x:28,lab:[["A: 1st hole",$e(0,Et)[0]-12,12,$e(0,Et)[2]],["O: 15th hole",$e(14,at)[0]+13,12,$e(14,at)[2]]]}],null,{d:5.8,say:(o)=>[["Later the software blinks them",-4,10,-41],[o<2.8?"Stick to the left":"Stick to the right",0,0,80]],f:(o)=>{if(o<0)return;Y.tylG.visible=e(o,0.2,2.7),Y.tyrG.visible=e(o,3,5.6)}}))),$g=At.length,At.push(((o)=>({hide:1,h:"",t:"",...o,on:[...o.on,...Yn("t",[...Si,...Us],"ARBHG"),...Kt([...wi,...ds].map((a)=>"t"+a))]}))(wd("jump",[{wire:"2 wires: front I to B, back A to front J",see:"all 4 lights",lamps:[...Si,...Us],x:0,wide:104,lab:[["A",$e(0,Et)[0]-7,12,$e(0,Et)[2]],["B",$e(1,at)[0]-8,12,$e(1,at)[2]+1],["I",$e(8,at)[0]-5,12,$e(8,at)[2]+7],["J",$e(9,at)[0]+6,12,$e(9,at)[2]+2]]}],null))),Yg=At.length,At.push({hide:1,h:"",t:"",on:[...st,...Gt,...hn,"cells","plug","chled","press"],far:1,view:[206,150,-8,-96],lab:[],say:(o)=>[[o<4?"1. Touch the charging board for 3 seconds":o<8?"2. Touch both batteries":"3. Too hot, or a burnt smell? Charger out",-112,re+2,42],...o>1.2&&o<4?[["Hot, but you can hold it: OK",-80,re+4,-24,"swn"]]:o>5.2&&o<8?[["A little warm: OK",-152,re+2,8,"swn"]]:o>9.6?[["Leave it out, tell me",-90,re+4,-24,"swf"]]:[]],zoom:(o)=>o<4?[{p:[-78,re+4,-56],w:56,q:"Touch here, 3 seconds"}]:o<8?[{p:[-152,re+8,-36],w:110,q:"Touch both batteries"}]:[{p:[-88,re+4,-56],w:70,q:"Pull the charger out"}],play:{d:11.5,f:(o)=>{fn(!1);let a=1-Me(o,8.4,9.6),l=Y.plug.children[0],c=(u,h,d)=>d+26*(1-Me(o,u,u+0.8))+26*Me(o,h,h+0.5);l.position.set(-97-26*(1-a),re+3.2+8*(1-a),-56),Y.chled.visible=o<8.5,Y.press.visible=o>0.2&&o<8,o<4?Y.press.position.set(-72,c(0.2,3.5,re+9),-56):Y.press.position.set(-150,c(4.2,7.5,re+25),o<5.9?-46:-46+20*Me(o,5.9,6.4))}}});let t=(o)=>0.4*(Me(o,4.6,5.4)-Me(o,7.2,8)),n=(o)=>o>1.7&&(o<4.8||o>8);Xg=At.length,At.push({hide:1,h:"",t:"",on:[...st,...Gt,...hn,"cells","press",...Yn("t",["bat"],"ARBHG"),"w_tbl1","w_tbl2"],far:1,view:[262,176,8,-74],lab:[],say:(o)=>[[o<1.7?"Both batteries in, press I":o<4.6?"Light ON: battery power is good":o<7.2?"One battery does not touch: light OFF":o<8?"Push the battery in again":"Light ON. Still off? Wake up the blue board",-70,14,-104],...n(o)?[["ON",ri+13,re+4,78,"swn"]]:[["OFF",ri+13,re+4,78,"swf"]]],zoom:(o)=>[{p:[ri,zs,70],w:44,low:1,q:n(o)?"Light on":"Light off"}],play:{d:9.4,f:(o)=>{us(o,0.5,1.5),fn(o>1.6);let a=t(o);fs((l)=>l?a:0),Y.tbatG.visible=n(o)}}}),Wg=At.length;let i=cn.n1,s=[["L4","M4: 33k and the BAT row"],["L3","M3: one leg of both"],["L2","M2: 5k and the GND row"]],r=(o)=>Math.min(2,Math.floor(o/1.7));At.push({hide:1,h:"",t:"",on:[...st,"rsense","rdots","w_n1","iron2"],flip:1,far:1,view:[92,74,-2],lab:[Ki("M3","L3",7),Ki("M16: pin 34","L16",15)],say:(o)=>[[o<5.1?`${r(o)+1} of 4: ${s[r(o)][1]}`:"4 of 4: thin wire from M3 to M16",0,-4,-31]],zoom:(o)=>{let a=o<5.1?qt(s[r(o)][0],-2.5):o<6.6?i.a:i.b;return[{p:a,w:18,q:o<5.1?"Solder "+sn(s[r(o)][0]):o<6.6?"Start on M3":"Solder on M16",marks:o<5.1?[[sn(s[r(o)][0]),1.4,...a]]:[]}]},play:{d:9,f:(o)=>{Y.rsense.children.forEach((h)=>{h.visible=!0,tn(h,0)});let a=!1;s.forEach(([h],d)=>{let m=(o-d*1.7)/1.6;if(jn("rdots")[d].visible=m>0.5,m>0&&m<1)a=vr(qt(h,-2.5),m)||a});let[l,c,u]=Y.w_n1.children;if(Y.w_n1.visible=o>5.4,l.geometry.setDrawRange(0,Math.floor(l.geometry.index.count*Me(o,6,7)/60)*60),c.visible=o>5.6,u.visible=o>7.9,o>5.1&&o<6.2)a=vr(i.a,(o-5.1)/1.1)||a;if(o>7.1&&o<8.6)a=vr(i.b,(o-7.1)/1.5)||a;if(!a)Y.iron2.visible=!1}}})}{let e=(h,d)=>{let[m,,_]=$e(h,d);return[m,9,_]},t=(h)=>{let[d,,m]=qt(h,0);return[d,9,m]},n=e(1,at),r=Ut("4.80 to 5.20",["Lower, or 0",'Is the switch on <b>I</b>, and is B+ and B- 6.4 to 8.4? Then find the bad contact.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>'],["Above 5.20","Switch off and take the batteries out <b>now</b>. Do not put the ESP32 in. Tell me the number and the place."]),o=Ut("6.4 to 8.4",["Lower, or 0",'The battery power does not get here.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>'],["A minus number","Your 2 tips are swapped."]),a=Ut("0.00 to 0.50",["Above 0.50",'Switch off and take the batteries out <b>now</b>. Battery power or 5 volts reaches the 3V3 line. Do not put the ESP32 in.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>']),l=[[ut.op,ut.om,"5.02","OUT+","5V module","OUT-","5V module",r,"5 V: OUT+ of the 5V module"],[ug("G4"),ut.om,"5.02","G4","5V row, any hole from A4 to G4","OUT-","5V module",r,"5 V: the 5V row"],[e(0,Et),n,"5.02","VIN hole","back socket, 1st hole at the USB end","GND hole","<b>front</b> socket, 2nd hole",r,"5 V: VIN hole of the ESP32"],[ut.ip,ut.im,"7.60","IN+","5V module","IN-","5V module",o,"Battery: IN+ of the 5V module"],[t("X11"),ut.om,"7.60","VM hole","driver 1 socket, last hole on the outer side","OUT-","5V module",o,"Battery: VM hole of driver 1"],[t("X2"),ut.om,"7.60","VM hole","driver 2 socket, last hole on the outer side","OUT-","5V module",o,"Battery: VM hole of driver 2"],[e(0,at),ut.om,"0.00","3V3 hole","front socket, 1st hole at the USB end","OUT-","5V module",a,"0 V: 3V3 hole of the ESP32"],[t("X12"),ut.om,"0.00","VCC hole","driver 1 socket, beside VM","OUT-","5V module",a,"0 V: VCC hole of driver 1"]];on[3].splice(on[3].findIndex((h)=>h.k=="newesp"),0,{k:"volts5",all:1,n:"Voltage map: where is 5 volts",g:"Ready for the new ESP32",step:Gn(lt,"Plug in"),s:lt.length,set:"ESP32 and both drivers <b>out</b>. Batteries in, press <b>I</b>. Dial on <b>20 DCV</b>. The black tip stays on <b>OUT-</b>. For a hole, push one short wire in and touch it with the red tip. <b>Green</b> is 5 volts, <b>pink</b> is battery power, <b>gold</b> is 0 until the ESP32 is in.",end:'<div class="box ok"><b>Every voltage is right</b>Switch off. Now test every pin of the ESP32 sockets from the back, with the drivers in.</div><button class="big" data-ck="list" data-v="holes">Next: every ESP32 pin, from the back</button>',items:l.map((h)=>({...Te(h[3],h[4],h[5],h[6],h[7]),nm:h[8]}))});let c=(h,d,m)=>[h[0]+d,h[1]+3,h[2]+m],u=[["5 V",...c(ut.op,9,0),"swn"],["5 V",...c(ug("G4"),0,7),"swn"],["5 V",...c(e(0,Et),-9,0),"swn"],["Battery",...c(ut.ip,-12,3),"swf"],["Battery",...c(t("X11"),12,6),"swf"],["Battery",...c(t("X2"),11,0),"swf"],["0 V",...c(e(0,at),-9,0)],["0 V",...c(t("X12"),9,-5)]];lt.push({hide:1,h:"",t:"",on:[...st,...oi(4),...Gt,...hn,"cells","press","dmm"],far:1,view:[164,100,8,-16],lab:u,zoom:(h)=>{let d=Math.max(0,Math.min(7,Math.floor((h-3)/ht))),m=l[d];return[{p:m[0],w:26,q:`Red tip: ${m[3]}`,c:"rd"},{p:m[1],w:26,q:`Black: ${m[5]}`}]},...gt(l.map((h,d)=>[h[0],h[1],h[2],!0,[],`${d+1} of 8: ${h[3]}`,d<3?"4.80 to 5.20 V":d<6?"6.4 to 8.4 V":"0.00 to 0.50 V"]),{from:rn,to:Pt,lead:3,plain:1,spot:[-74,-9,2],size:0.8,halo:0.6,cap:[14,14,-46],good:[14,14,-34],rest:[[-44,-6,14],[-44,-6,24]],before:(h)=>{tn(Y.cells,40*(1-Me(h,0.3,1.2))),us(h,1.3,2.3),fn(h>2.4)}})})}{let e="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),t="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),i=gn("H2"),s=gn("B6"),r=(h,d)=>String.fromCharCode(65+h)+d,o=Zi,a=(h)=>{let d=["standby","front","rear"].flatMap((m)=>o[m]).find((m)=>m.a==h);return d?", goes to "+d.bn.replace(", "," "):""},l=(h)=>/^\d+$/.test(h)?"Pin "+h:h,c=(h)=>[["0.00 to 0.50","g","ok"],["Above 0.50","r","bad","Switch off and take the batteries out <b>now</b>. Do not put the ESP32 in. "+h]],u=[["VIN","A16"],["3V3","A6"],...t.map((h,d)=>[h,r(d,6)]).slice(2),...e.map((h,d)=>[h,r(d,16)]).slice(2)];on[3].splice(on[3].findIndex((h)=>h.k=="newesp"),0,{k:"holes",n:"Every ESP32 pin, from the back",g:"Ready for the new ESP32",step:Gn(lt,"Plug in"),s:lt.length,set:"Switch off. Push in <b>both drivers</b>, the ESP32 stays <b>out</b>. Turn the board over, <b>letter X at the USB end</b>, and lay it on something that is not metal. Wheels in the air. Batteries in, press <b>I</b>, dial on <b>20 DCV</b>. Each tip touches <b>only one</b> solder point.",end:'<div class="box ok"><b>The sockets are safe for the new ESP32</b>Switch off and take the batteries out. Now test the new ESP32 alone.</div><button class="big" data-ck="list" data-v="newesp">Next: 4. Put in the new ESP32</button>',items:u.map(([h,d],m)=>{let _=sn(d),x=l(h);return m?{...Te(_,`${x}, row ${d.slice(1)}${a(d)}`,"Q2","GND row, the bare wire, any place from I2 to X2",c(h=="3V3"?'Power reaches the 3V3 line. This breaks an ESP32.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>':`Power reaches ${x}. Take both drivers out and test <b>${_}</b> again. Tell me both numbers.`),m==1?"Now the black tip stays on the <b>GND row</b>. Move only the red tip.":""),nm:`${_}: ${x}, 0 V`}:{...Te(_,"VIN, row 16","W6","GND leg of the ESP32, row 6",Ut("4.80 to 5.20",["Lower, or it jumps",'Is the switch on <b>I</b>? Then find the bad contact.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>'],["Above 5.20","Switch off and take the batteries out <b>now</b>. Do not put the ESP32 in. Tell me the number."],["A minus number","Your 2 tips are swapped. If they are not, stop: 5V and GND are swapped. Tell me."]),"Hold it for <b>1 minute</b>: the number must stay the same. Then switch off and on 3 times: it must come back to 5 each time."),nm:`${_}: VIN, 5 V`}})}),lt.push({hide:1,h:"",t:"",on:[...st,...oi(4),"drv","dmm"],flip:1,far:1,view:[134,92,5,-20],lab:[["Power ON",30,-4,37,"swn"]],zoom:(h)=>{let d=Math.max(0,Math.min(u.length-1,Math.floor((h-Zt)/ht))),[m,_]=u[d];return[{p:gn(_),w:17,q:`Red ${sn(_)}: ${l(m)}`,c:"rd"},{p:d?i:s,w:17,q:d?"Black: GND row":"Black W6: GND"}]},...gt(u.map(([h,d],m)=>[gn(d),m?i:s,m?"0.00":"5.02",!0,[],m?`${sn(d)}: ${l(h)}, no power`:"X16 and W6: 5 volts",m?"0.00 to 0.50 V":"4.80 to 5.20 V"]),{from:rn,to:Pt,plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,halo:0.6,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:()=>jn("drv").forEach((h)=>tn(h,12.5))})})}{let e=on[4],t=(f)=>Gn(At,f),n=[222,140,14,-28],i={spot:[-108,-9,26],cap:[0,24,-46],good:[0,24,-36],plain:1},s=[168,130,-26,-24],r={plain:1,sg:-1,spot:[-82,22,24],scale:0.66,size:0.8,halo:0.7,cap:[14,-4,-36],good:[14,-4,-45],rest:[[-54,19,24],[-54,19,14]]};He("rloose",(f)=>[[-20,wg],[20,Mg]].forEach(([g,M])=>{Sg(f,g,re+3,48,M).rotation.z=Oe/2,B(f,Ye(0.35,24),mt,g,re+3,48).rotation.z=Oe/2}));let o=(f,g)=>[[f,"g","ok"],["Only a 1","r","bad","The tips do not touch bare metal, or the dial is on the wrong number. Press harder and check the dial. Still a 1? Use a new resistor."],["Another number","r","bad",g]],a=[...Yn("b",[...Si,...Us],"ARB")],l=(f,g=22)=>(M)=>{let w=f[Math.max(0,Math.min(f.length-1,Math.floor((M-Zt)/ht)))];return[{p:w[0],w:g,q:"Red tip",c:"rd"},{p:w[1],w:g,q:"Black tip"}]};{let f=go.map(([,g])=>[ao(g,Wt),gr(g,Wt)]);e.push({k:"r330",n:"The 4 light resistors",g:oc,step:t("Resistors"),s:At.length,set:"Lights not connected to the board yet. Dial on <b>2000</b> in the Ω part.",items:["White light 1","White light 2","Red light 1","Red light 2"].map((g)=>Te("Leg 1",g+", where the light joins","Leg 2","free end of the same resistor",o("310 to 350","This is not a 330 ohm resistor. Do not use it. Take a beige one and measure it first.")))}),At.push({hide:1,h:"",t:"",on:[...a,"dmm"],flip:1,far:1,view:s,lab:[],zoom:l(f),...gt(f.map((g,M)=>[...g,"330",!0,[],["white light 1","white light 2","red light 1","red light 2"][M],"310 to 350"]),{...r,cap:[14,19,22],good:[14,19,12],to:11})})}let c=(f,g,M,w,v)=>{let E=M.map((T)=>[cn[T].a,cn[T].b]);e.push({k:f,n:g,g:uo,step:w,s:At.length,set:sc+" Board on its back, X at the USB end. Touch the solder, not the heat shrink. If a joint is covered, slide the heat shrink away first.",items:M.map((T)=>{let[p,y]=[cn[T].from,cn[T].to].map((C)=>C.split(", "));return{...Te(p[1][0].toUpperCase()+p[1].slice(1),p[0],Dg[T]||y[1][0].toUpperCase()+y[1].slice(1),y[0],Di("This wire has no contact. Solder it again at both ends.")),nm:`${cn[T].from} to ${cn[T].to}`}})}),At.push({hide:1,h:"",t:"",on:[...st,...v,"dmm"],flip:1,far:1,view:s,lab:[],zoom:l(E),...gt(M.map((T,p)=>[...E[p],"00.4",!0,["w_"+T],`${cn[T].from} to ${cn[T].to}`]),r)})};c("white","White light wires",wi,t("Connect the white"),[...Yn("b",Si,"ARB"),...Kt(wi)]),c("red","Red light wires",ds,t("Connect the red"),[...a,...Kt(wi),...Kt(ds)]),e.push(wr(Ju,t("Connect the red"),At.length)),At.push(Sr(Ju,st)),c("yellow","Yellow light wires",Bs,t("Add the 2 yellow"),[...Yn("b",ha,"ARB"),...Kt(Bs)]),e.push(wr(Ku,t("Add the 2 yellow"),At.length)),At.push(Sr(Ku,st)),e.push({k:"r5k",n:"The 33k and the 5k",g:oc,step:t("Add the battery"),s:At.length,set:"Measure them <b>before</b> you solder them in. Dial on <b>200k</b> in the Ω part.",items:[Te("Leg 1","33k resistor","Leg 2","same resistor",o("31 to 35","This is not the 33k. About 5 means that you hold the 5k. Do not mix them.")),Te("Leg 1","5k resistor","Leg 2","same resistor",o("04.5 to 05.5","This is not the 5k. About 33 means that you hold the 33k. About 10 means that it is a 10k: tell me, it works too, but then the next test shows 1.45 to 2.0."))]}),At.push({hide:1,h:"",t:"",on:[...wS,"rloose","dmm"],far:1,view:n,lab:[["33k",-20,2,58],["5k",20,2,58]],...gt([[-20,"33.0","33k resistor","31 to 35"],[20,"05.0","5k resistor","04.5 to 05.5"]].map(([f,g,M,w])=>[[f-9,re+3.4,48],[f+9,re+3.4,48],g,!0,[],M,w]),{...i,to:13})});let u='<button class="fx" data-scene="sense">Show me the 3 solder points</button>',h="Press <b>O</b>, take both batteries out and turn the board over. ";e.push({k:"v34c",all:1,n:"Battery check, L3",g:Li,step:t("Test the battery"),s:At.length,set:"<b>1.</b> ESP32 and both drivers <b>out</b>.<br><b>2.</b> Put <b>both batteries in</b>.<br><b>3.</b> Press <b>I</b>. The small battery light turns on.<br><b>4.</b> Dial on <b>20 DCV</b>.",items:[{...Te("OUT+","5V module","OUT-","5V module",Ut("4.80 to 5.20",["Lower, or 0",'The power is <b>not on</b>. Push both batteries in well, + and - the right way. Press <b>I</b>. The battery light must be on.<a class="fx" href="../motors/#check-pstop">Still 0? Find where the power stops</a>'],["A minus number","Your 2 tips are swapped."])),nm:"Is the power on?"},{...Te("L3","metal leg of the 2 resistors, top side","OUT-","5V module, stays there",Ut("0.80 to 1.15",["Above 1.15","Switch off. Do <b>not</b> plug in the ESP32. More than 5: the 33k and the 5k are swapped, or the 5k has no contact at L3 or L2. 1.45 to 2.0: your 5k is really a 10k. That is safe too, tell me. Another number: tell me."],["Lower, or 0",'The power is on, so one solder point is bad. 2 short tests show which one.<button class="fx" data-ck="list" data-v="l3z">Find the bad point</button>']),"Leave the power on. Move only the red tip."),nm:"L3: battery check"}]}),At.push({hide:1,h:"",t:"",...Og()}),e.push({k:"l3z",fix:1,all:1,n:"L3 shows 0",g:"Find the bad point",step:t("Test the battery"),s:At.length,set:"The switch is still <b>on</b>. Dial on <b>20 DCV</b>.",end:'<div class="box no"><b>The bad point is M3</b>'+h+"Melt <b>M3</b> again for 2 seconds, with a little new solder. It must hold <b>both</b> resistor legs and the thin wire."+u+'</div><button class="big" data-ck="list" data-v="v34c">Fixed, test L3 again</button>',items:[{...Te("L4","metal leg of the 33k, top side","OUT-","5V module",Ut("6.4 to 8.4",["Lower, or 0","The bad point is <b>M4</b>. "+h+"Melt <b>M4</b> again for 2 seconds. The solder must hold the 33k leg <b>and</b> the bare wire."+u])),nm:"L4: battery power"},{...Te("L3","leg of the 5k","L2","other leg of the 5k",[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad","Solder joins L3 to GND. "+h+"Look between <b>M3</b> and <b>M2</b>, and at the thin wire. Melt the extra solder and pull it away."+u]],"Press <b>O</b>. Take <b>both batteries out</b>. Wait 5 seconds. Dial on <b>200 Ω</b>."),nm:"Power off: L3 and L2 do not touch"}]});{let f=[[_c("L4",1.4),"L4",ut.om,"OUT-"],[_c("L3",2.4),"L3",_c("L2",1.4),"L2"]],g=gt([[f[0][0],ut.om,"7.60",!0,[],"L4 and OUT-, power on","6.4 to 8.4 V"],[f[1][0],f[1][2],"1",!0,[],"Power off: L3 and L2","only a 1, or above 50",!1,rn]],{to:Pt,cap:[-30,24,-76],before:(M)=>{Ng();let w=M-Zt-ht,v=w>-0.05;fn(!v),Y.tbatG.visible=!v,Y.press.visible=!1,tn(Y.cells,v?46*Me(w,0,0.7):0)}});At.push({hide:1,h:"",t:"",on:Lg,far:1,view:Er,lab:[],...g,zoom:Ug(f,Zt)})}let d=(f,g)=>[[f,"g","ok"],["The same, or lower","r","bad",g]],m=["B+","blue board","B-","blue board"];e.push({k:"chg",fix:1,all:1,n:"Is it charging?",fin:"Yes, it is charging",g:"A quick test, 1 minute",step:t("First charge"),s:At.length,set:"Switch <b>off</b>, both batteries in. Dial on <b>20 DCV</b>. The 2 tips must not touch each other.",end:'<div class="box ok"><b>The number goes up, so it charges</b>Leave the charger in until the full light turns on. Stay in the room and touch the batteries every 10 minutes.</div>',items:[{...Te(...m,Ut("6.4 to 8.4",["Below 6.4","A battery does not touch, or is almost empty. Push both in well and measure again. Still below 6.4? Tell me the number first."]),"Charger <b>out</b>. Write the number down."),nm:"1. Charger out"},{...Te(...m,d("Higher than before","It may not charge. Is a light on the charging board on? No light: use another cable and a 5V 2A charger, best a cable with the big old USB plug on the charger side. Light on, but the number is the same: wait 5 minutes and measure again. Still the same? Tell me both numbers."),"Plug the charger <b>in</b>. Keep the tips there. The number goes up a little, for example from 7.12 to 7.25."),nm:"2. Charger in: goes up"},{...Te(...m,d("Higher again","Pull the charger out and tell me the 3 numbers."),"Leave the charger in for <b>10 minutes</b>. Then measure the same place again."),nm:"3. After 10 minutes: higher again"}]});{let f=je("bms",ze,"bp"),g=je("bms",ze,"bm"),M=gt([[f,g,"7.12",!0,[],"Charger out","write it down"],[f,g,"7.25",!0,[],"Charger in: goes up a little","higher than before"],[f,g,"7.33",!0,[],"After 10 minutes","higher again"]],{plain:1,to:Pt,cap:[-112,24,-76],before:(w)=>{let v=w-Zt-ht,E=Me(v,0,0.7),T=Y.plug.children[0];fn(!1),fs(),T.position.set(-97-26*(1-E),re+3.2+8*(1-E),-56),Y.chled.visible=v>0.8}});At.push({hide:1,h:"",t:"",on:[...st,...Gt,...hn,"cells","plug","chled","dmm"],far:1,view:mo,lab:[],...M,zoom:(w)=>w>Zt+ht&&w<Zt+2*ht?[{p:[-80,re+3,-56],w:56,q:"Charger in, light on"}]:[]})}let _=(f,g)=>`<tr><td>${f}</td><td class="y" style="white-space:nowrap">${g}</td></tr>`,x=(f)=>[[f,"g","ok"]];e.push({k:"spd",fix:1,all:1,n:"How fast does it charge?",fin:"Your charging speed",g:"A quick test, 30 minutes",step:t("First charge"),s:At.length,set:"Switch <b>off</b>, both batteries in. Dial on <b>20 DCV</b>.",end:"<table><tr><th>B+ and B-, charger out</th><th>About</th></tr>"+_("7.0","10%")+_("7.2","20%")+_("7.4","45%")+_("7.6","60%")+_("7.8","70%")+_("8.0","80%")+_("8.2","90%")+_("8.3 to 8.4","100%")+'</table><div class="box ok"><b>Your speed</b>Second % minus first % = what went in during 30 minutes. <b>10%</b> is about 500 mA, <b>20%</b> is about 1000 mA, for 2500 mAh batteries. For your board, 15 to 25% is normal.</div><div class="box no"><b>Careful</b>This is only a rough number. Do <b>not</b> use the 10A hole of the multimeter for this. One slip makes a short circuit.</div>',items:[{...Te(...m,x("I wrote it down")),more:"Charger <b>out</b>. Wait 2 minutes. Write down the number and the time.",nm:"1. Charger out: first number",ask:"Write down what your multimeter shows."},{...Te(...m,x("30 minutes are over")),more:"Charger <b>in</b> for <b>30 minutes</b>. Stay in the room. The number is too high while the charger is in, so do not use this one.",nm:"2. Charge for 30 minutes",ask:"Wait."},{...Te(...m,x("I wrote it down")),more:"Charger <b>out</b>. Wait 2 minutes again. Write down the new number.",nm:"3. Charger out: second number",ask:"Write down what your multimeter shows."}]});{let f=je("bms",ze,"bp"),g=je("bms",ze,"bm"),M=gt([[f,g,"7.12",!0,[],"1. Charger out, wait 2 minutes",""],[f,g,"7.55",!0,[],"2. Charger in for 30 minutes",""],[f,g,"7.40",!0,[],"3. Charger out, wait 2 minutes",""]],{plain:1,to:Pt,cap:[-112,24,-76],before:(w)=>{let v=w-Zt-ht,E=Me(v,0,0.7)*(1-Me(v,ht,ht+0.7)),T=Y.plug.children[0];fn(!1),fs(),T.position.set(-97-26*(1-E),re+3.2+8*(1-E),-56),Y.chled.visible=v>0.8&&v<ht}});At.push({hide:1,h:"",t:"",on:[...st,...Gt,...hn,"cells","plug","chled","dmm"],far:1,view:mo,lab:[],...M,zoom:(w)=>w>Zt+ht?[{p:[-84,re+3,-56],w:64,q:w<Zt+2*ht?"Charger in":"Charger out"}]:[]})}{let M=go[0][1],w=xg(ut.om),v=["OUT-","5V module, stays there"],E=[[xg(ut.op),"OUT+"],[[M-3,zs,41],"resistor"],[[M+3,zs,62],"short leg"],[[M-3,zs,60],"long leg"]];e.push({k:"wdark",fix:1,all:1,n:"White lights stay dark",fin:"White light 1 gets power",g:"Find the bad point",step:t("Test the 4 lights"),s:At.length,set:"Leave everything as in the white test: jumper wire in <b>front</b> hole <b>I</b> and <b>front</b> hole <b>B</b>, batteries in, switch on "+yc+". Dial on <b>20 DCV</b>.",end:'<div class="box no"><b>Still dark?</b>Then white light 1 is broken. Press <b>O</b> and take both batteries out first. Put in a new white light, with the resistor on the <b>long</b> leg.</div><div class="box ok"><b>Only light 2 is dark?</b>Do the same 4 places again on white light 2.</div>',items:[{...Te("OUT+","5V module",...v,Ut("4.80 to 5.20",["Lower, or 0","The power is <b>off</b>. Push both batteries in well and press "+yc+'. The small battery light must be on.<a class="fx" href="../motors/#check-pstop">Still 0? Find where the power stops</a>'])),nm:"1. Is the power on?"},{...Te("Resistor","white light 1, thin leg on the wire side",...v,Ut("4.80 to 5.20",["Lower, or 0","5 volts does not get to the light. Press <b>O</b> and take both batteries out first. Solder the <b>red wire</b> again, at <b>T4</b> on the back of the board and at the resistors. Then test this place again."]),"Leave the power on. Touch bare metal, not the heat shrink."),nm:"2. Do 5 volts get to the light?"},{...Te("Short leg","white light 1, bare metal",...v,Ut("0.00 to 0.30",["Above 0.30","The short leg is not joined to GND. Look at the <b>jumper wire</b> first: front socket, hole <b>I</b> and hole <b>B</b>, pushed in well. In hole J the white lights stay dark. Still above 0.30? Press <b>O</b> and take both batteries out first. Solder the <b>white wire</b> again, at <b>P6</b> on the back of the board and at the short legs. Then test this place again."]),"Move only the red tip."),nm:"3. Is the short leg on GND?"},{...Te("Long leg","white light 1, bare metal",...v,Ut("2.6 to 3.6",["About 5","The light is <b>the wrong way round</b>, or broken. Press <b>O</b> and take both batteries out first. The resistor must be on the <b>long</b> leg. Legs already cut? Look inside the light: the <b>small</b> metal part is the long leg, the <b>big</b> part is the short leg. Turn the light around. Then test this place again."],["About 0","The resistor does not touch the long leg. Press <b>O</b> and take both batteries out first. Solder that joint again. Then test this place again."]),"Move only the red tip."),nm:"4. Is the light the right way round?"}]});let T=gt(E.map(([p],y)=>[p,w,["5.02","5.02","0.02","3.05"][y],!0,[],["OUT+ and OUT-","Resistor, wire side","Short leg","Long leg"][y],["4.80 to 5.20 V","4.80 to 5.20 V","0.00 to 0.30 V","2.6 to 3.6 V"][y]]),{to:Pt,spot:[62,-9,60],scale:0.54,size:0.9,cap:[-4,10,-41],good:[58,7,17],rest:[[36,-6,46],[36,-6,56]],before:(p)=>{jn("jump").forEach((y,C)=>{y.visible=!C,tn(y,0)}),Y.pw8.children[1].visible=!0,Y.pw8.children[1].position.y=0,Fg(!0);for(let y of Si)Y["t"+y+"G"].visible=p>Zt+3*ht+0.85}});At.push({hide:1,h:"",t:"",on:[...st,"jump","pw8","bk8",...Yn("t",Si,"ARBHG"),...Kt(wi.map((p)=>"t"+p)),"dmm"],far:1,view:[226,150,34,-25],...T,lab:[["Power ON",Fs,re+2,po+19,"swn"],["OUT+ and OUT-",Fs,re+2,110]],zoom:(p)=>{let y=Math.max(0,Math.min(3,Math.floor((p-Zt)/ht)));return[{p:E[y][0],w:30,q:"Red tip: "+E[y][1],c:"rd"},{p:w,w:26,q:"Black tip: OUT-"}]}})}e.push({k:"full",n:"Fully charged batteries",g:Li,step:t("First charge"),s:At.length,set:"Do this <b>after charging</b>, when the full light is on. Charger out, switch <b>off</b>. Dial on <b>20 DCV</b>.",items:[Te("B+","blue board","B-","blue board",Ut("8.2 to 8.4",["6.4 to 8.2","The batteries are <b>good</b>, but not full yet. Before charging this is normal. Charge them, stay beside them, and measure again when the full light is on."],["Below 6.4","Almost empty, or a battery does not touch. Push both batteries in well and measure again. Still below 6.4? Tell me the number before you charge."],["Above 8.5","Take both batteries out and do not charge again. Tell me the number."])),Te("BM","blue board","B-","blue board",Ut("4.1 to 4.2",["Lower than 4.1","Not charged yet? Then BM must be <b>half</b> of the B+ number, for example 3.56 when B+ is 7.12. That is good. Charged, and B+ is full but BM is not: the 2 batteries are not equal. Tell me both numbers."],["Above 4.25","Take both batteries out and do not charge again. Tell me the number."]))]}),At.push({hide:1,h:"",t:"",on:[...st,...Gt,...hn,"cells","dmm"],far:1,view:mo,lab:[],...gt([[je("bms",ze,"bp"),je("bms",ze,"bm"),"8.35",!0,[],"B+ and B-","8.2 to 8.4 V"],[je("bms",ze,"mid"),je("bms",ze,"bm"),"4.17",!0,[],"BM and B-","4.1 to 4.2 V"]],{plain:1,to:Pt,cap:[-112,24,-76],before:()=>{fn(!1),fs()}})})}var da=document.body.dataset.part,Ad={2:$n,3:lt,4:At}[da];Y.usb.scale.setScalar(0.95);var Zg=Object.fromEntries(sd.power.map((e)=>[e.old,e.h])),bc=new RegExp("\\b("+Object.keys(Zg).join("|")+")\\b","g"),xd=(e)=>typeof e=="string"?e.replace(bc,(t)=>Zg[t]):e;if(da==2)for(let e of Ad){if(bc.test(e.t))bc.lastIndex=0,e.t=xd(e.t)+'<div class="box no"><b>New black board</b>These hole names are for your <b>new</b> board. The green board in the picture is the old one, so do not count its holes.</div>';if(bc.lastIndex=0,e.lab)e.lab=e.lab.map((t)=>t.map(xd));if(e.say){let t=e.say;e.say=(...n)=>(t(...n)||[]).map((i)=>i.map(xd))}}var ES=Nm({G:qu,P:Y,loose:{},tags:[],STEPS:Ad,area:210,matSize:[460,260],onPlay:(e,t)=>dispatchEvent(new CustomEvent("guide",{detail:[e,t]}))});for(let e of[...$n,...lt,...At])if(e.play&&e.on.includes("switch")){let t=e.play.f,n=e.say,i=null;e.play.f=(s)=>{if(vd=null,Y.esp.position.set(0,0,0),Y.cells.position.y=0,e.on.includes("cells"))fs();if(t(s),i=vd,i==null)Y.switch.children[0].children.find((r)=>r.name=="lit").visible=!1},e.say=(s)=>[...n?.(s)||[],...i==null?[]:[[i?"Switch ON":"Switch OFF",-46,re+2,78,i?"swn":"swf"]]]}window.B1=Object.assign($m(ES),{X:Ad.filter((e)=>!e.hide).map((e)=>[e.h,e.t]),fault:og,LEAD:Zt,DM:ht,SCENE:{cut:da==3?MS:0,dial:Vg[da],fix33:Hg,blight:Xg,sense:Wg,ytest:qg,warm:Yg,both:$g},CHECKS:on[da]});})();
