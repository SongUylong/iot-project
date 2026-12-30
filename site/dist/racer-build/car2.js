(()=>{var zd="188",ls={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gd=0,Dc=1,Vd=2;var vo=1,Ca=2,Ir=3,Dr=0,Dn=1,li=2,zs=0,yo=1,Lc=2,Nc=3,Uc=4,Hd=5;var Lr=100,Wd=101,Xd=102,qd=103,Yd=104,$d=200,Zd=201,Jd=202,Kd=203,jd=204,Qd=205,tf=206,ef=207,nf=208,sf=209,rf=210,of=211,af=212,lf=213,cf=214,hf=0,uf=1,df=2,Oc=3,ff=4,pf=5,mf=6,gf=7,_f=0,bf=1,xf=2,Li=0,Fc=1,Bc=2,kc=3,So=4,zc=5,Gc=6,Vc=7;var Gs=301,hs=302,Mo=303,wo=304,vf=1000,Pa=1001,yf=1002,Qn=1003,Ia=1004;var Hc=1005;var ci=1006,Sf=1007;var Nr=1008;var yi=1009,Mf=1010,wf=1011,To=1012,Wc=1013,us=1014,Ni=1015,Ui=1016,Xc=1017,qc=1018,Vs=1020,Tf=35902,Ef=35899,Af=1021,Rf=1022,ji=1023,Hs=1026,Qi=1027,Cf=1028,Yc=1029,Ws=1030,$c=1031;var Zc=1033,Da=33776,La=33777,Na=33778,Ua=33779,Jc=35840,Kc=35841,jc=35842,Qc=35843,th=36196,eh=37492,nh=37496,ih=37488,sh=37489,Oa=37490,rh=37491,oh=37808,ah=37809,lh=37810,ch=37811,hh=37812,uh=37813,dh=37814,fh=37815,ph=37816,mh=37817,gh=37818,_h=37819,bh=37820,xh=37821,vh=36492,yh=36494,Sh=36495,Mh=36283,wh=36284,Fa=36285,Th=36286;var Eh=0,Pf=1,Xs="",Ba="srgb",Ah="srgb-linear",Rh="linear",qe="srgb";var If=512,Df=513,Lf=514,Ch=515,Nf=516,Uf=517,Ph=518,Ih=519;var Dh="300 es",Lh=2000;function rg(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var og={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")og.Float16Array=Float16Array;function ag(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function mo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Of(){let t=mo("canvas");return t.style.display="block",t}var rd={},Rr=null;function Nh(...t){let e="THREE."+t.shift();if(Rr)Rr("log",e,...t);else console.log(e,...t)}function Ff(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ee(...t){t=Ff(t);let e="THREE."+t.shift();if(Rr)Rr("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function te(...t){t=Ff(t);let e="THREE."+t.shift();if(Rr)Rr("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function Pi(...t){let e=t.join(" ");if(e in rd)return;rd[e]=!0,ee(...t)}function Bf(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var kf={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Oi{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],od=1234567,ho=Math.PI/180,Cr=180/Math.PI;function qs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[t&255]+Cn[t>>8&255]+Cn[t>>16&255]+Cn[t>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[n&63|128]+Cn[n>>8&255]+"-"+Cn[n>>16&255]+Cn[n>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function ue(t,e,n){return Math.max(e,Math.min(n,t))}function Uh(t,e){return(t%e+e)%e}function lg(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function cg(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function uo(t,e,n){return(1-n)*t+n*e}function hg(t,e,n,i){return uo(t,e,1-Math.exp(-n*i))}function ug(t,e=1){return e-Math.abs(Uh(t,e*2)-e)}function dg(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function fg(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function pg(t,e){return t+Math.floor(Math.random()*(e-t+1))}function mg(t,e){return t+Math.random()*(e-t)}function gg(t){return t*(0.5-Math.random())}function _g(t){if(t!==void 0)od=t;let e=od+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bg(t){return t*ho}function xg(t){return t*Cr}function vg(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function yg(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function Eo(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Sg(t,e,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((e+i)/2),d=o((e+i)/2),h=r((e-i)/2),u=o((e-i)/2),m=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":t.set(a*d,l*h,l*u,a*c);break;case"YZY":t.set(l*u,a*d,l*h,a*c);break;case"ZXZ":t.set(l*h,l*u,a*d,a*c);break;case"XZX":t.set(a*d,l*g,l*m,a*c);break;case"YXY":t.set(l*m,a*d,l*g,a*c);break;case"ZYZ":t.set(l*g,l*m,a*d,a*c);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oh(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Oh(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Gf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Oh(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var Fh={DEG2RAD:ho,RAD2DEG:Cr,generateUUID:qs,clamp:ue,euclideanModulo:Uh,mapLinear:lg,inverseLerp:cg,lerp:uo,damp:hg,pingpong:ug,smoothstep:dg,smootherstep:fg,randInt:pg,randFloat:mg,randFloatSpread:gg,seededRandom:_g,degToRad:bg,radToDeg:xg,isPowerOfTwo:vg,ceilPowerOfTwo:yg,floorPowerOfTwo:Eo,setQuaternionFromProperEuler:Sg,normalize:Gf,denormalize:zf};class ht{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],d=n[i+3],h=s[r+0],u=s[r+1],m=s[r+2],g=s[r+3];if(d!==g||a!==h||l!==u||c!==m){let b=a*h+l*u+c*m+d*g;if(b<0)h=-h,u=-u,m=-m,g=-g,b=-b;let p=1-o;if(b<0.9995){let _=Math.acos(b),w=Math.sin(_);p=Math.sin(p*_)/w,o=Math.sin(o*_)/w,a=a*p+h*o,l=l*p+u*o,c=c*p+m*o,d=d*p+g*o}else{a=a*p+h*o,l=l*p+u*o,c=c*p+m*o,d=d*p+g*o;let _=1/Math.sqrt(a*a+l*l+c*c+d*d);a*=_,l*=_,c*=_,d*=_}}t[e]=a,t[e+1]=l,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],d=s[r],h=s[r+1],u=s[r+2],m=s[r+3];return t[e]=o*m+c*d+a*u-l*h,t[e+1]=a*m+c*h+l*d-o*u,t[e+2]=l*m+c*u+o*h-a*d,t[e+3]=c*m-o*d-a*h-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),d=o(s/2),h=a(n/2),u=a(i/2),m=a(s/2);switch(r){case"XYZ":this._x=h*c*d+l*u*m,this._y=l*u*d-h*c*m,this._z=l*c*m+h*u*d,this._w=l*c*d-h*u*m;break;case"YXZ":this._x=h*c*d+l*u*m,this._y=l*u*d-h*c*m,this._z=l*c*m-h*u*d,this._w=l*c*d+h*u*m;break;case"ZXY":this._x=h*c*d-l*u*m,this._y=l*u*d+h*c*m,this._z=l*c*m+h*u*d,this._w=l*c*d-h*u*m;break;case"ZYX":this._x=h*c*d-l*u*m,this._y=l*u*d+h*c*m,this._z=l*c*m-h*u*d,this._w=l*c*d+h*u*m;break;case"YZX":this._x=h*c*d+l*u*m,this._y=l*u*d+h*c*m,this._z=l*c*m-h*u*d,this._w=l*c*d-h*u*m;break;case"XZY":this._x=h*c*d-l*u*m,this._y=l*u*d-h*c*m,this._z=l*c*m+h*u*d,this._w=l*c*d+h*u*m;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],d=e[10],h=n+o+d;if(h>0){let u=0.5/Math.sqrt(h+1);this._w=0.25/u,this._x=(c-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(c-a)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:l,_w:c}=e;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,o=this.dot(t);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-e;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,e=Math.sin(e*l)/c,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,l=2*(r*i-o*n),c=2*(o*e-s*i),d=2*(s*n-r*e);return this.x=e+a*l+r*d-o*c,this.y=n+a*c+o*l-s*d,this.z=i+a*d+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var rc=new C,ad=new Vn;class ae{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l)}set(t,e,n,i,s,r,o,a,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],d=n[7],h=n[2],u=n[5],m=n[8],g=i[0],b=i[3],p=i[6],_=i[1],w=i[4],M=i[7],y=i[2],E=i[5],T=i[8];return s[0]=r*g+o*_+a*y,s[3]=r*b+o*w+a*E,s[6]=r*p+o*M+a*T,s[1]=l*g+c*_+d*y,s[4]=l*b+c*w+d*E,s[7]=l*p+c*M+d*T,s[2]=h*g+u*_+m*y,s[5]=h*b+u*w+m*E,s[8]=h*p+u*M+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],d=c*r-o*l,h=o*a-c*s,u=l*s-r*a,m=e*d+n*h+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=d*g,t[1]=(i*l-c*n)*g,t[2]=(o*n-i*r)*g,t[3]=h*g,t[4]=(c*e-i*a)*g,t[5]=(i*s-o*e)*g,t[6]=u*g,t[7]=(n*a-l*e)*g,t[8]=(r*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+t,-i*l,i*a,-i*(-l*r+a*o)+o+e,0,0,1),this}scale(t,e){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oc.makeScale(t,e)),this}rotate(t){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var oc=new ae,ld=new ae().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),cd=new ae().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Mg(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:ld,fromXYZ:cd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:ld,fromXYZ:cd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var we=Mg();function Ki(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Ar(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var fr;class Bh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(fr===void 0)fr=mo("canvas");fr.width=t.width,fr.height=t.height;let i=fr.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ki(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Ki(e[n]/255)*255);else e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var wg=0;class Ao{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(ac(i[r].image));else s.push(ac(i[r]))}else s=ac(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function ac(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Bh.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return ee("Texture: Unable to serialize Texture."),{}}var Tg=0,lc=new C;class wn extends Oi{constructor(t=wn.DEFAULT_IMAGE,e=wn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=wn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=qs(),this.name="",this.source=new Ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=300;wn.DEFAULT_ANISOTROPY=1;class Ke{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,o=0.1,a=t.elements,l=a[0],c=a[4],d=a[8],h=a[1],u=a[5],m=a[9],g=a[2],b=a[6],p=a[10];if(Math.abs(c-h)<0.01&&Math.abs(d-g)<0.01&&Math.abs(m-b)<0.01){if(Math.abs(c+h)<0.1&&Math.abs(d+g)<0.1&&Math.abs(m+b)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,M=(u+1)/2,y=(p+1)/2,E=(c+h)/4,T=(d+g)/4,f=(m+b)/4;if(w>M&&w>y)if(w<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(w),i=E/n,s=T/n;else if(M>y)if(M<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(M),n=E/i,s=f/i;else if(y<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(y),n=T/s,i=f/s;return this.set(n,i,s,e),this}let _=Math.sqrt((b-m)*(b-m)+(d-g)*(d-g)+(h-c)*(h-c));if(Math.abs(_)<0.001)_=1;return this.x=(b-m)/_,this.y=(d-g)/_,this.z=(h-c)/_,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kh extends Oi{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new wn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=t,a.height=e,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ao(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends kh{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class ka extends wn{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zh extends wn{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Be{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,o,a,l,c,d,h,u,m,g,b){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l,c,d,h,u,m,g,b)}set(t,e,n,i,s,r,o,a,l,c,d,h,u,m,g,b){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=c,p[10]=d,p[14]=h,p[3]=u,p[7]=m,p[11]=g,p[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Be().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/pr.setFromMatrixColumn(t,0).length(),s=1/pr.setFromMatrixColumn(t,1).length(),r=1/pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let h=r*c,u=r*d,m=o*c,g=o*d;e[0]=a*c,e[4]=-a*d,e[8]=l,e[1]=u+m*l,e[5]=h-g*l,e[9]=-o*a,e[2]=g-h*l,e[6]=m+u*l,e[10]=r*a}else if(t.order==="YXZ"){let h=a*c,u=a*d,m=l*c,g=l*d;e[0]=h+g*o,e[4]=m*o-u,e[8]=r*l,e[1]=r*d,e[5]=r*c,e[9]=-o,e[2]=u*o-m,e[6]=g+h*o,e[10]=r*a}else if(t.order==="ZXY"){let h=a*c,u=a*d,m=l*c,g=l*d;e[0]=h-g*o,e[4]=-r*d,e[8]=m+u*o,e[1]=u+m*o,e[5]=r*c,e[9]=g-h*o,e[2]=-r*l,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let h=r*c,u=r*d,m=o*c,g=o*d;e[0]=a*c,e[4]=m*l-u,e[8]=h*l+g,e[1]=a*d,e[5]=g*l+h,e[9]=u*l-m,e[2]=-l,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let h=r*a,u=r*l,m=o*a,g=o*l;e[0]=a*c,e[4]=g-h*d,e[8]=m*d+u,e[1]=d,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=u*d+m,e[10]=h-g*d}else if(t.order==="XZY"){let h=r*a,u=r*l,m=o*a,g=o*l;e[0]=a*c,e[4]=-d,e[8]=l*c,e[1]=h*d+g,e[5]=r*c,e[9]=u*d-m,e[2]=m*d-u,e[6]=o*c,e[10]=g*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Eg,t,Ag)}lookAt(t,e,n){let i=this.elements;if(Kn.subVectors(t,e),Kn.lengthSq()===0)Kn.z=1;if(Kn.normalize(),ss.crossVectors(n,Kn),ss.lengthSq()===0){if(Math.abs(n.z)===1)Kn.x+=0.0001;else Kn.z+=0.0001;Kn.normalize(),ss.crossVectors(n,Kn)}return ss.normalize(),Qo.crossVectors(Kn,ss),i[0]=ss.x,i[4]=Qo.x,i[8]=Kn.x,i[1]=ss.y,i[5]=Qo.y,i[9]=Kn.y,i[2]=ss.z,i[6]=Qo.z,i[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],d=n[5],h=n[9],u=n[13],m=n[2],g=n[6],b=n[10],p=n[14],_=n[3],w=n[7],M=n[11],y=n[15],E=i[0],T=i[4],f=i[8],S=i[12],P=i[1],N=i[5],I=i[9],G=i[13],U=i[2],O=i[6],W=i[10],j=i[14],F=i[3],q=i[7],H=i[11],Z=i[15];return s[0]=r*E+o*P+a*U+l*F,s[4]=r*T+o*N+a*O+l*q,s[8]=r*f+o*I+a*W+l*H,s[12]=r*S+o*G+a*j+l*Z,s[1]=c*E+d*P+h*U+u*F,s[5]=c*T+d*N+h*O+u*q,s[9]=c*f+d*I+h*W+u*H,s[13]=c*S+d*G+h*j+u*Z,s[2]=m*E+g*P+b*U+p*F,s[6]=m*T+g*N+b*O+p*q,s[10]=m*f+g*I+b*W+p*H,s[14]=m*S+g*G+b*j+p*Z,s[3]=_*E+w*P+M*U+y*F,s[7]=_*T+w*N+M*O+y*q,s[11]=_*f+w*I+M*W+y*H,s[15]=_*S+w*G+M*j+y*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],l=t[13],c=t[2],d=t[6],h=t[10],u=t[14],m=t[3],g=t[7],b=t[11],p=t[15],_=a*u-l*h,w=o*u-l*d,M=o*h-a*d,y=r*u-l*c,E=r*h-a*c,T=r*d-o*c;return e*(g*_-b*w+p*M)-n*(m*_-b*y+p*E)+i*(m*w-g*y+p*T)-s*(m*M-g*E+b*T)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],a=t[2],l=t[6],c=t[10];return e*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],d=t[9],h=t[10],u=t[11],m=t[12],g=t[13],b=t[14],p=t[15],_=e*o-n*r,w=e*a-i*r,M=e*l-s*r,y=n*a-i*o,E=n*l-s*o,T=i*l-s*a,f=c*g-d*m,S=c*b-h*m,P=c*p-u*m,N=d*b-h*g,I=d*p-u*g,G=h*p-u*b,U=_*G-w*I+M*N+y*P-E*S+T*f;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return t[0]=(o*G-a*I+l*N)*O,t[1]=(i*I-n*G-s*N)*O,t[2]=(g*T-b*E+p*y)*O,t[3]=(h*E-d*T-u*y)*O,t[4]=(a*P-r*G-l*S)*O,t[5]=(e*G-i*P+s*S)*O,t[6]=(b*M-m*T-p*w)*O,t[7]=(c*T-h*M+u*w)*O,t[8]=(r*I-o*P+l*f)*O,t[9]=(n*P-e*I-s*f)*O,t[10]=(m*E-g*M+p*_)*O,t[11]=(d*M-c*E-u*_)*O,t[12]=(o*S-r*N-a*f)*O,t[13]=(e*N-n*S+i*f)*O,t[14]=(g*w-m*y-b*_)*O,t[15]=(c*y-d*w+h*_)*O,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,l=s+s,c=r+r,d=o+o,h=s*l,u=s*c,m=s*d,g=r*c,b=r*d,p=o*d,_=a*l,w=a*c,M=a*d,{x:y,y:E,z:T}=n;return i[0]=(1-(g+p))*y,i[1]=(u+M)*y,i[2]=(m-w)*y,i[3]=0,i[4]=(u-M)*E,i[5]=(1-(h+p))*E,i[6]=(b+_)*E,i[7]=0,i[8]=(m+w)*T,i[9]=(b-_)*T,i[10]=(1-(h+g))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=pr.set(i[0],i[1],i[2]).length(),o=pr.set(i[4],i[5],i[6]).length(),a=pr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;_i.copy(this);let l=1/r,c=1/o,d=1/a;return _i.elements[0]*=l,_i.elements[1]*=l,_i.elements[2]*=l,_i.elements[4]*=c,_i.elements[5]*=c,_i.elements[6]*=c,_i.elements[8]*=d,_i.elements[9]*=d,_i.elements[10]*=d,e.setFromRotationMatrix(_i),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(e-t),d=2*s/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i),m,g;if(a)m=s/(r-s),g=r*s/(r-s);else if(o===2000)m=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===2001)m=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),u=-(n+i)/(n-i),m,g;if(a)m=1/(r-s),g=r/(r-s);else if(o===2000)m=-2/(r-s),g=-(r+s)/(r-s);else if(o===2001)m=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var pr=new C,_i=new Be,Eg=new C(0,0,0),Ag=new C(1,1,1),ss=new C,Qo=new C,Kn=new C,hd=new Be,ud=new Vn;class Di{constructor(t=0,e=0,n=0,i=Di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],d=i[2],h=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(h,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ue(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,u),this._z=Math.atan2(a,l);else this._y=Math.atan2(-d,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ue(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(h,u),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ue(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,s);else this._x=0,this._y=Math.atan2(o,u);break;case"XZY":if(this._z=Math.asin(-ue(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(h,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ud.setFromEuler(this),this.setFromQuaternion(ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Di.DEFAULT_ORDER="XYZ";class za{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Rg=0,dd=new C,mr=new Vn,Xi=new Be,ta=new C,io=new C,Cg=new C,Pg=new Vn,fd=new C(1,0,0),pd=new C(0,1,0),md=new C(0,0,1),gd={type:"added"},Ig={type:"removed"},gr={type:"childadded",child:null},cc={type:"childremoved",child:null},hc=!0,uc=!0;class Gn extends Oi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gn.DEFAULT_UP.clone();let t=new C,e=new Di,n=new Vn,i=new C(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Be},normalMatrix:{value:new ae}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=hc,this.matrixWorldAutoUpdate=uc,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(fd,t)}rotateY(t){return this.rotateOnAxis(pd,t)}rotateZ(t){return this.rotateOnAxis(md,t)}translateOnAxis(t,e){return dd.copy(t).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fd,t)}translateY(t){return this.translateOnAxis(pd,t)}translateZ(t){return this.translateOnAxis(md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)ta.copy(t);else ta.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Xi.lookAt(io,ta,this.up);else Xi.lookAt(ta,io,this.up);if(this.quaternion.setFromRotationMatrix(Xi),i)Xi.extractRotation(i.matrixWorld),mr.setFromRotationMatrix(Xi),this.quaternion.premultiply(mr.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return te("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gd),gr.child=t,this.dispatchEvent(gr),gr.child=null;else te("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ig),cc.child=t,this.dispatchEvent(cc),cc.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld);return t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gd),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,Cg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,Pg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let d=a[l];s(t.shapes,d)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),l=r(t.textures),c=r(t.images),d=r(t.shapes),h=r(t.skeletons),u=r(t.animations),m=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(d.length>0)n.shapes=d;if(h.length>0)n.skeletons=h;if(u.length>0)n.animations=u;if(m.length>0)n.nodes=m}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc=t}}Gn.DEFAULT_UP=new C(0,1,0);class pe extends Gn{constructor(){super();this.isGroup=!0,this.type="Group"}}var Dg={type:"move"};class Ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let g of t.hand.values()){let b=e.getJointPose(g,n),p=this._getHandJoint(l,g);if(b!==null)p.matrix.fromArray(b.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=b.radius;p.visible=b!==null}let c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=c.position.distanceTo(d.position),u=0.02,m=0.005;if(l.inputState.pinching&&h>u+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&h<=u-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Dg)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function dc(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class me{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=we.workingColorSpace){if(t=Uh(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=dc(r,s,t+0.3333333333333333),this.g=dc(r,s,t),this.b=dc(r,s,t-0.3333333333333333)}return we.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)ee("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=Vf[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else ee("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return we.workingToColorSpace(Pn.copy(this),t),Math.round(ue(Pn.r*255,0,255))*65536+Math.round(ue(Pn.g*255,0,255))*256+Math.round(ue(Pn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Pn.copy(this),e);let{r:n,g:i,b:s}=Pn,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let d=r-o;switch(l=c<=0.5?d/(r+o):d/(2-r-o),r){case n:a=(i-s)/d+(i<s?6:0);break;case i:a=(s-n)/d+2;break;case s:a=(n-i)/d+4;break}a/=6}return t.h=a,t.s=l,t.l=c,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t="srgb"){we.workingToColorSpace(Pn.copy(this),t);let{r:e,g:n,b:i}=Pn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(bi),t.getHSL(Ds),bi.s===0)bi.h=Ds.h;if(Ds.s===0)Ds.h=bi.h;let n=uo(bi.h,Ds.h,e),i=uo(bi.s,Ds.s,e),s=uo(bi.l,Ds.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Pn=new me;me.NAMES=Vf;class Ur extends Gn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var xi=new C,qi=new C,fc=new C,Yi=new C,_r=new C,br=new C,_d=new C,pc=new C,mc=new C,gc=new C,_c=new Ke,bc=new Ke,xc=new Ke;class Ji{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),xi.subVectors(t,e),i.cross(xi);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){xi.subVectors(i,e),qi.subVectors(n,e),fc.subVectors(t,e);let r=xi.dot(xi),o=xi.dot(qi),a=xi.dot(fc),l=qi.dot(qi),c=qi.dot(fc),d=r*l-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,u=(l*a-o*c)*h,m=(r*c-o*a)*h;return s.set(1-u-m,m,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Yi)===null)return!1;return Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,Yi)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Yi.x),a.addScaledVector(r,Yi.y),a.addScaledVector(o,Yi.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return _c.setScalar(0),bc.setScalar(0),xc.setScalar(0),_c.fromBufferAttribute(t,e),bc.fromBufferAttribute(t,n),xc.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(_c,s.x),r.addScaledVector(bc,s.y),r.addScaledVector(xc,s.z),r}static isFrontFacing(t,e,n,i){return xi.subVectors(n,e),qi.subVectors(t,e),xi.cross(qi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),xi.cross(qi).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Ji.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ji.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Ji.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Ji.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ji.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;_r.subVectors(i,n),br.subVectors(s,n),pc.subVectors(t,n);let a=_r.dot(pc),l=br.dot(pc);if(a<=0&&l<=0)return e.copy(n);mc.subVectors(t,i);let c=_r.dot(mc),d=br.dot(mc);if(c>=0&&d<=c)return e.copy(i);let h=a*d-c*l;if(h<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),e.copy(n).addScaledVector(_r,r);gc.subVectors(t,s);let u=_r.dot(gc),m=br.dot(gc);if(m>=0&&u<=m)return e.copy(s);let g=u*l-a*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(br,o);let b=c*m-u*d;if(b<=0&&d-c>=0&&u-m>=0)return _d.subVectors(s,i),o=(d-c)/(d-c+(u-m)),e.copy(i).addScaledVector(_d,o);let p=1/(b+g+h);return r=g*p,o=h*p,e.copy(n).addScaledVector(_r,r).addScaledVector(br,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ts{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vi.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,vi);else vi.fromBufferAttribute(s,r);vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();ea.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();ea.copy(n.boundingBox)}ea.applyMatrix4(t.matrixWorld),this.union(ea)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(so),na.subVectors(this.max,so),xr.subVectors(t.a,so),vr.subVectors(t.b,so),yr.subVectors(t.c,so),!vc(Lg,xr,vr,yr,na))return!1;rs.subVectors(vr,xr),os.subVectors(yr,vr),Ls.subVectors(xr,yr);let e=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Ls.z,Ls.y,rs.z,0,-rs.x,os.z,0,-os.x,Ls.z,0,-Ls.x,-rs.y,rs.x,0,-os.y,os.x,0,-Ls.y,Ls.x,0];if(!vc(e,xr,vr,yr,na))return!1;return ia.crossVectors(rs,os),e=[ia.x,ia.y,ia.z],vc(e,xr,vr,yr,na)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(vi).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return $i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var $i=[new C,new C,new C,new C,new C,new C,new C,new C],vi=new C,ea=new ts,xr=new C,vr=new C,yr=new C,rs=new C,os=new C,Ls=new C,so=new C,na=new C,ia=new C,Ns=new C,Lg=[1,0,0,0,1,0,0,0,1];function vc(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Ns.fromArray(t,r);let a=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=e.dot(Ns),c=n.dot(Ns),d=i.dot(Ns);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var dn=new C,sa=new ht,Ng=0;class Ii extends Oi{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ng++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Oh(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gf(t,this.array)}}class Ga extends Ii{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Va extends Ii{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Je extends Ii{constructor(t,e,n){super(new Float32Array(t),e,n)}}var Ug=new ts,ro=new C,yc=new C;class Ys{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else Ug.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let e=ro.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(ro,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(yc)),this.expandByPoint(ro.copy(t.center).sub(yc));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var Og=0,oi=new Be,Sc=new Gn,Sr=new C,jn=new ts,oo=new ts,Ri=new C,ra=new C,oa=new C;class Xn extends Oi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((rg(t))?Va:Ga)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ae().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new ts;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(jn.setFromBufferAttribute(s),this.morphTargetsRelative)ra.addVectors(this.boundingBox.min,jn.min),oa.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(ra),this.boundingBox.expandByPoint(oa);else this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ys;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(oo.setFromBufferAttribute(o),this.morphTargetsRelative)ra.addVectors(jn.min,oo.min),oa.addVectors(jn.max,oo.max),jn.expandByPoint(ra),jn.expandByPoint(oa);else jn.expandByPoint(oo.min),jn.expandByPoint(oo.max)}jn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Ri.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ri));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(Ri.fromBufferAttribute(o,l),a)Sr.fromBufferAttribute(t,l),Ri.add(Sr);i=Math.max(i,n.distanceToSquared(Ri))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Ii(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let S=0;S<n.count;S++)o[S]=new C,a[S]=new C;let c=new C,d=new C,h=new C,u=new ht,m=new ht,g=new ht,b=new C,p=new C;function _(S,P,N){l[S]=l[P]=l[N]=1,c.fromBufferAttribute(n,S),d.fromBufferAttribute(n,P),h.fromBufferAttribute(n,N),u.fromBufferAttribute(s,S),m.fromBufferAttribute(s,P),g.fromBufferAttribute(s,N),d.sub(c),h.sub(c),m.sub(u),g.sub(u);let I=1/(m.x*g.y-g.x*m.y);if(!isFinite(I))return;b.copy(d).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(I),p.copy(h).multiplyScalar(m.x).addScaledVector(d,-g.x).multiplyScalar(I),o[S].add(b),o[P].add(b),o[N].add(b),a[S].add(p),a[P].add(p),a[N].add(p)}let w=this.groups;if(w.length===0)w=[{start:0,count:t.count}];for(let S=0,P=w.length;S<P;++S){let N=w[S],{start:I,count:G}=N;for(let U=I,O=Math.min(t.count,I+G);U<O;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new C,y=new C,E=new C,T=new C;function f(S){E.fromBufferAttribute(i,S),T.copy(E);let P=o[S];if(M.copy(P),M.sub(E.multiplyScalar(E.dot(P))).normalize(),M.lengthSq()===0){if(Math.abs(T.x)<0.9)M.set(1,0,0);else M.set(0,1,0);M.crossVectors(T,M).normalize()}y.crossVectors(T,P);let I=y.dot(a[S])<0?-1:1;r.setXYZW(S,M.x,M.y,M.z,I)}for(let S=0,P=n.count;S<P;++S)if(l[S])f(S);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ii(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let i=new C,s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,d=new C;if(t)for(let h=0,u=t.count;h<u;h+=3){let m=t.getX(h+0),g=t.getX(h+1),b=t.getX(h+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,b),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),o.fromBufferAttribute(n,m),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),o.add(c),a.add(c),l.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z)}else for(let h=0,u=e.count;h<u;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ri.fromBufferAttribute(t,e),Ri.normalize(),t.setXYZ(e,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function t(o,a){let{array:l,itemSize:c,normalized:d}=o,h=new l.constructor(a.length*c),u=0,m=0;for(let g=0,b=a.length;g<b;g++){if(o.isInterleavedBufferAttribute)u=a[g]*o.data.stride+o.offset;else u=a[g]*c;for(let p=0;p<c;p++)h[m++]=l[u++]}return new Ii(h,c,d)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Xn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=t(a,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,d=l.length;c<d;c++){let h=l[c],u=t(h,n);a.push(u)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)t[l]=a[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let d=0,h=l.length;d<h;d++){let u=l[d];c.push(u.toJSON(t.data))}if(c.length>0)i[a]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere=o.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],d=s[l];for(let h=0,u=d.length;h<u;h++)c.push(d[h].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Mc=new C,Fg=new C,Bg=new ae;class ai{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Mc.subVectors(n,e).cross(Fg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Mc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bg.getNormalMatrix(t),i=this.coplanarPoint(Mc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var kg=0;class ds extends Oi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new me().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new ai().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ht().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Zi=new C,wc=new C,aa=new C,la=new C;class Co{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){wc.copy(t).add(e).multiplyScalar(0.5),aa.copy(e).sub(t).normalize(),la.copy(this.origin).sub(wc);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(aa),o=la.dot(this.direction),a=-la.dot(aa),l=la.lengthSq(),c=Math.abs(1-r*r),d,h,u,m;if(c>0)if(d=r*a-o,h=r*o-a,m=s*c,d>=0)if(h>=-m)if(h<=m){let g=1/c;d*=g,h*=g,u=d*(d+r*h+2*o)+h*(r*d+h+2*a)+l}else h=s,d=Math.max(0,-(r*h+o)),u=-d*d+h*(h+2*a)+l;else h=-s,d=Math.max(0,-(r*h+o)),u=-d*d+h*(h+2*a)+l;else if(h<=-m)d=Math.max(0,-(-r*s+o)),h=d>0?-s:Math.min(Math.max(-s,-a),s),u=-d*d+h*(h+2*a)+l;else if(h<=m)d=0,h=Math.min(Math.max(-s,-a),s),u=h*(h+2*a)+l;else d=Math.max(0,-(r*s+o)),h=d>0?s:Math.min(Math.max(-s,-a),s),u=-d*d+h*(h+2*a)+l;else h=r>0?-s:s,d=Math.max(0,-(r*h+o)),u=-d*d+h*(h+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,d);if(i)i.copy(wc).addScaledVector(aa,h);return u}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);let n=Zi.dot(this.direction),i=Zi.dot(Zi)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;if(l>=0)n=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l;else n=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l;if(c>=0)s=(t.min.y-h.y)*c,r=(t.max.y-h.y)*c;else s=(t.max.y-h.y)*c,r=(t.min.y-h.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(d>=0)o=(t.min.z-h.z)*d,a=(t.max.z-h.z)*d;else o=(t.max.z-h.z)*d,a=(t.min.z-h.z)*d;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,d=t.x-r.x,h=t.y-r.y,u=t.z-r.z,m=e.x-r.x,g=e.y-r.y,b=e.z-r.z,p=n.x-r.x,_=n.y-r.y,w=n.z-r.z,M=Math.abs(a),y=Math.abs(l),E=Math.abs(c),T,f,S,P,N,I,G,U,O,W,j,F;if(M>=y&&M>=E)if(S=a,I=d,O=m,F=p,a>=0)T=l,f=c,P=h,N=u,G=g,U=b,W=_,j=w;else T=c,f=l,P=u,N=h,G=b,U=g,W=w,j=_;else if(y>=E)if(S=l,I=h,O=g,F=_,l>=0)T=c,f=a,P=u,N=d,G=b,U=m,W=w,j=p;else T=a,f=c,P=d,N=u,G=m,U=b,W=p,j=w;else if(S=c,I=u,O=b,F=w,c>=0)T=a,f=l,P=d,N=h,G=m,U=g,W=p,j=_;else T=l,f=a,P=h,N=d,G=g,U=m,W=_,j=p;if(S===0)return null;let q=T/S,H=f/S,Z=1/S,Pt=P-q*I,bt=N-H*I,Q=G-q*O,at=U-H*O,Nt=W-q*F,lt=j-H*F,ft=Nt*at-lt*Q,ut=Pt*lt-bt*Nt,jt=Q*bt-at*Pt;if(i){if(ft<0||ut<0||jt<0)return null}else if((ft<0||ut<0||jt<0)&&(ft>0||ut>0||jt>0))return null;let zt=ft+ut+jt;if(zt===0)return null;let Ot=Z*(ft*I+ut*O+jt*F);if(zt>0?Ot<0:Ot>0)return null;return this.at(Ot/zt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Po extends ds{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var bd=new Be,Us=new Co,ca=new Ys,xd=new C,ha=new C,ua=new C,da=new C,vd=new C,yd=new C,Sd=new C,fa=new ht,pa=new ht,ma=new ht,Tc=new Ke,ga=new Ke,Md=new C,_a=new C;class rn extends Gn{constructor(t=new Xn,e=new Po){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ga.setScalar(0);for(let l=0,c=r.length;l<c;l++){let d=a[l];if(d===0)continue;if(Tc.fromBufferAttribute(r[l],e),o)ga.addScaledVector(Tc,d);else ga.addScaledVector(Tc.sub(n),d)}n.add(ga)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(ca.copy(n.boundingSphere),ca.applyMatrix4(s),Us.copy(t.ray).recast(t.near),ca.containsPoint(Us.origin)===!1){if(Us.intersectSphere(ca,xd)===null)return;if(Us.origin.distanceToSquared(xd)>(t.far-t.near)**2)return}if(bd.copy(s).invert(),Us.copy(t.ray).applyMatrix4(bd),n.boundingBox!==null){if(Us.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Us)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,{groups:h,drawRange:u}=s;if(o!==null)if(Array.isArray(r))for(let m=0,g=h.length;m<g;m++){let b=h[m],p=r[b.materialIndex],_=Math.max(b.start,u.start),w=Math.min(o.count,Math.min(b.start+b.count,u.start+u.count));for(let M=_,y=w;M<y;M+=3){let E=o.getX(M),T=o.getX(M+1),f=o.getX(M+2);if(i=ba(this,p,t,n,l,c,d,E,T,f),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let m=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let b=m,p=g;b<p;b+=3){let _=o.getX(b),w=o.getX(b+1),M=o.getX(b+2);if(i=ba(this,r,t,n,l,c,d,_,w,M),i)i.faceIndex=Math.floor(b/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,g=h.length;m<g;m++){let b=h[m],p=r[b.materialIndex],_=Math.max(b.start,u.start),w=Math.min(a.count,Math.min(b.start+b.count,u.start+u.count));for(let M=_,y=w;M<y;M+=3){let E=M,T=M+1,f=M+2;if(i=ba(this,p,t,n,l,c,d,E,T,f),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let m=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let b=m,p=g;b<p;b+=3){let _=b,w=b+1,M=b+2;if(i=ba(this,r,t,n,l,c,d,_,w,M),i)i.faceIndex=Math.floor(b/3),e.push(i)}}}}function zg(t,e,n,i,s,r,o,a){let l;if(e.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,e.side===0,a);if(l===null)return null;_a.copy(a),_a.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(_a);if(c<n.near||c>n.far)return null;return{distance:c,point:_a.clone(),object:t}}function ba(t,e,n,i,s,r,o,a,l,c){t.getVertexAttribute("position",a,ha),t.getVertexAttribute("position",l,ua),t.getVertexAttribute("position",c,da);let d=zg(t,e,n,i,ha,ua,da,Md);if(d){let h=new C;if(Ji.getBarycoord(Md,ha,ua,da,h),s)t.getVertexAttribute("uv",a,fa),t.getVertexAttribute("uv",l,pa),t.getVertexAttribute("uv",c,ma),d.uv=new ht().addScaledVector(fa,h.x).addScaledVector(pa,h.y).addScaledVector(ma,h.z);if(r)t.getVertexAttribute("uv1",a,fa),t.getVertexAttribute("uv1",l,pa),t.getVertexAttribute("uv1",c,ma),d.uv1=new ht().addScaledVector(fa,h.x).addScaledVector(pa,h.y).addScaledVector(ma,h.z);if(o){if(t.getVertexAttribute("normal",a,vd),t.getVertexAttribute("normal",l,yd),t.getVertexAttribute("normal",c,Sd),d.normal=new C().addScaledVector(vd,h.x).addScaledVector(yd,h.y).addScaledVector(Sd,h.z),d.normal.dot(i.direction)>0)d.normal.multiplyScalar(-1)}let u={a,b:l,c,normal:new C,materialIndex:0};Ji.getNormal(ha,ua,da,u.normal),d.face=u,d.barycoord=h}return d}class Ha extends wn{constructor(t=null,e=1,n=1,i,s,r,o,a,l=1003,c=1003,d,h){super(null,r,o,a,l,c,i,s,d,h);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Aa extends Ii{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Mr=new Be,wd=new Be,xa=[],Td=new ts,Gg=new Be,ao=new rn,lo=new Ys;class Wa extends rn{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new Aa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Gg)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new ts;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),Td.copy(t.boundingBox).applyMatrix4(Mr),this.boundingBox.union(Td)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ys;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),lo.copy(t.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(lo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(lo.copy(this.boundingSphere),lo.applyMatrix4(n),t.ray.intersectsSphere(lo)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Mr),wd.multiplyMatrices(n,Mr),ao.matrixWorld=wd,ao.raycast(t,xa);for(let r=0,o=xa.length;r<o;r++){let a=xa[r];a.instanceId=s,a.object=this,e.push(a)}xa.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new Aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Ha(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*t;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Os=new Ys,Vg=new ht(0.5,0.5),va=new C;class Bs{constructor(t=new ai,e=new ai,n=new ai,i=new ai,s=new ai,r=new ai){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],d=s[5],h=s[6],u=s[7],m=s[8],g=s[9],b=s[10],p=s[11],_=s[12],w=s[13],M=s[14],y=s[15];if(i[0].setComponents(l-r,u-c,p-m,y-_).normalize(),i[1].setComponents(l+r,u+c,p+m,y+_).normalize(),i[2].setComponents(l+o,u+d,p+g,y+w).normalize(),i[3].setComponents(l-o,u-d,p-g,y-w).normalize(),n)i[4].setComponents(a,h,b,M).normalize(),i[5].setComponents(l-a,u-h,p-b,y-M).normalize();else if(i[4].setComponents(l-a,u-h,p-b,y-M).normalize(),e===2000)i[5].setComponents(l+a,u+h,p+b,y+M).normalize();else if(e===2001)i[5].setComponents(a,h,b,M).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=Vg.distanceTo(t.center);return Os.radius=0.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(va.x=i.normal.x>0?t.max.x:t.min.x,va.y=i.normal.y>0?t.max.y:t.min.y,va.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Ed=new Be;class Xa{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Ed.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Bs;n[i].setFromProjectionMatrix(Ed,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Bs;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new Xa().copy(this)}}class qa extends wn{constructor(t=[],e=301,n,i,s,r,o,a,l,c){super(t,e,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ya extends wn{constructor(t,e,n,i,s,r,o,a,l){super(t,e,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class fs extends wn{constructor(t,e,n=1014,i,s,r,o=1003,a=1003,l,c=1026,d=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ao(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class $a extends fs{constructor(t,e=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:t,height:t,depth:1},d=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,o,a,l);this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Za extends wn{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ui extends Xn{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],d=[],h=0,u=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(d,2));function m(g,b,p,_,w,M,y,E,T,f,S){let P=M/T,N=y/f,I=M/2,G=y/2,U=E/2,O=T+1,W=f+1,j=0,F=0,q=new C;for(let H=0;H<W;H++){let Z=H*N-G;for(let Pt=0;Pt<O;Pt++){let bt=Pt*P-I;q[g]=bt*_,q[b]=Z*w,q[p]=U,l.push(q.x,q.y,q.z),q[g]=0,q[b]=0,q[p]=E>0?1:-1,c.push(q.x,q.y,q.z),d.push(Pt/T),d.push(1-H/f),j+=1}}for(let H=0;H<f;H++)for(let Z=0;Z<T;Z++){let Pt=h+Z+O*H,bt=h+Z+O*(H+1),Q=h+(Z+1)+O*(H+1),at=h+(Z+1)+O*H;a.push(Pt,bt,at),a.push(bt,Q,at),F+=6}o.addGroup(u,F,S),u+=F,h+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Or extends Xn{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],d=[],h=[],u=[],m=0,g=[],b=n/2,p=0;if(_(),r===!1){if(t>0)w(!0);if(e>0)w(!1)}this.setIndex(c),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function _(){let M=new C,y=new C,E=0,T=(e-t)/n;for(let f=0;f<=s;f++){let S=[],P=f/s,N=P*(e-t)+t;for(let I=0;I<=i;I++){let G=I/i,U=G*a+o,O=Math.sin(U),W=Math.cos(U);y.x=N*O,y.y=-P*n+b,y.z=N*W,d.push(y.x,y.y,y.z),M.set(O,T,W).normalize(),h.push(M.x,M.y,M.z),u.push(G,1-P),S.push(m++)}g.push(S)}for(let f=0;f<i;f++)for(let S=0;S<s;S++){let P=g[S][f],N=g[S+1][f],I=g[S+1][f+1],G=g[S][f+1];if(t>0||S!==0)c.push(P,N,G),E+=3;if(e>0||S!==s-1)c.push(N,I,G),E+=3}l.addGroup(p,E,0),p+=E}function w(M){let y=m,E=new ht,T=new C,f=0,S=M===!0?t:e,P=M===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,b*P,0),h.push(0,P,0),u.push(0.5,0.5),m++;let N=m;for(let I=0;I<=i;I++){let U=I/i*a+o,O=Math.cos(U),W=Math.sin(U);T.x=S*W,T.y=b*P,T.z=S*O,d.push(T.x,T.y,T.z),h.push(0,P,0),E.x=O*0.5+0.5,E.y=W*0.5*P+0.5,u.push(E.x,E.y),m++}for(let I=0;I<i;I++){let G=y+I,U=N+I;if(M===!0)c.push(U,U+1,G);else c.push(U+1,U,G);f+=3}l.addGroup(p,f,M===!0?1:2),p+=f}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Or(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class di{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],h=n[i+1]-c,u=(r-c)/h;return(i+u)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new ht:new C);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,i=[],s=[],r=[],o=new C,a=new Be;for(let u=0;u<=t;u++){let m=u/t;i[u]=this.getTangentAt(m,new C)}s[0]=new C,r[0]=new C;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(d<=l)l=d,n.set(0,1,0);if(h<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ue(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,m))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(ue(s[0].dot(s[t]),-1,1));if(u/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0)u=-u;for(let m=1;m<=t;m++)s[m].applyMatrix4(a.makeRotationAxis(i[m],u*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Io extends di{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new ht){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=a-this.aX,u=l-this.aY;a=h*c-u*d+this.aX,l=h*d+u*c+this.aY}return n.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Gh extends Io{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Vh(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,h){let u=(o-r)/c-(a-r)/(c+d)+(a-o)/d,m=(a-o)/d-(l-o)/(d+h)+(l-a)/h;u*=d,m*=d,s(o,a,u,m)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var Ad=new C,Rd=new C,Ec=new Vh,Ac=new Vh,Rc=new Vh;class Ln extends di{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else Rd.subVectors(i[0],i[1]).add(i[0]),l=Rd;let d=i[o%s],h=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else Ad.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Ad;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,m=Math.pow(l.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u),b=Math.pow(h.distanceToSquared(c),u);if(g<0.0001)g=1;if(m<0.0001)m=g;if(b<0.0001)b=g;Ec.initNonuniformCatmullRom(l.x,d.x,h.x,c.x,m,g,b),Ac.initNonuniformCatmullRom(l.y,d.y,h.y,c.y,m,g,b),Rc.initNonuniformCatmullRom(l.z,d.z,h.z,c.z,m,g,b)}else if(this.curveType==="catmullrom")Ec.initCatmullRom(l.x,d.x,h.x,c.x,this.tension),Ac.initCatmullRom(l.y,d.y,h.y,c.y,this.tension),Rc.initCatmullRom(l.z,d.z,h.z,c.z,this.tension);return n.set(Ec.calc(a),Ac.calc(a),Rc.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Cd(t,e,n,i,s){let r=(i-e)*0.5,o=(s-n)*0.5,a=t*t,l=t*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*t+n}function Hg(t,e){let n=1-t;return n*n*e}function Wg(t,e){return 2*(1-t)*t*e}function Xg(t,e){return t*t*e}function fo(t,e,n,i){return Hg(t,e)+Wg(t,n)+Xg(t,i)}function qg(t,e){let n=1-t;return n*n*n*e}function Yg(t,e){let n=1-t;return 3*n*n*t*e}function $g(t,e){return 3*(1-t)*t*t*e}function Zg(t,e){return t*t*t*e}function po(t,e,n,i,s){return qg(t,e)+Yg(t,n)+$g(t,i)+Zg(t,s)}class Ja extends di{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(po(t,i.x,s.x,r.x,o.x),po(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hh extends di{constructor(t=new C,e=new C,n=new C,i=new C){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(po(t,i.x,s.x,r.x,o.x),po(t,i.y,s.y,r.y,o.y),po(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ka extends di{constructor(t=new ht,e=new ht){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wh extends di{constructor(t=new C,e=new C){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ja extends di{constructor(t=new ht,e=new ht,n=new ht){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(fo(t,i.x,s.x,r.x),fo(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qa extends di{constructor(t=new C,e=new C,n=new C){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(fo(t,i.x,s.x,r.x),fo(t,i.y,s.y,r.y),fo(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tl extends di{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(Cd(o,a.x,l.x,c.x,d.x),Cd(o,a.y,l.y,c.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var Ra=Object.freeze({__proto__:null,ArcCurve:Gh,CatmullRomCurve3:Ln,CubicBezierCurve:Ja,CubicBezierCurve3:Hh,EllipseCurve:Io,LineCurve:Ka,LineCurve3:Wh,QuadraticBezierCurve:ja,QuadraticBezierCurve3:Qa,SplineCurve:tl});class Xh extends di{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ra[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ra[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class go extends Xh{constructor(t){super();if(this.type="Path",this.currentPoint=new ht,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ka(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new ja(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let o=new Ja(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new tl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+o,e+a,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,o,a),this}absellipse(t,e,n,i,s,r,o,a){let l=new Io(t,e,n,i,s,r,o,a);if(this.curves.length>0){let d=l.getPoint(0);if(!d.equals(this.currentPoint))this.lineTo(d.x,d.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ps extends go{constructor(t){super(t);this.uuid=qs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new go().fromJSON(i))}return this}}function Jg(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=Hf(t,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i)r=e0(t,e,r,n);if(t.length>80*n){a=t[0],l=t[1];let d=a,h=l;for(let u=n;u<s;u+=n){let m=t[u],g=t[u+1];if(m<a)a=m;if(g<l)l=g;if(m>d)d=m;if(g>h)h=g}c=Math.max(d-a,h-l),c=c!==0?32767/c:0}return _o(r,o,n,a,l,c,0),o}function Hf(t,e,n,i,s){let r;if(s===d0(t,e,n,i)>0)for(let o=e;o<n;o+=i)r=Pd(o/i|0,t[o],t[o+1],r);else for(let o=n-i;o>=e;o-=i)r=Pd(o/i|0,t[o],t[o+1],r);if(r&&Pr(r,r.next))xo(r),r=r.next;return r}function ks(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(Pr(n,n.next)||en(n.prev,n,n.next)===0)){if(xo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function _o(t,e,n,i,s,r,o){if(!t)return;if(!o&&r)o0(t,i,s,r);let a=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?jg(t,i,s,r):Kg(t)){e.push(l.i,t.i,c.i),xo(t),t=c.next,a=c.next;continue}if(t=c,t===a){if(!o)_o(ks(t),e,n,i,s,r,1);else if(o===1)t=Qg(ks(t),e),_o(t,e,n,i,s,r,2);else if(o===2)t0(t,e,n,i,s,r);break}}}function Kg(t){let e=t.prev,n=t,i=t.next;if(en(e,n,i)>=0)return!1;let s=e.x,r=n.x,o=i.x,a=e.y,l=n.y,c=i.y,d=Math.min(s,r,o),h=Math.min(a,l,c),u=Math.max(s,r,o),m=Math.max(a,l,c),g=i.next;while(g!==e){if(g.x>=d&&g.x<=u&&g.y>=h&&g.y<=m&&co(s,a,r,l,o,c,g.x,g.y)&&en(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jg(t,e,n,i){let s=t.prev,r=t,o=t.next;if(en(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,d=s.y,h=r.y,u=o.y,m=Math.min(a,l,c),g=Math.min(d,h,u),b=Math.max(a,l,c),p=Math.max(d,h,u),_=Pc(m,g,e,n,i),w=Pc(b,p,e,n,i),{prevZ:M,nextZ:y}=t;while(M&&M.z>=_&&y&&y.z<=w){if(M.x>=m&&M.x<=b&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&co(a,d,l,h,c,u,M.x,M.y)&&en(M.prev,M,M.next)>=0)return!1;if(M=M.prevZ,y.x>=m&&y.x<=b&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&co(a,d,l,h,c,u,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}while(M&&M.z>=_){if(M.x>=m&&M.x<=b&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&co(a,d,l,h,c,u,M.x,M.y)&&en(M.prev,M,M.next)>=0)return!1;M=M.prevZ}while(y&&y.z<=w){if(y.x>=m&&y.x<=b&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&co(a,d,l,h,c,u,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Qg(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!Pr(i,s)&&Xf(i,n,n.next,s)&&bo(i,s)&&bo(s,i))e.push(i.i,n.i,s.i),xo(n),xo(n.next),n=t=s;n=n.next}while(n!==t);return ks(n)}function t0(t,e,n,i,s,r){let o=t;do{let a=o.next.next;while(a!==o.prev){if(o.i!==a.i&&c0(o,a)){let l=qf(o,a);o=ks(o,o.next),l=ks(l,l.next),_o(o,e,n,i,s,r,0),_o(l,e,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==t)}function e0(t,e,n,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:t.length,c=Hf(t,a,l,i,!1);if(c===c.next)c.steiner=!0;s.push(l0(c))}s.sort(n0);for(let r=0;r<s.length;r++)n=i0(s[r],n);return n}function n0(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function i0(t,e){let n=s0(t,e);if(!n)return e;let i=qf(n,t);return ks(i,i.next),ks(n,n.next)}function s0(t,e){let n=e,{x:i,y:s}=t,r=-1/0,o;if(Pr(t,n))return n;do{if(Pr(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let h=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>r){if(r=h,o=n.x<n.next.x?n:n.next,h===i)return o}}n=n.next}while(n!==e);if(!o)return null;let a=o,l=o.x,c=o.y,d=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Wf(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let h=Math.abs(s-n.y)/(i-n.x);if(bo(n,t)&&(h<d||h===d&&(n.x>o.x||n.x===o.x&&r0(o,n))))o=n,d=h}n=n.next}while(n!==a);return o}function r0(t,e){return en(t.prev,t,e.prev)<0&&en(e.next,t,t.next)<0}function o0(t,e,n,i){let s=t;do{if(s.z===0)s.z=Pc(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,a0(s)}function a0(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let o=i,a=0;for(let c=0;c<n;c++)if(a++,o=o.nextZ,!o)break;let l=n;while(a>0||l>0&&o){if(a!==0&&(l===0||!o||i.z<=o.z))s=i,i=i.nextZ,a--;else s=o,o=o.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=o}r.nextZ=null,n*=2}while(e>1);return t}function Pc(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function l0(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function Wf(t,e,n,i,s,r,o,a){return(s-o)*(e-a)>=(t-o)*(r-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function co(t,e,n,i,s,r,o,a){return!(t===o&&e===a)&&Wf(t,e,n,i,s,r,o,a)}function c0(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!h0(t,e)&&(bo(t,e)&&bo(e,t)&&u0(t,e)&&(en(t.prev,t,e.prev)||en(t,e.prev,e))||Pr(t,e)&&en(t.prev,t,t.next)>0&&en(e.prev,e,e.next)>0)}function en(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Pr(t,e){return t.x===e.x&&t.y===e.y}function Xf(t,e,n,i){let s=Sa(en(t,e,n)),r=Sa(en(t,e,i)),o=Sa(en(n,i,t)),a=Sa(en(n,i,e));if(s!==r&&o!==a)return!0;if(s===0&&ya(t,n,e))return!0;if(r===0&&ya(t,i,e))return!0;if(o===0&&ya(n,t,i))return!0;if(a===0&&ya(n,e,i))return!0;return!1}function ya(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Sa(t){return t>0?1:t<0?-1:0}function h0(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Xf(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function bo(t,e){return en(t.prev,t,t.next)<0?en(t,e,t.next)>=0&&en(t,t.prev,e)>=0:en(t,e,t.prev)<0||en(t,t.next,e)<0}function u0(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function qf(t,e){let n=Ic(t.i,t.x,t.y),i=Ic(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Pd(t,e,n,i){let s=Ic(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function xo(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function Ic(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function d0(t,e,n,i){let s=0;for(let r=e,o=n-i;r<n;r+=i)s+=(t[o]-t[r])*(t[r+1]+t[o+1]),o=r;return s}class Yf{static triangulate(t,e,n=2){return Jg(t,e,n)}}class Fs{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return Fs.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Id(t),Dd(n,t);let r=t.length;e.forEach(Id);for(let a=0;a<e.length;a++)i.push(r),r+=e[a].length,Dd(n,e[a]);let o=Yf.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}}function Id(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function Dd(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class el extends Xn{constructor(t=new ps([new ht(0.5,0.5),new ht(-0.5,0.5),new ht(-0.5,-0.5),new ht(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];r(l)}this.setAttribute("position",new Je(i,3)),this.setAttribute("uv",new Je(s,2)),this.computeVertexNormals();function r(o){let a=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:0.2,m=e.bevelSize!==void 0?e.bevelSize:u-0.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,b=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:f0,w,M=!1,y,E,T,f;if(p){w=p.getSpacedPoints(c),M=!0,h=!1;let et=p.isCatmullRomCurve3?p.closed:!1;y=p.computeFrenetFrames(c,et),E=new C,T=new C,f=new C}if(!h)b=0,u=0,m=0,g=0;let S=o.extractPoints(l),{shape:P,holes:N}=S;if(!Fs.isClockWise(P))P=P.reverse();for(let et=0,ot=N.length;et<ot;et++){let dt=N[et];if(Fs.isClockWise(dt))N[et]=dt.reverse()}function G(et){let Mt=et[0];for(let wt=1;wt<=et.length;wt++){let Vt=wt%et.length,Ht=et[Vt],fe=Ht.x-Mt.x,be=Ht.y-Mt.y,Re=fe*fe+be*be,L=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(Mt.x),Math.abs(Mt.y)),mn=0.000000000000000000010000000000000001*L*L;if(Re<=mn){et.splice(Vt,1),wt--;continue}Mt=Ht}}G(P),N.forEach(G);let U=N.length,O=P;for(let et=0;et<U;et++){let ot=N[et];P=P.concat(ot)}function W(et,ot,dt){if(!ot)te("ExtrudeGeometry: vec does not exist");return et.clone().addScaledVector(ot,dt)}let j=P.length;function F(et,ot,dt){let Mt,wt,Vt,Ht=et.x-ot.x,fe=et.y-ot.y,be=dt.x-et.x,Re=dt.y-et.y,L=Ht*Ht+fe*fe,mn=Ht*Re-fe*be;if(Math.abs(mn)>Number.EPSILON){let ce=Math.sqrt(L),cn=Math.sqrt(be*be+Re*Re),xt=ot.x-fe/ce,Ne=ot.y+Ht/ce,Qt=dt.x-Re/cn,re=dt.y+be/cn,gn=((Qt-xt)*Re-(re-Ne)*be)/(Ht*Re-fe*be);Mt=xt+Ht*gn-et.x,wt=Ne+fe*gn-et.y;let A=Mt*Mt+wt*wt;if(A<=2)return new ht(Mt,wt);else Vt=Math.sqrt(A/2)}else{let ce=!1;if(Ht>Number.EPSILON){if(be>Number.EPSILON)ce=!0}else if(Ht<-Number.EPSILON){if(be<-Number.EPSILON)ce=!0}else if(Math.sign(fe)===Math.sign(Re))ce=!0;if(ce)Mt=-fe,wt=Ht,Vt=Math.sqrt(L);else Mt=Ht,wt=fe,Vt=Math.sqrt(L/2)}return new ht(Mt/Vt,wt/Vt)}let q=[];for(let et=0,ot=O.length,dt=ot-1,Mt=et+1;et<ot;et++,dt++,Mt++){if(dt===ot)dt=0;if(Mt===ot)Mt=0;q[et]=F(O[et],O[dt],O[Mt])}let H=[],Z,Pt=q.concat();for(let et=0,ot=U;et<ot;et++){let dt=N[et];Z=[];for(let Mt=0,wt=dt.length,Vt=wt-1,Ht=Mt+1;Mt<wt;Mt++,Vt++,Ht++){if(Vt===wt)Vt=0;if(Ht===wt)Ht=0;Z[Mt]=F(dt[Mt],dt[Vt],dt[Ht])}H.push(Z),Pt=Pt.concat(Z)}let bt;if(b===0)bt=Fs.triangulateShape(O,N);else{let et=[],ot=[];for(let dt=0;dt<b;dt++){let Mt=dt/b,wt=u*Math.cos(Mt*Math.PI/2),Vt=m*Math.sin(Mt*Math.PI/2)+g;for(let Ht=0,fe=O.length;Ht<fe;Ht++){let be=W(O[Ht],q[Ht],Vt);if(ut(be.x,be.y,-wt),Mt===0)et.push(be)}for(let Ht=0,fe=U;Ht<fe;Ht++){let be=N[Ht];Z=H[Ht];let Re=[];for(let L=0,mn=be.length;L<mn;L++){let ce=W(be[L],Z[L],Vt);if(ut(ce.x,ce.y,-wt),Mt===0)Re.push(ce)}if(Mt===0)ot.push(Re)}}bt=Fs.triangulateShape(et,ot)}let Q=bt.length,at=m+g;for(let et=0;et<j;et++){let ot=h?W(P[et],Pt[et],at):P[et];if(!M)ut(ot.x,ot.y,0);else T.copy(y.normals[0]).multiplyScalar(ot.x),E.copy(y.binormals[0]).multiplyScalar(ot.y),f.copy(w[0]).add(T).add(E),ut(f.x,f.y,f.z)}for(let et=1;et<=c;et++)for(let ot=0;ot<j;ot++){let dt=h?W(P[ot],Pt[ot],at):P[ot];if(!M)ut(dt.x,dt.y,d/c*et);else T.copy(y.normals[et]).multiplyScalar(dt.x),E.copy(y.binormals[et]).multiplyScalar(dt.y),f.copy(w[et]).add(T).add(E),ut(f.x,f.y,f.z)}for(let et=b-1;et>=0;et--){let ot=et/b,dt=u*Math.cos(ot*Math.PI/2),Mt=m*Math.sin(ot*Math.PI/2)+g;for(let wt=0,Vt=O.length;wt<Vt;wt++){let Ht=W(O[wt],q[wt],Mt);ut(Ht.x,Ht.y,d+dt)}for(let wt=0,Vt=N.length;wt<Vt;wt++){let Ht=N[wt];Z=H[wt];for(let fe=0,be=Ht.length;fe<be;fe++){let Re=W(Ht[fe],Z[fe],Mt);if(!M)ut(Re.x,Re.y,d+dt);else ut(Re.x,Re.y+w[c-1].y,w[c-1].x+dt)}}}Nt(),lt();function Nt(){let et=i.length/3;if(h){let ot=0,dt=j*ot;for(let Mt=0;Mt<Q;Mt++){let wt=bt[Mt];jt(wt[2]+dt,wt[1]+dt,wt[0]+dt)}ot=c+b*2,dt=j*ot;for(let Mt=0;Mt<Q;Mt++){let wt=bt[Mt];jt(wt[0]+dt,wt[1]+dt,wt[2]+dt)}}else{for(let ot=0;ot<Q;ot++){let dt=bt[ot];jt(dt[2],dt[1],dt[0])}for(let ot=0;ot<Q;ot++){let dt=bt[ot];jt(dt[0]+j*c,dt[1]+j*c,dt[2]+j*c)}}n.addGroup(et,i.length/3-et,0)}function lt(){let et=i.length/3,ot=0;ft(O,ot),ot+=O.length;for(let dt=0,Mt=N.length;dt<Mt;dt++){let wt=N[dt];ft(wt,ot),ot+=wt.length}n.addGroup(et,i.length/3-et,1)}function ft(et,ot){let dt=et.length;while(--dt>=0){let Mt=dt,wt=dt-1;if(wt<0)wt=et.length-1;for(let Vt=0,Ht=c+b*2;Vt<Ht;Vt++){let fe=j*Vt,be=j*(Vt+1),Re=ot+Mt+fe,L=ot+wt+fe,mn=ot+wt+be,ce=ot+Mt+be;zt(Re,L,mn,ce)}}}function ut(et,ot,dt){a.push(et),a.push(ot),a.push(dt)}function jt(et,ot,dt){Ot(et),Ot(ot),Ot(dt);let Mt=i.length/3,wt=_.generateTopUV(n,i,Mt-3,Mt-2,Mt-1);$t(wt[0]),$t(wt[1]),$t(wt[2])}function zt(et,ot,dt,Mt){Ot(et),Ot(ot),Ot(Mt),Ot(ot),Ot(dt),Ot(Mt);let wt=i.length/3,Vt=_.generateSideWallUV(n,i,wt-6,wt-3,wt-2,wt-1);$t(Vt[0]),$t(Vt[1]),$t(Vt[3]),$t(Vt[1]),$t(Vt[2]),$t(Vt[3])}function Ot(et){i.push(a[et*3+0]),i.push(a[et*3+1]),i.push(a[et*3+2])}function $t(et){s.push(et.x),s.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return p0(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new Ra[i.type]().fromJSON(i);return new el(n,t.options)}}var f0={generateTopUV:function(t,e,n,i,s){let r=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],d=e[s*3+1];return[new ht(r,o),new ht(a,l),new ht(c,d)]},generateSideWallUV:function(t,e,n,i,s,r){let o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],d=e[i*3+1],h=e[i*3+2],u=e[s*3],m=e[s*3+1],g=e[s*3+2],b=e[r*3],p=e[r*3+1],_=e[r*3+2];if(Math.abs(a-d)<Math.abs(o-c))return[new ht(o,1-l),new ht(c,1-h),new ht(u,1-g),new ht(b,1-_)];else return[new ht(a,1-l),new ht(d,1-h),new ht(m,1-g),new ht(p,1-_)]}};function p0(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Hn extends Xn{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,d=t/o,h=e/a,u=[],m=[],g=[],b=[];for(let p=0;p<c;p++){let _=p*h-r;for(let w=0;w<l;w++){let M=w*d-s;m.push(M,-_,0),g.push(0,0,1),b.push(w/o),b.push(1-p/a)}}for(let p=0;p<a;p++)for(let _=0;_<o;_++){let w=_+l*p,M=_+l*(p+1),y=_+1+l*(p+1),E=_+1+l*p;u.push(w,M,E),u.push(M,y,E)}this.setIndex(u),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(g,3)),this.setAttribute("uv",new Je(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Nn extends Xn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],d=new C,h=new C,u=[],m=[],g=[],b=[];for(let p=0;p<=n;p++){let _=[],w=p/n,M=r+w*o,y=t*Math.cos(M),E=Math.sqrt(t*t-y*y),T=0;if(p===0&&r===0)T=0.5/e;else if(p===n&&a===Math.PI)T=-0.5/e;for(let f=0;f<=e;f++){let S=f/e,P=i+S*s;d.x=-E*Math.cos(P),d.y=y,d.z=E*Math.sin(P),m.push(d.x,d.y,d.z),h.copy(d).normalize(),g.push(h.x,h.y,h.z),b.push(S+T,1-w),_.push(l++)}c.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let w=c[p][_+1],M=c[p][_],y=c[p+1][_],E=c[p+1][_+1];if(p!==0||r>0)u.push(w,M,E);if(p!==n-1||a<Math.PI)u.push(M,y,E)}this.setIndex(u),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(g,3)),this.setAttribute("uv",new Je(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ms extends Xn{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],d=[],h=new C,u=new C,m=new C;for(let g=0;g<=n;g++){let b=r+g/n*o;for(let p=0;p<=i;p++){let _=p/i*s;u.x=(t+e*Math.cos(b))*Math.cos(_),u.y=(t+e*Math.cos(b))*Math.sin(_),u.z=e*Math.sin(b),l.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),m.subVectors(u,h).normalize(),c.push(m.x,m.y,m.z),d.push(p/i),d.push(g/n)}}for(let g=1;g<=n;g++)for(let b=1;b<=i;b++){let p=(i+1)*g+b-1,_=(i+1)*(g-1)+b-1,w=(i+1)*(g-1)+b,M=(i+1)*g+b;a.push(p,_,M),a.push(_,w,M)}this.setIndex(a),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Un extends Xn{constructor(t=new Qa(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new C,a=new C,l=new ht,c=new C,d=[],h=[],u=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function g(){for(let w=0;w<e;w++)b(w);b(s===!1?e:0),_(),p()}function b(w){c=t.getPointAt(w/e,c);let M=r.normals[w],y=r.binormals[w];for(let E=0;E<=i;E++){let T=E/i*Math.PI*2,f=Math.sin(T),S=-Math.cos(T);a.x=S*M.x+f*y.x,a.y=S*M.y+f*y.y,a.z=S*M.z+f*y.z,a.normalize(),h.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,d.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=e;w++)for(let M=1;M<=i;M++){let y=(i+1)*(w-1)+(M-1),E=(i+1)*w+(M-1),T=(i+1)*w+M,f=(i+1)*(w-1)+M;m.push(y,E,f),m.push(E,T,f)}}function _(){for(let w=0;w<=e;w++)for(let M=0;M<=i;M++)l.x=w/e,l.y=M/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Un(new Ra[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function $s(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(Ld(s))if(s.isRenderTargetTexture)ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(Ld(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function On(t){let e={};for(let n=0;n<t.length;n++){let i=$s(t[n]);for(let s in i)e[s]=i[s]}return e}function Ld(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function m0(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function qh(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return we.workingColorSpace}var $f={clone:$s,merge:On},g0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class es extends ds{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g0,this.fragmentShader=_0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=m0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new me().setHex(i.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Yh extends es{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Zs extends ds{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fr extends ds{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $h extends ds{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Zh extends ds{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function wr(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Ma(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Js{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Jh extends Js{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,m=(n-e)/(i-e),g=m*m,b=g*m,p=-h*b+2*h*g-h*m,_=(1+h)*b+(-1.5-2*h)*g+(-0.5+h)*m+1,w=(-1-u)*b+(1.5+u)*g+0.5*m,M=u*b-u*g;for(let y=0;y!==o;++y)s[y]=p*r[c+y]+_*r[l+y]+w*r[a+y]+M*r[d+y];return s}}class Kh extends Js{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=(n-e)/(i-e),d=1-c;for(let h=0;h!==o;++h)s[h]=r[l+h]*d+r[a+h]*c;return s}}class jh extends Js{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Qh extends Js{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this.inTangents,d=this.outTangents;if(!c||!d){let m=(n-e)/(i-e),g=1-m;for(let b=0;b!==o;++b)s[b]=r[l+b]*g+r[a+b]*m;return s}let h=o*2,u=t-1;for(let m=0;m!==o;++m){let g=r[l+m],b=r[a+m],p=u*h+m*2,_=d[p],w=d[p+1],M=t*h+m*2,y=c[M],E=c[M+1],T=x0(n,e,_,y,i);s[m]=Zf(T,g,w,E,b)}return s}}function Zf(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function b0(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function x0(t,e,n,i,s){let r=(t-e)/(s-e);for(let o=0;o<8;o++){let a=Zf(r,e,n,i,s)-t;if(Math.abs(a)<0.0000000001)break;let l=b0(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class fi{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wr(e,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wr(t.times,Array),values:wr(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Ma(t.settings))n.settings={inTangents:wr(t.settings.inTangents,Array),outTangents:wr(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qh(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Ma(this.settings))Nd(this.settings.inTangents,t),Nd(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Ma(this.settings))Ud(this.settings.inTangents,t),Ud(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)te("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)te("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){te("KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){te("KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(ag(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){te("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(!i){let d=o*n,h=d-n,u=d+n;for(let m=0;m!==n;++m){let g=e[d+m];if(g!==e[h+m]||g!==e[u+m]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let d=o*n,h=r*n;for(let u=0;u!==n;++u)e[h+u]=e[d+u]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)e[a+l]=e[o+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Ma(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Nd(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Ud(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=2301;class Ks extends fi{constructor(t,e,n){super(t,e,n)}}Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=2300;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;class tu extends fi{constructor(t,e,n,i){super(t,e,n,i)}}tu.prototype.ValueTypeName="color";class eu extends fi{constructor(t,e,n,i){super(t,e,n,i)}}eu.prototype.ValueTypeName="number";class nu extends Js{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),l=t*o;for(let c=l+o;l!==c;l+=4)Vn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class nl extends fi{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new nu(this.times,this.values,this.getValueSize(),t)}}nl.prototype.ValueTypeName="quaternion";nl.prototype.InterpolantFactoryMethodSmooth=void 0;class js extends fi{constructor(t,e,n){super(t,e,n)}}js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=2300;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;class iu extends fi{constructor(t,e,n,i){super(t,e,n,i)}}iu.prototype.ValueTypeName="vector";class su{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){let d=l.indexOf(c);if(d!==-1)l.splice(d,2);return this},this.getHandler=function(c){for(let d=0,h=l.length;d<h;d+=2){let u=l[d],m=l[d+1];if(u.global)u.lastIndex=0;if(u.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Jf=new su;class ru{constructor(t){if(this.manager=t!==void 0?t:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}ru.DEFAULT_MATERIAL_NAME="__DEFAULT";class il extends Gn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var Cc=new Be,Od=new C,Fd=new C;class sl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Od.setFromMatrixPosition(t.matrixWorld),e.position.copy(Od),Fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);e.multiply(Cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var wa=new C,Ta=new Vn,Ci=new C;class rl extends Gn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(wa,Ta,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(wa,Ta,Ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(wa,Ta,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(wa,Ta,Ci.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var as=new C,Bd=new ht,kd=new ht;class In extends rl{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ho*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(ho*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Bd,kd),e.subVectors(kd,Bd)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ho*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Kf extends sl{constructor(){super(new In(90,1,0.5,500));this.isPointLightShadow=!0}}class ol extends il{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Kf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class al extends rl{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class jf extends sl{constructor(){super(new al(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class ll extends il{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new jf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var Tr=-90,Er=1;class Do extends Gn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new In(Tr,Er,t,e);i.layers=this.layers,this.add(i);let s=new In(Tr,Er,t,e);s.layers=this.layers,this.add(s);let r=new In(Tr,Er,t,e);r.layers=this.layers,this.add(r);let o=new In(Tr,Er,t,e);o.layers=this.layers,this.add(o);let a=new In(Tr,Er,t,e);a.layers=this.layers,this.add(a);let l=new In(Tr,Er,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;if(t.isWebGLRenderer===!0)b=t.state.buffers.depth.getReversed();else b=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,3,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,4,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),b&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(d,h,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ou extends In{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var au="\\[\\]\\.:\\/",v0=new RegExp("["+au+"]","g"),lu="[^"+au+"]",y0="[^"+au.replace("\\.","")+"]",S0=/((?:WC+[\/:])*)/.source.replace("WC",lu),M0=/(WCOD+)?/.source.replace("WCOD",y0),w0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),T0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),E0=new RegExp("^"+S0+M0+w0+T0+"$"),A0=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"];class Qf{constructor(t,e,n){let i=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ue{constructor(t,e,n){this.path=e,this.parsedPath=n||Ue.parseTrackName(e),this.node=Ue.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ue(t,e,n);else return new Ue.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v0,"")}static parseTrackName(t){let e=E0.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(A0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ue.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(n)||Ea.includes(e.objectIndex)||Ea.includes(i)||Ea.includes(s)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;te("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ue.Composite=Qf;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w1=new Float32Array(1);class Lo{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ue(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){if(this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(t,n),this.phi=Math.acos(ue(e/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class tp{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}class cl extends Oi{constructor(t,e=null){super();this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(this.domElement!==null)this.disconnect();this.domElement=t}disconnect(){}dispose(){}update(){}}function cu(t,e,n,i){let s=R0(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function R0(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)ee("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Sp(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function C0(t){let e=new WeakMap;function n(l,c){let{array:d,usage:h}=l,u=d.byteLength,m=t.createBuffer();t.bindBuffer(c,m),t.bufferData(c,d,h),l.onUploadCallback();let g;if(d instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=t.HALF_FLOAT;else if(d instanceof Uint16Array)g=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=t.SHORT;else if(d instanceof Uint32Array)g=t.UNSIGNED_INT;else if(d instanceof Int32Array)g=t.INT;else if(d instanceof Int8Array)g=t.BYTE;else if(d instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,d){let{array:h,updateRanges:u}=c;if(t.bindBuffer(d,l),u.length===0)t.bufferSubData(d,0,h);else{u.sort(s);let m=0;for(let g=1;g<u.length;g++){let b=u[m],p=u[g];if(p.start<=b.start+b.count+1)b.count=Math.max(b.count,p.start+p.count-b.start);else++m,u[m]=p}u.length=m+1;for(let g=0,b=u.length;g<b;g++){let p=u[g];t.bufferSubData(d,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let h=e.get(l);if(!h||h.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,n(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:o,update:a}}var P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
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
#endif`,F0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B0=`#ifdef USE_BATCHING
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
#endif`,k0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H0=`#ifdef USE_IRIDESCENCE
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
#endif`,W0=`#ifdef USE_BUMPMAP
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q0=`#define PI 3.141592653589793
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
} // validated`,t_=`vec3 transformedNormal = objectNormal;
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
#endif`,e_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r_="gl_FragColor = linearToOutputTexel( gl_FragColor );",o_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g_=`#ifdef USE_GRADIENTMAP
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
}`,__=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,y_=`#ifdef USE_ANISOTROPY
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
#endif`,S_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E_=`PhysicalMaterial material;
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
#endif`,A_=`uniform sampler2D dfgLUT;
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
}`,R_=`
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
#endif`,C_=`#if defined( RE_IndirectDiffuse )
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
#endif`,P_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,D_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k_=`#if defined( USE_POINTS_UV )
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
#endif`,z_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H_=`#if defined( USE_MORPHCOLORS )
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
#endif`,W_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X_=`#ifdef USE_MORPHTARGETS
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
#endif`,q_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j_=`#ifdef USE_NORMALMAP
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
#endif`,Q_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ib=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ob=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ab=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ub=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,db=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pb=`float getShadowMask() {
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
}`,mb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gb=`#ifdef USE_SKINNING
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
#endif`,_b=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bb=`#ifdef USE_SKINNING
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
#endif`,xb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mb=`#ifdef USE_TRANSMISSION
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
#endif`,wb=`#ifdef USE_TRANSMISSION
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
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pb=`uniform sampler2D t2D;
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
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Db=`uniform float backgroundBlurriness;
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
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ub=`#include <common>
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
}`,Ob=`#if DEPTH_PACKING == 3200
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
}`,Fb=`#define DISTANCE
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
}`,Bb=`#define DISTANCE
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
}`,kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`uniform float scale;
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
}`,Vb=`uniform vec3 diffuse;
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
}`,Hb=`#include <common>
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
}`,Wb=`uniform vec3 diffuse;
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
}`,Xb=`#define LAMBERT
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
}`,qb=`#define LAMBERT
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
}`,Yb=`#define MATCAP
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
}`,$b=`#define MATCAP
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
}`,Zb=`#define NORMAL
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
}`,Jb=`#define NORMAL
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
}`,Kb=`#define PHONG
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
}`,jb=`#define PHONG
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
}`,Qb=`#define STANDARD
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
}`,tx=`#define STANDARD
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
}`,ex=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 color;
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
}`,ax=`uniform float rotation;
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
}`,lx=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:P0,alphahash_pars_fragment:I0,alphamap_fragment:D0,alphamap_pars_fragment:L0,alphatest_fragment:N0,alphatest_pars_fragment:U0,aomap_fragment:O0,aomap_pars_fragment:F0,batching_pars_vertex:B0,batching_vertex:k0,begin_vertex:z0,beginnormal_vertex:G0,bsdfs:V0,iridescence_fragment:H0,bumpmap_pars_fragment:W0,clipping_planes_fragment:X0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:$0,color_fragment:Z0,color_pars_fragment:J0,color_pars_vertex:K0,color_vertex:j0,common:Q0,defaultnormal_vertex:t_,displacementmap_pars_vertex:e_,displacementmap_vertex:n_,emissivemap_fragment:i_,emissivemap_pars_fragment:s_,colorspace_fragment:r_,colorspace_pars_fragment:o_,envmap_fragment:a_,envmap_common_pars_fragment:l_,envmap_pars_fragment:c_,envmap_pars_vertex:h_,envmap_physical_pars_fragment:y_,envmap_vertex:u_,fog_vertex:d_,fog_pars_vertex:f_,fog_fragment:p_,fog_pars_fragment:m_,gradientmap_pars_fragment:g_,lightmap_pars_fragment:__,lights_lambert_fragment:b_,lights_lambert_pars_fragment:x_,lights_pars_begin:v_,lights_toon_fragment:S_,lights_toon_pars_fragment:M_,lights_phong_fragment:w_,lights_phong_pars_fragment:T_,lights_physical_fragment:E_,lights_physical_pars_fragment:A_,lights_fragment_begin:R_,lights_fragment_maps:C_,lights_fragment_end:P_,lightprobes_pars_fragment:I_,logdepthbuf_fragment:D_,logdepthbuf_pars_fragment:L_,logdepthbuf_pars_vertex:N_,logdepthbuf_vertex:U_,map_fragment:O_,map_pars_fragment:F_,map_particle_fragment:B_,map_particle_pars_fragment:k_,metalnessmap_fragment:z_,metalnessmap_pars_fragment:G_,morphinstance_vertex:V_,morphcolor_vertex:H_,morphnormal_vertex:W_,morphtarget_pars_vertex:X_,morphtarget_vertex:q_,normal_fragment_begin:Y_,normal_fragment_maps:$_,normal_pars_fragment:Z_,normal_pars_vertex:J_,normal_vertex:K_,normalmap_pars_fragment:j_,clearcoat_normal_fragment_begin:Q_,clearcoat_normal_fragment_maps:tb,clearcoat_pars_fragment:eb,iridescence_pars_fragment:nb,opaque_fragment:ib,packing:sb,premultiplied_alpha_fragment:rb,project_vertex:ob,dithering_fragment:ab,dithering_pars_fragment:lb,roughnessmap_fragment:cb,roughnessmap_pars_fragment:hb,shadowmap_pars_fragment:ub,shadowmap_pars_vertex:db,shadowmap_vertex:fb,shadowmask_pars_fragment:pb,skinbase_vertex:mb,skinning_pars_vertex:gb,skinning_vertex:_b,skinnormal_vertex:bb,specularmap_fragment:xb,specularmap_pars_fragment:vb,tonemapping_fragment:yb,tonemapping_pars_fragment:Sb,transmission_fragment:Mb,transmission_pars_fragment:wb,uv_pars_fragment:Tb,uv_pars_vertex:Eb,uv_vertex:Ab,worldpos_vertex:Rb,background_vert:Cb,background_frag:Pb,backgroundCube_vert:Ib,backgroundCube_frag:Db,cube_vert:Lb,cube_frag:Nb,depth_vert:Ub,depth_frag:Ob,distance_vert:Fb,distance_frag:Bb,equirect_vert:kb,equirect_frag:zb,linedashed_vert:Gb,linedashed_frag:Vb,meshbasic_vert:Hb,meshbasic_frag:Wb,meshlambert_vert:Xb,meshlambert_frag:qb,meshmatcap_vert:Yb,meshmatcap_frag:$b,meshnormal_vert:Zb,meshnormal_frag:Jb,meshphong_vert:Kb,meshphong_frag:jb,meshphysical_vert:Qb,meshphysical_frag:tx,meshtoon_vert:ex,meshtoon_frag:nx,points_vert:ix,points_frag:sx,shadow_vert:rx,shadow_frag:ox,sprite_vert:ax,sprite_frag:lx};class fl extends hi{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new qa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ui(5,5,5),s=new es({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:zs});s.uniforms.tEquirect.value=e;let r=new rn(i,s),o=e.minFilter;if(e.minFilter===Nr)e.minFilter=ci;return new Do(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class fu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Do(1,10,null),this._boxMesh=new rn(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Gs||t.mapping===hs){if(this._cubemapMaterial===null)this._cubemapMaterial=np(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=ep(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=np(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=ep(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function dl(t,e,n){return new fl(t,{minFilter:Nr,generateMipmaps:e,type:Ui,colorSpace:Ah,depthBuffer:n})}function kr(t,e,n){return new es({name:t,uniforms:e,vertexShader:ge.cube_vert,fragmentShader:n,side:Dn,blending:zs,depthTest:!1,depthWrite:!1})}function ep(t){return kr(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function np(t){return kr(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cx=256,ip=256,hx=512;class Mp{constructor(t){this._cubeMapGenerator=new fu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Eo(6/s),16),cx),o=Math.min(2*r,ip),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=dl(r,!1,!1),n.texture.minFilter=ci;let d=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=ux();let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-0.5/(c*c),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Gs||t.mapping===hs?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Eo(i),ip),hx);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=dl(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function ux(){return kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new ht(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Bi={basic:{uniforms:On([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:On([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:On([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:On([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:On([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new me(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:On([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:On([At.points,At.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:On([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:On([At.common,At.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:On([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:On([At.sprite,At.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:On([At.common,At.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:On([At.lights,At.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Bi.physical={uniforms:On([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var hl={r:0,b:0,g:0},dx=new Be,wp=new ae;wp.set(-1,0,0,0,1,0,0,0,1);function fx(t,e,n,i,s,r){let o=new me(0),a=s===!0?0:1,l,c,d=null,h=0,u=null,m=new WeakMap,g=null;function b(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let f=T.mapping;if((f===Gs||f===hs||f===Mo||f===wo)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=p(E);else T=e.get(T)}return T}function p(E){let T=E.background,f=m.get(E);if(f===void 0)f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(E,f);let S=E.backgroundBlurriness;if(f.texture!==T||f.version!==T.pmremVersion||f.blurriness!==S){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;if(g===null)g=new Mp(t);if(f.renderTarget=g.fromTexture(T,S,f.renderTarget),f.texture!==T){if(f.texture!==null)f.texture.removeEventListener("dispose",f.onTextureDispose);T.addEventListener("dispose",f.onTextureDispose),f.texture=T}f.version=T.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function _(E){let T=!1,f=b(E);if(f===null)M(o,a);else if(f&&f.isColor)M(f,1),T=!0;let S=t.xr.getEnvironmentBlendMode();if(S==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(S==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||T)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function w(E,T){let f=b(T);if(f&&f.isCubeTexture){if(c===void 0)c=new rn(new ui(1,1,1),new es({name:"BackgroundCubeMaterial",uniforms:$s(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(T.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(wp);if(c.material.toneMapped=we.getTransfer(f.colorSpace)!==qe,d!==f||h!==f.version||u!==t.toneMapping)c.material.needsUpdate=!0,d=f,h=f.version,u=t.toneMapping;c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)}else if(f&&f.isTexture){if(l===void 0)l=new rn(new Hn(2,2),new es({name:"BackgroundMaterial",uniforms:$s(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=we.getTransfer(f.colorSpace)!==qe,f.matrixAutoUpdate===!0)f.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(f.matrix),d!==f||h!==f.version||u!==t.toneMapping)l.material.needsUpdate=!0,d=f,h=f.version,u=t.toneMapping;l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)}}function M(E,T){E.getRGB(hl,qh(t)),n.buffers.color.setClear(hl.r,hl.g,hl.b,T,r)}function y(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,g!==null)g.dispose(),g=null}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),a=T,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,M(o,a)},render:_,addToRenderList:w,dispose:y}}function px(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(I,G,U,O,W){let j=!1,F=h(I,O,U,G);if(r!==F)r=F,c(r.object);if(j=m(I,O,U,W),j)g(I,O,U,W);if(W!==null)e.update(W,t.ELEMENT_ARRAY_BUFFER);if(j||o){if(o=!1,y(I,G,U,O),W!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer)}}function l(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function d(I){return t.deleteVertexArray(I)}function h(I,G,U,O){let W=O.wireframe===!0,j=i[G.id];if(j===void 0)j={},i[G.id]=j;let F=I.isInstancedMesh===!0?I.id:0,q=j[F];if(q===void 0)q={},j[F]=q;let H=q[U.id];if(H===void 0)H={},q[U.id]=H;let Z=H[W];if(Z===void 0)Z=u(l()),H[W]=Z;return Z}function u(I){let G=[],U=[],O=[];for(let W=0;W<n;W++)G[W]=0,U[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:U,attributeDivisors:O,object:I,attributes:{},index:null}}function m(I,G,U,O){let W=r.attributes,j=G.attributes,F=0,q=U.getAttributes();for(let H in q)if(q[H].location>=0){let Pt=W[H],bt=j[H];if(bt===void 0){if(H==="instanceMatrix"&&I.instanceMatrix)bt=I.instanceMatrix;if(H==="instanceColor"&&I.instanceColor)bt=I.instanceColor}if(Pt===void 0)return!0;if(Pt.attribute!==bt)return!0;if(bt&&Pt.data!==bt.data)return!0;F++}if(r.attributesNum!==F)return!0;if(r.index!==O)return!0;return!1}function g(I,G,U,O){let W={},j=G.attributes,F=0,q=U.getAttributes();for(let H in q)if(q[H].location>=0){let Pt=j[H];if(Pt===void 0){if(H==="instanceMatrix"&&I.instanceMatrix)Pt=I.instanceMatrix;if(H==="instanceColor"&&I.instanceColor)Pt=I.instanceColor}let bt={};if(bt.attribute=Pt,Pt&&Pt.data)bt.data=Pt.data;W[H]=bt,F++}r.attributes=W,r.attributesNum=F,r.index=O}function b(){let I=r.newAttributes;for(let G=0,U=I.length;G<U;G++)I[G]=0}function p(I){_(I,0)}function _(I,G){let U=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;if(U[I]=1,O[I]===0)t.enableVertexAttribArray(I),O[I]=1;if(W[I]!==G)t.vertexAttribDivisor(I,G),W[I]=G}function w(){let I=r.newAttributes,G=r.enabledAttributes;for(let U=0,O=G.length;U<O;U++)if(G[U]!==I[U])t.disableVertexAttribArray(U),G[U]=0}function M(I,G,U,O,W,j,F){if(F===!0)t.vertexAttribIPointer(I,G,U,W,j);else t.vertexAttribPointer(I,G,U,O,W,j)}function y(I,G,U,O){b();let W=O.attributes,j=U.getAttributes(),F=G.defaultAttributeValues;for(let q in j){let H=j[q];if(H.location>=0){let Z=W[q];if(Z===void 0){if(q==="instanceMatrix"&&I.instanceMatrix)Z=I.instanceMatrix;if(q==="instanceColor"&&I.instanceColor)Z=I.instanceColor}if(Z!==void 0){let Pt=Z.normalized,bt=Z.itemSize,Q=e.get(Z);if(Q===void 0)continue;let{buffer:at,type:Nt,bytesPerElement:lt}=Q,ft=Nt===t.INT||Nt===t.UNSIGNED_INT||Z.gpuType===Wc;if(Z.isInterleavedBufferAttribute){let ut=Z.data,jt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,zt=Z.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Ot=0;Ot<H.locationSize;Ot++)_(H.location+Ot,ut.meshPerAttribute);if(I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=ut.meshPerAttribute*ut.count}else for(let Ot=0;Ot<H.locationSize;Ot++)p(H.location+Ot);t.bindBuffer(t.ARRAY_BUFFER,at);for(let Ot=0;Ot<H.locationSize;Ot++)M(H.location+Ot,bt/H.locationSize,Nt,Pt,jt*lt,(zt+bt/H.locationSize*Ot)*lt,ft)}else{if(Z.isInstancedBufferAttribute){for(let ut=0;ut<H.locationSize;ut++)_(H.location+ut,Z.meshPerAttribute);if(I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=Z.meshPerAttribute*Z.count}else for(let ut=0;ut<H.locationSize;ut++)p(H.location+ut);t.bindBuffer(t.ARRAY_BUFFER,at);for(let ut=0;ut<H.locationSize;ut++)M(H.location+ut,bt/H.locationSize,Nt,Pt,bt*lt,bt/H.locationSize*ut*lt,ft)}}else if(F!==void 0){let Pt=F[q];if(Pt!==void 0)switch(Pt.length){case 2:t.vertexAttrib2fv(H.location,Pt);break;case 3:t.vertexAttrib3fv(H.location,Pt);break;case 4:t.vertexAttrib4fv(H.location,Pt);break;default:t.vertexAttrib1fv(H.location,Pt)}}}}w()}function E(){P();for(let I in i){let G=i[I];for(let U in G){let O=G[U];for(let W in O){let j=O[W];for(let F in j)d(j[F].object),delete j[F];delete O[W]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let G=i[I.id];for(let U in G){let O=G[U];for(let W in O){let j=O[W];for(let F in j)d(j[F].object),delete j[F];delete O[W]}}delete i[I.id]}function f(I){for(let G in i){let U=i[G];for(let O in U){let W=U[O];if(W[I.id]===void 0)continue;let j=W[I.id];for(let F in j)d(j[F].object),delete j[F];delete W[I.id]}}}function S(I){for(let G in i){let U=i[G],O=I.isInstancedMesh===!0?I.id:0,W=U[O];if(W===void 0)continue;for(let j in W){let F=W[j];for(let q in F)d(F[q].object),delete F[q];delete W[j]}if(delete U[O],Object.keys(U).length===0)delete i[G]}}function P(){if(N(),o=!0,r===s)return;r=s,c(r.object)}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:N,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:b,enableAttribute:p,disableUnusedAttributes:w}}function mx(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,d){if(d===0)return;t.drawArraysInstanced(i,l,c,d),n.update(c,i,d)}function a(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let m=0;m<d;m++)u+=c[m];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function gx(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){if(f!==ji&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(f){let S=f===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(f!==yi&&f!==Ni&&!S&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(f){if(f==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";f="mediump"}if(f==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",d=l(c);if(d!==c)ee("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d;let h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&h===!1;if(n.reversedDepthBuffer===!0&&h===!1)ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&h===!0)ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),w=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),T=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:y,maxSamples:E,samples:T}}function _x(t){let e=this,n=null,i=0,s=!1,r=!1,o=new ai,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let m=h.length!==0||u||i!==0||s;return s=u,i=h.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){n=d(h,u,0)},this.setState=function(h,u,m){let{clippingPlanes:g,clipIntersection:b,clipShadows:p}=h,_=t.get(h);if(!s||g===null||g.length===0||r&&!p)if(r)d(null);else c();else{let w=r?0:i,M=w*4,y=_.clippingState||null;l.value=y,y=d(g,u,M,m);for(let E=0;E!==M;++E)y[E]=n[E];_.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function d(h,u,m,g){let b=h!==null?h.length:0,p=null;if(b!==0){if(p=l.value,g!==!0||p===null){let _=m+b*4,w=u.matrixWorldInverse;if(a.getNormalMatrix(w),p===null||p.length<_)p=new Float32Array(_);for(let M=0,y=m;M!==b;++M,y+=4)o.copy(h[M]).applyMatrix4(w,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var sp=256,bx=3,xx=20,Tp=256,Ep=16,vx=3,yx=new C,Sx=new me;class Br{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:o=yx}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:d,autoClearColor:h,autoClearDepth:u,autoClearStencil:m}=a,g=t.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,g===null)t.background=a.getClearColor(Sx);let b=new Do(n,i,c);if(b.position.copy(o),b.update(a,t),a.autoClear=d,a.autoClearColor=h,a.autoClearDepth=u,a.autoClearStencil=m,t.background=g,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sp,Eo(t))}_fromTexture(t,e){if(t.mapping===Gs||t.mapping===hs)this._setSize(t.image.length===0?sp:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=dl(t,!1,!1),n=Math.log2(t)-bx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=dl(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=Mx(),this._integrationMaterial=wx();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Ep);for(let r=0;r<=n;r++){let o=Br.lodToRoughness(r,n);if(r>n-vx)s.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let a=o>0?Math.log2(e)+0.5*Math.log2(6/(Tp*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=Tx();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function Mx(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tp}u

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
	`)}function wx(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ep}},`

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
	`)}function Tx(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xx}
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
	`)}function Ex(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,m=!1){if(u===null||u===void 0)return null;if(m)return o(u);return r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Mo||m===wo)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let b=new fl(g.height);return b.fromEquirectangularTexture(t,u),e.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===Mo||m===wo,b=m===Gs||m===hs;if(g||b){let p=n.get(u),_=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_){if(i===null)i=new Br(t);return p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture}else if(p!==void 0)return p.texture;else{let w=u.image;if(g&&w&&w.height>0||b&&w&&l(w)){if(i===null)i=new Br(t);return p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",d),p.texture}else return null}}}return u}function a(u,m){if(m===Mo)u.mapping=Gs;else if(m===wo)u.mapping=hs;return u}function l(u){let m=0,g=6;for(let b=0;b<g;b++)if(u[b]!==void 0)m++;return m===g}function c(u){let m=u.target;m.removeEventListener("dispose",c);let g=e.get(m);if(g!==void 0)e.delete(m),g.dispose()}function d(u){let m=u.target;m.removeEventListener("dispose",d);let g=n.get(m);if(g!==void 0)n.delete(m),g.dispose()}function h(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:h}}function Ax(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Pi("WebGLRenderer: "+i+" extension not supported.");return s}}}function Rx(t,e,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((g)=>delete s[g]);function a(g){l(g.target)}function l(g){if(g.index!==null)e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let b=r.get(g);if(b)e.remove(b),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function c(g,b){if(s[b.id]!==void 0)return b;return b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),n.memory.geometries++,b}function d(g){let b=g.attributes;for(let p in b)e.update(b[p],t.ARRAY_BUFFER)}function h(g){let b=g.index,p=g.attributes.position,_=0;if(p===void 0)return;let w=b!==null?b.count:p.count-1,y=new(p.count>=65535?Va:Ga)(Math.ceil(w/3)*6,1),E=y.array;if(b!==null){let f=b.array;_=b.version;for(let S=0,P=0;S<w;S+=3){let N=f[S+0],I=f[S+1],G=f[S+2];E[P++]=N,E[P++]=I,E[P++]=I,E[P++]=G,E[P++]=G,E[P++]=N}}else{_=p.version;for(let f=0,S=0;f<w;f+=3){let P=f+0,N=f+1,I=f+2;E[S++]=P,E[S++]=N,E[S++]=N,E[S++]=I,E[S++]=I,E[S++]=P}}y.version=_;let T=r.get(g);if(T)e.remove(T);r.set(g,y)}function u(g){let b=r.get(g);if(b){let p=g.index;if(p!==null){if(b.version<p.version)h(g)}}else h(g);return r.get(g)}function m(){for(let g in s){let b=s[g].deref();if(b!==void 0)l(b)}}return{get:c,update:d,getWireframeAttribute:u,dispose:m}}function Cx(t,e,n){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,u){t.drawElements(i,u,r,h*o),n.update(u,i,1)}function c(h,u,m){if(m===0)return;t.drawElementsInstanced(i,u,r,h*o,m),n.update(u,i,m)}function d(h,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,m);let b=0;for(let p=0;p<m;p++)b+=u[p];n.update(b,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Px(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Ix(t,e,n){let i=new WeakMap,s=new Ke;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,u=i.get(a);if(u===void 0||u.count!==h){let P=function(){f.dispose(),i.delete(a),a.removeEventListener("dispose",P)};if(u!==void 0)u.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;if(m===!0)M=1;if(g===!0)M=2;if(b===!0)M=3;let y=a.attributes.position.count*M,E=1;if(y>e.maxTextureSize)E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize;let T=new Float32Array(y*E*4*h),f=new ka(T,y,E,h);f.type=Ni,f.needsUpdate=!0;let S=M*4;for(let N=0;N<h;N++){let I=p[N],G=_[N],U=w[N],O=y*E*4*N;for(let W=0;W<I.count;W++){let j=W*S;if(m===!0)s.fromBufferAttribute(I,W),T[O+j+0]=s.x,T[O+j+1]=s.y,T[O+j+2]=s.z,T[O+j+3]=0;if(g===!0)s.fromBufferAttribute(G,W),T[O+j+4]=s.x,T[O+j+5]=s.y,T[O+j+6]=s.z,T[O+j+7]=0;if(b===!0)s.fromBufferAttribute(U,W),T[O+j+8]=s.x,T[O+j+9]=s.y,T[O+j+10]=s.z,T[O+j+11]=U.itemSize===4?s.w:1}}u={count:h,texture:f,size:new ht(y,E)},i.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function Dx(t,e,n,i,s){let r=new WeakMap;function o(c){let d=s.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==d)e.update(u),r.set(u,d);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==d){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,d)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==d)m.update(),r.set(m,d)}return u}function a(){r=new WeakMap}function l(c){let d=c.target;if(d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null)n.remove(d.instanceColor)}return{update:o,dispose:a}}var Lx={[Fc]:"LINEAR_TONE_MAPPING",[Bc]:"REINHARD_TONE_MAPPING",[kc]:"CINEON_TONE_MAPPING",[So]:"ACES_FILMIC_TONE_MAPPING",[Gc]:"AGX_TONE_MAPPING",[Vc]:"NEUTRAL_TONE_MAPPING",[zc]:"CUSTOM_TONE_MAPPING"};function Nx(t,e,n,i,s,r){let o=new hi(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,d=new Xn;d.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Je([0,2,0,0,2,0],2));let h=new Yh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new rn(d,h),m=new al(-1,1,1,-1,0,1),g=null,b=null,p=!1,_,w=null,M=[],y=!1,E=performance.now();this.setSize=function(T,f){if(o.setSize(T,f),a!==null)a.setSize(T,f);if(l!==null)l.setSize(T,f);for(let S=0;S<M.length;S++){let P=M[S];if(P.setSize)P.setSize(T,f)}},this.setEffects=function(T){M=T,y=M.length>0&&M[0].isRenderPass===!0;let{width:f,height:S}=o;if(M.length>0&&a===null)a=new hi(f,S,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),l=new hi(f,S,{type:Ui,depthBuffer:!1,stencilBuffer:!1});let P=s===!0&&M.some((N)=>N.needsDepthTexture===!0);if(P!==(o.depthTexture!==null)){if(P===!0&&c===null){if(c=new fs(f,S),r===!0)c.format=Qi,c.type=Vs}o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P}for(let N=0;N<M.length;N++){let I=M[N];if(I.setSize)I.setSize(f,S);if(P&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(T,f){if(p)return!1;if(T.toneMapping===Li&&M.length===0)return!1;if(w=f,f!==null){let{width:S,height:P}=f;if(o.width!==S||o.height!==P)this.setSize(S,P)}if(y===!1)T.setRenderTarget(o);return _=T.toneMapping,T.toneMapping=Li,!0},this.hasRenderPass=function(){return y},this.end=function(T){T.toneMapping=_,p=!0;let f=performance.now(),S=(f-E)/1000;E=f;let P=o,N=a;for(let I=0;I<M.length;I++){let G=M[I];if(G.enabled===!1)continue;if(G.render(T,N,P,S),G.needsSwap!==!1)P=N,N=N===a?l:a}if(g!==T.outputColorSpace||b!==T.toneMapping){if(g=T.outputColorSpace,b=T.toneMapping,h.defines={},we.getTransfer(g)===qe)h.defines.SRGB_TRANSFER="";let I=Lx[b];if(I)h.defines[I]="";h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(w),T.render(u,m),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();d.dispose(),h.dispose()}}var Ap=new wn,Rp=new fs(1,1),Cp=new $a(1),Pp=new ka,Ip=new zh,Dp=new qa,rp=[],op=[],ap=new Float32Array(16),lp=new Float32Array(9),cp=new Float32Array(4);function zr(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=rp[s];if(r===void 0)r=new Float32Array(s),rp[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function bn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function xn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function pl(t,e){let n=op[e];if(n===void 0)n=new Int32Array(e),op[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Ux(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function Ox(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(bn(n,e))return;t.uniform2fv(this.addr,e),xn(n,e)}}function Fx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(bn(n,e))return;t.uniform3fv(this.addr,e),xn(n,e)}}function Bx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(bn(n,e))return;t.uniform4fv(this.addr,e),xn(n,e)}}function kx(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(bn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),xn(n,e)}else{if(bn(n,i))return;cp.set(i),t.uniformMatrix2fv(this.addr,!1,cp),xn(n,i)}}function zx(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(bn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),xn(n,e)}else{if(bn(n,i))return;lp.set(i),t.uniformMatrix3fv(this.addr,!1,lp),xn(n,i)}}function Gx(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(bn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),xn(n,e)}else{if(bn(n,i))return;ap.set(i),t.uniformMatrix4fv(this.addr,!1,ap),xn(n,i)}}function Vx(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function Hx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(bn(n,e))return;t.uniform2iv(this.addr,e),xn(n,e)}}function Wx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(bn(n,e))return;t.uniform3iv(this.addr,e),xn(n,e)}}function Xx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(bn(n,e))return;t.uniform4iv(this.addr,e),xn(n,e)}}function qx(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function Yx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(bn(n,e))return;t.uniform2uiv(this.addr,e),xn(n,e)}}function $x(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(bn(n,e))return;t.uniform3uiv(this.addr,e),xn(n,e)}}function Zx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(bn(n,e))return;t.uniform4uiv(this.addr,e),xn(n,e)}}function ml(t){if(t.version===0)t.compareFunction=Ih,t.needsUpdate=!0;return t}function Jx(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=ml(Rp);else r=Ap;n.setTexture2D(e||r,s)}function Kx(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||Ip,s)}function jx(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=ml(Cp);else r=Dp;n.setTextureCube(e||r,s)}function Qx(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||Pp,s)}function tv(t){switch(t){case 5126:return Ux;case 35664:return Ox;case 35665:return Fx;case 35666:return Bx;case 35674:return kx;case 35675:return zx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Hx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return $x;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Qx}}function ev(t,e){t.uniform1fv(this.addr,e)}function nv(t,e){let n=zr(e,this.size,2);t.uniform2fv(this.addr,n)}function iv(t,e){let n=zr(e,this.size,3);t.uniform3fv(this.addr,n)}function sv(t,e){let n=zr(e,this.size,4);t.uniform4fv(this.addr,n)}function rv(t,e){let n=zr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function ov(t,e){let n=zr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function av(t,e){let n=zr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function lv(t,e){t.uniform1iv(this.addr,e)}function cv(t,e){t.uniform2iv(this.addr,e)}function hv(t,e){t.uniform3iv(this.addr,e)}function uv(t,e){t.uniform4iv(this.addr,e)}function dv(t,e){t.uniform1uiv(this.addr,e)}function fv(t,e){t.uniform2uiv(this.addr,e)}function pv(t,e){t.uniform3uiv(this.addr,e)}function mv(t,e){t.uniform4uiv(this.addr,e)}function gv(t,e,n){let i=this.cache,s=e.length,r=pl(n,s);if(!bn(i,r))t.uniform1iv(this.addr,r),xn(i,r);let o;if(this.type===t.SAMPLER_2D_SHADOW)o=ml(Rp);else o=Ap;for(let a=0;a!==s;++a)n.setTexture2D(e[a]||o,r[a])}function _v(t,e,n){let i=this.cache,s=e.length,r=pl(n,s);if(!bn(i,r))t.uniform1iv(this.addr,r),xn(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||Ip,r[o])}function bv(t,e,n){let i=this.cache,s=e.length,r=pl(n,s);if(!bn(i,r))t.uniform1iv(this.addr,r),xn(i,r);let o;if(this.type===t.SAMPLER_CUBE_SHADOW)o=ml(Cp);else o=Dp;for(let a=0;a!==s;++a)n.setTextureCube(e[a]||o,r[a])}function xv(t,e,n){let i=this.cache,s=e.length,r=pl(n,s);if(!bn(i,r))t.uniform1iv(this.addr,r),xn(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||Pp,r[o])}function vv(t){switch(t){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return rv;case 35675:return ov;case 35676:return av;case 5124:case 35670:return lv;case 35667:case 35671:return cv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return dv;case 36294:return fv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return xv}}class Lp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tv(e.type)}}class Np{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vv(e.type)}}class Up{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var hu=/(\w+)(\])?(\[|\.)?/g;function hp(t,e){t.seq.push(e),t.map[e.id]=e}function yv(t,e,n){let i=t.name,s=i.length;hu.lastIndex=0;while(!0){let r=hu.exec(i),o=hu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){hp(n,c===void 0?new Lp(a,t,e):new Np(a,t,e));break}else{let h=n.map[a];if(h===void 0)h=new Up(a),hp(n,h);n=h}}}class Oo{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),a=t.getUniformLocation(e,o.name);yv(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function up(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Sv=37297,Mv=0;function wv(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var dp=new ae;function Tv(t){we._getMatrix(dp,we.workingColorSpace,t);let e=`mat3( ${dp.elements.map((n)=>n.toFixed(4))} )`;switch(we.getTransfer(t)){case Rh:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function fp(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+wv(t.getShaderSource(e),a)}else return r}function Ev(t,e){let n=Tv(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Av={[Fc]:"Linear",[Bc]:"Reinhard",[kc]:"Cineon",[So]:"ACESFilmic",[Gc]:"AgX",[Vc]:"Neutral",[zc]:"Custom"};function Rv(t,e){let n=Av[e];if(n===void 0)return ee("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ul=new C;function Cv(){we.getLuminanceCoefficients(ul);let t=ul.x.toFixed(4),e=ul.y.toFixed(4),n=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Pv(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function Iv(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function Dv(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Uo(t){return t!==""}function pp(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mp(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(t){return t.replace(Lv,Nv)}function Nv(t,e){let n=ge[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return du(n)}var Uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(t){return t.replace(Uv,Ov)}function Ov(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _p(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var Fv={[vo]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function Bv(t){return Fv[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kv={[hs]:"ENVMAP_MODE_REFRACTION"};function zv(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return kv[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gv={[_f]:"ENVMAP_BLENDING_MULTIPLY",[bf]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function Vv(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return Gv[t.combine]||"ENVMAP_BLENDING_NONE"}function Hv(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=Bv(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=zv(n),h=Vv(n),u=Pv(n),m=Iv(r),g=s.createProgram(),b,p,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Uo).join(`
`),b.length>0)b+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Uo).join(`
`),p.length>0)p+=`
`}else b=[_p(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),p=[_p(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Li?"#define TONE_MAPPING":"",n.toneMapping!==Li?ge.tonemapping_pars_fragment:"",n.toneMapping!==Li?Rv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,Ev("linearToOutputTexel",n.outputColorSpace),Cv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Uo).join(`
`);if(o=du(o),o=pp(o,n),o=mp(o,n),a=du(a),a=pp(a,n),a=mp(a,n),o=gp(o),a=gp(a),n.isRawShaderMaterial!==!0)_=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",n.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let w=_+b+o,M=_+p+a,y=up(s,s.VERTEX_SHADER,w),E=up(s,s.FRAGMENT_SHADER,M);if(s.attachShader(g,y),s.attachShader(g,E),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function T(N){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(E)||"",O=I.trim(),W=G.trim(),j=U.trim(),F=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,g,y,E);else{let H=fp(s,y,"vertex"),Z=fp(s,E,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+O+`
`+H+`
`+Z)}else if(O!=="")ee("WebGLProgram: Program Info Log:",O);else if(W===""||j==="")q=!1;if(q)N.diagnostics={runnable:F,programLog:O,vertexShader:{log:W,prefix:b},fragmentShader:{log:j,prefix:p}}}s.deleteShader(y),s.deleteShader(E),f=new Oo(s,g),S=Dv(s,g)}let f;this.getUniforms=function(){if(f===void 0)T(this);return f};let S;this.getAttributes=function(){if(S===void 0)T(this);return S};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(P===!1)P=s.getProgramParameter(g,Sv);return P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Mv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var Wv=0;class Op{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new Fp(t),e.set(t,n);return n}}class Fp{constructor(t){this.id=Wv++,this.code=t,this.usedTimes=0}}function Xv(t){return t===Ws||t===Oa||t===Fa}function qv(t,e,n,i,s,r){let o=new za,a=new Op,l=new Set,c=[],d=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){if(l.add(f),f===0)return"uv";return`uv${f}`}function g(f,S,P,N,I,G){let U=N.fog,O=I.geometry,W=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?N.environment:null,j=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,F=e.get(f.envMap||W,j),q=u[f.type],H=i.precision;if(f.precision!==null){if(H=i.getMaxPrecision(f.precision),H!==f.precision)ee("WebGLProgram.getParameters:",f.precision,"not supported, using",H,"instead.")}let Z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Pt=Z!==void 0?Z.length:0,bt=0;if(O.morphAttributes.position!==void 0)bt=1;if(O.morphAttributes.normal!==void 0)bt=2;if(O.morphAttributes.color!==void 0)bt=3;let Q,at,Nt,lt;if(q){let Et=Bi[q];Q=Et.vertexShader,at=Et.fragmentShader}else{Q=f.vertexShader,at=f.fragmentShader;let Et=a.getVertexShaderStage(f),xe=a.getFragmentShaderStage(f);a.update(f,Et,xe),Nt=Et.id,lt=xe.id}let ft=t.getRenderTarget(),ut=t.state.buffers.depth.getReversed(),jt=I.isInstancedMesh===!0,zt=I.isBatchedMesh===!0,Ot=!!f.map,$t=!!f.matcap,et=!!F,ot=et&&F.isPMREMTexture===!0,dt=!!f.aoMap,Mt=!!f.lightMap,wt=!!f.bumpMap&&f.wireframe===!1,Vt=!!f.normalMap,Ht=!!f.displacementMap,fe=!!f.emissiveMap,be=!!f.metalnessMap,Re=!!f.roughnessMap,L=f.anisotropy>0,mn=f.clearcoat>0,ce=f.diffuseRoughness>0,cn=f.dispersion>0,xt=f.retroreflectivity>0,Ne=f.iridescence>0,Qt=f.sheen>0,re=f.transmission>0,gn=L&&!!f.anisotropyMap,A=mn&&!!f.clearcoatMap,x=mn&&!!f.clearcoatNormalMap,B=mn&&!!f.clearcoatRoughnessMap,st=ce&&!!f.diffuseRoughnessMap,nt=Ne&&!!f.iridescenceMap,mt=Ne&&!!f.iridescenceThicknessMap,vt=Qt&&!!f.sheenColorMap,Y=Qt&&!!f.sheenRoughnessMap,tt=!!f.specularMap,_t=!!f.specularColorMap,Zt=!!f.specularIntensityMap,R=re&&!!f.transmissionMap,J=re&&!!f.thicknessMap,it=!!f.gradientMap,pt=!!f.alphaMap,Tt=f.alphaTest>0,Ct=!!f.alphaHash,Ut=!!f.extensions,gt=Li;if(f.toneMapped){if(ft===null||ft.isXRRenderTarget===!0)gt=t.toneMapping}let he=ot?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Wt={shaderID:q,shaderType:f.type,shaderName:f.name,vertexShader:Q,fragmentShader:at,defines:f.defines,customVertexShaderID:Nt,customFragmentShaderID:lt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:H,batching:zt,batchingColor:zt&&I._colorsTexture!==null,instancing:jt,instancingColor:jt&&I.instanceColor!==null,instancingMorph:jt&&I.morphTexture!==null,outputColorSpace:ft===null?t.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ot,matcap:$t,envMap:et,envMapMode:et&&F.mapping,envMapPMREM:ot,envMapMaxLod:ot?he.length-1:null,envMapSize:ot?he[0].width:null,aoMap:dt,lightMap:Mt,bumpMap:wt,normalMap:Vt,displacementMap:Ht,emissiveMap:fe,normalMapObjectSpace:Vt&&f.normalMapType===Pf,normalMapTangentSpace:Vt&&f.normalMapType===Eh,packedNormalMap:Vt&&f.normalMapType===Eh&&Xv(f.normalMap.format),metalnessMap:be,roughnessMap:Re,anisotropy:L,anisotropyMap:gn,clearcoat:mn,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:ce,diffuseRoughnessMap:st,dispersion:cn,retroreflection:xt,iridescence:Ne,iridescenceMap:nt,iridescenceThicknessMap:mt,sheen:Qt,sheenColorMap:vt,sheenRoughnessMap:Y,specularMap:tt,specularColorMap:_t,specularIntensityMap:Zt,transmission:re,transmissionMap:R,thicknessMap:J,gradientMap:it,opaque:f.transparent===!1&&f.blending===yo&&f.alphaToCoverage===!1,alphaMap:pt,alphaTest:Tt,alphaHash:Ct,combine:f.combine,mapUv:Ot&&m(f.map.channel),aoMapUv:dt&&m(f.aoMap.channel),lightMapUv:Mt&&m(f.lightMap.channel),bumpMapUv:wt&&m(f.bumpMap.channel),normalMapUv:Vt&&m(f.normalMap.channel),displacementMapUv:Ht&&m(f.displacementMap.channel),emissiveMapUv:fe&&m(f.emissiveMap.channel),metalnessMapUv:be&&m(f.metalnessMap.channel),roughnessMapUv:Re&&m(f.roughnessMap.channel),anisotropyMapUv:gn&&m(f.anisotropyMap.channel),clearcoatMapUv:A&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:Y&&m(f.sheenRoughnessMap.channel),specularMapUv:tt&&m(f.specularMap.channel),specularColorMapUv:_t&&m(f.specularColorMap.channel),specularIntensityMapUv:Zt&&m(f.specularIntensityMap.channel),transmissionMapUv:R&&m(f.transmissionMap.channel),thicknessMapUv:J&&m(f.thicknessMap.channel),alphaMapUv:pt&&m(f.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Vt||L),vertexNormals:!!O.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Ot||pt),fog:!!U,useFog:f.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||O.attributes.normal===void 0&&Vt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ut,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:bt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter((Et)=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:gt,decodeVideoTexture:Ot&&f.map.isVideoTexture===!0&&we.getTransfer(f.map.colorSpace)===qe,decodeVideoTextureEmissive:fe&&f.emissiveMap.isVideoTexture===!0&&we.getTransfer(f.emissiveMap.colorSpace)===qe,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===li,flipSided:f.side===Dn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Ut&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&f.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function b(f){let S=[];if(f.shaderID)S.push(f.shaderID);else S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID);if(f.defines!==void 0)for(let P in f.defines)S.push(P),S.push(f.defines[P]);if(f.isRawShaderMaterial===!1)p(S,f),_(S,f);return S.push(f.customProgramCacheKey),S.join()}function p(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function _(f,S){if(o.disableAll(),S.instancing)o.enable(0);if(S.instancingColor)o.enable(1);if(S.instancingMorph)o.enable(2);if(S.matcap)o.enable(3);if(S.envMap)o.enable(4);if(S.normalMapObjectSpace)o.enable(5);if(S.normalMapTangentSpace)o.enable(6);if(S.clearcoat)o.enable(7);if(S.iridescence)o.enable(8);if(S.alphaTest)o.enable(9);if(S.vertexColors)o.enable(10);if(S.vertexAlphas)o.enable(11);if(S.vertexUv1s)o.enable(12);if(S.vertexUv2s)o.enable(13);if(S.vertexUv3s)o.enable(14);if(S.vertexTangents)o.enable(15);if(S.anisotropy)o.enable(16);if(S.alphaHash)o.enable(17);if(S.batching)o.enable(18);if(S.dispersion)o.enable(19);if(S.retroreflection)o.enable(24);if(S.diffuseRoughness)o.enable(25);if(S.batchingColor)o.enable(20);if(S.gradientMap)o.enable(21);if(S.packedNormalMap)o.enable(22);if(S.vertexNormals)o.enable(23);if(f.push(o.mask),o.disableAll(),S.fog)o.enable(0);if(S.useFog)o.enable(1);if(S.flatShading)o.enable(2);if(S.logarithmicDepthBuffer)o.enable(3);if(S.reversedDepthBuffer)o.enable(4);if(S.skinning)o.enable(5);if(S.morphTargets)o.enable(6);if(S.morphNormals)o.enable(7);if(S.morphColors)o.enable(8);if(S.premultipliedAlpha)o.enable(9);if(S.shadowMapEnabled)o.enable(10);if(S.doubleSided)o.enable(11);if(S.flipSided)o.enable(12);if(S.useDepthPacking)o.enable(13);if(S.dithering)o.enable(14);if(S.transmission)o.enable(15);if(S.sheen)o.enable(16);if(S.opaque)o.enable(17);if(S.pointsUvs)o.enable(18);if(S.decodeVideoTexture)o.enable(19);if(S.decodeVideoTextureEmissive)o.enable(20);if(S.alphaToCoverage)o.enable(21);if(S.numLightProbeGrids>0)o.enable(22);if(S.hasPositionAttribute)o.enable(23);f.push(o.mask)}function w(f){let S=u[f.type],P;if(S){let N=Bi[S];P=$f.clone(N.uniforms)}else P=f.uniforms;return P}function M(f,S){let P=d.get(S);if(P!==void 0)++P.usedTimes;else P=new Hv(t,S,f,s),c.push(P),d.set(S,P);return P}function y(f){if(--f.usedTimes===0){let S=c.indexOf(f);c[S]=c[c.length-1],c.pop(),d.delete(f.cacheKey),f.destroy()}}function E(f){a.remove(f)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:w,acquireProgram:M,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:T}}function Yv(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function $v(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function bp(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function xp(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(u){let m=0;if(u.isInstancedMesh)m+=2;if(u.isSkinnedMesh)m+=1;return m}function a(u,m,g,b,p,_){let w=t[e];if(w===void 0)w={id:u.id,object:u,geometry:m,material:g,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:p,group:_},t[e]=w;else w.id=u.id,w.object=u,w.geometry=m,w.material=g,w.materialVariant=o(u),w.groupOrder=b,w.renderOrder=u.renderOrder,w.z=p,w.group=_;return e++,w}function l(u,m,g,b,p,_,w){if(w.reversedDepth===!0)p=-p;let M=a(u,m,g,b,p,_);if(g.transmission>0)i.push(M);else if(g.transparent===!0)s.push(M);else n.push(M)}function c(u,m,g,b,p,_){let w=a(u,m,g,b,p,_);if(g.transmission>0)i.unshift(w);else if(g.transparent===!0)s.unshift(w);else n.unshift(w)}function d(u,m){if(n.length>1)n.sort(u||$v);if(i.length>1)i.sort(m||bp);if(s.length>1)s.sort(m||bp)}function h(){for(let u=e,m=t.length;u<m;u++){let g=t[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function Zv(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new xp,t.set(i,[o]);else if(s>=r.length)o=new xp,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Jv(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new C,color:new me};break;case"SpotLight":n={position:new C,direction:new C,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new C,color:new me,distance:0,decay:0};break;case"HemisphereLight":n={direction:new C,skyColor:new me,groundColor:new me};break;case"RectAreaLight":n={color:new me,position:new C,halfWidth:new C,halfHeight:new C};break}return t[e.id]=n,n}}}function Kv(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var jv=0;function Qv(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ty(t){let e=new Jv,n=Kv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new Be,o=new Be;function a(c){let d=0,h=0,u=0,m=0,g=0,b=0,p=0,_=0,w=0,M=0,y=0,E=0,T=0,f=0,S=0,P=0;c.sort(Qv);for(let I=0,G=c.length;I<G;I++){let U=c[I],{color:O,intensity:W,distance:j}=U,F=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===Ws)F=U.shadow.map.texture;else F=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)d+=O.r*W,h+=O.g*W,u+=O.b*W;else if(U.isSunLight){let q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,Z=n.get(U);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[g]=Z,i.sunShadowMap[g]=F;let Pt=H.getViewportCount();for(let bt=0;bt<Pt;bt++)i.sunShadowMatrix[b+bt]=H.getMatrix(bt),i.sunShadowCascade[b+bt]=H._cascadeData[bt];b+=Pt,g++}i.sun[m]=q,m++}else if(U.isDirectionalLight){let q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,Z=n.get(U);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=U.shadow.matrix,E++}i.directional[p]=q,p++}else if(U.isSpotLight){let q=e.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(O).multiplyScalar(W),q.distance=j,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,i.spot[w]=q;let H=U.shadow;if(U.map){if(i.spotLightMap[S]=U.map,S++,H.updateMatrices(U),U.castShadow)P++}if(i.spotLightMatrix[w]=H.matrix,U.castShadow){let Z=n.get(U);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,i.spotShadow[w]=Z,i.spotShadowMap[w]=F,f++}w++}else if(U.isRectAreaLight){let q=e.get(U);q.color.copy(O).multiplyScalar(W),q.halfWidth.set(U.width*0.5,0,0),q.halfHeight.set(0,U.height*0.5,0),i.rectArea[M]=q,M++}else if(U.isPointLight){let q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),q.distance=U.distance,q.decay=U.decay,U.castShadow){let H=U.shadow,Z=n.get(U);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,Z.shadowCameraNear=H.camera.near,Z.shadowCameraFar=H.camera.far,i.pointShadow[_]=Z,i.pointShadowMap[_]=F,i.pointShadowMatrix[_]=U.shadow.matrix,T++}i.point[_]=q,_++}else if(U.isHemisphereLight){let q=e.get(U);q.skyColor.copy(U.color).multiplyScalar(W),q.groundColor.copy(U.groundColor).multiplyScalar(W),i.hemi[y]=q,y++}}if(M>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2;else i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2;i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;let N=i.hash;if(N.sunLength!==m||N.directionalLength!==p||N.pointLength!==_||N.spotLength!==w||N.rectAreaLength!==M||N.hemiLength!==y||N.numSunShadows!==g||N.numDirectionalShadows!==E||N.numPointShadows!==T||N.numSpotShadows!==f||N.numSpotMaps!==S)i.sun.length=m,i.directional.length=p,i.spot.length=w,i.rectArea.length=M,i.point.length=_,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,N.sunLength=m,N.directionalLength=p,N.pointLength=_,N.spotLength=w,N.rectAreaLength=M,N.hemiLength=y,N.numSunShadows=g,N.numDirectionalShadows=E,N.numPointShadows=T,N.numSpotShadows=f,N.numSpotMaps=S,i.version=jv++}function l(c,d){let h=0,u=0,m=0,g=0,b=0,p=0,_=d.matrixWorldInverse;for(let w=0,M=c.length;w<M;w++){let y=c[w];if(y.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(_),h++}else if(y.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),u++}else if(y.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),g++}else if(y.isRectAreaLight){let E=i.rectArea[b];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(_),o.identity(),r.copy(y.matrixWorld),r.premultiply(_),o.extractRotation(r),E.halfWidth.set(y.width*0.5,0,0),E.halfHeight.set(0,y.height*0.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),b++}else if(y.isPointLight){let E=i.point[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(_),m++}else if(y.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(_),p++}}}return{setup:a,setupView:l,state:i}}function vp(t){let e=new ty(t),n=[],i=[],s=[];function r(h){d.camera=h,n.length=0,i.length=0,s.length=0}function o(h){if(h.isLightProbeGrid)s.push(h);else n.push(h)}function a(h){i.push(h)}function l(){e.setup(n),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){e.setupView(n,h)}let d={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ey(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new vp(t),e.set(s,[a]);else if(r>=o.length)a=new vp(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}var ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iy=`uniform sampler2D shadow_pass;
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
}`,sy=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],ry=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],yp=new Be,No=new C,uu=new C;function oy(t,e,n){let i=new Bs,s=new ht,r=new ht,o=new Ke,a=new $h,l=new Zh,c={},d=n.maxTextureSize,h={[Dr]:Dn,[Dn]:Dr,[li]:li},u=new es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:ny,fragmentShader:iy}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new Xn;g.setAttribute("position",new Ii(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let b=new rn(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vo;let _=this.type;this.render=function(T,f,S){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(T.length===0)return;if(this.type===Ca)ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vo;let P=t.getRenderTarget(),N=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),G=t.state;if(G.setBlending(zs),G.buffers.depth.getReversed()===!0)G.buffers.color.setClear(0,0,0,0);else G.buffers.color.setClear(1,1,1,1);G.buffers.depth.setTest(!0),G.setScissorTest(!1);let U=_!==this.type;if(U)f.traverse(function(O){if(O.material)if(Array.isArray(O.material))O.material.forEach((W)=>W.needsUpdate=!0);else O.material.needsUpdate=!0});for(let O=0,W=T.length;O<W;O++){let j=T[O],F=j.shadow;if(F===void 0){ee("WebGLShadowMap:",j,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let q=F.getFrameExtents();if(s.multiply(q),r.copy(F.mapSize),s.x>d||s.y>d){if(s.x>d)r.x=Math.floor(d/q.x),s.x=r.x*q.x,F.mapSize.x=r.x;if(s.y>d)r.y=Math.floor(d/q.y),s.y=r.y*q.y,F.mapSize.y=r.y}let H=t.state.buffers.depth.getReversed();if(F.camera._reversedDepth=H,F.map===null||U===!0){if(F.map!==null){if(F.map.depthTexture!==null)F.map.depthTexture.dispose(),F.map.depthTexture=null;F.map.dispose()}if(this.type===Ir){if(j.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new hi(s.x,s.y,{format:Ws,type:Ui,minFilter:ci,magFilter:ci,generateMipmaps:!1}),F.map.texture.name=j.name+".shadowMap",F.map.depthTexture=new fs(s.x,s.y,Ni),F.map.depthTexture.name=j.name+".shadowMapDepth",F.map.depthTexture.format=Hs,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Qn,F.map.depthTexture.magFilter=Qn}else{if(j.isPointLight)F.map=new fl(s.x),F.map.depthTexture=new $a(s.x,us);else F.map=new hi(s.x,s.y),F.map.depthTexture=new fs(s.x,s.y,us);if(F.map.depthTexture.name=j.name+".shadowMap",F.map.depthTexture.format=Hs,this.type===vo)F.map.depthTexture.compareFunction=H?Ph:Ch,F.map.depthTexture.minFilter=ci,F.map.depthTexture.magFilter=ci;else F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Qn,F.map.depthTexture.magFilter=Qn}F.camera.updateProjectionMatrix()}if(F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y))F.map.setSize(s.x,s.y);let Z=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();if(j.isPointLight!==!0)F.updateMatrices(j,S);let Pt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let bt=0;bt<Z;bt++){let Q=F.getCamera(bt);if(j.isPointLight){let{camera:at,matrix:Nt}=F,lt=j.distance||at.far;if(lt!==at.far)at.far=lt,at.updateProjectionMatrix();No.setFromMatrixPosition(j.matrixWorld),at.position.copy(No),uu.copy(at.position),uu.add(sy[bt]),at.up.copy(ry[bt]),at.lookAt(uu),at.updateMatrixWorld(),Nt.makeTranslation(-No.x,-No.y,-No.z),yp.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),F._frustum.setFromProjectionMatrix(yp,at.coordinateSystem,at.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)t.setRenderTarget(F.map,bt),t.clear();else{if(bt===0)t.setRenderTarget(F.map),t.clear();let at=F.getViewport(bt);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),G.viewport(o)}i=F.getFrustum(bt),y(f,S,Q,j,Pt,this.type)}if(F.isPointLightShadow!==!0&&this.type===Ir)w(F,S);F.needsUpdate=!1}_=this.type,p.needsUpdate=!1,t.setRenderTarget(P,N,I)};function w(T,f){let S=e.update(b);if(u.defines.VSM_SAMPLES!==T.blurSamples)u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new hi(s.x,s.y,{format:Ws,type:Ui});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(f,null,S,u,b,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(f,null,S,m,b,null)}function M(T,f,S,P){let N=null,I=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)N=I;else if(N=S.isPointLight===!0?l:a,t.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let G=N.uuid,U=f.uuid,O=c[G];if(O===void 0)O={},c[G]=O;let W=O[U];if(W===void 0)W=N.clone(),O[U]=W,f.addEventListener("dispose",E);N=W}if(N.visible=f.visible,N.wireframe=f.wireframe,P===Ir)N.side=f.shadowSide!==null?f.shadowSide:f.side;else N.side=f.shadowSide!==null?f.shadowSide:h[f.side];if(N.alphaMap=f.alphaMap,N.alphaTest=f.alphaToCoverage===!0?0.5:f.alphaTest,N.map=f.map,N.clipShadows=f.clipShadows,N.clippingPlanes=f.clippingPlanes,N.clipIntersection=f.clipIntersection,N.displacementMap=f.displacementMap,N.displacementScale=f.displacementScale,N.displacementBias=f.displacementBias,N.wireframeLinewidth=f.wireframeLinewidth,N.linewidth=f.linewidth,S.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let G=t.properties.get(N);G.light=S}return N}function y(T,f,S,P,N,I){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&I===Ir)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let O=e.update(T),W=T.material;if(Array.isArray(W)){let j=O.groups;for(let F=0,q=j.length;F<q;F++){let H=j[F],Z=W[H.materialIndex];if(Z&&Z.visible){let Pt=M(T,Z,P,I);T.onBeforeShadow(t,T,f,S,O,Pt,H),t.renderBufferDirect(S,null,O,Pt,T,H),T.onAfterShadow(t,T,f,S,O,Pt,H)}}}else if(W.visible){let j=M(T,W,P,I);T.onBeforeShadow(t,T,f,S,O,j,null),t.renderBufferDirect(S,null,O,j,T,null),T.onAfterShadow(t,T,f,S,O,j,null)}}}let U=T.children;for(let O=0,W=U.length;O<W;O++)y(U[O],f,S,P,N,I)}function E(T){T.target.removeEventListener("dispose",E);for(let S in c){let P=c[S],N=T.target.uuid;if(N in P)P[N].dispose(),delete P[N]}}}function ay(t,e){function n(){let R=!1,J=new Ke,it=null,pt=new Ke(0,0,0,0);return{setMask:function(Tt){if(it!==Tt&&!R)t.colorMask(Tt,Tt,Tt,Tt),it=Tt},setLocked:function(Tt){R=Tt},setClear:function(Tt,Ct,Ut,gt,he){if(he===!0)Tt*=gt,Ct*=gt,Ut*=gt;if(J.set(Tt,Ct,Ut,gt),pt.equals(J)===!1)t.clearColor(Tt,Ct,Ut,gt),pt.copy(J)},reset:function(){R=!1,it=null,pt.set(-1,0,0,0)}}}function i(){let R=!1,J=!1,it=null,pt=null,Tt=null;return{setReversed:function(Ct){if(J!==Ct){let Ut=e.get("EXT_clip_control");if(Ct)Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT);else Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);J=Ct;let gt=Tt;Tt=null,this.setClear(gt)}},getReversed:function(){return J},setTest:function(Ct){if(Ct)ut(t.DEPTH_TEST);else jt(t.DEPTH_TEST)},setMask:function(Ct){if(it!==Ct&&!R)t.depthMask(Ct),it=Ct},setFunc:function(Ct){if(J)Ct=kf[Ct];if(pt!==Ct){switch(Ct){case hf:t.depthFunc(t.NEVER);break;case uf:t.depthFunc(t.ALWAYS);break;case df:t.depthFunc(t.LESS);break;case Oc:t.depthFunc(t.LEQUAL);break;case ff:t.depthFunc(t.EQUAL);break;case pf:t.depthFunc(t.GEQUAL);break;case mf:t.depthFunc(t.GREATER);break;case gf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}pt=Ct}},setLocked:function(Ct){R=Ct},setClear:function(Ct){if(Tt!==Ct){if(Tt=Ct,J)Ct=1-Ct;t.clearDepth(Ct)}},reset:function(){R=!1,it=null,pt=null,Tt=null,J=!1}}}function s(){let R=!1,J=null,it=null,pt=null,Tt=null,Ct=null,Ut=null,gt=null,he=null;return{setTest:function(Wt){if(!R)if(Wt)ut(t.STENCIL_TEST);else jt(t.STENCIL_TEST)},setMask:function(Wt){if(J!==Wt&&!R)t.stencilMask(Wt),J=Wt},setFunc:function(Wt,Et,xe){if(it!==Wt||pt!==Et||Tt!==xe)t.stencilFunc(Wt,Et,xe),it=Wt,pt=Et,Tt=xe},setOp:function(Wt,Et,xe){if(Ct!==Wt||Ut!==Et||gt!==xe)t.stencilOp(Wt,Et,xe),Ct=Wt,Ut=Et,gt=xe},setLocked:function(Wt){R=Wt},setClear:function(Wt){if(he!==Wt)t.clearStencil(Wt),he=Wt},reset:function(){R=!1,J=null,it=null,pt=null,Tt=null,Ct=null,Ut=null,gt=null,he=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,d={},h={},u={},m=new WeakMap,g=[],b=null,p=!1,_=null,w=null,M=null,y=null,E=null,T=null,f=null,S=new me(0,0,0),P=0,N=!1,I=null,G=null,U=null,O=null,W=null,j=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,q=0,H=t.getParameter(t.VERSION);if(H.indexOf("WebGL")!==-1)q=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=q>=1;else if(H.indexOf("OpenGL ES")!==-1)q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=q>=2;let Z=null,Pt={},bt=t.getParameter(t.SCISSOR_BOX),Q=t.getParameter(t.VIEWPORT),at=new Ke().fromArray(bt),Nt=new Ke().fromArray(Q);function lt(R,J,it,pt){let Tt=new Uint8Array(4),Ct=t.createTexture();t.bindTexture(R,Ct),t.texParameteri(R,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(R,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ut=0;Ut<it;Ut++)if(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)t.texImage3D(J,0,t.RGBA,1,1,pt,0,t.RGBA,t.UNSIGNED_BYTE,Tt);else t.texImage2D(J+Ut,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Tt);return Ct}let ft={};ft[t.TEXTURE_2D]=lt(t.TEXTURE_2D,t.TEXTURE_2D,1),ft[t.TEXTURE_CUBE_MAP]=lt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[t.TEXTURE_2D_ARRAY]=lt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ft[t.TEXTURE_3D]=lt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(t.DEPTH_TEST),o.setFunc(Oc),Vt(!1),Ht(Dc),ut(t.CULL_FACE),Mt(zs);function ut(R){if(d[R]!==!0)t.enable(R),d[R]=!0}function jt(R){if(d[R]!==!1)t.disable(R),d[R]=!1}function zt(R,J){if(R===t.FRAMEBUFFER){if(u[t.DRAW_FRAMEBUFFER]===J&&u[t.READ_FRAMEBUFFER]===J)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,J),u[t.DRAW_FRAMEBUFFER]=J,u[t.READ_FRAMEBUFFER]=J,!0}if(u[R]===J)return!1;return t.bindFramebuffer(R,J),u[R]=J,!0}function Ot(R){if(R===t.FRAMEBUFFER)R=t.DRAW_FRAMEBUFFER;return u[R]||null}function $t(R,J){let it=g,pt=!1;if(R){if(it=m.get(J),it===void 0)it=[],m.set(J,it);let Tt=R.textures;if(it.length!==Tt.length||it[0]!==t.COLOR_ATTACHMENT0){for(let Ct=0,Ut=Tt.length;Ct<Ut;Ct++)it[Ct]=t.COLOR_ATTACHMENT0+Ct;it.length=Tt.length,pt=!0}}else if(it[0]!==t.BACK)it[0]=t.BACK,pt=!0;if(pt)t.drawBuffers(it)}function et(R){if(b!==R)return t.useProgram(R),b=R,!0;return!1}let ot={[Lr]:t.FUNC_ADD,[Wd]:t.FUNC_SUBTRACT,[Xd]:t.FUNC_REVERSE_SUBTRACT};ot[qd]=t.MIN,ot[Yd]=t.MAX;let dt={[$d]:t.ZERO,[Zd]:t.ONE,[Jd]:t.SRC_COLOR,[jd]:t.SRC_ALPHA,[rf]:t.SRC_ALPHA_SATURATE,[nf]:t.DST_COLOR,[tf]:t.DST_ALPHA,[Kd]:t.ONE_MINUS_SRC_COLOR,[Qd]:t.ONE_MINUS_SRC_ALPHA,[sf]:t.ONE_MINUS_DST_COLOR,[ef]:t.ONE_MINUS_DST_ALPHA,[of]:t.CONSTANT_COLOR,[af]:t.ONE_MINUS_CONSTANT_COLOR,[lf]:t.CONSTANT_ALPHA,[cf]:t.ONE_MINUS_CONSTANT_ALPHA};function Mt(R,J,it,pt,Tt,Ct,Ut,gt,he,Wt){if(R===zs){if(p===!0)jt(t.BLEND),p=!1;return}if(p===!1)ut(t.BLEND),p=!0;if(R!==Hd){if(R!==_||Wt!==N){if(w!==Lr||E!==Lr)t.blendEquation(t.FUNC_ADD),w=Lr,E=Lr;if(Wt)switch(R){case yo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Lc:t.blendFunc(t.ONE,t.ONE);break;case Nc:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Uc:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:te("WebGLState: Invalid blending: ",R);break}else switch(R){case yo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Lc:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Nc:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",R);break}M=null,y=null,T=null,f=null,S.set(0,0,0),P=0,_=R,N=Wt}return}if(Tt=Tt||J,Ct=Ct||it,Ut=Ut||pt,J!==w||Tt!==E)t.blendEquationSeparate(ot[J],ot[Tt]),w=J,E=Tt;if(it!==M||pt!==y||Ct!==T||Ut!==f)t.blendFuncSeparate(dt[it],dt[pt],dt[Ct],dt[Ut]),M=it,y=pt,T=Ct,f=Ut;if(gt.equals(S)===!1||he!==P)t.blendColor(gt.r,gt.g,gt.b,he),S.copy(gt),P=he;_=R,N=!1}function wt(R,J){R.side===li?jt(t.CULL_FACE):ut(t.CULL_FACE);let it=R.side===Dn;if(J)it=!it;Vt(it),R.blending===yo&&R.transparent===!1?Mt(zs):Mt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let pt=R.stencilWrite;if(a.setTest(pt),pt)a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);be(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ut(t.SAMPLE_ALPHA_TO_COVERAGE):jt(t.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(R){if(I!==R){if(R)t.frontFace(t.CW);else t.frontFace(t.CCW);I=R}}function Ht(R){if(R!==Gd){if(ut(t.CULL_FACE),R!==G)if(R===Dc)t.cullFace(t.BACK);else if(R===Vd)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else jt(t.CULL_FACE);G=R}function fe(R){if(R!==U){if(F)t.lineWidth(R);U=R}}function be(R,J,it){if(R){if(ut(t.POLYGON_OFFSET_FILL),O!==J||W!==it){if(O=J,W=it,o.getReversed())J=-J,it=-it;t.polygonOffset(J,it)}}else jt(t.POLYGON_OFFSET_FILL)}function Re(R){if(R)ut(t.SCISSOR_TEST);else jt(t.SCISSOR_TEST)}function L(R){if(R===void 0)R=t.TEXTURE0+j-1;if(Z!==R)t.activeTexture(R),Z=R}function mn(R,J,it){if(it===void 0)if(Z===null)it=t.TEXTURE0+j-1;else it=Z;let pt=Pt[it];if(pt===void 0)pt={type:void 0,texture:void 0},Pt[it]=pt;if(pt.type!==R||pt.texture!==J){if(Z!==it)t.activeTexture(it),Z=it;t.bindTexture(R,J||ft[R]),pt.type=R,pt.texture=J}}function ce(){let R=Pt[Z];if(R!==void 0&&R.type!==void 0)t.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function cn(){try{t.compressedTexImage2D(...arguments)}catch(R){te("WebGLState:",R)}}function xt(){try{t.compressedTexImage3D(...arguments)}catch(R){te("WebGLState:",R)}}function Ne(){try{t.texSubImage2D(...arguments)}catch(R){te("WebGLState:",R)}}function Qt(){try{t.texSubImage3D(...arguments)}catch(R){te("WebGLState:",R)}}function re(){try{t.compressedTexSubImage2D(...arguments)}catch(R){te("WebGLState:",R)}}function gn(){try{t.compressedTexSubImage3D(...arguments)}catch(R){te("WebGLState:",R)}}function A(){try{t.texStorage2D(...arguments)}catch(R){te("WebGLState:",R)}}function x(){try{t.texStorage3D(...arguments)}catch(R){te("WebGLState:",R)}}function B(){try{t.texImage2D(...arguments)}catch(R){te("WebGLState:",R)}}function st(){try{t.texImage3D(...arguments)}catch(R){te("WebGLState:",R)}}function nt(R){if(h[R]!==void 0)return h[R];else return t.getParameter(R)}function mt(R,J){if(h[R]!==J)t.pixelStorei(R,J),h[R]=J}function vt(R){if(at.equals(R)===!1)t.scissor(R.x,R.y,R.z,R.w),at.copy(R)}function Y(R){if(Nt.equals(R)===!1)t.viewport(R.x,R.y,R.z,R.w),Nt.copy(R)}function tt(R,J){let it=c.get(J);if(it===void 0)it=new WeakMap,c.set(J,it);let pt=it.get(R);if(pt===void 0)pt=t.getUniformBlockIndex(J,R.name),t.uniformBlockBinding(J,pt,pt),it.set(R,pt)}function _t(R,J,it){let Tt=c.get(J).get(R);if(l[Tt]!==it)t.bindBufferBase(t.UNIFORM_BUFFER,Tt,it),l[Tt]=it}function Zt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},h={},Z=null,Pt={},u={},l={},m=new WeakMap,g=[],b=null,p=!1,_=null,w=null,M=null,y=null,E=null,T=null,f=null,S=new me(0,0,0),P=0,N=!1,I=null,G=null,U=null,O=null,W=null,at.set(0,0,t.canvas.width,t.canvas.height),Nt.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:jt,bindFramebuffer:zt,getBoundFramebuffer:Ot,drawBuffers:$t,useProgram:et,setBlending:Mt,setMaterial:wt,setFlipSided:Vt,setCullFace:Ht,setLineWidth:fe,setPolygonOffset:be,setScissorTest:Re,activeTexture:L,bindTexture:mn,unbindTexture:ce,compressedTexImage2D:cn,compressedTexImage3D:xt,texImage2D:B,texImage3D:st,pixelStorei:mt,getParameter:nt,updateUBOMapping:tt,uniformBlockBinding:_t,texStorage2D:A,texStorage3D:x,texSubImage2D:Ne,texSubImage3D:Qt,compressedTexSubImage2D:re,compressedTexSubImage3D:gn,scissor:vt,viewport:Y,reset:Zt}}function ly(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,d=new WeakMap,h=new Set,u,m=new WeakMap,g=new Set,b=new FinalizationRegistry((A)=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function _(A,x){return p?new OffscreenCanvas(A,x):mo("canvas")}function w(A,x,B){let st=1,nt=gn(A);if(nt.width>B||nt.height>B)st=B/Math.max(nt.width,nt.height);if(st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let mt=Math.floor(st*nt.width),vt=Math.floor(st*nt.height);if(u===void 0)u=_(mt,vt);let Y=x?_(mt,vt):u;return Y.width=mt,Y.height=vt,Y.getContext("2d").drawImage(A,0,0,mt,vt),ee("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+mt+"x"+vt+")."),Y}else{if("data"in A)ee("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+").");return A}return A}function M(A){if(A.type===Ni&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function y(A){t.generateMipmap(A)}function E(A){if(A.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function T(A,x,B,st,nt,mt=!1){if(A!==null){if(t[A]!==void 0)return t[A];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let vt;if(st){if(vt=e.get("EXT_texture_norm16"),!vt)ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Y=x;if(x===t.RED){if(B===t.FLOAT)Y=t.R32F;if(B===t.HALF_FLOAT)Y=t.R16F;if(B===t.UNSIGNED_BYTE)Y=t.R8;if(B===t.UNSIGNED_SHORT&&vt)Y=vt.R16_EXT;if(B===t.SHORT&&vt)Y=vt.R16_SNORM_EXT}if(x===t.RED_INTEGER){if(B===t.UNSIGNED_BYTE)Y=t.R8UI;if(B===t.UNSIGNED_SHORT)Y=t.R16UI;if(B===t.UNSIGNED_INT)Y=t.R32UI;if(B===t.BYTE)Y=t.R8I;if(B===t.SHORT)Y=t.R16I;if(B===t.INT)Y=t.R32I}if(x===t.RG){if(B===t.FLOAT)Y=t.RG32F;if(B===t.HALF_FLOAT)Y=t.RG16F;if(B===t.UNSIGNED_BYTE)Y=t.RG8;if(B===t.UNSIGNED_SHORT&&vt)Y=vt.RG16_EXT;if(B===t.SHORT&&vt)Y=vt.RG16_SNORM_EXT}if(x===t.RG_INTEGER){if(B===t.UNSIGNED_BYTE)Y=t.RG8UI;if(B===t.UNSIGNED_SHORT)Y=t.RG16UI;if(B===t.UNSIGNED_INT)Y=t.RG32UI;if(B===t.BYTE)Y=t.RG8I;if(B===t.SHORT)Y=t.RG16I;if(B===t.INT)Y=t.RG32I}if(x===t.RGB_INTEGER){if(B===t.UNSIGNED_BYTE)Y=t.RGB8UI;if(B===t.UNSIGNED_SHORT)Y=t.RGB16UI;if(B===t.UNSIGNED_INT)Y=t.RGB32UI;if(B===t.BYTE)Y=t.RGB8I;if(B===t.SHORT)Y=t.RGB16I;if(B===t.INT)Y=t.RGB32I}if(x===t.RGBA_INTEGER){if(B===t.UNSIGNED_BYTE)Y=t.RGBA8UI;if(B===t.UNSIGNED_SHORT)Y=t.RGBA16UI;if(B===t.UNSIGNED_INT)Y=t.RGBA32UI;if(B===t.BYTE)Y=t.RGBA8I;if(B===t.SHORT)Y=t.RGBA16I;if(B===t.INT)Y=t.RGBA32I}if(x===t.RGB){if(B===t.UNSIGNED_SHORT&&vt)Y=vt.RGB16_EXT;if(B===t.SHORT&&vt)Y=vt.RGB16_SNORM_EXT;if(B===t.UNSIGNED_INT_5_9_9_9_REV)Y=t.RGB9_E5;if(B===t.UNSIGNED_INT_10F_11F_11F_REV)Y=t.R11F_G11F_B10F}if(x===t.RGBA){let tt=mt?Rh:we.getTransfer(nt);if(B===t.FLOAT)Y=t.RGBA32F;if(B===t.HALF_FLOAT)Y=t.RGBA16F;if(B===t.UNSIGNED_BYTE)Y=tt===qe?t.SRGB8_ALPHA8:t.RGBA8;if(B===t.UNSIGNED_SHORT&&vt)Y=vt.RGBA16_EXT;if(B===t.SHORT&&vt)Y=vt.RGBA16_SNORM_EXT;if(B===t.UNSIGNED_SHORT_4_4_4_4)Y=t.RGBA4;if(B===t.UNSIGNED_SHORT_5_5_5_1)Y=t.RGB5_A1}if(Y===t.R16F||Y===t.R32F||Y===t.RG16F||Y===t.RG32F||Y===t.RGBA16F||Y===t.RGBA32F)e.get("EXT_color_buffer_float");return Y}function f(A,x){let B;if(A){if(x===null||x===us||x===Vs)B=t.DEPTH24_STENCIL8;else if(x===Ni)B=t.DEPTH32F_STENCIL8;else if(x===To)B=t.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(x===null||x===us||x===Vs)B=t.DEPTH_COMPONENT24;else if(x===Ni)B=t.DEPTH_COMPONENT32F;else if(x===To)B=t.DEPTH_COMPONENT16;return B}function S(A,x){if(M(A)===!0||A.isFramebufferTexture&&A.minFilter!==Qn&&A.minFilter!==ci)return Math.log2(Math.max(x.width,x.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return x.mipmaps.length;else return 1}function P(A){let x=new WeakRef(A);i.get(A).__ref=x,g.add(x),b.register(A,x,x)}function N(A){let x=i.get(A).__ref;if(x===void 0)return;g.delete(x),b.unregister(x)}function I(A){U(A.target)}function G(A){O(A.target)}function U(A){if(A.removeEventListener("dispose",I),N(A),j(A),A.isVideoTexture)d.delete(A);if(A.isHTMLTexture)h.delete(A)}function O(A){A.removeEventListener("dispose",G),N(A),q(A)}function W(){for(let A of g){let x=A.deref();if(x===void 0)continue;if(x.isRenderTarget===!0)O(x);else U(x)}g.clear(),h.clear()}function j(A){let x=i.get(A);if(x.__webglInit===void 0)return;let B=A.source,st=m.get(B);if(st){let nt=st[x.__cacheKey];if(nt.usedTimes--,nt.usedTimes===0)F(A);if(Object.keys(st).length===0)m.delete(B)}i.remove(A)}function F(A){let x=i.get(A);t.deleteTexture(x.__webglTexture);let B=A.source,st=m.get(B);delete st[x.__cacheKey],o.memory.textures--}function q(A){let x=i.get(A);if(x.__depthDisposeCallback)x.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A)U(B);if(A.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(x.__webglFramebuffer[nt]))for(let mt=0;mt<x.__webglFramebuffer[nt].length;mt++)t.deleteFramebuffer(x.__webglFramebuffer[nt][mt]);else t.deleteFramebuffer(x.__webglFramebuffer[nt]);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer[nt])}else{if(Array.isArray(x.__webglFramebuffer))for(let nt=0;nt<x.__webglFramebuffer.length;nt++)t.deleteFramebuffer(x.__webglFramebuffer[nt]);else t.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer);if(x.__webglMultisampledFramebuffer)t.deleteFramebuffer(x.__webglMultisampledFramebuffer);if(x.__webglColorRenderbuffer){for(let nt=0;nt<x.__webglColorRenderbuffer.length;nt++)if(x.__webglColorRenderbuffer[nt])t.deleteRenderbuffer(x.__webglColorRenderbuffer[nt])}if(x.__webglDepthRenderbuffer)t.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let st=A.textures;for(let nt=0,mt=st.length;nt<mt;nt++){let vt=i.get(st[nt]);if(vt.__webglTexture)t.deleteTexture(vt.__webglTexture),o.memory.textures--;i.remove(st[nt])}i.remove(A)}let H=0;function Z(){H=0}function Pt(){return H}function bt(A){H=A}function Q(){let A=H;if(A>=s.maxTextures)ee("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return H+=1,A}function at(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function Nt(A,x){let B=i.get(A);if(A.isVideoTexture)Qt(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let st=A.image;if(st===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(B,A,x);return}}else if(A.isExternalTexture)B.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+x)}function lt(A,x){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Mt(B,A,x);return}else if(A.isExternalTexture)B.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+x)}function ft(A,x){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Mt(B,A,x);return}n.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+x)}function ut(A,x){let B=i.get(A);if(A.version>0&&B.__version!==A.version){wt(B,A,x);return}n.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+x)}let jt={[vf]:t.REPEAT,[Pa]:t.CLAMP_TO_EDGE,[yf]:t.MIRRORED_REPEAT},zt={[Qn]:t.NEAREST,[Ia]:t.NEAREST_MIPMAP_NEAREST,[Hc]:t.NEAREST_MIPMAP_LINEAR,[ci]:t.LINEAR,[Sf]:t.LINEAR_MIPMAP_NEAREST,[Nr]:t.LINEAR_MIPMAP_LINEAR},Ot={[If]:t.NEVER,[Ih]:t.ALWAYS,[Df]:t.LESS,[Ch]:t.LEQUAL,[Lf]:t.EQUAL,[Ph]:t.GEQUAL,[Nf]:t.GREATER,[Uf]:t.NOTEQUAL};function $t(A,x){let{magFilter:B,minFilter:st}=x;if(x.type===Ni&&x.format!==Hs&&x.format!==Qi&&e.has("OES_texture_float_linear")===!1){if(B!==Qn||st!==Qn&&st!==Ia)Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");B=Qn,st=st!==Qn&&st!==ci&&x.mipmaps.length>0?Ia:Qn}if(t.texParameteri(A,t.TEXTURE_WRAP_S,jt[x.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,jt[x.wrapT]),A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)t.texParameteri(A,t.TEXTURE_WRAP_R,jt[x.wrapR]);if(t.texParameteri(A,t.TEXTURE_MAG_FILTER,zt[B]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,zt[st]),x.compareFunction)t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,Ot[x.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Qn)return;if(x.minFilter!==Hc&&x.minFilter!==Nr)return;if(x.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let nt=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function et(A,x){let B=!1;if(A.__webglInit===void 0)A.__webglInit=!0,x.addEventListener("dispose",I),P(x);let st=x.source,nt=m.get(st);if(nt===void 0)nt={},m.set(st,nt);let mt=at(x);if(mt!==A.__cacheKey){if(nt[mt]===void 0)nt[mt]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,B=!0;nt[mt].usedTimes++;let vt=nt[A.__cacheKey];if(vt!==void 0){if(nt[A.__cacheKey].usedTimes--,vt.usedTimes===0)F(x)}A.__cacheKey=mt,A.__webglTexture=nt[mt].texture}return B}function ot(A,x,B){return Math.floor(Math.floor(A/B)/x)}function dt(A,x,B,st){let mt=A.updateRanges;if(mt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,x.width,x.height,B,st,x.data);else{mt.sort((Zt,R)=>Zt.start-R.start);let vt=0;for(let Zt=1;Zt<mt.length;Zt++){let R=mt[vt],J=mt[Zt],it=R.start+R.count,pt=ot(J.start,x.width,4),Tt=ot(R.start,x.width,4);if(J.start<=it+1&&pt===Tt&&ot(J.start+J.count-1,x.width,4)===pt)R.count=Math.max(R.count,J.start+J.count-R.start);else++vt,mt[vt]=J}mt.length=vt+1;let Y=n.getParameter(t.UNPACK_ROW_LENGTH),tt=n.getParameter(t.UNPACK_SKIP_PIXELS),_t=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,x.width);for(let Zt=0,R=mt.length;Zt<R;Zt++){let J=mt[Zt],it=Math.floor(J.start/4),pt=Math.ceil(J.count/4),Tt=it%x.width,Ct=Math.floor(it/x.width),Ut=pt,gt=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Tt),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ct),n.texSubImage2D(t.TEXTURE_2D,0,Tt,Ct,Ut,1,B,st,x.data)}A.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Y),n.pixelStorei(t.UNPACK_SKIP_PIXELS,tt),n.pixelStorei(t.UNPACK_SKIP_ROWS,_t)}}function Mt(A,x,B){let st=t.TEXTURE_2D;if(x.isDataArrayTexture||x.isCompressedArrayTexture)st=t.TEXTURE_2D_ARRAY;if(x.isData3DTexture)st=t.TEXTURE_3D;let nt=et(A,x),mt=x.source;n.bindTexture(st,A.__webglTexture,t.TEXTURE0+B);let vt=i.get(mt);if(mt.version!==vt.__version||nt===!0){if(n.activeTexture(t.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let gt=we.getPrimaries(we.workingColorSpace),he=x.colorSpace===Xs?null:we.getPrimaries(x.colorSpace),Wt=x.colorSpace===Xs||gt===he?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment);let tt=w(x.image,!1,s.maxTextureSize);tt=re(x,tt);let _t=r.convert(x.format,x.colorSpace),Zt=r.convert(x.type),R=T(x.internalFormat,_t,Zt,x.normalized,x.colorSpace,x.isVideoTexture);$t(st,x);let J,it=x.mipmaps,pt=x.isVideoTexture!==!0,Tt=vt.__version===void 0||nt===!0,Ct=mt.dataReady,Ut=S(x,tt);if(x.isDepthTexture){if(R=f(x.format===Qi,x.type),Tt)if(pt)n.texStorage2D(t.TEXTURE_2D,1,R,tt.width,tt.height);else n.texImage2D(t.TEXTURE_2D,0,R,tt.width,tt.height,0,_t,Zt,null)}else if(x.isDataTexture)if(it.length>0){if(pt&&Tt)n.texStorage2D(t.TEXTURE_2D,Ut,R,it[0].width,it[0].height);for(let gt=0,he=it.length;gt<he;gt++)if(J=it[gt],pt){if(Ct)n.texSubImage2D(t.TEXTURE_2D,gt,0,0,J.width,J.height,_t,Zt,J.data)}else n.texImage2D(t.TEXTURE_2D,gt,R,J.width,J.height,0,_t,Zt,J.data);x.generateMipmaps=!1}else if(pt){if(Tt)n.texStorage2D(t.TEXTURE_2D,Ut,R,tt.width,tt.height);if(Ct)dt(x,tt,_t,Zt)}else n.texImage2D(t.TEXTURE_2D,0,R,tt.width,tt.height,0,_t,Zt,tt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){if(pt&&Tt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ut,R,it[0].width,it[0].height,tt.depth);for(let gt=0,he=it.length;gt<he;gt++)if(J=it[gt],x.format!==ji)if(_t!==null)if(pt){if(Ct)if(x.layerUpdates.size>0){let Wt=cu(J.width,J.height,x.format,x.type);for(let Et of x.layerUpdates){let xe=J.data.subarray(Et*Wt/J.data.BYTES_PER_ELEMENT,(Et+1)*Wt/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,gt,0,0,Et,J.width,J.height,1,_t,xe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,gt,0,0,0,J.width,J.height,tt.depth,_t,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,gt,R,J.width,J.height,tt.depth,0,J.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(Ct)n.texSubImage3D(t.TEXTURE_2D_ARRAY,gt,0,0,0,J.width,J.height,tt.depth,_t,Zt,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,gt,R,J.width,J.height,tt.depth,0,_t,Zt,J.data);if(x.layerUpdates.size>0)x.clearLayerUpdates()}else{if(pt&&Tt)n.texStorage2D(t.TEXTURE_2D,Ut,R,it[0].width,it[0].height);for(let gt=0,he=it.length;gt<he;gt++)if(J=it[gt],x.format!==ji)if(_t!==null)if(pt){if(Ct)n.compressedTexSubImage2D(t.TEXTURE_2D,gt,0,0,J.width,J.height,_t,J.data)}else n.compressedTexImage2D(t.TEXTURE_2D,gt,R,J.width,J.height,0,J.data);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(Ct)n.texSubImage2D(t.TEXTURE_2D,gt,0,0,J.width,J.height,_t,Zt,J.data)}else n.texImage2D(t.TEXTURE_2D,gt,R,J.width,J.height,0,_t,Zt,J.data)}else if(x.isDataArrayTexture)if(pt){if(Tt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ut,R,tt.width,tt.height,tt.depth);if(Ct)if(x.layerUpdates.size>0){let gt=cu(tt.width,tt.height,x.format,x.type);for(let he of x.layerUpdates){let Wt=tt.data.subarray(he*gt/tt.data.BYTES_PER_ELEMENT,(he+1)*gt/tt.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,he,tt.width,tt.height,1,_t,Zt,Wt)}x.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,_t,Zt,tt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,R,tt.width,tt.height,tt.depth,0,_t,Zt,tt.data);else if(x.isData3DTexture)if(pt){if(Tt)n.texStorage3D(t.TEXTURE_3D,Ut,R,tt.width,tt.height,tt.depth);if(Ct)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,_t,Zt,tt.data)}else n.texImage3D(t.TEXTURE_3D,0,R,tt.width,tt.height,tt.depth,0,_t,Zt,tt.data);else if(x.isFramebufferTexture){if(Tt)if(pt)n.texStorage2D(t.TEXTURE_2D,Ut,R,tt.width,tt.height);else{let gt=tt.width,he=tt.height;for(let Wt=0;Wt<Ut;Wt++)n.texImage2D(t.TEXTURE_2D,Wt,R,gt,he,0,_t,Zt,null),gt>>=1,he>>=1}}else if(x.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let gt=t.canvas;if(gt.getAttribute("content")!=="drawable")gt.setAttribute("content","drawable");if(!tt.hasAttribute("drawable"))tt.setAttribute("drawable","");if(tt.parentNode!==gt){gt.appendChild(tt),h.add(x),gt.onpaint=(xe)=>{let un=xe.changedElements;for(let ri of h)if(un.includes(ri.image))ri.needsUpdate=!0},gt.requestPaint();return}let he;try{he=gt.getElementImageDefaultSize(tt)}catch(xe){if(xe.name!=="InvalidStateError")throw xe;gt.requestPaint();return}let Wt=Math.ceil(he.width),Et=Math.ceil(he.height);if(Wt===0||Et===0)return;if(Tt||A.__width!==Wt||A.__height!==Et)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Wt,Et,0,t.RGBA,t.UNSIGNED_BYTE,null),A.__width=Wt,A.__height=Et;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,tt,{width:Wt,height:Et}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(it.length>0){if(pt&&Tt){let gt=gn(it[0]);n.texStorage2D(t.TEXTURE_2D,Ut,R,gt.width,gt.height)}for(let gt=0,he=it.length;gt<he;gt++)if(J=it[gt],pt){if(Ct)n.texSubImage2D(t.TEXTURE_2D,gt,0,0,_t,Zt,J)}else n.texImage2D(t.TEXTURE_2D,gt,R,_t,Zt,J);x.generateMipmaps=!1}else if(pt){if(Tt){let gt=gn(tt);n.texStorage2D(t.TEXTURE_2D,Ut,R,gt.width,gt.height)}if(Ct)n.texSubImage2D(t.TEXTURE_2D,0,0,0,_t,Zt,tt)}else n.texImage2D(t.TEXTURE_2D,0,R,_t,Zt,tt);if(M(x)&&x.mipmapsAutoUpdate===!0)y(st);if(vt.__version=mt.version,x.onUpdate)x.onUpdate(x)}A.__version=x.version}function wt(A,x,B){if(x.image.length!==6)return;let st=et(A,x),nt=x.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+B);let mt=i.get(nt);if(nt.version!==mt.__version||st===!0){n.activeTexture(t.TEXTURE0+B);let vt=we.getPrimaries(we.workingColorSpace),Y=x.colorSpace===Xs?null:we.getPrimaries(x.colorSpace),tt=x.colorSpace===Xs||vt===Y?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let _t=x.isCompressedTexture||x.image[0].isCompressedTexture,Zt=x.image[0]&&x.image[0].isDataTexture,R=[];for(let Et=0;Et<6;Et++){if(!_t&&!Zt)R[Et]=w(x.image[Et],!0,s.maxCubemapSize);else R[Et]=Zt?x.image[Et].image:x.image[Et];R[Et]=re(x,R[Et])}let J=R[0],it=r.convert(x.format,x.colorSpace),pt=r.convert(x.type),Tt=T(x.internalFormat,it,pt,x.normalized,x.colorSpace),Ct=x.isVideoTexture!==!0,Ut=mt.__version===void 0||st===!0,gt=nt.dataReady,he=S(x,J);$t(t.TEXTURE_CUBE_MAP,x);let Wt;if(x.isDepthTexture){if(Tt=f(x.format===Qi,x.type),Ut)if(Ct)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Tt,J.width,J.height);else for(let Et=0;Et<6;Et++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,J.width,J.height,0,it,pt,null)}else if(_t){if(Ct&&Ut)n.texStorage2D(t.TEXTURE_CUBE_MAP,he,Tt,J.width,J.height);for(let Et=0;Et<6;Et++){Wt=R[Et].mipmaps;for(let xe=0;xe<Wt.length;xe++){let un=Wt[xe];if(x.format!==ji)if(it!==null)if(Ct){if(gt)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,xe,0,0,un.width,un.height,it,un.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,xe,Tt,un.width,un.height,0,un.data);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ct){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,xe,0,0,un.width,un.height,it,pt,un.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,xe,Tt,un.width,un.height,0,it,pt,un.data)}}}else{if(Wt=x.mipmaps,Ct&&Ut){if(Wt.length>0)he++;let Et=gn(R[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,he,Tt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Zt){if(Ct){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,R[Et].width,R[Et].height,it,pt,R[Et].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,R[Et].width,R[Et].height,0,it,pt,R[Et].data);for(let xe=0;xe<Wt.length;xe++){let ri=Wt[xe].image[Et].image;if(Ct){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,xe+1,0,0,ri.width,ri.height,it,pt,ri.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,xe+1,Tt,ri.width,ri.height,0,it,pt,ri.data)}}else{if(Ct){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,it,pt,R[Et])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,it,pt,R[Et]);for(let xe=0;xe<Wt.length;xe++){let un=Wt[xe];if(Ct){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,xe+1,0,0,it,pt,un.image[Et])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,xe+1,Tt,it,pt,un.image[Et])}}}if(M(x)&&x.mipmapsAutoUpdate===!0)y(t.TEXTURE_CUBE_MAP);if(mt.__version=nt.version,x.onUpdate)x.onUpdate(x)}A.__version=x.version}function Vt(A,x,B,st,nt,mt){let vt=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),tt=T(B.internalFormat,vt,Y,B.normalized,B.colorSpace),_t=i.get(x),Zt=i.get(B);if(Zt.__renderTarget=x,!_t.__hasExternalTextures){let R=Math.max(1,x.width>>mt),J=Math.max(1,x.height>>mt);if(nt===t.TEXTURE_3D||nt===t.TEXTURE_2D_ARRAY)n.texImage3D(nt,mt,tt,R,J,x.depth,0,vt,Y,null);else n.texImage2D(nt,mt,tt,R,J,0,vt,Y,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,A),Ne(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,st,nt,Zt.__webglTexture,0,xt(x));else if(nt===t.TEXTURE_2D||nt>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,st,nt,Zt.__webglTexture,mt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ht(A,x,B){if(t.bindRenderbuffer(t.RENDERBUFFER,A),x.depthBuffer){let st=x.depthTexture,nt=st&&st.isDepthTexture?st.type:null,mt=f(x.stencilBuffer,nt),vt=x.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(Ne(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,xt(x),mt,x.width,x.height);else if(B)t.renderbufferStorageMultisample(t.RENDERBUFFER,xt(x),mt,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,mt,x.width,x.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,vt,t.RENDERBUFFER,A)}else{let st=x.textures;for(let nt=0;nt<st.length;nt++){let mt=st[nt],vt=r.convert(mt.format,mt.colorSpace),Y=r.convert(mt.type),tt=T(mt.internalFormat,vt,Y,mt.normalized,mt.colorSpace);if(Ne(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,xt(x),tt,x.width,x.height);else if(B)t.renderbufferStorageMultisample(t.RENDERBUFFER,xt(x),tt,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,tt,x.width,x.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function fe(A,x,B){let st=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(x.depthTexture);nt.__renderTarget=x;let mt=st?x.depthTexture.image[0]:x.depthTexture.image;if(!nt.__webglTexture||mt.width!==x.width||mt.height!==x.height)mt.width=x.width,mt.height=x.height,x.depthTexture.needsUpdate=!0;if(st)ut(x.depthTexture,0);else Nt(x.depthTexture,0);let vt=nt.__webglTexture,Y=xt(x),tt=st?t.TEXTURE_CUBE_MAP_POSITIVE_X+B:t.TEXTURE_2D,_t=x.depthTexture.format===Qi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(x.depthTexture.format===Hs)if(Ne(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_t,tt,vt,0,Y);else t.framebufferTexture2D(t.FRAMEBUFFER,_t,tt,vt,0);else if(x.depthTexture.format===Qi)if(Ne(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_t,tt,vt,0,Y);else t.framebufferTexture2D(t.FRAMEBUFFER,_t,tt,vt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function be(A){let x=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let st=A.depthTexture;if(x.__depthDisposeCallback)x.__depthDisposeCallback();if(st){let nt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),x.__depthDisposeCallback=nt}x.__boundDepthTexture=st}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let st=0;st<6;st++)fe(x.__webglFramebuffer[st],A,st);else if(A.texture.mipmaps.length>0)fe(x.__webglFramebuffer[0],A,0);else fe(x.__webglFramebuffer,A,0);else if(B){x.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[st]),x.__webglDepthbuffer[st]===void 0)x.__webglDepthbuffer[st]=t.createRenderbuffer(),Ht(x.__webglDepthbuffer[st],A,!1);else{let nt=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,mt=x.__webglDepthbuffer[st];t.bindRenderbuffer(t.RENDERBUFFER,mt),t.framebufferRenderbuffer(t.FRAMEBUFFER,nt,t.RENDERBUFFER,mt)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer);if(x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=t.createRenderbuffer(),Ht(x.__webglDepthbuffer,A,!1);else{let nt=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,mt=x.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,mt),t.framebufferRenderbuffer(t.FRAMEBUFFER,nt,t.RENDERBUFFER,mt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Re(A,x,B){let st=i.get(A);if(x!==void 0)Vt(st.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(B!==void 0)be(A)}function L(A){let x=A.texture,B=i.get(A),st=i.get(x);A.addEventListener("dispose",G),P(A);let nt=A.textures,mt=A.isWebGLCubeRenderTarget===!0,vt=nt.length>1;if(!vt){if(st.__webglTexture===void 0)st.__webglTexture=t.createTexture();st.__version=x.version,o.memory.textures++}if(mt){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let tt=0;tt<x.mipmaps.length;tt++)B.__webglFramebuffer[Y][tt]=t.createFramebuffer()}else B.__webglFramebuffer[Y]=t.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)B.__webglFramebuffer[Y]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(vt)for(let Y=0,tt=nt.length;Y<tt;Y++){let _t=i.get(nt[Y]);if(_t.__webglTexture===void 0)_t.__webglTexture=t.createTexture(),o.memory.textures++}if(A.samples>0&&Ne(A)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<nt.length;Y++){let tt=nt[Y];B.__webglColorRenderbuffer[Y]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let _t=r.convert(tt.format,tt.colorSpace),Zt=r.convert(tt.type),R=T(tt.internalFormat,_t,Zt,tt.normalized,tt.colorSpace,A.isXRRenderTarget===!0),J=xt(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,R,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer)B.__webglDepthRenderbuffer=t.createRenderbuffer(),Ht(B.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(mt){n.bindTexture(t.TEXTURE_CUBE_MAP,st.__webglTexture),$t(t.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let tt=0;tt<x.mipmaps.length;tt++)Vt(B.__webglFramebuffer[Y][tt],A,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,tt);else Vt(B.__webglFramebuffer[Y],A,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);if(M(x))y(t.TEXTURE_CUBE_MAP);else if(x.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}else if(vt){for(let Y=0,tt=nt.length;Y<tt;Y++){let _t=nt[Y],Zt=i.get(_t),R=t.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)R=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(R,Zt.__webglTexture),$t(R,_t),Vt(B.__webglFramebuffer,A,_t,t.COLOR_ATTACHMENT0+Y,R,0),M(_t))y(R)}n.unbindTexture()}else{let Y=t.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)Y=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(Y,st.__webglTexture),$t(Y,x),x.mipmaps.length>0)for(let tt=0;tt<x.mipmaps.length;tt++)Vt(B.__webglFramebuffer[tt],A,x,t.COLOR_ATTACHMENT0,Y,tt);else Vt(B.__webglFramebuffer,A,x,t.COLOR_ATTACHMENT0,Y,0);if(M(x))y(Y);else if(x.mipmaps.length>0)t.texParameteri(Y,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)be(A)}function mn(A){let x=A.textures;for(let B=0,st=x.length;B<st;B++){let nt=x[B];if(M(nt)&&nt.mipmapsAutoUpdate===!0){let mt=E(A),vt=i.get(nt).__webglTexture;n.bindTexture(mt,vt),y(mt),n.unbindTexture()}}}let ce=[];function cn(A){if(A.samples>0){if(Ne(A)===!1){let{textures:x,width:B,height:st}=A,nt=t.COLOR_BUFFER_BIT,mt=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,vt=i.get(A),Y=x.length>1;if(Y)for(let _t=0;_t<x.length;_t++)n.bindFramebuffer(t.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,vt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let _t=0;_t<x.length;_t++){if(A.resolveDepthBuffer){if(A.depthBuffer)nt|=t.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)nt|=t.STENCIL_BUFFER_BIT}if(Y){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Zt=i.get(x[_t]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Zt,0)}if(t.blitFramebuffer(0,0,B,st,0,0,B,st,nt,t.NEAREST),l===!0){if(ce.length=0,ce.push(t.COLOR_ATTACHMENT0+_t),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)ce.push(mt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ce)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Y)for(let _t=0;_t<x.length;_t++){n.bindFramebuffer(t.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Zt=i.get(x[_t]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,vt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.TEXTURE_2D,Zt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let x=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[x])}}}function xt(A){return Math.min(s.maxSamples,A.samples)}function Ne(A){let x=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Qt(A){let x=o.render.frame;if(d.get(A)!==x)d.set(A,x),A.update()}function re(A,x){let{colorSpace:B,format:st,type:nt}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return x;if(B!==Ah&&B!==Xs)if(we.getTransfer(B)===qe){if(st!==ji||nt!==yi)ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else te("WebGLTextures: Unsupported texture color space:",B);return x}function gn(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=Q,this.resetTextureUnits=Z,this.getTextureUnits=Pt,this.setTextureUnits=bt,this.setTexture2D=Nt,this.setTexture2DArray=lt,this.setTexture3D=ft,this.setTextureCube=ut,this.rebindTextures=Re,this.setupRenderTarget=L,this.updateRenderTargetMipmap=mn,this.updateMultisampleRenderTarget=cn,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=Ne,this.dispose=W}function cy(t,e){function n(i,s=Xs){let r,o=we.getTransfer(s);if(i===yi)return t.UNSIGNED_BYTE;if(i===Xc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===qc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Tf)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Ef)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mf)return t.BYTE;if(i===wf)return t.SHORT;if(i===To)return t.UNSIGNED_SHORT;if(i===Wc)return t.INT;if(i===us)return t.UNSIGNED_INT;if(i===Ni)return t.FLOAT;if(i===Ui)return t.HALF_FLOAT;if(i===Af)return t.ALPHA;if(i===Rf)return t.RGB;if(i===ji)return t.RGBA;if(i===Hs)return t.DEPTH_COMPONENT;if(i===Qi)return t.DEPTH_STENCIL;if(i===Cf)return t.RED;if(i===Yc)return t.RED_INTEGER;if(i===Ws)return t.RG;if(i===$c)return t.RG_INTEGER;if(i===Zc)return t.RGBA_INTEGER;if(i===Da||i===La||i===Na||i===Ua)if(o===qe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jc||i===Kc||i===jc||i===Qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===th||i===eh||i===nh||i===ih||i===sh||i===Oa||i===rh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===th||i===eh)return o===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ih)return r.COMPRESSED_R11_EAC;if(i===sh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Oa)return r.COMPRESSED_RG11_EAC;if(i===rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oh||i===ah||i===lh||i===ch||i===hh||i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===_h||i===bh||i===xh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ah)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ch)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ph)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_h)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vh||i===yh||i===Sh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===vh)return o===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mh||i===wh||i===Fa||i===Th)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Vs)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uy=`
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

}`;class Bp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Za(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new es({vertexShader:hy,fragmentShader:uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rn(new Hn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kp extends Oi{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,d=null,h=null,u=null,m=null,g=typeof XRWebGLBinding<"u",b=new Bp,p={},_=e.getContextAttributes(),w=null,M=null,y=[],E=[],T=new ht,f=null,S=null,P=new In;P.viewport=new Ke;let N=new In;N.viewport=new Ke;let I=[P,N],G=new ou,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let at=y[Q];if(at===void 0)at=new Ro,y[Q]=at;return at.getTargetRaySpace()},this.getControllerGrip=function(Q){let at=y[Q];if(at===void 0)at=new Ro,y[Q]=at;return at.getGripSpace()},this.getHand=function(Q){let at=y[Q];if(at===void 0)at=new Ro,y[Q]=at;return at.getHandSpace()};function W(Q){let at=E.indexOf(Q.inputSource);if(at===-1)return;let Nt=y[at];if(Nt!==void 0)Nt.update(Q.inputSource,Q.frame,l||r),Nt.dispatchEvent({type:Q.type,data:Q.inputSource})}function j(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",F);for(let Q=0;Q<y.length;Q++){let at=E[Q];if(at===null)continue;E[Q]=null,y[Q].disconnect(at)}U=null,O=null,b.reset();for(let Q in p)delete p[Q];if(t.setRenderTarget(w),u=null,h=null,d=null,i=null,M=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(f),t.setSize(T.width,T.height,!1),S!==null){let Q=S.camera;Q.fov=S.fov,Q.zoom=S.zoom,Q.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){if(s=Q,n.isPresenting===!0)ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){if(o=Q,n.isPresenting===!0)ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){if(d===null&&g)d=new XRWebGLBinding(i,e);return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",j),i.addEventListener("inputsourceschange",F),_.xrCompatible!==!0)await e.makeXRCompatible();if(f=t.getPixelRatio(),t.getSize(T),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Nt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,Nt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new hi(u.framebufferWidth,u.framebufferHeight,{format:ji,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Nt=null,lt=null,ft=null;if(_.depth)ft=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Nt=_.stencil?Qi:Hs,lt=_.stencil?Vs:us;let ut={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(ut),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new hi(h.textureWidth,h.textureHeight,{format:ji,type:yi,depthTexture:new fs(h.textureWidth,h.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,Nt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),bt.setContext(i),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function F(Q){for(let at=0;at<Q.removed.length;at++){let Nt=Q.removed[at],lt=E.indexOf(Nt);if(lt>=0)E[lt]=null,y[lt].disconnect(Nt)}for(let at=0;at<Q.added.length;at++){let Nt=Q.added[at],lt=E.indexOf(Nt);if(lt===-1){for(let ut=0;ut<y.length;ut++)if(ut>=E.length){E.push(Nt),lt=ut;break}else if(E[ut]===null){E[ut]=Nt,lt=ut;break}if(lt===-1)break}let ft=y[lt];if(ft)ft.connect(Nt)}}function q(Q,at){if(at===null)Q.matrixWorld.copy(Q.matrix);else Q.matrixWorld.multiplyMatrices(at.matrixWorld,Q.matrix);Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let{near:at,far:Nt}=Q;if(b.texture!==null){if(b.depthNear>0)at=b.depthNear;if(b.depthFar>0)Nt=b.depthFar}if(G.near=N.near=P.near=at,G.far=N.far=P.far=Nt,U!==G.near||O!==G.far)i.updateRenderState({depthNear:G.near,depthFar:G.far}),U=G.near,O=G.far;G.layers.mask=Q.layers.mask|6,P.layers.mask=G.layers.mask&-5,N.layers.mask=G.layers.mask&-3;let lt=Q.parent,ft=G.cameras;q(G,lt);for(let ut=0;ut<ft.length;ut++)q(ft[ut],lt);if(G.projectionMatrix.copy(P.projectionMatrix),G.projectionMatrixInverse.copy(P.projectionMatrixInverse),S===null&&Q.isPerspectiveCamera)S={camera:Q,fov:Q.fov,zoom:Q.zoom};H(Q,G,lt)};function H(Q,at,Nt){if(Nt===null)Q.matrix.copy(at.matrixWorld);else Q.matrix.copy(Nt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(at.matrixWorld);if(Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(at.projectionMatrix),Q.projectionMatrixInverse.copy(at.projectionMatrixInverse),Q.isPerspectiveCamera)Q.fov=Cr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1}this.getCamera=function(){return G},this.getFoveation=function(){if(h===null&&u===null)return;return a},this.setFoveation=function(Q){if(a=Q,h!==null)h.fixedFoveation=Q;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=Q},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(G)},this.getCameraTexture=function(Q){return p[Q]};let Z=null;function Pt(Q,at){if(c=at.getViewerPose(l||r),m=at,c!==null){let Nt=c.views;if(u!==null)t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M);let lt=!1;if(Nt.length!==G.cameras.length)G.cameras.length=0,lt=!0;for(let zt=0;zt<Nt.length;zt++){let Ot=Nt[zt],$t=null;if(u!==null)$t=u.getViewport(Ot);else{let ot=d.getViewSubImage(h,Ot);if($t=ot.viewport,zt===0)t.setRenderTargetTextures(M,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(M)}let et=I[zt];if(et===void 0)et=new In,et.layers.enable(zt),et.viewport=new Ke,I[zt]=et;if(et.matrix.fromArray(Ot.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Ot.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set($t.x,$t.y,$t.width,$t.height),zt===0)G.matrix.copy(et.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale);if(lt===!0)G.cameras.push(et)}let ft=i.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let zt=d.getDepthInformation(Nt[0]);if(zt&&zt.isValid&&zt.texture)b.init(zt,i.renderState)}if(ft&&ft.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let zt=0;zt<Nt.length;zt++){let Ot=Nt[zt].camera;if(Ot){let $t=p[Ot];if(!$t)$t=new Za,p[Ot]=$t;let et=d.getCameraImage(Ot);$t.sourceTexture=et}}}}for(let Nt=0;Nt<y.length;Nt++){let lt=E[Nt],ft=y[Nt];if(lt!==null&&ft!==void 0)ft.update(lt,at,l||r)}if(Z)Z(Q,at);if(at.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:at});m=null}let bt=new Sp;bt.setAnimationLoop(Pt),this.setAnimationLoop=function(Q){Z=Q},this.dispose=function(){}}}var dy=new Be,zp=new ae;zp.set(-1,0,0,0,1,0,0,0,1);function fy(t,e){function n(p,_){if(p.matrixAutoUpdate===!0)p.updateMatrix();_.value.copy(p.matrix)}function i(p,_){if(_.color.getRGB(p.fogColor.value,qh(t)),_.isFog)p.fogNear.value=_.near,p.fogFar.value=_.far;else if(_.isFogExp2)p.fogDensity.value=_.density}function s(p,_,w,M,y){if(_.isNodeMaterial)_.uniformsNeedUpdate=!1;else if(_.isMeshBasicMaterial)r(p,_);else if(_.isMeshLambertMaterial){if(r(p,_),_.envMap)p.envMapIntensity.value=_.envMapIntensity}else if(_.isMeshToonMaterial)r(p,_),h(p,_);else if(_.isMeshPhongMaterial){if(r(p,_),d(p,_),_.envMap)p.envMapIntensity.value=_.envMapIntensity}else if(_.isMeshStandardMaterial){if(r(p,_),u(p,_),_.isMeshPhysicalMaterial)m(p,_,y)}else if(_.isMeshMatcapMaterial)r(p,_),g(p,_);else if(_.isMeshDepthMaterial)r(p,_);else if(_.isMeshDistanceMaterial)r(p,_),b(p,_);else if(_.isMeshNormalMaterial)r(p,_);else if(_.isLineBasicMaterial){if(o(p,_),_.isLineDashedMaterial)a(p,_)}else if(_.isPointsMaterial)l(p,_,w,M);else if(_.isSpriteMaterial)c(p,_);else if(_.isShadowMaterial)p.color.value.copy(_.color),p.opacity.value=_.opacity;else if(_.isShaderMaterial)_.uniformsNeedUpdate=!1}function r(p,_){if(p.opacity.value=_.opacity,_.color)p.diffuse.value.copy(_.color);if(_.emissive)p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity);if(_.map)p.map.value=_.map,n(_.map,p.mapTransform);if(_.alphaMap)p.alphaMap.value=_.alphaMap,n(_.alphaMap,p.alphaMapTransform);if(_.bumpMap){if(p.bumpMap.value=_.bumpMap,n(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===Dn)p.bumpScale.value*=-1}if(_.normalMap){if(p.normalMap.value=_.normalMap,n(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===Dn)p.normalScale.value.negate()}if(_.displacementMap)p.displacementMap.value=_.displacementMap,n(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias;if(_.emissiveMap)p.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,p.emissiveMapTransform);if(_.specularMap)p.specularMap.value=_.specularMap,n(_.specularMap,p.specularMapTransform);if(_.alphaTest>0)p.alphaTest.value=_.alphaTest;let w=e.get(_),{envMap:M,envMapRotation:y}=w;if(M){if(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(dy.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(zp);p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio}if(_.lightMap)p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,n(_.lightMap,p.lightMapTransform);if(_.aoMap)p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,p.aoMapTransform)}function o(p,_){if(p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map)p.map.value=_.map,n(_.map,p.mapTransform)}function a(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,w,M){if(p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*w,p.scale.value=M*0.5,_.map)p.map.value=_.map,n(_.map,p.uvTransform);if(_.alphaMap)p.alphaMap.value=_.alphaMap,n(_.alphaMap,p.alphaMapTransform);if(_.alphaTest>0)p.alphaTest.value=_.alphaTest}function c(p,_){if(p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map)p.map.value=_.map,n(_.map,p.mapTransform);if(_.alphaMap)p.alphaMap.value=_.alphaMap,n(_.alphaMap,p.alphaMapTransform);if(_.alphaTest>0)p.alphaTest.value=_.alphaTest}function d(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,0.0001)}function h(p,_){if(_.gradientMap)p.gradientMap.value=_.gradientMap}function u(p,_){if(p.metalness.value=_.metalness,_.metalnessMap)p.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=_.roughness,_.roughnessMap)p.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,p.roughnessMapTransform);if(_.envMap)p.envMapIntensity.value=_.envMapIntensity}function m(p,_,w){if(p.ior.value=_.ior,_.diffuseRoughness>0){if(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap)p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,n(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(_.sheen>0){if(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap)p.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,p.sheenColorMapTransform);if(_.sheenRoughnessMap)p.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(_.clearcoat>0){if(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap)p.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,p.clearcoatMapTransform);if(_.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(_.clearcoatNormalMap){if(p.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Dn)p.clearcoatNormalScale.value.negate()}}if(_.dispersion>0)p.dispersion.value=_.dispersion;if(_.retroreflectivity>0)p.retroreflectivity.value=_.retroreflectivity;if(_.iridescence>0){if(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap)p.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,p.iridescenceMapTransform);if(_.iridescenceThicknessMap)p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(_.transmission>0){if(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),_.transmissionMap)p.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=_.thickness,_.thicknessMap)p.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)}if(_.anisotropy>0){if(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap)p.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap)p.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,p.specularColorMapTransform);if(_.specularIntensityMap)p.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,p.specularIntensityMapTransform)}function g(p,_){if(_.matcap)p.matcap.value=_.matcap}function b(p,_){let w=e.get(_).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function py(t,e,n,i){let s={},r={};function o(w,M){let y=M.program;i.uniformBlockBinding(w,y,s[w.id])}function a(w,M){let y=s[w.id];if(y===void 0)g(w),y=l(w),s[w.id]=y,w.addEventListener("dispose",p);let E=M.program;i.updateUBOMapping(w,E);let T=e.render.frame;if(r[w.id]!==T)c(w),r[w.id]=T}function l(w){let M=t.createBuffer(),{__size:y,usage:E}=w;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,y,E),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function c(w){let M=s[w.id],{uniforms:y,__cache:E}=w;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let T=0,f=y.length;T<f;T++){let S=y[T];if(Array.isArray(S))for(let P=0,N=S.length;P<N;P++)d(S[P],T,P,E);else d(S,T,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(w,M,y,E){if(u(w,M,y,E)===!0){let{__offset:T,value:f}=w;if(Array.isArray(f)){let S=0;for(let P=0;P<f.length;P++){let N=f[P],I=b(N,!0);h(N,w.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,w.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,T,w.__data)}}function h(w,M,y){if(typeof w==="number"||typeof w==="boolean")M[y]=w;else if(w.isMatrix3)M[y]=w.elements[0],M[y+1]=w.elements[1],M[y+2]=w.elements[2],M[y+3]=0,M[y+4]=w.elements[3],M[y+5]=w.elements[4],M[y+6]=w.elements[5],M[y+7]=0,M[y+8]=w.elements[6],M[y+9]=w.elements[7],M[y+10]=w.elements[8],M[y+11]=0;else if(ArrayBuffer.isView(w))M.set(w.subarray(0,M.length-y),y);else w.toArray(M,y)}function u(w,M,y,E){let T=w.value,f=M+"_"+y;if(Array.isArray(T)){if(E[f]===void 0)E[f]=[];let S=E[f],P=!1;for(let N=0;N<T.length;N++)if(m(T[N],S,N)===!0)P=!0;return P}return m(T,E,f)}function m(w,M,y){if(M[y]===void 0){if(typeof w==="number"||typeof w==="boolean")M[y]=w;else if(ArrayBuffer.isView(w))M[y]=w.slice();else M[y]=w.clone();return!0}else{let E=M[y];if(typeof w==="number"||typeof w==="boolean"){if(E!==w)return M[y]=w,!0}else if(ArrayBuffer.isView(w))return!0;else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function g(w){let M=w.uniforms,y=0,E=16;for(let f=0,S=M.length;f<S;f++){let P=Array.isArray(M[f])?M[f]:[M[f]];for(let N=0,I=P.length;N<I;N++){let G=P[N],U=Array.isArray(G.value)?G.value:[G.value],O=Array.isArray(M[f])||Array.isArray(G.value),W=y;for(let F=0,q=U.length;F<q;F++){let H=U[F],Z=b(H,O),Pt=y%E,bt=Pt%Z.boundary,Q=Pt+bt;if(y+=bt,Q!==0&&E-Q<Z.storage)y+=E-Q;if(F===0)W=y;y+=Z.storage}let j=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new j((y-W)/Float32Array.BYTES_PER_ELEMENT),G.__offset=W}}let T=y%E;if(T>0)y+=E-T;return w.__size=y,w.__cache={},this}function b(w,M){let y={boundary:0,storage:0};if(typeof w==="number"||typeof w==="boolean")y.boundary=4,y.storage=4;else if(w.isVector2)y.boundary=8,y.storage=8;else if(w.isVector3||w.isColor)y.boundary=16,y.storage=12;else if(w.isVector4)y.boundary=16,y.storage=16;else if(w.isMatrix3)y.boundary=16,y.storage=48;else if(w.isMatrix4)y.boundary=16,y.storage=64;else if(w.isTexture)ee("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(w))y.boundary=16,y.storage=w.byteLength;else ee("WebGLRenderer: Unsupported uniform value type.",w);if(M===!0)y.boundary=16,y.storage=Math.ceil(y.storage/16)*16;return y}function p(w){let M=w.target;M.removeEventListener("dispose",p),t.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function _(){for(let w in s)t.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:_}}var my=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function gy(){if(Fi===null)Fi=new Ha(my,16,16,Ws,Ui),Fi.name="DFG_LUT",Fi.minFilter=ci,Fi.magFilter=ci,Fi.wrapS=Pa,Fi.wrapT=Pa,Fi.generateMipmaps=!1,Fi.needsUpdate=!0;return Fi}class pu{constructor(t={}){let{canvas:e=Of(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=yi}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let g=u,b=new Set([Zc,$c,Yc]),p=new Set([yi,us,To,Vs,Xc,qc]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,E=null,T=[],f=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,I=null,G=null,U=null,O=null;this._outputColorSpace=Ba;let W=0,j=0,F=null,q=-1,H=null,Z=new Ke,Pt=new Ke,bt=null,Q=new me(0),at=0,{width:Nt,height:lt}=e,ft=1,ut=null,jt=null,zt=new Ke(0,0,Nt,lt),Ot=new Ke(0,0,Nt,lt),$t=!1,et=new Bs,ot=new Xa,dt=!1,Mt=!1,wt=new Be,Vt=new C,Ht=new Ke,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Re(){return F===null?ft:1}let L=n;function mn(v,D){return e.getContext(v,D)}let ce,cn,xt,Ne,Qt,re,gn,A,x,B,st,nt,mt,vt,Y,tt,_t,Zt,R,J,it,pt,Tt;try{let v={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${zd}`);if(e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",he,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),L===null){if(L=mn("webgl2",v),L===null)if(mn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(v){throw e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),te("WebGLRenderer: "+v.message),v}function Ct(){if(ce=new Ax(L),ce.init(),it=new cy(L,ce),cn=new gx(L,ce,t,it),xt=new ay(L,ce),cn.reversedDepthBuffer&&h)xt.buffers.depth.setReversed(!0);G=L.createFramebuffer(),U=L.createFramebuffer(),O=L.createFramebuffer(),Ne=new Px(L),Qt=new Yv,re=new ly(L,ce,xt,Qt,cn,it,Ne),gn=new Ex(P),A=new C0(L),pt=new px(L,A),x=new Rx(L,A,Ne,pt),B=new Dx(L,x,A,pt,Ne),Zt=new Ix(L,cn,re),Y=new _x(Qt),st=new qv(P,gn,ce,cn,pt,Y),nt=new fy(P,Qt),mt=new Zv,vt=new ey(ce),_t=new fx(P,gn,xt,B,m,a),tt=new oy(P,B,cn),Tt=new py(L,Ne,cn,xt),R=new mx(L,ce,Ne),J=new Cx(L,ce,Ne),Ne.programs=st.programs,P.capabilities=cn,P.extensions=ce,P.properties=Qt,P.renderLists=mt,P.shadowMap=tt,P.state=xt,P.info=Ne}if(g!==yi)S=new Nx(g,e.width,e.height,o,i,s);let Ut=new kp(P,L);this.xr=Ut,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=ce.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=ce.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(v){if(v===void 0||v===ft)return;ft=v,this.setSize(Nt,lt,!1)},this.getSize=function(v){return v.set(Nt,lt)},this.setSize=function(v,D,X=!0){if(Ut.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Nt=v,lt=D,e.width=Math.floor(v*ft),e.height=Math.floor(D*ft),X===!0)e.style.width=v+"px",e.style.height=D+"px";if(S!==null)S.setSize(e.width,e.height);this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(Nt*ft,lt*ft).floor()},this.setDrawingBufferSize=function(v,D,X){if(Nt=v,lt=D,ft=X,e.width=Math.floor(v*X),e.height=Math.floor(D*X),S!==null)S.setSize(e.width,e.height);this.setViewport(0,0,v,D)},this.setEffects=function(v){if(g===yi){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let D=0;D<v.length;D++)if(v[D].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Z)},this.getViewport=function(v){return v.copy(zt)},this.setViewport=function(v,D,X,z){if(v.isVector4)zt.set(v.x,v.y,v.z,v.w);else zt.set(v,D,X,z);xt.viewport(Z.copy(zt).multiplyScalar(Re()).round())},this.getScissor=function(v){return v.copy(Ot)},this.setScissor=function(v,D,X,z){if(v.isVector4)Ot.set(v.x,v.y,v.z,v.w);else Ot.set(v,D,X,z);xt.scissor(Pt.copy(Ot).multiplyScalar(Re()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(v){xt.setScissorTest($t=v)},this.setOpaqueSort=function(v){ut=v},this.setTransparentSort=function(v){jt=v},this.getClearColor=function(v){return v.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(v=!0,D=!0,X=!0){let z=0;if(v){let V=!1;if(F!==null){let yt=F.texture.format;V=b.has(yt)}if(V){let yt=F.texture.type,Bt=p.has(yt),St=_t.getClearColor(),It=_t.getClearAlpha(),{r:Jt,g:ne,b:Me}=St;if(Bt)_[0]=Jt,_[1]=ne,_[2]=Me,_[3]=It,L.clearBufferuiv(L.COLOR,0,_);else w[0]=Jt,w[1]=ne,w[2]=Me,w[3]=It,L.clearBufferiv(L.COLOR,0,w)}else z|=L.COLOR_BUFFER_BIT}if(D)z|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(X)z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(z!==0)L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),I=v},this.dispose=function(){if(e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),S!==null)S.dispose();_t.dispose(),mt.dispose(),vt.dispose(),re.dispose(),Qt.dispose(),gn.dispose(),B.dispose(),x.dispose(),pt.dispose(),Tt.dispose(),st.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",Zu),Ut.removeEventListener("sessionend",Ju),Cs.stop()};function gt(v){v.preventDefault(),Nh("WebGLRenderer: Context Lost."),N=!0}function he(){Nh("WebGLRenderer: Context Restored."),N=!1;let v=Ne.autoReset,D=tt.enabled,X=tt.autoUpdate,z=tt.needsUpdate,V=tt.type;Ct(),Ne.autoReset=v,tt.enabled=D,tt.autoUpdate=X,tt.needsUpdate=z,tt.type=V}function Wt(v){te("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Et(v){let D=v.target;D.removeEventListener("dispose",Et),xe(D)}function xe(v){un(v),Qt.remove(v)}function un(v){let D=Qt.get(v).programs;if(D!==void 0){if(D.forEach(function(X){st.releaseProgram(X)}),v.isShaderMaterial||v.isNodeMaterial)st.releaseShaderCache(v)}}this.renderBufferDirect=function(v,D,X,z,V,yt){if(D===null)D=fe;let Bt=V.isMesh&&V.matrixWorld.determinantAffine()<0,St=ng(v,D,X,z,V);xt.setMaterial(z,Bt);let It=X.index,Jt=1;if(z.wireframe===!0){if(It=x.getWireframeAttribute(X),It===void 0)return;Jt=2}let ne=X.drawRange,Me=X.attributes.position,Gt=ne.start*Jt,Se=(ne.start+ne.count)*Jt;if(yt!==null)Gt=Math.max(Gt,yt.start*Jt),Se=Math.min(Se,(yt.start+yt.count)*Jt);if(It!==null)Gt=Math.max(Gt,0),Se=Math.min(Se,It.count);else if(Me!==void 0&&Me!==null)Gt=Math.max(Gt,0),Se=Math.min(Se,Me.count);let sn=Se-Gt;if(sn<0||sn===1/0)return;pt.setup(V,z,St,X,It);let $e,Xe=R;if(It!==null)$e=A.get(It),Xe=J,Xe.setIndex($e);if(V.isMesh)if(z.wireframe===!0)xt.setLineWidth(z.wireframeLinewidth*Re()),Xe.setMode(L.LINES);else Xe.setMode(L.TRIANGLES);else if(V.isLine){let An=z.linewidth;if(An===void 0)An=1;if(xt.setLineWidth(An*Re()),V.isLineSegments)Xe.setMode(L.LINES);else if(V.isLineLoop)Xe.setMode(L.LINE_LOOP);else Xe.setMode(L.LINE_STRIP)}else if(V.isPoints)Xe.setMode(L.POINTS);else if(V.isSprite)Xe.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(!ce.get("WEBGL_multi_draw")){let{_multiDrawStarts:An,_multiDrawCounts:kt,_multiDrawCount:zn}=V,Ce=It?A.get(It).bytesPerElement:1,Ps=Qt.get(z).currentProgram.getUniforms();for(let Rn=0;Rn<zn;Rn++)Ps.setValue(L,"_gl_DrawID",Rn),Xe.render(An[Rn]/Ce,kt[Rn])}else Xe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)Xe.renderInstances(Gt,sn,V.count);else if(X.isInstancedBufferGeometry){let An=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,kt=Math.min(X.instanceCount,An);Xe.renderInstances(Gt,sn,kt)}else Xe.render(Gt,sn)};function ri(v,D,X,z){if(I!==null&&v.isNodeMaterial)I.setObject(z,v);if(dt===!0)Y.setState(v,X,!1);if(v.transparent===!0&&v.side===li&&v.forceSinglePass===!1)v.side=Dn,v.needsUpdate=!0,no(v,D,z),v.side=Dr,v.needsUpdate=!0,no(v,D,z),v.side=li;else no(v,D,z)}this.compile=function(v,D,X=null){if(X===null)X=v;if(I!==null)I.renderStart(v,D,X);if(E=vt.get(X),E.init(D),f.push(E),X.traverseVisible(function(V){if(V.isLight&&V.layers.test(D.layers)){if(E.pushLight(V),V.castShadow)E.pushShadow(V)}}),v!==X)v.traverseVisible(function(V){if(V.isLight&&V.layers.test(D.layers)){if(E.pushLight(V),V.castShadow)E.pushShadow(V)}});if(E.setupLights(),I!==null)I.updateLights(E.state.lightsArray);if(Mt=this.localClippingEnabled,dt=Y.init(this.clippingPlanes,Mt),dt===!0)Y.setGlobalState(this.clippingPlanes,D);if(I!==null)tt.render(E.state.shadowsArray,X,D);let z=new Set;if(v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let yt=V.material;if(yt)if(Array.isArray(yt))for(let Bt=0;Bt<yt.length;Bt++){let St=yt[Bt];ri(St,X,D,V),z.add(St)}else ri(yt,X,D,V),z.add(yt)}),E=f.pop(),I!==null)I.renderEnd();return z},this.compileAsync=function(v,D,X=null){let z=this.compile(v,D,X);return new Promise((V)=>{function yt(){if(z.forEach(function(Bt){let It=Qt.get(Bt).currentProgram;if(It===void 0||It.isReady())z.delete(Bt)}),z.size===0){V(v);return}setTimeout(yt,10)}if(ce.get("KHR_parallel_shader_compile")!==null)yt();else setTimeout(yt,10)})};let ic=null;function tg(v){if(ic)ic(v)}function Zu(){Cs.stop()}function Ju(){Cs.start()}let Cs=new Sp;if(Cs.setAnimationLoop(tg),typeof self<"u")Cs.setContext(self);this.setAnimationLoop=function(v){ic=v,Ut.setAnimationLoop(v),v===null?Cs.stop():Cs.start()},Ut.addEventListener("sessionstart",Zu),Ut.addEventListener("sessionend",Ju),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(I!==null)I.renderStart(v,D);let X=Ut.enabled===!0&&Ut.isPresenting===!0,z=S!==null&&(F===null||X)&&S.begin(P,F);if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(Ut.enabled===!0&&Ut.isPresenting===!0&&(S===null||S.isCompositing()===!1)){if(Ut.cameraAutoUpdate===!0)Ut.updateCamera(D);D=Ut.getCamera()}if(v.isScene===!0)v.onBeforeRender(P,v,D,F);if(E=vt.get(v,f.length),E.init(D),E.state.textureUnits=re.getTextureUnits(),f.push(E),wt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera)ot.setFromArrayCamera(D);else et.setFromProjectionMatrix(wt,Lh,D.reversedDepth);if(Mt=this.localClippingEnabled,dt=Y.init(this.clippingPlanes,Mt),y=mt.get(v,T.length),y.init(),T.push(y),this.info.render.frame++,Ut.enabled===!0&&Ut.isPresenting===!0){let Bt=P.xr.getDepthSensingMesh();if(Bt!==null)sc(Bt,D,-1/0,P.sortObjects)}if(sc(v,D,0,P.sortObjects),y.finish(),I!==null)I.updateLights(E.state.lightsArray);if(P.sortObjects===!0)y.sort(ut,jt);if(be=Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1,be)_t.addToRenderList(y,v);if(this.info.autoReset===!0)this.info.reset();if(dt===!0)Y.beginShadows();let V=E.state.shadowsArray;if(tt.render(V,v,D),dt===!0)Y.endShadows();if((z&&S.hasRenderPass())===!1){let Bt=y.opaque,St=y.transmissive;if(E.setupLights(),D.isArrayCamera){let It=D.cameras;if(St.length>0)for(let Jt=0,ne=It.length;Jt<ne;Jt++){let Me=It[Jt];ju(Bt,St,v,Me)}if(be)_t.render(v);for(let Jt=0,ne=It.length;Jt<ne;Jt++){let Me=It[Jt];Ku(y,v,Me,Me.viewport)}}else{if(St.length>0)ju(Bt,St,v,D);if(be)_t.render(v);Ku(y,v,D)}}if(F!==null&&j===0)re.updateMultisampleRenderTarget(F),re.updateRenderTargetMipmap(F);if(z)S.end(P);if(v.isScene===!0)v.onAfterRender(P,v,D);if(pt.resetDefaultState(),q=-1,H=null,f.pop(),f.length>0){if(E=f[f.length-1],re.setTextureUnits(E.state.textureUnits),dt===!0)Y.setGlobalState(P.clippingPlanes,E.state.camera)}else E=null;if(T.pop(),T.length>0)y=T[T.length-1];else y=null;if(I!==null)I.renderEnd()};function sc(v,D,X,z){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)X=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(D)}else if(v.isLight){if(E.pushLight(v),v.castShadow)E.pushShadow(v)}else if(v.isSprite){let Bt=D.isArrayCamera?ot:et;if(!v.frustumCulled||v.intersectsFrustum(Bt)){if(z)Ht.setFromMatrixPosition(v.matrixWorld).applyMatrix4(wt);let St=B.update(v),It=v.material;if(It.visible)y.push(v,St,It,X,Ht.z,null,D)}}else if(v.isMesh||v.isLine||v.isPoints){let Bt=D.isArrayCamera?ot:et;if(!v.frustumCulled||v.intersectsFrustum(Bt)){let St=B.update(v),It=v.material;if(z){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();Ht.copy(v.boundingSphere.center)}else{if(St.boundingSphere===null)St.computeBoundingSphere();Ht.copy(St.boundingSphere.center)}Ht.applyMatrix4(v.matrixWorld).applyMatrix4(wt)}if(Array.isArray(It)){let Jt=St.groups;for(let ne=0,Me=Jt.length;ne<Me;ne++){let Gt=Jt[ne],Se=It[Gt.materialIndex];if(Se&&Se.visible)y.push(v,St,Se,X,Ht.z,Gt,D)}}else if(It.visible)y.push(v,St,It,X,Ht.z,null,D)}}}let yt=v.children;for(let Bt=0,St=yt.length;Bt<St;Bt++)sc(yt[Bt],D,X,z)}function Ku(v,D,X,z){let{opaque:V,transmissive:yt,transparent:Bt}=v;if(E.setupLightsView(X),dt===!0)Y.setGlobalState(P.clippingPlanes,X);if(z)xt.viewport(Z.copy(z));if(V.length>0)Ko(V,D,X);if(yt.length>0)Ko(yt,D,X);if(Bt.length>0)Ko(Bt,D,X);xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function ju(v,D,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let Gt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new hi(1,1,{generateMipmaps:!0,type:Gt?Ui:yi,minFilter:Nr,samples:Math.max(4,cn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let yt=E.state.transmissionRenderTarget[z.id],Bt=z.viewport||Z;yt.setSize(Bt.z*P.transmissionResolutionScale,Bt.w*P.transmissionResolutionScale);let St=P.getRenderTarget(),It=P.getActiveCubeFace(),Jt=P.getActiveMipmapLevel();if(P.setRenderTarget(yt),P.getClearColor(Q),at=P.getClearAlpha(),at<1)P.setClearColor(16777215,0.5);if(P.clear(),be)_t.render(X);let ne=P.toneMapping;P.toneMapping=Li;let Me=z.viewport;if(z.viewport!==void 0)z.viewport=void 0;if(E.setupLightsView(z),dt===!0)Y.setGlobalState(P.clippingPlanes,z);if(Ko(v,X,z),re.updateMultisampleRenderTarget(yt),re.updateRenderTargetMipmap(yt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Se=0,sn=D.length;Se<sn;Se++){let $e=D[Se],{object:Xe,geometry:An,material:kt,group:zn}=$e;if(kt.side===li&&Xe.layers.test(z.layers)){let Ce=kt.side;kt.side=Dn,kt.needsUpdate=!0,Qu(Xe,X,z,An,kt,zn),kt.side=Ce,kt.needsUpdate=!0,Gt=!0}}if(Gt===!0)re.updateMultisampleRenderTarget(yt),re.updateRenderTargetMipmap(yt)}if(P.setRenderTarget(St,It,Jt),P.setClearColor(Q,at),Me!==void 0)z.viewport=Me;P.toneMapping=ne}function Ko(v,D,X){let z=D.isScene===!0?D.overrideMaterial:null;for(let V=0,yt=v.length;V<yt;V++){let Bt=v[V],{object:St,geometry:It,group:Jt}=Bt,ne=Bt.material;if(ne.allowOverride===!0&&z!==null)ne=z;if(St.layers.test(X.layers))Qu(St,D,X,It,ne,Jt)}}function Qu(v,D,X,z,V,yt){if(I!==null&&V.isNodeMaterial)I.setObject(v,V);if(v.onBeforeRender(P,D,X,z,V,yt),v.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(P,D,X,z,v,yt),V.transparent===!0&&V.side===li&&V.forceSinglePass===!1)V.side=Dn,V.needsUpdate=!0,P.renderBufferDirect(X,D,z,V,v,yt),V.side=Dr,V.needsUpdate=!0,P.renderBufferDirect(X,D,z,V,v,yt),V.side=li;else P.renderBufferDirect(X,D,z,V,v,yt);v.onAfterRender(P,D,X,z,V,yt)}function td(v){let D=0;for(let X of v)if(X.texture!==null)D++;return D}function no(v,D,X){if(D.isScene!==!0)D=fe;let z=Qt.get(v),V=E.state.lights,yt=E.state.shadowsArray,Bt=V.state.version,St=st.getParameters(v,V.state,yt,D,X,E.state.lightProbeGridArray),It=st.getProgramCacheKey(St),Jt=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let ne=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;if(z.envMap=gn.get(v.envMap||z.environment,ne),z.envMapRotation=z.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Jt===void 0)v.addEventListener("dispose",Et),Jt=new Map,z.programs=Jt,z.programVariants=new Map;let Me=Jt.get(It);if(Me!==void 0){if(z.currentProgram===Me&&z.lightsStateVersion===Bt)return nd(v,St),Me}else{if(St.uniforms=st.getUniforms(v),I!==null&&v.isNodeMaterial)I.build(v,X,St);v.onBeforeCompile(St,P),Me=st.acquireProgram(St,It),Jt.set(It,Me),z.uniforms=St.uniforms}let Gt=z.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)Gt.clippingPlanes=Y.uniform;if(nd(v,St),z.needsLights=sg(v),z.lightsStateVersion=Bt,z.needsLights)Gt.ambientLightColor.value=V.state.ambient,Gt.sunLights.value=V.state.sun,Gt.sunLightShadows.value=V.state.sunShadow,Gt.directionalLights.value=V.state.directional,Gt.directionalLightShadows.value=V.state.directionalShadow,Gt.spotLights.value=V.state.spot,Gt.spotLightShadows.value=V.state.spotShadow,Gt.rectAreaLights.value=V.state.rectArea,Gt.ltc_1.value=V.state.rectAreaLTC1,Gt.ltc_2.value=V.state.rectAreaLTC2,Gt.pointLights.value=V.state.point,Gt.pointLightShadows.value=V.state.pointShadow,Gt.hemisphereLights.value=V.state.hemi,Gt.sunShadowMatrix.value=V.state.sunShadowMatrix,Gt.sunShadowCascade.value=V.state.sunShadowCascade,Gt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Gt.spotLightMatrix.value=V.state.spotLightMatrix,Gt.spotLightMap.value=V.state.spotLightMap,Gt.pointShadowMatrix.value=V.state.pointShadowMatrix;return z.numLightProbeGrids=td(E.state.lightProbeGridArray),z.currentProgram=Me,z.uniformsList=null,Me}function eg(v,D,X,z,V){let yt=Qt.get(v),Bt=yt.currentProgram.id+","+z+","+V,St=yt.programVariants.get(Bt);if(St===void 0)St=no(v,D,X),yt.programVariants.set(Bt,St);else yt.currentProgram=St,yt.uniformsList=null,yt.outputColorSpace=z,yt.toneMapping=V;return St}function ed(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=Oo.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function nd(v,D){let X=Qt.get(v);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function ng(v,D,X,z,V){if(D.isScene!==!0)D=fe;re.resetTextureUnits();let yt=D.fog,Bt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,St=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:we.workingColorSpace,It=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Jt=gn.get(z.envMap||Bt,It),ne=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Me=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Gt=!!X.morphAttributes.position,Se=!!X.morphAttributes.normal,sn=!!X.morphAttributes.color,$e=Li;if(z.toneMapped){if(F===null||F.isXRRenderTarget===!0)$e=P.toneMapping}let Xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,An=Xe!==void 0?Xe.length:0,kt=Qt.get(z),zn=E.state.lights;if(dt===!0){if(Mt===!0||v!==H){let Ze=v===H&&z.id===q;Y.setState(z,v,Ze)}}let Ce=!1,Ps=!1;if(z.version===kt.__version){if(kt.needsLights&&kt.lightsStateVersion!==zn.state.version)Ce=!0;else if(V.isBatchedMesh&&kt.batching===!1)Ce=!0;else if(!V.isBatchedMesh&&kt.batching===!0)Ce=!0;else if(V.isBatchedMesh&&kt.batchingColor===!0&&V._colorsTexture===null)Ce=!0;else if(V.isBatchedMesh&&kt.batchingColor===!1&&V._colorsTexture!==null)Ce=!0;else if(V.isInstancedMesh&&kt.instancing===!1)Ce=!0;else if(!V.isInstancedMesh&&kt.instancing===!0)Ce=!0;else if(V.isSkinnedMesh&&kt.skinning===!1)Ce=!0;else if(!V.isSkinnedMesh&&kt.skinning===!0)Ce=!0;else if(V.isInstancedMesh&&kt.instancingColor===!0&&V.instanceColor===null)Ce=!0;else if(V.isInstancedMesh&&kt.instancingColor===!1&&V.instanceColor!==null)Ce=!0;else if(V.isInstancedMesh&&kt.instancingMorph===!0&&V.morphTexture===null)Ce=!0;else if(V.isInstancedMesh&&kt.instancingMorph===!1&&V.morphTexture!==null)Ce=!0;else if(kt.envMap!==Jt)Ce=!0;else if(z.fog===!0&&kt.fog!==yt)Ce=!0;else if(kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==Y.numPlanes||kt.numIntersection!==Y.numIntersection))Ce=!0;else if(kt.vertexAlphas!==ne)Ce=!0;else if(kt.vertexTangents!==Me)Ce=!0;else if(kt.morphTargets!==Gt)Ce=!0;else if(kt.morphNormals!==Se)Ce=!0;else if(kt.morphColors!==sn)Ce=!0;else if(kt.morphTargetsCount!==An)Ce=!0;else if(kt.numLightProbeGrids!==td(E.state.lightProbeGridArray))Ce=!0;else if(kt.outputColorSpace!==St||kt.toneMapping!==$e)Ps=!0}else Ce=!0,kt.__version=z.version;let Rn=kt.currentProgram;if(Ce===!0||Ps===!0){if(Rn=Ps===!0?eg(z,D,V,St,$e):no(z,D,V),I&&z.isNodeMaterial)I.onUpdateProgram(z,Rn,kt)}let jo=!1,is=!1,Is=!1,Ee=Rn.getUniforms(),Mn=kt.uniforms;if(xt.useProgram(Rn.program))jo=!0,is=!0,Is=!0;if(z.id!==q)q=z.id,is=!0;if(jo||H!==v){if(xt.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();Ee.setValue(L,"projectionMatrix",v.projectionMatrix),Ee.setValue(L,"viewMatrix",v.matrixWorldInverse);let _n=Ee.map.cameraPosition;if(_n!==void 0)_n.setValue(L,Vt.setFromMatrixPosition(v.matrixWorld));if(cn.logarithmicDepthBuffer)Ee.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)Ee.setValue(L,"isOrthographic",v.isOrthographicCamera===!0);if(H!==v)H=v,is=!0,Is=!0}if(kt.needsLights){if(zn.state.sunShadowMap.length>0)Ee.setValue(L,"sunShadowMap",zn.state.sunShadowMap,re);if(zn.state.directionalShadowMap.length>0)Ee.setValue(L,"directionalShadowMap",zn.state.directionalShadowMap,re);if(zn.state.spotShadowMap.length>0)Ee.setValue(L,"spotShadowMap",zn.state.spotShadowMap,re);if(zn.state.pointShadowMap.length>0)Ee.setValue(L,"pointShadowMap",zn.state.pointShadowMap,re)}if(V.isSkinnedMesh){Ee.setOptional(L,V,"bindMatrix"),Ee.setOptional(L,V,"bindMatrixInverse");let Ze=V.skeleton;if(Ze){if(Ze.boneTexture===null)Ze.computeBoneTexture();Ee.setValue(L,"boneTexture",Ze.boneTexture,re)}}if(V.isBatchedMesh){if(Ee.setOptional(L,V,"batchingTexture"),Ee.setValue(L,"batchingTexture",V._matricesTexture,re),Ee.setOptional(L,V,"batchingIdTexture"),Ee.setValue(L,"batchingIdTexture",V._indirectTexture,re),Ee.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null)Ee.setValue(L,"batchingColorTexture",V._colorsTexture,re)}let gi=X.morphAttributes;if(gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)Zt.update(V,X,Rn);if(is||kt.receiveShadow!==V.receiveShadow)kt.receiveShadow=V.receiveShadow,Ee.setValue(L,"receiveShadow",V.receiveShadow);if((z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null)Mn.envMapIntensity.value=D.environmentIntensity;if(Mn.dfgLUT!==void 0)Mn.dfgLUT.value=gy();if(is){if(Ee.setValue(L,"toneMappingExposure",P.toneMappingExposure),kt.needsLights)ig(Mn,Is);if(yt&&z.fog===!0)nt.refreshFogUniforms(Mn,yt);if(nt.refreshMaterialUniforms(Mn,z,ft,lt,E.state.transmissionRenderTarget[v.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Ze=M,_n=0;for(let Ai of E.state.lightProbeGridArray){if(Ai.texture===null)continue;Ze.textures[_n]=Ai.texture,Ze.min[_n]=Ai.boundingBox.min,Ze.max[_n]=Ai.boundingBox.max,Ze.resolution[_n]=Ai.resolution,Ze.intensity[_n]=Ai.intensity,_n++}for(let Ai in Ze)Ze[Ai].length=_n;Mn.probesSH.value=Ze.textures,Mn.probesMin.value=Ze.min,Mn.probesMax.value=Ze.max,Mn.probesResolution.value=Ze.resolution,Mn.probesIntensity.value=Ze.intensity}Oo.upload(L,ed(kt),Mn,re)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0)Oo.upload(L,ed(kt),Mn,re),z.uniformsNeedUpdate=!1;if(z.isSpriteMaterial)Ee.setValue(L,"center",V.center);if(Ee.setValue(L,"modelViewMatrix",V.modelViewMatrix),Ee.setValue(L,"normalMatrix",V.normalMatrix),Ee.setValue(L,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let Ze=z.uniformsGroups;for(let _n=0,Ai=Ze.length;_n<Ai;_n++){let sd=Ze[_n];Tt.update(sd,Rn),Tt.bind(sd,Rn)}}return Rn}function ig(v,D){v.ambientLightColor.needsUpdate=D,v.sunLights.needsUpdate=D,v.sunLightShadows.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function sg(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(v,D,X){let z=Qt.get(v);if(z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1)z.__useRenderToTexture=!1;Qt.get(v.texture).__webglTexture=D,Qt.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,D){let X=Qt.get(v);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,X=0){F=v,W=D,j=X;let z=null,V=!1,yt=!1;if(v){let St=Qt.get(v);if(St.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(L.FRAMEBUFFER,St.__webglFramebuffer),Z.copy(v.viewport),Pt.copy(v.scissor),bt=v.scissorTest,xt.viewport(Z),xt.scissor(Pt),xt.setScissorTest(bt),q=-1;return}else if(St.__webglFramebuffer===void 0)re.setupRenderTarget(v);else if(St.__hasExternalTextures)re.rebindTextures(v,Qt.get(v.texture).__webglTexture,Qt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let ne=v.depthTexture;if(St.__boundDepthTexture!==ne){if(ne!==null&&Qt.has(ne)&&(v.width!==ne.image.width||v.height!==ne.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(v)}}let It=v.texture;if(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)yt=!0;let Jt=Qt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Jt[D]))z=Jt[D][X];else z=Jt[D];V=!0}else if(v.samples>0&&re.useMultisampledRTT(v)===!1)z=Qt.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Jt))z=Jt[X];else z=Jt;Z.copy(v.viewport),Pt.copy(v.scissor),bt=v.scissorTest}else Z.copy(zt).multiplyScalar(ft).round(),Pt.copy(Ot).multiplyScalar(ft).round(),bt=$t;if(X!==0)z=G;if(xt.bindFramebuffer(L.FRAMEBUFFER,z))xt.drawBuffers(v,z);if(xt.viewport(Z),xt.scissor(Pt),xt.setScissorTest(bt),V){let St=Qt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,St.__webglTexture,X)}else if(yt){let St=D;for(let It=0;It<v.textures.length;It++){let Jt=Qt.get(v.textures[It]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+It,Jt.__webglTexture,X,St)}}else if(v!==null&&X!==0){let St=Qt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,St.__webglTexture,X)}q=-1};function id(v){let D=Qt.get(v);if(D.__readFormat!==v.format||D.__readType!==v.type)D.__readFormat=v.format,D.__readType=v.type,D.__formatReadable=cn.textureFormatReadable(v.format),D.__typeReadable=cn.textureTypeReadable(v.type);return D}if(this.readRenderTargetPixels=function(v,D,X,z,V,yt,Bt,St=0){if(!(v&&v.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Qt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Bt!==void 0)It=It[Bt];if(Array.isArray(It))It=It[0];if(It){let Jt=xt.getBoundFramebuffer(L.READ_FRAMEBUFFER);xt.bindFramebuffer(L.READ_FRAMEBUFFER,It);try{let ne=v.textures[St],{format:Me,type:Gt}=ne;if(v.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+St);let Se=id(ne);if(Se.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=v.width-z&&(X>=0&&X<=v.height-V))L.readPixels(D,X,z,V,it.convert(Me),it.convert(Gt),yt)}finally{xt.bindFramebuffer(L.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(v,D,X,z,V,yt,Bt,St=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Qt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Bt!==void 0)It=It[Bt];if(Array.isArray(It))It=It[0];if(It)if(D>=0&&D<=v.width-z&&(X>=0&&X<=v.height-V)){let Jt=xt.getBoundFramebuffer(L.READ_FRAMEBUFFER);xt.bindFramebuffer(L.READ_FRAMEBUFFER,It);let ne=v.textures[St],{format:Me,type:Gt}=ne;if(v.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+St);let Se=id(ne);if(Se.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,sn),L.bufferData(L.PIXEL_PACK_BUFFER,yt.byteLength,L.STREAM_READ),L.readPixels(D,X,z,V,it.convert(Me),it.convert(Gt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(L.READ_FRAMEBUFFER,Jt);let $e=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Bf(L,$e,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,sn),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,yt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(sn),L.deleteSync($e),yt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,D=null,X=0){let z=Math.pow(2,-X),V=Math.floor(v.image.width*z),yt=Math.floor(v.image.height*z),Bt=D!==null?D.x:0,St=D!==null?D.y:0;re.setTexture2D(v,0),xt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Bt,St,V,yt),xt.unbindTexture()},this.copyTextureToTexture=function(v,D,X=null,z=null,V=0,yt=0){let Bt,St,It,Jt,ne,Me,Gt,Se,sn,$e=v.isCompressedTexture?v.mipmaps[yt]:v.image;if(X!==null)Bt=X.max.x-X.min.x,St=X.max.y-X.min.y,It=X.isBox3?X.max.z-X.min.z:1,Jt=X.min.x,ne=X.min.y,Me=X.isBox3?X.min.z:0;else{let Ee=Math.pow(2,-V);if(Bt=Math.floor(v.width*Ee),St=Math.floor(v.height*Ee),v.isDataArrayTexture)It=$e.depth;else if(v.isData3DTexture)It=Math.floor($e.depth*Ee);else It=1;Jt=0,ne=0,Me=0}if(z!==null)Gt=z.x,Se=z.y,sn=z.z;else Gt=0,Se=0,sn=0;let Xe=it.convert(D.format),An=it.convert(D.type),kt;if(D.isData3DTexture)re.setTexture3D(D,0),kt=L.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)re.setTexture2DArray(D,0),kt=L.TEXTURE_2D_ARRAY;else re.setTexture2D(D,0),kt=L.TEXTURE_2D;xt.activeTexture(L.TEXTURE0),xt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),xt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),xt.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let zn=xt.getParameter(L.UNPACK_ROW_LENGTH),Ce=xt.getParameter(L.UNPACK_IMAGE_HEIGHT),Ps=xt.getParameter(L.UNPACK_SKIP_PIXELS),Rn=xt.getParameter(L.UNPACK_SKIP_ROWS),jo=xt.getParameter(L.UNPACK_SKIP_IMAGES);xt.pixelStorei(L.UNPACK_ROW_LENGTH,$e.width),xt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$e.height),xt.pixelStorei(L.UNPACK_SKIP_PIXELS,Jt),xt.pixelStorei(L.UNPACK_SKIP_ROWS,ne),xt.pixelStorei(L.UNPACK_SKIP_IMAGES,Me);let is=v.isDataArrayTexture||v.isData3DTexture,Is=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){let Ee=Qt.get(v),Mn=Qt.get(D),gi=Qt.get(Ee.__renderTarget),Ze=Qt.get(Mn.__renderTarget);xt.bindFramebuffer(L.READ_FRAMEBUFFER,gi.__webglFramebuffer),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let _n=0;_n<It;_n++){if(is)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qt.get(v).__webglTexture,V,Me+_n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qt.get(D).__webglTexture,yt,sn+_n);L.blitFramebuffer(Jt,ne,Jt+Bt,ne+St,Gt,Se,Gt+Bt,Se+St,L.DEPTH_BUFFER_BIT,L.NEAREST)}xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||Qt.has(v)){let Ee=Qt.get(v),Mn=Qt.get(D);xt.bindFramebuffer(L.READ_FRAMEBUFFER,U),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,O);for(let gi=0;gi<It;gi++){if(is)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.__webglTexture,V,Me+gi);else L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ee.__webglTexture,V);if(Is)L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mn.__webglTexture,yt,sn+gi);else L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mn.__webglTexture,yt);if(V!==0)L.blitFramebuffer(Jt,ne,Jt+Bt,ne+St,Gt,Se,Gt+Bt,Se+St,L.COLOR_BUFFER_BIT,L.NEAREST);else if(Is)L.copyTexSubImage3D(kt,yt,Gt,Se,sn+gi,Jt,ne,Bt,St);else L.copyTexSubImage2D(kt,yt,Gt,Se,Jt,ne,Bt,St)}xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Is)if(v.isDataTexture||v.isData3DTexture)L.texSubImage3D(kt,yt,Gt,Se,sn,Bt,St,It,Xe,An,$e.data);else if(D.isCompressedArrayTexture)L.compressedTexSubImage3D(kt,yt,Gt,Se,sn,$e.width,$e.height,It,Xe,$e.data);else L.texSubImage3D(kt,yt,Gt,Se,sn,Bt,St,It,Xe,An,$e);else if(v.isDataTexture)L.texSubImage2D(L.TEXTURE_2D,yt,Gt,Se,Bt,St,Xe,An,$e.data);else if(v.isCompressedTexture)L.compressedTexSubImage2D(L.TEXTURE_2D,yt,Gt,Se,$e.width,$e.height,Xe,$e.data);else L.texSubImage2D(L.TEXTURE_2D,yt,Gt,Se,Bt,St,Xe,An,$e);if(xt.pixelStorei(L.UNPACK_ROW_LENGTH,zn),xt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ce),xt.pixelStorei(L.UNPACK_SKIP_PIXELS,Ps),xt.pixelStorei(L.UNPACK_SKIP_ROWS,Rn),xt.pixelStorei(L.UNPACK_SKIP_IMAGES,jo),yt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0)L.generateMipmap(kt);xt.unbindTexture()},this.initRenderTarget=function(v){if(Qt.get(v).__webglFramebuffer===void 0)re.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)re.setTextureCube(v,0);else if(v.isData3DTexture)re.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)re.setTexture2DArray(v,0);else re.setTexture2D(v,0);xt.unbindTexture()},this.resetState=function(){W=0,j=0,F=null,xt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Lh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}var Gp={type:"change"},gu={type:"start"},Hp={type:"end"},gl=new Co,Vp=new ai,_y=Math.cos(70*Fh.DEG2RAD),vn=new C,qn=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},mu=0.000001;class _u extends cl{constructor(t,e=null){super(t,e);if(this.state=Pe.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ls.ROTATE,MIDDLE:ls.DOLLY,RIGHT:ls.PAN},this.touches={ONE:cs.ROTATE,TWO:cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Vn,this._lastTargetPosition=new C,this._quat=new Vn().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Lo,this._sphericalDelta=new Lo,this._scale=1,this._panOffset=new C,this._rotateStart=new ht,this._rotateEnd=new ht,this._rotateDelta=new ht,this._panStart=new ht,this._panEnd=new ht,this._panDelta=new ht,this._dollyStart=new ht,this._dollyEnd=new ht,this._dollyDelta=new ht,this._dollyDirection=new C,this._mouse=new ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xy.bind(this),this._onPointerDown=by.bind(this),this._onPointerUp=vy.bind(this),this._onContextMenu=Ay.bind(this),this._onMouseWheel=My.bind(this),this._onKeyDown=wy.bind(this),this._onTouchStart=Ty.bind(this),this._onTouchMove=Ey.bind(this),this._onMouseDown=yy.bind(this),this._onMouseMove=Sy.bind(this),this._interceptControlDown=Ry.bind(this),this._interceptControlUp=Cy.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(t){if(this._cursorStyle=t,t==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=Pe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Gp),this.update(),this.state=Pe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;if(vn.copy(e).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===Pe.NONE)this._rotateLeft(this._getAutoRotationAngle(t));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=qn;else if(n>Math.PI)n-=qn;if(i<-Math.PI)i+=qn;else if(i>Math.PI)i-=qn;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),e.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=vn.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new C(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(gl.origin.copy(this.object.position),gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gl.direction))<_y)this.object.lookAt(this.target);else Vp.setFromNormalAndCoplanarPoint(this.object.up,this.target),gl.intersectPlane(Vp,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>mu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>mu||this._lastTargetPosition.distanceToSquared(this.target)>mu)return this.dispatchEvent(Gp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(t){if(t!==null)return qn/60*this.autoRotateSpeed*t;else return qn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*0.01);return Math.pow(0.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){vn.setFromMatrixColumn(e,0),vn.multiplyScalar(-t),this._panOffset.add(vn)}_panUp(t,e){if(this.screenSpacePanning===!0)vn.setFromMatrixColumn(e,1);else vn.setFromMatrixColumn(e,0),vn.crossVectors(this.object.up,vn);vn.multiplyScalar(t),this._panOffset.add(vn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;vn.copy(i).sub(this.target);let s=vn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){if(this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){if(this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0)this._dollyIn(this._getZoomScale(t.deltaY));else if(t.deltaY>0)this._dollyOut(this._getZoomScale(t.deltaY));this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(qn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);e=!0;break;case this.keys.BOTTOM:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(-qn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);e=!0;break;case this.keys.LEFT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(qn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);e=!0;break;case this.keys.RIGHT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(-qn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);e=!0;break}if(e)t.preventDefault(),this.update()}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enablePan)this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enableRotate)this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=0.5*(t.pageX+n.x),s=0.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+e.x)*0.5,o=(t.pageY+e.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enablePan)this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enableRotate)this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];if(e===void 0)e=new ht,this._pointerPositions[t.pointerId]=e;e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(t.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function by(t){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(t))return;if(this._addPointer(t),t.pointerType==="touch")this._onTouchStart(t);else this._onMouseDown(t);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function xy(t){if(this.enabled===!1)return;if(t.pointerType==="touch")this._onTouchMove(t);else this._onMouseMove(t)}function vy(t){switch(this._removePointer(t),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hp),this.state=Pe.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function yy(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=Pe.DOLLY;break;case ls.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Pe.ROTATE}break;case ls.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=Pe.PAN}break;default:this.state=Pe.NONE}if(this.state!==Pe.NONE)this.dispatchEvent(gu)}function Sy(t){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function My(t){if(this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE)return;t.preventDefault(),this.dispatchEvent(gu),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Hp)}function wy(t){if(this.enabled===!1)return;this._handleKeyDown(t)}function Ty(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case cs.ROTATE:if(this.enableRotate===!1){this.state=Pe.NONE;break}this._handleTouchStartRotate(t),this.state=Pe.TOUCH_ROTATE;break;case cs.PAN:if(this.enablePan===!1){this.state=Pe.NONE;break}this._handleTouchStartPan(t),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case cs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=Pe.TOUCH_DOLLY_PAN;break;case cs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}if(this.state!==Pe.NONE)this.dispatchEvent(gu)}function Ey(t){switch(this._trackPointer(t),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=Pe.NONE}}function Ay(t){if(this.enabled===!1)return;t.preventDefault()}function Ry(t){if(t.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Cy(t){if(t.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class bu extends Ur{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new ui;t.deleteAttribute("uv");let e=new Zs({side:Dn}),n=new Zs,i=new ol(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new rn(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new Wa(t,n,6),o=new Gn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new rn(t,Gr(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new rn(t,Gr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new rn(t,Gr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let d=new rn(t,Gr(43));d.position.set(-0.462,8.89,14.52),d.scale.set(4.38,5.441,0.088),this.add(d);let h=new rn(t,Gr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,0.1),this.add(h);let u=new rn(t,Gr(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){super.dispose();let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function Gr(t){return new Fr({color:0,emissive:16777215,emissiveIntensity:t})}var Fo=new C;function pi(t,e,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Fo.copy(e),Fo[i]=0,Fo.normalize();let c=0.5*o/(o+a),d=1-Fo.angleTo(t)/l;if(Math.sign(Fo[n])===1)return d*c;else return a/(o+a)+c+c*(1-d)}class _l extends ui{constructor(t=1,e=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(t/2,e/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new C,l=new C,c=new C(t,e,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,m=d.length/6,g=new C,b=0.5/r;for(let p=0,_=0;p<d.length;p+=3,_+=2)switch(a.fromArray(d,p),l.copy(a),l.x-=Math.sign(l.x)*b,l.y-=Math.sign(l.y)*b,l.z-=Math.sign(l.z)*b,l.normalize(),d[p+0]=c.x*Math.sign(a.x)+l.x*s,d[p+1]=c.y*Math.sign(a.y)+l.y*s,d[p+2]=c.z*Math.sign(a.z)+l.z*s,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/m)){case 0:g.set(1,0,0),u[_+0]=pi(g,l,"z","y",s,n),u[_+1]=1-pi(g,l,"y","z",s,e);break;case 1:g.set(-1,0,0),u[_+0]=1-pi(g,l,"z","y",s,n),u[_+1]=1-pi(g,l,"y","z",s,e);break;case 2:g.set(0,1,0),u[_+0]=1-pi(g,l,"x","z",s,t),u[_+1]=pi(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),u[_+0]=1-pi(g,l,"x","z",s,t),u[_+1]=1-pi(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),u[_+0]=1-pi(g,l,"x","y",s,t),u[_+1]=1-pi(g,l,"y","x",s,e);break;case 5:g.set(0,0,-1),u[_+0]=pi(g,l,"x","y",s,t),u[_+1]=1-pi(g,l,"y","x",s,e);break}}static fromJSON(t){return new _l(t.width,t.height,t.depth,t.segments,t.radius)}}var Ft=Math.PI,rt=(t,e=0.6,n=0,i={})=>new Zs({color:t,roughness:e,metalness:n,...i}),Fn=rt(1513243,0.55),nT=rt(2368554,0.7),ve=rt(11843775,0.3,0.95),Si=rt(14725194,0.3,0.95),ti=rt(1118484,0.4),Tn=rt(11580603,0.35,0.9),Bo=rt(15921902,0.5),Lt=(t,e,n,i=0)=>i?new _l(t,e,n,3,i):new ui(t,e,n),qt=(t,e,n=32,i=t)=>new Or(t,i,e,n),k=(t,e,n,i=0,s=0,r=0)=>{let o=new rn(e,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,t.add(o),o},Py=24,yn=(t,e,n,i=Py)=>{let s=document.createElement("canvas");s.width=t*i,s.height=e*i;let r=s.getContext("2d"),o=new Ya(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,t,e),r.textBaseline="middle",n(r,t,e),o.needsUpdate=!0},o.userData.go(),o.colorSpace=Ba,o.anisotropy=8,o},le=(t,e,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{t.save(),t.translate(n,i),t.rotate(a),t.fillStyle=r,t.font=`700 ${s}px Cove,Menlo,monospace`,t.textAlign=o,t.fillText(e,0,0),t.restore()},ki=(t,e,n,i,s,r=1.6,o)=>{let a=rt(i,0.5),l=(c)=>rt(16777215,0.45,0.05,{map:yn(e,n,(d)=>{d.fillStyle="#"+new me(i).getHexString(),d.fillRect(0,0,e,n),c(d,e,n)})});return k(t,Lt(e,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},bl=(t,e,n,i=0.85,s="#d8b25a")=>{t.fillStyle=s,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.fillStyle="#1a1a1a",t.beginPath(),t.arc(e,n,i*0.5,0,7),t.fill()},Qs=(t,e,n,i=1.6,s=0.8,r=ti)=>{k(t,Lt(i,0.6,s),r,e,0.3,n),k(t,Lt(i*0.22,0.64,s),Tn,e-i*0.4,0.32,n),k(t,Lt(i*0.22,0.64,s),Tn,e+i*0.4,0.32,n)},Wp=(t)=>t.traverse((e)=>{for(let n of[].concat(e.material||[]))n.map?.userData.go?.()});function Xp(t=470,e=330){return k(new pe,Lt(t,3,e,1.4),[0,0,1,0,0,0].map((n)=>n?rt(16777215,0.85,0,{map:yn(t/10,e/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):rt(1906744,0.9)),0,-1.5,8)}function qp(t,e){let n=new pu({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=Ca,n.toneMapping=So,n.toneMappingExposure=0.82,t.prepend(n.domElement);let i=new Ur;i.background=new me(1380395),i.environment=new Br(n).fromScene(new bu,0.04).texture,i.environmentIntensity=0.55;let s=new In(30,1,5,4000),r=new _u(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new ll(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-e,right:e,top:e*0.8,bottom:-e*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var Iy="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),Dy="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),Le=(t)=>(t-12.5)*2.54,je=(t)=>(t-9.5)*2.54,Yp=(t)=>23-t,Ly=["4","5","6","7","15","16","18","8","9","12","13","14","1","2","42","41","40","0","45","47","21"],tr={pinBack:2,sockBack:3,sockFront:13,pinFront:14,extra:15,power:17};var Ny=(t)=>{let e=Iy.indexOf(t);return e>=0?{c:Yp(e),r:tr.pinBack,s:tr.sockBack}:{c:Yp(Dy.indexOf(t)),r:tr.pinFront,s:tr.sockFront}},rT=Ly.map((t)=>({v:t,...Ny(t)})).sort((t,e)=>t.r-e.r||t.c-e.c),oT=[["5V",3,tr.sockBack,3,14826318],["3V3",23,tr.sockBack,10,15763770],["GND",23,tr.sockFront,23,2894390]];var xu=(t,e,n)=>k(t,qt(0.35,1.5,14,0.95),Tn,Le(e),-2.3,je(n)).rotation.x=Ft,xl=(t,e,n,i,s)=>{for(let r=0;r<n;r++){let o=Le(e+r),a=je(i);if(s)k(t,Lt(2.44,8.5,2.5),Fn,o,4.25,a),k(t,Lt(1.1,0.2,1.1),rt(328966,0.9),o,8.5,a),k(t,Lt(0.6,3.4,0.3),Si,o,-1.5,a);else k(t,Lt(2.44,2.5,2.5),Fn,o,1.25,a),k(t,Lt(0.64,8.5,0.64),Si,o,4.25,a),k(t,Lt(0.64,3.2,0.64),Si,o,-1.5,a)}};var Rt=(t,e,n)=>{let i=Math.max(0,Math.min(1,(t-e)/(n-e)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function vu({G:t,P:e,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:d,sc:h,cam:u,ctl:m}=qp(l,o),g=Xp(...a);g.position.z=6,h.add(g,t);for(let lt in n)h.add(n[lt]);let b=rt(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),p=new Map,_=new C;t.traverse((lt)=>lt.isMesh&&p.set(lt,lt.material));let w=0,M=0,y=0,E=0,T=!1,f=0,S=!1,P=0,N=()=>s[w],I=()=>N().play?.d||0,G=()=>{let lt=N();for(let ft in e)e[ft].visible=lt.on.includes(ft);for(let ft in n)n[ft].visible=lt.loose==ft;t.traverse((ft)=>{if(ft.isMesh)ft.material=p.get(ft)});for(let ft of lt.hot||[])e[ft].traverse((ut)=>{if(ut.isMesh)ut.material=b})},U=()=>{t.rotation.x=M*Ft,t.position.set(0,9+M*13+Math.sin(M*Ft)*22,N().z||0),t.updateMatrixWorld(!0)},O=()=>{let{clientWidth:lt,clientHeight:ft}=l,ut=[...N().lab||[],...N().say?.(f)||[]].map(([jt,zt,Ot,$t,et])=>[jt,t.localToWorld(new C(zt,Ot,$t)),et]);for(let[jt,zt,Ot,$t]of i)if(n[$t].visible)zt.updateWorldMatrix(!0,!1),ut.push([jt,zt.localToWorld(Ot.clone())]);c.innerHTML=ut.map(([jt,zt,Ot])=>{_.copy(zt).project(u);let $t=jt.length*4.4+12;return`<span class="${Ot||""}" style="left:${Math.max($t,Math.min(lt-$t,(_.x+1)/2*lt)).toFixed(1)}px;top:${((1-_.y)/2*ft).toFixed(1)}px">${jt}</span>`}).join("")},W=new In(24,1,5,500),j=()=>{let lt=N().zoom?.(f);if(!lt?.length)return;let{clientWidth:ft,clientHeight:ut}=l,jt=Math.round(Math.min(190,ft*0.27,ut*0.34)),zt=Math.round(jt*0.86),Ot="";d.setScissorTest(!0),lt.forEach(($t,et)=>{let ot=lt.length>1?jt:jt*2+10,dt=$t.right?ft-10-ot:10+et*(ot+10),Mt=$t.low?ut-zt-98:10,wt=t.localToWorld(new C(...$t.p));W.aspect=ot/zt,W.position.copy(wt).add(new C(0,0.95,0.3).normalize().multiplyScalar($t.w/W.aspect/2/Math.tan(W.fov*Ft/360))),W.lookAt(wt),W.updateProjectionMatrix(),W.updateMatrixWorld(),d.setViewport(dt,ut-Mt-zt,ot,zt),d.setScissor(dt,ut-Mt-zt,ot,zt),d.render(h,W),Ot+=`<div class="cu ${$t.c||""}" style="left:${dt}px;top:${Mt}px;width:${ot}px;height:${zt}px"><b>${$t.q}</b></div>`+($t.marks||[]).map(([Vt,Ht,...fe])=>(_.copy(t.localToWorld(new C(...fe))).project(W),`<span class="mk" style="left:${(dt+(_.x+1)/2*ot+Ht*ot*0.2).toFixed(1)}px;top:${(Mt+(1-_.y)/2*zt).toFixed(1)}px">${Vt}</span>`)).join("")}),d.setScissorTest(!1),d.setViewport(0,0,ft,ut),c.insertAdjacentHTML("beforeend",Ot)},F=()=>{E||=requestAnimationFrame(()=>{E=0,d.render(h,u),O(),j()})};m.addEventListener("change",F),m.addEventListener("start",()=>T=!0);let q=()=>{},H=()=>{},Z=(lt)=>{q(N().on),f=Math.max(0,Math.min(I(),lt)),N().play?.f(f),H(),t.updateMatrixWorld(!0),r(I()?f/I():1,S),F()},Pt=(lt)=>{if(!S)return;let ft=Math.min(0.25,(lt-P)/1000);if(P=lt,f+ft>=I())S=!1;if(Z(f+ft),S)requestAnimationFrame(Pt)},bt=()=>{if(!I())return;if(f>=I())Z(0);S=!0,P=performance.now(),r(f/I(),S),requestAnimationFrame(Pt)},Q=()=>{S=!1,r(I()?f/I():1,S)},at=()=>{let lt=N(),ft=l.clientWidth/l.clientHeight,[ut,jt,zt,Ot=0]=lt.view||[94,84,2],$t=new C(Ot,6,zt),et=Math.max(jt,ut/ft)/2/Math.tan(u.fov*Ft/360)*1.06;return[$t.clone().addScaledVector(new C(0,1,M>0.5?0.34:0.8).normalize(),et),$t]};function Nt(lt=850,ft){cancelAnimationFrame(y);let ut=M,jt=N().flip?1:0;M=jt,U();let[zt,Ot]=at(),$t=u.position.clone(),et=m.target.clone(),ot=(wt)=>{M=ut+(jt-ut)*wt,U(),u.position.lerpVectors($t,zt,wt),m.target.lerpVectors(et,Ot,wt),m.update(),F()};if(!lt)return ot(1),ft?.();ot(0);let dt=performance.now(),Mt=(wt)=>{let Vt=Math.max(0,Math.min(1,(wt-dt)/lt));if(ot(Rt(Vt,0,1)),Vt<1)y=requestAnimationFrame(Mt);else ft?.()};y=requestAnimationFrame(Mt)}return new ResizeObserver(()=>{let{clientWidth:lt,clientHeight:ft}=l;if(!lt||!ft)return;if(d.setSize(lt,ft,!1),u.aspect=lt/ft,u.updateProjectionMatrix(),!T)Nt(0);F()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{Wp(h),F()}),G(),U(),{STEPS:s,onPose(lt,ft){q=lt,H=ft},repose(){Z(f)},info:()=>{let lt=performance.now();return d.render(h,u),d.getContext().finish(),[+(performance.now()-lt).toFixed(1),d.info.render.calls]},at:Z,play:bt,pause:Q,get f(){return M},get t(){return f},get d(){return I()},get on(){return S},toggle(){S?Q():bt()},home(){T=!1,Nt(600)},step(lt,ft=!0){let ut=!!N().loose!=!!s[lt].loose||!!N().far!=!!s[lt].far;Q(),N().play?.f(I()),w=lt,T=!1,f=0,G(),Z(ft?0:I()),Nt(ut?0:850,()=>{if(ft&&w==lt)bt()})}}}var Uy="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),Oy="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),er=1,Ie=3,_e=13,zi={"5V":[1,7,15],BAT:[9,16,15],GND:[1,16,17],"3V3":[2,9,9]},Sl=[1,10],yu=[18,24],Zp=[[4,"5V"],[14,"BAT"]],Fy="GND PWMB BIN2 BIN1 STBY AIN1 AIN2 PWMA".split(" "),By="GND BO1 BO2 AO2 AO1 GND VCC VM".split(" "),ky={"5V":"#ff9f5a",BAT:"#ff5d73",GND:"#9a8fd0","3V3":"#ffe08a"},zy=()=>{let t=new pe,s=(a)=>(a-7)*2.54,r=new pe;r.position.x=-2.080000000000002,t.add(r),ki(r,50.4,28,1381658,(a)=>{[[Uy,1.3,1],[Oy,26.7,-1]].forEach(([l,c,d])=>l.forEach((h,u)=>{let m=s(u)- -27.28;bl(a,m,c),le(a,h,m,c+d*2.8,h.length>2?1.1:1.4,"#fff","center",-Ft/2)}))},1.4),k(t,Lt(18,3,16,0.4),ve,10.4,1.5,0);let o=k(t,new Hn(15,14),rt(16777215,0.4,0.5,{map:yn(15,14,(a)=>{a.fillStyle="#c3bcb6",a.fillRect(0,0,15,14),le(a,"ESP-32",7.5,4,2.2,"#444"),le(a,"WiFi  FCC  CE",7.5,8,1.2,"#555"),le(a,"ROHS",7.5,11,1.6,"#555")})}),10.4,3.03,0);o.rotation.x=-Ft/2,k(t,Lt(7.6,3.2,9,1.3),ve,-24.68,1.7,0),k(t,Lt(0.3,1.7,6.6,0.1),ti,-28.53,1.7,0);for(let a of[-9.5,9.5])k(t,Lt(3,1.6,4,0.3),ve,-22.78,0.8,a),k(t,qt(0.8,0.6),Fn,-22.78,1.8,a);k(t,Lt(5,1,5),ti,-14,0.5,4),k(t,Lt(6,1.6,3.6),ti,-13.5,0.8,-5);for(let[a,l]of[[-8,-7],[-8,7],[-5,-4],[-5,0],[-5,4]])Qs(t,a,l);for(let a of[-12.7,12.7])for(let l=0;l<15;l++)k(t,qt(0.75,0.9,10),Tn,s(l),0.4,a),k(t,Lt(0.6,8,0.6),Si,s(l),-5,a),k(t,Lt(2.44,2.5,2.5),Fn,s(l),-2.65,a);return t},Gy=()=>{let t=new pe;ki(t,18.4,21,11735580,(n)=>{[[Fy,1.58,1],[By,16.82,-1]].forEach(([i,s,r])=>i.forEach((o,a)=>{let l=10.5+(a-3.5)*2.54;bl(n,s,l,0.95),le(n,o,s+r*1.35,l,1.05,"#fff",r>0?"left":"right")}))},1.4),k(t,Lt(4.6,1.1,6.6),ti,0,0.6,-1.5),k(t,Lt(3,1.8,2),rt(13208124,0.5),0,0.9,7.4),Qs(t,1.6,4.6),Qs(t,-1.6,4.6);for(let n of[-7.62,7.62])for(let i=0;i<8;i++){let s=(i-3.5)*2.54;k(t,qt(0.7,0.9,10),Tn,n,0.4,s),k(t,Lt(0.6,8,0.6),Si,n,-5,s),k(t,Lt(2.5,2.5,2.44),Fn,n,-2.65,s)}return t},Vy=()=>{let t=new pe;k(t,qt(4,11.5),rt(16777215,0.45,0,{map:yn(25,11.5,(n)=>{n.fillStyle="#10131f",n.fillRect(0,0,25,11.5);for(let i of[3.2,15.8])le(n,"330µF",i+3,4.4,2.1),le(n,"25V",i+3,7.4,2.1)})}),0,7,0),k(t,qt(3.7,0.3),ve,0,12.8,0);let e=k(t,new Or(4.04,4.04,11.3,16,1,!0,-0.4,0.8),rt(15132910,0.5,0,{side:li}),0,7,0);e.castShadow=!1;for(let[n,i]of[[-1.8,3.4],[1.8,2.6]])k(t,qt(0.35,i),ve,0,1.3-i/2+0.6,n);return t},Su=new pe,K={},Jp=(t)=>String.fromCharCode(64+t),Yt=(t,e)=>{let n=new pe;e(n),Su.add(n),K[t]=n},$p=(t,e)=>{let n=(s)=>25+(e?-s:s),i=(s,r,o,a,l,c)=>{t.fillStyle=l,t.beginPath(),t.arc(s,r,o,0,7),t.fill(),t.fillStyle=c,t.beginPath(),t.arc(s,r,a,0,7),t.fill()};for(let s=1;s<=24;s++){for(let r=1;r<=18;r++)i(35+Le(s),n(je(r)),0.92,0.5,"#e9ecea","#0b2018");for(let r of[1.4,48.6])if(!(e&&r<9&&s>10&&s<15))le(t,Jp(e?25-s:s),35+Le(s),r,1.25,"#bfe6d2")}if(e)le(t,"5X7CM",35,1.4,1.5,"#bfe6d2");t.fillStyle="#e8d9a0";for(let s of[2.7,67.3])for(let r=2;r<=17;r++)t.beginPath(),t.roundRect(s-1.5,n(je(r))-0.85,3,1.7,0.85),t.fill();for(let s of[2.7,67.3])for(let r of[2.7,47.3])i(s,r,1.45,1.1,"#cfe3d8","#0b2018")};Yt("board",(t)=>ki(t,70,50,748359,(e)=>$p(e),1.6,(e)=>$p(e,!0)));Yt("ruler",(t)=>{for(let e of[1,-1]){let n=k(t,new Hn(84,62),rt(16777215,0.6,0,{transparent:!0,map:yn(84,62,(i)=>{for(let s=1;s<=24;s++)for(let r of[2.6,59.4])le(i,Jp(e>0?s:25-s),42+Le(s),r,2.1,"#ffc857");for(let s=1;s<=18;s++)for(let r of[3.4,80.6])le(i,String(19-s),r,31+e*je(s),1.8,"#7cf29a")})}),0,e>0?-0.2:-1.4,0);n.rotation.x=-e*Ft/2,n.castShadow=!1}});Yt("marks",(t)=>{let e=k(t,new Hn(70,50),rt(16777215,0.5,0,{transparent:!0,map:yn(70,50,(n)=>{for(let i in zi){let[s,r,o]=zi[i],a=35+Le(s)-1.2,l=Le(r)-Le(s)+2.4;n.strokeStyle=ky[i],n.lineWidth=0.5,n.strokeRect(a,25+je(o)-1.2,l,2.4)}})}),0,0.06,0);e.rotation.x=-Ft/2,e.castShadow=!1});Yt("sockEsp",(t)=>{xl(t,er,16,Ie,1),xl(t,er,16,_e,1)});Yt("sockDrv",(t)=>{for(let e of Sl){let n=new pe;for(let i of yu)for(let s=0;s<8;s++)xl(n,i,1,e+s,1);t.add(n)}});Yt("joints",(t)=>{for(let e of[Ie,_e])for(let n=0;n<16;n++)xu(t,er+n,e);for(let e of Sl)for(let n of yu)for(let i=0;i<8;i++)xu(t,n,e+i)});var Vr=rt(13666894,0.35,0.85);Yt("rails",(t)=>{for(let e in zi){let[n,i,s]=zi[e],r=new pe,o=Le(i)-Le(n);r.position.set((Le(n)+Le(i))/2,-2.3,je(s)),k(r,qt(0.55,o),Vr).rotation.z=Ft/2;for(let a of[-1,1])k(r,new Nn(0.55,12,8),Vr,a*o/2,0,0),k(r,qt(0.5,3.4),Vr,a*o/2,1.7,0);t.add(r)}});Yt("railDots",(t)=>{for(let e in zi){let[n,i,s]=zi[e];for(let r of[n,Math.round((n+i)/2),i]){let o=k(t,new Nn(1.15,16,12),Tn,Le(r),-2.2,je(s));o.scale.y=0.8}}});Yt("sleeves",(t)=>{for(let e in zi){let[n,i]=zi[e];k(t,qt(1.05,Le(i)-Le(n)+1.4),rt(14688300,0.45)).rotation.z=Ft/2}});Yt("tRail",(t)=>{for(let e in zi){let[n,i,s]=zi[e],r=new pe;for(let o of[n,i])k(r,new ms(1.25,0.3,8,24),rt(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8}),Le(o),-1.9,je(s)).rotation.x=Ft/2;t.add(r)}});Yt("caps",(t)=>{for(let[e]of Zp){let n=Vy();n.position.set(Le(e),0,je(16)),t.add(n)}});Yt("links",(t)=>{let e=(n,i,s,r,o,a=0.6)=>{let l=new pe,c=new C(Le(n),-2.4,je(i)),d=new C(Le(s),-2.4,je(r)),h=new Ln([c,new C(c.x+a,-4.4,c.z+Math.sign(d.z-c.z)*2.2),new C(d.x+a,-4.4,d.z-Math.sign(d.z-c.z)*2.2),d],!1,"centripetal");k(l,new Un(h,50,0.85,12),o);for(let u of[c,d])k(l,new Nn(1.1,14,10),Tn,u.x,u.y,u.z);t.add(l)};e(1,Ie,1,15,rt(14826318,0.45),-1.6),e(2,_e,2,17,rt(2894390,0.45)),e(1,_e,2,9,rt(15911244,0.45),0.3)});var Hy=rt(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8}),vl=(t,e,n)=>{k(t,new ms(1.15,0.28,8,24),Hy,Le(e),0.3,je(n)).rotation.x=Ft/2};Yt("tEsp",(t)=>{for(let e of[Ie,_e])for(let n=0;n<15;n++)vl(t,er+n,e)});Yt("tDrv",(t)=>{for(let e of Sl){let n=new pe;for(let i of yu)for(let s=0;s<8;s++)vl(n,i,e+s);t.add(n)}});Yt("tCap",(t)=>{for(let[e]of Zp){let n=new pe;vl(n,e,15),vl(n,e,17),t.add(n)}});var _s=new C(0,-1,0),gs=(t,e,n,i)=>t.quaternion.setFromUnitVectors(_s,new C(e,n,i).normalize());Yt("iron",(t)=>{let e=new pe;k(e,qt(1.3,7,20,0.25),rt(13209434,0.35,0.8),0,3.5,0),k(e,qt(2,16),ve,0,15,0),k(e,qt(3.4,3),rt(2763312,0.6),0,24,0),k(e,qt(3,34),rt(4156415,0.5),0,42,0),gs(e,0.55,1,0.5),t.add(e);let n=new pe;k(n,qt(0.4,40,10),rt(14672874,0.3,0.9),0,20,0),gs(n,-0.9,1,0.35),t.add(n)});var yl=(t,e)=>{let n=new pe;return k(n,qt(0.7,9,14,0.12),ve,0,4.5,0),k(n,qt(2.1,26,20,1.6),rt(e,0.5),0,22,0),k(n,qt(2.8,1.6),rt(e,0.5),0,10,0),n.scale.setScalar(0.75),t.add(n),n};Yt("probes",(t)=>{gs(yl(t,14826318),0.45,-1,-0.25),gs(yl(t,2434348),-0.45,-1,-0.25)});Yt("usb",(t)=>{k(t,Lt(8,2.4,8.4,1),ve,-4,0,0),k(t,Lt(17,6,11,1.6),rt(3355451,0.6),-15.5,0,0);let e=new Ln([new C(-23,0,0),new C(-34,-2,0),new C(-50,-10,8),new C(-75,-14.5,26)]);k(t,new Un(e,40,1.7,12),rt(3355451,0.6))});Yt("led",(t)=>{k(t,Lt(1.4,0.8,0.9),rt(16722474,0.3,0,{emissive:16720418,emissiveIntensity:3}),-14.6,13,je(8)+9.2)});Yt("esp",(t)=>{let e=zy();e.position.set(Le(er+7),12.5,je(8)),t.add(e)});Yt("drv",(t)=>{for(let e of Sl){let n=Gy();n.position.set(Le(21),12.5,je(e+3.5)),t.add(n)}});var Qe=(t,e)=>t.position.y=e,Yn=(t)=>K[t].children,ko=K.iron.children,Kp=(t,e,n,i=-1.9)=>{ko[0].position.set(t,i-n,e),ko[1].position.set(t-0.3,i-0.2-n*1.6,e)};for(let t of ko)t.scale.setScalar(0.6);ko[0].quaternion.setFromUnitVectors(_s,new C(-0.5,1,0.45).normalize());ko[1].quaternion.setFromUnitVectors(_s,new C(0.8,1,0.3).normalize());var fT=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((t)=>new Vn().setFromUnitVectors(_s,new C(...t).normalize())),pT=[[0.45,1,0.3],[-0.45,1,0.3]].map((t)=>new Vn().setFromUnitVectors(_s,new C(...t).normalize()));var ze=(t)=>String.fromCharCode(153-t.charCodeAt(0))+t.slice(1),ke=(t,e,n,i,s,r,o)=>({id:t,side:"under",a:e,an:n,b:i,bn:s,col:r,thick:o}),Gi={drvPower:[ke("v1","K4","BAT row","X11","Driver 1, VM","red",1),ke("g1","P2","GND row","X13","Driver 1, GND","black",1),ke("v2","L4","BAT row","X2","Driver 2, VM","red",1),ke("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[ke("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),ke("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),ke("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),ke("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),ke("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),ke("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[ke("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),ke("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[ke("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),ke("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),ke("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),ke("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[ke("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),ke("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),ke("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),ke("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[ke("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[ke("wl","E4","5V row","whiteL","white lights, resistors","red"),ke("ws","I6","ESP32 pin 18","whiteS","white lights, short legs","white"),ke("rs","J6","ESP32 pin 19","redL","red lights, resistors","yellow"),ke("rg","K2","GND row","redS","red lights, short legs","black"),ke("ol","C16","ESP32 pin 13","leftL","left yellow light, resistor","orange"),ke("or","O6","ESP32 pin 23","rightL","right yellow light, resistor","blue"),ke("og","M2","GND row","turnS","yellow lights, short legs","black")]},zo=(t)=>Gi[t].map((e)=>[e.a,e.an,e.b,e.bn,["w_"+e.id]]),jp=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],Qp=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],Ml=(t,e,n,i)=>i.slice(1).map((s,r)=>[n+(e-r),`Driver ${t}, ${i[r]}`,n+(e-r-1),`Driver ${t}, ${s}`,[]]),Hr={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},Mu=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:zo("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:zo("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:zo("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:zo("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:zo("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([t,e])=>Hr[t][0]<Hr[e][0]?[...Hr[t],...Hr[e],[]]:[...Hr[e],...Hr[t],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:Ml(1,18,"R",jp)},{k:"d1r",n:"Driver 1, motor side",p:Ml(1,18,"X",Qp)},{k:"d2l",n:"Driver 2, ESP32 side",p:Ml(2,9,"R",jp)},{k:"d2r",n:"Driver 2, motor side",p:Ml(2,9,"X",Qp)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([t,e,n,i])=>[t,"ESP32 pin "+e,n,"ESP32 pin "+i,[]])}],Wy="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),Xy="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),tm=(t)=>String.fromCharCode(65+t),em=(t,e)=>t.map((n,i)=>[tm(i)+e,"ESP32 pin "+n,tm(i+1)+e,i<14?"ESP32 pin "+t[i+1]:"empty leg",[]]),Wr=(t)=>Mu.find((e)=>e.k==t),gT=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},Wr("rows"),Wr("apart"),{k:"e16",n:"ESP32 legs, row 16",p:em(Wy,16)},{k:"e6",n:"ESP32 legs, row 6",p:em(Xy,6)},Wr("d1l"),Wr("d1r"),Wr("d2l"),Wr("d2r")],wl={k:"motor",n:"The 4 motors",ok:1,p:Gi.motors.map(([t,e,n,i,s],r)=>[e,`${t}, ${n}`,i,`${t}, ${s}`,[]])},wu={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((t)=>[...t,[]])},Tu={k:"lgap",n:"Light wires touch nothing else",p:[["I6","ESP32 pin 18","J6","ESP32 pin 19",[]],["H6","ESP32 pin 5","I6","ESP32 pin 18",[]],["J6","ESP32 pin 19","K6","ESP32 pin 21",[]],["I6","ESP32 pin 18","I4","BAT row, row 4",[]],["J6","ESP32 pin 19","J4","BAT row, row 4",[]],["E4","5V row, row 4","E2","GND row, row 2",[]]]},Eu={k:"ygap",n:"Yellow wires touch nothing else",p:[["O6","ESP32 pin 23","N6","ESP32 pin 22",[]],["C16","ESP32 pin 13","D16","ESP32 pin 12",[]],["A16","ESP32 pin VIN","C16","ESP32 pin 13",[]],["O6","ESP32 pin 23","O4","BAT row, row 4",[]]]};var qy=(t)=>new C(...t),nm=(t,e,n,i)=>k(t,new Un(new Ln(e.map(qy),!1,"centripetal"),40,n,10),i),nr=(t,e,n,i,s,r,o,a=28)=>{let l=k(t,qt(e,n,a),i,s,r,o);return l.rotation.x=Ft/2,l},Yy=rt(1052692,0.7),$y=[15759900,15759900,7027222,13214266],Xr=(t,e)=>[t-3,e,51],ir=(t,e)=>[t-3,e,38],sr=(t,e)=>[t+3,e,55];function Tl(t,e,n,i){let s=i==16777215;Yt(t+"A",(r)=>{let o=rt(s?15331583:i,0.18,0,{transparent:!0,opacity:s?0.55:0.72,emissive:i,emissiveIntensity:s?0.06:0.18});nr(r,2.9,1,o,e,n,71),nr(r,2.5,5.6,o,e,n,74.2),k(r,new Nn(2.5,28,18),o,e,n,77),k(r,Lt(1.5,0.5,3.4),ve,e-1,n,73.4),k(r,Lt(0.9,0.5,4.2),ve,e+1,n,73.8),nm(r,[[e-1.27,n,71],[e-1.27,n,68.4],[e-3,n,65],[e-3,n,58],[e-3,n,50.6]],0.32,ve),nm(r,[[e+1.27,n,71],[e+1.27,n,68.4],[e+3,n,65],[e+3,n,60],[e+3,n,54.8]],0.32,ve)}),Yt(t+"R",(r)=>{let o=rt(14205588,0.55);nr(r,0.3,13.6,ve,e-3,n,44.6,10),nr(r,1.05,4.4,o,e-3,n,44.6);for(let a of[-1,1])nr(r,1.3,1.5,o,e-3,n,44.6+a*2.4);$y.forEach((a,l)=>nr(r,l==3?1.33:1.09,0.55,rt(a,0.5),e-3,n,[46.5,45.4,44.2,42.2][l]))}),Yt(t+"B",(r)=>{let o=k(r,new Nn(0.85,18,12),Tn,...Xr(e,n));o.scale.z=1.8}),Yt(t+"H",(r)=>[[Xr(e,n),5],[ir(e,n),6],[sr(e,n),6]].forEach(([o,a])=>nr(r,1.05,a,Yy,o[0],o[1],o[2]-0.4,20))),Yt(t+"G",(r)=>{for(let[o,a]of[[4,0.5],[7,0.2]]){let l=k(r,new Nn(o,24,16),new Po({color:s?16777215:i,transparent:!0,opacity:a,depthWrite:!1}),e,n,76);l.castShadow=l.receiveShadow=!1}})}function im(t){let e=[];for(let a in K)if(a.startsWith("w_")){let[,l,c]=K[a].children;e.push({id:a,o:[K[a]],e:[l.position,c.position]})}for(let a of["mbred","mbblk"])if(K[a])e.push({id:a,o:[K[a]],e:[]});if(K.links?.children.forEach((a,l)=>e.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),K.mstub)for(let a=0;a<K.mstub.children.length;a+=2){let[l,c]=K.mstub.children.slice(a,a+2);e.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>K[a]?a=="dmm"?K[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):K[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(K).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return t.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of e)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((d)=>o(c,d)))))l.o.forEach(a)}),t.show=(a)=>{Object.assign(i,a),t.repose()},t.shown=()=>e.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||K.links.visible)&&(a.id!="mstub"||K.mstub.visible)).map((a)=>a.id),t}var Zy=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],Jy=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],on=10,De=17,Iu=0,Cu=2,Go=(t)=>t*Ft/10,El=(t,e)=>[Math.sin(Go(t))*e,Cu-Math.cos(Go(t))*e],qr=(t)=>new C(...t),Pu={red:[23,38],black:[23,52]},Yr="",$n,rr,om,Al;Yt("dmm",(t)=>{$n=new pe,t.add($n),k($n,Lt(70,24,126,5),rt(1710623,0.6),0,12,0);let e=k($n,new Hn(66,122),rt(16777215,0.6,0,{map:yn(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of Jy)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,Cu,30,Go(s)-Ft/2-0.11,Go(r)-Ft/2+0.11),i.stroke();Zy.forEach((s,r)=>{let[o,a]=El(r,24.6);le(i,s,o,a,r==on||r==De?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=El(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=El(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}le(i,"DCV",-27,-25,3.4,"#fff"),le(i,"ACV",27,-25,3.4,"#fff"),le(i,"Ω",-14,32,4.4,"#4fc06a"),le(i,"DT-830B",-18,42,4,"#fff"),le(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),le(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),le(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),le(i,"COM",12.5,52,3.4,"#fff"),le(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);e.rotation.x=-Ft/2,e.castShadow=!1;for(let[i,s]of[[29,32],...Object.values(Pu)])k($n,qt(3.4,0.8),Fn,i==29?29:i,24.3,s);let n=k($n,new Hn(50,21),rt(16777215,0.35,0,{map:yn(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!Yr)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle",i.textAlign=Yr=="1"?"left":"right",i.fillText(Yr,Yr=="1"?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Ft/2,n.castShadow=!1,om=n.material.map,rr=new pe,rr.position.set(0,24,Cu),$n.add(rr),k(rr,qt(17,4,48),rt(986899,0.5),0,2,0),k(rr,Lt(8,5,32,1.5),rt(2105382,0.5),0,5.5,0),k(rr,Lt(1.6,0.5,9),rt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),Al=k($n,new ms(4.3,0.55,10,32),rt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),Al.rotation.x=Ft/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=Pu[i];k($n,qt(3,9),rt(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=yl(t,i);s.name="tip"}for(let i of[14164783,2434348])k(t,new Xn,rt(i,0.5)).name="lead";for(let i of[0,1]){let s=k(t,new ms(2.6,0.45,8,32),new Po({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Ft/2}});var Du=(t)=>K.dmm.children.filter((e)=>e.name==t),Au=Du("tip"),Ky=Du("lead"),jy=Du("halo"),Qy=(t)=>{if(t!=Yr)Yr=t,om.userData.go()},t1=(t)=>{let e=Math.floor(t);return Go(e)+(t-e)*Ft/10},e1=(t)=>{rr.rotation.y=-t1(t);let[e,n]=El(Math.round(t),24.6);Al.position.set(e,24.6,n),Al.visible=Math.round(t)!=0},Vi=(t,e,n)=>new Vn().setFromUnitVectors(_s,qr([t,e,n]).normalize()),n1={1:[Vi(0.4,-1,-0.75),Vi(-0.4,-1,-0.75)],"-1":[Vi(0.4,1,0.75),Vi(-0.4,1,0.75)]},Te=2.8,an=1.5;function ye(t,{to:e=on,from:n=e,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:d,lean:h,halo:u=1,lead:m=an,good:g=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let b=m+t.length*Te+0.2,p=e==De?"0.00":"1",_=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],w=(E)=>{let T=Math.floor((E-m)/Te);return E<m?[-1,0]:[Math.min(T,t.length-1),E-m-Math.min(T,t.length-1)*Te]};return{play:{d:b,f:(E)=>{c?.(E),$n.position.set(...i),$n.scale.setScalar(s),$n.rotation.x=o>0?0:Ft;let T=Rt(E,0.2,1.1),[f,S]=w(E),P=(q)=>t[q]?.[8]??e,N=P(Math.max(f,0)),I=N==De+1?"00.0":N==on?"1":"0.00";e1(f<1?n+(N-n)*T:P(f-1)+(N-P(f-1))*Rt(S,0.1,0.75));let G=f<1?_:t[f-1],U=f<0?_:t[f],O=Rt(S,0,0.85),W=f>=0&&S>0.85&&!t[f][7],j=f<0?"":t[f][2];Qy(Cl&&W?j=="1"?"00.3":I:n==Iu&&E<0.5?"":!W?I:S<1.05&&j!="1"&&N==De?(+j*0.93).toFixed(2):j),Au.forEach((q,H)=>{if(q.scale.setScalar(r*0.75),q.quaternion.copy((h||n1[o])[H]),q.position.set(...[0,1,2].map((Z)=>G[H][Z]+(U[H][Z]-G[H][Z])*O)),G[H].some((Z,Pt)=>Math.abs(Z-U[H][Pt])>0.1))q.position.y+=o*Math.sin(O*Ft)*14;if(W&&!H&&t[f][9])q.position.x+=t[f][9]*Rt(S,1.1,2.6);q.updateMatrix()}),jy.forEach((q,H)=>{if(q.visible=W,W){if(q.position.set(...U[H]),q.position.y+=o*0.3,!H&&t[f][9])q.position.x+=t[f][9]*Rt(S,1.1,2.6);q.scale.setScalar(u*r*(0.75+0.3*Math.abs(Math.sin((S-0.85)*4)))),q.material.color.set(Cl?16727536:U[3]===!1?16762967:8188570)}}),$n.updateMatrix(),Ky.forEach((q,H)=>{let[Z,Pt]=Pu[H?"black":"red"],bt=qr([Z,32,Pt]).applyMatrix4($n.matrix),Q=qr([0,36,0]).applyMatrix4(Au[H].matrix),at=qr([0,1,0]).applyQuaternion(Au[H].quaternion),Nt=i[1]+o*3,lt=new Ln([bt,bt.clone().add(qr([5,o*5,0])),qr([bt.x+(Q.x-bt.x)*0.5,Nt+o*(10+H*3),Math[o>0?"max":"min"](bt.z,Q.z)+o*(4+H*5)]),Q.clone().addScaledVector(at,11),Q],!1,"centripetal");q.geometry.dispose(),q.geometry=new Un(lt,48,0.95*r/1.5,8)});let F=new Set(f>=0&&(W||t[f][7]&&S>1.3)?t[f][4]||[]:[]);for(let q of Ru)if(!F.has(q))sm(q).material=rm[q],Ru.delete(q);for(let q of F){let H=sm(q);if(H.material!=Rl)rm[q]=H.material,H.material=Rl,Ru.add(q)}},lead:m,list:t},say:(E)=>{let[T,f]=w(E);if(T<0)return[];if(t[T][7])return[[t[T][5],...a]];if(t[T][6]==="")return[[t[T][5],...a]];let S=t[T][6]||(t[T][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(d?"":`${T+1} of ${t.length}: `)+t[T][5],...a],[`Good: ${S}`,...g,"good"]]}}}var sm=(t)=>{let[e,n]=t.split(":"),i=K[e];return n?i.children[n].children[0]:i.children[0]},Rl=rt(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),Ru=new Set,rm={};var Cl=!1,am=()=>Cl,lm=(t)=>{Cl=!!t,Rl.color.set(t?16727536:8188570),Rl.emissive.set(t?14684368:4186218)};var Il=(t)=>[Le(t.charCodeAt(0)-64),-2.9,je(19-+t.slice(1))],Mi=(t,e,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",t,e],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",e]],Vo=(t)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",t]],Dl="Batteries, ESP32 and drivers <b>out</b>, no USB cable. Dial on <b>200 Ω</b>.",$r="Must be connected",Ll="Must not touch",wi="Measure volts",Nl="Measure parts";Yt("blob",(t)=>{k(t,new Nn(1,18,12),rt(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var Lu=(t)=>/ row/.test(t),i1=[Vi(0.95,1,0.12),Vi(-0.95,1,0.12)],Pl=([t,e])=>Math.hypot(t[0]-e[0],t[2]-e[2])<4;function or(t,e,n={}){let i=t.p.map(([o,,a])=>[Il(o),Il(a)]),s=(o)=>Math.max(0,Math.min(t.p.length-1,Math.floor((o-an)/Te))),r=t.p.map(([o,,a,,l],c)=>[...i[c],n.read||(t.ok?"00.4":"1"),!!t.ok,l,t.ok?`${ze(o)} to ${ze(a)}`:`${ze(o)} and ${ze(a)}, not connected`,n.good]);return{hide:1,h:"",t:"",on:[...e,"dmm","blob"],flip:1,far:1,view:n.view||[134,92,5,-20],lab:[],zoom:(o)=>{let a=s(o),[l,c]=i[a],d=ze(t.p[a][0]),h=ze(t.p[a][2]);return Pl(i[a])?[{p:l.map((u,m)=>(u+c[m])/2),w:24,q:`Red ${d}, black ${h}`,marks:[[d,-1,...l],[h,1,...c]]}]:[{p:l,w:15,q:`Red tip: ${d}`,c:"rd"},{p:c,w:15,q:`Black tip: ${h}`}]},...ye(r,{plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,halo:Pl(i[0])?0.5:0.75,lean:i1,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:(o)=>{let[a,l]=i[s(o)],c=K.blob.children[0];K.blob.visible=am()&&!t.ok&&Pl([a,l]),c.position.set((a[0]+l[0])/2,-2.9,(a[2]+l[2])/2),c.rotation.y=Math.abs(a[0]-l[0])>1?Ft/2:0}})}}var cm=(t)=>t.split(",")[0],um=[["A16","A4"],["B6","B2"],["A6","B10"]],dm=[...um,...["drvPower","drv3v3","standby","front","rear"].flatMap((t)=>Gi[t].map((e)=>[e.a,e.b]))],hm=(t,e,n)=>{if(Lu(e))return"";let i=n.flatMap(([s,r])=>s==t?[ze(r)]:r==t?[ze(s)]:[]);return i.length?`${i.length} wire${i.length>1?"s":""} here: to ${i.join(" and ")}`:n==dm?"No wire here":""},s1=(t,e)=>t.p.map(([n,i,s,r],o)=>{let a=ze(n),l=ze(s);return{a:[a,i,e&&hm(n,i,e)],b:[l,r,e&&hm(s,r,e)],q:t.ok?Mi(t.wire===0?`The bare wire is not joined at <b>${a}</b> or <b>${l}</b>. Heat both places again and add solder.`:`First press the tips harder on bare solder. Still a 1? One end must be at <b>${a}</b>, the other at <b>${l}</b>. Count the holes again.${Lu(i)||Lu(r)?" On the row side, any hole of that row is fine.":""} Then solder the loose end again.`):Vo(Pl([Il(n),Il(s)])?`<b>${a}</b> and <b>${l}</b> are joined, but they must be apart. Look for solder or a thin loose strand between them. Clean the iron, then pull its tip through the gap. Do not put in the batteries, the ESP32 or the drivers before this is fixed.`:`The ${cm(i)} and the ${cm(r)} are joined. Do <b>not</b> put in the batteries. Wait 5 seconds and read again, because the number can jump first. Still below 50? Send me a photo of this side of the board.`)}}),ar=(t,e,n,i,s=Dl+" Turn the board over, X at the USB end.")=>({k:t.k,n:t.n,g:t.ok?$r:Ll,step:e,s:n,set:t.k=="apart"?s+" Wait until the number stops.":s,items:s1(t,i==1?um:i==3?dm:0)});var Zr=new Fr({color:16101376}),r1=new Fr({color:13209344}),Ul=rt(3812352,0.9),Nu=rt(1315863,0.38),o1=rt(12172482,0.38,0.75),fm=rt(14262362,0.3,0.85),pm=rt(15331826,0.3,0,{transparent:!0,opacity:0.62,side:li}),gm=(t,e,n)=>new rn(new el(t,{depth:e,bevelEnabled:!1,curveSegments:20}),n),Ol=(t,e,n,i,s)=>{let r=gm(e,n,s);return r.rotation.x=Ft/2,r.position.y=i+n,r.castShadow=r.receiveShadow=!0,t.add(r),r},Fl=(t,e,n,i,s)=>{let r=gm(e,i,s);return r.rotation.y=Ft/2,r.position.set(n,9.4,0),r.castShadow=r.receiveShadow=!0,t.add(r),r},mm=(t,e,n,i,s)=>{let r=new ps;return r.moveTo(t+i,-n),r.lineTo(e-s,-n),r.quadraticCurveTo(e,-n,e,-n+s),r.lineTo(e,n-s),r.quadraticCurveTo(e,n,e-s,n),r.lineTo(t+i,n),r.quadraticCurveTo(t,n,t,n-i),r.lineTo(t,-n+i),r.quadraticCurveTo(t,-n,t+i,-n),r},Bl=(t,e)=>{let n=new go;return e(n),t.holes.push(n),t},Uu=(t,e)=>{let n=new ps,i=Math.asin(e/t);return n.absarc(0,0,t,-i,i,!1),n.absarc(0,0,t,Ft-i,Ft+i,!1),n},kl=[[-21.2,18.1,-8.9],[-21.2,18.1,8.9]];function Ou(){let t=new pe;Ol(t,mm(0,37.4,11.25,0.6,4),18.8,0,Zr),Fl(t,Uu(11.4,9.2),-10.5,10.6,Zr),k(t,Lt(10,15,19.6,0.8),Zr,-5.2,9.4,0);{let e=mm(37,42.2,2.8,0.2,1.2);Bl(e,(n)=>n.absarc(39.8,0,1.5,0,Ft*2,!0)),Ol(t,e,2.2,8.3,Zr)}k(t,Lt(37.2,0.12,22.7),r1,18.7,9.4,0);for(let e of[18.85,-0.05])for(let n of[-8.8,8.8])k(t,qt(1.6,0.1,20),Ul,5.4,e,n).castShadow=!1;for(let e of[-9.2,9.2])k(t,qt(0.9,0.1,16),Ul,1.6,18.85,e).castShadow=!1,k(t,qt(0.7,0.1,16),Ul,34.6,18.85,e).castShadow=!1,k(t,qt(1.7,0.5,16),ve,2.6,-0.2,e*0.66);k(t,qt(1.9,1.6,20),Zr,14.4,-0.7,0);{let e=k(t,new Hn(6,12),rt(16777215,0.6,0,{transparent:!0,map:yn(6,12,(n)=>{n.strokeStyle="#d99f00",n.lineWidth=0.5,n.beginPath(),n.roundRect(0.6,0.6,4.8,10.8,1.6),n.stroke(),n.beginPath();for(let[i,s,r,o]of[[1.7,3,4.3,3],[1.7,5,4.3,5],[3,3,3,5],[1.7,7,4.3,7],[1.7,9,4.3,9],[3,7,3,9]])n.moveTo(i,s),n.lineTo(r,o);n.stroke()})}),4.4,18.87,0);e.rotation.x=-Ft/2,e.castShadow=!1}k(t,qt(2.7,37,24),Bo,25.3,9.4,0),k(t,qt(1,0.1,16),Ul,25.3,27.95,0),Fl(t,Uu(10,7.7),-18.6,8.4,o1),Fl(t,Uu(10.05,7.75),-23.6,5.2,Nu);{let e=k(t,qt(6,1.6,32),Nu,-24.2,9.4,0);e.rotation.z=Ft/2;let n=k(t,qt(1,1.6,16),ve,-25.6,9.4,0);n.rotation.z=Ft/2}for(let e of[-9.9,9.9])k(t,Lt(3,3.6,0.5),Nu,-19.4,9.4,e);for(let e of[18.5,-0.5]){let n=new ps;for(let[i,[s,r]]of[[-25.4,-4.4],[-13.4,-4.4],[-12.2,-6],[-3.4,-6],[-3.4,6],[-12.2,6],[-13.4,4.4],[-25.4,4.4]].entries())n[i?"lineTo":"moveTo"](s,r);Bl(n,(i)=>{i.moveTo(-10.8,-3.2),i.lineTo(-10.8,3.2),i.lineTo(-5.2,3.2),i.lineTo(-5.2,-3.2)}),Ol(t,n,0.8,e,pm).castShadow=!1,k(t,Lt(2.6,1.8,4.6,0.3),Zr,-7,e>0?19.2:-0.4,0)}{let e=new ps;e.absellipse(0,0,8,9.9,0,Ft*2,!1),Bl(e,(n)=>n.absellipse(0,0,4.9,6.3,0,Ft*2,!0)),Fl(t,e,-26,0.8,pm).castShadow=!1}for(let e of[-1,1]){let n=new ps;n.moveTo(-22.5,e*4.2),n.lineTo(-19.9,e*4.2),n.lineTo(-19.9,e*10.2),n.lineTo(-20.6,e*10.9),n.lineTo(-21.8,e*10.9),n.lineTo(-22.5,e*10.2),Bl(n,(s)=>s.absellipse(-21.2,e*8.9,0.75,1.1,0,Ft*2,!0));let i=Ol(t,n,0.4,17.5,fm);i.material=fm}return t}function Fu(){let t=new pe,e=k(t,new Nn(3.4,28,18),rt(13202474,0.5),-21.2,21,0);e.scale.y=0.42;let n=k(t,new Hn(5,2.6),rt(16777215,0.6,0,{transparent:!0,map:yn(5,2.6,(i)=>le(i,"104",2.5,1.3,2,"#2a1408"),24)}),-21.2,22.5,0);n.rotation.set(-Ft/2,0,-Ft/2),n.castShadow=!1;for(let[i,s,r]of kl)k(t,new Un(new Ln([[i,20.6,Math.sign(r)*2.6],[i,20.7,Math.sign(r)*5.4],[i,19.6,r*0.92],[i,s-0.8,r]].map((o)=>new C(...o)),!1,"centripetal"),24,0.3,8),ve);return t}var _m=0.213,bm=3.5,Ho=(t,e,n,i,s)=>{let r=new pe;return r.position.set(e,n,i),r.rotation.y=s,t.position.y=bm,t.rotation.z=_m,r.add(t),r},Bu=(t,e,n,i,s)=>{let r=new C(...t).applyAxisAngle(new C(0,0,1),_m);return r.y+=bm,r.applyAxisAngle(new C(0,1,0),s),[r.x+e,r.y+n,r.z+i]};var ct=-9,tc={red:14688300,black:2434348,white:15790314,orange:15764012,yellow:15910962,green:3650394,blue:3836896,purple:10117848},We=(t,e)=>[Le(t.charCodeAt(0)-64),e,je(19-+t.slice(1))],Es=(t)=>new C(...t),dr=(t,e,n,i)=>Yt(t,(s)=>{let r=new pe;r.position.set(e,ct,n),i(r),s.add(r)}),Xu=(t,e,n,i,s,r)=>{let o=k(t,new Hn(e,n),rt(16777215,0.6,0,{transparent:!0,map:yn(e,n,s,r)}),0,i,0);return o.rotation.x=-Ft/2,o.castShadow=!1,o};dr("holder",-150,-36,(t)=>{k(t,Lt(77,2,41,0.6),Fn,0,1,0);for(let e of[-20,0,20])k(t,Lt(77,14,1.6,0.4),Fn,0,8,e);for(let e of[-37.8,37.8])k(t,Lt(1.6,14,41,0.4),Fn,e,8,0);for(let[e,n]of[[-36,-10],[36,10]])for(let i=0;i<4;i++){let s=k(t,new ms(5.4-i*0.9,0.5,8,24),ve,e-Math.sign(e)*i*1.3,10,n);s.rotation.y=Ft/2}for(let[e,n]of[[36,-10],[-36,10]])k(t,qt(3.6,1.6),Si,e,10,n).rotation.z=Ft/2;for(let[e,n]of[[39,-10],[39,10],[-39,10]])k(t,qt(2.6,0.9,6),Si,e,10,n).rotation.z=Ft/2;k(t,qt(0.45,20),ve,-36,7.5,0).rotation.x=Ft/2,Xu(t,70,38,2.1,(e)=>{e.save(),le(e,"-",14,9,7,"#c9c5dd"),le(e,"+",58,9,7,"#c9c5dd"),le(e,"+",12,29,7,"#c9c5dd"),le(e,"-",56,29,7,"#c9c5dd"),e.restore()})});dr("cells",-150,-36,(t)=>{for(let[e,n]of[[-10,1],[10,-1]]){let i=new pe,s=k(i,qt(9.1,65,40),rt(16777215,0.45,0,{map:yn(57,65,(r)=>{r.fillStyle="#2f9e52",r.fillRect(0,0,57,65);for(let o of[14,42])le(r,"18650",o,26,5,"#fff"),le(r,"3.7V",o,34,5,"#fff")},10)}));k(i,qt(9.12,0.8,40),rt(15263976,0.5),0,32.6,0),k(i,qt(3,1.6),ve,0,33.6,0),i.rotation.z=-n*Ft/2,i.position.set(0,11.4,e),t.add(i);for(let[r,o]of[["+",n*25],["-",-n*25]]){let a=Xu(t,12,12,20.6,(l)=>{l.fillStyle=r=="+"?"#d42b3a":"#15151a",l.beginPath(),l.arc(6,6,5.4,0,7),l.fill(),le(l,r,6,6.3,9,"#fff")});a.position.x=o,a.position.z=e}}});dr("fuse",-92,28,(t)=>{let e=(n,i,s,r)=>{k(t,qt(n,i,32),s,r,7,0).rotation.z=Ft/2};e(6.4,13,rt(1776416,0.5),11),e(7.6,3,rt(2763312,0.5),3.5),e(7,1.6,rt(10134445,0.5),1),e(5.4,9,rt(1776416,0.5),-4),e(4.6,9,rt(2105382,0.5),-12),k(t,Lt(6,0.6,3.6),ve,-20,7,0),k(t,Lt(4,0.6,6),ve,-10,9,5.4)});var Xt={bm:["B-",-18.5,-7.4],mid:["BM",-18.5,0],bp:["B+",-18.5,7.4],pm:["P-",18.5,-4.4],pp:["P+",18.5,4.4]};dr("bms",-76,-6,(t)=>{t.position.y=ct+1.6,ki(t,44,22,1195924,(e)=>{for(let n in Xt){let[i,s,r]=Xt[n];e.fillStyle="#c9ced4",e.fillRect(22+s-2.6,11+r-1.9,5.2,3.8),le(e,i,22+s+(s<0?5.6:-5.6),11+r,3,"#fff")}le(e,"HX-2S-JH20",22,19.4,2.6,"#cfe0ff")},1.6);for(let e of[-3,6])for(let n of[-6.4,1])k(t,Lt(6,2.2,6,0.3),ti,e,1.1,n),k(t,Lt(1.4,0.8,5),ve,e+3.6,0.5,n)});dr("switch",-46,56,(t)=>{k(t,Lt(21,2,15,0.6),rt(1776416,0.5),0,13,0),k(t,Lt(19,12,12.6,0.6),rt(2105382,0.6),0,6.5,0);let e=k(t,Lt(16,4,10,1),rt(2894899,0.4),0,14.4,0);e.rotation.z=0.16,Xu(e,14,8,2.05,(n)=>{le(n,"I",3.4,4,5,"#fff"),le(n,"O",10.6,4,5,"#fff")});for(let n of[-10.5,10.5])k(t,Lt(5,0.7,4),ve,n+Math.sign(n)*1.6,5,0);k(t,Lt(24,1.6,18,0.6),rt(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),0,11.6,0).name="lit"});Yt("press",(t)=>{let e=rt(16762967,0.35,0,{emissive:16753183,emissiveIntensity:0.5}),n=k(t,qt(3.4,8,24,0.1),e,0,4,0);k(t,qt(1.5,12),e,0,13,0)});var hr={ip:["IN+",-9.3,6.6],im:["IN-",-9.3,-6.6],op:["OUT+",9.3,6.6],om:["OUT-",9.3,-6.6]};dr("buck",26,58,(t)=>{t.position.y=ct+1.6,ki(t,22.1,16.8,1018445,(n)=>{for(let i in hr){let[s,r,o]=hr[i],a=11.05+r,l=Math.sign(o);n.strokeStyle="#f2f5f2",n.lineWidth=0.22,n.strokeRect(a-1.25,8.4+(l>0?2.8:-7.85),2.5,5.05);for(let c of[4.06,6.6]){let d=8.4+l*c;if(n.fillStyle="#d6dade",l>0)n.fillRect(a-0.85,d-0.85,1.7,1.7);else n.beginPath(),n.arc(a,d,0.9,0,7),n.fill();n.fillStyle="#10141a",n.beginPath(),n.arc(a,d,0.5,0,7),n.fill()}le(n,s,a-Math.sign(r)*3.2,8.4+l*7.3,1.35,"#fff")}},1.4),k(t,Lt(7.4,3.8,7.4,0.7),rt(9276038,0.5,0.3),3.6,1.9,-1.2);let e=k(t,new Hn(6,4),rt(16777215,0.6,0,{transparent:!0,map:yn(6,4,(n)=>le(n,"4R7",3,2.1,2.8,"#26262a"),40)}),3.6,3.83,-1.2);e.rotation.x=-Ft/2,e.castShadow=!1,k(t,Lt(4.9,1.5,3.9,0.2),ti,-3.4,0.75,0.4);for(let n of[-1.8,2.6])for(let i=0;i<4;i++)k(t,Lt(0.45,0.3,1),ve,-5.3+i*1.27,0.2,n);k(t,Lt(4.4,1.6,2.3,0.2),ti,-3.8,0.8,-3.5);for(let n of[-9.3,9.3]){k(t,Lt(1.6,1.2,2),rt(12159578,0.5),n,0.6,0);for(let i of[-1.3,1.3])k(t,Lt(1.6,1.25,0.6),Tn,n,0.6,i)}for(let n of[-5.6,-3,-0.4])Qs(t,n,5.2)});var Qr={gnd:["GND",17.4,-6.6],bat:["BAT",17.4,6.6]};dr("charge",-76,-56,(t)=>{t.position.y=ct+1.6,ki(t,39,18,1220698,(e)=>{for(let n in Qr){let[i,s,r]=Qr[n];e.fillStyle="#d6dade",e.beginPath(),e.arc(19.5+s,9+r,1.5,0,7),e.fill(),le(e,i,19.5+s-4.2,9+r,2.3,"#fff")}},1.6),k(t,Lt(8,3.2,9,1.2),ve,-17.4,1.6,0),k(t,Lt(7,4,7,0.5),rt(10396070,0.5),-5,2,4.4),k(t,Lt(5,1.5,4),ti,-2,0.7,-4),k(t,Lt(5,1.5,4),ti,5,0.7,-4)});var Ms=[["Front left",-92,-44],["Front right",92,-44],["Rear left",-92,44],["Rear right",92,44]],qu=(t)=>t<0?Ft:0,a1=(t,e)=>Bu(kl[e],Ms[t][1],ct,Ms[t][2],qu(Ms[t][1]));Yt("motors",(t)=>Ms.forEach(([,e,n])=>t.add(Ho(Ou(),e,ct,n,qu(e)))));Yt("mcaps",(t)=>Ms.forEach(([,e,n])=>t.add(Ho(Fu(),e,ct,n,qu(e)))));var Yu=[0,ct,-6,Ft/2],to=kl.map((t)=>Bu(t,...Yu));Yt("mbig",(t)=>t.add(Ho(Ou(),...Yu)));Yt("mbcap",(t)=>t.add(Ho(Fu(),...Yu)));[["mbred","red",0],["mbblk","black",1]].forEach(([t,e,n])=>Yt(t,(i)=>{let[s,r,o]=to[n],a=n?1:-1;k(i,new Un(new Ln([[s,r+0.3,o],[s+a*4,r+1.6,o+1.5],[s+a*11,r-4,o+6],[s+a*16,ct+2,o+16],[s+a*15,ct+1.4,o+44]].map(Es),!1,"centripetal"),70,0.95,12),rt(tc[e],0.45));let l=new Ln([[s-a*1,r-0.4,o],[s,r+0.3,o],[s+a*1.4,r+1.1,o+0.5]].map(Es));k(i,new Un(l,12,0.5,8),Vr)}));Yt("mbdot",(t)=>to.forEach(([e,n,i])=>{let s=k(t,new Nn(1.5,18,12),Tn,e,n+0.3,i);s.scale.y=0.6}));Yt("mbglue",(t)=>to.forEach(([e,n,i],s)=>{k(t,new Nn(4.2,24,16),rt(16774876,0.25,0,{transparent:!0,opacity:0.5}),e+(s?0.8:-0.8),n+0.6,i+0.4).scale.set(0.85,0.55,0.8)}));Yt("iron2",(t)=>{let e=new pe;k(e,qt(1.3,7,20,0.25),rt(13209434,0.35,0.8),0,3.5,0),k(e,qt(2,16),ve,0,15,0),k(e,qt(3.4,3),rt(2763312,0.6),0,24,0),k(e,qt(3,34),rt(4156415,0.5),0,42,0),e.scale.setScalar(0.7),t.add(e)});var Cm=(t,e,n,i,s)=>{let r=new pe;return r.position.set(e,n,i),k(r,qt(1.25,6.4,20),rt(9226208,0.5)),s.forEach((o,a)=>k(r,qt(1.32,0.7,20),rt(o,0.5),0,2.3-a*1.15,0)),t.add(r),r};var Pm=[15764012,15764012,1118481,13639712,8014368],Im=[3120708,8014368,1118481,8014368,8014368],Ge=19.1,ec=ct+2.9,Jo=[["w1",-36,16777215],["w2",-13,16777215],["r1",14,16722474],["r2",37,16722474]],ii=-14;for(let[t,e]of[["b",Ge],["t",ec]]){for(let[n,i,s]of Jo)Tl(t+n,i,e,s);Tl(t+"bat",ii,e,16722474);for(let[n,i]of[["yl",-28],["yr",28]])Tl(t+n,i,e,16757760)}var ei=(t,e,n)=>e.flatMap((i)=>[...n].map((s)=>t+i+s)),bs=["w1","w2"],Kr=["r1","r2"],Yo=["yl","yr"];Yt("rsense",(t)=>{for(let[e,n,i]of[["L4","L3",Pm],["L3","L2",Im]]){let s=We(e,0),r=We(n,0),o=new pe,a=e=="L4"?0:1;Cm(o,0,6,a?0:0,i),o.position.set(s[0]+(a?0:0),0,a?r[2]:s[2]),k(o,qt(0.3,3),ve,0,1.4,0);let l=a?-2.54:2.54,c=new Ln([[0,9,0],[0,11,l*0.5],[0,9,l],[0,0,l]].map(Es));k(o,new Un(c,24,0.3,8),ve),t.add(o)}});var ln={},Jn=(t,e,n)=>{let i=K[t].children[0].position,[,s,r]=e[n];return[i.x+s,ct+2,i.z+r]},Fe=(t,e,n,i,s,r,o,a)=>{ln[t]={id:t,col:n,from:s,to:r,under:o,note:a,a:e[0],b:e[e.length-1]},Yt("w_"+t,(l)=>{let c=new Ln(e.map(Es),!1,"centripetal");k(l,new Un(c,90,i?0.95:0.62,10),rt(tc[n],0.45));for(let d of[e[0],e[e.length-1]])k(l,new Nn(i?1.15:0.95,14,10),Tn,...d)})},l1=0,c1=(t)=>{let e=We(t.a,-2.5),n=We(t.b,-2.5),i=l1++,s=-4.2-i%4*0.55,r=n[0]-e[0],o=n[2]-e[2],a=Math.abs(r)<2?-3.4-i%3:0;Fe(t.id,[e,[e[0]+r*0.12+a*0.7,s,e[2]+o*0.2],[e[0]+r*0.5+a,s-0.4,e[2]+o*0.55],[n[0]-r*0.12+a*0.7,s,n[2]-o*0.15],n],t.col,t.thick,t.an+" "+ze(t.a),t.bn+" "+ze(t.b),!0)};for(let t of["drvPower","drv3v3","standby","front","rear","sense"])Gi[t].forEach(c1);var En=ct+2,eo=(t,e=9)=>{let n=We(t,0);return[[n[0],e,n[2]+2],[n[0],0.4,n[2]]]};Fe("mid",[[-189.8,ct+10,-26],[-196,ct+6,-16],[-172,En,4],[-120,En,4],[-104,ct+4,-4],Jn("bms",Xt,"mid")],"white",0,"Holder, gold contact outside, at the end without wires","Protection board BM");Fe("hm",[[-111,ct+8,-38],[-104,ct+7,-38],[-100,En+2,-24],Jn("bms",Xt,"bm")],"black",1,"Holder, black wire","Protection board B-");Fe("hp",[[-111,ct+8,-34],[-106,ct+6,-26],[-112,En,-8],[-122,En,12],[-122,ct+6,26],[-113,ct+7,28]],"red",1,"Holder, red wire","Fuse holder, end tab");Fe("fb",[[-102,ct+9.4,34],[-102,ct+9,42],[-74,En+1,42],[-70,En+1,18],[-86,ct+6,10],Jn("bms",Xt,"bp")],"red",1,"Fuse holder, side tab","Protection board B+");Fe("ps",[Jn("bms",Xt,"pp"),[-50,ct+6,2],[-48,En,22],[-66,En,40],[-68,ct+5,54],[-59,ct+5,56]],"red",1,"Protection board P+","Switch, one tab");Fe("sb",[[-33,ct+5,56],[-24,ct+5,56],[-14,En,48],[-6,6,30],...eo("J4")],"red",1,"Switch, other tab","BAT row, J4");Fe("pg",[Jn("bms",Xt,"pm"),[-48,ct+7,-8],[-43,En+1,12],[-40,2,34],[-20,7,32],...eo("G2")],"black",1,"Protection board P-","GND row, G2");Fe("ip",[Jn("buck",hr,"ip"),[8,ct+6,66],[0,ct+9,52],[-1,7,34],...eo("K4",11)],"red",1,"BAT row, K4","5V module IN+");Fe("im",[Jn("buck",hr,"im"),[9,ct+7,47],[0,4,34],...eo("J2",6)],"black",1,"GND row, J2","5V module IN-");Fe("op",[Jn("buck",hr,"op"),[44,ct+7,68],[48,ct+9,44],[28,10,36],[-6,12,30],...eo("F4",12)],"red",1,"5V module OUT+","5V row, F4");Fe("om",[Jn("buck",hr,"om"),[41,ct+6,46],[28,4,35],[6,5,32],...eo("L2",5)],"black",1,"5V module OUT-","GND row, L2");Fe("cb",[Jn("charge",Qr,"bat"),[-50,ct+6,-46],[-46,En+2,-14],[-50,ct+6,0],Jn("bms",Xt,"pp")],"red",1,"Charging board BAT","Protection board P+");Fe("cg",[Jn("charge",Qr,"gnd"),[-46,ct+6,-60],[-42,En+2,-34],[-48,ct+6,-12],Jn("bms",Xt,"pm")],"black",1,"Charging board GND","Protection board P-");Gi.motors.forEach(([t,e,n,i,s],r)=>{let[,o,a]=Ms[r],l=o<0?1:-1;[[e,n,"red"],[i,s,"black"]].forEach(([c,d,h],u)=>{let m=We(c,-2.6),g=a1(r,u),b=(g[2]-a)*0.55,p=l<0?[[40,-6,m[2]],[48,En+1,(m[2]+a)/2+b]]:[[41,-6,m[2]],[44,En,Math.sign(a)*34+b*0.5],[0,En,Math.sign(a)*38+b*0.5],[-40,En+1,a+b]];Fe("m"+r+u,[g,[g[0]+l*7,g[1]+0.6,g[2]],...p.reverse(),m],h,1,t+" motor, "+(u?"tab 2":"tab 1"),`Driver ${r<2?1:2}, ${d} ${ze(c)}`)})});for(let[t,e]of[["",Ge],["t",ec]]){let n=Object.fromEntries(Jo.map((c)=>[c[0],c[1]])),i=t?-6.2:6,s=(c)=>We(c,-2.5),r=t?-5.6:-6.4,o=(c,d=s(c)[0])=>[[d,i,27],[d,r,s(c)[2]+6],s(c)],a=(c)=>ir(n[c],e),l=(c)=>sr(n[c],e);Fe(t+"wl2",[a("w1"),[n.w1+2,e,33],[n.w2-8,e,33],a("w2")],"red",0,"White light 1, resistor","White light 2, resistor",1),Fe(t+"wl",[a("w2"),[-18,e,33],...o("E4")],"red",0,"White light 2, resistor","5V row, T4",1),Fe(t+"ws2",[l("w1"),[n.w1+8,e,51],[n.w2-6,e-(t?-1.6:1.6),53],l("w2")],"white",0,"White light 1, short leg","White light 2, short leg",1),Fe(t+"ws",[l("w2"),[n.w2+4,e,48],...o("I6")],"white",0,"White light 2, short leg","ESP32 pin 18, P6",1),Fe(t+"rs2",[a("r2"),[n.r2-6,e,34],[n.r1+5,e,36],a("r1")],"yellow",0,"Red light 2, resistor","Red light 1, resistor",1),Fe(t+"rs",[a("r1"),[4,e,36],...o("J6")],"yellow",0,"Red light 1, resistor","ESP32 pin 19, O6",1),Fe(t+"rg2",[l("r2"),[n.r2,e,50],[n.r1+9,e-(t?-1.6:1.6),52],l("r1")],"black",0,"Red light 2, short leg","Red light 1, short leg",1),Fe(t+"rg",[l("r1"),[n.r1+4,e,44],[10,e,30],...o("K2")],"black",0,"Red light 1, short leg","GND row, N2",1),Fe(t+"ol",[ir(-28,e),[-31,e,34],[-31,i,27],[-29,r,19],[-21.6,r,6],[-21.6,r,-10],s("C16")],"orange",0,"Left yellow light, resistor","ESP32 pin 13, V16",1),Fe(t+"or",[ir(28,e),[20,e,35],...o("O6")],"blue",0,"Right yellow light, resistor","ESP32 pin 23, J6",1),Fe(t+"og2",[sr(-28,e),[-14,e,50],[12,e-(t?-1.6:1.6),52],sr(28,e)],"black",0,"Left yellow light, short leg","Right yellow light, short leg",1),Fe(t+"og",[sr(28,e),[26,e,44],[10,e,38],...o("M2")],"black",0,"Right yellow light, short leg","GND row, L2",1),Fe(t+"bl1",[ir(ii,e),[-22,e,34],[-27,i,27],[-27,r,19],s("C4")],"red",0,"Resistor on the long leg","5V row, V4",1),Fe(t+"bl2",[sr(ii,e),[ii+3,e,44],[-16,i,30],[-20.5,r,23],s("C2")],"black",0,"Short leg","GND row, V2",1)}var ie=["board","ruler","sockEsp","sockDrv","joints","marks","rails","railDots","caps","links"],tn=(t)=>t.map((e)=>"w_"+e),zl=1.9,xs=(t,e={})=>({play:{d:t.length*zl+0.6,f:(n)=>{let i=null;if(t.forEach((s,r)=>{let o=r*zl,a=K["w_"+s],[l,c,d]=a.children,h=l.geometry.index.count,u=ln[s];if(a.visible=n>o,l.geometry.setDrawRange(0,Math.floor(h*Rt(n,o+0.35,o+1.2)/60)*60),c.visible=n>o+0.2,d.visible=n>o+1.25,u.under){for(let[m,g]of[[c,o+0.02],[d,o+1.2]])if(n>g&&n<g+0.42)i=m.position}}),K.iron.visible=!!i)Kp(i.x,i.z,0,-3);e.also?.(n)}},say:(n)=>{let i=Math.min(t.length-1,Math.floor(n/zl)),s=ln[t[i]];return n>=t.length*zl+0.5?[]:[[`${i+1} of ${t.length}: ${s.from} to ${s.to}`,...e.cap||[0,-4,je(e.row||10)]]]}}),mi=(t,e,n,i=16)=>[t,e,i,n],Gl=[mi("Battery holder",-150,-66),mi("Fuse",-92,28,8),mi("Protection board",-76,-6,4)],lr=[262,158,4,-74];var Kt=(t,e,n)=>{let i=Jn(t,e,n);return[i[0],i[1]+0.4,i[2]]},xm=(t)=>We(t,0.5),Zn=(t)=>`<table><tr><th>Wire</th><th>From</th><th>To</th></tr>${t.map((e)=>`<tr><td>${ln[e].col}</td><td>${ln[e].from}</td><td style="font-weight:400">${ln[e].to}</td></tr>`).join("")}</table>`,Sn=(t)=>`<div class="box ok"><b>Check</b>${t}</div>`,Ve=(t)=>`<div class="box no"><b>Careful</b>${t}</div>`,Ae=(t)=>`<ol class="do">${t.map((e)=>`<li>${e}</li>`).join("")}</ol>`,Ti=(t)=>`<table><tr><th>Red tip, black tip</th><th>Must show</th></tr>${t.map(([e,n,i])=>`<tr><td>${e}</td><td class="${i||"y"}" style="white-space:nowrap">${n}</td></tr>`).join("")}</table>`,Jr=(t,e,n)=>`<figure><img src="../img/${t}.jpg" alt="" width="200" height="200"><figcaption><b>${e}</b>${n}</figcaption></figure>`,h1="Turn the board over: text 5X7CM at the back, X at the USB end. The hole names here are the letters <b>on that side</b>.",He=["holder","fuse","bms","switch","buck","charge"],Dm=tn(["mid"]),Lm=[...Dm,...tn(["hm","hp","fb"])],Nm=[...Lm,...tn(["ps","sb","pg"])],Um=[...Nm,...tn(["cb","cg"])],Om=[...Um,...tn(["ip","im"])],hn=[...Om,...tn(["op","om"])],Ei={gold:[-115.4,ct+12,-46],spring:[-118,ct+14,-26],mid:[-190.4,ct+11,-26]},de=Object.fromEntries(Object.entries(hr).map(([t,[,e,n]])=>[t,[26+e,ct+2,58+Math.sign(n)*4.06]])),se=(t,e)=>[Le(er+t),13.4,je(e)],fn=(t)=>We(t,-2.9),ur=[286,180,4,-68],$o=[206,156,6,-112],Vu=null,pn=(t)=>{let e=K.switch.children[0];Vu=!!t,e.children[2].rotation.z=t?0.27:-0.27,e.children.find((n)=>n.name=="lit").visible=t},As=(t,e,n)=>{K.press.visible=t>e&&t<n+0.7,K.press.position.set(-51.5,ct+16+22*(1-Rt(t,e,n))+22*Rt(t,n+0.2,n+0.7),56)},Fm=[["5V","A4",-5,0],["BAT","P4",6,0],["GND","P2",6,0],["3V3","I10",7,0]].map(([t,e,n])=>{let i=We(e,-4);return[t,i[0]+n,i[1],i[2]]}),Wn=[{h:"Your power parts",t:`<div class="pics">${Jr("bms","Protection board","HX-2S-JH20. P-, P+ on one end, B-, BM, B+ on the other")}${Jr("charge","Charging board","2S, 2A. BAT and GND at the end without USB")}${Jr("buck","5V module, back side","The names are only on the back")}${Jr("fuse","Fuse holder","one tab at the end, one on the side")}${Jr("switch","Switch","I is on, O is off")}${Jr("holder","Battery holder","spring is minus, gold contact is plus")}</div>`+Sn("These are your own photos, and all of them match the plan.")+Ve("<b>You need 2 batteries of the same kind.</b> Your LetStore receipt shows only 1 EVE 18650 2500 mAh. Do not mix it with another brand, size or an old battery.")+Ae(["Unscrew the fuse holder and check that a <b>5A</b> fuse is inside.","Keep the batteries out until step 13."]),on:[...ie,...He],far:1,view:lr,lab:[...Gl,mi("Switch",-46,56,12),mi("5V module",26,72,0),mi("Charging board",-76,-72,4)],play:{d:2.6,f:(t)=>He.forEach((e,n)=>Qe(K[e],(1-Rt(t,n*0.3,n*0.3+0.8))*50))}},{h:"Add the middle wire to the holder",t:`<figure class="map"><svg viewBox="0 0 620 540" role="img" aria-label="Your battery holder from above with the battery directions, and its end from outside with the gold contact for the white wire"><rect width="620" height="540" fill="#1b1438"/><image href="../img/holder-map.jpg" width="270" height="520"/>${[[31,"+","-"],[144,"-","+"]].map(([t,e,n])=>`<rect x="${t}" y="84" width="92" height="336" rx="9" fill="#2f9e52" fill-opacity=".42" stroke="#7cf29a" stroke-width="3"/>${[[112,e],[392,n]].map(([i,s])=>`<circle cx="${t+46}" cy="${i}" r="22" fill="${s=="+"?"#d42b3a":"#15151a"}" stroke="#fff" stroke-width="2"/><text x="${t+46}" y="${i+11}" font-size="33">${s}</text>`).join("")}`).join("")}<g font-size="24"><rect x="290" y="14" width="320" height="44" fill="#ff5d73"/><text x="450" y="44" style="fill:#1a1230">red +, to the fuse</text><rect x="290" y="68" width="320" height="44" fill="#c9c5dd"/><text x="450" y="98" style="fill:#1a1230">black -, to B-</text><text x="450" y="196">The other end,</text><text x="450" y="226">from outside</text></g><image href="../img/holder-end.jpg" x="290" y="246" width="320" height="162"/><path d="M193 474H529V358" fill="none" stroke="#ffc857" stroke-width="4" stroke-dasharray="9 7"/><circle cx="193" cy="474" r="17" fill="none" stroke="#ffc857" stroke-width="5"/><circle cx="529" cy="325" r="33" fill="none" stroke="#ffc857" stroke-width="6"/><rect x="290" y="486" width="320" height="44" fill="#fff"/><text x="450" y="516" font-size="24" style="fill:#1a1230">solder white wire here</text></svg></figure>`+Ae(["Batteries out. Look at the end <b>without</b> the red and black wires.","Outside there is only <b>one gold contact</b>, shaped like a flower. Inside, the thin spring wire joins it to the other slot.","Multimeter on <b>200 Ω</b>: one tip on this gold contact, the other on the spring at the same end. It must show <b>00.0 to 03.0</b>.","Put a little flux and solder on the gold contact. Then solder a thin wire to it, about 15 cm. White, or any rainbow color.","Touch it for only 2 seconds, then let it cool. The plastic melts and the contact can get loose.","Cover <b>both ends</b> of the holder with thick tape or hot glue."])+Sn("The gold contact still sits tight, and the white wire is not connected to the red or the black wire. The multimeter shows only a 1.")+Ve("Do not solder on the spring. Solder does not stick well to it, and heat makes it soft.")+'<div class="box no"><b>The car base is metal</b>At the wire end, 2 gold contacts and 2 metal pins stick out. If they touch the base, the batteries can short circuit. That is why both ends need tape or glue.</div>',on:[...ie,...He,...Dm],far:1,view:lr,lab:Gl,...xs(["mid"],{cap:[-140,12,10]})},{h:"Connect the holder to the protection board",t:Ae(["Batteries still out.","Put a piece of heat shrink on each wire <b>before</b> you solder it to the fuse holder.","Black wire of the holder to <b>B-</b>.","Red wire of the holder to the end tab of the fuse holder. Then a red wire from the side tab to <b>B+</b>.","White wire from the single gold contact to <b>BM</b>.","Put the 5A fuse in its holder."])+Zn(["hm","hp","fb","mid"])+Ve("B- and B+ must never be swapped. Pull the heat shrink over both fuse tabs."),on:[...ie,...He,...Lm],far:1,view:lr,lab:Gl,...xs(["hm","hp","fb","mid"],{cap:[-130,14,56]})},{h:"Connect the switch and the board",t:Ae(["Take the ESP32 and both drivers out of the solder board.","Red wire from <b>P+</b> to one switch tab. Red wire from the other tab to hole <b>J4</b>, the BAT row.","Black wire from <b>P-</b> to hole <b>G2</b>, the GND row.","These hole names are on the <b>top</b> side. Solder them underneath to the bare wire.","Heat shrink on both switch tabs."])+Zn(["ps","sb","pg"])+Ve("Use the thick red and black wire here, not rainbow wire."),on:[...ie,...He,...Nm],far:1,view:lr,lab:[...Gl,mi("Switch",-46,56,12)],...xs(["ps","sb","pg"],{cap:[-110,14,66]})},{h:"Connect the charging board",t:Ae(["Use the end <b>without</b> the USB port. It says BAT on one side and GND on the other.","Red wire from <b>BAT</b> to <b>P+</b>. It shares P+ with the switch wire.","Black wire from <b>GND</b>, beside BAT, to <b>P-</b>."])+Zn(["cb","cg"])+Sn("It charges both batteries through USB-C later. It can also wake up the protection board.")+Ve("There is a second GND beside the USB port. Do not use that one, and leave VIN empty."),on:[...ie,...He,...Um],far:1,view:lr,lab:[mi("Protection board",-76,-6,4),mi("Charging board",-76,-72,4)],...xs(["cb","cg"],{cap:[-110,14,30]})},{h:"Connect the input of the 5V module",t:Ae(["Turn the 5V module over and read the names on its <b>back</b>. The arrow goes from IN to OUT. Write + and - on the front with a pen, because the sides change when you turn it.","Front side: the gray <b>4R7</b> block is near the OUT end. Each name has 2 holes, and you can use either one.","Red wire from hole <b>K4</b>, the BAT row, to <b>IN+</b>.","Black wire from hole <b>J2</b>, the GND row, to <b>IN-</b>."])+Zn(["ip","im"]),on:[...ie,...He,...Om],far:1,view:lr,lab:[mi("5V module",26,74,0)],...xs(["ip","im"],{cap:[-60,14,70]})},{h:"Connect the output of the 5V module",t:Ae(["Red wire from <b>OUT+</b> to hole <b>F4</b>, the 5V row.","Black wire from <b>OUT-</b> to hole <b>L2</b>, the GND row.","Batteries, ESP32 and drivers stay <b>out</b>. The next steps test everything."])+Zn(["op","om"])+Ve("F4 is the 5V row and K4 is the BAT row. Look twice before you solder."),on:[...ie,...He,...hn],far:1,view:lr,lab:[mi("5V module",26,74,0)],...xs(["op","om"],{cap:[-60,14,70]})},{h:"Measure 1: get the multimeter ready",t:'<figure class="map"><img src="../img/dmm.jpg" alt="The DT-830B multimeter with its red and black test wires" width="560" height="437" style="display:block;width:100%;height:auto"></figure>'+Ae(["Black wire into <b>COM</b>, the bottom hole. Red wire into <b>VΩmA</b>, the middle hole.","Turn the dial to <b>200</b> in the green Ω part, straight down from OFF.","Touch the 2 metal tips together, then take them apart."])+Ti([["Tips together","00.0 to 02.0"],["Tips apart","1, alone on the left"]])+'<div class="box"><b>How to read it</b>A number with a dot, like 00.4, means <b>connected</b>. A single 1 on the left means <b>not connected</b>.</div>'+Ve("Never use the 10A hole, and never measure batteries while the dial is on Ω.")+'<p style="margin-top:12px;color:var(--mut)">This is the DT-830B from your shopping list. It has no beep. If yours is a different one, tell me.</p>',on:["dmm"],far:1,view:[150,104,2,6],lab:[],...ye([[[36,2,8],[38.6,2,8.6],"00.4",!0,[],"tips together","00.0 to 02.0"],[[20,2,8],[56,2,8.6],"1",!1,[],"tips apart","only a 1"]],{from:Iu,spot:[-36,-9,0],scale:0.72,size:1.3,cap:[36,6,-36],good:[36,6,-25],rest:[[20,2,8],[56,2,8.6]]})},{h:"Measure 2: the battery wires",t:Ae(["Batteries, ESP32 and drivers <b>out</b>. No USB cable. Fuse in.","Dial on <b>200 Ω</b>. Follow the picture, one test at a time.","Press the tip on shiny metal or solder, not on plastic."])+'<div class="box"><b>Your number will be different</b>The number on the 3D meter is only an example. Any number in the green <b>Good</b> range is fine. Touch the 2 tips together first and remember that number: your result should be less than 1 above it.</div>'+Ti([["Gold contact at the red wire end, B+","00.0 to 03.0"],["Spring at the same end, B-","00.0 to 03.0"],["Gold contact at the other end, BM","00.0 to 03.0"],["Charging board BAT, P+","00.0 to 03.0"],["Charging board GND, P-","00.0 to 03.0"]])+Ve("Only a 1? That wire has no contact. In the first test, check the <b>fuse</b> first. Then heat the solder on both ends again.")+'<button class="fx" data-fix="batt">Test 1 shows only a 1: find the fault</button>',on:[...ie,...He,...hn,"dmm"],far:1,view:$o,lab:[],...ye([[Ei.gold,Kt("bms",Xt,"bp"),"00.6",!0,["w_hp","w_fb"],"holder + to B+, through the fuse"],[Ei.spring,Kt("bms",Xt,"bm"),"00.4",!0,["w_hm"],"holder - to B-"],[Ei.mid,Kt("bms",Xt,"mid"),"00.5",!0,["w_mid"],"middle wire to BM"],[Kt("charge",Qr,"bat"),Kt("bms",Xt,"pp"),"00.4",!0,["w_cb"],"charging board BAT to P+"],[Kt("charge",Qr,"gnd"),Kt("bms",Xt,"pm"),"00.4",!0,["w_cg"],"charging board GND to P-"]],{cap:[-112,24,-76]})},{h:"Measure 3: the switch and the 5V module",t:Ae(["Same setting, <b>200 Ω</b>. Batteries still out.","Red tip on <b>P+</b>, black tip on <b>IN+</b>. Press the switch on, then off.","Then P- and IN-. The switch does not matter there."])+Ti([["P+, IN+, switch <b>on</b>","00.0 to 03.0"],["P+, IN+, switch <b>off</b>","1"],["P-, IN-","00.0 to 03.0"]])+Sn("This tests the switch, the BAT row, the GND row and 5 wires at once.")+Ve("Always a 1? Check the 2 switch tabs, then J4 and K4. Never a 1? The 2 switch tabs touch each other.")+'<button class="fx" data-fix="plus">P+ to IN+ shows only a 1: find the fault</button><button class="fx" data-fix="minus">P- to IN- shows only a 1: find the fault</button>',on:[...ie,...He,...hn,"dmm"],far:1,view:ur,lab:[],...ye([[Kt("bms",Xt,"pp"),de.ip,"00.6",!0,["w_ps","w_sb","w_ip"],"P+ to IN+, switch on"],[Kt("bms",Xt,"pp"),de.ip,"1",!1,[],"P+ to IN+, switch off"],[Kt("bms",Xt,"pm"),de.im,"00.4",!0,["w_pg","w_im"],"P- to IN-"]],{before:(t)=>pn(t<an+Te+0.5)})},{h:"Measure 4: no short on the battery side",t:Ae(["Same setting, <b>200 Ω</b>. Switch <b>off</b>, batteries out.","Now these places must <b>not</b> be connected.","The number may jump for 2 seconds. Wait until it stops."])+Ti([["B+, B-","1"],["BM, B-","1"],["B+, BM","1"],["P+, P-","1"]])+Sn("A number above 50 is also fine. The small chips can cause it.")+Ve("A number near 0 is a <b>short circuit</b>. Do not put in the batteries. Look for solder or a loose wire between the 2 places, and send me a photo."),on:[...ie,...He,...hn,"dmm"],far:1,view:$o,lab:[],...ye([[Kt("bms",Xt,"bp"),Kt("bms",Xt,"bm"),"1",!1,[],"B+ and B-"],[Kt("bms",Xt,"mid"),Kt("bms",Xt,"bm"),"1",!1,[],"BM and B-"],[Kt("bms",Xt,"bp"),Kt("bms",Xt,"mid"),"1",!1,[],"B+ and BM"],[Kt("bms",Xt,"pp"),Kt("bms",Xt,"pm"),"1",!1,[],"P+ and P-"]],{cap:[-112,24,-76]})},{h:"Measure 5: no short on the solder board",t:Ae(["Same setting, <b>200 Ω</b>. Switch off. ESP32, drivers and batteries <b>out</b>.","Turn the solder board over, USB end to the left. Touch the <b>bare wire</b> of each row.","Red tip on the first name, black tip on the second."])+"<table><tr><th>Row underneath</th><th>Letters</th></tr><tr><td>5V, row 4</td><td>R to X</td></tr><tr><td>BAT, row 4</td><td>I to P</td></tr><tr><td>GND, row 2</td><td>I to X</td></tr><tr><td>3V3, row 10</td><td>P to W</td></tr></table>"+Ti([["BAT, GND","1"],["5V, GND","1"],["BAT, 5V","1"],["3V3, GND","1"],["BAT, 3V3","1"],["5V, 3V3","1"]])+Sn("A number above 50 is also fine. This also tests the 10 driver wires you already soldered in Part 3. They are not in this picture.")+Ve("Near 0 is a short circuit. For <b>3V3 and GND</b>, look first at G8 and G9, then at A12 and A13. Do not put in the batteries."),on:[...ie,"dmm"],flip:1,far:1,view:[158,92,2,-18],lab:Fm,...ye([["K4","K2","BAT and GND"],["D4","D2","5V and GND"],["J4","F4","BAT and 5V"],["E10","E2","3V3 and GND"],["L4","H10","BAT and 3V3"],["C4","C10","5V and 3V3"]].map(([t,e,n])=>[fn(t),fn(e),"1",!1,[],n]),{sg:-1,spot:[-72,22,-4],size:1,cap:[0,-4,-34],good:[0,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{h:"Measure 6: put in the batteries",t:Ae(["Do this only when measure 1 to 5 are <b>all good</b>.","Turn the board back. ESP32 and drivers <b>out</b>, switch <b>off</b>. No metal or wire may lie under the board.","First turn the dial to <b>20</b> in the white <b>DCV</b> part.","The two batteries point <b>opposite ways</b>. The flat end goes to the spring. Nothing may get warm."])+Ti([["B+, B-","6.4 to 8.4"],["BM, B-","3.2 to 4.2, half of it"],["P+, P-","same as B+, B-"]])+'<div class="box"><b>B+ or BM is wrong?</b>Take both batteries out and do <b>not</b> plug in the charger. If BM shows about 0 or a small minus number, the battery between B- and BM is missing, empty or not touching. Measure each battery alone: 3.0 to 4.2 is good.</div><div class="box"><b>Only P+ and P- are low?</b>If B+ and BM are both good, the protection board is asleep. That is normal after the first connection. Plug a 5V charger into the USB-C port of the charging board for about 10 seconds, unplug it, then measure again.</div><button class="fx" data-fix="wake">Only P+ and P- are low: wake up the blue board</button><div class="box"><b>A minus sign?</b>The red and black tips are swapped. If they are not, a battery is the wrong way around: take both out.</div>'+Ve("Hot, smell or smoke: take the batteries out at once. The 2 tips must never touch each other here.")+'<button class="fx" data-fix="cell">A number is wrong: check the batteries</button>',on:[...ie,...He,...hn,"cells","dmm"],far:1,view:$o,lab:[],...ye([[Kt("bms",Xt,"bp"),Kt("bms",Xt,"bm"),"7.60",!0,[],"B+ and B-","6.4 to 8.4 V"],[Kt("bms",Xt,"mid"),Kt("bms",Xt,"bm"),"3.80",!0,[],"BM and B-","3.2 to 4.2 V"],[Kt("bms",Xt,"pp"),Kt("bms",Xt,"pm"),"7.60",!0,[],"P+ and P-","same as B+, B-"]],{from:on,to:De,lead:3.4,cap:[-112,24,-76],before:(t)=>K.cells.children[0].children.forEach((e,n)=>{let i=Math.floor(n/3);e.position.y=(n%3?20.6:11.4)+40*(1-Rt(t,1.1+i*0.9,2+i*0.9))})})},{h:"Measure 7: switch on, check 5V",t:Ae(["ESP32 and drivers still <b>out</b>. Dial on <b>20 DCV</b>.","Switch <b>on</b>.","Measure the input, then the output of the 5V module.","Switch off again."])+Ti([["IN+, IN-","6.4 to 8.4"],["OUT+, OUT-","4.8 to 5.2"]])+Ve("If OUT shows more than 5.3, switch off and stop. It would break the ESP32. Tell me the number.")+'<div class="box"><b>IN is good but OUT shows 0?</b>IN and OUT may be swapped. Read the names on the back of the module again.</div>',on:[...ie,...He,...hn,"cells","dmm"],far:1,view:ur,lab:[],...ye([[de.ip,de.im,"7.60",!0,[],"IN+ and IN-","6.4 to 8.4 V"],[de.op,de.om,"5.02",!0,[],"OUT+ and OUT-","4.8 to 5.2 V"]],{to:De,lead:2,before:(t)=>pn(t>0.9)})},{h:"Measure 8: start the ESP32",t:Ae(["Switch <b>off</b>. Push in the ESP32, USB to the left. Leave the drivers out.","<b>No USB cable</b> in the ESP32.","Switch on. The small red light on the ESP32 turns on.","Touch the pins on top of the ESP32. Use the GND in the <b>other</b> row, so the tips stay far apart."])+Ti([["3V3, GND","3.2 to 3.4"],["VIN, GND","4.8 to 5.2"]])+Ve("Never use the batteries and a USB cable in the ESP32 at the same time. Switch the car off first.")+Sn("Part 2 is done and measured. Switch off, and take the batteries out before you solder Part 3."),on:[...ie,...He,...hn,"cells","esp","led","dmm"],far:1,view:[164,96,6,-20],lab:[],...ye([[se(0,_e),se(1,Ie),"3.30",!0,[],"3V3 and GND","3.2 to 3.4 V"],[se(0,Ie),se(1,_e),"5.02",!0,[],"VIN and GND","4.8 to 5.2 V"]],{to:De,lead:3.2,spot:[-74,-9,2],size:1,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:(t)=>{Qe(K.esp,22*(1-Rt(t,0.3,1.5))),K.led.visible=t>2,pn(t>1.8)}})}];Yt("plate",(t)=>{let e=new pe;e.position.set(-26,18,-42),e.rotation.x=Ft,ki(e,34,13,1195924,(n)=>{for(let[i,s]of[["P-",8],["P+",26]])n.fillStyle="#c9ced4",n.fillRect(s-3,1.4,6,4.4),le(n,i,s,9.4,4,"#fff")},1.6),t.add(e)});var cr=Kt("bms",Xt,"pp"),Zo=Kt("bms",Xt,"pm"),Hu=(t)=>[t[0]+1.6,t[1],t[2]+0.8],vm=[[-58.1,ct+5.5,56],[-33.9,ct+5.5,56]],jl={end:[-112,ct+7.4,28],side:[-102,ct+9.4,33.6]},ym=[-17,17.7,-38.7],Sm=[-35,17.7,-38.7],Bn=(t,e,n,i=[])=>[t,e,"00.6",!0,i,n,"00.0 to 05.0"],u1=[Bn(cr,Hu(cr),"both tips on P+"),Bn(cr,vm[0],"P+ to the first switch tab",["w_ps"]),Bn(cr,vm[1],"P+ to the second switch tab",["w_ps"]),Bn(cr,de.ip,"P+ to IN+",["w_ip"]),Bn(Zo,Hu(Zo),"both tips on P-"),Bn(Zo,de.im,"P- to IN-",["w_im"])],Bm=[Bn(Ei.gold,Hu(Ei.gold),"both tips on the gold contact"),Bn(Ei.gold,jl.end,"gold contact to the end tab",["w_hp"]),Bn(Ei.gold,jl.side,"gold contact to the side tab",["w_hp"]),Bn(Ei.gold,Kt("bms",Xt,"bp"),"gold contact to B+",["w_fb"])],d1=[Bn(ym,fn("J4"),"P+ to O4, under the board"),Bn(ym,fn("K4"),"P+ to N4, under the board"),Bn(Sm,fn("G2"),"P- to R2, under the board"),Bn(Sm,fn("J2"),"P- to O2, under the board")];Bm.push(Bn(Ei.spring,Kt("bms",Xt,"bm"),"spring to B-",["w_hm"]),Bn(Ei.mid,Kt("bms",Xt,"mid"),"gold contact to BM",["w_mid"]));var f1=K.cells.children[0].children.map((t)=>t.position.clone()),ku=[[70,-2.3,62],[70,-2.3,74]],Rs=(t)=>K.cells.children[0].children.forEach((e,n)=>{let i=Math.floor(n/3),s=t?t(i):0,r=f1[n];e.position.set(r.x+ku[i][0]*s,r.y+ku[i][1]*s+Math.sin(s*Ft)*34,r.z+ku[i][2]*s)}),ws=[[-128,-4,62],[-128,-4,74]],Ts=(t,e,n,i,s)=>[t,e,n,!0,[],i,s],Ql=(t)=>[...ws,"0.00",!0,[],t,"",1],p1=[Ql("take both batteries out"),Ts([-45.4,ct+10,16],[-112.8,ct+10,16],"3.80","battery 1 alone","3.0 to 4.2 V"),Ts([-114.6,ct+10,48],[-47.2,ct+10,48],"3.80","battery 2 alone","3.0 to 4.2 V")],m1=[Ql("put both batteries back, opposite ways"),Ts(Kt("bms",Xt,"mid"),Kt("bms",Xt,"bm"),"3.80","BM and B-","3.0 to 4.2 V"),Ts(Kt("bms",Xt,"bp"),Kt("bms",Xt,"mid"),"3.80","B+ and BM","3.0 to 4.2 V"),Ts(Kt("bms",Xt,"bp"),Kt("bms",Xt,"bm"),"7.60","B+ and B-","6.4 to 8.4 V")];Yt("plug",(t)=>{let e=new pe;e.position.set(-97,ct+3.2,-56),k(e,Lt(7,2.6,8.4,1),ve,-1.5,0,0),k(e,Lt(7,6,11,1.6),rt(15921902,0.5),-8,0,0),k(e,new Un(new Ln([[-9,0,-4],[-9,1,-14],[-6,0,-30],[6,-1,-52]].map(Es)),40,1.8,12),rt(15921902,0.5)),t.add(e)});Yt("chled",(t)=>k(t,Lt(2.4,1.2,1.6),rt(16724016,0.3,0,{emissive:16719904,emissiveIntensity:3}),-66,ct+2.4,-50));var g1=(t)=>{pn(!1);let e=an+Te,n=Rt(t,e+0.1,e+1.2)*(1-Rt(t,e+Te+0.1,e+Te+1.2));K.plug.children[0].position.set(-97-10*(1-n),ct+3.2+34*(1-n),-56),K.plug.visible=n>0.01,K.chled.visible=n>0.97},_1=[Ql("switch off, batteries in"),[...ws,"0.00",!0,["w_cb","w_cg"],"charger in, wait 10 seconds","",1],Ql("charger out again"),Ts(cr,Zo,"7.60","P+ and P-","6.4 to 8.4 V"),Ts(cr,Kt("bms",Xt,"bm"),"7.60","P+ and B-","6.4 to 8.4 V"),Ts(Kt("bms",Xt,"bp"),Zo,"7.60","B+ and P-","6.4 to 8.4 V")];Wn.push({hide:1,h:"",t:"",on:[...ie,"bms","switch","buck",...tn(["ps","sb","pg","ip","im","op","om"]),"dmm"],far:1,view:[200,124,12,-50],lab:[],...ye(u1,{plain:1,spot:[-126,-9,14],cap:[-50,24,-44],before:()=>pn(!0)})},{hide:1,h:"",t:"",on:[...ie,"plate","dmm"],flip:1,far:1,view:[160,104,7,-18],lab:Fm.slice(1,3),...ye(d1,{plain:1,sg:-1,spot:[-72,22,-4],size:1,cap:[26,-4,-36],good:[26,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{hide:1,h:"",t:"",on:["holder","fuse","bms",...tn(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],...ye(Bm,{plain:1,cap:[-122,24,-76]})},{hide:1,h:"",t:"",on:["holder","cells","dmm"],far:1,view:[176,156,8,-112],lab:[],...ye(p1,{plain:1,to:De,rest:ws,cap:[-90,24,-66],before:(t)=>Rs((e)=>Rt(t,an+0.2+e*0.9,an+1.5+e*0.9))})},{hide:1,h:"",t:"",on:["holder","fuse","bms","cells",...tn(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],...ye(m1,{plain:1,to:De,rest:ws,cap:[-122,24,-76],before:(t)=>Rs((e)=>1-Rt(t,an+0.2+e*0.9,an+1.5+e*0.9))})},{hide:1,h:"",t:"",on:[...ie,...He,...hn,"cells","plug","chled","dmm"],far:1,view:[206,166,-2,-112],lab:[],...ye(_1,{plain:1,to:De,rest:ws,cap:[-112,24,-86],before:g1})});for(let t of Wn.slice(0,-6)){let e=t.play.f;t.play.f=(n)=>{pn(!1),Rs(),e(n)}}var Wo=(t)=>Gi[t].map((e)=>e.id),vs=[Wo("drvPower"),Wo("drv3v3"),Wo("standby"),Wo("front"),Wo("rear")],si=(t)=>tn(vs.slice(0,t+1).flat()),b1=[94,88,2],Xo=(t,e,n)=>({h:e,t:n,on:[...ie,...si(t),"iron"],flip:1,view:b1,lab:[],...xs(vs[t],{row:0.4})}),YT=vs.flat(),Vl=Ms.flatMap((t,e)=>[`m${e}0`,`m${e}1`]),Mm=[284,138,4],wm=Ms.map(([t,e,n])=>[t,e,24,n-14]),Tm=(t)=>We(t,-2.9),x1=[["J16","R13","00.4","pin 32 to AIN1"],["F6","R4","00.4","RX2 to AIN1"],["E6","R14","00.5","pin 4 to STBY"],["R13","R12","1","AIN1 and AIN2"],["X11","X12","1","VM and VCC"],["X2","X3","1","VM and VCC"]].map(([t,e,n,i])=>[Tm(t),Tm(e),n,n!="1",[],i]),oe=[{h:"Battery power to the drivers",t:Ae(["Batteries <b>out</b>. Take the ESP32 and drivers out too.",h1,"Use the <b>thick</b> red and black wire. Solder each end onto the leg or the bare wire."])+Zn(vs[0])+Ve("VM gets battery power. It sits right beside VCC, which gets only 3.3V. The solder must not touch both."),...{},...(({h:t,t:e,...n})=>n)(Xo(0,"",""))},Xo(1,"3.3V to the drivers",Ae(["Same side. Use rainbow wires: cut off the plugs and take off 3 mm of plastic.","Any color is fine. Orange is only for the picture.","Two wires can share one leg."])+Zn(vs[1])+Sn("PWMA and PWMB stay on 3.3V all the time. The ESP32 controls the speed with the other pins.")),Xo(2,"The on signal",Ae(["One wire goes from the ESP32 to driver 2, and one more from there to driver 1.","With this signal the motors stay off until the ESP32 is ready."])+Zn(vs[2])),Xo(3,"Signals for the front wheels",Ae(["4 thin wires from the back row of the ESP32 to driver 1.","Do one wire, then check it on the picture, then do the next."])+Zn(vs[3])),Xo(4,"Signals for the rear wheels",Ae(["4 thin wires from the front row of the ESP32 to driver 2."])+Zn(vs[4])+Ve("RX2 is pin 16 and TX2 is pin 17. Do not use RX0 or TX0.")),{h:"Check all the wires",t:Ae(["Nothing plugged in, batteries out. Multimeter on <b>200 Ω</b>.","Press the gold button. It shows <b>one place at a time</b>, and you tell it what your multimeter shows.","You can stop any time. Your ticks are saved."])+Ve("Do not skip the second half. Battery power on a 3.3V pin breaks the ESP32 and the drivers."),on:[...ie,...si(4),"dmm"],flip:1,far:1,view:[158,92,2,-18],lab:[],...ye(x1,{sg:-1,spot:[-72,22,-4],size:1,cap:[0,-4,-34],good:[0,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{h:"Prepare the 4 motors",t:'<figure class="map"><svg viewBox="0 0 704 784" role="img" aria-label="Your motor with the logo side up and the black end to you: tab 1 is left, tab 2 is right"><image href="../img/motor-tabs.jpg" width="704" height="784"/><g font-size="38"><circle cx="246" cy="620" r="50" fill="none" stroke="#ff5d73" stroke-width="8"/><circle cx="600" cy="560" r="50" fill="none" stroke="#fff" stroke-width="8"/><rect x="16" y="700" width="262" height="60" fill="#ff5d73"/><text x="147" y="743" style="fill:#1a1230">tab 1, red</text><rect x="410" y="700" width="280" height="60" fill="#fff"/><text x="550" y="743" style="fill:#1a1230">tab 2, black</text></g></svg></figure>'+Ae(["Lay the motor with the <b>logo side up</b>. That is the side without screws. Turn the black end towards you.","Now you see 2 copper tabs, left and right of the clear strap. <b>Left is tab 1, right is tab 2.</b> Do it the same way on all 4 motors.","Lay one capacitor marked <b>104</b> on the clear strap. Put one leg in the hole of each tab.","Cut 4 red and 4 black wires, <b>20 cm</b> each, and take 3 mm of plastic off both ends. Use the thick wire (22AWG).","Red wire in tab 1, black wire in tab 2. Solder each tab for only <b>2 seconds</b>, because the strap melts.","Put a little hot glue on both tabs, so nothing pulls on them. They <b>break easily</b>."])+'<button class="fx" data-scene="cut">Show me: cut the wires, 20 cm</button><div class="box"><b>Why 20 cm?</b>In the car, the longest way from a motor to the board is about 10 cm. The rest lets you turn the board over to solder. For all 8 you need 80 cm of red and 80 cm of black. Not enough wire? 15 cm also works, but do not go shorter.</div>'+Sn("The 104 capacitor has no direction.")+Ve("The legs must not touch the <b>silver metal</b>. Keep the wires and the glue away from the <b>small pin in the middle</b>, because it turns."),on:["mbig","mbcap","mbred","mbblk","mbdot","mbglue","iron2"],far:1,view:[104,80,2],lab:[],say:(t)=>{let[e,n]=to,i=[["Tab 1, left",e[0]-13,e[1],e[2]-1],["Tab 2, right",n[0]+13,n[1],n[2]-1]],s=t<1.4?"Logo side up, black end to you":t<3?"1. Capacitor 104 on the clear strap":t<4.6?"2. Red wire in tab 1":t<6.2?"3. Black wire in tab 2":t<9.6?"4. Solder both tabs, 2 seconds each":"5. Hot glue on both tabs";if(t<1.4)i.push(["This pin turns, keep it free",0,ct+4,22.5]);return[...i,[s,0,ct,32]]},play:{d:11.4,f:(t)=>{let e=(d,h,u=26)=>{K[d].visible=t>h,Qe(K[d],u*(1-Rt(t,h,h+1.1)))};Qe(K.mbig,30*(1-Rt(t,0,0.9))),e("mbcap",1.4);for(let[d,h,u]of[["mbred",3,-1],["mbblk",4.6,1]])K[d].visible=t>h,K[d].position.set(u*30*(1-Rt(t,h,h+1.1)),12*(1-Rt(t,h,h+1.1)),0);let n=t<7.8?0:1,i=6.2+n*1.6,s=t-i,r=24*(1-Rt(s,0,0.4))+24*Rt(s,1.25,1.6),o=K.iron2.children[0],[a,l,c]=to[n];K.iron2.visible=t>6.2&&t<9.4,o.position.set(a+(n?1:-1)*r*0.5,l+0.6+r,c),gs(o,n?-0.8:0.8,-1,-0.25),Yn("mbdot").forEach((d,h)=>{d.visible=t>6.2+h*1.6+0.9}),K.mbglue.visible=t>9.6,Yn("mbglue").forEach((d,h)=>{let u=Rt(t,9.6+h*0.7,10.4+h*0.7);d.visible=u>0.01,d.scale.set(0.85*u,0.55*u,0.8*u)})}}},{h:"Connect the motors",t:Ae(["Red is tab 1 and black is tab 2, like in step 7. Solder the other ends on the underside, in column <b>A</b> there. The names in the table are underside letters.","Front is the end of the car with the white lights.","Hot glue the 8 wires to the edge of the board."])+Zn(Vl)+Sn("If a wheel turns the wrong way later, we change it in the software. You do not have to solder again."),on:[...ie,...si(4),"motors","mcaps",...tn(Vl)],far:1,view:Mm,lab:wm,...xs(Vl,{cap:[0,14,60]})},{h:"Plug in the drivers and switch on",t:Ae(["Switch off. Push in the <b>ESP32</b> and <b>both drivers</b>. The gold part on each driver is closest to you, and PWMA is beside the ESP32.","Put the car on something, so the wheels hang free.","Batteries in, switch on. Hold a finger near the drivers for 10 seconds.","Measure on 20 V."])+Ti([["5V row, GND row","4.8 to 5.2"],["3V3 row, GND row","3.2 to 3.4"]])+Sn("The motors do <b>not</b> turn yet. That is right, because there is no software on the ESP32.")+Ve("If a driver gets hot, switch off at once and check its direction."),on:[...ie,...si(4),"motors","mcaps",...tn(Vl),"esp","drv","led"],far:1,view:Mm,lab:wm,play:{d:4.4,f:(t)=>{Qe(K.esp,22*(1-Rt(t,0.3,1.4))),Yn("drv").forEach((e,n)=>{e.position.y=12.5+22*(1-Rt(t,1.2+n*0.6,2.3+n*0.6))}),K.led.visible=t>3.5}}}],Wi=["wl2","wl","ws2","ws"],ys=["rs2","rs","rg2","rg"],Ss=["ol","or","og2","og"],v1=[...ie,...si(4)];Yt("cutrule",(t)=>{let e=k(t,new Hn(212,20),rt(16777215,0.6,0,{map:yn(212,20,(n)=>{n.fillStyle="#ffc857",n.fillRect(0,0,212,20),n.fillStyle="#1a1230";for(let i=0;i<=200;i+=5)n.fillRect(6+i-0.2,0,0.4,i%10?3.4:6);for(let i=0;i<=20;i++)if(i%5==0||i%1==0)le(n,String(i),6+i*10,i%5?10:11.4,i%5?4.4:7.4,"#1a1230")},8)}),0,ct+0.3,12);e.rotation.x=-Ft/2});var Wu=(t)=>-4-t*7;Yt("cutw",(t)=>{for(let e=0;e<8;e++){let n=new pe,i=rt(e%2?7632010:tc.red,0.45),s=(r,o,a,l)=>{let c=k(n,qt(r,o,14),a,l,0,0);return c.rotation.z=Ft/2,c};if(n.position.set(0,ct+1.2,Wu(e)),s(0.95,194,i,0),s(0.55,200,Vr,0),s(1,3,i,-98.5),s(1,3,i,98.5),!e)s(0.95,60,i,130);t.add(n)}});Yt("cutter",(t)=>{let e=new pe;for(let n of[-1,1]){let i=new pe;k(i,Lt(2,3,14,0.4),ve,0,0,5),k(i,Lt(4,5,34,1.6),rt(14688300,0.5),n*1.5,0,28),i.name="arm",e.add(i)}t.add(e)});var y1=oe.length;oe.push({hide:1,h:"",t:"",on:["cutrule","cutw","cutter"],far:1,view:[244,110,0],lab:[["0",-100,ct,27],["20 cm",100,ct,27]],say:(t)=>[[t<1.6?"1. Lay the red wire along a ruler":t<3?"2. Cut it at 20 cm":t<4.8?"3. Take 3 mm of plastic off both ends":t<7.6?"4. Make 4 red and 4 black wires":"Done: 4 red and 4 black, 20 cm each",0,ct,40]],play:{d:8.4,f:(t)=>{let e=Yn("cutw"),n=e[0].children;e.forEach((r,o)=>{r.visible=!o||t>4.8+o*0.34,r.position.x=o?0:230*(1-Rt(t,0,1.4)),r.position.z=Wu(o)+(o?30*(1-Rt(t,4.8+o*0.34,5.3+o*0.34)):0);for(let[a,l]of[[2,-1],[3,1]]){let c=o?1:Rt(t,3.2,4.4);r.children[a].position.x=l*(98.5+c*14),r.children[a].visible=c<0.98}}),n[4].position.x=130+70*Rt(t,2.6,3.4),n[4].visible=t<3.4;let i=K.cutter.children[0],s=1-Rt(t,2,2.4)+Rt(t,2.8,3.2);K.cutter.visible=t>1.5&&t<3.6,i.position.set(100,ct+3+26*(1-Rt(t,1.5,2))+30*Rt(t,3,3.6),Wu(0)+1),i.children.forEach((r,o)=>{r.rotation.y=(o?1:-1)*(0.05+0.32*s)})}}});var jr=(t,e)=>{let n=24*(1-Rt(e,0,0.28))+24*Rt(e,0.78,1),i=K.iron2.children[0];if(K.iron2.visible=e>0&&e<1,!K.iron2.visible)return!1;return i.position.set(t[0]+n*0.5,t[1]-0.6-n,t[2]+n*0.25),gs(i,-0.5,1,-0.3),!0},zu=(t,e,n,i=26)=>{K[t].visible=e>n,Qe(K[t],-i*(1-Rt(e,n,n+0.8)))},ni=3,km={wl:"T4",ws:"P6",rs:"O6",rg:"N2",bl1:"V4",bl2:"V2",ol:"V16",or:"J6",og:"L2"},S1={ol:"left light to V16",or:"right light to J6",og2:"join the 2 short legs",og:"black wire to L2",wl2:"join the 2 resistors",wl:"red wire to T4",ws2:"join the 2 short legs",ws:"white wire to P6",rs2:"join the 2 resistors",rs:"yellow wire to O6",rg2:"join the 2 short legs",rg:"black wire to N2",bl1:"red wire to V4",bl2:"black wire to V2"},nc=(t,e=0,n=0)=>{let i=(s)=>{let r=Math.max(0,Math.min(t.length-1,Math.floor((s-e)/ni)));return[t[r],s-e-r*ni,r]};return{d:e+t.length*ni+0.4+n,f:(s)=>{let r=!1;if(t.forEach((o,a)=>{let l=s-e-a*ni,[c,d,h]=K["w_"+o].children,u=c.geometry.index.count;if(K["w_"+o].visible=l>0,c.geometry.setDrawRange(0,Math.floor(u*Rt(l,0.7,1.7)/60)*60),d.visible=l>0.45,h.visible=l>2.3,l>0&&l<ni)r=jr(l<1.4?ln[o].a:ln[o].b,l<1.4?l/0.9:(l-1.6)/1.2)||r}),!r)K.iron2.visible=!1},zoom:(s)=>{let[r,o]=i(s),a=km[r];return o<1.5?[{p:ln[r].a,w:24,low:1,q:ln[r].from}]:[{p:ln[r].b,w:a?19:24,low:1,q:a?`Solder on ${a}`:ln[r].to,marks:a?[[a,1.4,...ln[r].b]]:[]}]},say:(s)=>{let[r,,o]=i(s);return s>e+t.length*ni+0.2?[]:[[`${o+1} of ${t.length}: ${S1[r]}`,0,Ge,92]]}}},Hl=[100,124,-31],Hi=(t,e,n=0,i=0)=>[t,We(e,0)[0]+n,-4,We(e,0)[2]+i],Em="Batteries, ESP32 and drivers <b>out</b>. Lay the board on its back, <b>letter X at the USB end</b>.",Gu='<p style="margin-top:12px;color:var(--mut)">The 20 driver wires on your board are hidden here, so you can see the new ones.</p>';Yt("rdots",(t)=>["L4","L3","L2"].forEach((e)=>k(t,new Nn(1.1,18,12),Tn,...We(e,-2.5))));Yt("jump",(t)=>{for(let[e,n,i]of[[se(8,_e),se(1,_e),3523690],[se(0,Ie),se(9,_e),16747295]]){let s=new pe,o=rt(i,0.45),a=[(e[0]+n[0])/2,30,(e[2]+n[2])/2];k(s,new Un(new Ln([[e[0],15,e[2]],[e[0],22,e[2]],a,[n[0],22,n[2]],[n[0],15,n[2]]].map(Es),!1,"centripetal"),60,0.7,10),o);for(let l of[e,n])k(s,Lt(2.3,7,2.3,0.3),Fn,l[0],13,l[2]),k(s,qt(0.35,5),ve,l[0],8,l[2]);t.add(s)}});Yt("jump2",(t)=>{for(let[e,n,i]of[[se(0,Ie),se(2,Ie),16757760],[se(0,Ie),se(14,_e),16757760]]){let s=new pe,o=rt(i,0.45);k(s,new Un(new Ln([[e[0],15,e[2]],[e[0],22,e[2]],[(e[0]+n[0])/2,30,(e[2]+n[2])/2],[n[0],22,n[2]],[n[0],15,n[2]]].map(Es),!1,"centripetal"),60,0.7,10),o);for(let a of[e,n])k(s,Lt(2.3,7,2.3,0.3),Fn,a[0],13,a[2]),k(s,qt(0.35,5),ve,a[0],8,a[2]);t.add(s)}});Yt("chled2",(t)=>k(t,Lt(2.4,1.2,1.6),rt(3211120,0.3,0,{emissive:2162512,emissiveIntensity:3}),-66,ct+2.4,-60));var Wl=nc(["bl1","bl2"],4.4,1.6),Xl=nc(Wi,0,1),ql=nc(ys,0,1),Yl=nc(Ss,2.6,1),$l=(t,e,n)=>t.forEach((i,s)=>{let r=Rt(e,n+s*0.2,n+0.8+s*0.2);K["b"+i+"H"].visible=r>0.01,K["b"+i+"H"].position.z=-14*(1-r)}),Jl=(t,e=1.6)=>{let[n,,i]=We(t,0);return[n,e,i]},zm=[...ie,...He,...hn,"cells","press","rsense","w_n1",...ei("t",["bat"],"ARBHG"),"w_tbl1","w_tbl2","dmm"],Gm=()=>K.rsense.children.forEach((t)=>{t.visible=!0,Qe(t,0)}),Zl=6.4,Vm=(t,e)=>(n)=>{let i=Math.max(0,Math.min(t.length-1,Math.floor((n-e)/Te))),s=t[i];return[{p:s[0],w:24,q:"Red tip: "+s[1],c:"rd"},{p:s[2],w:24,q:"Black tip: "+s[3]}]},Hm=()=>{let t=[[de.op,"OUT+",de.om,"OUT-"],[Jl("L3",2.4),"L3",de.om,"OUT-"]],e=ye([[t[0][0],de.om,"5.02",!0,[],"Is the power on? OUT+ and OUT-","4.80 to 5.20 V"],[t[1][0],de.om,"1.00",!0,[],"Red tip to L3, black stays on OUT-","0.80 to 1.15 V"]],{from:on,to:De,lead:Zl,cap:[-30,24,-76],before:(i)=>{Gm(),Qe(K.cells,46*(1-Rt(i,0.5,2))),As(i,2.8,3.8),pn(i>3.9),K.tbatG.visible=i>4}}),n=Vm(t,Zl);return{on:zm,far:1,view:ur,lab:[],...e,say:(i)=>i<Zl?[[i<2.5?"1. Put both batteries in":i<4?"2. Press I on the switch":"3. The battery light turns on",-60,24,-76]]:e.say(i),zoom:(i)=>i<2.5?[{p:[-152,ct+8,-36],w:110,q:"1. Both batteries in"}]:i<4?[{p:[-46,ct+8,56],w:40,q:"2. Press I"}]:i<Zl?[{p:[ii,ec,70],w:44,low:1,q:"3. Light on: power is good"}]:n(i)}},Oe=[{h:"Battery light: build this first",t:'<p style="margin-top:12px">This small red light shows if the battery power is good, <b>before</b> you put the ESP32 in. You need 1 red light and 1 beige <b>330 ohm</b> resistor.</p>'+Ae([Em,"Solder the resistor to the <b>long</b> leg of the light. The direction of the resistor does not matter.","<b>Red</b> wire: from the other end of the resistor to <b>V4</b>, the 5V row.","<b>Black</b> wire: from the <b>short</b> leg to <b>V2</b>, the GND row.","Slide heat shrink over every bare part."])+'<button class="fx" data-scene="blight">Show me: what the light says</button>'+Sn("V4 and V2 on 200 Ω: only a 1, or above 50. Then batteries in, press <b>I</b>: the light turns on.")+Ve("The light shows that 5 volts is there. It does <b>not</b> show a short circuit to 3V3. Before the ESP32 goes in, <b>X6</b> and the GND row must show about 0.")+Gu,on:[...ie,...ei("b",["bat"],"ARBH"),"w_bl1","w_bl2","iron2"],flip:1,far:1,view:Hl,lab:[Hi("V4: 5V","C4",-15),Hi("V2: GND","C2",-16)],say:(t)=>t<4.4?[...t>0.6?[["Long leg: +",ii-14,Ge,60],["Short leg: -",ii+15,Ge,60]]:[],[t<1.2?"A red light has a long and a short leg":t<2.6?"1. The resistor goes on the long leg":"2. Solder it, 2 seconds",0,Ge,92]]:t>10.6?[["5. Heat shrink over every bare part",0,Ge,92]]:[[Wl.say(t)[0]?.[0].replace(/^(\d) of 2/,(e,n)=>+n+2+"").replace(/^(\d):/,"$1.")||"",0,Ge,92]],zoom:(t)=>t<0.8?[]:t<4.4?[{p:[ii,Ge,50],w:42,low:1,q:"Resistor on the long leg"}]:t>10.6?[{p:[ii,Ge,47],w:42,low:1,q:"No bare metal left"}]:Wl.zoom(t),play:{d:Wl.d,f:(t)=>{if(Wl.f(t),zu("bbatA",t,0),K.bbatR.visible=t>1.2,K.bbatR.position.set(0,0,-30*(1-Rt(t,1.2,2.4))),K.bbatB.visible=t>3.3,t<4.3)jr(Xr(ii,Ge),(t-2.6)/1.6);$l(["bat"],t,10.7)}}},{h:"Resistors on the 4 lights",t:Ae(["You need 2 white lights, 2 red lights and 4 beige <b>330 ohm</b> resistors.","Find the <b>long leg</b> of each light. It is plus.","Solder one resistor to the <b>long leg</b>. It is the same for all 4 lights.","Hold the light and the resistor with tape or tweezers. Touch for only 2 seconds."])+Sn("Dial on <b>2000 Ω</b>. Each resistor shows about 330.")+Ve("Never connect a light without its resistor. It burns out at once."),on:[...ei("b",bs,"ARB"),...ei("b",Kr,"ARB"),"iron2"],flip:1,far:1,view:[106,66,-56],lab:[["White 1",-36,Ge,85],["White 2",-13,Ge,85],["Red 1",14,Ge,85],["Red 2",37,Ge,85]],say:(t)=>{let e=Math.min(3,Math.floor(Math.max(0,t-1.4)/2.2)),n=Jo[e][1];return t<1.4?[["4 lights, long leg on the left",0,Ge,31]]:t>10.2?[["All 4 the same: resistor on the long leg",0,Ge,31]]:[["Long leg",n-11,Ge,58],[`${e+1} of 4: resistor on the long leg`,0,Ge,31]]},play:{d:10.8,f:(t)=>{let e=!1;if(Jo.forEach(([n,i],s)=>{let r=t-1.4-s*2.2;if(zu("b"+n+"A",t,s*0.2),K["b"+n+"R"].visible=r>0,K["b"+n+"R"].position.z=-26*(1-Rt(r,0,0.8)),K["b"+n+"B"].visible=r>1.4,r>0.8&&r<2.1)e=jr(Xr(i,Ge),(r-0.8)/1.3)||e}),!e)K.iron2.visible=!1}}},{h:"Connect the white lights",t:Ae([Em,"Red wire: join the 2 <b>resistors</b>, then go to <b>T4</b>, the 5V row.","White wire: join the 2 <b>short legs</b>, then go to <b>P6</b>, the solder point of pin 18.","Heat shrink over every bare part."])+'<div class="box"><b>How long?</b>Between the 2 lights: as long as your car is wide, plus 2 cm. From the lights to the board: 20 cm. In the picture they are short, so you can see everything.</div>'+Zn(Wi)+Sn("Only 2 wires go to the board: <b>T4</b> and <b>P6</b>.")+Ve("P6 is close to the BAT wire in row 4. Your solder must not touch it.")+Gu,on:[...ie,...ei("b",bs,"ARBH"),...tn(Wi),"iron2"],flip:1,far:1,view:Hl,lab:[Hi("T4: 5V row","E4",-26),Hi("P6: pin 18","I6",15)],say:(t)=>t>Wi.length*ni+0.2?[["Heat shrink over every bare part",0,Ge,92]]:Xl.say(t),zoom:Xl.zoom,play:{d:Xl.d,f:(t)=>{Xl.f(t),$l(bs,t,Wi.length*ni)}}},{h:"Connect the red lights",t:Ae(["Yellow wire: join the 2 <b>resistors</b>, then go to <b>O6</b>, the solder point of pin 19.","Black wire: join the 2 <b>short legs</b>, then go to <b>N2</b>, the GND row.","Heat shrink over every bare part."])+Zn(ys)+Sn("Again only 2 wires go to the board: <b>O6</b> and <b>N2</b>.")+Ve("O6 and P6 are next to each other. They must not touch.")+Gu,on:[...ie,...ei("b",[...bs,...Kr],"ARBH"),...tn(Wi),...tn(ys),"iron2"],flip:1,far:1,view:Hl,lab:[Hi("O6: pin 19","J6",15),Hi("N2: GND","K2",15)],say:(t)=>t>ys.length*ni+0.2?[["Heat shrink over every bare part",0,Ge,92]]:ql.say(t),zoom:ql.zoom,play:{d:ql.d,f:(t)=>{ql.f(t),$l(Kr,t,ys.length*ni)}}},{h:"Add the 2 yellow turn signals",t:Ae(["You need 2 <b>yellow</b> lights and 2 beige <b>330 ohm</b> resistors. Solder a resistor to the <b>long</b> leg of each, like before.","Mark them <b>L</b> and <b>R</b> with tape: left and right side of the car, seen from the driver.","<b>Left</b> light: a wire from its resistor to <b>V16</b>, pin 13.","<b>Right</b> light: a wire from its resistor to <b>J6</b>, pin 23.","Black wire: join the 2 <b>short legs</b>, then go to <b>L2</b>, the GND row.","Heat shrink over every bare part. Use wires of about 20 cm to the board."])+'<button class="fx" data-scene="ytest">Show me: test the yellow lights</button>'+Zn(Ss)+'<div class="box"><b>Do you have 4 yellow lights?</b>Then use 2 on each side, front and back. Give each one its own resistor. Join resistor to resistor and short leg to short leg, like the white lights. The wires to the board stay the same.</div>'+Sn("Each yellow light has its <b>own</b> pin. So the software can blink only left or only right.")+Ve("Do not join the 2 resistors here. Then both sides blink together.")+'<p style="margin-top:12px;color:var(--mut)">The white, red and driver wires are hidden here.</p>',on:[...ie,...ei("b",Yo,"ARBH"),...tn(Ss),"iron2"],flip:1,far:1,view:Hl,lab:[["L, left",-28,Ge,85],["R, right",28,Ge,85],Hi("J6: pin 23","O6",14),Hi("L2: GND","M2",13)],say:(t)=>t<2.6?[["Resistor on the long leg, mark L and R",0,Ge,92]]:t>2.6+Ss.length*ni+0.2?[["Heat shrink over every bare part",0,Ge,92]]:Yl.say(t),zoom:(t)=>t<2.6?[]:Yl.zoom(t).map((e)=>({...e,right:t<2.6+ni})),play:{d:Yl.d,f:(t)=>{Yl.f(t),Yo.forEach((e,n)=>{zu("b"+e+"A",t,n*0.3),K["b"+e+"R"].visible=t>1.2,K["b"+e+"R"].position.z=-26*(1-Rt(t,1.2,2.2)),K["b"+e+"B"].visible=t>2.2}),$l(Yo,t,2.6+Ss.length*ni)}}},{h:"Add the battery check",t:Ae(["Turn the board back, letters up. Take your <b>33k</b> and your <b>5k</b> resistor. Measure both first, so you do not mix them.","<b>33k</b>: one leg in <b>L4</b>, the other leg in <b>L3</b>.","<b>5k</b>: one leg in the same hole <b>L3</b>, the other leg in <b>L2</b>.","Turn the board over. Solder the 3 holes, then one thin wire from <b>M3</b> to <b>M16</b>, pin 34."])+'<button class="fx" data-scene="sense">Show me: solder it on the back</button>'+Sn("Measure them before you solder, on <b>200k Ω</b>: 33k shows about 33, 5k shows about 05.0. The colour rings on your 5k can be different from the picture. The meter number counts.")+Ve("Do not swap them. The other way around, pin 34 gets more than 5V and breaks."),on:[...ie,"rsense"],far:1,view:[74,62,8,-1],lab:[["L4: BAT",We("L4",0)[0]-9,2,We("L4",0)[2]-2],["L3",We("L3",0)[0]-6,2,We("L3",0)[2]+0.4],["L2: GND",We("L2",0)[0]-9,2,We("L2",0)[2]+2.6]],say:(t)=>[[t<2?"33k: from L4 to L3":t<4?"5k: from L3 to L2":"L3 holds one leg of both",-1,2,-20]],zoom:(t)=>[{p:[We("L3",0)[0],7,We("L3",0)[2]-1],w:30,low:1,q:t<2?"33k: L4 and L3":"5k: L3 and L2"}],play:{d:5,f:(t)=>{K.rsense.children.forEach((e,n)=>{let i=0.3+n*2;e.visible=t>i,e.position.y=24*(1-Rt(t,i,i+1.3))})}}},{h:"Test the battery check",t:Ae(["Take the <b>ESP32</b> and <b>both drivers</b> out.","Put <b>both batteries</b> in.","Press <b>I</b> on the switch. The small battery light turns on.","Dial on <b>20 DCV</b>. Black tip on <b>OUT-</b> of the 5V module. It stays there.","Red tip on <b>OUT+</b>: about 5. Now you know that the power is on.","Move the red tip to the metal leg in <b>L3</b>."])+Ti([["OUT+, OUT-","4.80 to 5.20"],["L3, OUT-","0.80 to 1.15"]])+Ve("If L3 shows more than 1.15, switch off. More than 5 means that the 2 resistors are swapped, or that a leg of the 5k has no contact. Do not plug in the ESP32."),...Hm()},{h:"Test the 4 lights",t:Ae(["Switch <b>off</b>. ESP32 and drivers <b>out</b>. Board with the letters <b>up</b>.","<b>White:</b> push a jumper wire from the front socket hole <b>9</b> (pin 18) to front hole <b>2</b> (GND). Switch on: both white lights turn on. Switch off, wire out.","<b>Red:</b> push the jumper wire from the back socket hole <b>1</b> (VIN) to the front hole <b>10</b> (pin 19). Switch on: both red lights turn on. Switch off, wire out.","Count the holes from the USB end."])+Sn("One light stays dark? Its long and short legs may be swapped, or a joint has no contact.")+Ve("Take the jumper wire <b>out</b> before the ESP32 goes in. It would break pin 18 or pin 19."),on:[...ie,...ei("t",[...bs,...Kr],"ARBHG"),...tn([...Wi,...ys].map((t)=>"t"+t)),"jump"],far:1,view:[104,128,30],lab:[],say:(t)=>{let e=t>5;return[[t<1.4?"Switch off. Jumper: front hole 9 to hole 2":t<4.4?"Switch on: both white lights turn on":t<6.4?"Switch off. Jumper: back hole 1 to front hole 10":"Switch on: both red lights turn on",6,10,-39],...t>1.8&&t<4.4||t>6.8?[["Power ON",0,0,94,"swn"]]:[["Power OFF",0,0,94,"swf"]],...e?[["1: VIN",se(0,Ie)[0]-9,12,se(0,Ie)[2]],["10: pin 19",se(9,_e)[0]+11,12,se(9,_e)[2]]]:[["9: pin 18",se(8,_e)[0]+11,12,se(8,_e)[2]],["2: GND",se(1,_e)[0]-9,12,se(1,_e)[2]+1]]]},play:{d:9.6,f:(t)=>{Yn("jump").forEach((e,n)=>{let i=n*5,s=40*(1-Rt(t,i+0.1,i+1.2))+(n?0:40*Rt(t,4.5,5));e.visible=t>i&&(n||t<5),Qe(e,s)});for(let e of bs)K["t"+e+"G"].visible=t>1.8&&t<4.4;for(let e of Kr)K["t"+e+"G"].visible=t>6.8}}},{h:"First charge",t:Ae(["Press <b>O</b>, so the switch is <b>off</b>. Batteries in.","Plug your 5V 2A charger into the USB-C port of the <b>charging board</b>, not the ESP32.","One light on the charging board shows that it charges. The other one shows that it is full.","Your board is the 2A version, so a full charge takes about 3 hours. The board and the charger get warm.","Stay in the room for the first charge, and touch the batteries every 10 minutes."])+'<button class="fx" data-ck="list" data-v="chg">Show me: is it charging?</button><button class="fx" data-scene="warm">Show me: how hot is normal?</button>'+Ti([["B+, B-, when full","8.2 to 8.4"],["BM, B-, when full","4.1 to 4.2"]])+Ve("The charging board may get hot, but you can keep a finger on it for 3 seconds. A battery may only get a little warm. Too hot, or a burnt smell? Pull out the charger. Never charge on a bed or near paper.")+Sn("All the wiring is done. The next part is the software and your Xbox controller."),on:[...ie,...He,...hn,"cells","plug","chled","chled2"],far:1,view:[206,150,-8,-96],lab:[mi("Charging board",-76,-84,4)],say:(t)=>{let e=Math.round(40+60*Rt(t,3,7.6));return[[t<1.2?"1. Switch off, batteries in":t<2.8?"2. Charger into the charging board":t<7.6?"3. Charging, about 3 hours":t<8.4?"4. The full light turns on":"5. Take the charger out",-60,14,-122],[`Batteries: ${e}%`,-150,30,-36,e>99?"swn":""]]},zoom:(t)=>t>1&&t<8.6?[{p:[-80,ct+3,-56],w:52,low:1,q:t<2.8?"USB-C goes in here":t<7.6?"This light: charging":"The other light: full"}]:[],play:{d:9.8,f:(t)=>{pn(!1);let e=Rt(t,1.4,2.6)*(1-Rt(t,8.6,9.6));K.plug.children[0].position.set(-97-26*(1-e),ct+3.2+8*(1-e),-56),K.chled.visible=t>2.7&&t<7.6,K.chled2.visible=t>7.6&&t<8.7}}}],qo="Batteries, ESP32 and drivers <b>out</b>. Dial on <b>200 Ω</b>.",kn=(t,e)=>t.findIndex((n)=>n.h.startsWith(e)),nn={2:[],3:[],4:[]},Ye=(t,...e)=>[[t,"g","ok"],...e.map(([n,i,s])=>[n,"r","bad",i,s])],Dt=(t,e,n,i,s,r)=>({a:[t,e],b:[n,i],q:s,more:r}),Am=(t,e)=>Vo(`${t} and ${e} are joined. Do <b>not</b> put in the batteries. Look for solder or a loose wire between them, and send me a photo.`),Rm=["A minus number","First check the tips: red on the first name, black on the second. If they are right, a battery is the <b>wrong way around</b>. Take both batteries out now."],Wm='<button class="fx" data-scene="dial">Show me: turn the dial to 20</button>',Xm="The screen must show <b>2 digits after the dot</b>, like 3.30."+Wm,qm='Switch off <b>now</b> and take both batteries out. Let everything cool, then take the ESP32 and both drivers out.<button class="fx" data-ck="list" data-v="hot">Find out where the high voltage comes from</button>',$u=(t)=>[["3.20 to 3.40","g","ok"],["03.0 or 03.3, only 1 digit after the dot","r","bad","The dial is on <b>200</b>. That is not exact enough. Take the tips away, turn the dial to <b>20 DCV</b> and test again."+Wm],["2.50 to 3.19","r","bad","A little low. Test <b>VIN</b> and <b>GND</b> now. It must show 4.8 to 5.2. Then switch off"+(t?", take both drivers out and test 3V3 again":"")+". Tell me the numbers."],...t?[["Above 3.40, or something gets hot","r","bad",qm]]:[],[t?"Below 2.50, like 0.50":"Below 2.50, like 0.50, or above 3.40","r","bad",`Is the switch on <b>I</b>? With the switch off, a small number like 0.5 is normal. If it was on: switch off at once. Take the ESP32${t?" and both drivers":""} out. Then find where the power stops.<button class="fx" data-ck="list" data-v="${t?"pstop":"vbat"}">Find where the power stops</button>`]];{let t=(i)=>kn(Wn,"Measure "+i),e=nn[2],n=(i,s,r,o,a,l)=>e.push({k:i,n:s,g:r,step:t(o),s:t(o),set:a,items:l});n("tips","The multimeter itself",$r,1,"Dial on <b>200 Ω</b>.",[Dt("Tip","red","Tip","touching each other",Mi("The multimeter is not on 200 Ω, a wire is in the wrong hole, or its battery is empty.")),Dt("Tip","red","Tip","apart",Vo("The 2 tips still touch each other. Take them apart."))]),n("holder","Battery and charging wires",$r,2,qo+" Fuse in.",[Dt("Gold","holder, red wire end","B+","blue board",Mi("Check the <b>fuse</b> first: a 5A fuse is inside and the cap is screwed in fully.","batt")),Dt("Spring","holder, red wire end","B-","blue board",Mi("Solder the <b>black</b> wire of the holder again on B-.")),Dt("Gold","holder, other end","BM","blue board",Mi("Solder the <b>white</b> wire again on the gold contact and on BM.")),Dt("BAT","charging board","P+","blue board",Mi("Solder the red wire again on BAT and on P+.")),Dt("GND","charging board","P-","blue board",Mi("Solder the black wire again on GND and on P-."))]),n("switch","Switch and 5V module",$r,3,qo,[Dt("P+","blue board","IN+","5V module",Mi("One of the wires, or the switch, has no contact.","plus"),"Switch <b>on</b>."),Dt("P+","blue board","IN+","5V module",Vo("Press the other side of the switch and test again. Still a number? Then the 2 switch tabs touch each other."),"Switch <b>off</b>."),Dt("P-","blue board","IN-","5V module",Mi("One of the black wires has no contact.","minus"))]),n("sbat","Battery side",Ll,4,qo+" Switch <b>off</b>. The number may jump first, so wait 2 seconds.",[["B+","B-"],["BM","B-"],["B+","BM"],["P+","P-"]].map(([i,s])=>Dt(i,"blue board",s,"blue board",Am(i,s)))),n("sboard","Rows of the solder board",Ll,5,qo+" Turn the board over, X at the USB end. Wait 2 seconds each time.",[["K4","BAT","K2","GND"],["D4","5V","D2","GND"],["J4","BAT","F4","5V"],["E10","3V3","E2","GND"],["L4","BAT","H10","3V3"],["C4","5V","C10","3V3"]].map(([i,s,r,o])=>Dt(ze(i),s+" row",ze(r),o+" row",Am(`The ${s} row`,`the ${o} row`)))),n("vbat","Batteries",wi,6,"Only when every no-touch check was good. ESP32 and drivers <b>out</b>, switch <b>off</b>. Dial on <b>20 DCV</b>, then put in the batteries. The 2 tips must never touch each other.",[Dt("B+","blue board","B-","blue board",Ye("6.4 to 8.4",["Lower than 6.4, or 0","A battery is empty, or it does not touch its contacts. Do not plug in the charger.","cell"],Rm)),Dt("BM","blue board","B-","blue board",Ye("3.2 to 4.2",["Lower than 3.2, or 0","The battery between B- and BM is empty, or it does not touch its contacts. Do not plug in the charger.","cell"],Rm)),Dt("P+","blue board","P-","blue board",Ye("6.4 to 8.4",["Lower, like 2.5","If B+ and BM were good, the blue board is asleep. The charger wakes it up.","wake"]))]),n("v5","5V module",wi,7,"ESP32 and drivers <b>out</b>. Dial on <b>20 DCV</b>. Switch <b>on</b>.",[Dt("IN+","5V module","IN-","5V module",Ye("6.4 to 8.4",["0, or much lower","Press the other side of the switch and test again. Still 0? Then a wire between P+ and IN+ has no contact. Take the batteries out first.","plus"],["A minus number","First check the tips. If they are right, IN+ and IN- are swapped. Switch off and tell me."])),Dt("OUT+","5V module","OUT-","5V module",Ye("4.8 to 5.2",["Above 5.2","Switch off now. Do <b>not</b> plug in the ESP32. Tell me the number."],["Lower than 4.8, or 0","Switch off. IN and OUT may be swapped: read the names on the back of the module again. If they are right, tell me the number."]))]),n("vesp","ESP32 with battery power",wi,8,"Switch off, push in the ESP32, <b>no USB cable</b>, then switch <b>on</b>. Dial on <b>20 DCV</b>.",[Dt("3V3","ESP32, front row","GND","ESP32, back row",$u(0),Xm),Dt("VIN","ESP32, back row","GND","ESP32, front row",Ye("4.8 to 5.2",["Something else","Switch off and take the ESP32 out. Measure OUT+ and OUT- of the 5V module again."]))])}{let t=nn[3],e=[...ie,...si(4)],n=kn(oe,"Check all"),i=kn(oe,"Connect the motors"),s=kn(oe,"Plug in");for(let r of Mu)t.push(ar(r,n,oe.length,3)),oe.push(or(r,e));Yt("mstub",(r)=>Gi.motors.forEach(([,o,,a])=>[o,a].forEach((l,c)=>{let[d,h,u]=We(l,-2.6);k(r,new Un(new Ln([[d,h,u],[d+5,h-2.4,u],[d+12,h-1,u*1.12],[d+34,h+3,u*1.5]].map(Es)),30,0.85,8),rt(tc[c?"black":"red"],0.45)),k(r,new Nn(1.1,12,8),Tn,d,h,u)}))),t.push({k:"mtab",n:"Each motor alone",g:Nl,step:kn(oe,"Prepare"),s:oe.length,set:"Motor on the table, not connected to the board. Dial on <b>200 Ω</b>. The white shaft must stand still.",items:["Motor 1","Motor 2","Motor 3","Motor 4"].map((r)=>Dt("Tab 1",r+", red","Tab 2",r+", black",[["A number, 01.0 to 40.0","g","ok"],["Only a 1","r","bad","Turn the white shaft a little and test again. Still a 1? Solder the tab again. If it stays 1, the motor is bad."],["Below 01.0, like the tips together","r","bad","The 2 tabs are joined. A leg of the capacitor touches the silver metal or the other leg, or solder runs between the tabs. This can break the driver."]]))}),oe.push({hide:1,h:"",t:"",on:["mbig","mbcap","mbred","mbblk","mbdot","dmm"],far:1,view:[134,92,9,-30],lab:[],...ye([1,2,3,4].map((r)=>[...to.map(([o,a,l])=>[o,a+1,l]),"05.2",!0,["mbred","mbblk"],`motor ${r}, tab 1 and tab 2`,"01.0 to 40.0"]),{plain:1,spot:[-72,-9,12],scale:0.54,size:0.9,cap:[2,-9,38],good:[2,-9,46],rest:[[-46,-4,20],[-46,-4,28]],before:()=>{for(let r of["mbig","mbcap","mbred","mbblk"])K[r].position.set(0,0,0);Yn("mbdot").forEach((r)=>{r.visible=!0})}})}),t.push({...ar(wl,i,oe.length,0,qo+" Turn the board over. The wheels must stand still."),items:wl.p.map(([r,o,a,l])=>Dt(ze(r),o,ze(a),l,[["A number, 01.0 to 40.0","g","ok"],["Only a 1","r","bad",`Turn this wheel a little and test again. Still a 1? A wire is loose at <b>${ze(r)}</b>, at <b>${ze(a)}</b>, or on the motor tabs. Solder it again.`],["Below 01.0, like the tips together","r","bad",`<b>${ze(r)}</b> and <b>${ze(a)}</b> touch each other, or the 2 motor tabs do. Look for solder or a loose strand. This can break the driver.`]]))}),oe.push(or(wl,[...e,"mstub"],{read:"05.2",good:"01.0 to 40.0"})),t.push(ar(wu,i,oe.length)),oe.push(or(wu,[...e,"mstub"])),t.push({k:"von",n:"Everything plugged in",g:wi,step:s,s:oe.length,set:"ESP32 and both drivers in, wheels in the air, <b>no USB cable</b>. Dial on <b>20 DCV</b>. Press <b>I</b> on the switch: I is on, O is off.",items:[Dt("3V3","ESP32, front row","GND","ESP32, back row",$u(1),Xm),Dt("VIN","ESP32, back row","GND","ESP32, front row",Ye("4.8 to 5.2",["Something else","Switch off at once. Take both drivers out and measure again. Tell me both numbers."]))]}),oe.push({hide:1,h:"",t:"",on:[...e,...He,...hn,"cells","esp","drv","led","press","dmm"],far:1,view:[164,96,6,-20],lab:[],...ye([[se(0,_e),se(1,Ie),"3.30",!0,[],"3V3 and GND","3.2 to 3.4 V"],[se(0,Ie),se(1,_e),"5.02",!0,[],"VIN and GND","4.8 to 5.2 V"]],{to:De,plain:1,spot:[-74,-9,2],size:1,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],lead:3,before:(r)=>{Qe(K.esp,0),Yn("drv").forEach((o)=>Qe(o,12.5)),K.led.visible=r>1.6,pn(r>1.4),As(r,0.4,1.3)}})})}var Ym={};for(let[t,e,n]of[[2,Wn,0],[3,oe,1]]){Ym[t]=e.length;let i=se(0,_e),s=se(1,Ie);e.push({hide:1,h:"",t:"",on:[...ie,...n?si(4):[],...He,...hn,"cells","esp",...n?["drv"]:[],"led","dmm"],far:1,view:[164,96,6,-20],lab:[],...ye([[i,s,"03.0",!1,[],"1. Dial on 200: 1 digit after the dot, not exact","",!1,De+1],[i,s,"3.30",!0,[],"2. Dial on 20: 2 digits after the dot","3.20 to 3.40 V"],[se(0,Ie),se(1,_e),"5.02",!0,[],"3. Then VIN and GND","4.80 to 5.20 V"]],{from:De+1,to:De,plain:1,spot:[-74,-9,2],size:1,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:()=>{if(Qe(K.esp,0),n)Yn("drv").forEach((r)=>Qe(r,12.5));K.led.visible=!0,pn(!0)}})})}{let t=[[-45.4,ct+10,16],[-112.8,ct+10,16]],e=[[-114.6,ct+10,48],[-47.2,ct+10,48]],n=[["3.0 to 4.2","g","ok"],["2.5 to 3.0","r","bad","Nearly empty. Do not use the charger yet. Tell me the number."],["Below 2.5, or about 0","r","bad","First press both tips harder on clean metal and test again. The same? This battery is finished. Do <b>not</b> charge it and do not use it again. Buy 2 new ones of the same kind."],["A minus number","r","bad","Your 2 tips are swapped. Red goes on the small bump, black on the flat end. Swap them and test again."]],i=kn(Wn,"Measure 6");nn[2].push({k:"alone",all:1,n:"One battery alone",g:wi,step:i,s:Wn.length,set:"Switch <b>off</b>, charger out. Take <b>both</b> batteries out and lay them on the table, away from metal. Dial on <b>20 DCV</b>.",end:'<div class="box ok"><b>Both batteries are good</b>Then the break is in the holder, the fuse or a wire. Put both batteries back, opposite ways, flat end on the spring.</div><button class="big" data-ck="list" data-v="walk">Find the bad contact</button>',items:[{...Dt("+ end","the small bump","- end","the flat side",n,"Take the battery with its + end <b>beside the red wire</b>. Hold it at the plastic. Never let one tip touch both ends."),nm:"Battery beside the red wire"},{...Dt("+ end","the small bump","- end","the flat side",n,"Now the other battery. Its + end was beside the white wire."),nm:"The other battery"}]}),Wn.push({hide:1,h:"",t:"",on:["holder","cells","dmm"],far:1,view:[172,156,6,-112],lab:[["Red wire side",-92,4,-52],["White wire side",-186,4,-4]],zoom:(s)=>{if(s<3.2)return[];let[r,o]=s<3.2+Te?t:e;return[{p:r,w:30,q:"Red: the bump",c:"rd"},{p:o,w:30,q:"Black: flat end"}]},...ye([[...t,"3.80",!0,[],"Battery beside the red wire","3.0 to 4.2 V"],[...e,"3.80",!0,[],"The other battery","3.0 to 4.2 V"]],{plain:1,from:on,to:De,lead:3.2,rest:ws,cap:[-80,10,64],good:[-80,10,74],before:(s)=>Rs((r)=>Rt(s,0.5+r*0.9,1.8+r*0.9))})})}{let t=Kt("bms",Xt,"bm"),n=(r,o)=>Ye("6.4 to 8.4",["About 3.5, or much lower",r,o],["A minus number","Check your tips: black on B-, red on this place. The same? A battery is the <b>wrong way around</b>. Take both out now."]);nn[2].push({k:"walk",all:1,n:"Batteries good, B+ too low",g:wi,step:kn(Wn,"Measure 6"),s:Wn.length,set:"Switch <b>off</b>, charger out. Both batteries <b>in</b>, opposite ways, flat end on the spring. Dial on <b>20 DCV</b>. The black tip stays on <b>B-</b> all the time.",end:'<div class="box ok"><b>The path from the batteries to the blue board is good</b>Now measure P+ and P-. If they are low, wake up the blue board.</div><button class="big" data-ck="list" data-v="vbat">Measure the blue board</button>',items:[{...Dt("BM","blue board, white wire","B-","blue board, black wire",Ye("3.2 to 4.2",["Lower, or 0","Take the batteries out before you repair. The battery beside the white wire has no contact. Clean its gold contact and its spring, pull the spring out a little, and push the battery in fully. Then check the white wire and the black wire."])),nm:"1. BM"},{...Dt("Gold","holder, contact with the red wire","B-","blue board",n("Take the batteries out before you repair. The battery beside the red wire has no contact. Clean its gold contact and the <b>spring at its other end</b>, pull the spring out a little, and push the battery in fully. If that does not help, the thin wire that joins the 2 slots inside the holder is broken."),"The red tip touches only this gold contact, not the black wire beside it."),nm:"2. Gold contact, red wire"},{...Dt("End tab","fuse holder, wire from the batteries","B-","blue board",n("Take the batteries out before you repair. The red wire from the holder to the fuse has no contact. Solder both ends again."),"Slide the heat shrink back a little, so the tip reaches the metal."),nm:"3. Fuse holder, end tab"},{...Dt("Side tab","fuse holder, wire to B+","B-","blue board",n("Take the batteries out before you repair. "+"The <b>fuse</b> is blown, missing, or its cap is loose. Unscrew the cap, take the fuse out and measure it alone on <b>200 Ω</b>: 00.0 to 03.0 is good, only a 1 means blown. Use only a new <b>5A</b> fuse. Never put a wire in its place.")),nm:"4. Fuse holder, side tab"},{...Dt("B+","blue board","B-","blue board",n("Take the batteries out before you repair. The red wire from the fuse to B+ has no contact. Solder both ends again.")),nm:"5. B+"}]});let i=[Kt("bms",Xt,"mid"),Ei.gold,jl.end,jl.side,Kt("bms",Xt,"bp")],s=["BM","Gold contact, red wire","Fuse, end tab","Fuse, side tab","B+"];Wn.push({hide:1,h:"",t:"",on:["holder","cells","fuse","bms",...tn(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],zoom:(r)=>{let o=Math.max(0,Math.min(4,Math.floor((r-2.6)/Te)));return r<2.6?[]:[{p:i[o],w:34,q:`Red tip: ${s[o]}`,c:"rd"}]},...ye(i.map((r,o)=>[r,t,o?"7.10":"3.55",!0,[[],["w_mid"],["w_hp"],[],["w_fb"]][o],`${o+1} of 5: ${s[o]}`,o?"6.4 to 8.4 V":"3.2 to 4.2 V"]),{plain:1,from:on,to:De,lead:2.6,rest:ws,cap:[-70,10,58],good:[-70,10,68],before:(r)=>{K.cells.position.y=40*(1-Rt(r,0.3,1.5))}})})}{let t=Kt("bms",Xt,"bm"),e=Kt("bms",Xt,"mid"),n=[-184.2,ct+14.4,-26],i=[-117.4,ct+18,-26];nn[2].push({k:"ends",all:1,n:"Which battery end does not touch",g:wi,step:kn(Wn,"Measure 6"),s:Wn.length,set:"Switch <b>off</b>, charger out, both batteries <b>in</b>. Dial on <b>20 DCV</b>. This is about the battery with its <b>+ end at the white wire</b>.",end:'<div class="box ok"><b>Both ends work when you press them</b>Then the contacts are too loose. Pull the spring out a little, clean both contacts, and measure BM and B- again.</div><button class="big" data-ck="list" data-v="walk">Measure BM and B- again</button>',items:[{...Dt("+ end","the middle of this battery, not its rim","B-","blue board",Ye("3.0 to 4.2",["About 0","The <b>flat end</b> does not touch its spring. Take both batteries out first. Pull the spring out a little, wipe it and the flat end clean, and push the battery in fully."]),"Touch only the <b>middle</b> of the + end. The rim around it is minus, so touching both makes a short circuit."),nm:"Is the flat end on the spring?"},{...Dt("BM","blue board, white wire","- end","the flat side of this battery",Ye("3.0 to 4.2",["About 0","The <b>+ end</b> does not touch its gold contact. Take both batteries out first. Look at the + end. If it is flat, without a bump, it may not reach the gold contact. Bend the gold contact out a little and clean it. Do not put loose metal in between."])),nm:"Is the + end on the gold contact?"}]}),Wn.push({hide:1,h:"",t:"",on:["holder","cells","fuse","bms",...tn(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],zoom:(r)=>r<1.5?[]:r<1.5+Te?[{p:n,w:30,q:"Red: + middle",c:"rd"},{p:t,w:26,q:"Black: B-"}]:[{p:e,w:26,q:"Red: BM",c:"rd"},{p:i,w:30,q:"Black: flat end"}],...ye([[n,t,"3.55",!0,[],"1 of 2: + end and B-","3.0 to 4.2 V"],[e,i,"3.55",!0,[],"2 of 2: BM and flat end","3.0 to 4.2 V"]],{plain:1,to:De,size:1,halo:0.8,rest:ws,cap:[-70,10,58],good:[-70,10,68]})})}{let t=kn(oe,"Plug in"),e=Kt("bms",Xt,"pp"),n=Kt("bms",Xt,"pm");nn[3].push({k:"pstop",all:1,n:"Find where the power stops",g:wi,step:t,s:oe.length,end:'<div class="box ok"><b>The 5V module gives 5 volts</b>Now test the empty VIN hole again. Still about 0? Then the wire from the 5V row to the VIN hole, or your test wire in the hole, has no contact.</div><button class="big" data-ck="list" data-v="empty">Test the empty holes again</button>',set:"Switch <b>off</b> first. ESP32 and both drivers <b>out</b>. Batteries in. Dial on <b>20 DCV</b>, and the screen shows 2 digits after the dot.",items:[Dt("P+","blue board","P-","blue board",Ye("6.4 to 8.4",["Lower, like 2.5 or 0.5",'The blue board is asleep, so no power comes out. Wake it up with the charger, then test this place again.<a class="fx" href="../power/#fix-wake">Show me: wake up the blue board</a>']),"Switch stays <b>off</b>. After a short circuit the blue board often switches itself off, and then this number is low."),Dt("IN+","5V module","IN-","5V module",Ye("6.4 to 8.4",["Lower, or 0",'Press the other side of the switch and test again. Still low? Switch off and take the batteries out. A wire between P+ and IN+, or between P- and IN-, has no contact.<a class="fx" href="../power/#fix-plus">Show me: test this wire</a>'],["A minus number","Switch off and take the batteries out. IN+ and IN- are swapped. Tell me."]),"Now press <b>I</b> on the switch. I is on, O is off."),Dt("OUT+","5V module","OUT-","5V module",Ye("4.8 to 5.2",["Above 5.2",qm],["Lower than 4.8, or 0","Switch off and take the batteries out. IN and OUT may be swapped, or the 5V row touches the GND row. Send me a photo of the back of the module."]),"Switch stays <b>on</b>.")]}),oe.push({hide:1,h:"",t:"",on:[...ie,...si(4),...He,...hn,"cells","press","dmm"],far:1,view:ur,lab:[],...ye([[e,n,"7.60",!0,[],"P+ and P-, switch off","6.4 to 8.4 V"],[de.ip,de.im,"7.60",!0,[],"IN+ and IN-, switch on","6.4 to 8.4 V"],[de.op,de.om,"5.02",!0,[],"OUT+ and OUT-","4.8 to 5.2 V"]],{from:on,to:De,before:(s)=>{let r=s-an;pn(r>Te+0.6),As(r,Te+0.02,Te+0.55)}})})}{let t=kn(oe,"Plug in"),e=Kt("bms",Xt,"pp"),n=[14,-13,-66],i=(h)=>h.map((u,m)=>u+n[m]),s=(h,u)=>{let[m,,g]=se(h,u);return[m,9,g]},l=(h)=>[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad",h]],c={k:"hot",all:1,n:"Too hot, or too many volts",g:"After a hot ESP32",step:t,s:oe.length,set:"Batteries, ESP32 and both drivers <b>out</b>. No USB cable. Dial on <b>200 Ω</b>.",end:'<div class="box ok"><b>The power side is good</b>Do not plug the ESP32 in yet. Tell me, and send me a photo of how it sat on the board.</div>',items:[Dt("P+","blue board","IN+","5V module, name on its back",[["00.0 to 03.0","g","ok"],["Only a 1","r","bad","Press the other side of the switch and test again. Still a 1? Then the module may be <b>backwards</b>: battery power goes into OUT. Do <b>not</b> put in the batteries. Send me a photo of both sides of the 5V module and of the underside of the board."]],"Press <b>I</b> on the switch, and leave it on for the next tests. Read the names on the <b>back</b> of the 5V module."),Dt("P+","blue board","OUT+","5V module, name on its back",l("Battery power goes straight to the 5V side. The module is backwards, or the BAT row touches the 5V row. Do <b>not</b> put in the batteries. Send me a photo of both sides of the 5V module and of the underside of the board."),"Wait 5 seconds, until the number stops."),Dt("P+","blue board","3V3 hole","front socket, USB end",l('Battery power touches the 3V3 row. This breaks an ESP32. Do <b>not</b> put in the batteries. There are only a few places where these two are close together.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>'),"Push a short wire into the first socket hole of the front row, at the USB end. Touch that wire."),Dt("OUT+","5V module","3V3 hole","front socket, USB end",l("The 5V row touches the 3V3 row. This breaks an ESP32. Do <b>not</b> put in the batteries. Send me a photo of both sides of the 5V module and of the underside of the board."),"The same wire in the same hole."),Dt("3V3","ESP32, lying on the table","GND","ESP32, other row",l("This ESP32 has a short circuit inside. Do not use it again, also not with USB. You need a new one."),"The ESP32 is cold and lies alone on the table."),Dt("OUT+","5V module","OUT-","5V module",Ye("4.8 to 5.2",["Above 5.2","Switch off and take the batteries out. The 5V module is broken or not a 5V one. Do not use it. You need a new one."],["Lower than 4.8, or 0","Switch off and take the batteries out. Tell me the number."]),"Only when all 5 tests before were good. ESP32 and drivers stay <b>out</b>. Dial on <b>20 DCV</b>, batteries in, switch on.")]};nn[3].splice(nn[3].findIndex((h)=>h.k=="von"),0,c);let d=nn[3].splice(nn[3].findIndex((h)=>h.k=="pstop"),1)[0];nn[3].splice(nn[3].findIndex((h)=>h.k=="von"),0,d),oe.push({hide:1,h:"",t:"",on:[...ie,...si(4),...He,...hn,"cells","esp","led","press","dmm"],far:1,view:ur,lab:[],...ye([[e,de.ip,"00.6",!0,[],"P+ and IN+, switch on","00.0 to 03.0",!1,on],[e,de.op,"1",!0,[],"P+ and OUT+ must not touch","",!1,on],[e,s(0,_e),"1",!0,[],"P+ and 3V3 must not touch","",!1,on],[de.op,s(0,_e),"1",!0,[],"OUT+ and 3V3 must not touch","",!1,on],[i(se(0,_e)),i(se(1,Ie)),"1",!0,[],"ESP32 alone: 3V3 and GND must not touch","",!1,on],[de.op,de.om,"5.02",!0,[],"Batteries in: OUT+ and OUT-","4.8 to 5.2 V"]].map((h)=>{if(h[6]==="")h[6]="only a 1, or above 50";return h}),{from:on,to:De,lead:3,before:(h)=>{let u=h-3,m=u>Te*5-0.05,g=Rt(h,0.2,1.2);pn(h>2.4),As(h,1.3,2.3),K.cells.visible=m,Qe(K.cells,m?40*(1-Rt(u,Te*5,Te*5+0.8)):0),K.led.visible=!1,K.esp.position.set(n[0]*g,n[1]*g+26*Math.sin(g*Ft),n[2]*g)}})})}var $m=0;{let t=kn(oe,"Plug in"),e=[...ie,...si(4)],s=["Place 1","Place 2"],r=fn("X12"),o=fn("X11"),a=fn("X3"),l=fn("X2"),c=(b,p)=>b.map((_,w)=>(_+p[w])/2),d=(b,p)=>[[`A clean gap, thick red wire on ${p}`,"g","ok"],["Solder or a thin strand joins them","r","bad",'This is the short circuit. Heat the solder and pull the clean tip out through the gap.<button class="fx" data-scene="fix33">Show me: take the solder away</button>'],[`The thick red wire is on ${b}`,"r","bad",`Wrong place: ${b} is the 3.3V pin. Take the thick red wire off ${b} and solder it on <b>${p}</b>.`]],h={k:"b33",all:1,n:"P+ touches 3V3",g:"After a hot ESP32",step:t,s:oe.length,set:"Batteries, ESP32 and both drivers <b>out</b>. Turn the board over, letter X at the USB end. Use a bright light and your phone camera to zoom in.",end:'<div class="box ok"><b>The short circuit is gone</b>Now do the tests for a hot ESP32 again, from the first one.</div><button class="big" data-ck="list" data-v="hot">Continue the hot ESP32 tests</button><button class="fx" data-ck="list" data-v="rboard">Or check everything for a new ESP32</button>',items:[{...Dt("A12","Driver 1, VCC, thin orange wire","A11","Driver 1, VM, thick red wire",d("A12","A11")),ask:"What do you see on your board?",lab:s},{...Dt("A3","Driver 2, VCC, thin orange wire","A2","Driver 2, VM, thick red wire",d("A3","A2")),ask:"What do you see on your board?",lab:s},{...Dt("Red","the 2 thick wires to A11 and A2","Orange","the thin wires on G8, G2 and A3",[["The plastic is whole everywhere","g","ok"],["Plastic is melted, or bare metal touches","r","bad","Move the wires apart. Put heat shrink or tape on the bare part, or change that wire."]]),ask:"What do you see on your board?",lab:["Wire 1","Wire 2"]},Dt("L4","BAT row","T10","3V3 row",[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad","Still joined. Do <b>not</b> put in the batteries. Send me a close photo of this side of the board, near A2 to A12 and G2 to G17."]],"Dial on <b>200 Ω</b>. Wait 5 seconds. Before the repair it was about 2.3.")]};h.items[3].a[1]+=", the bare wire",h.items[3].b[1]+=", the bare wire";let u=(b,p)=>{let _=K.blob.children[0],w=c(b,p);_.position.set(w[0],-2.9,w[2]),_.rotation.y=0};nn[3].splice(nn[3].findIndex((b)=>b.k=="pstop"),0,h);let m=(b)=>Math.max(0,Math.min(3,Math.floor((b-an)/Te)));oe.push({hide:1,h:"",t:"",on:[...e,"dmm","blob"],flip:1,far:1,view:[134,92,5,-20],lab:[],zoom:(b)=>[[{p:c(r,o),w:24,q:"Driver 1: like this?",marks:[["A12",-1,...r],["A11",1,...o]]}],[{p:c(a,l),w:24,q:"Driver 2: like this?",marks:[["A3",-1,...a],["A2",1,...l]]}],[{p:fn("R8"),w:26,q:"Crossing at G8"},{p:fn("R3"),w:26,q:"Crossing at G3"}],[]][m(b)],...ye([[r,o,"",!0,[],"Look between A12 and A11","",!0],[a,l,"",!0,[],"Look between A3 and A2","",!0],[fn("R8"),fn("R3"),"",!0,[],"Look where red crosses orange","",!0],[fn("M4"),fn("E10"),"1",!1,[],"L4 and T10, not connected","only a 1, or above 50"]],{plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:(b)=>{let p=m(b);if(K.dmm.visible=p==3,K.blob.visible=p<2&&Math.sin(b*5)>-0.5,p<2)p?u(a,l):u(r,o)}})}),$m=oe.length;let g=c(r,o);oe.push({hide:1,h:"",t:"",on:[...e,"blob","iron2"],flip:1,far:1,view:[134,92,5,-10],lab:[],zoom:()=>[{p:g,w:26,q:"A12 and A11, seen close",marks:[["A12",-1,...r],["A11",1,...o]]}],say:(b)=>[[b<1.6?"1. Batteries out. Wipe the hot tip clean":b<3.6?"2. Touch the extra solder for 2 seconds":b<5.4?"3. Pull the tip out through the gap":b<6.6?"4. Some solder left? Wipe the tip, do it again":"Done: a clean gap between A12 and A11",14,-4,-37]],play:{d:7.4,f:(b)=>{let p=K.iron2.children[0],_=K.blob.children[0],w=Rt(b,3.6,5.2),M=26*(1-Rt(b,0.8,1.8));u(r,o),K.iron2.visible=b<6.2,p.position.set(g[0]+w*16,-3.2-M-w*5-20*Rt(b,5.2,6.2),g[2]),gs(p,-0.6,1,0);let y=1-Rt(b,3.7,4.7);if(K.blob.visible=y>0.03,_.scale.set(0.9*y,0.7*y,1.7*y),b<0.01||b>=7.39)_.scale.set(0.9,0.7,1.7)}}})}{let t=kn(oe,"Plug in"),e=(r,o=0.9)=>{let[a,,l]=We(r,0);return[a,o,l]},n=[["Driver 1","X11","X12","X13"],["Driver 2","X2","X3","X4"]],i=(r,o,a)=>[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad",`<b>${r} has a short circuit inside</b>, between ${o} and ${a}. Do not use it again. You need a new one.`]],s=[["VM","VCC",1,2],["VCC","GND",2,3],["VM","GND",1,3]];nn[3].splice(nn[3].findIndex((r)=>r.k=="pstop"),0,{k:"drv1",n:"2. Each red driver alone",g:"Ready for the new ESP32",step:t,s:oe.length,set:"Take both drivers <b>out</b> of the board and lay them on the table. Use the end pins: VM, VCC and GND are side by side. Dial on <b>200 Ω</b>.",end:'<div class="box ok"><b>No short circuit in the drivers</b>If your board still has a short, it is on the solder side.</div><button class="big" data-ck="list" data-v="empty">Next: 3. What the new ESP32 will get</button><button class="fx" data-ck="list" data-v="b33">The board still has a short: find it</button>',items:n.flatMap((r)=>s.map(([o,a])=>({...Dt(o,r[0],a,r[0],i(r[0],o,a)),nm:`${r[0]}: ${o} and ${a}`})))}),oe.push({hide:1,h:"",t:"",on:["drv","dmm"],far:1,view:[140,100,-4,4],zoom:(r)=>{let o=Math.max(0,Math.min(5,Math.floor((r-an)/Te))),a=n[Math.floor(o/3)],[l,c,d,h]=s[o%3],u=e(a[d]),m=e(a[h]);return[{p:u.map((g,b)=>(g+m[b])/2-(b?0:3)),w:19,q:`${a[0]}: ${l} and ${c}`}]},lab:[["Driver 1",Le(20.5),-4,je(0)-3],["Driver 2",Le(20.5),-4,je(18)+3]],...ye(n.flatMap((r)=>s.map(([o,a,l,c])=>[e(r[l]),e(r[c]),"1",!0,[],`${r[0]}: ${o} and ${a}`,"only a 1, or above 50"])),{spot:[-34,-9,2],scale:0.62,size:0.8,halo:0.5,plain:1,lean:[Vi(-0.95,-1,-0.2),Vi(-0.95,-1,0.5)],cap:[26,-6,40],good:[20,-6,49],rest:[[4,-6,14],[4,-6,22]],before:()=>Yn("drv").forEach((r)=>Qe(r,0))})})}{let e=kn(oe,"Plug in"),n=[...ie,...si(4)],i=(M,y)=>{let[E,,T]=se(M,y);return[E,9,T]},s=[14,-13,-66],r=(M)=>M.map((y,E)=>y+s[E]),l=(M,y,E)=>`<div class="box ok"><b>${M}</b></div><button class="big" data-ck="list" data-v="${y}">Next: ${E}</button>`,c={k:"rboard",n:"1. No short on the board",p:[["M4","BAT row, row 4","E10","3V3 row, row 10",[]],["M4","BAT row, row 4","C4","5V row, row 4",[]],["M4","BAT row, row 4","H2","GND row, row 2",[]],["C4","5V row, row 4","H2","GND row, row 2",[]],["E10","3V3 row, row 10","H2","GND row, row 2",[]],["C4","5V row, row 4","E10","3V3 row, row 10",[]],["X12","Driver 1, VCC","X11","Driver 1, VM",[]],["X13","Driver 1, GND","X12","Driver 1, VCC",[]],["X3","Driver 2, VCC","X2","Driver 2, VM",[]],["X4","Driver 2, GND","X3","Driver 2, VCC",[]]]},d={...ar(c,e,oe.length,3,Dl+" Turn the board over, X at the USB end. Do the solder repair first. Wait 5 seconds at each place, until the number stops."),g:"Ready for the new ESP32",end:l("The solder board has no short","drv1","2. Each red driver alone")};d.items[0].q[1][3]='Battery power still touches 3V3. Do <b>not</b> put in the batteries.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>',oe.push(or(c,n));let h=(M,y)=>[[`0.00 to ${M}`,"g","ok"],[`Above ${M}`,"r","bad","Switch off and take the batteries out <b>now</b>. "+y]],u="Red: push one short wire into the hole and touch it. Black: the same with a second wire in a GND hole. The 2 wires must never touch each other.",m={k:"empty",all:1,n:"3. What the new ESP32 will get",g:"Ready for the new ESP32",step:e,s:oe.length,set:"Only when lists 1 and 2 are all good. ESP32 and drivers <b>out</b>. Dial on <b>20 DCV</b>, batteries in, press <b>I</b>.",end:l("The sockets are safe for a new ESP32","newesp","4. Put in the new ESP32"),items:[{...Dt("VIN hole","back socket, 1st hole at the USB end","GND hole","front socket, 2nd hole",Ye("4.80 to 5.20",["Above 5.20","Switch off and take the batteries out <b>now</b>. The 5V module gives too much. It would break the new ESP32 too. Tell me the number."],["Lower, or 0",'Is the switch on <b>I</b>? If yes, find where the power stops.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>']),u),nm:"VIN hole: 5 volts"},{...Dt("3V3 hole","front socket, 1st hole at the USB end","OUT-","5V module",h("0.20",'Power still reaches the 3V3 line. This is what broke the old ESP32.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>'),"Black tip on <b>OUT-</b> of the 5V module, and it stays there for all the next tests. This hole must be <b>empty</b> of power. The new ESP32 makes the 3.3 V itself."),nm:"3V3 hole: no power"},{...Dt("Front row","every other hole, one after the other","OUT-","5V module",h("0.20","Power reaches a signal pin. Tell me which hole, counted from the USB end."),"Move only the red wire, from hole 3 to hole 15."),nm:"Front row: no power"},{...Dt("Back row","every other hole, one after the other","OUT-","5V module",h("0.20","Power reaches a signal pin. Tell me which hole, counted from the USB end."),"Move only the red wire, from hole 3 to hole 15."),nm:"Back row: no power"},{...Dt("3V3 hole","front socket, 1st hole at the USB end","OUT-","5V module",h("0.50","A driver lets battery power through to 3V3. Take both drivers out, then test with one driver at a time. Tell me which one is bad."),"Switch <b>off</b>. Push in both red drivers, the ESP32 stays <b>out</b>. Wheels in the air. Switch <b>on</b>. A driver gets hot? Switch off."),nm:"Drivers in, 3V3 hole: no power"},{...Dt("Both rows","every other hole, not VIN","OUT-","5V module",h("0.50","A driver lets power through to a signal pin. Tell me which hole, counted from the USB end."),"Drivers still in. Test each hole of the front row, then of the back row, but not VIN. Then switch off."),nm:"Drivers in, all holes: no power"}]};oe.push({hide:1,h:"",t:"",on:[...n,...He,...hn,"cells","drv","press","dmm"],far:1,view:[164,96,6,-20],lab:[],zoom:(M)=>{let y=Math.max(0,Math.min(5,Math.floor((M-3)/Te))),E=y==0||y==3?Ie:_e;return[{p:i(y==2||y==3||y==5?7:1,E),w:y==2||y==3||y==5?46:20,q:["Back: VIN hole","Front: 3V3 hole","Front: holes 3 to 15","Back: holes 3 to 15","Front: 3V3 hole","Front, then back"][y]}]},...ye([[i(0,Ie),i(1,_e),"5.02",!0,[],"VIN hole and GND","4.80 to 5.20 V"],[i(0,_e),de.om,"0.00",!0,[],"3V3 hole must have no power","0.00 to 0.20 V"],[i(2,_e),de.om,"0.00",!0,[],"Front row, hole by hole","0.00 to 0.20 V",!1,De,30.48],[i(2,Ie),de.om,"0.00",!0,[],"Back row, hole by hole","0.00 to 0.20 V",!1,De,30.48],[i(0,_e),de.om,"0.00",!0,[],"Drivers in: 3V3 hole, no power","0.00 to 0.50 V"],[i(2,_e),de.om,"0.00",!0,[],"Drivers in: every hole except VIN","0.00 to 0.50 V",!1,De,30.48]],{from:on,to:De,lead:3,plain:1,spot:[-74,-9,2],size:0.8,halo:0.6,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:(M)=>{let y=M-3,E=y>Te*4-0.05;Qe(K.cells,40*(1-Rt(M,0.3,1.2))),As(M,1.3,2.3),pn(M>2.4&&!(E&&y<Te*4+0.8)),K.drv.visible=E,Yn("drv").forEach((T)=>Qe(T,12.5+22*(1-Rt(y,Te*4,Te*4+0.7))))}})});let g=(M)=>[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad",M]],b="This new ESP32 is bad. Do not plug it in. Take it back to the shop unused and ask for another one.",p={k:"newesp",all:1,n:"4. Put in the new ESP32",g:"Ready for the new ESP32",step:e,s:oe.length,set:"Batteries out. The new ESP32 lies <b>alone</b> on the table. Dial on <b>200 Ω</b>.",end:l("The new ESP32 works on battery power","von","Everything plugged in"),items:[{...Dt("3V3","new ESP32, front row","GND","new ESP32, back row",g(b),"You can do this test in the shop, before you pay."),nm:"New ESP32 alone: 3V3 and GND"},{...Dt("VIN","new ESP32, back row","GND","new ESP32, front row",g(b)),nm:"New ESP32 alone: VIN and GND"},{...Dt("VIN","ESP32, back row","GND","ESP32, front row",Ye("4.8 to 5.2",["Something else, or it gets hot","Switch off and take the batteries out <b>now</b>. Take the ESP32 out. Tell me the number."]),"Only when list 3 is all good. Drivers out, switch off. Push in the ESP32 with the <b>USB port at the edge of the board</b>, and no empty socket hole at the USB end. No USB cable. Dial on <b>20 DCV</b>, batteries in, switch on. Hold a finger near the ESP32 for 10 seconds."),nm:"ESP32 in: VIN and GND"},{...Dt("3V3","ESP32, front row","GND","ESP32, back row",$u(0),"The red light on the ESP32 is on, and it stays cool."),nm:"ESP32 in: 3V3 and GND"}]};oe.push({hide:1,h:"",t:"",on:[...n,...He,...hn,"cells","esp","led","press","dmm"],far:1,view:ur,lab:[],...ye([[r(se(0,_e)),r(se(1,Ie)),"1",!0,[],"New ESP32 alone: 3V3 and GND","only a 1, or above 50",!1,on],[r(se(0,Ie)),r(se(1,_e)),"1",!0,[],"New ESP32 alone: VIN and GND","only a 1, or above 50",!1,on],[se(0,Ie),se(1,_e),"5.02",!0,[],"ESP32 in: VIN and GND","4.8 to 5.2 V"],[se(0,_e),se(1,Ie),"3.30",!0,[],"ESP32 in: 3V3 and GND","3.20 to 3.40 V"]],{from:on,to:De,plain:1,before:(M)=>{let y=M-an-Te*2,E=1-Rt(y,0,0.45),T=y>-0.05;K.esp.position.set(s[0]*E,s[1]*E+24*Math.sin(E*Ft),s[2]*E),K.cells.visible=T,Qe(K.cells,T?30*(1-Rt(y,0.1,0.5)):0),As(y,0.35,0.7),pn(y>0.7),K.led.visible=y>0.8}})});let _=nn[3],w=_.splice(_.findIndex((M)=>M.k=="drv1"),1)[0];_.splice(_.findIndex((M)=>M.k=="hot"),0,d,w,m,p)}var Zm=0,Jm=0,Km=0,jm=0;{let t=(o,a,l)=>o>a&&o<l&&(o-a)%0.8<0.45;Km=Oe.length,Oe.push({hide:1,h:"",t:"",on:[...ie,...ei("t",Yo,"ARBHG"),...tn(Ss.map((o)=>"t"+o)),"jump2"],far:1,view:[104,128,30],lab:[["L, left",-28,0,89],["R, right",28,0,89]],say:(o)=>{let a=o>5;return[[o<1.4?"Switch off. Jumper: back hole 1 to back hole 3":o<4.4?"Switch on: the LEFT light turns on":o<6.4?"Switch off. Jumper: back hole 1 to front hole 15":o<9?"Switch on: the RIGHT light turns on":"Later the software blinks them",6,10,-39],...o<9?[o>1.8&&o<4.4||o>6.8?["Power ON",0,0,80,"swn"]:["Power OFF",0,0,80,"swf"]]:[],...o<9?[["1: VIN",se(0,Ie)[0]-9,12,se(0,Ie)[2]],a?["15: pin 23",se(14,_e)[0]+12,12,se(14,_e)[2]]:["3: pin 13",se(2,Ie)[0]+12,12,se(2,Ie)[2]+2]]:[[o<12?"Stick to the left":"Stick to the right",0,0,80]]]},play:{d:15,f:(o)=>{Yn("jump2").forEach((a,l)=>{let c=l*5,d=l?9:4.5;a.visible=o>c&&o<d+0.5,Qe(a,40*(1-Rt(o,c+0.1,c+1.2))+40*Rt(o,d,d+0.5))}),K.tylG.visible=o>1.8&&o<4.4||t(o,9.6,12),K.tyrG.visible=o>6.8&&o<9||t(o,12.4,14.8)}}}),jm=Oe.length,Oe.push({hide:1,h:"",t:"",on:[...ie,...He,...hn,"cells","plug","chled","press"],far:1,view:[206,150,-8,-96],lab:[],say:(o)=>[[o<4?"1. Touch the charging board for 3 seconds":o<8?"2. Touch both batteries":"3. Too hot, or a burnt smell? Charger out",-112,ct+2,42],...o>1.2&&o<4?[["Hot, but you can hold it: OK",-80,ct+4,-24,"swn"]]:o>5.2&&o<8?[["A little warm: OK",-152,ct+2,8,"swn"]]:o>9.6?[["Leave it out, tell me",-90,ct+4,-24,"swf"]]:[]],zoom:(o)=>o<4?[{p:[-78,ct+4,-56],w:56,q:"Touch here, 3 seconds"}]:o<8?[{p:[-152,ct+8,-36],w:110,q:"Touch both batteries"}]:[{p:[-88,ct+4,-56],w:70,q:"Pull the charger out"}],play:{d:11.5,f:(o)=>{pn(!1);let a=1-Rt(o,8.4,9.6),l=K.plug.children[0],c=(d,h,u)=>u+26*(1-Rt(o,d,d+0.8))+26*Rt(o,h,h+0.5);l.position.set(-97-26*(1-a),ct+3.2+8*(1-a),-56),K.chled.visible=o<8.5,K.press.visible=o>0.2&&o<8,o<4?K.press.position.set(-72,c(0.2,3.5,ct+9),-56):K.press.position.set(-150,c(4.2,7.5,ct+25),o<5.9?-46:-46+20*Rt(o,5.9,6.4))}}});let e=(o)=>0.4*(Rt(o,4.6,5.4)-Rt(o,7.2,8)),n=(o)=>o>1.7&&(o<4.8||o>8);Jm=Oe.length,Oe.push({hide:1,h:"",t:"",on:[...ie,...He,...hn,"cells","press",...ei("t",["bat"],"ARBHG"),"w_tbl1","w_tbl2"],far:1,view:[262,176,8,-74],lab:[],say:(o)=>[[o<1.7?"Both batteries in, press I":o<4.6?"Light ON: battery power is good":o<7.2?"One battery does not touch: light OFF":o<8?"Push the battery in again":"Light ON. Still off? Wake up the blue board",-70,14,-104],...n(o)?[["ON",ii+13,ct+4,78,"swn"]]:[["OFF",ii+13,ct+4,78,"swf"]]],zoom:(o)=>[{p:[ii,ec,70],w:44,low:1,q:n(o)?"Light on":"Light off"}],play:{d:9.4,f:(o)=>{As(o,0.5,1.5),pn(o>1.6);let a=e(o);Rs((l)=>l?a:0),K.tbatG.visible=n(o)}}}),Zm=Oe.length;let i=ln.n1,s=[["L4","M4: 33k and the BAT row"],["L3","M3: one leg of both"],["L2","M2: 5k and the GND row"]],r=(o)=>Math.min(2,Math.floor(o/1.7));Oe.push({hide:1,h:"",t:"",on:[...ie,"rsense","rdots","w_n1","iron2"],flip:1,far:1,view:[92,74,-2],lab:[Hi("M3","L3",7),Hi("M16: pin 34","L16",15)],say:(o)=>[[o<5.1?`${r(o)+1} of 4: ${s[r(o)][1]}`:"4 of 4: thin wire from M3 to M16",0,-4,-31]],zoom:(o)=>{let a=o<5.1?We(s[r(o)][0],-2.5):o<6.6?i.a:i.b;return[{p:a,w:18,q:o<5.1?"Solder "+ze(s[r(o)][0]):o<6.6?"Start on M3":"Solder on M16",marks:o<5.1?[[ze(s[r(o)][0]),1.4,...a]]:[]}]},play:{d:9,f:(o)=>{K.rsense.children.forEach((h)=>{h.visible=!0,Qe(h,0)});let a=!1;s.forEach(([h],u)=>{let m=(o-u*1.7)/1.6;if(Yn("rdots")[u].visible=m>0.5,m>0&&m<1)a=jr(We(h,-2.5),m)||a});let[l,c,d]=K.w_n1.children;if(K.w_n1.visible=o>5.4,l.geometry.setDrawRange(0,Math.floor(l.geometry.index.count*Rt(o,6,7)/60)*60),c.visible=o>5.6,d.visible=o>7.9,o>5.1&&o<6.2)a=jr(i.a,(o-5.1)/1.1)||a;if(o>7.1&&o<8.6)a=jr(i.b,(o-7.1)/1.5)||a;if(!a)K.iron2.visible=!1}}})}{let t=(h,u)=>{let[m,,g]=se(h,u);return[m,9,g]},e=(h)=>{let[u,,m]=We(h,0);return[u,9,m]},n=t(1,_e),r=Ye("4.80 to 5.20",["Lower, or 0",'Is the switch on <b>I</b>, and is B+ and B- 6.4 to 8.4? Then find the bad contact.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>'],["Above 5.20","Switch off and take the batteries out <b>now</b>. Do not put the ESP32 in. Tell me the number and the place."]),o=Ye("6.4 to 8.4",["Lower, or 0",'The battery power does not get here.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>'],["A minus number","Your 2 tips are swapped."]),a=Ye("0.00 to 0.50",["Above 0.50",'Switch off and take the batteries out <b>now</b>. Battery power or 5 volts reaches the 3V3 line. Do not put the ESP32 in.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>']),l=[[de.op,de.om,"5.02","OUT+","5V module","OUT-","5V module",r,"5 V: OUT+ of the 5V module"],[xm("G4"),de.om,"5.02","G4","5V row, any hole from A4 to G4","OUT-","5V module",r,"5 V: the 5V row"],[t(0,Ie),n,"5.02","VIN hole","back socket, 1st hole at the USB end","GND hole","<b>front</b> socket, 2nd hole",r,"5 V: VIN hole of the ESP32"],[de.ip,de.im,"7.60","IN+","5V module","IN-","5V module",o,"Battery: IN+ of the 5V module"],[e("X11"),de.om,"7.60","VM hole","driver 1 socket, last hole on the outer side","OUT-","5V module",o,"Battery: VM hole of driver 1"],[e("X2"),de.om,"7.60","VM hole","driver 2 socket, last hole on the outer side","OUT-","5V module",o,"Battery: VM hole of driver 2"],[t(0,_e),de.om,"0.00","3V3 hole","front socket, 1st hole at the USB end","OUT-","5V module",a,"0 V: 3V3 hole of the ESP32"],[e("X12"),de.om,"0.00","VCC hole","driver 1 socket, beside VM","OUT-","5V module",a,"0 V: VCC hole of driver 1"]];nn[3].splice(nn[3].findIndex((h)=>h.k=="newesp"),0,{k:"volts5",all:1,n:"Voltage map: where is 5 volts",g:"Ready for the new ESP32",step:kn(oe,"Plug in"),s:oe.length,set:"ESP32 and both drivers <b>out</b>. Batteries in, press <b>I</b>. Dial on <b>20 DCV</b>. The black tip stays on <b>OUT-</b>. For a hole, push one short wire in and touch it with the red tip. <b>Green</b> is 5 volts, <b>pink</b> is battery power, <b>gold</b> is 0 until the ESP32 is in.",end:'<div class="box ok"><b>Every voltage is right</b>Switch off. Now test every pin of the ESP32 sockets from the back, with the drivers in.</div><button class="big" data-ck="list" data-v="holes">Next: every ESP32 pin, from the back</button>',items:l.map((h)=>({...Dt(h[3],h[4],h[5],h[6],h[7]),nm:h[8]}))});let c=(h,u,m)=>[h[0]+u,h[1]+3,h[2]+m],d=[["5 V",...c(de.op,9,0),"swn"],["5 V",...c(xm("G4"),0,7),"swn"],["5 V",...c(t(0,Ie),-9,0),"swn"],["Battery",...c(de.ip,-12,3),"swf"],["Battery",...c(e("X11"),12,6),"swf"],["Battery",...c(e("X2"),11,0),"swf"],["0 V",...c(t(0,_e),-9,0)],["0 V",...c(e("X12"),9,-5)]];oe.push({hide:1,h:"",t:"",on:[...ie,...si(4),...He,...hn,"cells","press","dmm"],far:1,view:[164,100,8,-16],lab:d,zoom:(h)=>{let u=Math.max(0,Math.min(7,Math.floor((h-3)/Te))),m=l[u];return[{p:m[0],w:26,q:`Red tip: ${m[3]}`,c:"rd"},{p:m[1],w:26,q:`Black: ${m[5]}`}]},...ye(l.map((h,u)=>[h[0],h[1],h[2],!0,[],`${u+1} of 8: ${h[3]}`,u<3?"4.80 to 5.20 V":u<6?"6.4 to 8.4 V":"0.00 to 0.50 V"]),{from:on,to:De,lead:3,plain:1,spot:[-74,-9,2],size:0.8,halo:0.6,cap:[14,14,-46],good:[14,14,-34],rest:[[-44,-6,14],[-44,-6,24]],before:(h)=>{Qe(K.cells,40*(1-Rt(h,0.3,1.2))),As(h,1.3,2.3),pn(h>2.4)}})})}{let t="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),e="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),i=fn("H2"),s=fn("B6"),r=(h,u)=>String.fromCharCode(65+h)+u,o=Gi,a=(h)=>{let u=["standby","front","rear"].flatMap((m)=>o[m]).find((m)=>m.a==h);return u?", goes to "+u.bn.replace(", "," "):""},l=(h)=>/^\d+$/.test(h)?"Pin "+h:h,c=(h)=>[["0.00 to 0.50","g","ok"],["Above 0.50","r","bad","Switch off and take the batteries out <b>now</b>. Do not put the ESP32 in. "+h]],d=[["VIN","A16"],["3V3","A6"],...e.map((h,u)=>[h,r(u,6)]).slice(2),...t.map((h,u)=>[h,r(u,16)]).slice(2)];nn[3].splice(nn[3].findIndex((h)=>h.k=="newesp"),0,{k:"holes",n:"Every ESP32 pin, from the back",g:"Ready for the new ESP32",step:kn(oe,"Plug in"),s:oe.length,set:"Switch off. Push in <b>both drivers</b>, the ESP32 stays <b>out</b>. Turn the board over, <b>letter X at the USB end</b>, and lay it on something that is not metal. Wheels in the air. Batteries in, press <b>I</b>, dial on <b>20 DCV</b>. Each tip touches <b>only one</b> solder point.",end:'<div class="box ok"><b>The sockets are safe for the new ESP32</b>Switch off and take the batteries out. Now test the new ESP32 alone.</div><button class="big" data-ck="list" data-v="newesp">Next: 4. Put in the new ESP32</button>',items:d.map(([h,u],m)=>{let g=ze(u),b=l(h);return m?{...Dt(g,`${b}, row ${u.slice(1)}${a(u)}`,"Q2","GND row, the bare wire, any place from I2 to X2",c(h=="3V3"?'Power reaches the 3V3 line. This breaks an ESP32.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>':`Power reaches ${b}. Take both drivers out and test <b>${g}</b> again. Tell me both numbers.`),m==1?"Now the black tip stays on the <b>GND row</b>. Move only the red tip.":""),nm:`${g}: ${b}, 0 V`}:{...Dt(g,"VIN, row 16","W6","GND leg of the ESP32, row 6",Ye("4.80 to 5.20",["Lower, or it jumps",'Is the switch on <b>I</b>? Then find the bad contact.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>'],["Above 5.20","Switch off and take the batteries out <b>now</b>. Do not put the ESP32 in. Tell me the number."],["A minus number","Your 2 tips are swapped. If they are not, stop: 5V and GND are swapped. Tell me."]),"Hold it for <b>1 minute</b>: the number must stay the same. Then switch off and on 3 times: it must come back to 5 each time."),nm:`${g}: VIN, 5 V`}})}),oe.push({hide:1,h:"",t:"",on:[...ie,...si(4),"drv","dmm"],flip:1,far:1,view:[134,92,5,-20],lab:[["Power ON",30,-4,37,"swn"]],zoom:(h)=>{let u=Math.max(0,Math.min(d.length-1,Math.floor((h-an)/Te))),[m,g]=d[u];return[{p:fn(g),w:17,q:`Red ${ze(g)}: ${l(m)}`,c:"rd"},{p:u?i:s,w:17,q:u?"Black: GND row":"Black W6: GND"}]},...ye(d.map(([h,u],m)=>[fn(u),m?i:s,m?"0.00":"5.02",!0,[],m?`${ze(u)}: ${l(h)}, no power`:"X16 and W6: 5 volts",m?"0.00 to 0.50 V":"4.80 to 5.20 V"]),{from:on,to:De,plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,halo:0.6,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:()=>Yn("drv").forEach((h)=>Qe(h,12.5))})})}{let t=nn[4],e=(g)=>kn(Oe,g),n=[222,140,14,-28],i={spot:[-108,-9,26],cap:[0,24,-46],good:[0,24,-36],plain:1},s=[168,130,-26,-24],r={plain:1,sg:-1,spot:[-82,22,24],scale:0.66,size:0.8,halo:0.7,cap:[14,-4,-36],good:[14,-4,-45],rest:[[-54,19,24],[-54,19,14]]};Yt("rloose",(g)=>[[-20,Pm],[20,Im]].forEach(([b,p])=>{Cm(g,b,ct+3,48,p).rotation.z=Ft/2,k(g,qt(0.35,24),ve,b,ct+3,48).rotation.z=Ft/2}));let o=(g,b)=>[[g,"g","ok"],["Only a 1","r","bad","The tips do not touch bare metal, or the dial is on the wrong number. Press harder and check the dial. Still a 1? Use a new resistor."],["Another number","r","bad",b]],a=[...ei("b",[...bs,...Kr],"ARB")],l=(g,b=22)=>(p)=>{let _=g[Math.max(0,Math.min(g.length-1,Math.floor((p-an)/Te)))];return[{p:_[0],w:b,q:"Red tip",c:"rd"},{p:_[1],w:b,q:"Black tip"}]};{let g=Jo.map(([,b])=>[Xr(b,Ge),ir(b,Ge)]);t.push({k:"r330",n:"The 4 light resistors",g:Nl,step:e("Resistors"),s:Oe.length,set:"Lights not connected to the board yet. Dial on <b>2000</b> in the Ω part.",items:["White light 1","White light 2","Red light 1","Red light 2"].map((b)=>Dt("Leg 1",b+", where the light joins","Leg 2","free end of the same resistor",o("310 to 350","This is not a 330 ohm resistor. Do not use it. Take a beige one and measure it first.")))}),Oe.push({hide:1,h:"",t:"",on:[...a,"dmm"],flip:1,far:1,view:s,lab:[],zoom:l(g),...ye(g.map((b,p)=>[...b,"330",!0,[],["white light 1","white light 2","red light 1","red light 2"][p],"310 to 350"]),{...r,cap:[14,19,22],good:[14,19,12],to:11})})}let c=(g,b,p,_,w)=>{let M=p.map((y)=>[ln[y].a,ln[y].b]);t.push({k:g,n:b,g:$r,step:_,s:Oe.length,set:Dl+" Board on its back, X at the USB end. Touch the solder, not the heat shrink. If a joint is covered, slide the heat shrink away first.",items:p.map((y)=>{let[E,T]=[ln[y].from,ln[y].to].map((f)=>f.split(", "));return{...Dt(E[1][0].toUpperCase()+E[1].slice(1),E[0],km[y]||T[1][0].toUpperCase()+T[1].slice(1),T[0],Mi("This wire has no contact. Solder it again at both ends.")),nm:`${ln[y].from} to ${ln[y].to}`}})}),Oe.push({hide:1,h:"",t:"",on:[...ie,...w,"dmm"],flip:1,far:1,view:s,lab:[],zoom:l(M),...ye(p.map((y,E)=>[...M[E],"00.4",!0,["w_"+y],`${ln[y].from} to ${ln[y].to}`]),r)})};c("white","White light wires",Wi,e("Connect the white"),[...ei("b",bs,"ARB"),...tn(Wi)]),c("red","Red light wires",ys,e("Connect the red"),[...a,...tn(Wi),...tn(ys)]),t.push(ar(Tu,e("Connect the red"),Oe.length)),Oe.push(or(Tu,ie)),c("yellow","Yellow light wires",Ss,e("Add the 2 yellow"),[...ei("b",Yo,"ARB"),...tn(Ss)]),t.push(ar(Eu,e("Add the 2 yellow"),Oe.length)),Oe.push(or(Eu,ie)),t.push({k:"r5k",n:"The 33k and the 5k",g:Nl,step:e("Add the battery"),s:Oe.length,set:"Measure them <b>before</b> you solder them in. Dial on <b>200k</b> in the Ω part.",items:[Dt("Leg 1","33k resistor","Leg 2","same resistor",o("31 to 35","This is not the 33k. About 5 means that you hold the 5k. Do not mix them.")),Dt("Leg 1","5k resistor","Leg 2","same resistor",o("04.5 to 05.5","This is not the 5k. About 33 means that you hold the 33k. About 10 means that it is a 10k: tell me, it works too, but then the next test shows 1.45 to 2.0."))]}),Oe.push({hide:1,h:"",t:"",on:[...v1,"rloose","dmm"],far:1,view:n,lab:[["33k",-20,2,58],["5k",20,2,58]],...ye([[-20,"33.0","33k resistor","31 to 35"],[20,"05.0","5k resistor","04.5 to 05.5"]].map(([g,b,p,_])=>[[g-9,ct+3.4,48],[g+9,ct+3.4,48],b,!0,[],p,_]),{...i,to:13})});let d='<button class="fx" data-scene="sense">Show me the 3 solder points</button>',h="Press <b>O</b>, take both batteries out and turn the board over. ";t.push({k:"v34c",all:1,n:"Battery check, L3",g:wi,step:e("Test the battery"),s:Oe.length,set:"<b>1.</b> ESP32 and both drivers <b>out</b>.<br><b>2.</b> Put <b>both batteries in</b>.<br><b>3.</b> Press <b>I</b>. The small battery light turns on.<br><b>4.</b> Dial on <b>20 DCV</b>.",items:[{...Dt("OUT+","5V module","OUT-","5V module",Ye("4.80 to 5.20",["Lower, or 0",'The power is <b>not on</b>. Push both batteries in well, + and - the right way. Press <b>I</b>. The battery light must be on.<a class="fx" href="../motors/#check-pstop">Still 0? Find where the power stops</a>'],["A minus number","Your 2 tips are swapped."])),nm:"Is the power on?"},{...Dt("L3","metal leg of the 2 resistors, top side","OUT-","5V module, stays there",Ye("0.80 to 1.15",["Above 1.15","Switch off. Do <b>not</b> plug in the ESP32. More than 5: the 33k and the 5k are swapped, or the 5k has no contact at L3 or L2. 1.45 to 2.0: your 5k is really a 10k. That is safe too, tell me. Another number: tell me."],["Lower, or 0",'The power is on, so one solder point is bad. 2 short tests show which one.<button class="fx" data-ck="list" data-v="l3z">Find the bad point</button>']),"Leave the power on. Move only the red tip."),nm:"L3: battery check"}]}),Oe.push({hide:1,h:"",t:"",...Hm()}),t.push({k:"l3z",fix:1,all:1,n:"L3 shows 0",g:"Find the bad point",step:e("Test the battery"),s:Oe.length,set:"The switch is still <b>on</b>. Dial on <b>20 DCV</b>.",end:'<div class="box no"><b>The bad point is M3</b>'+h+"Melt <b>M3</b> again for 2 seconds, with a little new solder. It must hold <b>both</b> resistor legs and the thin wire."+d+'</div><button class="big" data-ck="list" data-v="v34c">Fixed, test L3 again</button>',items:[{...Dt("L4","metal leg of the 33k, top side","OUT-","5V module",Ye("6.4 to 8.4",["Lower, or 0","The bad point is <b>M4</b>. "+h+"Melt <b>M4</b> again for 2 seconds. The solder must hold the 33k leg <b>and</b> the bare wire."+d])),nm:"L4: battery power"},{...Dt("L3","leg of the 5k","L2","other leg of the 5k",[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad","Solder joins L3 to GND. "+h+"Look between <b>M3</b> and <b>M2</b>, and at the thin wire. Melt the extra solder and pull it away."+d]],"Press <b>O</b>. Take <b>both batteries out</b>. Wait 5 seconds. Dial on <b>200 Ω</b>."),nm:"Power off: L3 and L2 do not touch"}]});{let g=[[Jl("L4",1.4),"L4",de.om,"OUT-"],[Jl("L3",2.4),"L3",Jl("L2",1.4),"L2"]],b=ye([[g[0][0],de.om,"7.60",!0,[],"L4 and OUT-, power on","6.4 to 8.4 V"],[g[1][0],g[1][2],"1",!0,[],"Power off: L3 and L2","only a 1, or above 50",!1,on]],{to:De,cap:[-30,24,-76],before:(p)=>{Gm();let _=p-an-Te,w=_>-0.05;pn(!w),K.tbatG.visible=!w,K.press.visible=!1,Qe(K.cells,w?46*Rt(_,0,0.7):0)}});Oe.push({hide:1,h:"",t:"",on:zm,far:1,view:ur,lab:[],...b,zoom:Vm(g,an)})}let u=(g,b)=>[[g,"g","ok"],["The same, or lower","r","bad",b]],m=["B+","blue board","B-","blue board"];t.push({k:"chg",fix:1,all:1,n:"Is it charging?",fin:"Yes, it is charging",g:"A quick test, 1 minute",step:e("First charge"),s:Oe.length,set:"Switch <b>off</b>, both batteries in. Dial on <b>20 DCV</b>. The 2 tips must not touch each other.",end:'<div class="box ok"><b>The number goes up, so it charges</b>Leave the charger in until the full light turns on. Stay in the room and touch the batteries every 10 minutes.</div>',items:[{...Dt(...m,Ye("6.4 to 8.4",["Below 6.4","A battery does not touch, or is almost empty. Push both in well and measure again. Still below 6.4? Tell me the number first."]),"Charger <b>out</b>. Write the number down."),nm:"1. Charger out"},{...Dt(...m,u("Higher than before","It may not charge. Is a light on the charging board on? No light: use another cable and a 5V 2A charger, best a cable with the big old USB plug on the charger side. Light on, but the number is the same: wait 5 minutes and measure again. Still the same? Tell me both numbers."),"Plug the charger <b>in</b>. Keep the tips there. The number goes up a little, for example from 7.12 to 7.25."),nm:"2. Charger in: goes up"},{...Dt(...m,u("Higher again","Pull the charger out and tell me the 3 numbers."),"Leave the charger in for <b>10 minutes</b>. Then measure the same place again."),nm:"3. After 10 minutes: higher again"}]});{let g=Kt("bms",Xt,"bp"),b=Kt("bms",Xt,"bm"),p=ye([[g,b,"7.12",!0,[],"Charger out","write it down"],[g,b,"7.25",!0,[],"Charger in: goes up a little","higher than before"],[g,b,"7.33",!0,[],"After 10 minutes","higher again"]],{plain:1,to:De,cap:[-112,24,-76],before:(_)=>{let w=_-an-Te,M=Rt(w,0,0.7),y=K.plug.children[0];pn(!1),Rs(),y.position.set(-97-26*(1-M),ct+3.2+8*(1-M),-56),K.chled.visible=w>0.8}});Oe.push({hide:1,h:"",t:"",on:[...ie,...He,...hn,"cells","plug","chled","dmm"],far:1,view:$o,lab:[],...p,zoom:(_)=>_>an+Te&&_<an+2*Te?[{p:[-80,ct+3,-56],w:56,q:"Charger in, light on"}]:[]})}t.push({k:"full",n:"Fully charged batteries",g:wi,step:e("First charge"),s:Oe.length,set:"Do this <b>after charging</b>, when the full light is on. Charger out, switch <b>off</b>. Dial on <b>20 DCV</b>.",items:[Dt("B+","blue board","B-","blue board",Ye("8.2 to 8.4",["6.4 to 8.2","The batteries are <b>good</b>, but not full yet. Before charging this is normal. Charge them, stay beside them, and measure again when the full light is on."],["Below 6.4","Almost empty, or a battery does not touch. Push both batteries in well and measure again. Still below 6.4? Tell me the number before you charge."],["Above 8.5","Take both batteries out and do not charge again. Tell me the number."])),Dt("BM","blue board","B-","blue board",Ye("4.1 to 4.2",["Lower than 4.1","Not charged yet? Then BM must be <b>half</b> of the B+ number, for example 3.56 when B+ is 7.12. That is good. Charged, and B+ is full but BM is not: the 2 batteries are not equal. Tell me both numbers."],["Above 4.25","Take both batteries out and do not charge again. Tell me the number."]))]}),Oe.push({hide:1,h:"",t:"",on:[...ie,...He,...hn,"cells","dmm"],far:1,view:$o,lab:[],...ye([[Kt("bms",Xt,"bp"),Kt("bms",Xt,"bm"),"8.35",!0,[],"B+ and B-","8.2 to 8.4 V"],[Kt("bms",Xt,"mid"),Kt("bms",Xt,"bm"),"4.17",!0,[],"BM and B-","4.1 to 4.2 V"]],{plain:1,to:De,cap:[-112,24,-76],before:()=>{pn(!1),Rs()}})})}var Kl=document.body.dataset.part,Qm={2:Wn,3:oe,4:Oe}[Kl];K.usb.scale.setScalar(0.95);var M1=vu({G:Su,P:K,loose:{},tags:[],STEPS:Qm,area:210,matSize:[460,260],onPlay:(t,e)=>dispatchEvent(new CustomEvent("guide",{detail:[t,e]}))});for(let t of[...Wn,...oe,...Oe])if(t.play&&t.on.includes("switch")){let e=t.play.f,n=t.say,i=null;t.play.f=(s)=>{if(Vu=null,K.esp.position.set(0,0,0),K.cells.position.y=0,t.on.includes("cells"))Rs();if(e(s),i=Vu,i==null)K.switch.children[0].children.find((r)=>r.name=="lit").visible=!1},t.say=(s)=>[...n?.(s)||[],...i==null?[]:[[i?"Switch ON":"Switch OFF",-46,ct+2,78,i?"swn":"swf"]]]}window.B1=Object.assign(im(M1),{X:Qm.filter((t)=>!t.hide).map((t)=>[t.h,t.t]),fault:lm,LEAD:an,DM:Te,SCENE:{cut:Kl==3?y1:0,dial:Ym[Kl],fix33:$m,blight:Jm,sense:Zm,ytest:Km,warm:jm},CHECKS:nn[Kl]});})();
