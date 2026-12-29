(()=>{var md="188",is={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gd=0,hc=1,_d=2;var io=1,fa=2,mr=3,gr=0,xn=1,Qn=2,Ps=0,so=1,uc=2,dc=3,fc=4,xd=5;var _r=100,vd=101,bd=102,yd=103,Sd=104,Md=200,wd=201,Td=202,Ed=203,Ad=204,Rd=205,Cd=206,Pd=207,Id=208,Dd=209,Ld=210,Nd=211,Ud=212,Fd=213,Od=214,Bd=0,kd=1,zd=2,pc=3,Gd=4,Hd=5,Vd=6,Wd=7,Xd=0,qd=1,Yd=2,Ti=0,mc=1,gc=2,_c=3,ro=4,xc=5,vc=6,bc=7;var Is=301,rs=302,oo=303,ao=304,Zd=1000,pa=1001,$d=1002,Wn=1003,ma=1004;var yc=1005;var ti=1006,Jd=1007;var xr=1008;var fi=1009,Kd=1010,jd=1011,lo=1012,Sc=1013,os=1014,Ei=1015,Ai=1016,Mc=1017,wc=1018,Ds=1020,Qd=35902,tf=35899,ef=1021,nf=1022,qi=1023,Ls=1026,Yi=1027,sf=1028,Tc=1029,Ns=1030,Ec=1031;var Ac=1033,ga=33776,_a=33777,xa=33778,va=33779,Rc=35840,Cc=35841,Pc=35842,Ic=35843,Dc=36196,Lc=37492,Nc=37496,Uc=37488,Fc=37489,ba=37490,Oc=37491,Bc=37808,kc=37809,zc=37810,Gc=37811,Hc=37812,Vc=37813,Wc=37814,Xc=37815,qc=37816,Yc=37817,Zc=37818,$c=37819,Jc=37820,Kc=37821,jc=36492,Qc=36494,th=36495,eh=36283,nh=36284,ya=36285,ih=36286;var sh=0,rf=1,Us="",Sa="srgb",rh="srgb-linear",oh="linear",Ue="srgb";var of=512,af=513,lf=514,ah=515,cf=516,hf=517,lh=518,ch=519;var hh="300 es",uh=2000;function Cm(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Pm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Pm.Float16Array=Float16Array;function Im(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function jr(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function uf(){let t=jr("canvas");return t.style.display="block",t}var Nu={},dr=null;function dh(...t){let e="THREE."+t.shift();if(dr)dr("log",e,...t);else console.log(e,...t)}function df(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function jt(...t){t=df(t);let e="THREE."+t.shift();if(dr)dr("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Kt(...t){t=df(t);let e="THREE."+t.shift();if(dr)dr("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function Si(...t){let e=t.join(" ");if(e in Nu)return;Nu[e]=!0,jt(...t)}function ff(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var pf={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Ri{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uu=1234567,Zr=Math.PI/180,fr=180/Math.PI;function Fs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[t&255]+mn[t>>8&255]+mn[t>>16&255]+mn[t>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function le(t,e,n){return Math.max(e,Math.min(n,t))}function fh(t,e){return(t%e+e)%e}function Dm(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function Lm(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function $r(t,e,n){return(1-n)*t+n*e}function Nm(t,e,n,i){return $r(t,e,1-Math.exp(-n*i))}function Um(t,e=1){return e-Math.abs(fh(t,e*2)-e)}function Fm(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function Om(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function Bm(t,e){return t+Math.floor(Math.random()*(e-t+1))}function km(t,e){return t+Math.random()*(e-t)}function zm(t){return t*(0.5-Math.random())}function Gm(t){if(t!==void 0)Uu=t;let e=Uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hm(t){return t*Zr}function Vm(t){return t*fr}function Wm(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function Xm(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function co(t){return Math.pow(2,Math.floor(Math.log2(t)))}function qm(t,e,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),m=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":t.set(a*h,l*u,l*d,a*c);break;case"YZY":t.set(l*d,a*h,l*u,a*c);break;case"ZXZ":t.set(l*u,l*d,a*h,a*c);break;case"XZX":t.set(a*h,l*_,l*m,a*c);break;case"YXY":t.set(l*m,a*h,l*_,a*c);break;case"ZYZ":t.set(l*_,l*m,a*h,a*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ph(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=ph(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function gf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=ph(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var mh={DEG2RAD:Zr,RAD2DEG:fr,generateUUID:Fs,clamp:le,euclideanModulo:fh,mapLinear:Dm,inverseLerp:Lm,lerp:$r,damp:Nm,pingpong:Um,smoothstep:Fm,smootherstep:Om,randInt:Bm,randFloat:km,randFloatSpread:zm,seededRandom:Gm,degToRad:Hm,radToDeg:Vm,isPowerOfTwo:Wm,ceilPowerOfTwo:Xm,floorPowerOfTwo:co,setQuaternionFromProperEuler:qm,normalize:gf,denormalize:mf};class lt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class En{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],m=s[r+2],_=s[r+3];if(h!==_||a!==u||l!==d||c!==m){let y=a*u+l*d+c*m+h*_;if(y<0)u=-u,d=-d,m=-m,_=-_,y=-y;let p=1-o;if(y<0.9995){let g=Math.acos(y),M=Math.sin(g);p=Math.sin(p*g)/M,o=Math.sin(o*g)/M,a=a*p+u*o,l=l*p+d*o,c=c*p+m*o,h=h*p+_*o}else{a=a*p+u*o,l=l*p+d*o,c=c*p+m*o,h=h*p+_*o;let g=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=g,l*=g,c*=g,h*=g}}t[e]=a,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],m=s[r+3];return t[e]=o*m+c*h+a*d-l*u,t[e+1]=a*m+c*u+l*h-o*d,t[e+2]=l*m+c*d+o*u-a*h,t[e+3]=c*m-o*h-a*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),u=a(n/2),d=a(i/2),m=a(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"YXZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"ZXY":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"ZYX":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"YZX":this._x=u*c*h+l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h-u*d*m;break;case"XZY":this._x=u*c*h-l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h+u*d*m;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10],u=n+o+h;if(u>0){let d=0.5/Math.sqrt(u+1);this._w=0.25/d,this._x=(c-a)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(c-a)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(a+c)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(a+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:l,_w:c}=e;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,o=this.dot(t);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-e;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,e=Math.sin(e*l)/c,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,l=2*(r*i-o*n),c=2*(o*e-s*i),h=2*(s*n-r*e);return this.x=e+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ol.copy(this).projectOnVector(t),this.sub(Ol)}reflect(t){return this.sub(Ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ol=new P,Fu=new En;class ie{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l)}set(t,e,n,i,s,r,o,a,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],m=n[8],_=i[0],y=i[3],p=i[6],g=i[1],M=i[4],w=i[7],S=i[2],A=i[5],E=i[8];return s[0]=r*_+o*g+a*S,s[3]=r*y+o*M+a*A,s[6]=r*p+o*w+a*E,s[1]=l*_+c*g+h*S,s[4]=l*y+c*M+h*A,s[7]=l*p+c*w+h*E,s[2]=u*_+d*g+m*S,s[5]=u*y+d*M+m*A,s[8]=u*p+d*w+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=c*r-o*l,u=o*a-c*s,d=l*s-r*a,m=e*h+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=h*_,t[1]=(i*l-c*n)*_,t[2]=(o*n-i*r)*_,t[3]=u*_,t[4]=(c*e-i*a)*_,t[5]=(i*s-o*e)*_,t[6]=d*_,t[7]=(n*a-l*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+t,-i*l,i*a,-i*(-l*r+a*o)+o+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bl.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bl.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bl.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Bl=new ie,Ou=new ie().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Bu=new ie().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Ym(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var _e=Ym();function Xi(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function ur(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Ks;class gh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Ks===void 0)Ks=jr("canvas");Ks.width=t.width,Ks.height=t.height;let i=Ks.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=Ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Xi(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Xi(e[n]/255)*255);else e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Zm=0;class ho{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(kl(i[r].image));else s.push(kl(i[r]))}else s=kl(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function kl(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return gh.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return jt("Texture: Unable to serialize Texture."),{}}var $m=0,zl=new P;class un extends Ri{constructor(t=un.DEFAULT_IMAGE,e=un.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=un.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Fs(),this.name="",this.source=new ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=300;un.DEFAULT_ANISOTROPY=1;class Be{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,o=0.1,a=t.elements,l=a[0],c=a[4],h=a[8],u=a[1],d=a[5],m=a[9],_=a[2],y=a[6],p=a[10];if(Math.abs(c-u)<0.01&&Math.abs(h-_)<0.01&&Math.abs(m-y)<0.01){if(Math.abs(c+u)<0.1&&Math.abs(h+_)<0.1&&Math.abs(m+y)<0.1&&Math.abs(l+d+p-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,w=(d+1)/2,S=(p+1)/2,A=(c+u)/4,E=(h+_)/4,f=(m+y)/4;if(M>w&&M>S)if(M<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(M),i=A/n,s=E/n;else if(w>S)if(w<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(w),n=A/i,s=f/i;else if(S<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(S),n=E/s,i=f/s;return this.set(n,i,s,e),this}let g=Math.sqrt((y-m)*(y-m)+(h-_)*(h-_)+(u-c)*(u-c));if(Math.abs(g)<0.001)g=1;return this.x=(y-m)/g,this.y=(h-_)/g,this.z=(u-c)/g,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _h extends Ri{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new un({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=t,a.height=e,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ho(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends _h{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class Ma extends un{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xh extends un{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class De{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,o,a,l,c,h,u,d,m,_,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l,c,h,u,d,m,_,y)}set(t,e,n,i,s,r,o,a,l,c,h,u,d,m,_,y){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=c,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=_,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/js.setFromMatrixColumn(t,0).length(),s=1/js.setFromMatrixColumn(t,1).length(),r=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let u=r*c,d=r*h,m=o*c,_=o*h;e[0]=a*c,e[4]=-a*h,e[8]=l,e[1]=d+m*l,e[5]=u-_*l,e[9]=-o*a,e[2]=_-u*l,e[6]=m+d*l,e[10]=r*a}else if(t.order==="YXZ"){let u=a*c,d=a*h,m=l*c,_=l*h;e[0]=u+_*o,e[4]=m*o-d,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-o,e[2]=d*o-m,e[6]=_+u*o,e[10]=r*a}else if(t.order==="ZXY"){let u=a*c,d=a*h,m=l*c,_=l*h;e[0]=u-_*o,e[4]=-r*h,e[8]=m+d*o,e[1]=d+m*o,e[5]=r*c,e[9]=_-u*o,e[2]=-r*l,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let u=r*c,d=r*h,m=o*c,_=o*h;e[0]=a*c,e[4]=m*l-d,e[8]=u*l+_,e[1]=a*h,e[5]=_*l+u,e[9]=d*l-m,e[2]=-l,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let u=r*a,d=r*l,m=o*a,_=o*l;e[0]=a*c,e[4]=_-u*h,e[8]=m*h+d,e[1]=h,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=d*h+m,e[10]=u-_*h}else if(t.order==="XZY"){let u=r*a,d=r*l,m=o*a,_=o*l;e[0]=a*c,e[4]=-h,e[8]=l*c,e[1]=u*h+_,e[5]=r*c,e[9]=d*h-m,e[2]=m*h-d,e[6]=o*c,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jm,t,Km)}lookAt(t,e,n){let i=this.elements;if(Hn.subVectors(t,e),Hn.lengthSq()===0)Hn.z=1;if(Hn.normalize(),Qi.crossVectors(n,Hn),Qi.lengthSq()===0){if(Math.abs(n.z)===1)Hn.x+=0.0001;else Hn.z+=0.0001;Hn.normalize(),Qi.crossVectors(n,Hn)}return Qi.normalize(),Oo.crossVectors(Hn,Qi),i[0]=Qi.x,i[4]=Oo.x,i[8]=Hn.x,i[1]=Qi.y,i[5]=Oo.y,i[9]=Hn.y,i[2]=Qi.z,i[6]=Oo.z,i[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],m=n[2],_=n[6],y=n[10],p=n[14],g=n[3],M=n[7],w=n[11],S=n[15],A=i[0],E=i[4],f=i[8],b=i[12],R=i[1],D=i[5],I=i[9],k=i[13],U=i[2],F=i[6],W=i[10],K=i[14],O=i[3],q=i[7],V=i[11],Z=i[15];return s[0]=r*A+o*R+a*U+l*O,s[4]=r*E+o*D+a*F+l*q,s[8]=r*f+o*I+a*W+l*V,s[12]=r*b+o*k+a*K+l*Z,s[1]=c*A+h*R+u*U+d*O,s[5]=c*E+h*D+u*F+d*q,s[9]=c*f+h*I+u*W+d*V,s[13]=c*b+h*k+u*K+d*Z,s[2]=m*A+_*R+y*U+p*O,s[6]=m*E+_*D+y*F+p*q,s[10]=m*f+_*I+y*W+p*V,s[14]=m*b+_*k+y*K+p*Z,s[3]=g*A+M*R+w*U+S*O,s[7]=g*E+M*D+w*F+S*q,s[11]=g*f+M*I+w*W+S*V,s[15]=g*b+M*k+w*K+S*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],l=t[13],c=t[2],h=t[6],u=t[10],d=t[14],m=t[3],_=t[7],y=t[11],p=t[15],g=a*d-l*u,M=o*d-l*h,w=o*u-a*h,S=r*d-l*c,A=r*u-a*c,E=r*h-o*c;return e*(_*g-y*M+p*w)-n*(m*g-y*S+p*A)+i*(m*M-_*S+p*E)-s*(m*w-_*A+y*E)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],a=t[2],l=t[6],c=t[10];return e*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=t[9],u=t[10],d=t[11],m=t[12],_=t[13],y=t[14],p=t[15],g=e*o-n*r,M=e*a-i*r,w=e*l-s*r,S=n*a-i*o,A=n*l-s*o,E=i*l-s*a,f=c*_-h*m,b=c*y-u*m,R=c*p-d*m,D=h*y-u*_,I=h*p-d*_,k=u*p-d*y,U=g*k-M*I+w*D+S*R-A*b+E*f;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/U;return t[0]=(o*k-a*I+l*D)*F,t[1]=(i*I-n*k-s*D)*F,t[2]=(_*E-y*A+p*S)*F,t[3]=(u*A-h*E-d*S)*F,t[4]=(a*R-r*k-l*b)*F,t[5]=(e*k-i*R+s*b)*F,t[6]=(y*w-m*E-p*M)*F,t[7]=(c*E-u*w+d*M)*F,t[8]=(r*I-o*R+l*f)*F,t[9]=(n*R-e*I-s*f)*F,t[10]=(m*A-_*w+p*g)*F,t[11]=(h*w-c*A-d*g)*F,t[12]=(o*b-r*D-a*f)*F,t[13]=(e*D-n*b+i*f)*F,t[14]=(_*M-m*S-y*g)*F,t[15]=(c*S-h*M+u*g)*F,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,l=s+s,c=r+r,h=o+o,u=s*l,d=s*c,m=s*h,_=r*c,y=r*h,p=o*h,g=a*l,M=a*c,w=a*h,{x:S,y:A,z:E}=n;return i[0]=(1-(_+p))*S,i[1]=(d+w)*S,i[2]=(m-M)*S,i[3]=0,i[4]=(d-w)*A,i[5]=(1-(u+p))*A,i[6]=(y+g)*A,i[7]=0,i[8]=(m+M)*E,i[9]=(y-g)*E,i[10]=(1-(u+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=js.set(i[0],i[1],i[2]).length(),o=js.set(i[4],i[5],i[6]).length(),a=js.set(i[8],i[9],i[10]).length();if(s<0)r=-r;ci.copy(this);let l=1/r,c=1/o,h=1/a;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=c,ci.elements[5]*=c,ci.elements[6]*=c,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,e.setFromRotationMatrix(ci),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),m,_;if(a)m=s/(r-s),_=r*s/(r-s);else if(o===2000)m=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===2001)m=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),m,_;if(a)m=1/(r-s),_=r/(r-s);else if(o===2000)m=-2/(r-s),_=-(r+s)/(r-s);else if(o===2001)m=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var js=new P,ci=new De,Jm=new P(0,0,0),Km=new P(1,1,1),Qi=new P,Oo=new P,Hn=new P,ku=new De,zu=new En;class wi{constructor(t=0,e=0,n=0,i=wi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":if(this._y=Math.asin(le(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-le(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,d),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(le(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-le(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(le(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,d);break;case"XZY":if(this._z=Math.asin(-le(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ku,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zu.setFromEuler(this),this.setFromQuaternion(zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wi.DEFAULT_ORDER="XYZ";class wa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var jm=0,Gu=new P,Qs=new En,ki=new De,Bo=new P,Gr=new P,Qm=new P,tg=new En,Hu=new P(1,0,0),Vu=new P(0,1,0),Wu=new P(0,0,1),Xu={type:"added"},eg={type:"removed"},tr={type:"childadded",child:null},Gl={type:"childremoved",child:null},Hl=!0,Vl=!0;class Tn extends Ri{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tn.DEFAULT_UP.clone();let t=new P,e=new wi,n=new En,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new ie}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=Hl,this.matrixWorldAutoUpdate=Vl,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Hu,t)}rotateY(t){return this.rotateOnAxis(Vu,t)}rotateZ(t){return this.rotateOnAxis(Wu,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hu,t)}translateY(t){return this.translateOnAxis(Vu,t)}translateZ(t){return this.translateOnAxis(Wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Bo.copy(t);else Bo.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ki.lookAt(Gr,Bo,this.up);else ki.lookAt(Bo,Gr,this.up);if(this.quaternion.setFromRotationMatrix(ki),i)ki.extractRotation(i.matrixWorld),Qs.setFromRotationMatrix(ki),this.quaternion.premultiply(Qs.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Kt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xu),tr.child=t,this.dispatchEvent(tr),tr.child=null;else Kt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(eg),Gl.child=t,this.dispatchEvent(Gl),Gl.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld);return t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xu),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,Qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,tg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(t.shapes,h)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),u=r(t.skeletons),d=r(t.animations),m=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(m.length>0)n.nodes=m}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl=t}}Tn.DEFAULT_UP=new P(0,1,0);class pe extends Tn{constructor(){super();this.isGroup=!0,this.type="Group"}}var ng={type:"move"};class uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let _ of t.hand.values()){let y=e.getJointPose(_,n),p=this._getHandJoint(l,_);if(y!==null)p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius;p.visible=y!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=0.02,m=0.005;if(l.inputState.pinching&&u>d+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&u<=d-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(ng)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var _f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Wl(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class he{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=_e.workingColorSpace){if(t=fh(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Wl(r,s,t+0.3333333333333333),this.g=Wl(r,s,t),this.b=Wl(r,s,t-0.3333333333333333)}return _e.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)jt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=_f[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else jt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return _e.workingToColorSpace(gn.copy(this),t),Math.round(le(gn.r*255,0,255))*65536+Math.round(le(gn.g*255,0,255))*256+Math.round(le(gn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(gn.copy(this),e);let{r:n,g:i,b:s}=gn,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=0.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return t.h=a,t.s=l,t.l=c,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t="srgb"){_e.workingToColorSpace(gn.copy(this),t);let{r:e,g:n,b:i}=gn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(hi),t.getHSL(Ss),hi.s===0)hi.h=Ss.h;if(Ss.s===0)Ss.h=hi.h;let n=$r(hi.h,Ss.h,e),i=$r(hi.s,Ss.s,e),s=$r(hi.l,Ss.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var gn=new he;he.NAMES=_f;class vr extends Tn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var ui=new P,zi=new P,Xl=new P,Gi=new P,er=new P,nr=new P,qu=new P,ql=new P,Yl=new P,Zl=new P,$l=new Be,Jl=new Be,Kl=new Be;class Wi{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ui.subVectors(t,e),i.cross(ui);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ui.subVectors(i,e),zi.subVectors(n,e),Xl.subVectors(t,e);let r=ui.dot(ui),o=ui.dot(zi),a=ui.dot(Xl),l=zi.dot(zi),c=zi.dot(Xl),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*a-o*c)*u,m=(r*c-o*a)*u;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Gi)===null)return!1;return Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,Gi)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Gi.x),a.addScaledVector(r,Gi.y),a.addScaledVector(o,Gi.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return $l.setScalar(0),Jl.setScalar(0),Kl.setScalar(0),$l.fromBufferAttribute(t,e),Jl.fromBufferAttribute(t,n),Kl.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector($l,s.x),r.addScaledVector(Jl,s.y),r.addScaledVector(Kl,s.z),r}static isFrontFacing(t,e,n,i){return ui.subVectors(n,e),zi.subVectors(t,e),ui.cross(zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ui.cross(zi).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Wi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Wi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Wi.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Wi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Wi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;er.subVectors(i,n),nr.subVectors(s,n),ql.subVectors(t,n);let a=er.dot(ql),l=nr.dot(ql);if(a<=0&&l<=0)return e.copy(n);Yl.subVectors(t,i);let c=er.dot(Yl),h=nr.dot(Yl);if(c>=0&&h<=c)return e.copy(i);let u=a*h-c*l;if(u<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),e.copy(n).addScaledVector(er,r);Zl.subVectors(t,s);let d=er.dot(Zl),m=nr.dot(Zl);if(m>=0&&d<=m)return e.copy(s);let _=d*l-a*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(nr,o);let y=c*m-d*h;if(y<=0&&h-c>=0&&d-m>=0)return qu.subVectors(s,i),o=(h-c)/(h-c+(d-m)),e.copy(i).addScaledVector(qu,o);let p=1/(y+_+u);return r=_*p,o=u*p,e.copy(n).addScaledVector(er,r).addScaledVector(nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Zi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,di);else di.fromBufferAttribute(s,r);di.applyMatrix4(t.matrixWorld),this.expandByPoint(di)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();ko.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();ko.copy(n.boundingBox)}ko.applyMatrix4(t.matrixWorld),this.union(ko)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(Hr),zo.subVectors(this.max,Hr),ir.subVectors(t.a,Hr),sr.subVectors(t.b,Hr),rr.subVectors(t.c,Hr),!jl(ig,ir,sr,rr,zo))return!1;ts.subVectors(sr,ir),es.subVectors(rr,sr),Ms.subVectors(ir,rr);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-Ms.z,Ms.y,ts.z,0,-ts.x,es.z,0,-es.x,Ms.z,0,-Ms.x,-ts.y,ts.x,0,-es.y,es.x,0,-Ms.y,Ms.x,0];if(!jl(e,ir,sr,rr,zo))return!1;return Go.crossVectors(ts,es),e=[Go.x,Go.y,Go.z],jl(e,ir,sr,rr,zo)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(di).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Hi=[new P,new P,new P,new P,new P,new P,new P,new P],di=new P,ko=new Zi,ir=new P,sr=new P,rr=new P,ts=new P,es=new P,Ms=new P,Hr=new P,zo=new P,Go=new P,ws=new P,ig=[1,0,0,0,1,0,0,0,1];function jl(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){ws.fromArray(t,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=e.dot(ws),c=n.dot(ws),h=i.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Je=new P,Ho=new lt,sg=0;class Mi extends Ri{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?ph(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gf(t,this.array)}}class Ta extends Mi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ea extends Mi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Le extends Mi{constructor(t,e,n){super(new Float32Array(t),e,n)}}var rg=new Zi,Vr=new P,Ql=new P;class Os{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else rg.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(Vr,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(Ql)),this.expandByPoint(Vr.copy(t.center).sub(Ql));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var og=0,Kn=new De,tc=new Tn,or=new P,Vn=new Zi,Wr=new Zi,bi=new P,Vo=new P,Wo=new P;class An extends Ri{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Cm(t))?Ea:Ta)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ie().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return tc.lookAt(t),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Zi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Vn.setFromBufferAttribute(s),this.morphTargetsRelative)Vo.addVectors(this.boundingBox.min,Vn.min),Wo.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(Vo),this.boundingBox.expandByPoint(Wo);else this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Os;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(Wr.setFromBufferAttribute(o),this.morphTargetsRelative)Vo.addVectors(Vn.min,Wr.min),Wo.addVectors(Vn.max,Wr.max),Vn.expandByPoint(Vo),Vn.expandByPoint(Wo);else Vn.expandByPoint(Wr.min),Vn.expandByPoint(Wr.max)}Vn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)bi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(bi));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(bi.fromBufferAttribute(o,l),a)or.fromBufferAttribute(t,l),bi.add(or);i=Math.max(i,n.distanceToSquared(bi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Mi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)o[b]=new P,a[b]=new P;let c=new P,h=new P,u=new P,d=new lt,m=new lt,_=new lt,y=new P,p=new P;function g(b,R,D){l[b]=l[R]=l[D]=1,c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,D),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,R),_.fromBufferAttribute(s,D),h.sub(c),u.sub(c),m.sub(d),_.sub(d);let I=1/(m.x*_.y-_.x*m.y);if(!isFinite(I))return;y.copy(h).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(I),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(I),o[b].add(y),o[R].add(y),o[D].add(y),a[b].add(p),a[R].add(p),a[D].add(p)}let M=this.groups;if(M.length===0)M=[{start:0,count:t.count}];for(let b=0,R=M.length;b<R;++b){let D=M[b],{start:I,count:k}=D;for(let U=I,F=Math.min(t.count,I+k);U<F;U+=3)g(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let w=new P,S=new P,A=new P,E=new P;function f(b){A.fromBufferAttribute(i,b),E.copy(A);let R=o[b];if(w.copy(R),w.sub(A.multiplyScalar(A.dot(R))).normalize(),w.lengthSq()===0){if(Math.abs(E.x)<0.9)w.set(1,0,0);else w.set(0,1,0);w.crossVectors(E,w).normalize()}S.crossVectors(E,R);let I=S.dot(a[b])<0?-1:1;r.setXYZW(b,w.x,w.y,w.z,I)}for(let b=0,R=n.count;b<R;++b)if(l[b])f(b);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Mi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new P,s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),_=t.getX(u+1),y=t.getX(u+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,m),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),o.add(c),a.add(c),l.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bi.fromBufferAttribute(t,e),bi.normalize(),t.setXYZ(e,bi.x,bi.y,bi.z)}toNonIndexed(){function t(o,a){let{array:l,itemSize:c,normalized:h}=o,u=new l.constructor(a.length*c),d=0,m=0;for(let _=0,y=a.length;_<y;_++){if(o.isInterleavedBufferAttribute)d=a[_]*o.data.stride+o.offset;else d=a[_]*c;for(let p=0;p<c;p++)u[m++]=l[d++]}return new Mi(u,c,h)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new An,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=t(a,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=t(u,n);a.push(d)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)t[l]=a[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(t.data))}if(c.length>0)i[a]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere=o.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var ec=new P,ag=new P,lg=new ie;class jn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ec.subVectors(n,e).cross(ag.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ec),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lg.getNormalMatrix(t),i=this.coplanarPoint(ec).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var cg=0;class as extends Ri{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new he().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new jn().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new lt().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Vi=new P,nc=new P,Xo=new P,qo=new P;class fo{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){nc.copy(t).add(e).multiplyScalar(0.5),Xo.copy(e).sub(t).normalize(),qo.copy(this.origin).sub(nc);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(Xo),o=qo.dot(this.direction),a=-qo.dot(Xo),l=qo.lengthSq(),c=Math.abs(1-r*r),h,u,d,m;if(c>0)if(h=r*a-o,u=r*o-a,m=s*c,h>=0)if(u>=-m)if(u<=m){let _=1/c;h*=_,u*=_,d=h*(h+r*u+2*o)+u*(r*h+u+2*a)+l}else u=s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else u=-s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else if(u<=-m)h=Math.max(0,-(-r*s+o)),u=h>0?-s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else if(u<=m)h=0,u=Math.min(Math.max(-s,-a),s),d=u*(u+2*a)+l;else h=Math.max(0,-(r*s+o)),u=h>0?s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(nc).addScaledVector(Xo,u);return d}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),i=Vi.dot(Vi)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l;else n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l;if(c>=0)s=(t.min.y-u.y)*c,r=(t.max.y-u.y)*c;else s=(t.max.y-u.y)*c,r=(t.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(t.min.z-u.z)*h,a=(t.max.z-u.z)*h;else o=(t.max.z-u.z)*h,a=(t.min.z-u.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=t.x-r.x,u=t.y-r.y,d=t.z-r.z,m=e.x-r.x,_=e.y-r.y,y=e.z-r.z,p=n.x-r.x,g=n.y-r.y,M=n.z-r.z,w=Math.abs(a),S=Math.abs(l),A=Math.abs(c),E,f,b,R,D,I,k,U,F,W,K,O;if(w>=S&&w>=A)if(b=a,I=h,F=m,O=p,a>=0)E=l,f=c,R=u,D=d,k=_,U=y,W=g,K=M;else E=c,f=l,R=d,D=u,k=y,U=_,W=M,K=g;else if(S>=A)if(b=l,I=u,F=_,O=g,l>=0)E=c,f=a,R=d,D=h,k=y,U=m,W=M,K=p;else E=a,f=c,R=h,D=d,k=m,U=y,W=p,K=M;else if(b=c,I=d,F=y,O=M,c>=0)E=a,f=l,R=h,D=u,k=m,U=_,W=p,K=g;else E=l,f=a,R=u,D=h,k=_,U=m,W=g,K=p;if(b===0)return null;let q=E/b,V=f/b,Z=1/b,Ct=R-q*I,xt=D-V*I,j=k-q*F,rt=U-V*F,It=W-q*O,ot=K-V*O,ut=It*rt-ot*j,ht=Ct*ot-xt*It,$t=j*xt-rt*Ct;if(i){if(ut<0||ht<0||$t<0)return null}else if((ut<0||ht<0||$t<0)&&(ut>0||ht>0||$t>0))return null;let kt=ut+ht+$t;if(kt===0)return null;let Ut=Z*(ut*I+ht*F+$t*O);if(kt>0?Ut<0:Ut>0)return null;return this.at(Ut/kt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class po extends as{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Yu=new De,Ts=new fo,Yo=new Os,Zu=new P,Zo=new P,$o=new P,Jo=new P,$u=new P,Ju=new P,Ku=new P,Ko=new lt,jo=new lt,Qo=new lt,ic=new Be,ta=new Be,ju=new P,ea=new P;class qe extends Tn{constructor(t=new An,e=new po){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ta.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(ic.fromBufferAttribute(r[l],e),o)ta.addScaledVector(ic,h);else ta.addScaledVector(ic.sub(n),h)}n.add(ta)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Ts.copy(t.ray).recast(t.near),Yo.containsPoint(Ts.origin)===!1){if(Ts.intersectSphere(Yo,Zu)===null)return;if(Ts.origin.distanceToSquared(Zu)>(t.far-t.near)**2)return}if(Yu.copy(s).invert(),Ts.copy(t.ray).applyMatrix4(Yu),n.boundingBox!==null){if(Ts.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Ts)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(o!==null)if(Array.isArray(r))for(let m=0,_=u.length;m<_;m++){let y=u[m],p=r[y.materialIndex],g=Math.max(y.start,d.start),M=Math.min(o.count,Math.min(y.start+y.count,d.start+d.count));for(let w=g,S=M;w<S;w+=3){let A=o.getX(w),E=o.getX(w+1),f=o.getX(w+2);if(i=na(this,p,t,n,l,c,h,A,E,f),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=y.materialIndex,e.push(i)}}else{let m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let y=m,p=_;y<p;y+=3){let g=o.getX(y),M=o.getX(y+1),w=o.getX(y+2);if(i=na(this,r,t,n,l,c,h,g,M,w),i)i.faceIndex=Math.floor(y/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,_=u.length;m<_;m++){let y=u[m],p=r[y.materialIndex],g=Math.max(y.start,d.start),M=Math.min(a.count,Math.min(y.start+y.count,d.start+d.count));for(let w=g,S=M;w<S;w+=3){let A=w,E=w+1,f=w+2;if(i=na(this,p,t,n,l,c,h,A,E,f),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=y.materialIndex,e.push(i)}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let y=m,p=_;y<p;y+=3){let g=y,M=y+1,w=y+2;if(i=na(this,r,t,n,l,c,h,g,M,w),i)i.faceIndex=Math.floor(y/3),e.push(i)}}}}function hg(t,e,n,i,s,r,o,a){let l;if(e.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,e.side===0,a);if(l===null)return null;ea.copy(a),ea.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(ea);if(c<n.near||c>n.far)return null;return{distance:c,point:ea.clone(),object:t}}function na(t,e,n,i,s,r,o,a,l,c){t.getVertexAttribute("position",a,Zo),t.getVertexAttribute("position",l,$o),t.getVertexAttribute("position",c,Jo);let h=hg(t,e,n,i,Zo,$o,Jo,ju);if(h){let u=new P;if(Wi.getBarycoord(ju,Zo,$o,Jo,u),s)t.getVertexAttribute("uv",a,Ko),t.getVertexAttribute("uv",l,jo),t.getVertexAttribute("uv",c,Qo),h.uv=new lt().addScaledVector(Ko,u.x).addScaledVector(jo,u.y).addScaledVector(Qo,u.z);if(r)t.getVertexAttribute("uv1",a,Ko),t.getVertexAttribute("uv1",l,jo),t.getVertexAttribute("uv1",c,Qo),h.uv1=new lt().addScaledVector(Ko,u.x).addScaledVector(jo,u.y).addScaledVector(Qo,u.z);if(o){if(t.getVertexAttribute("normal",a,$u),t.getVertexAttribute("normal",l,Ju),t.getVertexAttribute("normal",c,Ku),h.normal=new P().addScaledVector($u,u.x).addScaledVector(Ju,u.y).addScaledVector(Ku,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a,b:l,c,normal:new P,materialIndex:0};Wi.getNormal(Zo,$o,Jo,d.normal),h.face=d,h.barycoord=u}return h}class Aa extends un{constructor(t=null,e=1,n=1,i,s,r,o,a,l=1003,c=1003,h,u){super(null,r,o,a,l,c,i,s,h,u);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ua extends Mi{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var ar=new De,Qu=new De,ia=[],td=new Zi,ug=new De,Xr=new qe,qr=new Os;class Ra extends qe{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ug)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new Zi;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),td.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(td)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Os;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),qr.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(qr.copy(this.boundingSphere),qr.applyMatrix4(n),t.ray.intersectsSphere(qr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,ar),Qu.multiplyMatrices(n,ar),Xr.matrixWorld=Qu,Xr.raycast(t,ia);for(let r=0,o=ia.length;r<o;r++){let a=ia[r];a.instanceId=s,a.object=this,e.push(a)}ia.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Aa(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*t;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Es=new Os,dg=new lt(0.5,0.5),sa=new P;class Rs{constructor(t=new jn,e=new jn,n=new jn,i=new jn,s=new jn,r=new jn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],_=s[9],y=s[10],p=s[11],g=s[12],M=s[13],w=s[14],S=s[15];if(i[0].setComponents(l-r,d-c,p-m,S-g).normalize(),i[1].setComponents(l+r,d+c,p+m,S+g).normalize(),i[2].setComponents(l+o,d+h,p+_,S+M).normalize(),i[3].setComponents(l-o,d-h,p-_,S-M).normalize(),n)i[4].setComponents(a,u,y,w).normalize(),i[5].setComponents(l-a,d-u,p-y,S-w).normalize();else if(i[4].setComponents(l-a,d-u,p-y,S-w).normalize(),e===2000)i[5].setComponents(l+a,d+u,p+y,S+w).normalize();else if(e===2001)i[5].setComponents(a,u,y,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=dg.distanceTo(t.center);return Es.radius=0.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(sa.x=i.normal.x>0?t.max.x:t.min.x,sa.y=i.normal.y>0?t.max.y:t.min.y,sa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var ed=new De;class Ca{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(ed.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Rs;n[i].setFromProjectionMatrix(ed,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Rs;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new Ca().copy(this)}}class Pa extends un{constructor(t=[],e=301,n,i,s,r,o,a,l,c){super(t,e,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ia extends un{constructor(t,e,n,i,s,r,o,a,l){super(t,e,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ls extends un{constructor(t,e,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ho(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Da extends ls{constructor(t,e=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,o,a,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class La extends un{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ni extends An{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2));function m(_,y,p,g,M,w,S,A,E,f,b){let R=w/E,D=S/f,I=w/2,k=S/2,U=A/2,F=E+1,W=f+1,K=0,O=0,q=new P;for(let V=0;V<W;V++){let Z=V*D-k;for(let Ct=0;Ct<F;Ct++){let xt=Ct*R-I;q[_]=xt*g,q[y]=Z*M,q[p]=U,l.push(q.x,q.y,q.z),q[_]=0,q[y]=0,q[p]=A>0?1:-1,c.push(q.x,q.y,q.z),h.push(Ct/E),h.push(1-V/f),K+=1}}for(let V=0;V<f;V++)for(let Z=0;Z<E;Z++){let Ct=u+Z+F*V,xt=u+Z+F*(V+1),j=u+(Z+1)+F*(V+1),rt=u+(Z+1)+F*V;a.push(Ct,xt,rt),a.push(xt,j,rt),O+=6}o.addGroup(d,O,b),d+=O,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Na extends An{constructor(t=1,e=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],o=[],a=[],l=[],c=e/2,h=Math.PI/2*t,u=e,d=2*h+u,m=n*2+s,_=i+1,y=new P,p=new P;for(let g=0;g<=m;g++){let M=0,w=0,S=0,A=0;if(g<=n){let b=g/n,R=b*Math.PI/2;w=-c-t*Math.cos(R),S=t*Math.sin(R),A=-t*Math.cos(R),M=b*h}else if(g<=n+s){let b=(g-n)/s;w=-c+b*e,S=t,A=0,M=h+b*u}else{let b=(g-n-s)/n,R=b*Math.PI/2;w=c+t*Math.sin(R),S=t*Math.cos(R),A=t*Math.sin(R),M=h+u+b*h}let E=Math.max(0,Math.min(1,M/d)),f=0;if(g===0)f=-0.5/i;else if(g===m)f=0.5/i;for(let b=0;b<=i;b++){let R=b/i,D=R*Math.PI*2,I=Math.sin(D),k=Math.cos(D);p.x=-S*k,p.y=w,p.z=S*I,o.push(p.x,p.y,p.z),y.set(-S*k,A,S*I),y.normalize(),a.push(y.x,y.y,y.z),l.push(R+f,E)}if(g>0){let b=(g-1)*_;for(let R=0;R<i;R++){let D=b+R,I=b+R+1,k=g*_+R,U=g*_+R+1;r.push(D,I,k),r.push(I,U,k)}}}this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Na(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class br extends An{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],m=0,_=[],y=n/2,p=0;if(g(),r===!1){if(t>0)M(!0);if(e>0)M(!1)}this.setIndex(c),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(d,2));function g(){let w=new P,S=new P,A=0,E=(e-t)/n;for(let f=0;f<=s;f++){let b=[],R=f/s,D=R*(e-t)+t;for(let I=0;I<=i;I++){let k=I/i,U=k*a+o,F=Math.sin(U),W=Math.cos(U);S.x=D*F,S.y=-R*n+y,S.z=D*W,h.push(S.x,S.y,S.z),w.set(F,E,W).normalize(),u.push(w.x,w.y,w.z),d.push(k,1-R),b.push(m++)}_.push(b)}for(let f=0;f<i;f++)for(let b=0;b<s;b++){let R=_[b][f],D=_[b+1][f],I=_[b+1][f+1],k=_[b][f+1];if(t>0||b!==0)c.push(R,D,k),A+=3;if(e>0||b!==s-1)c.push(D,I,k),A+=3}l.addGroup(p,A,0),p+=A}function M(w){let S=m,A=new lt,E=new P,f=0,b=w===!0?t:e,R=w===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,y*R,0),u.push(0,R,0),d.push(0.5,0.5),m++;let D=m;for(let I=0;I<=i;I++){let U=I/i*a+o,F=Math.cos(U),W=Math.sin(U);E.x=b*W,E.y=y*R,E.z=b*F,h.push(E.x,E.y,E.z),u.push(0,R,0),A.x=F*0.5+0.5,A.y=W*0.5*R+0.5,d.push(A.x,A.y),m++}for(let I=0;I<i;I++){let k=S+I,U=D+I;if(w===!0)c.push(U,U+1,k);else c.push(U+1,U,k);f+=3}l.addGroup(p,f,w===!0?1:2),p+=f}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new br(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new lt:new P);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],s=[],r=[],o=new P,a=new De;for(let d=0;d<=t;d++){let m=d/t;i[d]=this.getTangentAt(m,new P)}s[0]=new P,r[0]=new P;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(le(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(o,m))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(le(s[0].dot(s[t]),-1,1));if(d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0)d=-d;for(let m=1;m<=t;m++)s[m].applyMatrix4(a.makeRotationAxis(i[m],d*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class mo extends ii{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new lt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=a-this.aX,d=l-this.aY;a=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class vh extends mo{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function bh(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,m*=h,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var nd=new P,id=new P,sc=new bh,rc=new bh,oc=new bh;class Xn extends ii{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else id.subVectors(i[0],i[1]).add(i[0]),l=id;let h=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else nd.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=nd;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?0.5:0.25,m=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(c),d);if(_<0.0001)_=1;if(m<0.0001)m=_;if(y<0.0001)y=_;sc.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,m,_,y),rc.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,m,_,y),oc.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,m,_,y)}else if(this.curveType==="catmullrom")sc.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),rc.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),oc.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(sc.calc(a),rc.calc(a),oc.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function sd(t,e,n,i,s){let r=(i-e)*0.5,o=(s-n)*0.5,a=t*t,l=t*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*t+n}function fg(t,e){let n=1-t;return n*n*e}function pg(t,e){return 2*(1-t)*t*e}function mg(t,e){return t*t*e}function Jr(t,e,n,i){return fg(t,e)+pg(t,n)+mg(t,i)}function gg(t,e){let n=1-t;return n*n*n*e}function _g(t,e){let n=1-t;return 3*n*n*t*e}function xg(t,e){return 3*(1-t)*t*t*e}function vg(t,e){return t*t*t*e}function Kr(t,e,n,i,s){return gg(t,e)+_g(t,n)+xg(t,i)+vg(t,s)}class Ua extends ii{constructor(t=new lt,e=new lt,n=new lt,i=new lt){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new lt){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Kr(t,i.x,s.x,r.x,o.x),Kr(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yh extends ii{constructor(t=new P,e=new P,n=new P,i=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Kr(t,i.x,s.x,r.x,o.x),Kr(t,i.y,s.y,r.y,o.y),Kr(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fa extends ii{constructor(t=new lt,e=new lt){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sh extends ii{constructor(t=new P,e=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oa extends ii{constructor(t=new lt,e=new lt,n=new lt){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Jr(t,i.x,s.x,r.x),Jr(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ba extends ii{constructor(t=new P,e=new P,n=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Jr(t,i.x,s.x,r.x),Jr(t,i.y,s.y,r.y),Jr(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ka extends ii{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(sd(o,a.x,l.x,c.x,h.x),sd(o,a.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new lt().fromArray(i))}return this}}var da=Object.freeze({__proto__:null,ArcCurve:vh,CatmullRomCurve3:Xn,CubicBezierCurve:Ua,CubicBezierCurve3:yh,EllipseCurve:mo,LineCurve:Fa,LineCurve3:Sh,QuadraticBezierCurve:Oa,QuadraticBezierCurve3:Ba,SplineCurve:ka});class Mh extends ii{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new da[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new da[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Qr extends Mh{constructor(t){super();if(this.type="Path",this.currentPoint=new lt,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fa(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Oa(this.currentPoint.clone(),new lt(t,e),new lt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let o=new Ua(this.currentPoint.clone(),new lt(t,e),new lt(n,i),new lt(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ka(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+o,e+a,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,o,a),this}absellipse(t,e,n,i,s,r,o,a){let l=new mo(t,e,n,i,s,r,o,a);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class cs extends Qr{constructor(t){super(t);this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Qr().fromJSON(i))}return this}}function bg(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=xf(t,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i)r=Tg(t,e,r,n);if(t.length>80*n){a=t[0],l=t[1];let h=a,u=l;for(let d=n;d<s;d+=n){let m=t[d],_=t[d+1];if(m<a)a=m;if(_<l)l=_;if(m>h)h=m;if(_>u)u=_}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return to(r,o,n,a,l,c,0),o}function xf(t,e,n,i,s){let r;if(s===Fg(t,e,n,i)>0)for(let o=e;o<n;o+=i)r=rd(o/i|0,t[o],t[o+1],r);else for(let o=n-i;o>=e;o-=i)r=rd(o/i|0,t[o],t[o+1],r);if(r&&pr(r,r.next))no(r),r=r.next;return r}function Cs(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(pr(n,n.next)||Ge(n.prev,n,n.next)===0)){if(no(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function to(t,e,n,i,s,r,o){if(!t)return;if(!o&&r)Pg(t,i,s,r);let a=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?Sg(t,i,s,r):yg(t)){e.push(l.i,t.i,c.i),no(t),t=c.next,a=c.next;continue}if(t=c,t===a){if(!o)to(Cs(t),e,n,i,s,r,1);else if(o===1)t=Mg(Cs(t),e),to(t,e,n,i,s,r,2);else if(o===2)wg(t,e,n,i,s,r);break}}}function yg(t){let e=t.prev,n=t,i=t.next;if(Ge(e,n,i)>=0)return!1;let s=e.x,r=n.x,o=i.x,a=e.y,l=n.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),m=Math.max(a,l,c),_=i.next;while(_!==e){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=m&&Yr(s,a,r,l,o,c,_.x,_.y)&&Ge(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Sg(t,e,n,i){let s=t.prev,r=t,o=t.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,m=Math.min(a,l,c),_=Math.min(h,u,d),y=Math.max(a,l,c),p=Math.max(h,u,d),g=lc(m,_,e,n,i),M=lc(y,p,e,n,i),{prevZ:w,nextZ:S}=t;while(w&&w.z>=g&&S&&S.z<=M){if(w.x>=m&&w.x<=y&&w.y>=_&&w.y<=p&&w!==s&&w!==o&&Yr(a,h,l,u,c,d,w.x,w.y)&&Ge(w.prev,w,w.next)>=0)return!1;if(w=w.prevZ,S.x>=m&&S.x<=y&&S.y>=_&&S.y<=p&&S!==s&&S!==o&&Yr(a,h,l,u,c,d,S.x,S.y)&&Ge(S.prev,S,S.next)>=0)return!1;S=S.nextZ}while(w&&w.z>=g){if(w.x>=m&&w.x<=y&&w.y>=_&&w.y<=p&&w!==s&&w!==o&&Yr(a,h,l,u,c,d,w.x,w.y)&&Ge(w.prev,w,w.next)>=0)return!1;w=w.prevZ}while(S&&S.z<=M){if(S.x>=m&&S.x<=y&&S.y>=_&&S.y<=p&&S!==s&&S!==o&&Yr(a,h,l,u,c,d,S.x,S.y)&&Ge(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Mg(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!pr(i,s)&&bf(i,n,n.next,s)&&eo(i,s)&&eo(s,i))e.push(i.i,n.i,s.i),no(n),no(n.next),n=t=s;n=n.next}while(n!==t);return Cs(n)}function wg(t,e,n,i,s,r){let o=t;do{let a=o.next.next;while(a!==o.prev){if(o.i!==a.i&&Lg(o,a)){let l=yf(o,a);o=Cs(o,o.next),l=Cs(l,l.next),to(o,e,n,i,s,r,0),to(l,e,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==t)}function Tg(t,e,n,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:t.length,c=xf(t,a,l,i,!1);if(c===c.next)c.steiner=!0;s.push(Dg(c))}s.sort(Eg);for(let r=0;r<s.length;r++)n=Ag(s[r],n);return n}function Eg(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function Ag(t,e){let n=Rg(t,e);if(!n)return e;let i=yf(n,t);return Cs(i,i.next),Cs(n,n.next)}function Rg(t,e){let n=e,{x:i,y:s}=t,r=-1/0,o;if(pr(t,n))return n;do{if(pr(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,o=n.x<n.next.x?n:n.next,u===i)return o}}n=n.next}while(n!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&vf(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(eo(n,t)&&(u<h||u===h&&(n.x>o.x||n.x===o.x&&Cg(o,n))))o=n,h=u}n=n.next}while(n!==a);return o}function Cg(t,e){return Ge(t.prev,t,e.prev)<0&&Ge(e.next,t,t.next)<0}function Pg(t,e,n,i){let s=t;do{if(s.z===0)s.z=lc(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Ig(s)}function Ig(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let o=i,a=0;for(let c=0;c<n;c++)if(a++,o=o.nextZ,!o)break;let l=n;while(a>0||l>0&&o){if(a!==0&&(l===0||!o||i.z<=o.z))s=i,i=i.nextZ,a--;else s=o,o=o.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=o}r.nextZ=null,n*=2}while(e>1);return t}function lc(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Dg(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function vf(t,e,n,i,s,r,o,a){return(s-o)*(e-a)>=(t-o)*(r-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function Yr(t,e,n,i,s,r,o,a){return!(t===o&&e===a)&&vf(t,e,n,i,s,r,o,a)}function Lg(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Ng(t,e)&&(eo(t,e)&&eo(e,t)&&Ug(t,e)&&(Ge(t.prev,t,e.prev)||Ge(t,e.prev,e))||pr(t,e)&&Ge(t.prev,t,t.next)>0&&Ge(e.prev,e,e.next)>0)}function Ge(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function pr(t,e){return t.x===e.x&&t.y===e.y}function bf(t,e,n,i){let s=oa(Ge(t,e,n)),r=oa(Ge(t,e,i)),o=oa(Ge(n,i,t)),a=oa(Ge(n,i,e));if(s!==r&&o!==a)return!0;if(s===0&&ra(t,n,e))return!0;if(r===0&&ra(t,i,e))return!0;if(o===0&&ra(n,t,i))return!0;if(a===0&&ra(n,e,i))return!0;return!1}function ra(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function oa(t){return t>0?1:t<0?-1:0}function Ng(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&bf(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function eo(t,e){return Ge(t.prev,t,t.next)<0?Ge(t,e,t.next)>=0&&Ge(t,t.prev,e)>=0:Ge(t,e,t.prev)<0||Ge(t,t.next,e)<0}function Ug(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function yf(t,e){let n=cc(t.i,t.x,t.y),i=cc(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function rd(t,e,n,i){let s=cc(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function no(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function cc(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fg(t,e,n,i){let s=0;for(let r=e,o=n-i;r<n;r+=i)s+=(t[o]-t[r])*(t[r+1]+t[o+1]),o=r;return s}class Sf{static triangulate(t,e,n=2){return bg(t,e,n)}}class As{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return As.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];od(t),ad(n,t);let r=t.length;e.forEach(od);for(let a=0;a<e.length;a++)i.push(r),r+=e[a].length,ad(n,e[a]);let o=Sf.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}}function od(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function ad(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class za extends An{constructor(t=new cs([new lt(0.5,0.5),new lt(-0.5,0.5),new lt(-0.5,-0.5),new lt(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];r(l)}this.setAttribute("position",new Le(i,3)),this.setAttribute("uv",new Le(s,2)),this.computeVertexNormals();function r(o){let a=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:0.2,m=e.bevelSize!==void 0?e.bevelSize:d-0.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:Og,M,w=!1,S,A,E,f;if(p){M=p.getSpacedPoints(c),w=!0,u=!1;let tt=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(c,tt),A=new P,E=new P,f=new P}if(!u)y=0,d=0,m=0,_=0;let b=o.extractPoints(l),{shape:R,holes:D}=b;if(!As.isClockWise(R))R=R.reverse();for(let tt=0,st=D.length;tt<st;tt++){let ct=D[tt];if(As.isClockWise(ct))D[tt]=ct.reverse()}function k(tt){let wt=tt[0];for(let Mt=1;Mt<=tt.length;Mt++){let zt=Mt%tt.length,Gt=tt[zt],ce=Gt.x-wt.x,de=Gt.y-wt.y,Se=ce*ce+de*de,N=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(wt.x),Math.abs(wt.y)),Qe=0.000000000000000000010000000000000001*N*N;if(Se<=Qe){tt.splice(zt,1),Mt--;continue}wt=Gt}}k(R),D.forEach(k);let U=D.length,F=R;for(let tt=0;tt<U;tt++){let st=D[tt];R=R.concat(st)}function W(tt,st,ct){if(!st)Kt("ExtrudeGeometry: vec does not exist");return tt.clone().addScaledVector(st,ct)}let K=R.length;function O(tt,st,ct){let wt,Mt,zt,Gt=tt.x-st.x,ce=tt.y-st.y,de=ct.x-tt.x,Se=ct.y-tt.y,N=Gt*Gt+ce*ce,Qe=Gt*Se-ce*de;if(Math.abs(Qe)>Number.EPSILON){let oe=Math.sqrt(N),Ze=Math.sqrt(de*de+Se*Se),vt=st.x-ce/oe,Re=st.y+Gt/oe,Jt=ct.x-Se/Ze,ee=ct.y+de/Ze,tn=((Jt-vt)*Se-(ee-Re)*de)/(Gt*Se-ce*de);wt=vt+Gt*tn-tt.x,Mt=Re+ce*tn-tt.y;let T=wt*wt+Mt*Mt;if(T<=2)return new lt(wt,Mt);else zt=Math.sqrt(T/2)}else{let oe=!1;if(Gt>Number.EPSILON){if(de>Number.EPSILON)oe=!0}else if(Gt<-Number.EPSILON){if(de<-Number.EPSILON)oe=!0}else if(Math.sign(ce)===Math.sign(Se))oe=!0;if(oe)wt=-ce,Mt=Gt,zt=Math.sqrt(N);else wt=Gt,Mt=ce,zt=Math.sqrt(N/2)}return new lt(wt/zt,Mt/zt)}let q=[];for(let tt=0,st=F.length,ct=st-1,wt=tt+1;tt<st;tt++,ct++,wt++){if(ct===st)ct=0;if(wt===st)wt=0;q[tt]=O(F[tt],F[ct],F[wt])}let V=[],Z,Ct=q.concat();for(let tt=0,st=U;tt<st;tt++){let ct=D[tt];Z=[];for(let wt=0,Mt=ct.length,zt=Mt-1,Gt=wt+1;wt<Mt;wt++,zt++,Gt++){if(zt===Mt)zt=0;if(Gt===Mt)Gt=0;Z[wt]=O(ct[wt],ct[zt],ct[Gt])}V.push(Z),Ct=Ct.concat(Z)}let xt;if(y===0)xt=As.triangulateShape(F,D);else{let tt=[],st=[];for(let ct=0;ct<y;ct++){let wt=ct/y,Mt=d*Math.cos(wt*Math.PI/2),zt=m*Math.sin(wt*Math.PI/2)+_;for(let Gt=0,ce=F.length;Gt<ce;Gt++){let de=W(F[Gt],q[Gt],zt);if(ht(de.x,de.y,-Mt),wt===0)tt.push(de)}for(let Gt=0,ce=U;Gt<ce;Gt++){let de=D[Gt];Z=V[Gt];let Se=[];for(let N=0,Qe=de.length;N<Qe;N++){let oe=W(de[N],Z[N],zt);if(ht(oe.x,oe.y,-Mt),wt===0)Se.push(oe)}if(wt===0)st.push(Se)}}xt=As.triangulateShape(tt,st)}let j=xt.length,rt=m+_;for(let tt=0;tt<K;tt++){let st=u?W(R[tt],Ct[tt],rt):R[tt];if(!w)ht(st.x,st.y,0);else E.copy(S.normals[0]).multiplyScalar(st.x),A.copy(S.binormals[0]).multiplyScalar(st.y),f.copy(M[0]).add(E).add(A),ht(f.x,f.y,f.z)}for(let tt=1;tt<=c;tt++)for(let st=0;st<K;st++){let ct=u?W(R[st],Ct[st],rt):R[st];if(!w)ht(ct.x,ct.y,h/c*tt);else E.copy(S.normals[tt]).multiplyScalar(ct.x),A.copy(S.binormals[tt]).multiplyScalar(ct.y),f.copy(M[tt]).add(E).add(A),ht(f.x,f.y,f.z)}for(let tt=y-1;tt>=0;tt--){let st=tt/y,ct=d*Math.cos(st*Math.PI/2),wt=m*Math.sin(st*Math.PI/2)+_;for(let Mt=0,zt=F.length;Mt<zt;Mt++){let Gt=W(F[Mt],q[Mt],wt);ht(Gt.x,Gt.y,h+ct)}for(let Mt=0,zt=D.length;Mt<zt;Mt++){let Gt=D[Mt];Z=V[Mt];for(let ce=0,de=Gt.length;ce<de;ce++){let Se=W(Gt[ce],Z[ce],wt);if(!w)ht(Se.x,Se.y,h+ct);else ht(Se.x,Se.y+M[c-1].y,M[c-1].x+ct)}}}It(),ot();function It(){let tt=i.length/3;if(u){let st=0,ct=K*st;for(let wt=0;wt<j;wt++){let Mt=xt[wt];$t(Mt[2]+ct,Mt[1]+ct,Mt[0]+ct)}st=c+y*2,ct=K*st;for(let wt=0;wt<j;wt++){let Mt=xt[wt];$t(Mt[0]+ct,Mt[1]+ct,Mt[2]+ct)}}else{for(let st=0;st<j;st++){let ct=xt[st];$t(ct[2],ct[1],ct[0])}for(let st=0;st<j;st++){let ct=xt[st];$t(ct[0]+K*c,ct[1]+K*c,ct[2]+K*c)}}n.addGroup(tt,i.length/3-tt,0)}function ot(){let tt=i.length/3,st=0;ut(F,st),st+=F.length;for(let ct=0,wt=D.length;ct<wt;ct++){let Mt=D[ct];ut(Mt,st),st+=Mt.length}n.addGroup(tt,i.length/3-tt,1)}function ut(tt,st){let ct=tt.length;while(--ct>=0){let wt=ct,Mt=ct-1;if(Mt<0)Mt=tt.length-1;for(let zt=0,Gt=c+y*2;zt<Gt;zt++){let ce=K*zt,de=K*(zt+1),Se=st+wt+ce,N=st+Mt+ce,Qe=st+Mt+de,oe=st+wt+de;kt(Se,N,Qe,oe)}}}function ht(tt,st,ct){a.push(tt),a.push(st),a.push(ct)}function $t(tt,st,ct){Ut(tt),Ut(st),Ut(ct);let wt=i.length/3,Mt=g.generateTopUV(n,i,wt-3,wt-2,wt-1);qt(Mt[0]),qt(Mt[1]),qt(Mt[2])}function kt(tt,st,ct,wt){Ut(tt),Ut(st),Ut(wt),Ut(st),Ut(ct),Ut(wt);let Mt=i.length/3,zt=g.generateSideWallUV(n,i,Mt-6,Mt-3,Mt-2,Mt-1);qt(zt[0]),qt(zt[1]),qt(zt[3]),qt(zt[1]),qt(zt[2]),qt(zt[3])}function Ut(tt){i.push(a[tt*3+0]),i.push(a[tt*3+1]),i.push(a[tt*3+2])}function qt(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Bg(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new da[i.type]().fromJSON(i);return new za(n,t.options)}}var Og={generateTopUV:function(t,e,n,i,s){let r=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new lt(r,o),new lt(a,l),new lt(c,h)]},generateSideWallUV:function(t,e,n,i,s,r){let o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],m=e[s*3+1],_=e[s*3+2],y=e[r*3],p=e[r*3+1],g=e[r*3+2];if(Math.abs(a-h)<Math.abs(o-c))return[new lt(o,1-l),new lt(c,1-u),new lt(d,1-_),new lt(y,1-g)];else return[new lt(a,1-l),new lt(h,1-u),new lt(m,1-_),new lt(p,1-g)]}};function Bg(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Rn extends An{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=t/o,u=e/a,d=[],m=[],_=[],y=[];for(let p=0;p<c;p++){let g=p*u-r;for(let M=0;M<l;M++){let w=M*h-s;m.push(w,-g,0),_.push(0,0,1),y.push(M/o),y.push(1-p/a)}}for(let p=0;p<a;p++)for(let g=0;g<o;g++){let M=g+l*p,w=g+l*(p+1),S=g+1+l*(p+1),A=g+1+l*p;d.push(M,w,A),d.push(w,S,A)}this.setIndex(d),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(_,3)),this.setAttribute("uv",new Le(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ln extends An{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new P,u=new P,d=[],m=[],_=[],y=[];for(let p=0;p<=n;p++){let g=[],M=p/n,w=r+M*o,S=t*Math.cos(w),A=Math.sqrt(t*t-S*S),E=0;if(p===0&&r===0)E=0.5/e;else if(p===n&&a===Math.PI)E=-0.5/e;for(let f=0;f<=e;f++){let b=f/e,R=i+b*s;h.x=-A*Math.cos(R),h.y=S,h.z=A*Math.sin(R),m.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),y.push(b+E,1-M),g.push(l++)}c.push(g)}for(let p=0;p<n;p++)for(let g=0;g<e;g++){let M=c[p][g+1],w=c[p][g],S=c[p+1][g],A=c[p+1][g+1];if(p!==0||r>0)d.push(M,w,A);if(p!==n-1||a<Math.PI)d.push(w,S,A)}this.setIndex(d),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(_,3)),this.setAttribute("uv",new Le(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hs extends An{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new P,d=new P,m=new P;for(let _=0;_<=n;_++){let y=r+_/n*o;for(let p=0;p<=i;p++){let g=p/i*s;d.x=(t+e*Math.cos(y))*Math.cos(g),d.y=(t+e*Math.cos(y))*Math.sin(g),d.z=e*Math.sin(y),l.push(d.x,d.y,d.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),m.subVectors(d,u).normalize(),c.push(m.x,m.y,m.z),h.push(p/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let y=1;y<=i;y++){let p=(i+1)*_+y-1,g=(i+1)*(_-1)+y-1,M=(i+1)*(_-1)+y,w=(i+1)*_+y;a.push(p,g,w),a.push(g,M,w)}this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class qn extends An{constructor(t=new Ba(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new P,a=new P,l=new lt,c=new P,h=[],u=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(d,2));function _(){for(let M=0;M<e;M++)y(M);y(s===!1?e:0),g(),p()}function y(M){c=t.getPointAt(M/e,c);let w=r.normals[M],S=r.binormals[M];for(let A=0;A<=i;A++){let E=A/i*Math.PI*2,f=Math.sin(E),b=-Math.cos(E);a.x=b*w.x+f*S.x,a.y=b*w.y+f*S.y,a.z=b*w.z+f*S.z,a.normalize(),u.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=e;M++)for(let w=1;w<=i;w++){let S=(i+1)*(M-1)+(w-1),A=(i+1)*M+(w-1),E=(i+1)*M+w,f=(i+1)*(M-1)+w;m.push(S,A,f),m.push(A,E,f)}}function g(){for(let M=0;M<=e;M++)for(let w=0;w<=i;w++)l.x=M/e,l.y=w/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new qn(new da[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Bs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(ld(s))if(s.isRenderTargetTexture)jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(ld(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function vn(t){let e={};for(let n=0;n<t.length;n++){let i=Bs(t[n]);for(let s in i)e[s]=i[s]}return e}function ld(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function kg(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function wh(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return _e.workingColorSpace}var Mf={clone:Bs,merge:vn},zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $i extends as{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=kg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(i.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(i.value);break;case"m4":this.uniforms[n].value=new De().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Th extends $i{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ks extends as{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yr extends as{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Eh extends as{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ah extends as{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function lr(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function aa(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class zs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Rh extends zs{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),_=m*m,y=_*m,p=-u*y+2*u*_-u*m,g=(1+u)*y+(-1.5-2*u)*_+(-0.5+u)*m+1,M=(-1-d)*y+(1.5+d)*_+0.5*m,w=d*y-d*_;for(let S=0;S!==o;++S)s[S]=p*r[c+S]+g*r[l+S]+M*r[a+S]+w*r[h+S];return s}}class Ch extends zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=(n-e)/(i-e),h=1-c;for(let u=0;u!==o;++u)s[u]=r[l+u]*h+r[a+u]*c;return s}}class Ph extends zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Ih extends zs{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let m=(n-e)/(i-e),_=1-m;for(let y=0;y!==o;++y)s[y]=r[l+y]*_+r[a+y]*m;return s}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let _=r[l+m],y=r[a+m],p=d*u+m*2,g=h[p],M=h[p+1],w=t*u+m*2,S=c[w],A=c[w+1],E=Vg(n,e,g,S,i);s[m]=wf(E,_,M,A,y)}return s}}function wf(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function Hg(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function Vg(t,e,n,i,s){let r=(t-e)/(s-e);for(let o=0;o<8;o++){let a=wf(r,e,n,i,s)-t;if(Math.abs(a)<0.0000000001)break;let l=Hg(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class si{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(aa(t.settings))n.settings={inTangents:lr(t.settings.inTangents,Array),outTangents:lr(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ih(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(aa(this.settings))cd(this.settings.inTangents,t),cd(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(aa(this.settings))hd(this.settings.inTangents,t),hd(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Kt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Kt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){Kt("KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){Kt("KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(Im(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(!i){let h=o*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let _=e[h+m];if(_!==e[u+m]||_!==e[d+m]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let h=o*n,u=r*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)e[a+l]=e[o+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,aa(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function cd(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function hd(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=2301;class Gs extends si{constructor(t,e,n){super(t,e,n)}}Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=2300;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;class Dh extends si{constructor(t,e,n,i){super(t,e,n,i)}}Dh.prototype.ValueTypeName="color";class Lh extends si{constructor(t,e,n,i){super(t,e,n,i)}}Lh.prototype.ValueTypeName="number";class Nh extends zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),l=t*o;for(let c=l+o;l!==c;l+=4)En.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Ga extends si{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Nh(this.times,this.values,this.getValueSize(),t)}}Ga.prototype.ValueTypeName="quaternion";Ga.prototype.InterpolantFactoryMethodSmooth=void 0;class Hs extends si{constructor(t,e,n){super(t,e,n)}}Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=2300;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class Uh extends si{constructor(t,e,n,i){super(t,e,n,i)}}Uh.prototype.ValueTypeName="vector";class Fh{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],m=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Tf=new Fh;class Oh{constructor(t){if(this.manager=t!==void 0?t:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Oh.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ha extends Tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var ac=new De,ud=new P,dd=new P;class Va{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(ud),dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ac,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);e.multiply(ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var la=new P,ca=new En,yi=new P;class Wa extends Tn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(la,ca,yi),yi.x===1&&yi.y===1&&yi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(la,ca,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(la,ca,yi),yi.x===1&&yi.y===1&&yi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(la,ca,yi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var ns=new P,fd=new lt,pd=new lt;class _n extends Wa{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zr*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Zr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,fd,pd),e.subVectors(pd,fd)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zr*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Ef extends Va{constructor(){super(new _n(90,1,0.5,500));this.isPointLightShadow=!0}}class Xa extends Ha{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ef}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class qa extends Wa{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class Af extends Va{constructor(){super(new qa(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ya extends Ha{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new Af}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var cr=-90,hr=1;class go extends Tn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _n(cr,hr,t,e);i.layers=this.layers,this.add(i);let s=new _n(cr,hr,t,e);s.layers=this.layers,this.add(s);let r=new _n(cr,hr,t,e);r.layers=this.layers,this.add(r);let o=new _n(cr,hr,t,e);o.layers=this.layers,this.add(o);let a=new _n(cr,hr,t,e);a.layers=this.layers,this.add(a);let l=new _n(cr,hr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(t.isWebGLRenderer===!0)y=t.state.buffers.depth.getReversed();else y=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,3,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,4,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),y&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Bh extends _n{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var kh="\\[\\]\\.:\\/",Wg=new RegExp("["+kh+"]","g"),zh="[^"+kh+"]",Xg="[^"+kh.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",zh),Yg=/(WCOD+)?/.source.replace("WCOD",Xg),Zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zh),$g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zh),Jg=new RegExp("^"+qg+Yg+Zg+$g+"$"),Kg=["material","materials","bones","map"],ha=["__proto__","constructor","prototype"];class Rf{constructor(t,e,n){let i=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ce{constructor(t,e,n){this.path=e,this.parsedPath=n||Ce.parseTrackName(e),this.node=Ce.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ce(t,e,n);else return new Ce.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(t){let e=Jg.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Kg.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ce.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ha.includes(n)||ha.includes(e.objectIndex)||ha.includes(i)||ha.includes(s)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ce.Composite=Rf;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yy=new Float32Array(1);class _o{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){if(this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(t,n),this.phi=Math.acos(le(e/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Cf{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}class Za extends Ri{constructor(t,e=null){super();this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(this.domElement!==null)this.disconnect();this.domElement=t}disconnect(){}dispose(){}update(){}}function Gh(t,e,n,i){let s=jg(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function jg(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)jt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Kf(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Qg(t){let e=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,m=t.createBuffer();t.bindBuffer(c,m),t.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=t.HALF_FLOAT;else if(h instanceof Uint16Array)_=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=t.SHORT;else if(h instanceof Uint32Array)_=t.UNSIGNED_INT;else if(h instanceof Int32Array)_=t.INT;else if(h instanceof Int8Array)_=t.BYTE;else if(h instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(t.bindBuffer(h,l),d.length===0)t.bufferSubData(h,0,u);else{d.sort(s);let m=0;for(let _=1;_<d.length;_++){let y=d[m],p=d[_];if(p.start<=y.start+y.count+1)y.count=Math.max(y.count,p.start+p.count-y.start);else++m,d[m]=p}d.length=m+1;for(let _=0,y=d.length;_<y;_++){let p=d[_];t.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=e.get(l);if(!u||u.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var t0=`#ifdef USE_ALPHAHASH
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
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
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
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,H0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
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
#endif`,L_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N_=`#ifdef USE_ROUGHNESSMAP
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
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,V_=`float specularStrength;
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
#endif`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,vx=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,ue={alphahash_fragment:t0,alphahash_pars_fragment:e0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:s0,alphatest_pars_fragment:r0,aomap_fragment:o0,aomap_pars_fragment:a0,batching_pars_vertex:l0,batching_vertex:c0,begin_vertex:h0,beginnormal_vertex:u0,bsdfs:d0,iridescence_fragment:f0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:g0,clipping_planes_pars_vertex:_0,clipping_planes_vertex:x0,color_fragment:v0,color_pars_fragment:b0,color_pars_vertex:y0,color_vertex:S0,common:M0,defaultnormal_vertex:w0,displacementmap_pars_vertex:T0,displacementmap_vertex:E0,emissivemap_fragment:A0,emissivemap_pars_fragment:R0,colorspace_fragment:C0,colorspace_pars_fragment:P0,envmap_fragment:I0,envmap_common_pars_fragment:D0,envmap_pars_fragment:L0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:X0,envmap_vertex:U0,fog_vertex:F0,fog_pars_vertex:O0,fog_fragment:B0,fog_pars_fragment:k0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:G0,lights_lambert_fragment:H0,lights_lambert_pars_fragment:V0,lights_pars_begin:W0,lights_toon_fragment:q0,lights_toon_pars_fragment:Y0,lights_phong_fragment:Z0,lights_phong_pars_fragment:$0,lights_physical_fragment:J0,lights_physical_pars_fragment:K0,lights_fragment_begin:j0,lights_fragment_maps:Q0,lights_fragment_end:t_,lightprobes_pars_fragment:e_,logdepthbuf_fragment:n_,logdepthbuf_pars_fragment:i_,logdepthbuf_pars_vertex:s_,logdepthbuf_vertex:r_,map_fragment:o_,map_pars_fragment:a_,map_particle_fragment:l_,map_particle_pars_fragment:c_,metalnessmap_fragment:h_,metalnessmap_pars_fragment:u_,morphinstance_vertex:d_,morphcolor_vertex:f_,morphnormal_vertex:p_,morphtarget_pars_vertex:m_,morphtarget_vertex:g_,normal_fragment_begin:__,normal_fragment_maps:x_,normal_pars_fragment:v_,normal_pars_vertex:b_,normal_vertex:y_,normalmap_pars_fragment:S_,clearcoat_normal_fragment_begin:M_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:T_,iridescence_pars_fragment:E_,opaque_fragment:A_,packing:R_,premultiplied_alpha_fragment:C_,project_vertex:P_,dithering_fragment:I_,dithering_pars_fragment:D_,roughnessmap_fragment:L_,roughnessmap_pars_fragment:N_,shadowmap_pars_fragment:U_,shadowmap_pars_vertex:F_,shadowmap_vertex:O_,shadowmask_pars_fragment:B_,skinbase_vertex:k_,skinning_pars_vertex:z_,skinning_vertex:G_,skinnormal_vertex:H_,specularmap_fragment:V_,specularmap_pars_fragment:W_,tonemapping_fragment:X_,tonemapping_pars_fragment:q_,transmission_fragment:Y_,transmission_pars_fragment:Z_,uv_pars_fragment:$_,uv_pars_vertex:J_,uv_vertex:K_,worldpos_vertex:j_,background_vert:Q_,background_frag:tx,backgroundCube_vert:ex,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ox,distance_vert:ax,distance_frag:lx,equirect_vert:cx,equirect_frag:hx,linedashed_vert:ux,linedashed_frag:dx,meshbasic_vert:fx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:_x,meshmatcap_frag:xx,meshnormal_vert:vx,meshnormal_frag:bx,meshphong_vert:yx,meshphong_frag:Sx,meshphysical_vert:Mx,meshphysical_frag:wx,meshtoon_vert:Tx,meshtoon_frag:Ex,points_vert:Ax,points_frag:Rx,shadow_vert:Cx,shadow_frag:Px,sprite_vert:Ix,sprite_frag:Dx};class ja extends ei{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Pa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ni(5,5,5),s=new $i({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Ps});s.uniforms.tEquirect.value=e;let r=new qe(i,s),o=e.minFilter;if(e.minFilter===xr)e.minFilter=ti;return new go(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class Xh{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new go(1,10,null),this._boxMesh=new qe(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Is||t.mapping===rs){if(this._cubemapMaterial===null)this._cubemapMaterial=If(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Pf(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=If(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Pf(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ka(t,e,n){return new ja(t,{minFilter:xr,generateMipmaps:e,type:Ai,colorSpace:rh,depthBuffer:n})}function Mr(t,e,n){return new $i({name:t,uniforms:e,vertexShader:ue.cube_vert,fragmentShader:n,side:xn,blending:Ps,depthTest:!1,depthWrite:!1})}function Pf(t){return Mr(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function If(t){return Mr(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Lx=256,Df=256,Nx=512;class jf{constructor(t){this._cubeMapGenerator=new Xh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(co(6/s),16),Lx),o=Math.min(2*r,Df),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Ka(r,!1,!1),n.texture.minFilter=ti;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=Ux();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-0.5/(c*c),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Is||t.mapping===rs?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(co(i),Df),Nx);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Ka(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Ux(){return Mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new lt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Pi={basic:{uniforms:vn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:vn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:vn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:vn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:vn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new he(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:vn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:vn([At.points,At.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:vn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:vn([At.common,At.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:vn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:vn([At.sprite,At.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:vn([At.common,At.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:vn([At.lights,At.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Pi.physical={uniforms:vn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var $a={r:0,b:0,g:0},Fx=new De,Qf=new ie;Qf.set(-1,0,0,0,1,0,0,0,1);function Ox(t,e,n,i,s,r){let o=new he(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,m=new WeakMap,_=null;function y(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let f=E.mapping;if((f===Is||f===rs||f===oo||f===ao)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1)E=p(A);else E=e.get(E)}return E}function p(A){let E=A.background,f=m.get(A);if(f===void 0)f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(A,f);let b=A.backgroundBlurriness;if(f.texture!==E||f.version!==E.pmremVersion||f.blurriness!==b){let R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(_===null)_=new jf(t);if(f.renderTarget=_.fromTexture(E,b,f.renderTarget),f.texture!==E){if(f.texture!==null)f.texture.removeEventListener("dispose",f.onTextureDispose);E.addEventListener("dispose",f.onTextureDispose),f.texture=E}f.version=E.pmremVersion,f.blurriness=b}return f.renderTarget.texture}function g(A){let E=!1,f=y(A);if(f===null)w(o,a);else if(f&&f.isColor)w(f,1),E=!0;let b=t.xr.getEnvironmentBlendMode();if(b==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(b==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function M(A,E){let f=y(E);if(f&&f.isCubeTexture){if(c===void 0)c=new qe(new ni(1,1,1),new $i({name:"BackgroundCubeMaterial",uniforms:Bs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(E.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Qf);if(c.material.toneMapped=_e.getTransfer(f.colorSpace)!==Ue,h!==f||u!==f.version||d!==t.toneMapping)c.material.needsUpdate=!0,h=f,u=f.version,d=t.toneMapping;c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)}else if(f&&f.isTexture){if(l===void 0)l=new qe(new Rn(2,2),new $i({name:"BackgroundMaterial",uniforms:Bs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=_e.getTransfer(f.colorSpace)!==Ue,f.matrixAutoUpdate===!0)f.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(f.matrix),h!==f||u!==f.version||d!==t.toneMapping)l.material.needsUpdate=!0,h=f,u=f.version,d=t.toneMapping;l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)}}function w(A,E){A.getRGB($a,wh(t)),n.buffers.color.setClear($a.r,$a.g,$a.b,E,r)}function S(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(m=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),a=E,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,w(o,a)},render:g,addToRenderList:M,dispose:S}}function Bx(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,k,U,F,W){let K=!1,O=u(I,F,U,k);if(r!==O)r=O,c(r.object);if(K=m(I,F,U,W),K)_(I,F,U,W);if(W!==null)e.update(W,t.ELEMENT_ARRAY_BUFFER);if(K||o){if(o=!1,S(I,k,U,F),W!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer)}}function l(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function h(I){return t.deleteVertexArray(I)}function u(I,k,U,F){let W=F.wireframe===!0,K=i[k.id];if(K===void 0)K={},i[k.id]=K;let O=I.isInstancedMesh===!0?I.id:0,q=K[O];if(q===void 0)q={},K[O]=q;let V=q[U.id];if(V===void 0)V={},q[U.id]=V;let Z=V[W];if(Z===void 0)Z=d(l()),V[W]=Z;return Z}function d(I){let k=[],U=[],F=[];for(let W=0;W<n;W++)k[W]=0,U[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:F,object:I,attributes:{},index:null}}function m(I,k,U,F){let W=r.attributes,K=k.attributes,O=0,q=U.getAttributes();for(let V in q)if(q[V].location>=0){let Ct=W[V],xt=K[V];if(xt===void 0){if(V==="instanceMatrix"&&I.instanceMatrix)xt=I.instanceMatrix;if(V==="instanceColor"&&I.instanceColor)xt=I.instanceColor}if(Ct===void 0)return!0;if(Ct.attribute!==xt)return!0;if(xt&&Ct.data!==xt.data)return!0;O++}if(r.attributesNum!==O)return!0;if(r.index!==F)return!0;return!1}function _(I,k,U,F){let W={},K=k.attributes,O=0,q=U.getAttributes();for(let V in q)if(q[V].location>=0){let Ct=K[V];if(Ct===void 0){if(V==="instanceMatrix"&&I.instanceMatrix)Ct=I.instanceMatrix;if(V==="instanceColor"&&I.instanceColor)Ct=I.instanceColor}let xt={};if(xt.attribute=Ct,Ct&&Ct.data)xt.data=Ct.data;W[V]=xt,O++}r.attributes=W,r.attributesNum=O,r.index=F}function y(){let I=r.newAttributes;for(let k=0,U=I.length;k<U;k++)I[k]=0}function p(I){g(I,0)}function g(I,k){let U=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;if(U[I]=1,F[I]===0)t.enableVertexAttribArray(I),F[I]=1;if(W[I]!==k)t.vertexAttribDivisor(I,k),W[I]=k}function M(){let I=r.newAttributes,k=r.enabledAttributes;for(let U=0,F=k.length;U<F;U++)if(k[U]!==I[U])t.disableVertexAttribArray(U),k[U]=0}function w(I,k,U,F,W,K,O){if(O===!0)t.vertexAttribIPointer(I,k,U,W,K);else t.vertexAttribPointer(I,k,U,F,W,K)}function S(I,k,U,F){y();let W=F.attributes,K=U.getAttributes(),O=k.defaultAttributeValues;for(let q in K){let V=K[q];if(V.location>=0){let Z=W[q];if(Z===void 0){if(q==="instanceMatrix"&&I.instanceMatrix)Z=I.instanceMatrix;if(q==="instanceColor"&&I.instanceColor)Z=I.instanceColor}if(Z!==void 0){let Ct=Z.normalized,xt=Z.itemSize,j=e.get(Z);if(j===void 0)continue;let{buffer:rt,type:It,bytesPerElement:ot}=j,ut=It===t.INT||It===t.UNSIGNED_INT||Z.gpuType===Sc;if(Z.isInterleavedBufferAttribute){let ht=Z.data,$t=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,kt=Z.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Ut=0;Ut<V.locationSize;Ut++)g(V.location+Ut,ht.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=ht.meshPerAttribute*ht.count}else for(let Ut=0;Ut<V.locationSize;Ut++)p(V.location+Ut);t.bindBuffer(t.ARRAY_BUFFER,rt);for(let Ut=0;Ut<V.locationSize;Ut++)w(V.location+Ut,xt/V.locationSize,It,Ct,$t*ot,(kt+xt/V.locationSize*Ut)*ot,ut)}else{if(Z.isInstancedBufferAttribute){for(let ht=0;ht<V.locationSize;ht++)g(V.location+ht,Z.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=Z.meshPerAttribute*Z.count}else for(let ht=0;ht<V.locationSize;ht++)p(V.location+ht);t.bindBuffer(t.ARRAY_BUFFER,rt);for(let ht=0;ht<V.locationSize;ht++)w(V.location+ht,xt/V.locationSize,It,Ct,xt*ot,xt/V.locationSize*ht*ot,ut)}}else if(O!==void 0){let Ct=O[q];if(Ct!==void 0)switch(Ct.length){case 2:t.vertexAttrib2fv(V.location,Ct);break;case 3:t.vertexAttrib3fv(V.location,Ct);break;case 4:t.vertexAttrib4fv(V.location,Ct);break;default:t.vertexAttrib1fv(V.location,Ct)}}}}M()}function A(){R();for(let I in i){let k=i[I];for(let U in k){let F=k[U];for(let W in F){let K=F[W];for(let O in K)h(K[O].object),delete K[O];delete F[W]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;let k=i[I.id];for(let U in k){let F=k[U];for(let W in F){let K=F[W];for(let O in K)h(K[O].object),delete K[O];delete F[W]}}delete i[I.id]}function f(I){for(let k in i){let U=i[k];for(let F in U){let W=U[F];if(W[I.id]===void 0)continue;let K=W[I.id];for(let O in K)h(K[O].object),delete K[O];delete W[I.id]}}}function b(I){for(let k in i){let U=i[k],F=I.isInstancedMesh===!0?I.id:0,W=U[F];if(W===void 0)continue;for(let K in W){let O=W[K];for(let q in O)h(O[q].object),delete O[q];delete W[K]}if(delete U[F],Object.keys(U).length===0)delete i[k]}}function R(){if(D(),o=!0,r===s)return;r=s,c(r.object)}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:D,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function kx(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function zx(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){if(f!==qi&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(f){let b=f===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(f!==fi&&f!==Ei&&!b&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(f){if(f==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";f="mediump"}if(f==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),M=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),w=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:S,maxSamples:A,samples:E}}function Gx(t){let e=this,n=null,i=0,s=!1,r=!1,o=new jn,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,m){let{clippingPlanes:_,clipIntersection:y,clipShadows:p}=u,g=t.get(u);if(!s||_===null||_.length===0||r&&!p)if(r)h(null);else c();else{let M=r?0:i,w=M*4,S=g.clippingState||null;l.value=S,S=h(_,d,w,m);for(let A=0;A!==w;++A)S[A]=n[A];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(u,d,m,_){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,_!==!0||p===null){let g=m+y*4,M=d.matrixWorldInverse;if(a.getNormalMatrix(M),p===null||p.length<g)p=new Float32Array(g);for(let w=0,S=m;w!==y;++w,S+=4)o.copy(u[w]).applyMatrix4(M,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Lf=256,Hx=3,Vx=20,tp=256,ep=16,Wx=3,Xx=new P,qx=new he;class Sr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:o=Xx}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:m}=a,_=t.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null)t.background=a.getClearColor(qx);let y=new go(n,i,c);if(y.position.copy(o),y.update(a,t),a.autoClear=h,a.autoClearColor=u,a.autoClearDepth=d,a.autoClearStencil=m,t.background=_,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lf,co(t))}_fromTexture(t,e){if(t.mapping===Is||t.mapping===rs)this._setSize(t.image.length===0?Lf:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ka(t,!1,!1),n=Math.log2(t)-Hx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Ka(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=Yx(),this._integrationMaterial=Zx();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/ep);for(let r=0;r<=n;r++){let o=Sr.lodToRoughness(r,n);if(r>n-Wx)s.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let a=o>0?Math.log2(e)+0.5*Math.log2(6/(tp*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=$x();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function Yx(){return Mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tp}u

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
	`)}function Zx(){return Mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ep}},`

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
	`)}function $x(){return Mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vx}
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
	`)}function Jx(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,m=!1){if(d===null||d===void 0)return null;if(m)return o(d);return r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===oo||m===ao)if(e.has(d)){let _=e.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let y=new ja(_.height);return y.fromEquirectangularTexture(t,d),e.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,_=m===oo||m===ao,y=m===Is||m===rs;if(_||y){let p=n.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g){if(i===null)i=new Sr(t);return p=_?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture}else if(p!==void 0)return p.texture;else{let M=d.image;if(_&&M&&M.height>0||y&&M&&l(M)){if(i===null)i=new Sr(t);return p=_?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",h),p.texture}else return null}}}return d}function a(d,m){if(m===oo)d.mapping=Is;else if(m===ao)d.mapping=rs;return d}function l(d){let m=0,_=6;for(let y=0;y<_;y++)if(d[y]!==void 0)m++;return m===_}function c(d){let m=d.target;m.removeEventListener("dispose",c);let _=e.get(m);if(_!==void 0)e.delete(m),_.dispose()}function h(d){let m=d.target;m.removeEventListener("dispose",h);let _=n.get(m);if(_!==void 0)n.delete(m),_.dispose()}function u(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function Kx(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Si("WebGLRenderer: "+i+" extension not supported.");return s}}}function jx(t,e,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((_)=>delete s[_]);function a(_){l(_.target)}function l(_){if(_.index!==null)e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let y=r.get(_);if(y)e.remove(y),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),n.memory.geometries++,y}function h(_){let y=_.attributes;for(let p in y)e.update(y[p],t.ARRAY_BUFFER)}function u(_){let y=_.index,p=_.attributes.position,g=0;if(p===void 0)return;let M=y!==null?y.count:p.count-1,S=new(p.count>=65535?Ea:Ta)(Math.ceil(M/3)*6,1),A=S.array;if(y!==null){let f=y.array;g=y.version;for(let b=0,R=0;b<M;b+=3){let D=f[b+0],I=f[b+1],k=f[b+2];A[R++]=D,A[R++]=I,A[R++]=I,A[R++]=k,A[R++]=k,A[R++]=D}}else{g=p.version;for(let f=0,b=0;f<M;f+=3){let R=f+0,D=f+1,I=f+2;A[b++]=R,A[b++]=D,A[b++]=D,A[b++]=I,A[b++]=I,A[b++]=R}}S.version=g;let E=r.get(_);if(E)e.remove(E);r.set(_,S)}function d(_){let y=r.get(_);if(y){let p=_.index;if(p!==null){if(y.version<p.version)u(_)}}else u(_);return r.get(_)}function m(){for(let _ in s){let y=s[_].deref();if(y!==void 0)l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function Qx(t,e,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){t.drawElements(i,d,r,u*o),n.update(d,i,1)}function c(u,d,m){if(m===0)return;t.drawElementsInstanced(i,d,r,u*o,m),n.update(d,i,m)}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let y=0;for(let p=0;p<m;p++)y+=d[p];n.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tv(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function ev(t,e,n){let i=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let R=function(){f.dispose(),i.delete(a),a.removeEventListener("dispose",R)};if(d!==void 0)d.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;if(m===!0)w=1;if(_===!0)w=2;if(y===!0)w=3;let S=a.attributes.position.count*w,A=1;if(S>e.maxTextureSize)A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize;let E=new Float32Array(S*A*4*u),f=new Ma(E,S,A,u);f.type=Ei,f.needsUpdate=!0;let b=w*4;for(let D=0;D<u;D++){let I=p[D],k=g[D],U=M[D],F=S*A*4*D;for(let W=0;W<I.count;W++){let K=W*b;if(m===!0)s.fromBufferAttribute(I,W),E[F+K+0]=s.x,E[F+K+1]=s.y,E[F+K+2]=s.z,E[F+K+3]=0;if(_===!0)s.fromBufferAttribute(k,W),E[F+K+4]=s.x,E[F+K+5]=s.y,E[F+K+6]=s.z,E[F+K+7]=0;if(y===!0)s.fromBufferAttribute(U,W),E[F+K+8]=s.x,E[F+K+9]=s.y,E[F+K+10]=s.z,E[F+K+11]=U.itemSize===4?s.w:1}}d={count:u,texture:f,size:new lt(S,A)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function nv(t,e,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h)e.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==h)m.update(),r.set(m,h)}return d}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var iv={[mc]:"LINEAR_TONE_MAPPING",[gc]:"REINHARD_TONE_MAPPING",[_c]:"CINEON_TONE_MAPPING",[ro]:"ACES_FILMIC_TONE_MAPPING",[vc]:"AGX_TONE_MAPPING",[bc]:"NEUTRAL_TONE_MAPPING",[xc]:"CUSTOM_TONE_MAPPING"};function sv(t,e,n,i,s,r){let o=new ei(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new An;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let u=new Th({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new qe(h,u),m=new qa(-1,1,1,-1,0,1),_=null,y=null,p=!1,g,M=null,w=[],S=!1,A=performance.now();this.setSize=function(E,f){if(o.setSize(E,f),a!==null)a.setSize(E,f);if(l!==null)l.setSize(E,f);for(let b=0;b<w.length;b++){let R=w[b];if(R.setSize)R.setSize(E,f)}},this.setEffects=function(E){w=E,S=w.length>0&&w[0].isRenderPass===!0;let{width:f,height:b}=o;if(w.length>0&&a===null)a=new ei(f,b,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new ei(f,b,{type:Ai,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&w.some((D)=>D.needsDepthTexture===!0);if(R!==(o.depthTexture!==null)){if(R===!0&&c===null){if(c=new ls(f,b),r===!0)c.format=Yi,c.type=Ds}o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R}for(let D=0;D<w.length;D++){let I=w[D];if(I.setSize)I.setSize(f,b);if(R&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(E,f){if(p)return!1;if(E.toneMapping===Ti&&w.length===0)return!1;if(M=f,f!==null){let{width:b,height:R}=f;if(o.width!==b||o.height!==R)this.setSize(b,R)}if(S===!1)E.setRenderTarget(o);return g=E.toneMapping,E.toneMapping=Ti,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=g,p=!0;let f=performance.now(),b=(f-A)/1000;A=f;let R=o,D=a;for(let I=0;I<w.length;I++){let k=w[I];if(k.enabled===!1)continue;if(k.render(E,D,R,b),k.needsSwap!==!1)R=D,D=D===a?l:a}if(_!==E.outputColorSpace||y!==E.toneMapping){if(_=E.outputColorSpace,y=E.toneMapping,u.defines={},_e.getTransfer(_)===Ue)u.defines.SRGB_TRANSFER="";let I=iv[y];if(I)u.defines[I]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(M),E.render(d,m),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var np=new un,ip=new ls(1,1),sp=new Da(1),rp=new Ma,op=new xh,ap=new Pa,Nf=[],Uf=[],Ff=new Float32Array(16),Of=new Float32Array(9),Bf=new Float32Array(4);function wr(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Nf[s];if(r===void 0)r=new Float32Array(s),Nf[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function nn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function sn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Qa(t,e){let n=Uf[e];if(n===void 0)n=new Int32Array(e),Uf[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function rv(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function ov(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(nn(n,e))return;t.uniform2fv(this.addr,e),sn(n,e)}}function av(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(nn(n,e))return;t.uniform3fv(this.addr,e),sn(n,e)}}function lv(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(nn(n,e))return;t.uniform4fv(this.addr,e),sn(n,e)}}function cv(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),sn(n,e)}else{if(nn(n,i))return;Bf.set(i),t.uniformMatrix2fv(this.addr,!1,Bf),sn(n,i)}}function hv(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),sn(n,e)}else{if(nn(n,i))return;Of.set(i),t.uniformMatrix3fv(this.addr,!1,Of),sn(n,i)}}function uv(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),sn(n,e)}else{if(nn(n,i))return;Ff.set(i),t.uniformMatrix4fv(this.addr,!1,Ff),sn(n,i)}}function dv(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function fv(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(nn(n,e))return;t.uniform2iv(this.addr,e),sn(n,e)}}function pv(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(nn(n,e))return;t.uniform3iv(this.addr,e),sn(n,e)}}function mv(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(nn(n,e))return;t.uniform4iv(this.addr,e),sn(n,e)}}function gv(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function _v(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(nn(n,e))return;t.uniform2uiv(this.addr,e),sn(n,e)}}function xv(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(nn(n,e))return;t.uniform3uiv(this.addr,e),sn(n,e)}}function vv(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(nn(n,e))return;t.uniform4uiv(this.addr,e),sn(n,e)}}function tl(t){if(t.version===0)t.compareFunction=ch,t.needsUpdate=!0;return t}function bv(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=tl(ip);else r=np;n.setTexture2D(e||r,s)}function yv(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||op,s)}function Sv(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=tl(sp);else r=ap;n.setTextureCube(e||r,s)}function Mv(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||rp,s)}function wv(t){switch(t){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return _v;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return Mv}}function Tv(t,e){t.uniform1fv(this.addr,e)}function Ev(t,e){let n=wr(e,this.size,2);t.uniform2fv(this.addr,n)}function Av(t,e){let n=wr(e,this.size,3);t.uniform3fv(this.addr,n)}function Rv(t,e){let n=wr(e,this.size,4);t.uniform4fv(this.addr,n)}function Cv(t,e){let n=wr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Pv(t,e){let n=wr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Iv(t,e){let n=wr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Dv(t,e){t.uniform1iv(this.addr,e)}function Lv(t,e){t.uniform2iv(this.addr,e)}function Nv(t,e){t.uniform3iv(this.addr,e)}function Uv(t,e){t.uniform4iv(this.addr,e)}function Fv(t,e){t.uniform1uiv(this.addr,e)}function Ov(t,e){t.uniform2uiv(this.addr,e)}function Bv(t,e){t.uniform3uiv(this.addr,e)}function kv(t,e){t.uniform4uiv(this.addr,e)}function zv(t,e,n){let i=this.cache,s=e.length,r=Qa(n,s);if(!nn(i,r))t.uniform1iv(this.addr,r),sn(i,r);let o;if(this.type===t.SAMPLER_2D_SHADOW)o=tl(ip);else o=np;for(let a=0;a!==s;++a)n.setTexture2D(e[a]||o,r[a])}function Gv(t,e,n){let i=this.cache,s=e.length,r=Qa(n,s);if(!nn(i,r))t.uniform1iv(this.addr,r),sn(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||op,r[o])}function Hv(t,e,n){let i=this.cache,s=e.length,r=Qa(n,s);if(!nn(i,r))t.uniform1iv(this.addr,r),sn(i,r);let o;if(this.type===t.SAMPLER_CUBE_SHADOW)o=tl(sp);else o=ap;for(let a=0;a!==s;++a)n.setTextureCube(e[a]||o,r[a])}function Vv(t,e,n){let i=this.cache,s=e.length,r=Qa(n,s);if(!nn(i,r))t.uniform1iv(this.addr,r),sn(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||rp,r[o])}function Wv(t){switch(t){case 5126:return Tv;case 35664:return Ev;case 35665:return Av;case 35666:return Rv;case 35674:return Cv;case 35675:return Pv;case 35676:return Iv;case 5124:case 35670:return Dv;case 35667:case 35671:return Lv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return Ov;case 36295:return Bv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Vv}}class lp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wv(e.type)}}class cp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wv(e.type)}}class hp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var Hh=/(\w+)(\])?(\[|\.)?/g;function kf(t,e){t.seq.push(e),t.map[e.id]=e}function Xv(t,e,n){let i=t.name,s=i.length;Hh.lastIndex=0;while(!0){let r=Hh.exec(i),o=Hh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){kf(n,c===void 0?new lp(a,t,e):new cp(a,t,e));break}else{let u=n.map[a];if(u===void 0)u=new hp(a),kf(n,u);n=u}}}class bo{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),a=t.getUniformLocation(e,o.name);Xv(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function zf(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var qv=37297,Yv=0;function Zv(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Gf=new ie;function $v(t){_e._getMatrix(Gf,_e.workingColorSpace,t);let e=`mat3( ${Gf.elements.map((n)=>n.toFixed(4))} )`;switch(_e.getTransfer(t)){case oh:return[e,"LinearTransferOETF"];case Ue:return[e,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Hf(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Zv(t.getShaderSource(e),a)}else return r}function Jv(t,e){let n=$v(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kv={[mc]:"Linear",[gc]:"Reinhard",[_c]:"Cineon",[ro]:"ACESFilmic",[vc]:"AgX",[bc]:"Neutral",[xc]:"Custom"};function jv(t,e){let n=Kv[e];if(n===void 0)return jt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ja=new P;function Qv(){_e.getLuminanceCoefficients(Ja);let t=Ja.x.toFixed(4),e=Ja.y.toFixed(4),n=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function tb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function eb(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function nb(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function vo(t){return t!==""}function Vf(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wf(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ib=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(t){return t.replace(ib,sb)}function sb(t,e){let n=ue[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wh(n)}var rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xf(t){return t.replace(rb,ob)}function ob(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qf(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var ab={[io]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function lb(t){return ab[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cb={[rs]:"ENVMAP_MODE_REFRACTION"};function hb(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return cb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ub={[Xd]:"ENVMAP_BLENDING_MULTIPLY",[qd]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function db(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return ub[t.combine]||"ENVMAP_BLENDING_NONE"}function fb(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=lb(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hb(n),u=db(n),d=tb(n),m=eb(r),_=s.createProgram(),y,p,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(vo).join(`
`),y.length>0)y+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(vo).join(`
`),p.length>0)p+=`
`}else y=[qf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),p=[qf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ti?"#define TONE_MAPPING":"",n.toneMapping!==Ti?ue.tonemapping_pars_fragment:"",n.toneMapping!==Ti?jv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Jv("linearToOutputTexel",n.outputColorSpace),Qv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(vo).join(`
`);if(o=Wh(o),o=Vf(o,n),o=Wf(o,n),a=Wh(a),a=Vf(a,n),a=Wf(a,n),o=Xf(o),a=Xf(a),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",n.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let M=g+y+o,w=g+p+a,S=zf(s,s.VERTEX_SHADER,M),A=zf(s,s.FRAGMENT_SHADER,w);if(s.attachShader(_,S),s.attachShader(_,A),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function E(D){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(A)||"",F=I.trim(),W=k.trim(),K=U.trim(),O=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,_,S,A);else{let V=Hf(s,S,"vertex"),Z=Hf(s,A,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+V+`
`+Z)}else if(F!=="")jt("WebGLProgram: Program Info Log:",F);else if(W===""||K==="")q=!1;if(q)D.diagnostics={runnable:O,programLog:F,vertexShader:{log:W,prefix:y},fragmentShader:{log:K,prefix:p}}}s.deleteShader(S),s.deleteShader(A),f=new bo(s,_),b=nb(s,_)}let f;this.getUniforms=function(){if(f===void 0)E(this);return f};let b;this.getAttributes=function(){if(b===void 0)E(this);return b};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(_,qv);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Yv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=A,this}var pb=0;class up{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new dp(t),e.set(t,n);return n}}class dp{constructor(t){this.id=pb++,this.code=t,this.usedTimes=0}}function mb(t){return t===Ns||t===ba||t===ya}function gb(t,e,n,i,s,r){let o=new wa,a=new up,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){if(l.add(f),f===0)return"uv";return`uv${f}`}function _(f,b,R,D,I,k){let U=D.fog,F=I.geometry,W=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?D.environment:null,K=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,O=e.get(f.envMap||W,K),q=d[f.type],V=i.precision;if(f.precision!==null){if(V=i.getMaxPrecision(f.precision),V!==f.precision)jt("WebGLProgram.getParameters:",f.precision,"not supported, using",V,"instead.")}let Z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ct=Z!==void 0?Z.length:0,xt=0;if(F.morphAttributes.position!==void 0)xt=1;if(F.morphAttributes.normal!==void 0)xt=2;if(F.morphAttributes.color!==void 0)xt=3;let j,rt,It,ot;if(q){let Et=Pi[q];j=Et.vertexShader,rt=Et.fragmentShader}else{j=f.vertexShader,rt=f.fragmentShader;let Et=a.getVertexShaderStage(f),fe=a.getFragmentShaderStage(f);a.update(f,Et,fe),It=Et.id,ot=fe.id}let ut=t.getRenderTarget(),ht=t.state.buffers.depth.getReversed(),$t=I.isInstancedMesh===!0,kt=I.isBatchedMesh===!0,Ut=!!f.map,qt=!!f.matcap,tt=!!O,st=tt&&O.isPMREMTexture===!0,ct=!!f.aoMap,wt=!!f.lightMap,Mt=!!f.bumpMap&&f.wireframe===!1,zt=!!f.normalMap,Gt=!!f.displacementMap,ce=!!f.emissiveMap,de=!!f.metalnessMap,Se=!!f.roughnessMap,N=f.anisotropy>0,Qe=f.clearcoat>0,oe=f.diffuseRoughness>0,Ze=f.dispersion>0,vt=f.retroreflectivity>0,Re=f.iridescence>0,Jt=f.sheen>0,ee=f.transmission>0,tn=N&&!!f.anisotropyMap,T=Qe&&!!f.clearcoatMap,x=Qe&&!!f.clearcoatNormalMap,B=Qe&&!!f.clearcoatRoughnessMap,it=oe&&!!f.diffuseRoughnessMap,et=Re&&!!f.iridescenceMap,pt=Re&&!!f.iridescenceThicknessMap,bt=Jt&&!!f.sheenColorMap,Y=Jt&&!!f.sheenRoughnessMap,Q=!!f.specularMap,_t=!!f.specularColorMap,Wt=!!f.specularIntensityMap,C=ee&&!!f.transmissionMap,J=ee&&!!f.thicknessMap,nt=!!f.gradientMap,dt=!!f.alphaMap,Tt=f.alphaTest>0,Rt=!!f.alphaHash,Dt=!!f.extensions,mt=Ti;if(f.toneMapped){if(ut===null||ut.isXRRenderTarget===!0)mt=t.toneMapping}let ae=st?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ht={shaderID:q,shaderType:f.type,shaderName:f.name,vertexShader:j,fragmentShader:rt,defines:f.defines,customVertexShaderID:It,customFragmentShaderID:ot,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:V,batching:kt,batchingColor:kt&&I._colorsTexture!==null,instancing:$t,instancingColor:$t&&I.instanceColor!==null,instancingMorph:$t&&I.morphTexture!==null,outputColorSpace:ut===null?t.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ut,matcap:qt,envMap:tt,envMapMode:tt&&O.mapping,envMapPMREM:st,envMapMaxLod:st?ae.length-1:null,envMapSize:st?ae[0].width:null,aoMap:ct,lightMap:wt,bumpMap:Mt,normalMap:zt,displacementMap:Gt,emissiveMap:ce,normalMapObjectSpace:zt&&f.normalMapType===rf,normalMapTangentSpace:zt&&f.normalMapType===sh,packedNormalMap:zt&&f.normalMapType===sh&&mb(f.normalMap.format),metalnessMap:de,roughnessMap:Se,anisotropy:N,anisotropyMap:tn,clearcoat:Qe,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:oe,diffuseRoughnessMap:it,dispersion:Ze,retroreflection:vt,iridescence:Re,iridescenceMap:et,iridescenceThicknessMap:pt,sheen:Jt,sheenColorMap:bt,sheenRoughnessMap:Y,specularMap:Q,specularColorMap:_t,specularIntensityMap:Wt,transmission:ee,transmissionMap:C,thicknessMap:J,gradientMap:nt,opaque:f.transparent===!1&&f.blending===so&&f.alphaToCoverage===!1,alphaMap:dt,alphaTest:Tt,alphaHash:Rt,combine:f.combine,mapUv:Ut&&m(f.map.channel),aoMapUv:ct&&m(f.aoMap.channel),lightMapUv:wt&&m(f.lightMap.channel),bumpMapUv:Mt&&m(f.bumpMap.channel),normalMapUv:zt&&m(f.normalMap.channel),displacementMapUv:Gt&&m(f.displacementMap.channel),emissiveMapUv:ce&&m(f.emissiveMap.channel),metalnessMapUv:de&&m(f.metalnessMap.channel),roughnessMapUv:Se&&m(f.roughnessMap.channel),anisotropyMapUv:tn&&m(f.anisotropyMap.channel),clearcoatMapUv:T&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:et&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:Y&&m(f.sheenRoughnessMap.channel),specularMapUv:Q&&m(f.specularMap.channel),specularColorMapUv:_t&&m(f.specularColorMap.channel),specularIntensityMapUv:Wt&&m(f.specularIntensityMap.channel),transmissionMapUv:C&&m(f.transmissionMap.channel),thicknessMapUv:J&&m(f.thicknessMap.channel),alphaMapUv:dt&&m(f.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(zt||N),vertexNormals:!!F.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Ut||dt),fog:!!U,useFog:f.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||F.attributes.normal===void 0&&zt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:xt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter((Et)=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:mt,decodeVideoTexture:Ut&&f.map.isVideoTexture===!0&&_e.getTransfer(f.map.colorSpace)===Ue,decodeVideoTextureEmissive:ce&&f.emissiveMap.isVideoTexture===!0&&_e.getTransfer(f.emissiveMap.colorSpace)===Ue,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Qn,flipSided:f.side===xn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Dt&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&f.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function y(f){let b=[];if(f.shaderID)b.push(f.shaderID);else b.push(f.customVertexShaderID),b.push(f.customFragmentShaderID);if(f.defines!==void 0)for(let R in f.defines)b.push(R),b.push(f.defines[R]);if(f.isRawShaderMaterial===!1)p(b,f),g(b,f);return b.push(f.customProgramCacheKey),b.join()}function p(f,b){f.push(b.precision),f.push(b.outputColorSpace),f.push(b.envMapMode),f.push(b.envMapPMREM),f.push(b.envMapMaxLod),f.push(b.envMapSize),f.push(b.mapUv),f.push(b.alphaMapUv),f.push(b.lightMapUv),f.push(b.aoMapUv),f.push(b.bumpMapUv),f.push(b.normalMapUv),f.push(b.displacementMapUv),f.push(b.emissiveMapUv),f.push(b.metalnessMapUv),f.push(b.roughnessMapUv),f.push(b.anisotropyMapUv),f.push(b.clearcoatMapUv),f.push(b.clearcoatNormalMapUv),f.push(b.clearcoatRoughnessMapUv),f.push(b.diffuseRoughnessMapUv),f.push(b.iridescenceMapUv),f.push(b.iridescenceThicknessMapUv),f.push(b.sheenColorMapUv),f.push(b.sheenRoughnessMapUv),f.push(b.specularMapUv),f.push(b.specularColorMapUv),f.push(b.specularIntensityMapUv),f.push(b.transmissionMapUv),f.push(b.thicknessMapUv),f.push(b.combine),f.push(b.fogExp2),f.push(b.sizeAttenuation),f.push(b.morphTargetsCount),f.push(b.numSunLights),f.push(b.numDirLights),f.push(b.numPointLights),f.push(b.numSpotLights),f.push(b.numSpotLightMaps),f.push(b.numHemiLights),f.push(b.numRectAreaLights),f.push(b.numSunLightShadows),f.push(b.numDirLightShadows),f.push(b.numPointLightShadows),f.push(b.numSpotLightShadows),f.push(b.numSpotLightShadowsWithMaps),f.push(b.numLightProbeGrids),f.push(b.shadowMapType),f.push(b.toneMapping),f.push(b.numClippingPlanes),f.push(b.numClipIntersection),f.push(b.depthPacking)}function g(f,b){if(o.disableAll(),b.instancing)o.enable(0);if(b.instancingColor)o.enable(1);if(b.instancingMorph)o.enable(2);if(b.matcap)o.enable(3);if(b.envMap)o.enable(4);if(b.normalMapObjectSpace)o.enable(5);if(b.normalMapTangentSpace)o.enable(6);if(b.clearcoat)o.enable(7);if(b.iridescence)o.enable(8);if(b.alphaTest)o.enable(9);if(b.vertexColors)o.enable(10);if(b.vertexAlphas)o.enable(11);if(b.vertexUv1s)o.enable(12);if(b.vertexUv2s)o.enable(13);if(b.vertexUv3s)o.enable(14);if(b.vertexTangents)o.enable(15);if(b.anisotropy)o.enable(16);if(b.alphaHash)o.enable(17);if(b.batching)o.enable(18);if(b.dispersion)o.enable(19);if(b.retroreflection)o.enable(24);if(b.diffuseRoughness)o.enable(25);if(b.batchingColor)o.enable(20);if(b.gradientMap)o.enable(21);if(b.packedNormalMap)o.enable(22);if(b.vertexNormals)o.enable(23);if(f.push(o.mask),o.disableAll(),b.fog)o.enable(0);if(b.useFog)o.enable(1);if(b.flatShading)o.enable(2);if(b.logarithmicDepthBuffer)o.enable(3);if(b.reversedDepthBuffer)o.enable(4);if(b.skinning)o.enable(5);if(b.morphTargets)o.enable(6);if(b.morphNormals)o.enable(7);if(b.morphColors)o.enable(8);if(b.premultipliedAlpha)o.enable(9);if(b.shadowMapEnabled)o.enable(10);if(b.doubleSided)o.enable(11);if(b.flipSided)o.enable(12);if(b.useDepthPacking)o.enable(13);if(b.dithering)o.enable(14);if(b.transmission)o.enable(15);if(b.sheen)o.enable(16);if(b.opaque)o.enable(17);if(b.pointsUvs)o.enable(18);if(b.decodeVideoTexture)o.enable(19);if(b.decodeVideoTextureEmissive)o.enable(20);if(b.alphaToCoverage)o.enable(21);if(b.numLightProbeGrids>0)o.enable(22);if(b.hasPositionAttribute)o.enable(23);f.push(o.mask)}function M(f){let b=d[f.type],R;if(b){let D=Pi[b];R=Mf.clone(D.uniforms)}else R=f.uniforms;return R}function w(f,b){let R=h.get(b);if(R!==void 0)++R.usedTimes;else R=new fb(t,b,f,s),c.push(R),h.set(b,R);return R}function S(f){if(--f.usedTimes===0){let b=c.indexOf(f);c[b]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function A(f){a.remove(f)}function E(){a.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:M,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:E}}function _b(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function xb(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Yf(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Zf(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(d){let m=0;if(d.isInstancedMesh)m+=2;if(d.isSkinnedMesh)m+=1;return m}function a(d,m,_,y,p,g){let M=t[e];if(M===void 0)M={id:d.id,object:d,geometry:m,material:_,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:g},t[e]=M;else M.id=d.id,M.object=d,M.geometry=m,M.material=_,M.materialVariant=o(d),M.groupOrder=y,M.renderOrder=d.renderOrder,M.z=p,M.group=g;return e++,M}function l(d,m,_,y,p,g,M){if(M.reversedDepth===!0)p=-p;let w=a(d,m,_,y,p,g);if(_.transmission>0)i.push(w);else if(_.transparent===!0)s.push(w);else n.push(w)}function c(d,m,_,y,p,g){let M=a(d,m,_,y,p,g);if(_.transmission>0)i.unshift(M);else if(_.transparent===!0)s.unshift(M);else n.unshift(M)}function h(d,m){if(n.length>1)n.sort(d||xb);if(i.length>1)i.sort(m||Yf);if(s.length>1)s.sort(m||Yf)}function u(){for(let d=e,m=t.length;d<m;d++){let _=t[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function vb(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new Zf,t.set(i,[o]);else if(s>=r.length)o=new Zf,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function bb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new he};break;case"SpotLight":n={position:new P,direction:new P,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new he,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new he,groundColor:new he};break;case"RectAreaLight":n={color:new he,position:new P,halfWidth:new P,halfHeight:new P};break}return t[e.id]=n,n}}}function yb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var Sb=0;function Mb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function wb(t){let e=new bb,n=yb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new De,o=new De;function a(c){let h=0,u=0,d=0,m=0,_=0,y=0,p=0,g=0,M=0,w=0,S=0,A=0,E=0,f=0,b=0,R=0;c.sort(Mb);for(let I=0,k=c.length;I<k;I++){let U=c[I],{color:F,intensity:W,distance:K}=U,O=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===Ns)O=U.shadow.map.texture;else O=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)h+=F.r*W,u+=F.g*W,d+=F.b*W;else if(U.isSunLight){let q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let V=U.shadow,Z=n.get(U);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[_]=Z,i.sunShadowMap[_]=O;let Ct=V.getViewportCount();for(let xt=0;xt<Ct;xt++)i.sunShadowMatrix[y+xt]=V.getMatrix(xt),i.sunShadowCascade[y+xt]=V._cascadeData[xt];y+=Ct,_++}i.sun[m]=q,m++}else if(U.isDirectionalLight){let q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let V=U.shadow,Z=n.get(U);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=U.shadow.matrix,A++}i.directional[p]=q,p++}else if(U.isSpotLight){let q=e.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(F).multiplyScalar(W),q.distance=K,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,i.spot[M]=q;let V=U.shadow;if(U.map){if(i.spotLightMap[b]=U.map,b++,V.updateMatrices(U),U.castShadow)R++}if(i.spotLightMatrix[M]=V.matrix,U.castShadow){let Z=n.get(U);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.spotShadow[M]=Z,i.spotShadowMap[M]=O,f++}M++}else if(U.isRectAreaLight){let q=e.get(U);q.color.copy(F).multiplyScalar(W),q.halfWidth.set(U.width*0.5,0,0),q.halfHeight.set(0,U.height*0.5,0),i.rectArea[w]=q,w++}else if(U.isPointLight){let q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),q.distance=U.distance,q.decay=U.decay,U.castShadow){let V=U.shadow,Z=n.get(U);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=U.shadow.matrix,E++}i.point[g]=q,g++}else if(U.isHemisphereLight){let q=e.get(U);q.skyColor.copy(U.color).multiplyScalar(W),q.groundColor.copy(U.groundColor).multiplyScalar(W),i.hemi[S]=q,S++}}if(w>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2;else i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;if(D.sunLength!==m||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==M||D.rectAreaLength!==w||D.hemiLength!==S||D.numSunShadows!==_||D.numDirectionalShadows!==A||D.numPointShadows!==E||D.numSpotShadows!==f||D.numSpotMaps!==b)i.sun.length=m,i.directional.length=p,i.spot.length=M,i.rectArea.length=w,i.point.length=g,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,D.sunLength=m,D.directionalLength=p,D.pointLength=g,D.spotLength=M,D.rectAreaLength=w,D.hemiLength=S,D.numSunShadows=_,D.numDirectionalShadows=A,D.numPointShadows=E,D.numSpotShadows=f,D.numSpotMaps=b,i.version=Sb++}function l(c,h){let u=0,d=0,m=0,_=0,y=0,p=0,g=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let S=c[M];if(S.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(S.isSpotLight){let A=i.spot[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),_++}else if(S.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(S.width*0.5,0,0),A.halfHeight.set(0,S.height*0.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let A=i.point[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),m++}else if(S.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function $f(t){let e=new wb(t),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function o(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function a(u){i.push(u)}function l(){e.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Tb(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new $f(t),e.set(s,[a]);else if(r>=o.length)a=new $f(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}var Eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ab=`uniform sampler2D shadow_pass;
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
}`,Rb=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Cb=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Jf=new De,xo=new P,Vh=new P;function Pb(t,e,n){let i=new Rs,s=new lt,r=new lt,o=new Be,a=new Eh,l=new Ah,c={},h=n.maxTextureSize,u={[gr]:xn,[xn]:gr,[Qn]:Qn},d=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Eb,fragmentShader:Ab}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new An;_.setAttribute("position",new Mi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new qe(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=io;let g=this.type;this.render=function(E,f,b){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(E.length===0)return;if(this.type===fa)jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=io;let R=t.getRenderTarget(),D=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),k=t.state;if(k.setBlending(Ps),k.buffers.depth.getReversed()===!0)k.buffers.color.setClear(0,0,0,0);else k.buffers.color.setClear(1,1,1,1);k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=g!==this.type;if(U)f.traverse(function(F){if(F.material)if(Array.isArray(F.material))F.material.forEach((W)=>W.needsUpdate=!0);else F.material.needsUpdate=!0});for(let F=0,W=E.length;F<W;F++){let K=E[F],O=K.shadow;if(O===void 0){jt("WebGLShadowMap:",K,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let q=O.getFrameExtents();if(s.multiply(q),r.copy(O.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/q.x),s.x=r.x*q.x,O.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/q.y),s.y=r.y*q.y,O.mapSize.y=r.y}let V=t.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||U===!0){if(O.map!==null){if(O.map.depthTexture!==null)O.map.depthTexture.dispose(),O.map.depthTexture=null;O.map.dispose()}if(this.type===mr){if(K.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ei(s.x,s.y,{format:Ns,type:Ai,minFilter:ti,magFilter:ti,generateMipmaps:!1}),O.map.texture.name=K.name+".shadowMap",O.map.depthTexture=new ls(s.x,s.y,Ei),O.map.depthTexture.name=K.name+".shadowMapDepth",O.map.depthTexture.format=Ls,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Wn,O.map.depthTexture.magFilter=Wn}else{if(K.isPointLight)O.map=new ja(s.x),O.map.depthTexture=new Da(s.x,os);else O.map=new ei(s.x,s.y),O.map.depthTexture=new ls(s.x,s.y,os);if(O.map.depthTexture.name=K.name+".shadowMap",O.map.depthTexture.format=Ls,this.type===io)O.map.depthTexture.compareFunction=V?lh:ah,O.map.depthTexture.minFilter=ti,O.map.depthTexture.magFilter=ti;else O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Wn,O.map.depthTexture.magFilter=Wn}O.camera.updateProjectionMatrix()}if(O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y))O.map.setSize(s.x,s.y);let Z=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();if(K.isPointLight!==!0)O.updateMatrices(K,b);let Ct=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let xt=0;xt<Z;xt++){let j=O.getCamera(xt);if(K.isPointLight){let{camera:rt,matrix:It}=O,ot=K.distance||rt.far;if(ot!==rt.far)rt.far=ot,rt.updateProjectionMatrix();xo.setFromMatrixPosition(K.matrixWorld),rt.position.copy(xo),Vh.copy(rt.position),Vh.add(Rb[xt]),rt.up.copy(Cb[xt]),rt.lookAt(Vh),rt.updateMatrixWorld(),It.makeTranslation(-xo.x,-xo.y,-xo.z),Jf.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Jf,rt.coordinateSystem,rt.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)t.setRenderTarget(O.map,xt),t.clear();else{if(xt===0)t.setRenderTarget(O.map),t.clear();let rt=O.getViewport(xt);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),k.viewport(o)}i=O.getFrustum(xt),S(f,b,j,K,Ct,this.type)}if(O.isPointLightShadow!==!0&&this.type===mr)M(O,b);O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,t.setRenderTarget(R,D,I)};function M(E,f){let b=e.update(y);if(d.defines.VSM_SAMPLES!==E.blurSamples)d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new ei(s.x,s.y,{format:Ns,type:Ai});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(f,null,b,d,y,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(f,null,b,m,y,null)}function w(E,f,b,R){let D=null,I=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)D=I;else if(D=b.isPointLight===!0?l:a,t.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let k=D.uuid,U=f.uuid,F=c[k];if(F===void 0)F={},c[k]=F;let W=F[U];if(W===void 0)W=D.clone(),F[U]=W,f.addEventListener("dispose",A);D=W}if(D.visible=f.visible,D.wireframe=f.wireframe,R===mr)D.side=f.shadowSide!==null?f.shadowSide:f.side;else D.side=f.shadowSide!==null?f.shadowSide:u[f.side];if(D.alphaMap=f.alphaMap,D.alphaTest=f.alphaToCoverage===!0?0.5:f.alphaTest,D.map=f.map,D.clipShadows=f.clipShadows,D.clippingPlanes=f.clippingPlanes,D.clipIntersection=f.clipIntersection,D.displacementMap=f.displacementMap,D.displacementScale=f.displacementScale,D.displacementBias=f.displacementBias,D.wireframeLinewidth=f.wireframeLinewidth,D.linewidth=f.linewidth,b.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let k=t.properties.get(D);k.light=b}return D}function S(E,f,b,R,D,I){if(E.visible===!1)return;if(E.layers.test(D)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&I===mr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let F=e.update(E),W=E.material;if(Array.isArray(W)){let K=F.groups;for(let O=0,q=K.length;O<q;O++){let V=K[O],Z=W[V.materialIndex];if(Z&&Z.visible){let Ct=w(E,Z,R,I);E.onBeforeShadow(t,E,f,b,F,Ct,V),t.renderBufferDirect(b,null,F,Ct,E,V),E.onAfterShadow(t,E,f,b,F,Ct,V)}}}else if(W.visible){let K=w(E,W,R,I);E.onBeforeShadow(t,E,f,b,F,K,null),t.renderBufferDirect(b,null,F,K,E,null),E.onAfterShadow(t,E,f,b,F,K,null)}}}let U=E.children;for(let F=0,W=U.length;F<W;F++)S(U[F],f,b,R,D,I)}function A(E){E.target.removeEventListener("dispose",A);for(let b in c){let R=c[b],D=E.target.uuid;if(D in R)R[D].dispose(),delete R[D]}}}function Ib(t,e){function n(){let C=!1,J=new Be,nt=null,dt=new Be(0,0,0,0);return{setMask:function(Tt){if(nt!==Tt&&!C)t.colorMask(Tt,Tt,Tt,Tt),nt=Tt},setLocked:function(Tt){C=Tt},setClear:function(Tt,Rt,Dt,mt,ae){if(ae===!0)Tt*=mt,Rt*=mt,Dt*=mt;if(J.set(Tt,Rt,Dt,mt),dt.equals(J)===!1)t.clearColor(Tt,Rt,Dt,mt),dt.copy(J)},reset:function(){C=!1,nt=null,dt.set(-1,0,0,0)}}}function i(){let C=!1,J=!1,nt=null,dt=null,Tt=null;return{setReversed:function(Rt){if(J!==Rt){let Dt=e.get("EXT_clip_control");if(Rt)Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT);else Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);J=Rt;let mt=Tt;Tt=null,this.setClear(mt)}},getReversed:function(){return J},setTest:function(Rt){if(Rt)ht(t.DEPTH_TEST);else $t(t.DEPTH_TEST)},setMask:function(Rt){if(nt!==Rt&&!C)t.depthMask(Rt),nt=Rt},setFunc:function(Rt){if(J)Rt=pf[Rt];if(dt!==Rt){switch(Rt){case Bd:t.depthFunc(t.NEVER);break;case kd:t.depthFunc(t.ALWAYS);break;case zd:t.depthFunc(t.LESS);break;case pc:t.depthFunc(t.LEQUAL);break;case Gd:t.depthFunc(t.EQUAL);break;case Hd:t.depthFunc(t.GEQUAL);break;case Vd:t.depthFunc(t.GREATER);break;case Wd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}dt=Rt}},setLocked:function(Rt){C=Rt},setClear:function(Rt){if(Tt!==Rt){if(Tt=Rt,J)Rt=1-Rt;t.clearDepth(Rt)}},reset:function(){C=!1,nt=null,dt=null,Tt=null,J=!1}}}function s(){let C=!1,J=null,nt=null,dt=null,Tt=null,Rt=null,Dt=null,mt=null,ae=null;return{setTest:function(Ht){if(!C)if(Ht)ht(t.STENCIL_TEST);else $t(t.STENCIL_TEST)},setMask:function(Ht){if(J!==Ht&&!C)t.stencilMask(Ht),J=Ht},setFunc:function(Ht,Et,fe){if(nt!==Ht||dt!==Et||Tt!==fe)t.stencilFunc(Ht,Et,fe),nt=Ht,dt=Et,Tt=fe},setOp:function(Ht,Et,fe){if(Rt!==Ht||Dt!==Et||mt!==fe)t.stencilOp(Ht,Et,fe),Rt=Ht,Dt=Et,mt=fe},setLocked:function(Ht){C=Ht},setClear:function(Ht){if(ae!==Ht)t.clearStencil(Ht),ae=Ht},reset:function(){C=!1,J=null,nt=null,dt=null,Tt=null,Rt=null,Dt=null,mt=null,ae=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},m=new WeakMap,_=[],y=null,p=!1,g=null,M=null,w=null,S=null,A=null,E=null,f=null,b=new he(0,0,0),R=0,D=!1,I=null,k=null,U=null,F=null,W=null,K=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,V=t.getParameter(t.VERSION);if(V.indexOf("WebGL")!==-1)q=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=q>=1;else if(V.indexOf("OpenGL ES")!==-1)q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=q>=2;let Z=null,Ct={},xt=t.getParameter(t.SCISSOR_BOX),j=t.getParameter(t.VIEWPORT),rt=new Be().fromArray(xt),It=new Be().fromArray(j);function ot(C,J,nt,dt){let Tt=new Uint8Array(4),Rt=t.createTexture();t.bindTexture(C,Rt),t.texParameteri(C,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(C,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Dt=0;Dt<nt;Dt++)if(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)t.texImage3D(J,0,t.RGBA,1,1,dt,0,t.RGBA,t.UNSIGNED_BYTE,Tt);else t.texImage2D(J+Dt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Tt);return Rt}let ut={};ut[t.TEXTURE_2D]=ot(t.TEXTURE_2D,t.TEXTURE_2D,1),ut[t.TEXTURE_CUBE_MAP]=ot(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[t.TEXTURE_2D_ARRAY]=ot(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ut[t.TEXTURE_3D]=ot(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(t.DEPTH_TEST),o.setFunc(pc),zt(!1),Gt(hc),ht(t.CULL_FACE),wt(Ps);function ht(C){if(h[C]!==!0)t.enable(C),h[C]=!0}function $t(C){if(h[C]!==!1)t.disable(C),h[C]=!1}function kt(C,J){if(C===t.FRAMEBUFFER){if(d[t.DRAW_FRAMEBUFFER]===J&&d[t.READ_FRAMEBUFFER]===J)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,J),d[t.DRAW_FRAMEBUFFER]=J,d[t.READ_FRAMEBUFFER]=J,!0}if(d[C]===J)return!1;return t.bindFramebuffer(C,J),d[C]=J,!0}function Ut(C){if(C===t.FRAMEBUFFER)C=t.DRAW_FRAMEBUFFER;return d[C]||null}function qt(C,J){let nt=_,dt=!1;if(C){if(nt=m.get(J),nt===void 0)nt=[],m.set(J,nt);let Tt=C.textures;if(nt.length!==Tt.length||nt[0]!==t.COLOR_ATTACHMENT0){for(let Rt=0,Dt=Tt.length;Rt<Dt;Rt++)nt[Rt]=t.COLOR_ATTACHMENT0+Rt;nt.length=Tt.length,dt=!0}}else if(nt[0]!==t.BACK)nt[0]=t.BACK,dt=!0;if(dt)t.drawBuffers(nt)}function tt(C){if(y!==C)return t.useProgram(C),y=C,!0;return!1}let st={[_r]:t.FUNC_ADD,[vd]:t.FUNC_SUBTRACT,[bd]:t.FUNC_REVERSE_SUBTRACT};st[yd]=t.MIN,st[Sd]=t.MAX;let ct={[Md]:t.ZERO,[wd]:t.ONE,[Td]:t.SRC_COLOR,[Ad]:t.SRC_ALPHA,[Ld]:t.SRC_ALPHA_SATURATE,[Id]:t.DST_COLOR,[Cd]:t.DST_ALPHA,[Ed]:t.ONE_MINUS_SRC_COLOR,[Rd]:t.ONE_MINUS_SRC_ALPHA,[Dd]:t.ONE_MINUS_DST_COLOR,[Pd]:t.ONE_MINUS_DST_ALPHA,[Nd]:t.CONSTANT_COLOR,[Ud]:t.ONE_MINUS_CONSTANT_COLOR,[Fd]:t.CONSTANT_ALPHA,[Od]:t.ONE_MINUS_CONSTANT_ALPHA};function wt(C,J,nt,dt,Tt,Rt,Dt,mt,ae,Ht){if(C===Ps){if(p===!0)$t(t.BLEND),p=!1;return}if(p===!1)ht(t.BLEND),p=!0;if(C!==xd){if(C!==g||Ht!==D){if(M!==_r||A!==_r)t.blendEquation(t.FUNC_ADD),M=_r,A=_r;if(Ht)switch(C){case so:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case uc:t.blendFunc(t.ONE,t.ONE);break;case dc:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case fc:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Kt("WebGLState: Invalid blending: ",C);break}else switch(C){case so:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case uc:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case dc:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",C);break}w=null,S=null,E=null,f=null,b.set(0,0,0),R=0,g=C,D=Ht}return}if(Tt=Tt||J,Rt=Rt||nt,Dt=Dt||dt,J!==M||Tt!==A)t.blendEquationSeparate(st[J],st[Tt]),M=J,A=Tt;if(nt!==w||dt!==S||Rt!==E||Dt!==f)t.blendFuncSeparate(ct[nt],ct[dt],ct[Rt],ct[Dt]),w=nt,S=dt,E=Rt,f=Dt;if(mt.equals(b)===!1||ae!==R)t.blendColor(mt.r,mt.g,mt.b,ae),b.copy(mt),R=ae;g=C,D=!1}function Mt(C,J){C.side===Qn?$t(t.CULL_FACE):ht(t.CULL_FACE);let nt=C.side===xn;if(J)nt=!nt;zt(nt),C.blending===so&&C.transparent===!1?wt(Ps):wt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let dt=C.stencilWrite;if(a.setTest(dt),dt)a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass);de(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ht(t.SAMPLE_ALPHA_TO_COVERAGE):$t(t.SAMPLE_ALPHA_TO_COVERAGE)}function zt(C){if(I!==C){if(C)t.frontFace(t.CW);else t.frontFace(t.CCW);I=C}}function Gt(C){if(C!==gd){if(ht(t.CULL_FACE),C!==k)if(C===hc)t.cullFace(t.BACK);else if(C===_d)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else $t(t.CULL_FACE);k=C}function ce(C){if(C!==U){if(O)t.lineWidth(C);U=C}}function de(C,J,nt){if(C){if(ht(t.POLYGON_OFFSET_FILL),F!==J||W!==nt){if(F=J,W=nt,o.getReversed())J=-J,nt=-nt;t.polygonOffset(J,nt)}}else $t(t.POLYGON_OFFSET_FILL)}function Se(C){if(C)ht(t.SCISSOR_TEST);else $t(t.SCISSOR_TEST)}function N(C){if(C===void 0)C=t.TEXTURE0+K-1;if(Z!==C)t.activeTexture(C),Z=C}function Qe(C,J,nt){if(nt===void 0)if(Z===null)nt=t.TEXTURE0+K-1;else nt=Z;let dt=Ct[nt];if(dt===void 0)dt={type:void 0,texture:void 0},Ct[nt]=dt;if(dt.type!==C||dt.texture!==J){if(Z!==nt)t.activeTexture(nt),Z=nt;t.bindTexture(C,J||ut[C]),dt.type=C,dt.texture=J}}function oe(){let C=Ct[Z];if(C!==void 0&&C.type!==void 0)t.bindTexture(C.type,null),C.type=void 0,C.texture=void 0}function Ze(){try{t.compressedTexImage2D(...arguments)}catch(C){Kt("WebGLState:",C)}}function vt(){try{t.compressedTexImage3D(...arguments)}catch(C){Kt("WebGLState:",C)}}function Re(){try{t.texSubImage2D(...arguments)}catch(C){Kt("WebGLState:",C)}}function Jt(){try{t.texSubImage3D(...arguments)}catch(C){Kt("WebGLState:",C)}}function ee(){try{t.compressedTexSubImage2D(...arguments)}catch(C){Kt("WebGLState:",C)}}function tn(){try{t.compressedTexSubImage3D(...arguments)}catch(C){Kt("WebGLState:",C)}}function T(){try{t.texStorage2D(...arguments)}catch(C){Kt("WebGLState:",C)}}function x(){try{t.texStorage3D(...arguments)}catch(C){Kt("WebGLState:",C)}}function B(){try{t.texImage2D(...arguments)}catch(C){Kt("WebGLState:",C)}}function it(){try{t.texImage3D(...arguments)}catch(C){Kt("WebGLState:",C)}}function et(C){if(u[C]!==void 0)return u[C];else return t.getParameter(C)}function pt(C,J){if(u[C]!==J)t.pixelStorei(C,J),u[C]=J}function bt(C){if(rt.equals(C)===!1)t.scissor(C.x,C.y,C.z,C.w),rt.copy(C)}function Y(C){if(It.equals(C)===!1)t.viewport(C.x,C.y,C.z,C.w),It.copy(C)}function Q(C,J){let nt=c.get(J);if(nt===void 0)nt=new WeakMap,c.set(J,nt);let dt=nt.get(C);if(dt===void 0)dt=t.getUniformBlockIndex(J,C.name),t.uniformBlockBinding(J,dt,dt),nt.set(C,dt)}function _t(C,J,nt){let Tt=c.get(J).get(C);if(l[Tt]!==nt)t.bindBufferBase(t.UNIFORM_BUFFER,Tt,nt),l[Tt]=nt}function Wt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,Ct={},d={},l={},m=new WeakMap,_=[],y=null,p=!1,g=null,M=null,w=null,S=null,A=null,E=null,f=null,b=new he(0,0,0),R=0,D=!1,I=null,k=null,U=null,F=null,W=null,rt.set(0,0,t.canvas.width,t.canvas.height),It.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:$t,bindFramebuffer:kt,getBoundFramebuffer:Ut,drawBuffers:qt,useProgram:tt,setBlending:wt,setMaterial:Mt,setFlipSided:zt,setCullFace:Gt,setLineWidth:ce,setPolygonOffset:de,setScissorTest:Se,activeTexture:N,bindTexture:Qe,unbindTexture:oe,compressedTexImage2D:Ze,compressedTexImage3D:vt,texImage2D:B,texImage3D:it,pixelStorei:pt,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:_t,texStorage2D:T,texStorage3D:x,texSubImage2D:Re,texSubImage3D:Jt,compressedTexSubImage2D:ee,compressedTexSubImage3D:tn,scissor:bt,viewport:Y,reset:Wt}}function Db(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,u=new Set,d,m=new WeakMap,_=new Set,y=new FinalizationRegistry((T)=>_.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function g(T,x){return p?new OffscreenCanvas(T,x):jr("canvas")}function M(T,x,B){let it=1,et=tn(T);if(et.width>B||et.height>B)it=B/Math.max(et.width,et.height);if(it<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let pt=Math.floor(it*et.width),bt=Math.floor(it*et.height);if(d===void 0)d=g(pt,bt);let Y=x?g(pt,bt):d;return Y.width=pt,Y.height=bt,Y.getContext("2d").drawImage(T,0,0,pt,bt),jt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+pt+"x"+bt+")."),Y}else{if("data"in T)jt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+").");return T}return T}function w(T){if(T.type===Ei&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return T.generateMipmaps}function S(T){t.generateMipmap(T)}function A(T){if(T.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function E(T,x,B,it,et,pt=!1){if(T!==null){if(t[T]!==void 0)return t[T];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let bt;if(it){if(bt=e.get("EXT_texture_norm16"),!bt)jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Y=x;if(x===t.RED){if(B===t.FLOAT)Y=t.R32F;if(B===t.HALF_FLOAT)Y=t.R16F;if(B===t.UNSIGNED_BYTE)Y=t.R8;if(B===t.UNSIGNED_SHORT&&bt)Y=bt.R16_EXT;if(B===t.SHORT&&bt)Y=bt.R16_SNORM_EXT}if(x===t.RED_INTEGER){if(B===t.UNSIGNED_BYTE)Y=t.R8UI;if(B===t.UNSIGNED_SHORT)Y=t.R16UI;if(B===t.UNSIGNED_INT)Y=t.R32UI;if(B===t.BYTE)Y=t.R8I;if(B===t.SHORT)Y=t.R16I;if(B===t.INT)Y=t.R32I}if(x===t.RG){if(B===t.FLOAT)Y=t.RG32F;if(B===t.HALF_FLOAT)Y=t.RG16F;if(B===t.UNSIGNED_BYTE)Y=t.RG8;if(B===t.UNSIGNED_SHORT&&bt)Y=bt.RG16_EXT;if(B===t.SHORT&&bt)Y=bt.RG16_SNORM_EXT}if(x===t.RG_INTEGER){if(B===t.UNSIGNED_BYTE)Y=t.RG8UI;if(B===t.UNSIGNED_SHORT)Y=t.RG16UI;if(B===t.UNSIGNED_INT)Y=t.RG32UI;if(B===t.BYTE)Y=t.RG8I;if(B===t.SHORT)Y=t.RG16I;if(B===t.INT)Y=t.RG32I}if(x===t.RGB_INTEGER){if(B===t.UNSIGNED_BYTE)Y=t.RGB8UI;if(B===t.UNSIGNED_SHORT)Y=t.RGB16UI;if(B===t.UNSIGNED_INT)Y=t.RGB32UI;if(B===t.BYTE)Y=t.RGB8I;if(B===t.SHORT)Y=t.RGB16I;if(B===t.INT)Y=t.RGB32I}if(x===t.RGBA_INTEGER){if(B===t.UNSIGNED_BYTE)Y=t.RGBA8UI;if(B===t.UNSIGNED_SHORT)Y=t.RGBA16UI;if(B===t.UNSIGNED_INT)Y=t.RGBA32UI;if(B===t.BYTE)Y=t.RGBA8I;if(B===t.SHORT)Y=t.RGBA16I;if(B===t.INT)Y=t.RGBA32I}if(x===t.RGB){if(B===t.UNSIGNED_SHORT&&bt)Y=bt.RGB16_EXT;if(B===t.SHORT&&bt)Y=bt.RGB16_SNORM_EXT;if(B===t.UNSIGNED_INT_5_9_9_9_REV)Y=t.RGB9_E5;if(B===t.UNSIGNED_INT_10F_11F_11F_REV)Y=t.R11F_G11F_B10F}if(x===t.RGBA){let Q=pt?oh:_e.getTransfer(et);if(B===t.FLOAT)Y=t.RGBA32F;if(B===t.HALF_FLOAT)Y=t.RGBA16F;if(B===t.UNSIGNED_BYTE)Y=Q===Ue?t.SRGB8_ALPHA8:t.RGBA8;if(B===t.UNSIGNED_SHORT&&bt)Y=bt.RGBA16_EXT;if(B===t.SHORT&&bt)Y=bt.RGBA16_SNORM_EXT;if(B===t.UNSIGNED_SHORT_4_4_4_4)Y=t.RGBA4;if(B===t.UNSIGNED_SHORT_5_5_5_1)Y=t.RGB5_A1}if(Y===t.R16F||Y===t.R32F||Y===t.RG16F||Y===t.RG32F||Y===t.RGBA16F||Y===t.RGBA32F)e.get("EXT_color_buffer_float");return Y}function f(T,x){let B;if(T){if(x===null||x===os||x===Ds)B=t.DEPTH24_STENCIL8;else if(x===Ei)B=t.DEPTH32F_STENCIL8;else if(x===lo)B=t.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(x===null||x===os||x===Ds)B=t.DEPTH_COMPONENT24;else if(x===Ei)B=t.DEPTH_COMPONENT32F;else if(x===lo)B=t.DEPTH_COMPONENT16;return B}function b(T,x){if(w(T)===!0||T.isFramebufferTexture&&T.minFilter!==Wn&&T.minFilter!==ti)return Math.log2(Math.max(x.width,x.height))+1;else if(T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return x.mipmaps.length;else return 1}function R(T){let x=new WeakRef(T);i.get(T).__ref=x,_.add(x),y.register(T,x,x)}function D(T){let x=i.get(T).__ref;if(x===void 0)return;_.delete(x),y.unregister(x)}function I(T){U(T.target)}function k(T){F(T.target)}function U(T){if(T.removeEventListener("dispose",I),D(T),K(T),T.isVideoTexture)h.delete(T);if(T.isHTMLTexture)u.delete(T)}function F(T){T.removeEventListener("dispose",k),D(T),q(T)}function W(){for(let T of _){let x=T.deref();if(x===void 0)continue;if(x.isRenderTarget===!0)F(x);else U(x)}_.clear(),u.clear()}function K(T){let x=i.get(T);if(x.__webglInit===void 0)return;let B=T.source,it=m.get(B);if(it){let et=it[x.__cacheKey];if(et.usedTimes--,et.usedTimes===0)O(T);if(Object.keys(it).length===0)m.delete(B)}i.remove(T)}function O(T){let x=i.get(T);t.deleteTexture(x.__webglTexture);let B=T.source,it=m.get(B);delete it[x.__cacheKey],o.memory.textures--}function q(T){let x=i.get(T);if(x.__depthDisposeCallback)x.__depthDisposeCallback();let B=T.depthTexture;if(B&&B.renderTarget===T)U(B);if(T.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(x.__webglFramebuffer[et]))for(let pt=0;pt<x.__webglFramebuffer[et].length;pt++)t.deleteFramebuffer(x.__webglFramebuffer[et][pt]);else t.deleteFramebuffer(x.__webglFramebuffer[et]);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer[et])}else{if(Array.isArray(x.__webglFramebuffer))for(let et=0;et<x.__webglFramebuffer.length;et++)t.deleteFramebuffer(x.__webglFramebuffer[et]);else t.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer);if(x.__webglMultisampledFramebuffer)t.deleteFramebuffer(x.__webglMultisampledFramebuffer);if(x.__webglColorRenderbuffer){for(let et=0;et<x.__webglColorRenderbuffer.length;et++)if(x.__webglColorRenderbuffer[et])t.deleteRenderbuffer(x.__webglColorRenderbuffer[et])}if(x.__webglDepthRenderbuffer)t.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let it=T.textures;for(let et=0,pt=it.length;et<pt;et++){let bt=i.get(it[et]);if(bt.__webglTexture)t.deleteTexture(bt.__webglTexture),o.memory.textures--;i.remove(it[et])}i.remove(T)}let V=0;function Z(){V=0}function Ct(){return V}function xt(T){V=T}function j(){let T=V;if(T>=s.maxTextures)jt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures);return V+=1,T}function rt(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function It(T,x){let B=i.get(T);if(T.isVideoTexture)Jt(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){let it=T.image;if(it===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(B,T,x);return}}else if(T.isExternalTexture)B.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+x)}function ot(T,x){let B=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){wt(B,T,x);return}else if(T.isExternalTexture)B.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+x)}function ut(T,x){let B=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){wt(B,T,x);return}n.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+x)}function ht(T,x){let B=i.get(T);if(T.version>0&&B.__version!==T.version){Mt(B,T,x);return}n.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+x)}let $t={[Zd]:t.REPEAT,[pa]:t.CLAMP_TO_EDGE,[$d]:t.MIRRORED_REPEAT},kt={[Wn]:t.NEAREST,[ma]:t.NEAREST_MIPMAP_NEAREST,[yc]:t.NEAREST_MIPMAP_LINEAR,[ti]:t.LINEAR,[Jd]:t.LINEAR_MIPMAP_NEAREST,[xr]:t.LINEAR_MIPMAP_LINEAR},Ut={[of]:t.NEVER,[ch]:t.ALWAYS,[af]:t.LESS,[ah]:t.LEQUAL,[lf]:t.EQUAL,[lh]:t.GEQUAL,[cf]:t.GREATER,[hf]:t.NOTEQUAL};function qt(T,x){let{magFilter:B,minFilter:it}=x;if(x.type===Ei&&x.format!==Ls&&x.format!==Yi&&e.has("OES_texture_float_linear")===!1){if(B!==Wn||it!==Wn&&it!==ma)Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");B=Wn,it=it!==Wn&&it!==ti&&x.mipmaps.length>0?ma:Wn}if(t.texParameteri(T,t.TEXTURE_WRAP_S,$t[x.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,$t[x.wrapT]),T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)t.texParameteri(T,t.TEXTURE_WRAP_R,$t[x.wrapR]);if(t.texParameteri(T,t.TEXTURE_MAG_FILTER,kt[B]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,kt[it]),x.compareFunction)t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,Ut[x.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Wn)return;if(x.minFilter!==yc&&x.minFilter!==xr)return;if(x.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let et=e.get("EXT_texture_filter_anisotropic");t.texParameterf(T,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function tt(T,x){let B=!1;if(T.__webglInit===void 0)T.__webglInit=!0,x.addEventListener("dispose",I),R(x);let it=x.source,et=m.get(it);if(et===void 0)et={},m.set(it,et);let pt=rt(x);if(pt!==T.__cacheKey){if(et[pt]===void 0)et[pt]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,B=!0;et[pt].usedTimes++;let bt=et[T.__cacheKey];if(bt!==void 0){if(et[T.__cacheKey].usedTimes--,bt.usedTimes===0)O(x)}T.__cacheKey=pt,T.__webglTexture=et[pt].texture}return B}function st(T,x,B){return Math.floor(Math.floor(T/B)/x)}function ct(T,x,B,it){let pt=T.updateRanges;if(pt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,x.width,x.height,B,it,x.data);else{pt.sort((Wt,C)=>Wt.start-C.start);let bt=0;for(let Wt=1;Wt<pt.length;Wt++){let C=pt[bt],J=pt[Wt],nt=C.start+C.count,dt=st(J.start,x.width,4),Tt=st(C.start,x.width,4);if(J.start<=nt+1&&dt===Tt&&st(J.start+J.count-1,x.width,4)===dt)C.count=Math.max(C.count,J.start+J.count-C.start);else++bt,pt[bt]=J}pt.length=bt+1;let Y=n.getParameter(t.UNPACK_ROW_LENGTH),Q=n.getParameter(t.UNPACK_SKIP_PIXELS),_t=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,x.width);for(let Wt=0,C=pt.length;Wt<C;Wt++){let J=pt[Wt],nt=Math.floor(J.start/4),dt=Math.ceil(J.count/4),Tt=nt%x.width,Rt=Math.floor(nt/x.width),Dt=dt,mt=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Tt),n.pixelStorei(t.UNPACK_SKIP_ROWS,Rt),n.texSubImage2D(t.TEXTURE_2D,0,Tt,Rt,Dt,1,B,it,x.data)}T.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Y),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(t.UNPACK_SKIP_ROWS,_t)}}function wt(T,x,B){let it=t.TEXTURE_2D;if(x.isDataArrayTexture||x.isCompressedArrayTexture)it=t.TEXTURE_2D_ARRAY;if(x.isData3DTexture)it=t.TEXTURE_3D;let et=tt(T,x),pt=x.source;n.bindTexture(it,T.__webglTexture,t.TEXTURE0+B);let bt=i.get(pt);if(pt.version!==bt.__version||et===!0){if(n.activeTexture(t.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let mt=_e.getPrimaries(_e.workingColorSpace),ae=x.colorSpace===Us?null:_e.getPrimaries(x.colorSpace),Ht=x.colorSpace===Us||mt===ae?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=M(x.image,!1,s.maxTextureSize);Q=ee(x,Q);let _t=r.convert(x.format,x.colorSpace),Wt=r.convert(x.type),C=E(x.internalFormat,_t,Wt,x.normalized,x.colorSpace,x.isVideoTexture);qt(it,x);let J,nt=x.mipmaps,dt=x.isVideoTexture!==!0,Tt=bt.__version===void 0||et===!0,Rt=pt.dataReady,Dt=b(x,Q);if(x.isDepthTexture){if(C=f(x.format===Yi,x.type),Tt)if(dt)n.texStorage2D(t.TEXTURE_2D,1,C,Q.width,Q.height);else n.texImage2D(t.TEXTURE_2D,0,C,Q.width,Q.height,0,_t,Wt,null)}else if(x.isDataTexture)if(nt.length>0){if(dt&&Tt)n.texStorage2D(t.TEXTURE_2D,Dt,C,nt[0].width,nt[0].height);for(let mt=0,ae=nt.length;mt<ae;mt++)if(J=nt[mt],dt){if(Rt)n.texSubImage2D(t.TEXTURE_2D,mt,0,0,J.width,J.height,_t,Wt,J.data)}else n.texImage2D(t.TEXTURE_2D,mt,C,J.width,J.height,0,_t,Wt,J.data);x.generateMipmaps=!1}else if(dt){if(Tt)n.texStorage2D(t.TEXTURE_2D,Dt,C,Q.width,Q.height);if(Rt)ct(x,Q,_t,Wt)}else n.texImage2D(t.TEXTURE_2D,0,C,Q.width,Q.height,0,_t,Wt,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){if(dt&&Tt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Dt,C,nt[0].width,nt[0].height,Q.depth);for(let mt=0,ae=nt.length;mt<ae;mt++)if(J=nt[mt],x.format!==qi)if(_t!==null)if(dt){if(Rt)if(x.layerUpdates.size>0){let Ht=Gh(J.width,J.height,x.format,x.type);for(let Et of x.layerUpdates){let fe=J.data.subarray(Et*Ht/J.data.BYTES_PER_ELEMENT,(Et+1)*Ht/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,mt,0,0,Et,J.width,J.height,1,_t,fe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,mt,0,0,0,J.width,J.height,Q.depth,_t,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,mt,C,J.width,J.height,Q.depth,0,J.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(dt){if(Rt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,mt,0,0,0,J.width,J.height,Q.depth,_t,Wt,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,mt,C,J.width,J.height,Q.depth,0,_t,Wt,J.data);if(x.layerUpdates.size>0)x.clearLayerUpdates()}else{if(dt&&Tt)n.texStorage2D(t.TEXTURE_2D,Dt,C,nt[0].width,nt[0].height);for(let mt=0,ae=nt.length;mt<ae;mt++)if(J=nt[mt],x.format!==qi)if(_t!==null)if(dt){if(Rt)n.compressedTexSubImage2D(t.TEXTURE_2D,mt,0,0,J.width,J.height,_t,J.data)}else n.compressedTexImage2D(t.TEXTURE_2D,mt,C,J.width,J.height,0,J.data);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(dt){if(Rt)n.texSubImage2D(t.TEXTURE_2D,mt,0,0,J.width,J.height,_t,Wt,J.data)}else n.texImage2D(t.TEXTURE_2D,mt,C,J.width,J.height,0,_t,Wt,J.data)}else if(x.isDataArrayTexture)if(dt){if(Tt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Dt,C,Q.width,Q.height,Q.depth);if(Rt)if(x.layerUpdates.size>0){let mt=Gh(Q.width,Q.height,x.format,x.type);for(let ae of x.layerUpdates){let Ht=Q.data.subarray(ae*mt/Q.data.BYTES_PER_ELEMENT,(ae+1)*mt/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ae,Q.width,Q.height,1,_t,Wt,Ht)}x.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_t,Wt,Q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,C,Q.width,Q.height,Q.depth,0,_t,Wt,Q.data);else if(x.isData3DTexture)if(dt){if(Tt)n.texStorage3D(t.TEXTURE_3D,Dt,C,Q.width,Q.height,Q.depth);if(Rt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_t,Wt,Q.data)}else n.texImage3D(t.TEXTURE_3D,0,C,Q.width,Q.height,Q.depth,0,_t,Wt,Q.data);else if(x.isFramebufferTexture){if(Tt)if(dt)n.texStorage2D(t.TEXTURE_2D,Dt,C,Q.width,Q.height);else{let mt=Q.width,ae=Q.height;for(let Ht=0;Ht<Dt;Ht++)n.texImage2D(t.TEXTURE_2D,Ht,C,mt,ae,0,_t,Wt,null),mt>>=1,ae>>=1}}else if(x.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let mt=t.canvas;if(mt.getAttribute("content")!=="drawable")mt.setAttribute("content","drawable");if(!Q.hasAttribute("drawable"))Q.setAttribute("drawable","");if(Q.parentNode!==mt){mt.appendChild(Q),u.add(x),mt.onpaint=(fe)=>{let $e=fe.changedElements;for(let Jn of u)if($e.includes(Jn.image))Jn.needsUpdate=!0},mt.requestPaint();return}let ae;try{ae=mt.getElementImageDefaultSize(Q)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;mt.requestPaint();return}let Ht=Math.ceil(ae.width),Et=Math.ceil(ae.height);if(Ht===0||Et===0)return;if(Tt||T.__width!==Ht||T.__height!==Et)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Ht,Et,0,t.RGBA,t.UNSIGNED_BYTE,null),T.__width=Ht,T.__height=Et;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,Q,{width:Ht,height:Et}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(nt.length>0){if(dt&&Tt){let mt=tn(nt[0]);n.texStorage2D(t.TEXTURE_2D,Dt,C,mt.width,mt.height)}for(let mt=0,ae=nt.length;mt<ae;mt++)if(J=nt[mt],dt){if(Rt)n.texSubImage2D(t.TEXTURE_2D,mt,0,0,_t,Wt,J)}else n.texImage2D(t.TEXTURE_2D,mt,C,_t,Wt,J);x.generateMipmaps=!1}else if(dt){if(Tt){let mt=tn(Q);n.texStorage2D(t.TEXTURE_2D,Dt,C,mt.width,mt.height)}if(Rt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,_t,Wt,Q)}else n.texImage2D(t.TEXTURE_2D,0,C,_t,Wt,Q);if(w(x)&&x.mipmapsAutoUpdate===!0)S(it);if(bt.__version=pt.version,x.onUpdate)x.onUpdate(x)}T.__version=x.version}function Mt(T,x,B){if(x.image.length!==6)return;let it=tt(T,x),et=x.source;n.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+B);let pt=i.get(et);if(et.version!==pt.__version||it===!0){n.activeTexture(t.TEXTURE0+B);let bt=_e.getPrimaries(_e.workingColorSpace),Y=x.colorSpace===Us?null:_e.getPrimaries(x.colorSpace),Q=x.colorSpace===Us||bt===Y?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let _t=x.isCompressedTexture||x.image[0].isCompressedTexture,Wt=x.image[0]&&x.image[0].isDataTexture,C=[];for(let Et=0;Et<6;Et++){if(!_t&&!Wt)C[Et]=M(x.image[Et],!0,s.maxCubemapSize);else C[Et]=Wt?x.image[Et].image:x.image[Et];C[Et]=ee(x,C[Et])}let J=C[0],nt=r.convert(x.format,x.colorSpace),dt=r.convert(x.type),Tt=E(x.internalFormat,nt,dt,x.normalized,x.colorSpace),Rt=x.isVideoTexture!==!0,Dt=pt.__version===void 0||it===!0,mt=et.dataReady,ae=b(x,J);qt(t.TEXTURE_CUBE_MAP,x);let Ht;if(x.isDepthTexture){if(Tt=f(x.format===Yi,x.type),Dt)if(Rt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Tt,J.width,J.height);else for(let Et=0;Et<6;Et++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,J.width,J.height,0,nt,dt,null)}else if(_t){if(Rt&&Dt)n.texStorage2D(t.TEXTURE_CUBE_MAP,ae,Tt,J.width,J.height);for(let Et=0;Et<6;Et++){Ht=C[Et].mipmaps;for(let fe=0;fe<Ht.length;fe++){let $e=Ht[fe];if(x.format!==qi)if(nt!==null)if(Rt){if(mt)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fe,0,0,$e.width,$e.height,nt,$e.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fe,Tt,$e.width,$e.height,0,$e.data);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Rt){if(mt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fe,0,0,$e.width,$e.height,nt,dt,$e.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fe,Tt,$e.width,$e.height,0,nt,dt,$e.data)}}}else{if(Ht=x.mipmaps,Rt&&Dt){if(Ht.length>0)ae++;let Et=tn(C[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ae,Tt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Wt){if(Rt){if(mt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,C[Et].width,C[Et].height,nt,dt,C[Et].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,C[Et].width,C[Et].height,0,nt,dt,C[Et].data);for(let fe=0;fe<Ht.length;fe++){let Jn=Ht[fe].image[Et].image;if(Rt){if(mt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fe+1,0,0,Jn.width,Jn.height,nt,dt,Jn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fe+1,Tt,Jn.width,Jn.height,0,nt,dt,Jn.data)}}else{if(Rt){if(mt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,nt,dt,C[Et])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,nt,dt,C[Et]);for(let fe=0;fe<Ht.length;fe++){let $e=Ht[fe];if(Rt){if(mt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fe+1,0,0,nt,dt,$e.image[Et])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fe+1,Tt,nt,dt,$e.image[Et])}}}if(w(x)&&x.mipmapsAutoUpdate===!0)S(t.TEXTURE_CUBE_MAP);if(pt.__version=et.version,x.onUpdate)x.onUpdate(x)}T.__version=x.version}function zt(T,x,B,it,et,pt){let bt=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),Q=E(B.internalFormat,bt,Y,B.normalized,B.colorSpace),_t=i.get(x),Wt=i.get(B);if(Wt.__renderTarget=x,!_t.__hasExternalTextures){let C=Math.max(1,x.width>>pt),J=Math.max(1,x.height>>pt);if(et===t.TEXTURE_3D||et===t.TEXTURE_2D_ARRAY)n.texImage3D(et,pt,Q,C,J,x.depth,0,bt,Y,null);else n.texImage2D(et,pt,Q,C,J,0,bt,Y,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,T),Re(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,it,et,Wt.__webglTexture,0,vt(x));else if(et===t.TEXTURE_2D||et>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,it,et,Wt.__webglTexture,pt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Gt(T,x,B){if(t.bindRenderbuffer(t.RENDERBUFFER,T),x.depthBuffer){let it=x.depthTexture,et=it&&it.isDepthTexture?it.type:null,pt=f(x.stencilBuffer,et),bt=x.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(Re(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(x),pt,x.width,x.height);else if(B)t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(x),pt,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,pt,x.width,x.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,bt,t.RENDERBUFFER,T)}else{let it=x.textures;for(let et=0;et<it.length;et++){let pt=it[et],bt=r.convert(pt.format,pt.colorSpace),Y=r.convert(pt.type),Q=E(pt.internalFormat,bt,Y,pt.normalized,pt.colorSpace);if(Re(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(x),Q,x.width,x.height);else if(B)t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(x),Q,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,Q,x.width,x.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ce(T,x,B){let it=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(x.depthTexture);et.__renderTarget=x;let pt=it?x.depthTexture.image[0]:x.depthTexture.image;if(!et.__webglTexture||pt.width!==x.width||pt.height!==x.height)pt.width=x.width,pt.height=x.height,x.depthTexture.needsUpdate=!0;if(it)ht(x.depthTexture,0);else It(x.depthTexture,0);let bt=et.__webglTexture,Y=vt(x),Q=it?t.TEXTURE_CUBE_MAP_POSITIVE_X+B:t.TEXTURE_2D,_t=x.depthTexture.format===Yi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ls)if(Re(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_t,Q,bt,0,Y);else t.framebufferTexture2D(t.FRAMEBUFFER,_t,Q,bt,0);else if(x.depthTexture.format===Yi)if(Re(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_t,Q,bt,0,Y);else t.framebufferTexture2D(t.FRAMEBUFFER,_t,Q,bt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(T){let x=i.get(T),B=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let it=T.depthTexture;if(x.__depthDisposeCallback)x.__depthDisposeCallback();if(it){let et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=it}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let it=0;it<6;it++)ce(x.__webglFramebuffer[it],T,it);else if(T.texture.mipmaps.length>0)ce(x.__webglFramebuffer[0],T,0);else ce(x.__webglFramebuffer,T,0);else if(B){x.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[it]),x.__webglDepthbuffer[it]===void 0)x.__webglDepthbuffer[it]=t.createRenderbuffer(),Gt(x.__webglDepthbuffer[it],T,!1);else{let et=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pt=x.__webglDepthbuffer[it];t.bindRenderbuffer(t.RENDERBUFFER,pt),t.framebufferRenderbuffer(t.FRAMEBUFFER,et,t.RENDERBUFFER,pt)}}else{if(T.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer);if(x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=t.createRenderbuffer(),Gt(x.__webglDepthbuffer,T,!1);else{let et=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pt=x.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,pt),t.framebufferRenderbuffer(t.FRAMEBUFFER,et,t.RENDERBUFFER,pt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Se(T,x,B){let it=i.get(T);if(x!==void 0)zt(it.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(B!==void 0)de(T)}function N(T){let x=T.texture,B=i.get(T),it=i.get(x);T.addEventListener("dispose",k),R(T);let et=T.textures,pt=T.isWebGLCubeRenderTarget===!0,bt=et.length>1;if(!bt){if(it.__webglTexture===void 0)it.__webglTexture=t.createTexture();it.__version=x.version,o.memory.textures++}if(pt){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let Q=0;Q<x.mipmaps.length;Q++)B.__webglFramebuffer[Y][Q]=t.createFramebuffer()}else B.__webglFramebuffer[Y]=t.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)B.__webglFramebuffer[Y]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(bt)for(let Y=0,Q=et.length;Y<Q;Y++){let _t=i.get(et[Y]);if(_t.__webglTexture===void 0)_t.__webglTexture=t.createTexture(),o.memory.textures++}if(T.samples>0&&Re(T)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<et.length;Y++){let Q=et[Y];B.__webglColorRenderbuffer[Y]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let _t=r.convert(Q.format,Q.colorSpace),Wt=r.convert(Q.type),C=E(Q.internalFormat,_t,Wt,Q.normalized,Q.colorSpace,T.isXRRenderTarget===!0),J=vt(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,C,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer)B.__webglDepthRenderbuffer=t.createRenderbuffer(),Gt(B.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(pt){n.bindTexture(t.TEXTURE_CUBE_MAP,it.__webglTexture),qt(t.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)zt(B.__webglFramebuffer[Y][Q],T,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Q);else zt(B.__webglFramebuffer[Y],T,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);if(w(x))S(t.TEXTURE_CUBE_MAP);else if(x.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}else if(bt){for(let Y=0,Q=et.length;Y<Q;Y++){let _t=et[Y],Wt=i.get(_t),C=t.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)C=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(C,Wt.__webglTexture),qt(C,_t),zt(B.__webglFramebuffer,T,_t,t.COLOR_ATTACHMENT0+Y,C,0),w(_t))S(C)}n.unbindTexture()}else{let Y=t.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)Y=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(Y,it.__webglTexture),qt(Y,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)zt(B.__webglFramebuffer[Q],T,x,t.COLOR_ATTACHMENT0,Y,Q);else zt(B.__webglFramebuffer,T,x,t.COLOR_ATTACHMENT0,Y,0);if(w(x))S(Y);else if(x.mipmaps.length>0)t.texParameteri(Y,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}if(T.depthBuffer)de(T)}function Qe(T){let x=T.textures;for(let B=0,it=x.length;B<it;B++){let et=x[B];if(w(et)&&et.mipmapsAutoUpdate===!0){let pt=A(T),bt=i.get(et).__webglTexture;n.bindTexture(pt,bt),S(pt),n.unbindTexture()}}}let oe=[];function Ze(T){if(T.samples>0){if(Re(T)===!1){let{textures:x,width:B,height:it}=T,et=t.COLOR_BUFFER_BIT,pt=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,bt=i.get(T),Y=x.length>1;if(Y)for(let _t=0;_t<x.length;_t++)n.bindFramebuffer(t.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,bt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let _t=0;_t<x.length;_t++){if(T.resolveDepthBuffer){if(T.depthBuffer)et|=t.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)et|=t.STENCIL_BUFFER_BIT}if(Y){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let Wt=i.get(x[_t]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Wt,0)}if(t.blitFramebuffer(0,0,B,it,0,0,B,it,et,t.NEAREST),l===!0){if(oe.length=0,oe.push(t.COLOR_ATTACHMENT0+_t),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)oe.push(pt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,oe)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Y)for(let _t=0;_t<x.length;_t++){n.bindFramebuffer(t.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let Wt=i.get(x[_t]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,bt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.TEXTURE_2D,Wt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[x])}}}function vt(T){return Math.min(s.maxSamples,T.samples)}function Re(T){let x=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Jt(T){let x=o.render.frame;if(h.get(T)!==x)h.set(T,x),T.update()}function ee(T,x){let{colorSpace:B,format:it,type:et}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return x;if(B!==rh&&B!==Us)if(_e.getTransfer(B)===Ue){if(it!==qi||et!==fi)jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Kt("WebGLTextures: Unsupported texture color space:",B);return x}function tn(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)c.width=T.displayWidth,c.height=T.displayHeight;else c.width=T.width,c.height=T.height;return c}this.allocateTextureUnit=j,this.resetTextureUnits=Z,this.getTextureUnits=Ct,this.setTextureUnits=xt,this.setTexture2D=It,this.setTexture2DArray=ot,this.setTexture3D=ut,this.setTextureCube=ht,this.rebindTextures=Se,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=Re,this.dispose=W}function Lb(t,e){function n(i,s=Us){let r,o=_e.getTransfer(s);if(i===fi)return t.UNSIGNED_BYTE;if(i===Mc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===wc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Qd)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===tf)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Kd)return t.BYTE;if(i===jd)return t.SHORT;if(i===lo)return t.UNSIGNED_SHORT;if(i===Sc)return t.INT;if(i===os)return t.UNSIGNED_INT;if(i===Ei)return t.FLOAT;if(i===Ai)return t.HALF_FLOAT;if(i===ef)return t.ALPHA;if(i===nf)return t.RGB;if(i===qi)return t.RGBA;if(i===Ls)return t.DEPTH_COMPONENT;if(i===Yi)return t.DEPTH_STENCIL;if(i===sf)return t.RED;if(i===Tc)return t.RED_INTEGER;if(i===Ns)return t.RG;if(i===Ec)return t.RG_INTEGER;if(i===Ac)return t.RGBA_INTEGER;if(i===ga||i===_a||i===xa||i===va)if(o===Ue)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rc||i===Cc||i===Pc||i===Ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dc||i===Lc||i===Nc||i===Uc||i===Fc||i===ba||i===Oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dc||i===Lc)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Uc)return r.COMPRESSED_R11_EAC;if(i===Fc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ba)return r.COMPRESSED_RG11_EAC;if(i===Oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bc||i===kc||i===zc||i===Gc||i===Hc||i===Vc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===$c||i===Jc||i===Kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$c)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jc||i===Qc||i===th)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===jc)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===eh||i===nh||i===ya||i===ih)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===eh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ds)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var Nb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ub=`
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

}`;class fp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new La(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new $i({vertexShader:Nb,fragmentShader:Ub,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new Rn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pp extends Ri{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,u=null,d=null,m=null,_=typeof XRWebGLBinding<"u",y=new fp,p={},g=e.getContextAttributes(),M=null,w=null,S=[],A=[],E=new lt,f=null,b=null,R=new _n;R.viewport=new Be;let D=new _n;D.viewport=new Be;let I=[R,D],k=new Bh,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let rt=S[j];if(rt===void 0)rt=new uo,S[j]=rt;return rt.getTargetRaySpace()},this.getControllerGrip=function(j){let rt=S[j];if(rt===void 0)rt=new uo,S[j]=rt;return rt.getGripSpace()},this.getHand=function(j){let rt=S[j];if(rt===void 0)rt=new uo,S[j]=rt;return rt.getHandSpace()};function W(j){let rt=A.indexOf(j.inputSource);if(rt===-1)return;let It=S[rt];if(It!==void 0)It.update(j.inputSource,j.frame,l||r),It.dispatchEvent({type:j.type,data:j.inputSource})}function K(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",O);for(let j=0;j<S.length;j++){let rt=A[j];if(rt===null)continue;A[j]=null,S[j].disconnect(rt)}U=null,F=null,y.reset();for(let j in p)delete p[j];if(t.setRenderTarget(M),d=null,u=null,h=null,i=null,w=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(f),t.setSize(E.width,E.height,!1),b!==null){let j=b.camera;j.fov=b.fov,j.zoom=b.zoom,j.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){if(s=j,n.isPresenting===!0)jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){if(o=j,n.isPresenting===!0)jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&_)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",K),i.addEventListener("inputsourceschange",O),g.xrCompatible!==!0)await e.makeXRCompatible();if(f=t.getPixelRatio(),t.getSize(E),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let It={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,It),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new ei(d.framebufferWidth,d.framebufferHeight,{format:qi,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let It=null,ot=null,ut=null;if(g.depth)ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=g.stencil?Yi:Ls,ot=g.stencil?Ds:os;let ht={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(ht),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new ei(u.textureWidth,u.textureHeight,{format:qi,type:fi,depthTexture:new ls(u.textureWidth,u.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),xt.setContext(i),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function O(j){for(let rt=0;rt<j.removed.length;rt++){let It=j.removed[rt],ot=A.indexOf(It);if(ot>=0)A[ot]=null,S[ot].disconnect(It)}for(let rt=0;rt<j.added.length;rt++){let It=j.added[rt],ot=A.indexOf(It);if(ot===-1){for(let ht=0;ht<S.length;ht++)if(ht>=A.length){A.push(It),ot=ht;break}else if(A[ht]===null){A[ht]=It,ot=ht;break}if(ot===-1)break}let ut=S[ot];if(ut)ut.connect(It)}}function q(j,rt){if(rt===null)j.matrixWorld.copy(j.matrix);else j.matrixWorld.multiplyMatrices(rt.matrixWorld,j.matrix);j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let{near:rt,far:It}=j;if(y.texture!==null){if(y.depthNear>0)rt=y.depthNear;if(y.depthFar>0)It=y.depthFar}if(k.near=D.near=R.near=rt,k.far=D.far=R.far=It,U!==k.near||F!==k.far)i.updateRenderState({depthNear:k.near,depthFar:k.far}),U=k.near,F=k.far;k.layers.mask=j.layers.mask|6,R.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let ot=j.parent,ut=k.cameras;q(k,ot);for(let ht=0;ht<ut.length;ht++)q(ut[ht],ot);if(k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),b===null&&j.isPerspectiveCamera)b={camera:j,fov:j.fov,zoom:j.zoom};V(j,k,ot)};function V(j,rt,It){if(It===null)j.matrix.copy(rt.matrixWorld);else j.matrix.copy(It.matrixWorld),j.matrix.invert(),j.matrix.multiply(rt.matrixWorld);if(j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse),j.isPerspectiveCamera)j.fov=fr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1}this.getCamera=function(){return k},this.getFoveation=function(){if(u===null&&d===null)return;return a},this.setFoveation=function(j){if(a=j,u!==null)u.fixedFoveation=j;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=j},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(k)},this.getCameraTexture=function(j){return p[j]};let Z=null;function Ct(j,rt){if(c=rt.getViewerPose(l||r),m=rt,c!==null){let It=c.views;if(d!==null)t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w);let ot=!1;if(It.length!==k.cameras.length)k.cameras.length=0,ot=!0;for(let kt=0;kt<It.length;kt++){let Ut=It[kt],qt=null;if(d!==null)qt=d.getViewport(Ut);else{let st=h.getViewSubImage(u,Ut);if(qt=st.viewport,kt===0)t.setRenderTargetTextures(w,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(w)}let tt=I[kt];if(tt===void 0)tt=new _n,tt.layers.enable(kt),tt.viewport=new Be,I[kt]=tt;if(tt.matrix.fromArray(Ut.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ut.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(qt.x,qt.y,qt.width,qt.height),kt===0)k.matrix.copy(tt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);if(ot===!0)k.cameras.push(tt)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let kt=h.getDepthInformation(It[0]);if(kt&&kt.isValid&&kt.texture)y.init(kt,i.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let kt=0;kt<It.length;kt++){let Ut=It[kt].camera;if(Ut){let qt=p[Ut];if(!qt)qt=new La,p[Ut]=qt;let tt=h.getCameraImage(Ut);qt.sourceTexture=tt}}}}for(let It=0;It<S.length;It++){let ot=A[It],ut=S[It];if(ot!==null&&ut!==void 0)ut.update(ot,rt,l||r)}if(Z)Z(j,rt);if(rt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:rt});m=null}let xt=new Kf;xt.setAnimationLoop(Ct),this.setAnimationLoop=function(j){Z=j},this.dispose=function(){}}}var Fb=new De,mp=new ie;mp.set(-1,0,0,0,1,0,0,0,1);function Ob(t,e){function n(p,g){if(p.matrixAutoUpdate===!0)p.updateMatrix();g.value.copy(p.matrix)}function i(p,g){if(g.color.getRGB(p.fogColor.value,wh(t)),g.isFog)p.fogNear.value=g.near,p.fogFar.value=g.far;else if(g.isFogExp2)p.fogDensity.value=g.density}function s(p,g,M,w,S){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(p,g);else if(g.isMeshLambertMaterial){if(r(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(p,g),u(p,g);else if(g.isMeshPhongMaterial){if(r(p,g),h(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(p,g),d(p,g),g.isMeshPhysicalMaterial)m(p,g,S)}else if(g.isMeshMatcapMaterial)r(p,g),_(p,g);else if(g.isMeshDepthMaterial)r(p,g);else if(g.isMeshDistanceMaterial)r(p,g),y(p,g);else if(g.isMeshNormalMaterial)r(p,g);else if(g.isLineBasicMaterial){if(o(p,g),g.isLineDashedMaterial)a(p,g)}else if(g.isPointsMaterial)l(p,g,M,w);else if(g.isSpriteMaterial)c(p,g);else if(g.isShadowMaterial)p.color.value.copy(g.color),p.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(p,g){if(p.opacity.value=g.opacity,g.color)p.diffuse.value.copy(g.color);if(g.emissive)p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.bumpMap){if(p.bumpMap.value=g.bumpMap,n(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===xn)p.bumpScale.value*=-1}if(g.normalMap){if(p.normalMap.value=g.normalMap,n(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===xn)p.normalScale.value.negate()}if(g.displacementMap)p.displacementMap.value=g.displacementMap,n(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias;if(g.emissiveMap)p.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,p.emissiveMapTransform);if(g.specularMap)p.specularMap.value=g.specularMap,n(g.specularMap,p.specularMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest;let M=e.get(g),{envMap:w,envMapRotation:S}=M;if(w){if(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(mp);p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio}if(g.lightMap)p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,p.lightMapTransform);if(g.aoMap)p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,p.aoMapTransform)}function o(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map)p.map.value=g.map,n(g.map,p.mapTransform)}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,w){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=w*0.5,g.map)p.map.value=g.map,n(g.map,p.uvTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function c(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,0.0001)}function u(p,g){if(g.gradientMap)p.gradientMap.value=g.gradientMap}function d(p,g){if(p.metalness.value=g.metalness,g.metalnessMap)p.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=g.roughness,g.roughnessMap)p.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,p.roughnessMapTransform);if(g.envMap)p.envMapIntensity.value=g.envMapIntensity}function m(p,g,M){if(p.ior.value=g.ior,g.diffuseRoughness>0){if(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(g.sheen>0){if(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)p.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,p.sheenColorMapTransform);if(g.sheenRoughnessMap)p.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)p.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,p.clearcoatMapTransform);if(g.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(p.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xn)p.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)p.dispersion.value=g.dispersion;if(g.retroreflectivity>0)p.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)p.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,p.iridescenceMapTransform);if(g.iridescenceThicknessMap)p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(g.transmission>0){if(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap)p.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=g.thickness,g.thicknessMap)p.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)p.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap)p.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,p.specularColorMapTransform);if(g.specularIntensityMap)p.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,p.specularIntensityMapTransform)}function _(p,g){if(g.matcap)p.matcap.value=g.matcap}function y(p,g){let M=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Bb(t,e,n,i){let s={},r={};function o(M,w){let S=w.program;i.uniformBlockBinding(M,S,s[M.id])}function a(M,w){let S=s[M.id];if(S===void 0)_(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",p);let A=w.program;i.updateUBOMapping(M,A);let E=e.render.frame;if(r[M.id]!==E)c(M),r[M.id]=E}function l(M){let w=t.createBuffer(),{__size:S,usage:A}=M;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,S,A),t.bindBuffer(t.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],{uniforms:S,__cache:A}=M;t.bindBuffer(t.UNIFORM_BUFFER,w);for(let E=0,f=S.length;E<f;E++){let b=S[E];if(Array.isArray(b))for(let R=0,D=b.length;R<D;R++)h(b[R],E,R,A);else h(b,E,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(M,w,S,A){if(d(M,w,S,A)===!0){let{__offset:E,value:f}=M;if(Array.isArray(f)){let b=0;for(let R=0;R<f.length;R++){let D=f[R],I=y(D,!0);u(D,M.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,M.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,M.__data)}}function u(M,w,S){if(typeof M==="number"||typeof M==="boolean")w[S]=M;else if(M.isMatrix3)w[S]=M.elements[0],w[S+1]=M.elements[1],w[S+2]=M.elements[2],w[S+3]=0,w[S+4]=M.elements[3],w[S+5]=M.elements[4],w[S+6]=M.elements[5],w[S+7]=0,w[S+8]=M.elements[6],w[S+9]=M.elements[7],w[S+10]=M.elements[8],w[S+11]=0;else if(ArrayBuffer.isView(M))w.set(M.subarray(0,w.length-S),S);else M.toArray(w,S)}function d(M,w,S,A){let E=M.value,f=w+"_"+S;if(Array.isArray(E)){if(A[f]===void 0)A[f]=[];let b=A[f],R=!1;for(let D=0;D<E.length;D++)if(m(E[D],b,D)===!0)R=!0;return R}return m(E,A,f)}function m(M,w,S){if(w[S]===void 0){if(typeof M==="number"||typeof M==="boolean")w[S]=M;else if(ArrayBuffer.isView(M))w[S]=M.slice();else w[S]=M.clone();return!0}else{let A=w[S];if(typeof M==="number"||typeof M==="boolean"){if(A!==M)return w[S]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function _(M){let w=M.uniforms,S=0,A=16;for(let f=0,b=w.length;f<b;f++){let R=Array.isArray(w[f])?w[f]:[w[f]];for(let D=0,I=R.length;D<I;D++){let k=R[D],U=Array.isArray(k.value)?k.value:[k.value],F=Array.isArray(w[f])||Array.isArray(k.value),W=S;for(let O=0,q=U.length;O<q;O++){let V=U[O],Z=y(V,F),Ct=S%A,xt=Ct%Z.boundary,j=Ct+xt;if(S+=xt,j!==0&&A-j<Z.storage)S+=A-j;if(O===0)W=S;S+=Z.storage}let K=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new K((S-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let E=S%A;if(E>0)S+=A-E;return M.__size=S,M.__cache={},this}function y(M,w){let S={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")S.boundary=4,S.storage=4;else if(M.isVector2)S.boundary=8,S.storage=8;else if(M.isVector3||M.isColor)S.boundary=16,S.storage=12;else if(M.isVector4)S.boundary=16,S.storage=16;else if(M.isMatrix3)S.boundary=16,S.storage=48;else if(M.isMatrix4)S.boundary=16,S.storage=64;else if(M.isTexture)jt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))S.boundary=16,S.storage=M.byteLength;else jt("WebGLRenderer: Unsupported uniform value type.",M);if(w===!0)S.boundary=16,S.storage=Math.ceil(S.storage/16)*16;return S}function p(M){let w=M.target;w.removeEventListener("dispose",p),t.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let M in s)t.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var kb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function zb(){if(Ci===null)Ci=new Aa(kb,16,16,Ns,Ai),Ci.name="DFG_LUT",Ci.minFilter=ti,Ci.magFilter=ti,Ci.wrapS=pa,Ci.wrapT=pa,Ci.generateMipmaps=!1,Ci.needsUpdate=!0;return Ci}class qh{constructor(t={}){let{canvas:e=uf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=fi}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let _=d,y=new Set([Ac,Ec,Tc]),p=new Set([fi,os,lo,Ds,Mc,wc]),g=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,A=null,E=[],f=[],b=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,I=null,k=null,U=null,F=null;this._outputColorSpace=Sa;let W=0,K=0,O=null,q=-1,V=null,Z=new Be,Ct=new Be,xt=null,j=new he(0),rt=0,{width:It,height:ot}=e,ut=1,ht=null,$t=null,kt=new Be(0,0,It,ot),Ut=new Be(0,0,It,ot),qt=!1,tt=new Rs,st=new Ca,ct=!1,wt=!1,Mt=new De,zt=new P,Gt=new Be,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function Se(){return O===null?ut:1}let N=n;function Qe(v,L){return e.getContext(v,L)}let oe,Ze,vt,Re,Jt,ee,tn,T,x,B,it,et,pt,bt,Y,Q,_t,Wt,C,J,nt,dt,Tt;try{let v={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${md}`);if(e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),N===null){if(N=Qe("webgl2",v),N===null)if(Qe("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(v){throw e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),Kt("WebGLRenderer: "+v.message),v}function Rt(){if(oe=new Kx(N),oe.init(),nt=new Lb(N,oe),Ze=new zx(N,oe,t,nt),vt=new Ib(N,oe),Ze.reversedDepthBuffer&&u)vt.buffers.depth.setReversed(!0);k=N.createFramebuffer(),U=N.createFramebuffer(),F=N.createFramebuffer(),Re=new tv(N),Jt=new _b,ee=new Db(N,oe,vt,Jt,Ze,nt,Re),tn=new Jx(R),T=new Qg(N),dt=new Bx(N,T),x=new jx(N,T,Re,dt),B=new nv(N,x,T,dt,Re),Wt=new ev(N,Ze,ee),Y=new Gx(Jt),it=new gb(R,tn,oe,Ze,dt,Y),et=new Ob(R,Jt),pt=new vb,bt=new Tb(oe),_t=new Ox(R,tn,vt,B,m,a),Q=new Pb(R,B,Ze),Tt=new Bb(N,Re,Ze,vt),C=new kx(N,oe,Re),J=new Qx(N,oe,Re),Re.programs=it.programs,R.capabilities=Ze,R.extensions=oe,R.properties=Jt,R.renderLists=pt,R.shadowMap=Q,R.state=vt,R.info=Re}if(_!==fi)b=new sv(_,e.width,e.height,o,i,s);let Dt=new pp(R,N);this.xr=Dt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let v=oe.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=oe.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(v){if(v===void 0||v===ut)return;ut=v,this.setSize(It,ot,!1)},this.getSize=function(v){return v.set(It,ot)},this.setSize=function(v,L,X=!0){if(Dt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(It=v,ot=L,e.width=Math.floor(v*ut),e.height=Math.floor(L*ut),X===!0)e.style.width=v+"px",e.style.height=L+"px";if(b!==null)b.setSize(e.width,e.height);this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(It*ut,ot*ut).floor()},this.setDrawingBufferSize=function(v,L,X){if(It=v,ot=L,ut=X,e.width=Math.floor(v*X),e.height=Math.floor(L*X),b!==null)b.setSize(e.width,e.height);this.setViewport(0,0,v,L)},this.setEffects=function(v){if(_===fi){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Z)},this.getViewport=function(v){return v.copy(kt)},this.setViewport=function(v,L,X,z){if(v.isVector4)kt.set(v.x,v.y,v.z,v.w);else kt.set(v,L,X,z);vt.viewport(Z.copy(kt).multiplyScalar(Se()).round())},this.getScissor=function(v){return v.copy(Ut)},this.setScissor=function(v,L,X,z){if(v.isVector4)Ut.set(v.x,v.y,v.z,v.w);else Ut.set(v,L,X,z);vt.scissor(Ct.copy(Ut).multiplyScalar(Se()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(v){vt.setScissorTest(qt=v)},this.setOpaqueSort=function(v){ht=v},this.setTransparentSort=function(v){$t=v},this.getClearColor=function(v){return v.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,X=!0){let z=0;if(v){let G=!1;if(O!==null){let yt=O.texture.format;G=y.has(yt)}if(G){let yt=O.texture.type,Ft=p.has(yt),St=_t.getClearColor(),Pt=_t.getClearAlpha(),{r:Xt,g:Qt,b:ge}=St;if(Ft)g[0]=Xt,g[1]=Qt,g[2]=ge,g[3]=Pt,N.clearBufferuiv(N.COLOR,0,g);else M[0]=Xt,M[1]=Qt,M[2]=ge,M[3]=Pt,N.clearBufferiv(N.COLOR,0,M)}else z|=N.COLOR_BUFFER_BIT}if(L)z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(X)z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(z!==0)N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),I=v},this.dispose=function(){if(e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),b!==null)b.dispose();_t.dispose(),pt.dispose(),bt.dispose(),ee.dispose(),Jt.dispose(),tn.dispose(),B.dispose(),x.dispose(),dt.dispose(),Tt.dispose(),it.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",wu),Dt.removeEventListener("sessionend",Tu),vs.stop()};function mt(v){v.preventDefault(),dh("WebGLRenderer: Context Lost."),D=!0}function ae(){dh("WebGLRenderer: Context Restored."),D=!1;let v=Re.autoReset,L=Q.enabled,X=Q.autoUpdate,z=Q.needsUpdate,G=Q.type;Rt(),Re.autoReset=v,Q.enabled=L,Q.autoUpdate=X,Q.needsUpdate=z,Q.type=G}function Ht(v){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Et(v){let L=v.target;L.removeEventListener("dispose",Et),fe(L)}function fe(v){$e(v),Jt.remove(v)}function $e(v){let L=Jt.get(v).programs;if(L!==void 0){if(L.forEach(function(X){it.releaseProgram(X)}),v.isShaderMaterial||v.isNodeMaterial)it.releaseShaderCache(v)}}this.renderBufferDirect=function(v,L,X,z,G,yt){if(L===null)L=ce;let Ft=G.isMesh&&G.matrixWorld.determinantAffine()<0,St=Em(v,L,X,z,G);vt.setMaterial(z,Ft);let Pt=X.index,Xt=1;if(z.wireframe===!0){if(Pt=x.getWireframeAttribute(X),Pt===void 0)return;Xt=2}let Qt=X.drawRange,ge=X.attributes.position,Bt=Qt.start*Xt,me=(Qt.start+Qt.count)*Xt;if(yt!==null)Bt=Math.max(Bt,yt.start*Xt),me=Math.min(me,(yt.start+yt.count)*Xt);if(Pt!==null)Bt=Math.max(Bt,0),me=Math.min(me,Pt.count);else if(ge!==void 0&&ge!==null)Bt=Math.max(Bt,0),me=Math.min(me,ge.count);let Xe=me-Bt;if(Xe<0||Xe===1/0)return;dt.setup(G,z,St,X,Pt);let Fe,Ne=C;if(Pt!==null)Fe=T.get(Pt),Ne=J,Ne.setIndex(Fe);if(G.isMesh)if(z.wireframe===!0)vt.setLineWidth(z.wireframeLinewidth*Se()),Ne.setMode(N.LINES);else Ne.setMode(N.TRIANGLES);else if(G.isLine){let fn=z.linewidth;if(fn===void 0)fn=1;if(vt.setLineWidth(fn*Se()),G.isLineSegments)Ne.setMode(N.LINES);else if(G.isLineLoop)Ne.setMode(N.LINE_LOOP);else Ne.setMode(N.LINE_STRIP)}else if(G.isPoints)Ne.setMode(N.POINTS);else if(G.isSprite)Ne.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(!oe.get("WEBGL_multi_draw")){let{_multiDrawStarts:fn,_multiDrawCounts:Ot,_multiDrawCount:wn}=G,Me=Pt?T.get(Pt).bytesPerElement:1,bs=Jt.get(z).currentProgram.getUniforms();for(let pn=0;pn<wn;pn++)bs.setValue(N,"_gl_DrawID",pn),Ne.render(fn[pn]/Me,Ot[pn])}else Ne.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)Ne.renderInstances(Bt,Xe,G.count);else if(X.isInstancedBufferGeometry){let fn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ot=Math.min(X.instanceCount,fn);Ne.renderInstances(Bt,Xe,Ot)}else Ne.render(Bt,Xe)};function Jn(v,L,X,z){if(I!==null&&v.isNodeMaterial)I.setObject(z,v);if(ct===!0)Y.setState(v,X,!1);if(v.transparent===!0&&v.side===Qn&&v.forceSinglePass===!1)v.side=xn,v.needsUpdate=!0,zr(v,L,z),v.side=gr,v.needsUpdate=!0,zr(v,L,z),v.side=Qn;else zr(v,L,z)}this.compile=function(v,L,X=null){if(X===null)X=v;if(I!==null)I.renderStart(v,L,X);if(A=bt.get(X),A.init(L),f.push(A),X.traverseVisible(function(G){if(G.isLight&&G.layers.test(L.layers)){if(A.pushLight(G),G.castShadow)A.pushShadow(G)}}),v!==X)v.traverseVisible(function(G){if(G.isLight&&G.layers.test(L.layers)){if(A.pushLight(G),G.castShadow)A.pushShadow(G)}});if(A.setupLights(),I!==null)I.updateLights(A.state.lightsArray);if(wt=this.localClippingEnabled,ct=Y.init(this.clippingPlanes,wt),ct===!0)Y.setGlobalState(this.clippingPlanes,L);if(I!==null)Q.render(A.state.shadowsArray,X,L);let z=new Set;if(v.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let yt=G.material;if(yt)if(Array.isArray(yt))for(let Ft=0;Ft<yt.length;Ft++){let St=yt[Ft];Jn(St,X,L,G),z.add(St)}else Jn(yt,X,L,G),z.add(yt)}),A=f.pop(),I!==null)I.renderEnd();return z},this.compileAsync=function(v,L,X=null){let z=this.compile(v,L,X);return new Promise((G)=>{function yt(){if(z.forEach(function(Ft){let Pt=Jt.get(Ft).currentProgram;if(Pt===void 0||Pt.isReady())z.delete(Ft)}),z.size===0){G(v);return}setTimeout(yt,10)}if(oe.get("KHR_parallel_shader_compile")!==null)yt();else setTimeout(yt,10)})};let Ul=null;function wm(v){if(Ul)Ul(v)}function wu(){vs.stop()}function Tu(){vs.start()}let vs=new Kf;if(vs.setAnimationLoop(wm),typeof self<"u")vs.setContext(self);this.setAnimationLoop=function(v){Ul=v,Dt.setAnimationLoop(v),v===null?vs.stop():vs.start()},Dt.addEventListener("sessionstart",wu),Dt.addEventListener("sessionend",Tu),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(I!==null)I.renderStart(v,L);let X=Dt.enabled===!0&&Dt.isPresenting===!0,z=b!==null&&(O===null||X)&&b.begin(R,O);if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(L.parent===null&&L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(Dt.enabled===!0&&Dt.isPresenting===!0&&(b===null||b.isCompositing()===!1)){if(Dt.cameraAutoUpdate===!0)Dt.updateCamera(L);L=Dt.getCamera()}if(v.isScene===!0)v.onBeforeRender(R,v,L,O);if(A=bt.get(v,f.length),A.init(L),A.state.textureUnits=ee.getTextureUnits(),f.push(A),Mt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera)st.setFromArrayCamera(L);else tt.setFromProjectionMatrix(Mt,uh,L.reversedDepth);if(wt=this.localClippingEnabled,ct=Y.init(this.clippingPlanes,wt),S=pt.get(v,E.length),S.init(),E.push(S),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){let Ft=R.xr.getDepthSensingMesh();if(Ft!==null)Fl(Ft,L,-1/0,R.sortObjects)}if(Fl(v,L,0,R.sortObjects),S.finish(),I!==null)I.updateLights(A.state.lightsArray);if(R.sortObjects===!0)S.sort(ht,$t);if(de=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,de)_t.addToRenderList(S,v);if(this.info.autoReset===!0)this.info.reset();if(ct===!0)Y.beginShadows();let G=A.state.shadowsArray;if(Q.render(G,v,L),ct===!0)Y.endShadows();if((z&&b.hasRenderPass())===!1){let Ft=S.opaque,St=S.transmissive;if(A.setupLights(),L.isArrayCamera){let Pt=L.cameras;if(St.length>0)for(let Xt=0,Qt=Pt.length;Xt<Qt;Xt++){let ge=Pt[Xt];Au(Ft,St,v,ge)}if(de)_t.render(v);for(let Xt=0,Qt=Pt.length;Xt<Qt;Xt++){let ge=Pt[Xt];Eu(S,v,ge,ge.viewport)}}else{if(St.length>0)Au(Ft,St,v,L);if(de)_t.render(v);Eu(S,v,L)}}if(O!==null&&K===0)ee.updateMultisampleRenderTarget(O),ee.updateRenderTargetMipmap(O);if(z)b.end(R);if(v.isScene===!0)v.onAfterRender(R,v,L);if(dt.resetDefaultState(),q=-1,V=null,f.pop(),f.length>0){if(A=f[f.length-1],ee.setTextureUnits(A.state.textureUnits),ct===!0)Y.setGlobalState(R.clippingPlanes,A.state.camera)}else A=null;if(E.pop(),E.length>0)S=E[E.length-1];else S=null;if(I!==null)I.renderEnd()};function Fl(v,L,X,z){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)X=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(L)}else if(v.isLight){if(A.pushLight(v),v.castShadow)A.pushShadow(v)}else if(v.isSprite){let Ft=L.isArrayCamera?st:tt;if(!v.frustumCulled||v.intersectsFrustum(Ft)){if(z)Gt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Mt);let St=B.update(v),Pt=v.material;if(Pt.visible)S.push(v,St,Pt,X,Gt.z,null,L)}}else if(v.isMesh||v.isLine||v.isPoints){let Ft=L.isArrayCamera?st:tt;if(!v.frustumCulled||v.intersectsFrustum(Ft)){let St=B.update(v),Pt=v.material;if(z){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();Gt.copy(v.boundingSphere.center)}else{if(St.boundingSphere===null)St.computeBoundingSphere();Gt.copy(St.boundingSphere.center)}Gt.applyMatrix4(v.matrixWorld).applyMatrix4(Mt)}if(Array.isArray(Pt)){let Xt=St.groups;for(let Qt=0,ge=Xt.length;Qt<ge;Qt++){let Bt=Xt[Qt],me=Pt[Bt.materialIndex];if(me&&me.visible)S.push(v,St,me,X,Gt.z,Bt,L)}}else if(Pt.visible)S.push(v,St,Pt,X,Gt.z,null,L)}}}let yt=v.children;for(let Ft=0,St=yt.length;Ft<St;Ft++)Fl(yt[Ft],L,X,z)}function Eu(v,L,X,z){let{opaque:G,transmissive:yt,transparent:Ft}=v;if(A.setupLightsView(X),ct===!0)Y.setGlobalState(R.clippingPlanes,X);if(z)vt.viewport(Z.copy(z));if(G.length>0)Uo(G,L,X);if(yt.length>0)Uo(yt,L,X);if(Ft.length>0)Uo(Ft,L,X);vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Au(v,L,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[z.id]===void 0){let Bt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[z.id]=new ei(1,1,{generateMipmaps:!0,type:Bt?Ai:fi,minFilter:xr,samples:Math.max(4,Ze.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let yt=A.state.transmissionRenderTarget[z.id],Ft=z.viewport||Z;yt.setSize(Ft.z*R.transmissionResolutionScale,Ft.w*R.transmissionResolutionScale);let St=R.getRenderTarget(),Pt=R.getActiveCubeFace(),Xt=R.getActiveMipmapLevel();if(R.setRenderTarget(yt),R.getClearColor(j),rt=R.getClearAlpha(),rt<1)R.setClearColor(16777215,0.5);if(R.clear(),de)_t.render(X);let Qt=R.toneMapping;R.toneMapping=Ti;let ge=z.viewport;if(z.viewport!==void 0)z.viewport=void 0;if(A.setupLightsView(z),ct===!0)Y.setGlobalState(R.clippingPlanes,z);if(Uo(v,X,z),ee.updateMultisampleRenderTarget(yt),ee.updateRenderTargetMipmap(yt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let me=0,Xe=L.length;me<Xe;me++){let Fe=L[me],{object:Ne,geometry:fn,material:Ot,group:wn}=Fe;if(Ot.side===Qn&&Ne.layers.test(z.layers)){let Me=Ot.side;Ot.side=xn,Ot.needsUpdate=!0,Ru(Ne,X,z,fn,Ot,wn),Ot.side=Me,Ot.needsUpdate=!0,Bt=!0}}if(Bt===!0)ee.updateMultisampleRenderTarget(yt),ee.updateRenderTargetMipmap(yt)}if(R.setRenderTarget(St,Pt,Xt),R.setClearColor(j,rt),ge!==void 0)z.viewport=ge;R.toneMapping=Qt}function Uo(v,L,X){let z=L.isScene===!0?L.overrideMaterial:null;for(let G=0,yt=v.length;G<yt;G++){let Ft=v[G],{object:St,geometry:Pt,group:Xt}=Ft,Qt=Ft.material;if(Qt.allowOverride===!0&&z!==null)Qt=z;if(St.layers.test(X.layers))Ru(St,L,X,Pt,Qt,Xt)}}function Ru(v,L,X,z,G,yt){if(I!==null&&G.isNodeMaterial)I.setObject(v,G);if(v.onBeforeRender(R,L,X,z,G,yt),v.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),G.onBeforeRender(R,L,X,z,v,yt),G.transparent===!0&&G.side===Qn&&G.forceSinglePass===!1)G.side=xn,G.needsUpdate=!0,R.renderBufferDirect(X,L,z,G,v,yt),G.side=gr,G.needsUpdate=!0,R.renderBufferDirect(X,L,z,G,v,yt),G.side=Qn;else R.renderBufferDirect(X,L,z,G,v,yt);v.onAfterRender(R,L,X,z,G,yt)}function Cu(v){let L=0;for(let X of v)if(X.texture!==null)L++;return L}function zr(v,L,X){if(L.isScene!==!0)L=ce;let z=Jt.get(v),G=A.state.lights,yt=A.state.shadowsArray,Ft=G.state.version,St=it.getParameters(v,G.state,yt,L,X,A.state.lightProbeGridArray),Pt=it.getProgramCacheKey(St),Xt=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Qt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;if(z.envMap=tn.get(v.envMap||z.environment,Qt),z.envMapRotation=z.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,Xt===void 0)v.addEventListener("dispose",Et),Xt=new Map,z.programs=Xt,z.programVariants=new Map;let ge=Xt.get(Pt);if(ge!==void 0){if(z.currentProgram===ge&&z.lightsStateVersion===Ft)return Iu(v,St),ge}else{if(St.uniforms=it.getUniforms(v),I!==null&&v.isNodeMaterial)I.build(v,X,St);v.onBeforeCompile(St,R),ge=it.acquireProgram(St,Pt),Xt.set(Pt,ge),z.uniforms=St.uniforms}let Bt=z.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)Bt.clippingPlanes=Y.uniform;if(Iu(v,St),z.needsLights=Rm(v),z.lightsStateVersion=Ft,z.needsLights)Bt.ambientLightColor.value=G.state.ambient,Bt.sunLights.value=G.state.sun,Bt.sunLightShadows.value=G.state.sunShadow,Bt.directionalLights.value=G.state.directional,Bt.directionalLightShadows.value=G.state.directionalShadow,Bt.spotLights.value=G.state.spot,Bt.spotLightShadows.value=G.state.spotShadow,Bt.rectAreaLights.value=G.state.rectArea,Bt.ltc_1.value=G.state.rectAreaLTC1,Bt.ltc_2.value=G.state.rectAreaLTC2,Bt.pointLights.value=G.state.point,Bt.pointLightShadows.value=G.state.pointShadow,Bt.hemisphereLights.value=G.state.hemi,Bt.sunShadowMatrix.value=G.state.sunShadowMatrix,Bt.sunShadowCascade.value=G.state.sunShadowCascade,Bt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Bt.spotLightMatrix.value=G.state.spotLightMatrix,Bt.spotLightMap.value=G.state.spotLightMap,Bt.pointShadowMatrix.value=G.state.pointShadowMatrix;return z.numLightProbeGrids=Cu(A.state.lightProbeGridArray),z.currentProgram=ge,z.uniformsList=null,ge}function Tm(v,L,X,z,G){let yt=Jt.get(v),Ft=yt.currentProgram.id+","+z+","+G,St=yt.programVariants.get(Ft);if(St===void 0)St=zr(v,L,X),yt.programVariants.set(Ft,St);else yt.currentProgram=St,yt.uniformsList=null,yt.outputColorSpace=z,yt.toneMapping=G;return St}function Pu(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=bo.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function Iu(v,L){let X=Jt.get(v);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function Em(v,L,X,z,G){if(L.isScene!==!0)L=ce;ee.resetTextureUnits();let yt=L.fog,Ft=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,St=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:_e.workingColorSpace,Pt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Xt=tn.get(z.envMap||Ft,Pt),Qt=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ge=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Bt=!!X.morphAttributes.position,me=!!X.morphAttributes.normal,Xe=!!X.morphAttributes.color,Fe=Ti;if(z.toneMapped){if(O===null||O.isXRRenderTarget===!0)Fe=R.toneMapping}let Ne=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,fn=Ne!==void 0?Ne.length:0,Ot=Jt.get(z),wn=A.state.lights;if(ct===!0){if(wt===!0||v!==V){let Oe=v===V&&z.id===q;Y.setState(z,v,Oe)}}let Me=!1,bs=!1;if(z.version===Ot.__version){if(Ot.needsLights&&Ot.lightsStateVersion!==wn.state.version)Me=!0;else if(G.isBatchedMesh&&Ot.batching===!1)Me=!0;else if(!G.isBatchedMesh&&Ot.batching===!0)Me=!0;else if(G.isBatchedMesh&&Ot.batchingColor===!0&&G._colorsTexture===null)Me=!0;else if(G.isBatchedMesh&&Ot.batchingColor===!1&&G._colorsTexture!==null)Me=!0;else if(G.isInstancedMesh&&Ot.instancing===!1)Me=!0;else if(!G.isInstancedMesh&&Ot.instancing===!0)Me=!0;else if(G.isSkinnedMesh&&Ot.skinning===!1)Me=!0;else if(!G.isSkinnedMesh&&Ot.skinning===!0)Me=!0;else if(G.isInstancedMesh&&Ot.instancingColor===!0&&G.instanceColor===null)Me=!0;else if(G.isInstancedMesh&&Ot.instancingColor===!1&&G.instanceColor!==null)Me=!0;else if(G.isInstancedMesh&&Ot.instancingMorph===!0&&G.morphTexture===null)Me=!0;else if(G.isInstancedMesh&&Ot.instancingMorph===!1&&G.morphTexture!==null)Me=!0;else if(Ot.envMap!==Xt)Me=!0;else if(z.fog===!0&&Ot.fog!==yt)Me=!0;else if(Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==Y.numPlanes||Ot.numIntersection!==Y.numIntersection))Me=!0;else if(Ot.vertexAlphas!==Qt)Me=!0;else if(Ot.vertexTangents!==ge)Me=!0;else if(Ot.morphTargets!==Bt)Me=!0;else if(Ot.morphNormals!==me)Me=!0;else if(Ot.morphColors!==Xe)Me=!0;else if(Ot.morphTargetsCount!==fn)Me=!0;else if(Ot.numLightProbeGrids!==Cu(A.state.lightProbeGridArray))Me=!0;else if(Ot.outputColorSpace!==St||Ot.toneMapping!==Fe)bs=!0}else Me=!0,Ot.__version=z.version;let pn=Ot.currentProgram;if(Me===!0||bs===!0){if(pn=bs===!0?Tm(z,L,G,St,Fe):zr(z,L,G),I&&z.isNodeMaterial)I.onUpdateProgram(z,pn,Ot)}let Fo=!1,ji=!1,ys=!1,ve=pn.getUniforms(),cn=Ot.uniforms;if(vt.useProgram(pn.program))Fo=!0,ji=!0,ys=!0;if(z.id!==q)q=z.id,ji=!0;if(Fo||V!==v){if(vt.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();ve.setValue(N,"projectionMatrix",v.projectionMatrix),ve.setValue(N,"viewMatrix",v.matrixWorldInverse);let en=ve.map.cameraPosition;if(en!==void 0)en.setValue(N,zt.setFromMatrixPosition(v.matrixWorld));if(Ze.logarithmicDepthBuffer)ve.setValue(N,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)ve.setValue(N,"isOrthographic",v.isOrthographicCamera===!0);if(V!==v)V=v,ji=!0,ys=!0}if(Ot.needsLights){if(wn.state.sunShadowMap.length>0)ve.setValue(N,"sunShadowMap",wn.state.sunShadowMap,ee);if(wn.state.directionalShadowMap.length>0)ve.setValue(N,"directionalShadowMap",wn.state.directionalShadowMap,ee);if(wn.state.spotShadowMap.length>0)ve.setValue(N,"spotShadowMap",wn.state.spotShadowMap,ee);if(wn.state.pointShadowMap.length>0)ve.setValue(N,"pointShadowMap",wn.state.pointShadowMap,ee)}if(G.isSkinnedMesh){ve.setOptional(N,G,"bindMatrix"),ve.setOptional(N,G,"bindMatrixInverse");let Oe=G.skeleton;if(Oe){if(Oe.boneTexture===null)Oe.computeBoneTexture();ve.setValue(N,"boneTexture",Oe.boneTexture,ee)}}if(G.isBatchedMesh){if(ve.setOptional(N,G,"batchingTexture"),ve.setValue(N,"batchingTexture",G._matricesTexture,ee),ve.setOptional(N,G,"batchingIdTexture"),ve.setValue(N,"batchingIdTexture",G._indirectTexture,ee),ve.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null)ve.setValue(N,"batchingColorTexture",G._colorsTexture,ee)}let li=X.morphAttributes;if(li.position!==void 0||li.normal!==void 0||li.color!==void 0)Wt.update(G,X,pn);if(ji||Ot.receiveShadow!==G.receiveShadow)Ot.receiveShadow=G.receiveShadow,ve.setValue(N,"receiveShadow",G.receiveShadow);if((z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null)cn.envMapIntensity.value=L.environmentIntensity;if(cn.dfgLUT!==void 0)cn.dfgLUT.value=zb();if(ji){if(ve.setValue(N,"toneMappingExposure",R.toneMappingExposure),Ot.needsLights)Am(cn,ys);if(yt&&z.fog===!0)et.refreshFogUniforms(cn,yt);if(et.refreshMaterialUniforms(cn,z,ut,ot,A.state.transmissionRenderTarget[v.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Oe=w,en=0;for(let vi of A.state.lightProbeGridArray){if(vi.texture===null)continue;Oe.textures[en]=vi.texture,Oe.min[en]=vi.boundingBox.min,Oe.max[en]=vi.boundingBox.max,Oe.resolution[en]=vi.resolution,Oe.intensity[en]=vi.intensity,en++}for(let vi in Oe)Oe[vi].length=en;cn.probesSH.value=Oe.textures,cn.probesMin.value=Oe.min,cn.probesMax.value=Oe.max,cn.probesResolution.value=Oe.resolution,cn.probesIntensity.value=Oe.intensity}bo.upload(N,Pu(Ot),cn,ee)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0)bo.upload(N,Pu(Ot),cn,ee),z.uniformsNeedUpdate=!1;if(z.isSpriteMaterial)ve.setValue(N,"center",G.center);if(ve.setValue(N,"modelViewMatrix",G.modelViewMatrix),ve.setValue(N,"normalMatrix",G.normalMatrix),ve.setValue(N,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Oe=z.uniformsGroups;for(let en=0,vi=Oe.length;en<vi;en++){let Lu=Oe[en];Tt.update(Lu,pn),Tt.bind(Lu,pn)}}return pn}function Am(v,L){v.ambientLightColor.needsUpdate=L,v.sunLights.needsUpdate=L,v.sunLightShadows.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function Rm(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(v,L,X){let z=Jt.get(v);if(z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1)z.__useRenderToTexture=!1;Jt.get(v.texture).__webglTexture=L,Jt.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let X=Jt.get(v);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(v,L=0,X=0){O=v,W=L,K=X;let z=null,G=!1,yt=!1;if(v){let St=Jt.get(v);if(St.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(N.FRAMEBUFFER,St.__webglFramebuffer),Z.copy(v.viewport),Ct.copy(v.scissor),xt=v.scissorTest,vt.viewport(Z),vt.scissor(Ct),vt.setScissorTest(xt),q=-1;return}else if(St.__webglFramebuffer===void 0)ee.setupRenderTarget(v);else if(St.__hasExternalTextures)ee.rebindTextures(v,Jt.get(v.texture).__webglTexture,Jt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Qt=v.depthTexture;if(St.__boundDepthTexture!==Qt){if(Qt!==null&&Jt.has(Qt)&&(v.width!==Qt.image.width||v.height!==Qt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(v)}}let Pt=v.texture;if(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)yt=!0;let Xt=Jt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Xt[L]))z=Xt[L][X];else z=Xt[L];G=!0}else if(v.samples>0&&ee.useMultisampledRTT(v)===!1)z=Jt.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Xt))z=Xt[X];else z=Xt;Z.copy(v.viewport),Ct.copy(v.scissor),xt=v.scissorTest}else Z.copy(kt).multiplyScalar(ut).round(),Ct.copy(Ut).multiplyScalar(ut).round(),xt=qt;if(X!==0)z=k;if(vt.bindFramebuffer(N.FRAMEBUFFER,z))vt.drawBuffers(v,z);if(vt.viewport(Z),vt.scissor(Ct),vt.setScissorTest(xt),G){let St=Jt.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,St.__webglTexture,X)}else if(yt){let St=L;for(let Pt=0;Pt<v.textures.length;Pt++){let Xt=Jt.get(v.textures[Pt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Pt,Xt.__webglTexture,X,St)}}else if(v!==null&&X!==0){let St=Jt.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,St.__webglTexture,X)}q=-1};function Du(v){let L=Jt.get(v);if(L.__readFormat!==v.format||L.__readType!==v.type)L.__readFormat=v.format,L.__readType=v.type,L.__formatReadable=Ze.textureFormatReadable(v.format),L.__typeReadable=Ze.textureTypeReadable(v.type);return L}if(this.readRenderTargetPixels=function(v,L,X,z,G,yt,Ft,St=0){if(!(v&&v.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Jt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ft!==void 0)Pt=Pt[Ft];if(Array.isArray(Pt))Pt=Pt[0];if(Pt){let Xt=vt.getBoundFramebuffer(N.READ_FRAMEBUFFER);vt.bindFramebuffer(N.READ_FRAMEBUFFER,Pt);try{let Qt=v.textures[St],{format:ge,type:Bt}=Qt;if(v.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+St);let me=Du(Qt);if(me.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(L>=0&&L<=v.width-z&&(X>=0&&X<=v.height-G))N.readPixels(L,X,z,G,nt.convert(ge),nt.convert(Bt),yt)}finally{vt.bindFramebuffer(N.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(v,L,X,z,G,yt,Ft,St=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Jt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ft!==void 0)Pt=Pt[Ft];if(Array.isArray(Pt))Pt=Pt[0];if(Pt)if(L>=0&&L<=v.width-z&&(X>=0&&X<=v.height-G)){let Xt=vt.getBoundFramebuffer(N.READ_FRAMEBUFFER);vt.bindFramebuffer(N.READ_FRAMEBUFFER,Pt);let Qt=v.textures[St],{format:ge,type:Bt}=Qt;if(v.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+St);let me=Du(Qt);if(me.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Xe),N.bufferData(N.PIXEL_PACK_BUFFER,yt.byteLength,N.STREAM_READ),N.readPixels(L,X,z,G,nt.convert(ge),nt.convert(Bt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(N.READ_FRAMEBUFFER,Xt);let Fe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ff(N,Fe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Xe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,yt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Xe),N.deleteSync(Fe),yt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,X=0){let z=Math.pow(2,-X),G=Math.floor(v.image.width*z),yt=Math.floor(v.image.height*z),Ft=L!==null?L.x:0,St=L!==null?L.y:0;ee.setTexture2D(v,0),vt.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Ft,St,G,yt),vt.unbindTexture()},this.copyTextureToTexture=function(v,L,X=null,z=null,G=0,yt=0){let Ft,St,Pt,Xt,Qt,ge,Bt,me,Xe,Fe=v.isCompressedTexture?v.mipmaps[yt]:v.image;if(X!==null)Ft=X.max.x-X.min.x,St=X.max.y-X.min.y,Pt=X.isBox3?X.max.z-X.min.z:1,Xt=X.min.x,Qt=X.min.y,ge=X.isBox3?X.min.z:0;else{let ve=Math.pow(2,-G);if(Ft=Math.floor(v.width*ve),St=Math.floor(v.height*ve),v.isDataArrayTexture)Pt=Fe.depth;else if(v.isData3DTexture)Pt=Math.floor(Fe.depth*ve);else Pt=1;Xt=0,Qt=0,ge=0}if(z!==null)Bt=z.x,me=z.y,Xe=z.z;else Bt=0,me=0,Xe=0;let Ne=nt.convert(L.format),fn=nt.convert(L.type),Ot;if(L.isData3DTexture)ee.setTexture3D(L,0),Ot=N.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)ee.setTexture2DArray(L,0),Ot=N.TEXTURE_2D_ARRAY;else ee.setTexture2D(L,0),Ot=N.TEXTURE_2D;vt.activeTexture(N.TEXTURE0),vt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),vt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),vt.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let wn=vt.getParameter(N.UNPACK_ROW_LENGTH),Me=vt.getParameter(N.UNPACK_IMAGE_HEIGHT),bs=vt.getParameter(N.UNPACK_SKIP_PIXELS),pn=vt.getParameter(N.UNPACK_SKIP_ROWS),Fo=vt.getParameter(N.UNPACK_SKIP_IMAGES);vt.pixelStorei(N.UNPACK_ROW_LENGTH,Fe.width),vt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Fe.height),vt.pixelStorei(N.UNPACK_SKIP_PIXELS,Xt),vt.pixelStorei(N.UNPACK_SKIP_ROWS,Qt),vt.pixelStorei(N.UNPACK_SKIP_IMAGES,ge);let ji=v.isDataArrayTexture||v.isData3DTexture,ys=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let ve=Jt.get(v),cn=Jt.get(L),li=Jt.get(ve.__renderTarget),Oe=Jt.get(cn.__renderTarget);vt.bindFramebuffer(N.READ_FRAMEBUFFER,li.__webglFramebuffer),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let en=0;en<Pt;en++){if(ji)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Jt.get(v).__webglTexture,G,ge+en),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Jt.get(L).__webglTexture,yt,Xe+en);N.blitFramebuffer(Xt,Qt,Xt+Ft,Qt+St,Bt,me,Bt+Ft,me+St,N.DEPTH_BUFFER_BIT,N.NEAREST)}vt.bindFramebuffer(N.READ_FRAMEBUFFER,null),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||v.isRenderTargetTexture||Jt.has(v)){let ve=Jt.get(v),cn=Jt.get(L);vt.bindFramebuffer(N.READ_FRAMEBUFFER,U),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let li=0;li<Pt;li++){if(ji)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.__webglTexture,G,ge+li);else N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ve.__webglTexture,G);if(ys)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,cn.__webglTexture,yt,Xe+li);else N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,cn.__webglTexture,yt);if(G!==0)N.blitFramebuffer(Xt,Qt,Xt+Ft,Qt+St,Bt,me,Bt+Ft,me+St,N.COLOR_BUFFER_BIT,N.NEAREST);else if(ys)N.copyTexSubImage3D(Ot,yt,Bt,me,Xe+li,Xt,Qt,Ft,St);else N.copyTexSubImage2D(Ot,yt,Bt,me,Xt,Qt,Ft,St)}vt.bindFramebuffer(N.READ_FRAMEBUFFER,null),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ys)if(v.isDataTexture||v.isData3DTexture)N.texSubImage3D(Ot,yt,Bt,me,Xe,Ft,St,Pt,Ne,fn,Fe.data);else if(L.isCompressedArrayTexture)N.compressedTexSubImage3D(Ot,yt,Bt,me,Xe,Fe.width,Fe.height,Pt,Ne,Fe.data);else N.texSubImage3D(Ot,yt,Bt,me,Xe,Ft,St,Pt,Ne,fn,Fe);else if(v.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,yt,Bt,me,Ft,St,Ne,fn,Fe.data);else if(v.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,yt,Bt,me,Fe.width,Fe.height,Ne,Fe.data);else N.texSubImage2D(N.TEXTURE_2D,yt,Bt,me,Ft,St,Ne,fn,Fe);if(vt.pixelStorei(N.UNPACK_ROW_LENGTH,wn),vt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Me),vt.pixelStorei(N.UNPACK_SKIP_PIXELS,bs),vt.pixelStorei(N.UNPACK_SKIP_ROWS,pn),vt.pixelStorei(N.UNPACK_SKIP_IMAGES,Fo),yt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0)N.generateMipmap(Ot);vt.unbindTexture()},this.initRenderTarget=function(v){if(Jt.get(v).__webglFramebuffer===void 0)ee.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)ee.setTextureCube(v,0);else if(v.isData3DTexture)ee.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)ee.setTexture2DArray(v,0);else ee.setTexture2D(v,0);vt.unbindTexture()},this.resetState=function(){W=0,K=0,O=null,vt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return uh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}var gp={type:"change"},Zh={type:"start"},xp={type:"end"},el=new fo,_p=new jn,Gb=Math.cos(70*mh.DEG2RAD),rn=new P,Nn=2*Math.PI,we={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yh=0.000001;class $h extends Za{constructor(t,e=null){super(t,e);if(this.state=we.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:is.ROTATE,MIDDLE:is.DOLLY,RIGHT:is.PAN},this.touches={ONE:ss.ROTATE,TWO:ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new En,this._lastTargetPosition=new P,this._quat=new En().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _o,this._sphericalDelta=new _o,this._scale=1,this._panOffset=new P,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new P,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Vb.bind(this),this._onPointerDown=Hb.bind(this),this._onPointerUp=Wb.bind(this),this._onContextMenu=Kb.bind(this),this._onMouseWheel=Yb.bind(this),this._onKeyDown=Zb.bind(this),this._onTouchStart=$b.bind(this),this._onTouchMove=Jb.bind(this),this._onMouseDown=Xb.bind(this),this._onMouseMove=qb.bind(this),this._interceptControlDown=jb.bind(this),this._interceptControlUp=Qb.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(t){if(this._cursorStyle=t,t==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=we.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(gp),this.update(),this.state=we.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;if(rn.copy(e).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===we.NONE)this._rotateLeft(this._getAutoRotationAngle(t));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Nn;else if(n>Math.PI)n-=Nn;if(i<-Math.PI)i+=Nn;else if(i>Math.PI)i-=Nn;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),e.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=rn.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(el.origin.copy(this.object.position),el.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(el.direction))<Gb)this.object.lookAt(this.target);else _p.setFromNormalAndCoplanarPoint(this.object.up,this.target),el.intersectPlane(_p,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Yh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yh||this._lastTargetPosition.distanceToSquared(this.target)>Yh)return this.dispatchEvent(gp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(t){if(t!==null)return Nn/60*this.autoRotateSpeed*t;else return Nn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*0.01);return Math.pow(0.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){rn.setFromMatrixColumn(e,0),rn.multiplyScalar(-t),this._panOffset.add(rn)}_panUp(t,e){if(this.screenSpacePanning===!0)rn.setFromMatrixColumn(e,1);else rn.setFromMatrixColumn(e,0),rn.crossVectors(this.object.up,rn);rn.multiplyScalar(t),this._panOffset.add(rn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;rn.copy(i).sub(this.target);let s=rn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){if(this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){if(this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0)this._dollyIn(this._getZoomScale(t.deltaY));else if(t.deltaY>0)this._dollyOut(this._getZoomScale(t.deltaY));this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(Nn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);e=!0;break;case this.keys.BOTTOM:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(-Nn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);e=!0;break;case this.keys.LEFT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(Nn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);e=!0;break;case this.keys.RIGHT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(-Nn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);e=!0;break}if(e)t.preventDefault(),this.update()}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enablePan)this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enableRotate)this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=0.5*(t.pageX+n.x),s=0.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+e.x)*0.5,o=(t.pageY+e.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enablePan)this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enableRotate)this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];if(e===void 0)e=new lt,this._pointerPositions[t.pointerId]=e;e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(t.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function Hb(t){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(t))return;if(this._addPointer(t),t.pointerType==="touch")this._onTouchStart(t);else this._onMouseDown(t);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function Vb(t){if(this.enabled===!1)return;if(t.pointerType==="touch")this._onTouchMove(t);else this._onMouseMove(t)}function Wb(t){switch(this._removePointer(t),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xp),this.state=we.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function Xb(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=we.DOLLY;break;case is.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=we.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=we.ROTATE}break;case is.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=we.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=we.PAN}break;default:this.state=we.NONE}if(this.state!==we.NONE)this.dispatchEvent(Zh)}function qb(t){switch(this.state){case we.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case we.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case we.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function Yb(t){if(this.enabled===!1||this.enableZoom===!1||this.state!==we.NONE)return;t.preventDefault(),this.dispatchEvent(Zh),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(xp)}function Zb(t){if(this.enabled===!1)return;this._handleKeyDown(t)}function $b(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case ss.ROTATE:if(this.enableRotate===!1){this.state=we.NONE;break}this._handleTouchStartRotate(t),this.state=we.TOUCH_ROTATE;break;case ss.PAN:if(this.enablePan===!1){this.state=we.NONE;break}this._handleTouchStartPan(t),this.state=we.TOUCH_PAN;break;default:this.state=we.NONE}break;case 2:switch(this.touches.TWO){case ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=we.TOUCH_DOLLY_PAN;break;case ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=we.TOUCH_DOLLY_ROTATE;break;default:this.state=we.NONE}break;default:this.state=we.NONE}if(this.state!==we.NONE)this.dispatchEvent(Zh)}function Jb(t){switch(this._trackPointer(t),this.state){case we.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case we.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case we.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case we.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=we.NONE}}function Kb(t){if(this.enabled===!1)return;t.preventDefault()}function jb(t){if(t.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Qb(t){if(t.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class Jh extends vr{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new ni;t.deleteAttribute("uv");let e=new ks({side:xn}),n=new ks,i=new Xa(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new qe(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new Ra(t,n,6),o=new Tn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new qe(t,Tr(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new qe(t,Tr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new qe(t,Tr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let h=new qe(t,Tr(43));h.position.set(-0.462,8.89,14.52),h.scale.set(4.38,5.441,0.088),this.add(h);let u=new qe(t,Tr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,0.1),this.add(u);let d=new qe(t,Tr(100));d.position.set(0,20,0),d.scale.set(1,0.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function Tr(t){return new yr({color:0,emissive:16777215,emissiveIntensity:t})}var yo=new P;function ri(t,e,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;yo.copy(e),yo[i]=0,yo.normalize();let c=0.5*o/(o+a),h=1-yo.angleTo(t)/l;if(Math.sign(yo[n])===1)return h*c;else return a/(o+a)+c+c*(1-h)}class nl extends ni{constructor(t=1,e=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(t/2,e/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new P,l=new P,c=new P(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,_=new P,y=0.5/r;for(let p=0,g=0;p<h.length;p+=3,g+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*s,h[p+1]=c.y*Math.sign(a.y)+l.y*s,h[p+2]=c.z*Math.sign(a.z)+l.z*s,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/m)){case 0:_.set(1,0,0),d[g+0]=ri(_,l,"z","y",s,n),d[g+1]=1-ri(_,l,"y","z",s,e);break;case 1:_.set(-1,0,0),d[g+0]=1-ri(_,l,"z","y",s,n),d[g+1]=1-ri(_,l,"y","z",s,e);break;case 2:_.set(0,1,0),d[g+0]=1-ri(_,l,"x","z",s,t),d[g+1]=ri(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),d[g+0]=1-ri(_,l,"x","z",s,t),d[g+1]=1-ri(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),d[g+0]=1-ri(_,l,"x","y",s,t),d[g+1]=1-ri(_,l,"y","x",s,e);break;case 5:_.set(0,0,-1),d[g+0]=ri(_,l,"x","y",s,t),d[g+1]=1-ri(_,l,"y","x",s,e);break}}static fromJSON(t){return new nl(t.width,t.height,t.depth,t.segments,t.radius)}}var Lt=Math.PI,at=(t,e=0.6,n=0,i={})=>new ks({color:t,roughness:e,metalness:n,...i}),Un=at(1513243,0.55),ww=at(2368554,0.7),xe=at(11843775,0.3,0.95),pi=at(14725194,0.3,0.95),Yn=at(1118484,0.4),Cn=at(11580603,0.35,0.9),So=at(15921902,0.5),Nt=(t,e,n,i=0)=>i?new nl(t,e,n,3,i):new ni(t,e,n),Vt=(t,e,n=32,i=t)=>new br(t,i,e,n),H=(t,e,n,i=0,s=0,r=0)=>{let o=new qe(e,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,t.add(o),o},ty=24,on=(t,e,n,i=ty)=>{let s=document.createElement("canvas");s.width=t*i,s.height=e*i;let r=s.getContext("2d"),o=new Ia(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,t,e),r.textBaseline="middle",n(r,t,e),o.needsUpdate=!0},o.userData.go(),o.colorSpace=Sa,o.anisotropy=8,o},re=(t,e,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{t.save(),t.translate(n,i),t.rotate(a),t.fillStyle=r,t.font=`700 ${s}px Cove,Menlo,monospace`,t.textAlign=o,t.fillText(e,0,0),t.restore()},Ii=(t,e,n,i,s,r=1.6,o)=>{let a=at(i,0.5),l=(c)=>at(16777215,0.45,0.05,{map:on(e,n,(h)=>{h.fillStyle="#"+new he(i).getHexString(),h.fillRect(0,0,e,n),c(h,e,n)})});return H(t,Nt(e,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},il=(t,e,n,i=0.85,s="#d8b25a")=>{t.fillStyle=s,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.fillStyle="#1a1a1a",t.beginPath(),t.arc(e,n,i*0.5,0,7),t.fill()},Vs=(t,e,n,i=1.6,s=0.8,r=Yn)=>{H(t,Nt(i,0.6,s),r,e,0.3,n),H(t,Nt(i*0.22,0.64,s),Cn,e-i*0.4,0.32,n),H(t,Nt(i*0.22,0.64,s),Cn,e+i*0.4,0.32,n)},vp=(t)=>t.traverse((e)=>{for(let n of[].concat(e.material||[]))n.map?.userData.go?.()});function bp(t=470,e=330){return H(new pe,Nt(t,3,e,1.4),[0,0,1,0,0,0].map((n)=>n?at(16777215,0.85,0,{map:on(t/10,e/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):at(1906744,0.9)),0,-1.5,8)}function yp(t,e){let n=new qh({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=fa,n.toneMapping=ro,n.toneMappingExposure=0.82,t.prepend(n.domElement);let i=new vr;i.background=new he(1380395),i.environment=new Sr(n).fromScene(new Jh,0.04).texture,i.environmentIntensity=0.55;let s=new _n(30,1,5,4000),r=new $h(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new Ya(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-e,right:e,top:e*0.8,bottom:-e*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var ey="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),ny="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),be=(t)=>(t-12.5)*2.54,Ee=(t)=>(t-9.5)*2.54,Sp=(t)=>23-t,iy=["4","5","6","7","15","16","18","8","9","12","13","14","1","2","42","41","40","0","45","47","21"],Ws={pinBack:2,sockBack:3,sockFront:13,pinFront:14,extra:15,power:17};var sy=(t)=>{let e=ey.indexOf(t);return e>=0?{c:Sp(e),r:Ws.pinBack,s:Ws.sockBack}:{c:Sp(ny.indexOf(t)),r:Ws.pinFront,s:Ws.sockFront}},Aw=iy.map((t)=>({v:t,...sy(t)})).sort((t,e)=>t.r-e.r||t.c-e.c),Rw=[["5V",3,Ws.sockBack,3,14826318],["3V3",23,Ws.sockBack,10,15763770],["GND",23,Ws.sockFront,23,2894390]];var Kh=(t,e,n)=>H(t,Vt(0.35,1.5,14,0.95),Cn,be(e),-2.3,Ee(n)).rotation.x=Lt,sl=(t,e,n,i,s)=>{for(let r=0;r<n;r++){let o=be(e+r),a=Ee(i);if(s)H(t,Nt(2.44,8.5,2.5),Un,o,4.25,a),H(t,Nt(1.1,0.2,1.1),at(328966,0.9),o,8.5,a),H(t,Nt(0.6,3.4,0.3),pi,o,-1.5,a);else H(t,Nt(2.44,2.5,2.5),Un,o,1.25,a),H(t,Nt(0.64,8.5,0.64),pi,o,4.25,a),H(t,Nt(0.64,3.2,0.64),pi,o,-1.5,a)}};var te=(t,e,n)=>{let i=Math.max(0,Math.min(1,(t-e)/(n-e)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function jh({G:t,P:e,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:h,sc:u,cam:d,ctl:m}=yp(l,o),_=bp(...a);_.position.z=6,u.add(_,t);for(let ot in n)u.add(n[ot]);let y=at(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),p=new Map,g=new P;t.traverse((ot)=>ot.isMesh&&p.set(ot,ot.material));let M=0,w=0,S=0,A=0,E=!1,f=0,b=!1,R=0,D=()=>s[M],I=()=>D().play?.d||0,k=()=>{let ot=D();for(let ut in e)e[ut].visible=ot.on.includes(ut);for(let ut in n)n[ut].visible=ot.loose==ut;t.traverse((ut)=>{if(ut.isMesh)ut.material=p.get(ut)});for(let ut of ot.hot||[])e[ut].traverse((ht)=>{if(ht.isMesh)ht.material=y})},U=()=>{t.rotation.x=w*Lt,t.position.set(0,9+w*13+Math.sin(w*Lt)*22,D().z||0),t.updateMatrixWorld(!0)},F=()=>{let{clientWidth:ot,clientHeight:ut}=l,ht=[...D().lab||[],...D().say?.(f)||[]].map(([$t,kt,Ut,qt,tt])=>[$t,t.localToWorld(new P(kt,Ut,qt)),tt]);for(let[$t,kt,Ut,qt]of i)if(n[qt].visible)kt.updateWorldMatrix(!0,!1),ht.push([$t,kt.localToWorld(Ut.clone())]);c.innerHTML=ht.map(([$t,kt,Ut])=>{g.copy(kt).project(d);let qt=$t.length*4.4+12;return`<span class="${Ut||""}" style="left:${Math.max(qt,Math.min(ot-qt,(g.x+1)/2*ot)).toFixed(1)}px;top:${((1-g.y)/2*ut).toFixed(1)}px">${$t}</span>`}).join("")},W=new _n(24,1,5,500),K=()=>{let ot=D().zoom?.(f);if(!ot?.length)return;let{clientWidth:ut,clientHeight:ht}=l,$t=Math.round(Math.min(190,ut*0.27,ht*0.34)),kt=Math.round($t*0.86),Ut="";h.setScissorTest(!0),ot.forEach((qt,tt)=>{let st=ot.length>1?$t:$t*2+10,ct=10+tt*(st+10),Mt=t.localToWorld(new P(...qt.p));W.aspect=st/kt,W.position.copy(Mt).add(new P(0,0.95,0.3).normalize().multiplyScalar(qt.w/W.aspect/2/Math.tan(W.fov*Lt/360))),W.lookAt(Mt),W.updateProjectionMatrix(),W.updateMatrixWorld(),h.setViewport(ct,ht-10-kt,st,kt),h.setScissor(ct,ht-10-kt,st,kt),h.render(u,W),Ut+=`<div class="cu ${qt.c||""}" style="left:${ct}px;top:10px;width:${st}px;height:${kt}px"><b>${qt.q}</b></div>`+(qt.marks||[]).map(([zt,Gt,...ce])=>(g.copy(t.localToWorld(new P(...ce))).project(W),`<span class="mk" style="left:${(ct+(g.x+1)/2*st+Gt*st*0.2).toFixed(1)}px;top:${(10+(1-g.y)/2*kt).toFixed(1)}px">${zt}</span>`)).join("")}),h.setScissorTest(!1),h.setViewport(0,0,ut,ht),c.insertAdjacentHTML("beforeend",Ut)},O=()=>{A||=requestAnimationFrame(()=>{A=0,h.render(u,d),F(),K()})};m.addEventListener("change",O),m.addEventListener("start",()=>E=!0);let q=()=>{},V=()=>{},Z=(ot)=>{q(D().on),f=Math.max(0,Math.min(I(),ot)),D().play?.f(f),V(),t.updateMatrixWorld(!0),r(I()?f/I():1,b),O()},Ct=(ot)=>{if(!b)return;let ut=Math.min(0.25,(ot-R)/1000);if(R=ot,f+ut>=I())b=!1;if(Z(f+ut),b)requestAnimationFrame(Ct)},xt=()=>{if(!I())return;if(f>=I())Z(0);b=!0,R=performance.now(),r(f/I(),b),requestAnimationFrame(Ct)},j=()=>{b=!1,r(I()?f/I():1,b)},rt=()=>{let ot=D(),ut=l.clientWidth/l.clientHeight,[ht,$t,kt,Ut=0]=ot.view||[94,84,2],qt=new P(Ut,6,kt),tt=Math.max($t,ht/ut)/2/Math.tan(d.fov*Lt/360)*1.06;return[qt.clone().addScaledVector(new P(0,1,w>0.5?0.34:0.8).normalize(),tt),qt]};function It(ot=850,ut){cancelAnimationFrame(S);let ht=w,$t=D().flip?1:0;w=$t,U();let[kt,Ut]=rt(),qt=d.position.clone(),tt=m.target.clone(),st=(Mt)=>{w=ht+($t-ht)*Mt,U(),d.position.lerpVectors(qt,kt,Mt),m.target.lerpVectors(tt,Ut,Mt),m.update(),O()};if(!ot)return st(1),ut?.();st(0);let ct=performance.now(),wt=(Mt)=>{let zt=Math.max(0,Math.min(1,(Mt-ct)/ot));if(st(te(zt,0,1)),zt<1)S=requestAnimationFrame(wt);else ut?.()};S=requestAnimationFrame(wt)}return new ResizeObserver(()=>{let{clientWidth:ot,clientHeight:ut}=l;if(!ot||!ut)return;if(h.setSize(ot,ut,!1),d.aspect=ot/ut,d.updateProjectionMatrix(),!E)It(0);O()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{vp(u),O()}),k(),U(),{STEPS:s,onPose(ot,ut){q=ot,V=ut},repose(){Z(f)},info:()=>{let ot=performance.now();return h.render(u,d),h.getContext().finish(),[+(performance.now()-ot).toFixed(1),h.info.render.calls]},at:Z,play:xt,pause:j,get f(){return w},get t(){return f},get d(){return I()},get on(){return b},toggle(){b?j():xt()},home(){E=!1,It(600)},step(ot,ut=!0){let ht=!!D().loose!=!!s[ot].loose||!!D().far!=!!s[ot].far;j(),D().play?.f(I()),M=ot,E=!1,f=0,k(),Z(ut?0:I()),It(ht?0:850,()=>{if(ut&&M==ot)xt()})}}}var ry="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),oy="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),Xs=1,Fn=3,dn=13,Di={"5V":[1,7,15],BAT:[9,16,15],GND:[1,16,17],"3V3":[2,9,9]},al=[1,10],Qh=[18,24],wp=[[4,"5V"],[14,"BAT"]],ay="GND PWMB BIN2 BIN1 STBY AIN1 AIN2 PWMA".split(" "),ly="GND BO1 BO2 AO2 AO1 GND VCC VM".split(" "),cy={"5V":"#ff9f5a",BAT:"#ff5d73",GND:"#9a8fd0","3V3":"#ffe08a"},hy=()=>{let t=new pe,s=(a)=>(a-7)*2.54,r=new pe;r.position.x=-2.080000000000002,t.add(r),Ii(r,50.4,28,1381658,(a)=>{[[ry,1.3,1],[oy,26.7,-1]].forEach(([l,c,h])=>l.forEach((u,d)=>{let m=s(d)- -27.28;il(a,m,c),re(a,u,m,c+h*2.8,u.length>2?1.1:1.4,"#fff","center",-Lt/2)}))},1.4),H(t,Nt(18,3,16,0.4),xe,10.4,1.5,0);let o=H(t,new Rn(15,14),at(16777215,0.4,0.5,{map:on(15,14,(a)=>{a.fillStyle="#c3bcb6",a.fillRect(0,0,15,14),re(a,"ESP-32",7.5,4,2.2,"#444"),re(a,"WiFi  FCC  CE",7.5,8,1.2,"#555"),re(a,"ROHS",7.5,11,1.6,"#555")})}),10.4,3.03,0);o.rotation.x=-Lt/2,H(t,Nt(7.6,3.2,9,1.3),xe,-24.68,1.7,0),H(t,Nt(0.3,1.7,6.6,0.1),Yn,-28.53,1.7,0);for(let a of[-9.5,9.5])H(t,Nt(3,1.6,4,0.3),xe,-22.78,0.8,a),H(t,Vt(0.8,0.6),Un,-22.78,1.8,a);H(t,Nt(5,1,5),Yn,-14,0.5,4),H(t,Nt(6,1.6,3.6),Yn,-13.5,0.8,-5);for(let[a,l]of[[-8,-7],[-8,7],[-5,-4],[-5,0],[-5,4]])Vs(t,a,l);for(let a of[-12.7,12.7])for(let l=0;l<15;l++)H(t,Vt(0.75,0.9,10),Cn,s(l),0.4,a),H(t,Nt(0.6,8,0.6),pi,s(l),-5,a),H(t,Nt(2.44,2.5,2.5),Un,s(l),-2.65,a);return t},uy=()=>{let t=new pe;Ii(t,18.4,21,11735580,(n)=>{[[ay,1.58,1],[ly,16.82,-1]].forEach(([i,s,r])=>i.forEach((o,a)=>{let l=10.5+(a-3.5)*2.54;il(n,s,l,0.95),re(n,o,s+r*1.35,l,1.05,"#fff",r>0?"left":"right")}))},1.4),H(t,Nt(4.6,1.1,6.6),Yn,0,0.6,-1.5),H(t,Nt(3,1.8,2),at(13208124,0.5),0,0.9,7.4),Vs(t,1.6,4.6),Vs(t,-1.6,4.6);for(let n of[-7.62,7.62])for(let i=0;i<8;i++){let s=(i-3.5)*2.54;H(t,Vt(0.7,0.9,10),Cn,n,0.4,s),H(t,Nt(0.6,8,0.6),pi,n,-5,s),H(t,Nt(2.5,2.5,2.44),Un,n,-2.65,s)}return t},dy=()=>{let t=new pe;H(t,Vt(4,11.5),at(16777215,0.45,0,{map:on(25,11.5,(n)=>{n.fillStyle="#10131f",n.fillRect(0,0,25,11.5);for(let i of[3.2,15.8])re(n,"330µF",i+3,4.4,2.1),re(n,"25V",i+3,7.4,2.1)})}),0,7,0),H(t,Vt(3.7,0.3),xe,0,12.8,0);let e=H(t,new br(4.04,4.04,11.3,16,1,!0,-0.4,0.8),at(15132910,0.5,0,{side:Qn}),0,7,0);e.castShadow=!1;for(let[n,i]of[[-1.8,3.4],[1.8,2.6]])H(t,Vt(0.35,i),xe,0,1.3-i/2+0.6,n);return t},tu=new pe,ft={},Tp=(t)=>String.fromCharCode(64+t),Yt=(t,e)=>{let n=new pe;e(n),tu.add(n),ft[t]=n},Mp=(t,e)=>{let n=(s)=>25+(e?-s:s),i=(s,r,o,a,l,c)=>{t.fillStyle=l,t.beginPath(),t.arc(s,r,o,0,7),t.fill(),t.fillStyle=c,t.beginPath(),t.arc(s,r,a,0,7),t.fill()};for(let s=1;s<=24;s++){for(let r=1;r<=18;r++)i(35+be(s),n(Ee(r)),0.92,0.5,"#e9ecea","#0b2018");for(let r of[1.4,48.6])if(!(e&&r<9&&s>10&&s<15))re(t,Tp(e?25-s:s),35+be(s),r,1.25,"#bfe6d2")}if(e)re(t,"5X7CM",35,1.4,1.5,"#bfe6d2");t.fillStyle="#e8d9a0";for(let s of[2.7,67.3])for(let r=2;r<=17;r++)t.beginPath(),t.roundRect(s-1.5,n(Ee(r))-0.85,3,1.7,0.85),t.fill();for(let s of[2.7,67.3])for(let r of[2.7,47.3])i(s,r,1.45,1.1,"#cfe3d8","#0b2018")};Yt("board",(t)=>Ii(t,70,50,748359,(e)=>Mp(e),1.6,(e)=>Mp(e,!0)));Yt("ruler",(t)=>{for(let e of[1,-1]){let n=H(t,new Rn(84,62),at(16777215,0.6,0,{transparent:!0,map:on(84,62,(i)=>{for(let s=1;s<=24;s++)for(let r of[2.6,59.4])re(i,Tp(e>0?s:25-s),42+be(s),r,2.1,"#ffc857");for(let s=1;s<=18;s++)for(let r of[3.4,80.6])re(i,String(19-s),r,31+e*Ee(s),1.8,"#7cf29a")})}),0,e>0?-0.2:-1.4,0);n.rotation.x=-e*Lt/2,n.castShadow=!1}});Yt("marks",(t)=>{let e=H(t,new Rn(70,50),at(16777215,0.5,0,{transparent:!0,map:on(70,50,(n)=>{for(let i in Di){let[s,r,o]=Di[i],a=35+be(s)-1.2,l=be(r)-be(s)+2.4;n.strokeStyle=cy[i],n.lineWidth=0.5,n.strokeRect(a,25+Ee(o)-1.2,l,2.4)}})}),0,0.06,0);e.rotation.x=-Lt/2,e.castShadow=!1});Yt("sockEsp",(t)=>{sl(t,Xs,16,Fn,1),sl(t,Xs,16,dn,1)});Yt("sockDrv",(t)=>{for(let e of al){let n=new pe;for(let i of Qh)for(let s=0;s<8;s++)sl(n,i,1,e+s,1);t.add(n)}});Yt("joints",(t)=>{for(let e of[Fn,dn])for(let n=0;n<16;n++)Kh(t,Xs+n,e);for(let e of al)for(let n of Qh)for(let i=0;i<8;i++)Kh(t,n,e+i)});var Er=at(13666894,0.35,0.85);Yt("rails",(t)=>{for(let e in Di){let[n,i,s]=Di[e],r=new pe,o=be(i)-be(n);r.position.set((be(n)+be(i))/2,-2.3,Ee(s)),H(r,Vt(0.55,o),Er).rotation.z=Lt/2;for(let a of[-1,1])H(r,new Ln(0.55,12,8),Er,a*o/2,0,0),H(r,Vt(0.5,3.4),Er,a*o/2,1.7,0);t.add(r)}});Yt("railDots",(t)=>{for(let e in Di){let[n,i,s]=Di[e];for(let r of[n,Math.round((n+i)/2),i]){let o=H(t,new Ln(1.15,16,12),Cn,be(r),-2.2,Ee(s));o.scale.y=0.8}}});Yt("sleeves",(t)=>{for(let e in Di){let[n,i]=Di[e];H(t,Vt(1.05,be(i)-be(n)+1.4),at(14688300,0.45)).rotation.z=Lt/2}});Yt("tRail",(t)=>{for(let e in Di){let[n,i,s]=Di[e],r=new pe;for(let o of[n,i])H(r,new hs(1.25,0.3,8,24),at(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8}),be(o),-1.9,Ee(s)).rotation.x=Lt/2;t.add(r)}});Yt("caps",(t)=>{for(let[e]of wp){let n=dy();n.position.set(be(e),0,Ee(16)),t.add(n)}});Yt("links",(t)=>{let e=(n,i,s,r,o,a=0.6)=>{let l=new pe,c=new P(be(n),-2.4,Ee(i)),h=new P(be(s),-2.4,Ee(r)),u=new Xn([c,new P(c.x+a,-4.4,c.z+Math.sign(h.z-c.z)*2.2),new P(h.x+a,-4.4,h.z-Math.sign(h.z-c.z)*2.2),h],!1,"centripetal");H(l,new qn(u,50,0.85,12),o);for(let d of[c,h])H(l,new Ln(1.1,14,10),Cn,d.x,d.y,d.z);t.add(l)};e(1,Fn,1,15,at(14826318,0.45),-1.6),e(2,dn,2,17,at(2894390,0.45)),e(1,dn,2,9,at(15911244,0.45),0.3)});var fy=at(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8}),rl=(t,e,n)=>{H(t,new hs(1.15,0.28,8,24),fy,be(e),0.3,Ee(n)).rotation.x=Lt/2};Yt("tEsp",(t)=>{for(let e of[Fn,dn])for(let n=0;n<15;n++)rl(t,Xs+n,e)});Yt("tDrv",(t)=>{for(let e of al){let n=new pe;for(let i of Qh)for(let s=0;s<8;s++)rl(n,i,e+s);t.add(n)}});Yt("tCap",(t)=>{for(let[e]of wp){let n=new pe;rl(n,e,15),rl(n,e,17),t.add(n)}});var ds=new P(0,-1,0),qs=(t,e,n,i)=>t.quaternion.setFromUnitVectors(ds,new P(e,n,i).normalize());Yt("iron",(t)=>{let e=new pe;H(e,Vt(1.3,7,20,0.25),at(13209434,0.35,0.8),0,3.5,0),H(e,Vt(2,16),xe,0,15,0),H(e,Vt(3.4,3),at(2763312,0.6),0,24,0),H(e,Vt(3,34),at(4156415,0.5),0,42,0),qs(e,0.55,1,0.5),t.add(e);let n=new pe;H(n,Vt(0.4,40,10),at(14672874,0.3,0.9),0,20,0),qs(n,-0.9,1,0.35),t.add(n)});var ol=(t,e)=>{let n=new pe;return H(n,Vt(0.7,9,14,0.12),xe,0,4.5,0),H(n,Vt(2.1,26,20,1.6),at(e,0.5),0,22,0),H(n,Vt(2.8,1.6),at(e,0.5),0,10,0),n.scale.setScalar(0.75),t.add(n),n};Yt("probes",(t)=>{qs(ol(t,14826318),0.45,-1,-0.25),qs(ol(t,2434348),-0.45,-1,-0.25)});Yt("usb",(t)=>{H(t,Nt(8,2.4,8.4,1),xe,-4,0,0),H(t,Nt(17,6,11,1.6),at(3355451,0.6),-15.5,0,0);let e=new Xn([new P(-23,0,0),new P(-34,-2,0),new P(-50,-10,8),new P(-75,-14.5,26)]);H(t,new qn(e,40,1.7,12),at(3355451,0.6))});Yt("led",(t)=>{H(t,Nt(1.4,0.8,0.9),at(16722474,0.3,0,{emissive:16720418,emissiveIntensity:3}),-14.6,13,Ee(8)+9.2)});Yt("esp",(t)=>{let e=hy();e.position.set(be(Xs+7),12.5,Ee(8)),t.add(e)});Yt("drv",(t)=>{for(let e of al){let n=uy();n.position.set(be(21),12.5,Ee(e+3.5)),t.add(n)}});var bn=(t,e)=>t.position.y=e,Ji=(t)=>ft[t].children,Mo=ft.iron.children,Ep=(t,e,n,i=-1.9)=>{Mo[0].position.set(t,i-n,e),Mo[1].position.set(t-0.3,i-0.2-n*1.6,e)};for(let t of Mo)t.scale.setScalar(0.6);Mo[0].quaternion.setFromUnitVectors(ds,new P(-0.5,1,0.45).normalize());Mo[1].quaternion.setFromUnitVectors(ds,new P(0.8,1,0.3).normalize());var py=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((t)=>new En().setFromUnitVectors(ds,new P(...t).normalize())),my=[[0.45,1,0.3],[-0.45,1,0.3]].map((t)=>new En().setFromUnitVectors(ds,new P(...t).normalize())),Ap=(t,e,n,i=1)=>{ft.probes.children.forEach((h,u)=>h.quaternion.copy((i>0?py:my)[u]));let s=Math.max(0,Math.min(t.length-1,Math.floor((e-n)/1.8))),r=e-n-s*1.8,o=t[Math.max(0,s-1)],a=t[s],l=te(r,0,0.7),c=(s||e>n?Math.sin(l*Lt)*9:0)+(1-te(e,n-0.6,n+0.3))*30;ft.probes.children.forEach((h,u)=>h.position.set(o[u][0]+(a[u][0]-o[u][0])*l,o[u][1]+(a[u][1]-o[u][1])*l+c*i,o[u][2]+(a[u][2]-o[u][2])*l))},Rp=(t,e,n)=>{let i=Math.min(t.length-1,Math.floor((e-n)/1.8)),s=e-n-i*1.8;return i<0||s<0.7?[]:[["Meter: "+t[i][2],0,26,Ee(5)]]};var Ve=(t)=>String.fromCharCode(153-t.charCodeAt(0))+t.slice(1),He=(t,e,n,i,s,r,o)=>({id:t,side:"under",a:e,an:n,b:i,bn:s,col:r,thick:o}),Ki={drvPower:[He("v1","K4","BAT row","X11","Driver 1, VM","red",1),He("g1","P2","GND row","X13","Driver 1, GND","black",1),He("v2","L4","BAT row","X2","Driver 2, VM","red",1),He("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[He("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),He("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),He("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),He("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),He("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),He("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[He("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),He("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[He("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),He("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),He("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),He("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[He("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),He("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),He("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),He("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[He("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[He("l1","I6","ESP32 pin 18","I5","white lights","white"),He("l2","J6","ESP32 pin 19","J5","red lights","yellow")]},wo=(t)=>Ki[t].map((e)=>[e.a,e.an,e.b,e.bn,["w_"+e.id]]),Cp=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],Pp=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],ll=(t,e,n,i)=>i.slice(1).map((s,r)=>[n+(e-r),`Driver ${t}, ${i[r]}`,n+(e-r-1),`Driver ${t}, ${s}`,[]]),Ar={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},eu=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:wo("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:wo("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:wo("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:wo("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:wo("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([t,e])=>Ar[t][0]<Ar[e][0]?[...Ar[t],...Ar[e],[]]:[...Ar[e],...Ar[t],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:ll(1,18,"R",Cp)},{k:"d1r",n:"Driver 1, motor side",p:ll(1,18,"X",Pp)},{k:"d2l",n:"Driver 2, ESP32 side",p:ll(2,9,"R",Cp)},{k:"d2r",n:"Driver 2, motor side",p:ll(2,9,"X",Pp)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([t,e,n,i])=>[t,"ESP32 pin "+e,n,"ESP32 pin "+i,[]])}],gy="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),_y="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),Ip=(t)=>String.fromCharCode(65+t),Dp=(t,e)=>t.map((n,i)=>[Ip(i)+e,"ESP32 pin "+n,Ip(i+1)+e,i<14?"ESP32 pin "+t[i+1]:"empty leg",[]]),Rr=(t)=>eu.find((e)=>e.k==t),Fw=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},Rr("rows"),Rr("apart"),{k:"e16",n:"ESP32 legs, row 16",p:Dp(gy,16)},{k:"e6",n:"ESP32 legs, row 6",p:Dp(_y,6)},Rr("d1l"),Rr("d1r"),Rr("d2l"),Rr("d2r")],cl={k:"motor",n:"The 4 motors",ok:1,p:Ki.motors.map(([t,e,n,i,s],r)=>[e,`${t}, ${n}`,i,`${t}, ${s}`,[]])},nu={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((t)=>[...t,[]])},Lp={k:"bridge",n:"The 2 small bridges",ok:1,p:[["I5","white lights","I6","ESP32 pin 18",[]],["J5","red lights","J6","ESP32 pin 19",[]]]},Np={k:"lgap",n:"Light wires",p:[["I5","white lights","J5","red lights",[]],["C4","5V row, row 4","I5","white lights",[]],["H2","GND row, row 2","J5","red lights",[]]]};function Up(t){let e=[];for(let a in ft)if(a.startsWith("w_")){let[,l,c]=ft[a].children;e.push({id:a,o:[ft[a]],e:[l.position,c.position]})}for(let a of["mbred","mbblk"])if(ft[a])e.push({id:a,o:[ft[a]],e:[]});if(ft.links?.children.forEach((a,l)=>e.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),ft.mstub)for(let a=0;a<ft.mstub.children.length;a+=2){let[l,c]=ft.mstub.children.slice(a,a+2);e.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>ft[a]?a=="dmm"?ft[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):ft[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(ft).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return t.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of e)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((h)=>o(c,h)))))l.o.forEach(a)}),t.show=(a)=>{Object.assign(i,a),t.repose()},t.shown=()=>e.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||ft.links.visible)&&(a.id!="mstub"||ft.mstub.visible)).map((a)=>a.id),t}var xy=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],vy=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],oi=10,an=17,au=0,ru=2,To=(t)=>t*Lt/10,hl=(t,e)=>[Math.sin(To(t))*e,ru-Math.cos(To(t))*e],Cr=(t)=>new P(...t),ou={red:[23,38],black:[23,52]},Pr="",On,Ys,Bp,ul;Yt("dmm",(t)=>{On=new pe,t.add(On),H(On,Nt(70,24,126,5),at(1710623,0.6),0,12,0);let e=H(On,new Rn(66,122),at(16777215,0.6,0,{map:on(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of vy)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,ru,30,To(s)-Lt/2-0.11,To(r)-Lt/2+0.11),i.stroke();xy.forEach((s,r)=>{let[o,a]=hl(r,24.6);re(i,s,o,a,r==oi||r==an?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=hl(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=hl(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}re(i,"DCV",-27,-25,3.4,"#fff"),re(i,"ACV",27,-25,3.4,"#fff"),re(i,"Ω",-14,32,4.4,"#4fc06a"),re(i,"DT-830B",-18,42,4,"#fff"),re(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),re(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),re(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),re(i,"COM",12.5,52,3.4,"#fff"),re(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);e.rotation.x=-Lt/2,e.castShadow=!1;for(let[i,s]of[[29,32],...Object.values(ou)])H(On,Vt(3.4,0.8),Un,i==29?29:i,24.3,s);let n=H(On,new Rn(50,21),at(16777215,0.35,0,{map:on(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!Pr)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle",i.textAlign=Pr=="1"?"left":"right",i.fillText(Pr,Pr=="1"?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Lt/2,n.castShadow=!1,Bp=n.material.map,Ys=new pe,Ys.position.set(0,24,ru),On.add(Ys),H(Ys,Vt(17,4,48),at(986899,0.5),0,2,0),H(Ys,Nt(8,5,32,1.5),at(2105382,0.5),0,5.5,0),H(Ys,Nt(1.6,0.5,9),at(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),ul=H(On,new hs(4.3,0.55,10,32),at(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),ul.rotation.x=Lt/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=ou[i];H(On,Vt(3,9),at(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=ol(t,i);s.name="tip"}for(let i of[14164783,2434348])H(t,new An,at(i,0.5)).name="lead";for(let i of[0,1]){let s=H(t,new hs(2.6,0.45,8,32),new po({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Lt/2}});var lu=(t)=>ft.dmm.children.filter((e)=>e.name==t),iu=lu("tip"),by=lu("lead"),yy=lu("halo"),Sy=(t)=>{if(t!=Pr)Pr=t,Bp.userData.go()},My=(t)=>{let e=Math.floor(t);return To(e)+(t-e)*Lt/10},wy=(t)=>{Ys.rotation.y=-My(t);let[e,n]=hl(Math.round(t),24.6);ul.position.set(e,24.6,n),ul.visible=Math.round(t)!=0},Li=(t,e,n)=>new En().setFromUnitVectors(ds,Cr([t,e,n]).normalize()),Ty={1:[Li(0.4,-1,-0.75),Li(-0.4,-1,-0.75)],"-1":[Li(0.4,1,0.75),Li(-0.4,1,0.75)]},ke=2.8,Bn=1.5;function Ae(t,{to:e=oi,from:n=e,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:h,lean:u,halo:d=1,lead:m=Bn,good:_=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let y=m+t.length*ke+0.2,p=e==an?"0.00":"1",g=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],M=(A)=>{let E=Math.floor((A-m)/ke);return A<m?[-1,0]:[Math.min(E,t.length-1),A-m-Math.min(E,t.length-1)*ke]};return{play:{d:y,f:(A)=>{c?.(A),On.position.set(...i),On.scale.setScalar(s),On.rotation.x=o>0?0:Lt;let E=te(A,0.2,1.1),[f,b]=M(A),R=(q)=>t[q]?.[8]??e,D=R(Math.max(f,0)),I=D==an+1?"00.0":D==oi?"1":"0.00";wy(f<1?n+(D-n)*E:R(f-1)+(D-R(f-1))*te(b,0.1,0.75));let k=f<1?g:t[f-1],U=f<0?g:t[f],F=te(b,0,0.85),W=f>=0&&b>0.85&&!t[f][7],K=f<0?"":t[f][2];Sy(fl&&W?K=="1"?"00.3":I:n==au&&A<0.5?"":!W?I:b<1.05&&K!="1"&&D==an?(+K*0.93).toFixed(2):K),iu.forEach((q,V)=>{if(q.scale.setScalar(r*0.75),q.quaternion.copy((u||Ty[o])[V]),q.position.set(...[0,1,2].map((Z)=>k[V][Z]+(U[V][Z]-k[V][Z])*F)),k[V].some((Z,Ct)=>Math.abs(Z-U[V][Ct])>0.1))q.position.y+=o*Math.sin(F*Lt)*14;q.updateMatrix()}),yy.forEach((q,V)=>{if(q.visible=W,W)q.position.set(...U[V]),q.position.y+=o*0.3,q.scale.setScalar(d*r*(0.75+0.3*Math.abs(Math.sin((b-0.85)*4)))),q.material.color.set(fl?16727536:U[3]===!1?16762967:8188570)}),On.updateMatrix(),by.forEach((q,V)=>{let[Z,Ct]=ou[V?"black":"red"],xt=Cr([Z,32,Ct]).applyMatrix4(On.matrix),j=Cr([0,36,0]).applyMatrix4(iu[V].matrix),rt=Cr([0,1,0]).applyQuaternion(iu[V].quaternion),It=i[1]+o*3,ot=new Xn([xt,xt.clone().add(Cr([5,o*5,0])),Cr([xt.x+(j.x-xt.x)*0.5,It+o*(10+V*3),Math[o>0?"max":"min"](xt.z,j.z)+o*(4+V*5)]),j.clone().addScaledVector(rt,11),j],!1,"centripetal");q.geometry.dispose(),q.geometry=new qn(ot,48,0.95*r/1.5,8)});let O=new Set(f>=0&&(W||t[f][7]&&b>1.3)?t[f][4]||[]:[]);for(let q of su)if(!O.has(q))Fp(q).material=Op[q],su.delete(q);for(let q of O){let V=Fp(q);if(V.material!=dl)Op[q]=V.material,V.material=dl,su.add(q)}},lead:m,list:t},say:(A)=>{let[E,f]=M(A);if(E<0)return[];if(t[E][7])return[[t[E][5],...a]];if(t[E][6]==="")return[[t[E][5],...a]];let b=t[E][6]||(t[E][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(h?"":`${E+1} of ${t.length}: `)+t[E][5],...a],[`Good: ${b}`,..._,"good"]]}}}var Fp=(t)=>{let[e,n]=t.split(":"),i=ft[e];return n?i.children[n].children[0]:i.children[0]},dl=at(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),su=new Set,Op={};var fl=!1,kp=()=>fl,zp=(t)=>{fl=!!t,dl.color.set(t?16727536:8188570),dl.emissive.set(t?14684368:4186218)};var ml=(t)=>[be(t.charCodeAt(0)-64),-2.9,Ee(19-+t.slice(1))],mi=(t,e,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",t,e],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",e]],Eo=(t)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",t]],hu="Batteries, ESP32 and drivers <b>out</b>, no USB cable. Dial on <b>200 Ω</b>.",Ir="Must be connected",gl="Must not touch",fs="Measure volts",_l="Measure parts";Yt("blob",(t)=>{H(t,new Ln(1,18,12),at(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var cu=(t)=>/ row/.test(t),Ey=[Li(0.95,1,0.12),Li(-0.95,1,0.12)],pl=([t,e])=>Math.hypot(t[0]-e[0],t[2]-e[2])<4;function Ao(t,e,n={}){let i=t.p.map(([o,,a])=>[ml(o),ml(a)]),s=(o)=>Math.max(0,Math.min(t.p.length-1,Math.floor((o-Bn)/ke))),r=t.p.map(([o,,a,,l],c)=>[...i[c],n.read||(t.ok?"00.4":"1"),!!t.ok,l,t.ok?`${Ve(o)} to ${Ve(a)}`:`${Ve(o)} and ${Ve(a)}, not connected`,n.good]);return{hide:1,h:"",t:"",on:[...e,"dmm","blob"],flip:1,far:1,view:n.view||[134,92,5,-20],lab:[],zoom:(o)=>{let a=s(o),[l,c]=i[a],h=Ve(t.p[a][0]),u=Ve(t.p[a][2]);return pl(i[a])?[{p:l.map((d,m)=>(d+c[m])/2),w:24,q:`Red ${h}, black ${u}`,marks:[[h,-1,...l],[u,1,...c]]}]:[{p:l,w:15,q:`Red tip: ${h}`,c:"rd"},{p:c,w:15,q:`Black tip: ${u}`}]},...Ae(r,{plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,halo:pl(i[0])?0.5:0.75,lean:Ey,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:(o)=>{let[a,l]=i[s(o)],c=ft.blob.children[0];ft.blob.visible=kp()&&!t.ok&&pl([a,l]),c.position.set((a[0]+l[0])/2,-2.9,(a[2]+l[2])/2),c.rotation.y=Math.abs(a[0]-l[0])>1?Lt/2:0}})}}var Gp=(t)=>t.split(",")[0],Vp=[["A16","A4"],["B6","B2"],["A6","B10"]],Wp=[...Vp,...["drvPower","drv3v3","standby","front","rear"].flatMap((t)=>Ki[t].map((e)=>[e.a,e.b]))],Hp=(t,e,n)=>{if(cu(e))return"";let i=n.flatMap(([s,r])=>s==t?[Ve(r)]:r==t?[Ve(s)]:[]);return i.length?`${i.length} wire${i.length>1?"s":""} here: to ${i.join(" and ")}`:n==Wp?"No wire here":""},Ay=(t,e)=>t.p.map(([n,i,s,r],o)=>{let a=Ve(n),l=Ve(s);return{a:[a,i,e&&Hp(n,i,e)],b:[l,r,e&&Hp(s,r,e)],q:t.ok?mi(t.wire===0?`The bare wire is not joined at <b>${a}</b> or <b>${l}</b>. Heat both places again and add solder.`:`First press the tips harder on bare solder. Still a 1? One end must be at <b>${a}</b>, the other at <b>${l}</b>. Count the holes again.${cu(i)||cu(r)?" On the row side, any hole of that row is fine.":""} Then solder the loose end again.`):Eo(pl([ml(n),ml(s)])?`<b>${a}</b> and <b>${l}</b> are joined, but they must be apart. Look for solder or a thin loose strand between them. Clean the iron, then pull its tip through the gap. Do not put in the batteries, the ESP32 or the drivers before this is fixed.`:`The ${Gp(i)} and the ${Gp(r)} are joined. Do <b>not</b> put in the batteries. Wait 5 seconds and read again, because the number can jump first. Still below 50? Send me a photo of this side of the board.`)}}),Ro=(t,e,n,i,s=hu+" Turn the board over, X at the USB end.")=>({k:t.k,n:t.n,g:t.ok?Ir:gl,step:e,s:n,set:t.k=="apart"?s+" Wait until the number stops.":s,items:Ay(t,i==1?Vp:i==3?Wp:0)});var Dr=new yr({color:16101376}),Ry=new yr({color:13209344}),xl=at(3812352,0.9),uu=at(1315863,0.38),Cy=at(12172482,0.38,0.75),Xp=at(14262362,0.3,0.85),qp=at(15331826,0.3,0,{transparent:!0,opacity:0.62,side:Qn}),Zp=(t,e,n)=>new qe(new za(t,{depth:e,bevelEnabled:!1,curveSegments:20}),n),vl=(t,e,n,i,s)=>{let r=Zp(e,n,s);return r.rotation.x=Lt/2,r.position.y=i+n,r.castShadow=r.receiveShadow=!0,t.add(r),r},bl=(t,e,n,i,s)=>{let r=Zp(e,i,s);return r.rotation.y=Lt/2,r.position.set(n,9.4,0),r.castShadow=r.receiveShadow=!0,t.add(r),r},Yp=(t,e,n,i,s)=>{let r=new cs;return r.moveTo(t+i,-n),r.lineTo(e-s,-n),r.quadraticCurveTo(e,-n,e,-n+s),r.lineTo(e,n-s),r.quadraticCurveTo(e,n,e-s,n),r.lineTo(t+i,n),r.quadraticCurveTo(t,n,t,n-i),r.lineTo(t,-n+i),r.quadraticCurveTo(t,-n,t+i,-n),r},yl=(t,e)=>{let n=new Qr;return e(n),t.holes.push(n),t},du=(t,e)=>{let n=new cs,i=Math.asin(e/t);return n.absarc(0,0,t,-i,i,!1),n.absarc(0,0,t,Lt-i,Lt+i,!1),n},Sl=[[-21.2,18.1,-8.9],[-21.2,18.1,8.9]];function fu(){let t=new pe;vl(t,Yp(0,37.4,11.25,0.6,4),18.8,0,Dr),bl(t,du(11.4,9.2),-10.5,10.6,Dr),H(t,Nt(10,15,19.6,0.8),Dr,-5.2,9.4,0);{let e=Yp(37,42.2,2.8,0.2,1.2);yl(e,(n)=>n.absarc(39.8,0,1.5,0,Lt*2,!0)),vl(t,e,2.2,8.3,Dr)}H(t,Nt(37.2,0.12,22.7),Ry,18.7,9.4,0);for(let e of[18.85,-0.05])for(let n of[-8.8,8.8])H(t,Vt(1.6,0.1,20),xl,5.4,e,n).castShadow=!1;for(let e of[-9.2,9.2])H(t,Vt(0.9,0.1,16),xl,1.6,18.85,e).castShadow=!1,H(t,Vt(0.7,0.1,16),xl,34.6,18.85,e).castShadow=!1,H(t,Vt(1.7,0.5,16),xe,2.6,-0.2,e*0.66);H(t,Vt(1.9,1.6,20),Dr,14.4,-0.7,0);{let e=H(t,new Rn(6,12),at(16777215,0.6,0,{transparent:!0,map:on(6,12,(n)=>{n.strokeStyle="#d99f00",n.lineWidth=0.5,n.beginPath(),n.roundRect(0.6,0.6,4.8,10.8,1.6),n.stroke(),n.beginPath();for(let[i,s,r,o]of[[1.7,3,4.3,3],[1.7,5,4.3,5],[3,3,3,5],[1.7,7,4.3,7],[1.7,9,4.3,9],[3,7,3,9]])n.moveTo(i,s),n.lineTo(r,o);n.stroke()})}),4.4,18.87,0);e.rotation.x=-Lt/2,e.castShadow=!1}H(t,Vt(2.7,37,24),So,25.3,9.4,0),H(t,Vt(1,0.1,16),xl,25.3,27.95,0),bl(t,du(10,7.7),-18.6,8.4,Cy),bl(t,du(10.05,7.75),-23.6,5.2,uu);{let e=H(t,Vt(6,1.6,32),uu,-24.2,9.4,0);e.rotation.z=Lt/2;let n=H(t,Vt(1,1.6,16),xe,-25.6,9.4,0);n.rotation.z=Lt/2}for(let e of[-9.9,9.9])H(t,Nt(3,3.6,0.5),uu,-19.4,9.4,e);for(let e of[18.5,-0.5]){let n=new cs;for(let[i,[s,r]]of[[-25.4,-4.4],[-13.4,-4.4],[-12.2,-6],[-3.4,-6],[-3.4,6],[-12.2,6],[-13.4,4.4],[-25.4,4.4]].entries())n[i?"lineTo":"moveTo"](s,r);yl(n,(i)=>{i.moveTo(-10.8,-3.2),i.lineTo(-10.8,3.2),i.lineTo(-5.2,3.2),i.lineTo(-5.2,-3.2)}),vl(t,n,0.8,e,qp).castShadow=!1,H(t,Nt(2.6,1.8,4.6,0.3),Dr,-7,e>0?19.2:-0.4,0)}{let e=new cs;e.absellipse(0,0,8,9.9,0,Lt*2,!1),yl(e,(n)=>n.absellipse(0,0,4.9,6.3,0,Lt*2,!0)),bl(t,e,-26,0.8,qp).castShadow=!1}for(let e of[-1,1]){let n=new cs;n.moveTo(-22.5,e*4.2),n.lineTo(-19.9,e*4.2),n.lineTo(-19.9,e*10.2),n.lineTo(-20.6,e*10.9),n.lineTo(-21.8,e*10.9),n.lineTo(-22.5,e*10.2),yl(n,(s)=>s.absellipse(-21.2,e*8.9,0.75,1.1,0,Lt*2,!0));let i=vl(t,n,0.4,17.5,Xp);i.material=Xp}return t}function pu(){let t=new pe,e=H(t,new Ln(3.4,28,18),at(13202474,0.5),-21.2,21,0);e.scale.y=0.42;let n=H(t,new Rn(5,2.6),at(16777215,0.6,0,{transparent:!0,map:on(5,2.6,(i)=>re(i,"104",2.5,1.3,2,"#2a1408"),24)}),-21.2,22.5,0);n.rotation.set(-Lt/2,0,-Lt/2),n.castShadow=!1;for(let[i,s,r]of Sl)H(t,new qn(new Xn([[i,20.6,Math.sign(r)*2.6],[i,20.7,Math.sign(r)*5.4],[i,19.6,r*0.92],[i,s-0.8,r]].map((o)=>new P(...o)),!1,"centripetal"),24,0.3,8),xe);return t}var $p=0.213,Jp=3.5,Co=(t,e,n,i,s)=>{let r=new pe;return r.position.set(e,n,i),r.rotation.y=s,t.position.y=Jp,t.rotation.z=$p,r.add(t),r},mu=(t,e,n,i,s)=>{let r=new P(...t).applyAxisAngle(new P(0,0,1),$p);return r.y+=Jp,r.applyAxisAngle(new P(0,1,0),s),[r.x+e,r.y+n,r.z+i]};var gt=-9,Nl={red:14688300,black:2434348,white:15790314,orange:15764012,yellow:15910962,green:3650394,blue:3836896,purple:10117848},zn=(t,e)=>[be(t.charCodeAt(0)-64),e,Ee(19-+t.slice(1))],Ur=(t)=>new P(...t),Js=(t,e,n,i)=>Yt(t,(s)=>{let r=new pe;r.position.set(e,gt,n),i(r),s.add(r)}),bu=(t,e,n,i,s,r)=>{let o=H(t,new Rn(e,n),at(16777215,0.6,0,{transparent:!0,map:on(e,n,s,r)}),0,i,0);return o.rotation.x=-Lt/2,o.castShadow=!1,o};Js("holder",-150,-36,(t)=>{H(t,Nt(77,2,41,0.6),Un,0,1,0);for(let e of[-20,0,20])H(t,Nt(77,14,1.6,0.4),Un,0,8,e);for(let e of[-37.8,37.8])H(t,Nt(1.6,14,41,0.4),Un,e,8,0);for(let[e,n]of[[-36,-10],[36,10]])for(let i=0;i<4;i++){let s=H(t,new hs(5.4-i*0.9,0.5,8,24),xe,e-Math.sign(e)*i*1.3,10,n);s.rotation.y=Lt/2}for(let[e,n]of[[36,-10],[-36,10]])H(t,Vt(3.6,1.6),pi,e,10,n).rotation.z=Lt/2;for(let[e,n]of[[39,-10],[39,10],[-39,10]])H(t,Vt(2.6,0.9,6),pi,e,10,n).rotation.z=Lt/2;H(t,Vt(0.45,20),xe,-36,7.5,0).rotation.x=Lt/2,bu(t,70,38,2.1,(e)=>{e.save(),re(e,"-",14,9,7,"#c9c5dd"),re(e,"+",58,9,7,"#c9c5dd"),re(e,"+",12,29,7,"#c9c5dd"),re(e,"-",56,29,7,"#c9c5dd"),e.restore()})});Js("cells",-150,-36,(t)=>{for(let[e,n]of[[-10,1],[10,-1]]){let i=new pe,s=H(i,Vt(9.1,65,40),at(16777215,0.45,0,{map:on(57,65,(r)=>{r.fillStyle="#2f9e52",r.fillRect(0,0,57,65);for(let o of[14,42])re(r,"18650",o,26,5,"#fff"),re(r,"3.7V",o,34,5,"#fff")},10)}));H(i,Vt(9.12,0.8,40),at(15263976,0.5),0,32.6,0),H(i,Vt(3,1.6),xe,0,33.6,0),i.rotation.z=-n*Lt/2,i.position.set(0,11.4,e),t.add(i);for(let[r,o]of[["+",n*25],["-",-n*25]]){let a=bu(t,12,12,20.6,(l)=>{l.fillStyle=r=="+"?"#d42b3a":"#15151a",l.beginPath(),l.arc(6,6,5.4,0,7),l.fill(),re(l,r,6,6.3,9,"#fff")});a.position.x=o,a.position.z=e}}});Js("fuse",-92,28,(t)=>{let e=(n,i,s,r)=>{H(t,Vt(n,i,32),s,r,7,0).rotation.z=Lt/2};e(6.4,13,at(1776416,0.5),11),e(7.6,3,at(2763312,0.5),3.5),e(7,1.6,at(10134445,0.5),1),e(5.4,9,at(1776416,0.5),-4),e(4.6,9,at(2105382,0.5),-12),H(t,Nt(6,0.6,3.6),xe,-20,7,0),H(t,Nt(4,0.6,6),xe,-10,9,5.4)});var Zt={bm:["B-",-18.5,-7.4],mid:["BM",-18.5,0],bp:["B+",-18.5,7.4],pm:["P-",18.5,-4.4],pp:["P+",18.5,4.4]};Js("bms",-76,-6,(t)=>{t.position.y=gt+1.6,Ii(t,44,22,1195924,(e)=>{for(let n in Zt){let[i,s,r]=Zt[n];e.fillStyle="#c9ced4",e.fillRect(22+s-2.6,11+r-1.9,5.2,3.8),re(e,i,22+s+(s<0?5.6:-5.6),11+r,3,"#fff")}re(e,"HX-2S-JH20",22,19.4,2.6,"#cfe0ff")},1.6);for(let e of[-3,6])for(let n of[-6.4,1])H(t,Nt(6,2.2,6,0.3),Yn,e,1.1,n),H(t,Nt(1.4,0.8,5),xe,e+3.6,0.5,n)});Js("switch",-46,56,(t)=>{H(t,Nt(21,2,15,0.6),at(1776416,0.5),0,13,0),H(t,Nt(19,12,12.6,0.6),at(2105382,0.6),0,6.5,0);let e=H(t,Nt(16,4,10,1),at(2894899,0.4),0,14.4,0);e.rotation.z=0.16,bu(e,14,8,2.05,(n)=>{re(n,"I",3.4,4,5,"#fff"),re(n,"O",10.6,4,5,"#fff")});for(let n of[-10.5,10.5])H(t,Nt(5,0.7,4),xe,n+Math.sign(n)*1.6,5,0);H(t,Nt(24,1.6,18,0.6),at(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),0,11.6,0).name="lit"});Yt("press",(t)=>{let e=at(16762967,0.35,0,{emissive:16753183,emissiveIntensity:0.5}),n=H(t,Vt(3.4,8,24,0.1),e,0,4,0);H(t,Vt(1.5,12),e,0,13,0)});var $s={ip:["IN+",-9.3,6.6],im:["IN-",-9.3,-6.6],op:["OUT+",9.3,6.6],om:["OUT-",9.3,-6.6]};Js("buck",26,58,(t)=>{t.position.y=gt+1.6,Ii(t,22.1,16.8,1018445,(n)=>{for(let i in $s){let[s,r,o]=$s[i],a=11.05+r,l=Math.sign(o);n.strokeStyle="#f2f5f2",n.lineWidth=0.22,n.strokeRect(a-1.25,8.4+(l>0?2.8:-7.85),2.5,5.05);for(let c of[4.06,6.6]){let h=8.4+l*c;if(n.fillStyle="#d6dade",l>0)n.fillRect(a-0.85,h-0.85,1.7,1.7);else n.beginPath(),n.arc(a,h,0.9,0,7),n.fill();n.fillStyle="#10141a",n.beginPath(),n.arc(a,h,0.5,0,7),n.fill()}re(n,s,a-Math.sign(r)*3.2,8.4+l*7.3,1.35,"#fff")}},1.4),H(t,Nt(7.4,3.8,7.4,0.7),at(9276038,0.5,0.3),3.6,1.9,-1.2);let e=H(t,new Rn(6,4),at(16777215,0.6,0,{transparent:!0,map:on(6,4,(n)=>re(n,"4R7",3,2.1,2.8,"#26262a"),40)}),3.6,3.83,-1.2);e.rotation.x=-Lt/2,e.castShadow=!1,H(t,Nt(4.9,1.5,3.9,0.2),Yn,-3.4,0.75,0.4);for(let n of[-1.8,2.6])for(let i=0;i<4;i++)H(t,Nt(0.45,0.3,1),xe,-5.3+i*1.27,0.2,n);H(t,Nt(4.4,1.6,2.3,0.2),Yn,-3.8,0.8,-3.5);for(let n of[-9.3,9.3]){H(t,Nt(1.6,1.2,2),at(12159578,0.5),n,0.6,0);for(let i of[-1.3,1.3])H(t,Nt(1.6,1.25,0.6),Cn,n,0.6,i)}for(let n of[-5.6,-3,-0.4])Vs(t,n,5.2)});var Fr={gnd:["GND",17.4,-6.6],bat:["BAT",17.4,6.6]};Js("charge",-76,-56,(t)=>{t.position.y=gt+1.6,Ii(t,39,18,1220698,(e)=>{for(let n in Fr){let[i,s,r]=Fr[n];e.fillStyle="#d6dade",e.beginPath(),e.arc(19.5+s,9+r,1.5,0,7),e.fill(),re(e,i,19.5+s-4.2,9+r,2.3,"#fff")}},1.6),H(t,Nt(8,3.2,9,1.2),xe,-17.4,1.6,0),H(t,Nt(7,4,7,0.5),at(10396070,0.5),-5,2,4.4),H(t,Nt(5,1.5,4),Yn,-2,0.7,-4),H(t,Nt(5,1.5,4),Yn,5,0.7,-4)});var _s=[["Front left",-92,-44],["Front right",92,-44],["Rear left",-92,44],["Rear right",92,44]],yu=(t)=>t<0?Lt:0,Py=(t,e)=>mu(Sl[e],_s[t][1],gt,_s[t][2],yu(_s[t][1]));Yt("motors",(t)=>_s.forEach(([,e,n])=>t.add(Co(fu(),e,gt,n,yu(e)))));Yt("mcaps",(t)=>_s.forEach(([,e,n])=>t.add(Co(pu(),e,gt,n,yu(e)))));var Su=[0,gt,-6,Lt/2],Or=Sl.map((t)=>mu(t,...Su));Yt("mbig",(t)=>t.add(Co(fu(),...Su)));Yt("mbcap",(t)=>t.add(Co(pu(),...Su)));[["mbred","red",0],["mbblk","black",1]].forEach(([t,e,n])=>Yt(t,(i)=>{let[s,r,o]=Or[n],a=n?1:-1;H(i,new qn(new Xn([[s,r+0.3,o],[s+a*4,r+1.6,o+1.5],[s+a*11,r-4,o+6],[s+a*16,gt+2,o+16],[s+a*15,gt+1.4,o+44]].map(Ur),!1,"centripetal"),70,0.95,12),at(Nl[e],0.45));let l=new Xn([[s-a*1,r-0.4,o],[s,r+0.3,o],[s+a*1.4,r+1.1,o+0.5]].map(Ur));H(i,new qn(l,12,0.5,8),Er)}));Yt("mbdot",(t)=>Or.forEach(([e,n,i])=>{let s=H(t,new Ln(1.5,18,12),Cn,e,n+0.3,i);s.scale.y=0.6}));Yt("mbglue",(t)=>Or.forEach(([e,n,i],s)=>{H(t,new Ln(4.2,24,16),at(16774876,0.25,0,{transparent:!0,opacity:0.5}),e+(s?0.8:-0.8),n+0.6,i+0.4).scale.set(0.85,0.55,0.8)}));Yt("iron2",(t)=>{let e=new pe;H(e,Vt(1.3,7,20,0.25),at(13209434,0.35,0.8),0,3.5,0),H(e,Vt(2,16),xe,0,15,0),H(e,Vt(3.4,3),at(2763312,0.6),0,24,0),H(e,Vt(3,34),at(4156415,0.5),0,42,0),e.scale.setScalar(0.7),t.add(e)});var am=(t,e,n)=>{let i=new pe;i.position.set(t,gt+5,e);let s=at(n,0.25,0,{transparent:!0,opacity:0.85,emissive:n,emissiveIntensity:0.25});return H(i,Vt(2.5,6),s,0,3,0),H(i,new Ln(2.5,20,12),s,0,6,0),H(i,Vt(2.9,1),s,0,0.2,0),H(i,Vt(0.3,6),xe,-1.3,-2.6,0),H(i,Vt(0.3,5),xe,1.3,-2.1,0),i},Cl=(t,e,n,i,s)=>{let r=new pe;return r.position.set(e,n,i),H(r,Vt(1.25,6.4,20),at(9226208,0.5)),s.forEach((o,a)=>H(r,Vt(1.32,0.7,20),at(o,0.5),0,2.3-a*1.15,0)),t.add(r),r},Kp=[15764012,15764012,1118481,1118481,8014368],lm=[15764012,15764012,1118481,13639712,8014368],cm=[8014368,1118481,1118481,13639712,8014368],Ye={w:[-62,-38],r:[38,62]};Yt("white",(t)=>Ye.w.forEach((e)=>t.add(am(e,62,16053503))));Yt("redl",(t)=>Ye.r.forEach((e)=>t.add(am(e,62,16724016))));Yt("r330",(t)=>{for(let e of Ye.w)Cl(t,e+8,gt+3,62,Kp).rotation.z=Lt/2;for(let e of Ye.r)Cl(t,e-8,gt+3,62,Kp).rotation.z=Lt/2});Yt("glow",(t)=>[...Ye.w,...Ye.r].forEach((e,n)=>H(t,new Ln(4.6,20,14),new po({color:n<2?16777215:16728128,transparent:!0,opacity:0.55}),e,gt+11,62)));Yt("rsense",(t)=>{for(let[e,n,i]of[["L4","L3",lm],["L3","L2",cm]]){let s=zn(e,0),r=zn(n,0),o=new pe,a=e=="L4"?0:1;Cl(o,0,6,a?0:0,i),o.position.set(s[0]+(a?0:0),0,a?r[2]:s[2]),H(o,Vt(0.3,3),xe,0,1.4,0);let l=a?-2.54:2.54,c=new Xn([[0,9,0],[0,11,l*0.5],[0,9,l],[0,0,l]].map(Ur));H(o,new qn(c,24,0.3,8),xe),t.add(o)}});var ai={},Gn=(t,e,n)=>{let i=ft[t].children[0].position,[,s,r]=e[n];return[i.x+s,gt+2,i.z+r]},We=(t,e,n,i,s,r,o,a)=>{ai[t]={id:t,col:n,from:s,to:r,under:o,note:a,a:e[0],b:e[e.length-1]},Yt("w_"+t,(l)=>{let c=new Xn(e.map(Ur),!1,"centripetal");H(l,new qn(c,90,i?0.95:0.62,10),at(Nl[n],0.45));for(let h of[e[0],e[e.length-1]])H(l,new Ln(i?1.15:0.95,14,10),Cn,...h)})},Iy=0,Dy=(t)=>{let e=zn(t.a,-2.5),n=zn(t.b,-2.5),i=Iy++,s=-4.2-i%4*0.55,r=n[0]-e[0],o=n[2]-e[2],a=Math.abs(r)<2?-3.4-i%3:0;We(t.id,[e,[e[0]+r*0.12+a*0.7,s,e[2]+o*0.2],[e[0]+r*0.5+a,s-0.4,e[2]+o*0.55],[n[0]-r*0.12+a*0.7,s,n[2]-o*0.15],n],t.col,t.thick,t.an+" "+Ve(t.a),t.bn+" "+Ve(t.b),!0)};for(let t of["drvPower","drv3v3","standby","front","rear","sense"])Ki[t].forEach(Dy);var Ie=gt+2,Bi=(t,e=9)=>{let n=zn(t,0);return[[n[0],e,n[2]+2],[n[0],0.4,n[2]]]};We("mid",[[-189.8,gt+10,-26],[-196,gt+6,-16],[-172,Ie,4],[-120,Ie,4],[-104,gt+4,-4],Gn("bms",Zt,"mid")],"white",0,"Holder, gold contact outside, at the end without wires","Protection board BM");We("hm",[[-111,gt+8,-38],[-104,gt+7,-38],[-100,Ie+2,-24],Gn("bms",Zt,"bm")],"black",1,"Holder, black wire","Protection board B-");We("hp",[[-111,gt+8,-34],[-106,gt+6,-26],[-112,Ie,-8],[-122,Ie,12],[-122,gt+6,26],[-113,gt+7,28]],"red",1,"Holder, red wire","Fuse holder, end tab");We("fb",[[-102,gt+9.4,34],[-102,gt+9,42],[-74,Ie+1,42],[-70,Ie+1,18],[-86,gt+6,10],Gn("bms",Zt,"bp")],"red",1,"Fuse holder, side tab","Protection board B+");We("ps",[Gn("bms",Zt,"pp"),[-50,gt+6,2],[-48,Ie,22],[-66,Ie,40],[-68,gt+5,54],[-59,gt+5,56]],"red",1,"Protection board P+","Switch, one tab");We("sb",[[-33,gt+5,56],[-24,gt+5,56],[-14,Ie,48],[-6,6,30],...Bi("J4")],"red",1,"Switch, other tab","BAT row, J4");We("pg",[Gn("bms",Zt,"pm"),[-48,gt+7,-8],[-43,Ie+1,12],[-40,2,34],[-20,7,32],...Bi("G2")],"black",1,"Protection board P-","GND row, G2");We("ip",[Gn("buck",$s,"ip"),[8,gt+6,66],[0,gt+9,52],[-1,7,34],...Bi("K4",11)],"red",1,"BAT row, K4","5V module IN+");We("im",[Gn("buck",$s,"im"),[9,gt+7,47],[0,4,34],...Bi("J2",6)],"black",1,"GND row, J2","5V module IN-");We("op",[Gn("buck",$s,"op"),[44,gt+7,68],[48,gt+9,44],[28,10,36],[-6,12,30],...Bi("F4",12)],"red",1,"5V module OUT+","5V row, F4");We("om",[Gn("buck",$s,"om"),[41,gt+6,46],[28,4,35],[6,5,32],...Bi("L2",5)],"black",1,"5V module OUT-","GND row, L2");We("cb",[Gn("charge",Fr,"bat"),[-50,gt+6,-46],[-46,Ie+2,-14],[-50,gt+6,0],Gn("bms",Zt,"pp")],"red",1,"Charging board BAT","Protection board P+");We("cg",[Gn("charge",Fr,"gnd"),[-46,gt+6,-60],[-42,Ie+2,-34],[-48,gt+6,-12],Gn("bms",Zt,"pm")],"black",1,"Charging board GND","Protection board P-");Ki.motors.forEach(([t,e,n,i,s],r)=>{let[,o,a]=_s[r],l=o<0?1:-1;[[e,n,"red"],[i,s,"black"]].forEach(([c,h,u],d)=>{let m=zn(c,-2.6),_=Py(r,d),y=(_[2]-a)*0.55,p=l<0?[[40,-6,m[2]],[48,Ie+1,(m[2]+a)/2+y]]:[[41,-6,m[2]],[44,Ie,Math.sign(a)*34+y*0.5],[0,Ie,Math.sign(a)*38+y*0.5],[-40,Ie+1,a+y]];We("m"+r+d,[_,[_[0]+l*7,_[1]+0.6,_[2]],...p.reverse(),m],u,1,t+" motor, "+(d?"tab 2":"tab 1"),`Driver ${r<2?1:2}, ${h} ${Ve(c)}`)})});var Br=(t,e)=>[t+e,gt+1,62];We("wl",[Br(Ye.w[0],-1.3),[-66,Ie,48],[-44,2,34],...Bi("B4")],"red",0,"White light 1, long leg","5V row, B4");We("wl2",[Br(Ye.w[1],-1.3),[-46,Ie,54],[-64,Ie,58],Br(Ye.w[0],-1.3)],"red",0,"White light 2, long leg","White light 1, long leg");We("ws",[[Ye.w[1]+12,gt+3,62],[-14,Ie,50],[-8,8,32],...Bi("I5")],"white",0,"White lights, end of both 330 ohm resistors","I5");We("ws2",[[Ye.w[0]+12,gt+3,62],[-46,Ie,72],[-30,Ie,72],[Ye.w[1]+12,gt+3,62]],"white",0,"White light 1, end of its resistor","White light 2, end of its resistor");We("rs",[[Ye.r[0]-12,gt+3,62],[18,Ie,50],[0,8,32],...Bi("J5")],"yellow",0,"Red lights, end of both 330 ohm resistors","J5");We("rs2",[[Ye.r[1]-12,gt+3,62],[44,Ie,72],[30,Ie,72],[Ye.r[0]-12,gt+3,62]],"yellow",0,"Red light 2, end of its resistor","Red light 1, end of its resistor");We("rg",[Br(Ye.r[1],1.3),[66,Ie,46],[44,2,33],[16,6,32],...Bi("K2")],"black",0,"Red light 2, short leg","GND row, K2");We("rg2",[Br(Ye.r[0],1.3),[46,Ie,54],[60,Ie,54],Br(Ye.r[1],1.3)],"black",0,"Red light 1, short leg","Red light 2, short leg");Yt("bridges",(t)=>{for(let e of["I","J"]){let n=zn(e+6,-2.3),i=zn(e+5,-2.3),s=H(t,new Na(0.75,Math.abs(n[2]-i[2]),6,12),Cn,n[0],-2.3,(n[2]+i[2])/2);s.rotation.x=Lt/2}});var Pe=["board","ruler","sockEsp","sockDrv","joints","marks","rails","railDots","caps","links"],je=(t)=>t.map((e)=>"w_"+e),Ml=1.9,Ni=(t,e={})=>({play:{d:t.length*Ml+0.6,f:(n)=>{let i=null;if(t.forEach((s,r)=>{let o=r*Ml,a=ft["w_"+s],[l,c,h]=a.children,u=l.geometry.index.count,d=ai[s];if(a.visible=n>o,l.geometry.setDrawRange(0,Math.floor(u*te(n,o+0.35,o+1.2)/60)*60),c.visible=n>o+0.2,h.visible=n>o+1.25,d.under){for(let[m,_]of[[c,o+0.02],[h,o+1.2]])if(n>_&&n<_+0.42)i=m.position}}),ft.iron.visible=!!i)Ep(i.x,i.z,0,-3);e.also?.(n)}},say:(n)=>{let i=Math.min(t.length-1,Math.floor(n/Ml)),s=ai[t[i]];return n>=t.length*Ml+0.5?[]:[[`${i+1} of ${t.length}: ${s.from} to ${s.to}`,...e.cap||[0,-4,Ee(e.row||10)]]]}}),Zn=(t,e,n,i=16)=>[t,e,i,n],wl=[Zn("Battery holder",-150,-66),Zn("Fuse",-92,28,8),Zn("Protection board",-76,-6,4)],ps=[262,158,4,-74],Ly=(t,e={})=>({play:{d:0.7+t.length*1.8+0.2,f:(n)=>Ap(t,n,0.7,e.sg||1)},say:(n)=>Rp(t,n,0.7).map(([i])=>[i,...e.cap||[-60,24,-70]])}),se=(t,e,n)=>{let i=Gn(t,e,n);return[i[0],i[1]+0.4,i[2]]},Pl=(t)=>zn(t,0.5),$n=(t)=>`<table><tr><th>Wire</th><th>From</th><th>To</th></tr>${t.map((e)=>`<tr><td>${ai[e].col}</td><td>${ai[e].from}</td><td style="font-weight:400">${ai[e].to}</td></tr>`).join("")}</table>`,In=(t)=>`<div class="box ok"><b>Check</b>${t}</div>`,ze=(t)=>`<div class="box no"><b>Careful</b>${t}</div>`,Te=(t)=>`<ol class="do">${t.map((e)=>`<li>${e}</li>`).join("")}</ol>`,gi=(t)=>`<table><tr><th>Red tip, black tip</th><th>Must show</th></tr>${t.map(([e,n,i])=>`<tr><td>${e}</td><td class="${i||"y"}" style="white-space:nowrap">${n}</td></tr>`).join("")}</table>`,Lr=(t,e,n)=>`<figure><img src="../img/${t}.jpg" alt="" width="200" height="200"><figcaption><b>${e}</b>${n}</figcaption></figure>`,Ny="Turn the board over: text 5X7CM at the back, X at the USB end. The hole names here are the letters <b>on that side</b>.",Ke=["holder","fuse","bms","switch","buck","charge"],hm=je(["mid"]),um=[...hm,...je(["hm","hp","fb"])],dm=[...um,...je(["ps","sb","pg"])],fm=[...dm,...je(["cb","cg"])],pm=[...fm,...je(["ip","im"])],kn=[...pm,...je(["op","om"])],Ui={gold:[-115.4,gt+12,-46],spring:[-118,gt+14,-26],mid:[-190.4,gt+11,-26]},hn=Object.fromEntries(Object.entries($s).map(([t,[,e,n]])=>[t,[26+e,gt+2,58+Math.sign(n)*4.06]])),ln=(t,e)=>[be(Xs+t),13.4,Ee(e)],yn=(t)=>zn(t,-2.9),Il=[286,180,4,-68],Al=[206,156,6,-112],_u=null,xi=(t)=>{let e=ft.switch.children[0];_u=!!t,e.children[2].rotation.z=t?0.27:-0.27,e.children.find((n)=>n.name=="lit").visible=t},Mu=(t,e,n)=>{ft.press.visible=t>e&&t<n+0.7,ft.press.position.set(-51.5,gt+16+22*(1-te(t,e,n))+22*te(t,n+0.2,n+0.7),56)},mm=[["5V","A4",-5,0],["BAT","P4",6,0],["GND","P2",6,0],["3V3","I10",7,0]].map(([t,e,n])=>{let i=zn(e,-4);return[t,i[0]+n,i[1],i[2]]}),kr=[{h:"Your power parts",t:`<div class="pics">${Lr("bms","Protection board","HX-2S-JH20. P-, P+ on one end, B-, BM, B+ on the other")}${Lr("charge","Charging board","2S, 2A. BAT and GND at the end without USB")}${Lr("buck","5V module, back side","The names are only on the back")}${Lr("fuse","Fuse holder","one tab at the end, one on the side")}${Lr("switch","Switch","I is on, O is off")}${Lr("holder","Battery holder","spring is minus, gold contact is plus")}</div>`+In("These are your own photos, and all of them match the plan.")+ze("<b>You need 2 batteries of the same kind.</b> Your LetStore receipt shows only 1 EVE 18650 2500 mAh. Do not mix it with another brand, size or an old battery.")+Te(["Unscrew the fuse holder and check that a <b>5A</b> fuse is inside.","Keep the batteries out until step 13."]),on:[...Pe,...Ke],far:1,view:ps,lab:[...wl,Zn("Switch",-46,56,12),Zn("5V module",26,72,0),Zn("Charging board",-76,-72,4)],play:{d:2.6,f:(t)=>Ke.forEach((e,n)=>bn(ft[e],(1-te(t,n*0.3,n*0.3+0.8))*50))}},{h:"Add the middle wire to the holder",t:`<figure class="map"><svg viewBox="0 0 620 540" role="img" aria-label="Your battery holder from above with the battery directions, and its end from outside with the gold contact for the white wire"><rect width="620" height="540" fill="#1b1438"/><image href="../img/holder-map.jpg" width="270" height="520"/>${[[31,"+","-"],[144,"-","+"]].map(([t,e,n])=>`<rect x="${t}" y="84" width="92" height="336" rx="9" fill="#2f9e52" fill-opacity=".42" stroke="#7cf29a" stroke-width="3"/>${[[112,e],[392,n]].map(([i,s])=>`<circle cx="${t+46}" cy="${i}" r="22" fill="${s=="+"?"#d42b3a":"#15151a"}" stroke="#fff" stroke-width="2"/><text x="${t+46}" y="${i+11}" font-size="33">${s}</text>`).join("")}`).join("")}<g font-size="24"><rect x="290" y="14" width="320" height="44" fill="#ff5d73"/><text x="450" y="44" style="fill:#1a1230">red +, to the fuse</text><rect x="290" y="68" width="320" height="44" fill="#c9c5dd"/><text x="450" y="98" style="fill:#1a1230">black -, to B-</text><text x="450" y="196">The other end,</text><text x="450" y="226">from outside</text></g><image href="../img/holder-end.jpg" x="290" y="246" width="320" height="162"/><path d="M193 474H529V358" fill="none" stroke="#ffc857" stroke-width="4" stroke-dasharray="9 7"/><circle cx="193" cy="474" r="17" fill="none" stroke="#ffc857" stroke-width="5"/><circle cx="529" cy="325" r="33" fill="none" stroke="#ffc857" stroke-width="6"/><rect x="290" y="486" width="320" height="44" fill="#fff"/><text x="450" y="516" font-size="24" style="fill:#1a1230">solder white wire here</text></svg></figure>`+Te(["Batteries out. Look at the end <b>without</b> the red and black wires.","Outside there is only <b>one gold contact</b>, shaped like a flower. Inside, the thin spring wire joins it to the other slot.","Multimeter on <b>200 Ω</b>: one tip on this gold contact, the other on the spring at the same end. It must show <b>00.0 to 03.0</b>.","Put a little flux and solder on the gold contact. Then solder a thin wire to it, about 15 cm. White, or any rainbow color.","Touch it for only 2 seconds, then let it cool. The plastic melts and the contact can get loose.","Cover <b>both ends</b> of the holder with thick tape or hot glue."])+In("The gold contact still sits tight, and the white wire is not connected to the red or the black wire. The multimeter shows only a 1.")+ze("Do not solder on the spring. Solder does not stick well to it, and heat makes it soft.")+'<div class="box no"><b>The car base is metal</b>At the wire end, 2 gold contacts and 2 metal pins stick out. If they touch the base, the batteries can short circuit. That is why both ends need tape or glue.</div>',on:[...Pe,...Ke,...hm],far:1,view:ps,lab:wl,...Ni(["mid"],{cap:[-140,12,10]})},{h:"Connect the holder to the protection board",t:Te(["Batteries still out.","Put a piece of heat shrink on each wire <b>before</b> you solder it to the fuse holder.","Black wire of the holder to <b>B-</b>.","Red wire of the holder to the end tab of the fuse holder. Then a red wire from the side tab to <b>B+</b>.","White wire from the single gold contact to <b>BM</b>.","Put the 5A fuse in its holder."])+$n(["hm","hp","fb","mid"])+ze("B- and B+ must never be swapped. Pull the heat shrink over both fuse tabs."),on:[...Pe,...Ke,...um],far:1,view:ps,lab:wl,...Ni(["hm","hp","fb","mid"],{cap:[-130,14,56]})},{h:"Connect the switch and the board",t:Te(["Take the ESP32 and both drivers out of the solder board.","Red wire from <b>P+</b> to one switch tab. Red wire from the other tab to hole <b>J4</b>, the BAT row.","Black wire from <b>P-</b> to hole <b>G2</b>, the GND row.","These hole names are on the <b>top</b> side. Solder them underneath to the bare wire.","Heat shrink on both switch tabs."])+$n(["ps","sb","pg"])+ze("Use the thick red and black wire here, not rainbow wire."),on:[...Pe,...Ke,...dm],far:1,view:ps,lab:[...wl,Zn("Switch",-46,56,12)],...Ni(["ps","sb","pg"],{cap:[-110,14,66]})},{h:"Connect the charging board",t:Te(["Use the end <b>without</b> the USB port. It says BAT on one side and GND on the other.","Red wire from <b>BAT</b> to <b>P+</b>. It shares P+ with the switch wire.","Black wire from <b>GND</b>, beside BAT, to <b>P-</b>."])+$n(["cb","cg"])+In("It charges both batteries through USB-C later. It can also wake up the protection board.")+ze("There is a second GND beside the USB port. Do not use that one, and leave VIN empty."),on:[...Pe,...Ke,...fm],far:1,view:ps,lab:[Zn("Protection board",-76,-6,4),Zn("Charging board",-76,-72,4)],...Ni(["cb","cg"],{cap:[-110,14,30]})},{h:"Connect the input of the 5V module",t:Te(["Turn the 5V module over and read the names on its <b>back</b>. The arrow goes from IN to OUT. Write + and - on the front with a pen, because the sides change when you turn it.","Front side: the gray <b>4R7</b> block is near the OUT end. Each name has 2 holes, and you can use either one.","Red wire from hole <b>K4</b>, the BAT row, to <b>IN+</b>.","Black wire from hole <b>J2</b>, the GND row, to <b>IN-</b>."])+$n(["ip","im"]),on:[...Pe,...Ke,...pm],far:1,view:ps,lab:[Zn("5V module",26,74,0)],...Ni(["ip","im"],{cap:[-60,14,70]})},{h:"Connect the output of the 5V module",t:Te(["Red wire from <b>OUT+</b> to hole <b>F4</b>, the 5V row.","Black wire from <b>OUT-</b> to hole <b>L2</b>, the GND row.","Batteries, ESP32 and drivers stay <b>out</b>. The next steps test everything."])+$n(["op","om"])+ze("F4 is the 5V row and K4 is the BAT row. Look twice before you solder."),on:[...Pe,...Ke,...kn],far:1,view:ps,lab:[Zn("5V module",26,74,0)],...Ni(["op","om"],{cap:[-60,14,70]})},{h:"Measure 1: get the multimeter ready",t:'<figure class="map"><img src="../img/dmm.jpg" alt="The DT-830B multimeter with its red and black test wires" width="560" height="437" style="display:block;width:100%;height:auto"></figure>'+Te(["Black wire into <b>COM</b>, the bottom hole. Red wire into <b>VΩmA</b>, the middle hole.","Turn the dial to <b>200</b> in the green Ω part, straight down from OFF.","Touch the 2 metal tips together, then take them apart."])+gi([["Tips together","00.0 to 02.0"],["Tips apart","1, alone on the left"]])+'<div class="box"><b>How to read it</b>A number with a dot, like 00.4, means <b>connected</b>. A single 1 on the left means <b>not connected</b>.</div>'+ze("Never use the 10A hole, and never measure batteries while the dial is on Ω.")+'<p style="margin-top:12px;color:var(--mut)">This is the DT-830B from your shopping list. It has no beep. If yours is a different one, tell me.</p>',on:["dmm"],far:1,view:[150,104,2,6],lab:[],...Ae([[[36,2,8],[38.6,2,8.6],"00.4",!0,[],"tips together","00.0 to 02.0"],[[20,2,8],[56,2,8.6],"1",!1,[],"tips apart","only a 1"]],{from:au,spot:[-36,-9,0],scale:0.72,size:1.3,cap:[36,6,-36],good:[36,6,-25],rest:[[20,2,8],[56,2,8.6]]})},{h:"Measure 2: the battery wires",t:Te(["Batteries, ESP32 and drivers <b>out</b>. No USB cable. Fuse in.","Dial on <b>200 Ω</b>. Follow the picture, one test at a time.","Press the tip on shiny metal or solder, not on plastic."])+'<div class="box"><b>Your number will be different</b>The number on the 3D meter is only an example. Any number in the green <b>Good</b> range is fine. Touch the 2 tips together first and remember that number: your result should be less than 1 above it.</div>'+gi([["Gold contact at the red wire end, B+","00.0 to 03.0"],["Spring at the same end, B-","00.0 to 03.0"],["Gold contact at the other end, BM","00.0 to 03.0"],["Charging board BAT, P+","00.0 to 03.0"],["Charging board GND, P-","00.0 to 03.0"]])+ze("Only a 1? That wire has no contact. In the first test, check the <b>fuse</b> first. Then heat the solder on both ends again.")+'<button class="fx" data-fix="batt">Test 1 shows only a 1: find the fault</button>',on:[...Pe,...Ke,...kn,"dmm"],far:1,view:Al,lab:[],...Ae([[Ui.gold,se("bms",Zt,"bp"),"00.6",!0,["w_hp","w_fb"],"holder + to B+, through the fuse"],[Ui.spring,se("bms",Zt,"bm"),"00.4",!0,["w_hm"],"holder - to B-"],[Ui.mid,se("bms",Zt,"mid"),"00.5",!0,["w_mid"],"middle wire to BM"],[se("charge",Fr,"bat"),se("bms",Zt,"pp"),"00.4",!0,["w_cb"],"charging board BAT to P+"],[se("charge",Fr,"gnd"),se("bms",Zt,"pm"),"00.4",!0,["w_cg"],"charging board GND to P-"]],{cap:[-112,24,-76]})},{h:"Measure 3: the switch and the 5V module",t:Te(["Same setting, <b>200 Ω</b>. Batteries still out.","Red tip on <b>P+</b>, black tip on <b>IN+</b>. Press the switch on, then off.","Then P- and IN-. The switch does not matter there."])+gi([["P+, IN+, switch <b>on</b>","00.0 to 03.0"],["P+, IN+, switch <b>off</b>","1"],["P-, IN-","00.0 to 03.0"]])+In("This tests the switch, the BAT row, the GND row and 5 wires at once.")+ze("Always a 1? Check the 2 switch tabs, then J4 and K4. Never a 1? The 2 switch tabs touch each other.")+'<button class="fx" data-fix="plus">P+ to IN+ shows only a 1: find the fault</button><button class="fx" data-fix="minus">P- to IN- shows only a 1: find the fault</button>',on:[...Pe,...Ke,...kn,"dmm"],far:1,view:Il,lab:[],...Ae([[se("bms",Zt,"pp"),hn.ip,"00.6",!0,["w_ps","w_sb","w_ip"],"P+ to IN+, switch on"],[se("bms",Zt,"pp"),hn.ip,"1",!1,[],"P+ to IN+, switch off"],[se("bms",Zt,"pm"),hn.im,"00.4",!0,["w_pg","w_im"],"P- to IN-"]],{before:(t)=>xi(t<Bn+ke+0.5)})},{h:"Measure 4: no short on the battery side",t:Te(["Same setting, <b>200 Ω</b>. Switch <b>off</b>, batteries out.","Now these places must <b>not</b> be connected.","The number may jump for 2 seconds. Wait until it stops."])+gi([["B+, B-","1"],["BM, B-","1"],["B+, BM","1"],["P+, P-","1"]])+In("A number above 50 is also fine. The small chips can cause it.")+ze("A number near 0 is a <b>short circuit</b>. Do not put in the batteries. Look for solder or a loose wire between the 2 places, and send me a photo."),on:[...Pe,...Ke,...kn,"dmm"],far:1,view:Al,lab:[],...Ae([[se("bms",Zt,"bp"),se("bms",Zt,"bm"),"1",!1,[],"B+ and B-"],[se("bms",Zt,"mid"),se("bms",Zt,"bm"),"1",!1,[],"BM and B-"],[se("bms",Zt,"bp"),se("bms",Zt,"mid"),"1",!1,[],"B+ and BM"],[se("bms",Zt,"pp"),se("bms",Zt,"pm"),"1",!1,[],"P+ and P-"]],{cap:[-112,24,-76]})},{h:"Measure 5: no short on the solder board",t:Te(["Same setting, <b>200 Ω</b>. Switch off. ESP32, drivers and batteries <b>out</b>.","Turn the solder board over, USB end to the left. Touch the <b>bare wire</b> of each row.","Red tip on the first name, black tip on the second."])+"<table><tr><th>Row underneath</th><th>Letters</th></tr><tr><td>5V, row 4</td><td>R to X</td></tr><tr><td>BAT, row 4</td><td>I to P</td></tr><tr><td>GND, row 2</td><td>I to X</td></tr><tr><td>3V3, row 10</td><td>P to W</td></tr></table>"+gi([["BAT, GND","1"],["5V, GND","1"],["BAT, 5V","1"],["3V3, GND","1"],["BAT, 3V3","1"],["5V, 3V3","1"]])+In("A number above 50 is also fine. This also tests the 10 driver wires you already soldered in Part 3. They are not in this picture.")+ze("Near 0 is a short circuit. For <b>3V3 and GND</b>, look first at G8 and G9, then at A12 and A13. Do not put in the batteries."),on:[...Pe,"dmm"],flip:1,far:1,view:[158,92,2,-18],lab:mm,...Ae([["K4","K2","BAT and GND"],["D4","D2","5V and GND"],["J4","F4","BAT and 5V"],["E10","E2","3V3 and GND"],["L4","H10","BAT and 3V3"],["C4","C10","5V and 3V3"]].map(([t,e,n])=>[yn(t),yn(e),"1",!1,[],n]),{sg:-1,spot:[-72,22,-4],size:1,cap:[0,-4,-34],good:[0,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{h:"Measure 6: put in the batteries",t:Te(["Do this only when measure 1 to 5 are <b>all good</b>.","Turn the board back. ESP32 and drivers <b>out</b>, switch <b>off</b>. No metal or wire may lie under the board.","First turn the dial to <b>20</b> in the white <b>DCV</b> part.","The two batteries point <b>opposite ways</b>. The flat end goes to the spring. Nothing may get warm."])+gi([["B+, B-","6.4 to 8.4"],["BM, B-","3.2 to 4.2, half of it"],["P+, P-","same as B+, B-"]])+'<div class="box"><b>B+ or BM is wrong?</b>Take both batteries out and do <b>not</b> plug in the charger. If BM shows about 0 or a small minus number, the battery between B- and BM is missing, empty or not touching. Measure each battery alone: 3.0 to 4.2 is good.</div><div class="box"><b>Only P+ and P- are low?</b>If B+ and BM are both good, the protection board is asleep. That is normal after the first connection. Plug a 5V charger into the USB-C port of the charging board for about 10 seconds, unplug it, then measure again.</div><button class="fx" data-fix="wake">Only P+ and P- are low: wake up the blue board</button><div class="box"><b>A minus sign?</b>The red and black tips are swapped. If they are not, a battery is the wrong way around: take both out.</div>'+ze("Hot, smell or smoke: take the batteries out at once. The 2 tips must never touch each other here.")+'<button class="fx" data-fix="cell">A number is wrong: check the batteries</button>',on:[...Pe,...Ke,...kn,"cells","dmm"],far:1,view:Al,lab:[],...Ae([[se("bms",Zt,"bp"),se("bms",Zt,"bm"),"7.60",!0,[],"B+ and B-","6.4 to 8.4 V"],[se("bms",Zt,"mid"),se("bms",Zt,"bm"),"3.80",!0,[],"BM and B-","3.2 to 4.2 V"],[se("bms",Zt,"pp"),se("bms",Zt,"pm"),"7.60",!0,[],"P+ and P-","same as B+, B-"]],{from:oi,to:an,lead:3.4,cap:[-112,24,-76],before:(t)=>ft.cells.children[0].children.forEach((e,n)=>{let i=Math.floor(n/3);e.position.y=(n%3?20.6:11.4)+40*(1-te(t,1.1+i*0.9,2+i*0.9))})})},{h:"Measure 7: switch on, check 5V",t:Te(["ESP32 and drivers still <b>out</b>. Dial on <b>20 DCV</b>.","Switch <b>on</b>.","Measure the input, then the output of the 5V module.","Switch off again."])+gi([["IN+, IN-","6.4 to 8.4"],["OUT+, OUT-","4.8 to 5.2"]])+ze("If OUT shows more than 5.3, switch off and stop. It would break the ESP32. Tell me the number.")+'<div class="box"><b>IN is good but OUT shows 0?</b>IN and OUT may be swapped. Read the names on the back of the module again.</div>',on:[...Pe,...Ke,...kn,"cells","dmm"],far:1,view:Il,lab:[],...Ae([[hn.ip,hn.im,"7.60",!0,[],"IN+ and IN-","6.4 to 8.4 V"],[hn.op,hn.om,"5.02",!0,[],"OUT+ and OUT-","4.8 to 5.2 V"]],{to:an,lead:2,before:(t)=>xi(t>0.9)})},{h:"Measure 8: start the ESP32",t:Te(["Switch <b>off</b>. Push in the ESP32, USB to the left. Leave the drivers out.","<b>No USB cable</b> in the ESP32.","Switch on. The small red light on the ESP32 turns on.","Touch the pins on top of the ESP32. Use the GND in the <b>other</b> row, so the tips stay far apart."])+gi([["3V3, GND","3.2 to 3.4"],["VIN, GND","4.8 to 5.2"]])+ze("Never use the batteries and a USB cable in the ESP32 at the same time. Switch the car off first.")+In("Part 2 is done and measured. Switch off, and take the batteries out before you solder Part 3."),on:[...Pe,...Ke,...kn,"cells","esp","led","dmm"],far:1,view:[164,96,6,-20],lab:[],...Ae([[ln(0,dn),ln(1,Fn),"3.30",!0,[],"3V3 and GND","3.2 to 3.4 V"],[ln(0,Fn),ln(1,dn),"5.02",!0,[],"VIN and GND","4.8 to 5.2 V"]],{to:an,lead:3.2,spot:[-74,-9,2],size:1,cap:[0,14,-40],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:(t)=>{bn(ft.esp,22*(1-te(t,0.3,1.5))),ft.led.visible=t>2,xi(t>1.8)}})}];Yt("plate",(t)=>{let e=new pe;e.position.set(-26,18,-42),e.rotation.x=Lt,Ii(e,34,13,1195924,(n)=>{for(let[i,s]of[["P-",8],["P+",26]])n.fillStyle="#c9ced4",n.fillRect(s-3,1.4,6,4.4),re(n,i,s,9.4,4,"#fff")},1.6),t.add(e)});var Zs=se("bms",Zt,"pp"),Lo=se("bms",Zt,"pm"),xu=(t)=>[t[0]+1.6,t[1],t[2]+0.8],jp=[[-58.1,gt+5.5,56],[-33.9,gt+5.5,56]],Qp={end:[-112,gt+7.4,28],side:[-102,gt+9.4,33.6]},tm=[-17,17.7,-38.7],em=[-35,17.7,-38.7],Sn=(t,e,n,i=[])=>[t,e,"00.6",!0,i,n,"00.0 to 05.0"],Uy=[Sn(Zs,xu(Zs),"both tips on P+"),Sn(Zs,jp[0],"P+ to the first switch tab",["w_ps"]),Sn(Zs,jp[1],"P+ to the second switch tab",["w_ps"]),Sn(Zs,hn.ip,"P+ to IN+",["w_ip"]),Sn(Lo,xu(Lo),"both tips on P-"),Sn(Lo,hn.im,"P- to IN-",["w_im"])],gm=[Sn(Ui.gold,xu(Ui.gold),"both tips on the gold contact"),Sn(Ui.gold,Qp.end,"gold contact to the end tab",["w_hp"]),Sn(Ui.gold,Qp.side,"gold contact to the side tab",["w_hp"]),Sn(Ui.gold,se("bms",Zt,"bp"),"gold contact to B+",["w_fb"])],Fy=[Sn(tm,yn("J4"),"P+ to O4, under the board"),Sn(tm,yn("K4"),"P+ to N4, under the board"),Sn(em,yn("G2"),"P- to R2, under the board"),Sn(em,yn("J2"),"P- to O2, under the board")];gm.push(Sn(Ui.spring,se("bms",Zt,"bm"),"spring to B-",["w_hm"]),Sn(Ui.mid,se("bms",Zt,"mid"),"gold contact to BM",["w_mid"]));var Oy=ft.cells.children[0].children.map((t)=>t.position.clone()),gu=[[70,-2.3,62],[70,-2.3,74]],Dl=(t)=>ft.cells.children[0].children.forEach((e,n)=>{let i=Math.floor(n/3),s=t?t(i):0,r=Oy[n];e.position.set(r.x+gu[i][0]*s,r.y+gu[i][1]*s+Math.sin(s*Lt)*34,r.z+gu[i][2]*s)}),No=[[-128,-4,62],[-128,-4,74]],xs=(t,e,n,i,s)=>[t,e,n,!0,[],i,s],Ll=(t)=>[...No,"0.00",!0,[],t,"",1],By=[Ll("take both batteries out"),xs([-45.4,gt+10,16],[-112.8,gt+10,16],"3.80","battery 1 alone","3.0 to 4.2 V"),xs([-114.6,gt+10,48],[-47.2,gt+10,48],"3.80","battery 2 alone","3.0 to 4.2 V")],ky=[Ll("put both batteries back, opposite ways"),xs(se("bms",Zt,"mid"),se("bms",Zt,"bm"),"3.80","BM and B-","3.0 to 4.2 V"),xs(se("bms",Zt,"bp"),se("bms",Zt,"mid"),"3.80","B+ and BM","3.0 to 4.2 V"),xs(se("bms",Zt,"bp"),se("bms",Zt,"bm"),"7.60","B+ and B-","6.4 to 8.4 V")];Yt("plug",(t)=>{let e=new pe;e.position.set(-97,gt+3.2,-56),H(e,Nt(7,2.6,8.4,1),xe,-1.5,0,0),H(e,Nt(7,6,11,1.6),at(15921902,0.5),-8,0,0),H(e,new qn(new Xn([[-9,0,-4],[-9,1,-14],[-6,0,-30],[6,-1,-52]].map(Ur)),40,1.8,12),at(15921902,0.5)),t.add(e)});Yt("chled",(t)=>H(t,Nt(2.4,1.2,1.6),at(16724016,0.3,0,{emissive:16719904,emissiveIntensity:3}),-66,gt+2.4,-50));var zy=(t)=>{xi(!1);let e=Bn+ke,n=te(t,e+0.1,e+1.2)*(1-te(t,e+ke+0.1,e+ke+1.2));ft.plug.children[0].position.set(-97-10*(1-n),gt+3.2+34*(1-n),-56),ft.plug.visible=n>0.01,ft.chled.visible=n>0.97},Gy=[Ll("switch off, batteries in"),[...No,"0.00",!0,["w_cb","w_cg"],"charger in, wait 10 seconds","",1],Ll("charger out again"),xs(Zs,Lo,"7.60","P+ and P-","6.4 to 8.4 V"),xs(Zs,se("bms",Zt,"bm"),"7.60","P+ and B-","6.4 to 8.4 V"),xs(se("bms",Zt,"bp"),Lo,"7.60","B+ and P-","6.4 to 8.4 V")];kr.push({hide:1,h:"",t:"",on:[...Pe,"bms","switch","buck",...je(["ps","sb","pg","ip","im","op","om"]),"dmm"],far:1,view:[200,124,12,-50],lab:[],...Ae(Uy,{plain:1,spot:[-126,-9,14],cap:[-50,24,-44],before:()=>xi(!0)})},{hide:1,h:"",t:"",on:[...Pe,"plate","dmm"],flip:1,far:1,view:[160,104,7,-18],lab:mm.slice(1,3),...Ae(Fy,{plain:1,sg:-1,spot:[-72,22,-4],size:1,cap:[26,-4,-36],good:[26,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{hide:1,h:"",t:"",on:["holder","fuse","bms",...je(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],...Ae(gm,{plain:1,cap:[-122,24,-76]})},{hide:1,h:"",t:"",on:["holder","cells","dmm"],far:1,view:[176,156,8,-112],lab:[],...Ae(By,{plain:1,to:an,rest:No,cap:[-90,24,-66],before:(t)=>Dl((e)=>te(t,Bn+0.2+e*0.9,Bn+1.5+e*0.9))})},{hide:1,h:"",t:"",on:["holder","fuse","bms","cells",...je(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],...Ae(ky,{plain:1,to:an,rest:No,cap:[-122,24,-76],before:(t)=>Dl((e)=>1-te(t,Bn+0.2+e*0.9,Bn+1.5+e*0.9))})},{hide:1,h:"",t:"",on:[...Pe,...Ke,...kn,"cells","plug","chled","dmm"],far:1,view:[206,166,-2,-112],lab:[],...Ae(Gy,{plain:1,to:an,rest:No,cap:[-112,24,-86],before:zy})});for(let t of kr.slice(0,-6)){let e=t.play.f;t.play.f=(n)=>{xi(!1),Dl(),e(n)}}var Po=(t)=>Ki[t].map((e)=>e.id),ms=[Po("drvPower"),Po("drv3v3"),Po("standby"),Po("front"),Po("rear")],Oi=(t)=>je(ms.slice(0,t+1).flat()),Hy=[94,88,2],Io=(t,e,n)=>({h:e,t:n,on:[...Pe,...Oi(t),"iron"],flip:1,view:Hy,lab:[],...Ni(ms[t],{row:0.4})}),aT=ms.flat(),Tl=_s.flatMap((t,e)=>[`m${e}0`,`m${e}1`]),nm=[284,138,4],im=_s.map(([t,e,n])=>[t,e,24,n-14]),sm=(t)=>zn(t,-2.9),Vy=[["J16","R13","00.4","pin 32 to AIN1"],["F6","R4","00.4","RX2 to AIN1"],["E6","R14","00.5","pin 4 to STBY"],["R13","R12","1","AIN1 and AIN2"],["X11","X12","1","VM and VCC"],["X2","X3","1","VM and VCC"]].map(([t,e,n,i])=>[sm(t),sm(e),n,n!="1",[],i]),ye=[{h:"Battery power to the drivers",t:Te(["Batteries <b>out</b>. Take the ESP32 and drivers out too.",Ny,"Use the <b>thick</b> red and black wire. Solder each end onto the leg or the bare wire."])+$n(ms[0])+ze("VM gets battery power. It sits right beside VCC, which gets only 3.3V. The solder must not touch both."),...{},...(({h:t,t:e,...n})=>n)(Io(0,"",""))},Io(1,"3.3V to the drivers",Te(["Same side. Use rainbow wires: cut off the plugs and take off 3 mm of plastic.","Any color is fine. Orange is only for the picture.","Two wires can share one leg."])+$n(ms[1])+In("PWMA and PWMB stay on 3.3V all the time. The ESP32 controls the speed with the other pins.")),Io(2,"The on signal",Te(["One wire goes from the ESP32 to driver 2, and one more from there to driver 1.","With this signal the motors stay off until the ESP32 is ready."])+$n(ms[2])),Io(3,"Signals for the front wheels",Te(["4 thin wires from the back row of the ESP32 to driver 1.","Do one wire, then check it on the picture, then do the next."])+$n(ms[3])),Io(4,"Signals for the rear wheels",Te(["4 thin wires from the front row of the ESP32 to driver 2."])+$n(ms[4])+ze("RX2 is pin 16 and TX2 is pin 17. Do not use RX0 or TX0.")),{h:"Check all the wires",t:Te(["Nothing plugged in, batteries out. Multimeter on <b>200 Ω</b>.","Press the gold button. It shows <b>one place at a time</b>, and you tell it what your multimeter shows.","You can stop any time. Your ticks are saved."])+ze("Do not skip the second half. Battery power on a 3.3V pin breaks the ESP32 and the drivers."),on:[...Pe,...Oi(4),"dmm"],flip:1,far:1,view:[158,92,2,-18],lab:[],...Ae(Vy,{sg:-1,spot:[-72,22,-4],size:1,cap:[0,-4,-34],good:[0,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{h:"Prepare the 4 motors",t:'<figure class="map"><svg viewBox="0 0 704 784" role="img" aria-label="Your motor with the logo side up and the black end to you: tab 1 is left, tab 2 is right"><image href="../img/motor-tabs.jpg" width="704" height="784"/><g font-size="38"><circle cx="246" cy="620" r="50" fill="none" stroke="#ff5d73" stroke-width="8"/><circle cx="600" cy="560" r="50" fill="none" stroke="#fff" stroke-width="8"/><rect x="16" y="700" width="262" height="60" fill="#ff5d73"/><text x="147" y="743" style="fill:#1a1230">tab 1, red</text><rect x="410" y="700" width="280" height="60" fill="#fff"/><text x="550" y="743" style="fill:#1a1230">tab 2, black</text></g></svg></figure>'+Te(["Lay the motor with the <b>logo side up</b>. That is the side without screws. Turn the black end towards you.","Now you see 2 copper tabs, left and right of the clear strap. <b>Left is tab 1, right is tab 2.</b> Do it the same way on all 4 motors.","Lay one capacitor marked <b>104</b> on the clear strap. Put one leg in the hole of each tab.","Cut 4 red and 4 black wires, <b>20 cm</b> each, and take 3 mm of plastic off both ends. Use the thick wire (22AWG).","Red wire in tab 1, black wire in tab 2. Solder each tab for only <b>2 seconds</b>, because the strap melts.","Put a little hot glue on both tabs, so nothing pulls on them. They <b>break easily</b>."])+'<button class="fx" data-scene="cut">Show me: cut the wires, 20 cm</button><div class="box"><b>Why 20 cm?</b>In the car, the longest way from a motor to the board is about 10 cm. The rest lets you turn the board over to solder. For all 8 you need 80 cm of red and 80 cm of black. Not enough wire? 15 cm also works, but do not go shorter.</div>'+In("The 104 capacitor has no direction.")+ze("The legs must not touch the <b>silver metal</b>. Keep the wires and the glue away from the <b>small pin in the middle</b>, because it turns."),on:["mbig","mbcap","mbred","mbblk","mbdot","mbglue","iron2"],far:1,view:[104,80,2],lab:[],say:(t)=>{let[e,n]=Or,i=[["Tab 1, left",e[0]-13,e[1],e[2]-1],["Tab 2, right",n[0]+13,n[1],n[2]-1]],s=t<1.4?"Logo side up, black end to you":t<3?"1. Capacitor 104 on the clear strap":t<4.6?"2. Red wire in tab 1":t<6.2?"3. Black wire in tab 2":t<9.6?"4. Solder both tabs, 2 seconds each":"5. Hot glue on both tabs";if(t<1.4)i.push(["This pin turns, keep it free",0,gt+4,22.5]);return[...i,[s,0,gt,32]]},play:{d:11.4,f:(t)=>{let e=(h,u,d=26)=>{ft[h].visible=t>u,bn(ft[h],d*(1-te(t,u,u+1.1)))};bn(ft.mbig,30*(1-te(t,0,0.9))),e("mbcap",1.4);for(let[h,u,d]of[["mbred",3,-1],["mbblk",4.6,1]])ft[h].visible=t>u,ft[h].position.set(d*30*(1-te(t,u,u+1.1)),12*(1-te(t,u,u+1.1)),0);let n=t<7.8?0:1,i=6.2+n*1.6,s=t-i,r=24*(1-te(s,0,0.4))+24*te(s,1.25,1.6),o=ft.iron2.children[0],[a,l,c]=Or[n];ft.iron2.visible=t>6.2&&t<9.4,o.position.set(a+(n?1:-1)*r*0.5,l+0.6+r,c),qs(o,n?-0.8:0.8,-1,-0.25),Ji("mbdot").forEach((h,u)=>{h.visible=t>6.2+u*1.6+0.9}),ft.mbglue.visible=t>9.6,Ji("mbglue").forEach((h,u)=>{let d=te(t,9.6+u*0.7,10.4+u*0.7);h.visible=d>0.01,h.scale.set(0.85*d,0.55*d,0.8*d)})}}},{h:"Connect the motors",t:Te(["Red is tab 1 and black is tab 2, like in step 7. Solder the other ends on the underside, in column <b>A</b> there. The names in the table are underside letters.","Front is the end of the car with the white lights.","Hot glue the 8 wires to the edge of the board."])+$n(Tl)+In("If a wheel turns the wrong way later, we change it in the software. You do not have to solder again."),on:[...Pe,...Oi(4),"motors","mcaps",...je(Tl)],far:1,view:nm,lab:im,...Ni(Tl,{cap:[0,14,60]})},{h:"Plug in the drivers and switch on",t:Te(["Switch off. Push in the <b>ESP32</b> and <b>both drivers</b>. The gold part on each driver is closest to you, and PWMA is beside the ESP32.","Put the car on something, so the wheels hang free.","Batteries in, switch on. Hold a finger near the drivers for 10 seconds.","Measure on 20 V."])+gi([["5V row, GND row","4.8 to 5.2"],["3V3 row, GND row","3.2 to 3.4"]])+In("The motors do <b>not</b> turn yet. That is right, because there is no software on the ESP32.")+ze("If a driver gets hot, switch off at once and check its direction."),on:[...Pe,...Oi(4),"motors","mcaps",...je(Tl),"esp","drv","led"],far:1,view:nm,lab:im,play:{d:4.4,f:(t)=>{bn(ft.esp,22*(1-te(t,0.3,1.4))),Ji("drv").forEach((e,n)=>{e.position.y=12.5+22*(1-te(t,1.2+n*0.6,2.3+n*0.6))}),ft.led.visible=t>3.5}}}],gs=["wl","wl2","ws2","ws"],Nr=["rg2","rg","rs2","rs"],_i=[...Pe,...Oi(4)],El=[170,124,22],Wy=[[Pl("L3"),Pl("F2"),"1.5 to 2.0V"]];Yt("cutrule",(t)=>{let e=H(t,new Rn(212,20),at(16777215,0.6,0,{map:on(212,20,(n)=>{n.fillStyle="#ffc857",n.fillRect(0,0,212,20),n.fillStyle="#1a1230";for(let i=0;i<=200;i+=5)n.fillRect(6+i-0.2,0,0.4,i%10?3.4:6);for(let i=0;i<=20;i++)if(i%5==0||i%1==0)re(n,String(i),6+i*10,i%5?10:11.4,i%5?4.4:7.4,"#1a1230")},8)}),0,gt+0.3,12);e.rotation.x=-Lt/2});var vu=(t)=>-4-t*7;Yt("cutw",(t)=>{for(let e=0;e<8;e++){let n=new pe,i=at(e%2?7632010:Nl.red,0.45),s=(r,o,a,l)=>{let c=H(n,Vt(r,o,14),a,l,0,0);return c.rotation.z=Lt/2,c};if(n.position.set(0,gt+1.2,vu(e)),s(0.95,194,i,0),s(0.55,200,Er,0),s(1,3,i,-98.5),s(1,3,i,98.5),!e)s(0.95,60,i,130);t.add(n)}});Yt("cutter",(t)=>{let e=new pe;for(let n of[-1,1]){let i=new pe;H(i,Nt(2,3,14,0.4),xe,0,0,5),H(i,Nt(4,5,34,1.6),at(14688300,0.5),n*1.5,0,28),i.name="arm",e.add(i)}t.add(e)});var Xy=ye.length;ye.push({hide:1,h:"",t:"",on:["cutrule","cutw","cutter"],far:1,view:[244,110,0],lab:[["0",-100,gt,27],["20 cm",100,gt,27]],say:(t)=>[[t<1.6?"1. Lay the red wire along a ruler":t<3?"2. Cut it at 20 cm":t<4.8?"3. Take 3 mm of plastic off both ends":t<7.6?"4. Make 4 red and 4 black wires":"Done: 4 red and 4 black, 20 cm each",0,gt,40]],play:{d:8.4,f:(t)=>{let e=Ji("cutw"),n=e[0].children;e.forEach((r,o)=>{r.visible=!o||t>4.8+o*0.34,r.position.x=o?0:230*(1-te(t,0,1.4)),r.position.z=vu(o)+(o?30*(1-te(t,4.8+o*0.34,5.3+o*0.34)):0);for(let[a,l]of[[2,-1],[3,1]]){let c=o?1:te(t,3.2,4.4);r.children[a].position.x=l*(98.5+c*14),r.children[a].visible=c<0.98}}),n[4].position.x=130+70*te(t,2.6,3.4),n[4].visible=t<3.4;let i=ft.cutter.children[0],s=1-te(t,2,2.4)+te(t,2.8,3.2);ft.cutter.visible=t>1.5&&t<3.6,i.position.set(100,gt+3+26*(1-te(t,1.5,2))+30*te(t,3,3.6),vu(0)+1),i.children.forEach((r,o)=>{r.rotation.y=(o?1:-1)*(0.05+0.32*s)})}}});var Pn=[{h:"Resistors on the 4 lights",t:Te(["Each light has a <b>long leg</b> (plus) and a <b>short leg</b> (minus).","2 white lights: solder a <b>330 ohm</b> resistor to the <b>short</b> leg.","2 red lights: solder a <b>330 ohm</b> resistor to the <b>long</b> leg.","Put heat shrink over every leg."])+In("Measure one resistor on 2000 ohm. It shows about 330.")+ze("Never connect a light without its resistor."),on:[..._i,"white","redl","r330"],far:1,view:El,lab:[["2 white, front",-50,6,74],["2 red, back",50,6,74]],play:{d:2.6,f:(t)=>{for(let e of["white","redl"])bn(ft[e],40*(1-te(t,e=="white"?0:0.3,e=="white"?0.9:1.2)));ft.r330.visible=t>1.2,bn(ft.r330,25*(1-te(t,1.2,2.2)))}}},{h:"Connect the white lights",t:Te(["Batteries out. Hole names are on the <b>top</b> side.","Join the 2 long legs with a wire, then go to hole <b>B4</b>, the 5V row.","Join the free ends of the 2 resistors, then go to hole <b>I5</b>.","Underneath, make a small solder bridge from this hole to the ESP32 leg beside it: <b>P5 to P6</b> in underside letters."])+$n(gs)+In("White lights need 5V to shine well. Pin 18 switches them."),on:[..._i,"white","redl","r330","bridges",...je(gs)],far:1,view:El,lab:[["2 white, front",-50,6,80]],...Ni(gs,{cap:[0,14,46]})},{h:"Connect the red lights",t:Te(["Join the 2 short legs with a wire, then go to hole <b>K2</b>, the GND row.","Join the free ends of the 2 resistors, then go to hole <b>J5</b>.","Underneath, bridge <b>O5 to O6</b> in underside letters."])+$n(Nr)+ze("I5 and J5 are next to each other. Their bridges must not touch."),on:[..._i,"white","redl","r330","bridges",...je(gs),...je(Nr)],far:1,view:El,lab:[["2 red, back",50,6,80]],...Ni(Nr,{cap:[0,14,46]})},{h:"Add the battery check",t:Te(["2 resistors stand on the board, on the <b>top</b> side.","<b>33k</b>: from L4, the BAT row, to <b>L3</b>.","<b>10k</b>: from the same hole <b>L3</b> to L2, the GND row.","Underneath, one thin wire from the resistors to pin 34: <b>M3 to M16</b> in underside letters."])+In("Measure them before you solder: 33k shows about 33, and 10k shows about 10, on 200k.")+ze("Do not swap them. The other way around, pin 34 gets more than 6V and breaks."),on:[..._i,"rsense","w_n1"],lab:[["33k",be(12)-7,13,Ee(15)],["10k",be(12)+7,13,Ee(17)]],play:{d:3.2,f:(t)=>{ft.rsense.children.forEach((e,n)=>{e.position.y=26*(1-te(t,0.2+n*0.9,1.4+n*0.9))}),ft.w_n1.visible=t>2.4}}},{h:"Test the battery check",t:Te(["ESP32 and drivers <b>out</b>. Batteries in, switch on.","Red tip on L3, black tip on the GND row, on 20 V."])+gi([["L3, GND row","1.5 to 2.0"]])+ze("If it shows more than 3, switch off. The 2 resistors are swapped. Do not plug in the ESP32."),on:[..._i,"rsense","w_n1","probes"],lab:[],...Ly(Wy,{cap:[0,24,Ee(4)]})},{h:"Test the 2 white lights",t:Te(["Switch off. ESP32 still out.","Push a short jumper wire between socket hole <b>I6</b> and socket hole <b>B6</b>, which is GND.","Switch on. Both <b>white</b> lights turn on. Switch off.","Take the jumper wire out. The red lights get their test later, with the software."])+ze("Never leave this jumper wire in when you plug in the ESP32."),on:[..._i,"white","redl","r330","bridges","glow",...je(gs),...je(Nr)],far:1,view:El,lab:[["I6 to B6",be(5),14,Ee(13)]],play:{d:2.4,f:(t)=>{ft.glow.children.forEach((e,n)=>{e.visible=n<2&&t>1.2})}}},{h:"First charge",t:Te(["Switch <b>off</b>. Batteries in.","Plug your 5V 2A charger into the USB-C port of the <b>charging board</b>, not the ESP32.","One light on the charging board shows that it charges. The other one shows that it is full.","Your board is the 2A version, so a full charge takes about 3 hours. The board and the charger get warm.","Stay in the room for the first charge, and touch the batteries every 10 minutes."])+gi([["B+, B-, when full","8.3 to 8.4"],["BM, B-, when full","4.1 to 4.2"]])+ze("Warm is fine. If a battery gets <b>hot</b>, pull out the charger. Never charge on a bed or near paper.")+In("All the wiring is done. The next part is the software and your Xbox controller."),on:[...Pe,"holder","cells","fuse","bms","switch","buck","charge","usb",...kn],far:1,view:ps,lab:[Zn("Switch off",-46,56,14),Zn("Charging board",-76,-72,4)],play:{d:2.4,f:(t)=>{ft.usb.position.set(-97.5-40*(1-te(t,0.3,1.5)),gt+3.2,-56)}}}],Do="Batteries, ESP32 and drivers <b>out</b>. Dial on <b>200 Ω</b>.",Fi=(t,e)=>t.findIndex((n)=>n.h.startsWith(e)),Dn={2:[],3:[],4:[]},Mn=(t,...e)=>[[t,"g","ok"],...e.map(([n,i,s])=>[n,"r","bad",i,s])],ne=(t,e,n,i,s,r)=>({a:[t,e],b:[n,i],q:s,more:r}),rm=(t,e)=>Eo(`${t} and ${e} are joined. Do <b>not</b> put in the batteries. Look for solder or a loose wire between them, and send me a photo.`),om=["A minus number","First check the tips: red on the first name, black on the second. If they are right, a battery is the <b>wrong way around</b>. Take both batteries out now."],_m='<button class="fx" data-scene="dial">Show me: turn the dial to 20</button>',xm="The screen must show <b>2 digits after the dot</b>, like 3.30."+_m,vm='Switch off <b>now</b> and take both batteries out. Let everything cool, then take the ESP32 and both drivers out.<button class="fx" data-ck="list" data-v="hot">Find out where the high voltage comes from</button>',bm=(t)=>[["3.20 to 3.40","g","ok"],["03.0 or 03.3, only 1 digit after the dot","r","bad","The dial is on <b>200</b>. That is not exact enough. Take the tips away, turn the dial to <b>20 DCV</b> and test again."+_m],["2.50 to 3.19","r","bad","A little low. Test <b>VIN</b> and <b>GND</b> now. It must show 4.8 to 5.2. Then switch off"+(t?", take both drivers out and test 3V3 again":"")+". Tell me the numbers."],...t?[["Above 3.40, or something gets hot","r","bad",vm]]:[],[t?"Below 2.50, like 0.50":"Below 2.50, like 0.50, or above 3.40","r","bad",`Is the switch on <b>I</b>? With the switch off, a small number like 0.5 is normal. If it was on: switch off at once. Take the ESP32${t?" and both drivers":""} out. Then find where the power stops.<button class="fx" data-ck="list" data-v="${t?"low":"vbat"}">Find where the power stops</button>`]];{let t=(i)=>Fi(kr,"Measure "+i),e=Dn[2],n=(i,s,r,o,a,l)=>e.push({k:i,n:s,g:r,step:t(o),s:t(o),set:a,items:l});n("tips","The multimeter itself",Ir,1,"Dial on <b>200 Ω</b>.",[ne("Tip","red","Tip","touching each other",mi("The multimeter is not on 200 Ω, a wire is in the wrong hole, or its battery is empty.")),ne("Tip","red","Tip","apart",Eo("The 2 tips still touch each other. Take them apart."))]),n("holder","Battery and charging wires",Ir,2,Do+" Fuse in.",[ne("Gold","holder, red wire end","B+","blue board",mi("Check the <b>fuse</b> first: a 5A fuse is inside and the cap is screwed in fully.","batt")),ne("Spring","holder, red wire end","B-","blue board",mi("Solder the <b>black</b> wire of the holder again on B-.")),ne("Gold","holder, other end","BM","blue board",mi("Solder the <b>white</b> wire again on the gold contact and on BM.")),ne("BAT","charging board","P+","blue board",mi("Solder the red wire again on BAT and on P+.")),ne("GND","charging board","P-","blue board",mi("Solder the black wire again on GND and on P-."))]),n("switch","Switch and 5V module",Ir,3,Do,[ne("P+","blue board","IN+","5V module",mi("One of the wires, or the switch, has no contact.","plus"),"Switch <b>on</b>."),ne("P+","blue board","IN+","5V module",Eo("Press the other side of the switch and test again. Still a number? Then the 2 switch tabs touch each other."),"Switch <b>off</b>."),ne("P-","blue board","IN-","5V module",mi("One of the black wires has no contact.","minus"))]),n("sbat","Battery side",gl,4,Do+" Switch <b>off</b>. The number may jump first, so wait 2 seconds.",[["B+","B-"],["BM","B-"],["B+","BM"],["P+","P-"]].map(([i,s])=>ne(i,"blue board",s,"blue board",rm(i,s)))),n("sboard","Rows of the solder board",gl,5,Do+" Turn the board over, X at the USB end. Wait 2 seconds each time.",[["K4","BAT","K2","GND"],["D4","5V","D2","GND"],["J4","BAT","F4","5V"],["E10","3V3","E2","GND"],["L4","BAT","H10","3V3"],["C4","5V","C10","3V3"]].map(([i,s,r,o])=>ne(Ve(i),s+" row",Ve(r),o+" row",rm(`The ${s} row`,`the ${o} row`)))),n("vbat","Batteries",fs,6,"Only when every no-touch check was good. ESP32 and drivers <b>out</b>, switch <b>off</b>. Dial on <b>20 DCV</b>, then put in the batteries. The 2 tips must never touch each other.",[ne("B+","blue board","B-","blue board",Mn("6.4 to 8.4",["Lower than 6.4, or 0","A battery is empty, or it does not touch its contacts. Do not plug in the charger.","cell"],om)),ne("BM","blue board","B-","blue board",Mn("3.2 to 4.2",["Lower than 3.2, or 0","The battery between B- and BM is empty, or it does not touch its contacts. Do not plug in the charger.","cell"],om)),ne("P+","blue board","P-","blue board",Mn("6.4 to 8.4",["Lower, like 2.5","If B+ and BM were good, the blue board is asleep. The charger wakes it up.","wake"]))]),n("v5","5V module",fs,7,"ESP32 and drivers <b>out</b>. Dial on <b>20 DCV</b>. Switch <b>on</b>.",[ne("IN+","5V module","IN-","5V module",Mn("6.4 to 8.4",["0, or much lower","Press the other side of the switch and test again. Still 0? Then a wire between P+ and IN+ has no contact. Take the batteries out first.","plus"],["A minus number","First check the tips. If they are right, IN+ and IN- are swapped. Switch off and tell me."])),ne("OUT+","5V module","OUT-","5V module",Mn("4.8 to 5.2",["Above 5.2","Switch off now. Do <b>not</b> plug in the ESP32. Tell me the number."],["Lower than 4.8, or 0","Switch off. IN and OUT may be swapped: read the names on the back of the module again. If they are right, tell me the number."]))]),n("vesp","ESP32 with battery power",fs,8,"Switch off, push in the ESP32, <b>no USB cable</b>, then switch <b>on</b>. Dial on <b>20 DCV</b>.",[ne("3V3","ESP32, front row","GND","ESP32, back row",bm(0),xm),ne("VIN","ESP32, back row","GND","ESP32, front row",Mn("4.8 to 5.2",["Something else","Switch off and take the ESP32 out. Measure OUT+ and OUT- of the 5V module again."]))])}{let t=Dn[3],e=[...Pe,...Oi(4)],n=Fi(ye,"Check all"),i=Fi(ye,"Connect the motors"),s=Fi(ye,"Plug in");for(let r of eu)t.push(Ro(r,n,ye.length,3)),ye.push(Ao(r,e));Yt("mstub",(r)=>Ki.motors.forEach(([,o,,a])=>[o,a].forEach((l,c)=>{let[h,u,d]=zn(l,-2.6);H(r,new qn(new Xn([[h,u,d],[h+5,u-2.4,d],[h+12,u-1,d*1.12],[h+34,u+3,d*1.5]].map(Ur)),30,0.85,8),at(Nl[c?"black":"red"],0.45)),H(r,new Ln(1.1,12,8),Cn,h,u,d)}))),t.push({k:"mtab",n:"Each motor alone",g:_l,step:Fi(ye,"Prepare"),s:ye.length,set:"Motor on the table, not connected to the board. Dial on <b>200 Ω</b>. The white shaft must stand still.",items:["Motor 1","Motor 2","Motor 3","Motor 4"].map((r)=>ne("Tab 1",r+", red","Tab 2",r+", black",[["A number, 01.0 to 40.0","g","ok"],["Only a 1","r","bad","Turn the white shaft a little and test again. Still a 1? Solder the tab again. If it stays 1, the motor is bad."],["Below 01.0, like the tips together","r","bad","The 2 tabs are joined. A leg of the capacitor touches the silver metal or the other leg, or solder runs between the tabs. This can break the driver."]]))}),ye.push({hide:1,h:"",t:"",on:["mbig","mbcap","mbred","mbblk","mbdot","dmm"],far:1,view:[134,92,9,-30],lab:[],...Ae([1,2,3,4].map((r)=>[...Or.map(([o,a,l])=>[o,a+1,l]),"05.2",!0,["mbred","mbblk"],`motor ${r}, tab 1 and tab 2`,"01.0 to 40.0"]),{plain:1,spot:[-72,-9,12],scale:0.54,size:0.9,cap:[2,-9,38],good:[2,-9,46],rest:[[-46,-4,20],[-46,-4,28]],before:()=>{for(let r of["mbig","mbcap","mbred","mbblk"])ft[r].position.set(0,0,0);Ji("mbdot").forEach((r)=>{r.visible=!0})}})}),t.push({...Ro(cl,i,ye.length,0,Do+" Turn the board over. The wheels must stand still."),items:cl.p.map(([r,o,a,l])=>ne(Ve(r),o,Ve(a),l,[["A number, 01.0 to 40.0","g","ok"],["Only a 1","r","bad",`Turn this wheel a little and test again. Still a 1? A wire is loose at <b>${Ve(r)}</b>, at <b>${Ve(a)}</b>, or on the motor tabs. Solder it again.`],["Below 01.0, like the tips together","r","bad",`<b>${Ve(r)}</b> and <b>${Ve(a)}</b> touch each other, or the 2 motor tabs do. Look for solder or a loose strand. This can break the driver.`]]))}),ye.push(Ao(cl,[...e,"mstub"],{read:"05.2",good:"01.0 to 40.0"})),t.push(Ro(nu,i,ye.length)),ye.push(Ao(nu,[...e,"mstub"])),t.push({k:"von",n:"Everything plugged in",g:fs,step:s,s:ye.length,set:"ESP32 and both drivers in, wheels in the air, <b>no USB cable</b>. Dial on <b>20 DCV</b>. Press <b>I</b> on the switch: I is on, O is off.",items:[ne("3V3","ESP32, front row","GND","ESP32, back row",bm(1),xm),ne("VIN","ESP32, back row","GND","ESP32, front row",Mn("4.8 to 5.2",["Something else","Switch off at once. Take both drivers out and measure again. Tell me both numbers."]))]}),ye.push({hide:1,h:"",t:"",on:[...e,...Ke,...kn,"cells","esp","drv","led","press","dmm"],far:1,view:[164,96,6,-20],lab:[],...Ae([[ln(0,dn),ln(1,Fn),"3.30",!0,[],"3V3 and GND","3.2 to 3.4 V"],[ln(0,Fn),ln(1,dn),"5.02",!0,[],"VIN and GND","4.8 to 5.2 V"]],{to:an,plain:1,spot:[-74,-9,2],size:1,cap:[0,14,-40],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],lead:3,before:(r)=>{bn(ft.esp,0),Ji("drv").forEach((o)=>bn(o,12.5)),ft.led.visible=r>1.6,xi(r>1.4),Mu(r,0.4,1.3)}})})}var ym={};for(let[t,e,n]of[[2,kr,0],[3,ye,1]]){ym[t]=e.length;let i=ln(0,dn),s=ln(1,Fn);e.push({hide:1,h:"",t:"",on:[...Pe,...n?Oi(4):[],...Ke,...kn,"cells","esp",...n?["drv"]:[],"led","dmm"],far:1,view:[164,96,6,-20],lab:[],...Ae([[i,s,"03.0",!1,[],"1. Dial on 200: 1 digit after the dot, not exact","",!1,an+1],[i,s,"3.30",!0,[],"2. Dial on 20: 2 digits after the dot","3.20 to 3.40 V"],[ln(0,Fn),ln(1,dn),"5.02",!0,[],"3. Then VIN and GND","4.80 to 5.20 V"]],{from:an+1,to:an,plain:1,spot:[-74,-9,2],size:1,cap:[0,14,-40],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:()=>{if(bn(ft.esp,0),n)Ji("drv").forEach((r)=>bn(r,12.5));ft.led.visible=!0,xi(!0)}})})}{let t=Fi(ye,"Plug in"),e=se("bms",Zt,"pp"),n=se("bms",Zt,"pm");Dn[3].push({k:"low",n:"Find where the power stops",g:fs,step:t,s:ye.length,set:"Switch <b>off</b> first. ESP32 and both drivers <b>out</b>. Batteries in. Dial on <b>20 DCV</b>, and the screen shows 2 digits after the dot.",items:[ne("P+","blue board","P-","blue board",Mn("6.4 to 8.4",["Lower, like 2.5 or 0.5",'The blue board is asleep, so no power comes out. Wake it up with the charger, then test this place again.<a class="fx" href="../power/#fix-wake">Show me: wake up the blue board</a>']),"Switch stays <b>off</b>."),ne("IN+","5V module","IN-","5V module",Mn("6.4 to 8.4",["Lower, or 0",'Press the other side of the switch and test again. Still low? Switch off and take the batteries out. A wire between P+ and IN+, or between P- and IN-, has no contact.<a class="fx" href="../power/#fix-plus">Show me: test this wire</a>'],["A minus number","Switch off and take the batteries out. IN+ and IN- are swapped. Tell me."]),"Now press <b>I</b> on the switch. I is on, O is off."),ne("OUT+","5V module","OUT-","5V module",Mn("4.8 to 5.2",["Above 5.2",vm],["Lower than 4.8, or 0","Switch off and take the batteries out. IN and OUT may be swapped, or the 5V row touches the GND row. Send me a photo of the back of the module."]),"Switch stays <b>on</b>."),ne("VIN","ESP32, back row","GND","ESP32, front row",Mn("4.8 to 5.2",["Lower, or 0","Switch off and take the ESP32 out. If the 5V module was good, the wire from the 5V row to VIN has no contact, or this ESP32 takes too much power. Tell me the number."]),"Switch <b>off</b>. Push in only the ESP32, <b>no USB cable</b> and no drivers. Switch <b>on</b>. Something hot? Switch off."),ne("3V3","ESP32, front row","GND","ESP32, back row",Mn("3.20 to 3.40",["Lower, or 0","Switch off and take the ESP32 out. If VIN was good, 3V3 touches GND somewhere, or the ESP32 is broken. Do not plug it in again. Tell me the number."]),"Good here, but 0.5 with the drivers in? Then a driver, or its direction, is the problem. Tell me.")]}),ye.push({hide:1,h:"",t:"",on:[...Pe,...Oi(4),...Ke,...kn,"cells","esp","led","press","dmm"],far:1,view:Il,lab:[],...Ae([[e,n,"7.60",!0,[],"P+ and P-, switch off","6.4 to 8.4 V"],[hn.ip,hn.im,"7.60",!0,[],"IN+ and IN-, switch on","6.4 to 8.4 V"],[hn.op,hn.om,"5.02",!0,[],"OUT+ and OUT-","4.8 to 5.2 V"],[ln(0,Fn),ln(1,dn),"5.02",!0,[],"ESP32 in: VIN and GND","4.8 to 5.2 V"],[ln(0,dn),ln(1,Fn),"3.30",!0,[],"3V3 and GND","3.20 to 3.40 V"]],{from:oi,to:an,before:(s)=>{let r=s-Bn;xi(r>ke+0.6&&!(r>ke*3-0.05&&r<ke*3+0.8)),Mu(r,ke+0.02,ke+0.55),ft.esp.visible=r>ke*3-0.05,bn(ft.esp,22*(1-te(r,ke*3,ke*3+0.7))),ft.led.visible=r>ke*3+0.8}})})}{let t=Fi(ye,"Plug in"),e=se("bms",Zt,"pp"),n=[14,-13,-66],i=(u)=>u.map((d,m)=>d+n[m]),s=(u,d)=>{let[m,,_]=ln(u,d);return[m,9,_]},l=(u)=>[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad",u]],c={k:"hot",n:"Too hot, or too many volts",g:"After a hot ESP32",step:t,s:ye.length,set:"Batteries, ESP32 and both drivers <b>out</b>. No USB cable. Dial on <b>200 Ω</b>.",end:'<div class="box ok"><b>The power side is good</b>Do not plug the ESP32 in yet. Tell me, and send me a photo of how it sat on the board.</div>',items:[ne("P+","blue board","IN+","5V module, name on its back",[["00.0 to 03.0","g","ok"],["Only a 1","r","bad","Press the other side of the switch and test again. Still a 1? Then the module may be <b>backwards</b>: battery power goes into OUT. Do <b>not</b> put in the batteries. Send me a photo of both sides of the 5V module and of the underside of the board."]],"Press <b>I</b> on the switch, and leave it on for the next tests. Read the names on the <b>back</b> of the 5V module."),ne("P+","blue board","OUT+","5V module, name on its back",l("Battery power goes straight to the 5V side. The module is backwards, or the BAT row touches the 5V row. Do <b>not</b> put in the batteries. Send me a photo of both sides of the 5V module and of the underside of the board."),"Wait 5 seconds, until the number stops."),ne("P+","blue board","3V3 hole","front socket, USB end",l('Battery power touches the 3V3 row. This breaks an ESP32. Do <b>not</b> put in the batteries. There are only a few places where these two are close together.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>'),"Push a short wire into the first socket hole of the front row, at the USB end. Touch that wire."),ne("OUT+","5V module","3V3 hole","front socket, USB end",l("The 5V row touches the 3V3 row. This breaks an ESP32. Do <b>not</b> put in the batteries. Send me a photo of both sides of the 5V module and of the underside of the board."),"The same wire in the same hole."),ne("3V3","ESP32, lying on the table","GND","ESP32, other row",l("This ESP32 has a short circuit inside. Do not use it again, also not with USB. You need a new one."),"The ESP32 is cold and lies alone on the table."),ne("OUT+","5V module","OUT-","5V module",Mn("4.8 to 5.2",["Above 5.2","Switch off and take the batteries out. The 5V module is broken or not a 5V one. Do not use it. You need a new one."],["Lower than 4.8, or 0","Switch off and take the batteries out. Tell me the number."]),"Only when all 5 tests before were good. ESP32 and drivers stay <b>out</b>. Dial on <b>20 DCV</b>, batteries in, switch on.")]};Dn[3].splice(Dn[3].findIndex((u)=>u.k=="von"),0,c);let h=Dn[3].splice(Dn[3].findIndex((u)=>u.k=="low"),1)[0];Dn[3].splice(Dn[3].findIndex((u)=>u.k=="von"),0,h),ye.push({hide:1,h:"",t:"",on:[...Pe,...Oi(4),...Ke,...kn,"cells","esp","led","press","dmm"],far:1,view:Il,lab:[],...Ae([[e,hn.ip,"00.6",!0,[],"P+ and IN+, switch on","00.0 to 03.0",!1,oi],[e,hn.op,"1",!0,[],"P+ and OUT+ must not touch","",!1,oi],[e,s(0,dn),"1",!0,[],"P+ and 3V3 must not touch","",!1,oi],[hn.op,s(0,dn),"1",!0,[],"OUT+ and 3V3 must not touch","",!1,oi],[i(ln(0,dn)),i(ln(1,Fn)),"1",!0,[],"ESP32 alone: 3V3 and GND must not touch","",!1,oi],[hn.op,hn.om,"5.02",!0,[],"Batteries in: OUT+ and OUT-","4.8 to 5.2 V"]].map((u)=>{if(u[6]==="")u[6]="only a 1, or above 50";return u}),{from:oi,to:an,lead:3,before:(u)=>{let d=u-3,m=d>ke*5-0.05,_=te(u,0.2,1.2);xi(u>2.4),Mu(u,1.3,2.3),ft.cells.visible=m,bn(ft.cells,m?40*(1-te(d,ke*5,ke*5+0.8)):0),ft.led.visible=!1,ft.esp.position.set(n[0]*_,n[1]*_+26*Math.sin(_*Lt),n[2]*_)}})})}var Sm=0;{let t=Fi(ye,"Plug in"),e=[...Pe,...Oi(4)],s=["Place 1","Place 2"],r=yn("X12"),o=yn("X11"),a=yn("X3"),l=yn("X2"),c=(y,p)=>y.map((g,M)=>(g+p[M])/2),h=(y,p)=>[[`A clean gap, thick red wire on ${p}`,"g","ok"],["Solder or a thin strand joins them","r","bad",'This is the short circuit. Heat the solder and pull the clean tip out through the gap.<button class="fx" data-scene="fix33">Show me: take the solder away</button>'],[`The thick red wire is on ${y}`,"r","bad",`Wrong place: ${y} is the 3.3V pin. Take the thick red wire off ${y} and solder it on <b>${p}</b>.`]],u={k:"b33",n:"P+ touches 3V3",g:"After a hot ESP32",step:t,s:ye.length,set:"Batteries, ESP32 and both drivers <b>out</b>. Turn the board over, letter X at the USB end. Use a bright light and your phone camera to zoom in.",end:'<div class="box ok"><b>The short circuit is gone</b>Now do the tests for a hot ESP32 again, from the first one.</div><button class="big" data-ck="list" data-v="hot">Continue the hot ESP32 tests</button>',items:[{...ne("A12","Driver 1, VCC, thin orange wire","A11","Driver 1, VM, thick red wire",h("A12","A11")),ask:"What do you see on your board?",lab:s},{...ne("A3","Driver 2, VCC, thin orange wire","A2","Driver 2, VM, thick red wire",h("A3","A2")),ask:"What do you see on your board?",lab:s},{...ne("Red","the 2 thick wires to A11 and A2","Orange","the thin wires on G8, G2 and A3",[["The plastic is whole everywhere","g","ok"],["Plastic is melted, or bare metal touches","r","bad","Move the wires apart. Put heat shrink or tape on the bare part, or change that wire."]]),ask:"What do you see on your board?",lab:["Wire 1","Wire 2"]},ne("L4","BAT row","T10","3V3 row",[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad","Still joined. Do <b>not</b> put in the batteries. Send me a close photo of this side of the board, near A2 to A12 and G2 to G17."]],"Dial on <b>200 Ω</b>. Wait 5 seconds. Before the repair it was about 2.3.")]};u.items[3].a[1]+=", the bare wire",u.items[3].b[1]+=", the bare wire";let d=(y,p)=>{let g=ft.blob.children[0],M=c(y,p);g.position.set(M[0],-2.9,M[2]),g.rotation.y=0};Dn[3].splice(Dn[3].findIndex((y)=>y.k=="low"),0,u);let m=(y)=>Math.max(0,Math.min(3,Math.floor((y-Bn)/ke)));ye.push({hide:1,h:"",t:"",on:[...e,"dmm","blob"],flip:1,far:1,view:[134,92,5,-20],lab:[],zoom:(y)=>[[{p:c(r,o),w:24,q:"Driver 1: like this?",marks:[["A12",-1,...r],["A11",1,...o]]}],[{p:c(a,l),w:24,q:"Driver 2: like this?",marks:[["A3",-1,...a],["A2",1,...l]]}],[{p:yn("R8"),w:26,q:"Crossing at G8"},{p:yn("R3"),w:26,q:"Crossing at G3"}],[]][m(y)],...Ae([[r,o,"",!0,[],"Look between A12 and A11","",!0],[a,l,"",!0,[],"Look between A3 and A2","",!0],[yn("R8"),yn("R3"),"",!0,[],"Look where red crosses orange","",!0],[yn("M4"),yn("E10"),"1",!1,[],"L4 and T10, not connected","only a 1, or above 50"]],{plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:(y)=>{let p=m(y);if(ft.dmm.visible=p==3,ft.blob.visible=p<2&&Math.sin(y*5)>-0.5,p<2)p?d(a,l):d(r,o)}})}),Sm=ye.length;let _=c(r,o);ye.push({hide:1,h:"",t:"",on:[...e,"blob","iron2"],flip:1,far:1,view:[134,92,5,-10],lab:[],zoom:()=>[{p:_,w:26,q:"A12 and A11, seen close",marks:[["A12",-1,...r],["A11",1,...o]]}],say:(y)=>[[y<1.6?"1. Batteries out. Wipe the hot tip clean":y<3.6?"2. Touch the extra solder for 2 seconds":y<5.4?"3. Pull the tip out through the gap":y<6.6?"4. Some solder left? Wipe the tip, do it again":"Done: a clean gap between A12 and A11",14,-4,-37]],play:{d:7.4,f:(y)=>{let p=ft.iron2.children[0],g=ft.blob.children[0],M=te(y,3.6,5.2),w=26*(1-te(y,0.8,1.8));d(r,o),ft.iron2.visible=y<6.2,p.position.set(_[0]+M*16,-3.2-w-M*5-20*te(y,5.2,6.2),_[2]),qs(p,-0.6,1,0);let S=1-te(y,3.7,4.7);if(ft.blob.visible=S>0.03,g.scale.set(0.9*S,0.7*S,1.7*S),y<0.01||y>=7.39)g.scale.set(0.9,0.7,1.7)}}})}{let t=Fi(ye,"Plug in"),e=(r,o=0.9)=>{let[a,,l]=zn(r,0);return[a,o,l]},n=[["Driver 1","X11","X12","X13"],["Driver 2","X2","X3","X4"]],i=(r,o,a)=>[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad",`<b>${r} has a short circuit inside</b>, between ${o} and ${a}. Do not use it again. You need a new one.`]],s=[["VM","VCC",1,2],["VCC","GND",2,3],["VM","GND",1,3]];Dn[3].splice(Dn[3].findIndex((r)=>r.k=="low"),0,{k:"drv1",n:"Each red driver alone",g:"After a hot ESP32",step:t,s:ye.length,set:"Take both drivers <b>out</b> of the board and lay them on the table. Use the end pins: VM, VCC and GND are side by side. Dial on <b>200 Ω</b>.",end:'<div class="box ok"><b>No short circuit in the drivers</b>Then the fault is on the solder board.</div><button class="big" data-ck="list" data-v="b33">Find it on the board</button>',items:n.flatMap((r)=>s.map(([o,a])=>({...ne(o,r[0],a,r[0],i(r[0],o,a)),nm:`${r[0]}: ${o} and ${a}`})))}),ye.push({hide:1,h:"",t:"",on:["drv","dmm"],far:1,view:[140,100,-4,4],zoom:(r)=>{let o=Math.max(0,Math.min(5,Math.floor((r-Bn)/ke))),a=n[Math.floor(o/3)],[l,c,h,u]=s[o%3],d=e(a[h]),m=e(a[u]);return[{p:d.map((_,y)=>(_+m[y])/2-(y?0:3)),w:19,q:`${a[0]}: ${l} and ${c}`}]},lab:[["Driver 1",be(20.5),-4,Ee(0)-3],["Driver 2",be(20.5),-4,Ee(18)+3]],...Ae(n.flatMap((r)=>s.map(([o,a,l,c])=>[e(r[l]),e(r[c]),"1",!0,[],`${r[0]}: ${o} and ${a}`,"only a 1, or above 50"])),{spot:[-34,-9,2],scale:0.62,size:0.8,halo:0.5,plain:1,lean:[Li(-0.95,-1,-0.2),Li(-0.95,-1,0.5)],cap:[26,-6,40],good:[20,-6,49],rest:[[4,-6,14],[4,-6,22]],before:()=>Ji("drv").forEach((r)=>bn(r,0))})})}{let t=Dn[4],e=(l)=>Fi(Pn,l),n=[222,140,14,-28],i={spot:[-108,-9,26],cap:[0,24,-46],good:[0,24,-36],plain:1};Yt("rlegs",(l)=>{for(let c of[...Ye.w.map((h)=>h+8),...Ye.r.map((h)=>h-8)])H(l,Vt(0.35,13),xe,c,gt+3,62).rotation.z=Lt/2}),Yt("rloose",(l)=>[[-20,lm],[20,cm]].forEach(([c,h])=>{Cl(l,c,gt+3,48,h).rotation.z=Lt/2,H(l,Vt(0.35,24),xe,c,gt+3,48).rotation.z=Lt/2}));let s=(l,c)=>[[l-c,gt+3.4,62],[l+c,gt+3.4,62]],r=(l,c)=>[[l,"g","ok"],["Only a 1","r","bad","The tips do not touch bare metal, or the dial is on the wrong number. Press harder and check the dial. Still a 1? Use a new resistor."],["Another number","r","bad",c]];t.push({k:"r330",n:"The 4 light resistors",g:_l,step:e("Resistors"),s:Pn.length,set:"Lights not connected yet. Dial on <b>2000</b> in the Ω part.",items:["White light 1","White light 2","Red light 1","Red light 2"].map((l)=>ne("Leg 1",l+", resistor","Leg 2","same resistor",r("310 to 350","This is not a 330 ohm resistor. Do not use it. Take the right one and measure it first.")))}),Pn.push({hide:1,h:"",t:"",on:[..._i,"white","redl","r330","rlegs","dmm"],far:1,view:n,lab:[],...Ae([...Ye.w.map((l)=>l+8),...Ye.r.map((l)=>l-8)].map((l,c)=>[...s(l,5),"330",!0,[],["white light 1","white light 2","red light 1","red light 2"][c],"310 to 350"]),{...i,to:11})});let o=[..._i,"white","redl","r330","bridges"],a=(l,c,h,u,d)=>{t.push({k:l,n:c,g:Ir,step:u,s:Pn.length,set:hu+" Board with the letters up.",items:h.map((m)=>{let[_,y]=[ai[m].from,ai[m].to].map((p)=>p.includes(", ")?[p.split(", ")[0],p.split(", ").slice(1).join(", ")]:[p,"solder board"]);return ne(_[0],_[1],y[0],y[1],mi("This wire has no contact. Solder it again at both ends."))})}),Pn.push({hide:1,h:"",t:"",on:[...o,...d,"dmm"],far:1,view:n,lab:[],...Ae(h.map((m)=>[ai[m].a,ai[m].b,"00.4",!0,["w_"+m],`${ai[m].from} to ${ai[m].to}`]),i)})};a("white","White light wires",gs,e("Connect the white"),je(gs)),a("red","Red light wires",Nr,e("Connect the red"),[...je(gs),...je(Nr)]);for(let l of[Lp,Np])t.push(Ro(l,e("Connect the red"),Pn.length)),Pn.push(Ao(l,[..._i,"bridges"]));t.push({k:"rsense",n:"The 33k and the 10k",g:_l,step:e("Add the battery"),s:Pn.length,set:"Measure them <b>before</b> you solder them in. Dial on <b>200k</b> in the Ω part.",items:[ne("Leg 1","33k resistor","Leg 2","same resistor",r("31 to 35","This is not the 33k. About 10 means that you hold the 10k. Do not mix them.")),ne("Leg 1","10k resistor","Leg 2","same resistor",r("09 to 11","This is not the 10k. About 33 means that you hold the 33k. Do not mix them."))]}),Pn.push({hide:1,h:"",t:"",on:[..._i,"rloose","dmm"],far:1,view:n,lab:[["33k",-20,2,58],["10k",20,2,58]],...Ae([[-20,"33.0","33k resistor","31 to 35"],[20,"10.0","10k resistor","09 to 11"]].map(([l,c,h,u])=>[[l-9,gt+3.4,48],[l+9,gt+3.4,48],c,!0,[],h,u]),{...i,to:13})}),t.push({k:"v34",n:"Battery check, pin 34",g:fs,step:e("Test the battery"),s:Pn.length,set:"ESP32 and drivers <b>out</b>. Batteries in, switch <b>on</b>. Dial on <b>20 DCV</b>.",items:[ne("L3","the 2 resistors, top side","F2","GND row, top side",Mn("1.45 to 2.0",["Above 2.0","Switch off. The 33k and the 10k may be swapped. Do <b>not</b> plug in the ESP32."],["Lower, or 0","Is the switch on? Then one leg of the 33k, at L4 or L3, has no contact. Switch off and solder it again."]))]}),Pn.push({hide:1,h:"",t:"",on:[..._i,"rsense","dmm"],far:1,view:[134,92,5,-20],lab:[],...Ae([[Pl("L3"),Pl("F2"),"1.77",!0,[],"L3 and the GND row","1.45 to 2.0 V"]],{plain:1,to:an,spot:[-64,-9,6],scale:0.54,size:0.9,cap:[14,14,-40],good:[14,14,-32],rest:[[-40,-6,12],[-40,-6,20]],before:()=>ft.rsense.children.forEach((l)=>bn(l,0))})}),t.push({k:"full",n:"Fully charged batteries",g:fs,step:e("First charge"),s:Pn.length,set:"Charger out, switch <b>off</b>. Dial on <b>20 DCV</b>.",items:[ne("B+","blue board","B-","blue board",Mn("8.2 to 8.4",["Lower than 8.2","Not full yet. Plug the charger in again, stay beside it, and measure in 30 minutes."],["Above 8.5","Take both batteries out and do not charge again. Tell me the number."])),ne("BM","blue board","B-","blue board",Mn("4.1 to 4.2",["Lower than 4.1","If B+ is full but BM is not, the 2 batteries are not equal. Tell me both numbers."],["Above 4.25","Take both batteries out and do not charge again. Tell me the number."]))]}),Pn.push({hide:1,h:"",t:"",on:[...Pe,...Ke,...kn,"cells","dmm"],far:1,view:Al,lab:[],...Ae([[se("bms",Zt,"bp"),se("bms",Zt,"bm"),"8.35",!0,[],"B+ and B-","8.2 to 8.4 V"],[se("bms",Zt,"mid"),se("bms",Zt,"bm"),"4.17",!0,[],"BM and B-","4.1 to 4.2 V"]],{plain:1,to:an,cap:[-112,24,-76],before:()=>{xi(!1),Dl()}})})}var Rl=document.body.dataset.part,Mm={2:kr,3:ye,4:Pn}[Rl];ft.usb.scale.setScalar(0.95);var qy=jh({G:tu,P:ft,loose:{},tags:[],STEPS:Mm,area:210,matSize:[460,260],onPlay:(t,e)=>dispatchEvent(new CustomEvent("guide",{detail:[t,e]}))});for(let t of[...kr,...ye,...Pn])if(t.play&&t.on.includes("switch")){let e=t.play.f,n=t.say,i=null;t.play.f=(s)=>{if(_u=null,ft.esp.position.set(0,0,0),e(s),i=_u,i==null)ft.switch.children[0].children.find((r)=>r.name=="lit").visible=!1},t.say=(s)=>[...n?.(s)||[],...i==null?[]:[[i?"Switch ON":"Switch OFF",-46,gt+2,78,i?"swn":"swf"]]]}window.B1=Object.assign(Up(qy),{X:Mm.filter((t)=>!t.hide).map((t)=>[t.h,t.t]),fault:zp,LEAD:Bn,DM:ke,SCENE:{cut:Rl==3?Xy:0,dial:ym[Rl],fix33:Sm},CHECKS:Dn[Rl]});})();
