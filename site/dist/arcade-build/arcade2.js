(()=>{var rd="188",ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},od=0,Kl=1,ad=2;var qr=1,fa=2,ur=3,dr=0,yn=1,hi=2,Rs=0,Yr=1,Jl=2,jl=3,Ql=4,ld=5;var fr=100,cd=101,hd=102,ud=103,dd=104,fd=200,pd=201,md=202,gd=203,_d=204,bd=205,xd=206,yd=207,vd=208,Sd=209,Md=210,wd=211,Td=212,Ad=213,Ed=214,Rd=0,Cd=1,Pd=2,ec=3,Id=4,Dd=5,Nd=6,Ld=7,Ud=0,Od=1,Fd=2,wi=0,tc=1,nc=2,ic=3,$r=4,sc=5,rc=6,oc=7;var Cs=301,ss=302,Zr=303,Kr=304,Bd=1000,pa=1001,kd=1002,Fn=1003,ma=1004;var ac=1005;var Kn=1006,zd=1007;var pr=1008;var ui=1009,Gd=1010,Vd=1011,Jr=1012,lc=1013,rs=1014,Ti=1015,Ai=1016,cc=1017,hc=1018,Ps=1020,Hd=35902,Wd=35899,Xd=1021,qd=1022,zi=1023,Is=1026,Gi=1027,Yd=1028,uc=1029,Ds=1030,dc=1031;var fc=1033,ga=33776,_a=33777,ba=33778,xa=33779,pc=35840,mc=35841,gc=35842,_c=35843,bc=36196,xc=37492,yc=37496,vc=37488,Sc=37489,ya=37490,Mc=37491,wc=37808,Tc=37809,Ac=37810,Ec=37811,Rc=37812,Cc=37813,Pc=37814,Ic=37815,Dc=37816,Nc=37817,Lc=37818,Uc=37819,Oc=37820,Fc=37821,Bc=36492,kc=36494,zc=36495,Gc=36283,Vc=36284,va=36285,Hc=36286;var Wc=0,$d=1,Ns="",jr="srgb",Xc="srgb-linear",qc="linear",Ut="srgb";var Zd=512,Kd=513,Jd=514,Yc=515,jd=516,Qd=517,$c=518,Zc=519;var Kc="300 es",Jc=2000;function om(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var am={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")am.Float16Array=Float16Array;function lm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function lr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ef(){let e=lr("canvas");return e.style.display="block",e}var Au={},cr=null;function jc(...e){let t="THREE."+e.shift();if(cr)cr("log",t,...e);else console.log(t,...e)}function tf(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Qe(...e){e=tf(e);let t="THREE."+e.shift();if(cr)cr("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function et(...e){e=tf(e);let t="THREE."+e.shift();if(cr)cr("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Si(...e){let t=e.join(" ");if(t in Au)return;Au[t]=!0,Qe(...e)}function nf(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var sf={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Ei{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eu=1234567,Vr=Math.PI/180,hr=180/Math.PI;function mr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[e&255]+_n[e>>8&255]+_n[e>>16&255]+_n[e>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[n&63|128]+_n[n>>8&255]+"-"+_n[n>>16&255]+_n[n>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function ct(e,t,n){return Math.max(t,Math.min(n,e))}function Qc(e,t){return(e%t+t)%t}function cm(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function hm(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Hr(e,t,n){return(1-n)*e+n*t}function um(e,t,n,i){return Hr(e,t,1-Math.exp(-n*i))}function dm(e,t=1){return t-Math.abs(Qc(e,t*2)-t)}function fm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function pm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function mm(e,t){return e+Math.floor(Math.random()*(t-e+1))}function gm(e,t){return e+Math.random()*(t-e)}function _m(e){return e*(0.5-Math.random())}function bm(e){if(e!==void 0)Eu=e;let t=Eu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xm(e){return e*Vr}function ym(e){return e*hr}function vm(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Sm(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Qr(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Mm(e,t,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),g=r((i-t)/2),b=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*f,l*u,a*c);break;case"YZY":e.set(l*u,a*h,l*f,a*c);break;case"ZXZ":e.set(l*f,l*u,a*h,a*c);break;case"XZX":e.set(a*h,l*b,l*g,a*c);break;case"YXY":e.set(l*g,a*h,l*b,a*c);break;case"ZYZ":e.set(l*b,l*g,a*h,a*c);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function eh(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=eh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function of(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=eh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var th={DEG2RAD:Vr,RAD2DEG:hr,generateUUID:mr,clamp:ct,euclideanModulo:Qc,mapLinear:cm,inverseLerp:hm,lerp:Hr,damp:um,pingpong:dm,smoothstep:fm,smootherstep:pm,randInt:mm,randFloat:gm,randFloatSpread:_m,seededRandom:bm,degToRad:xm,radToDeg:ym,isPowerOfTwo:vm,ceilPowerOfTwo:Sm,floorPowerOfTwo:Qr,setQuaternionFromProperEuler:Mm,normalize:of,denormalize:rf};class Ne{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class En{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],f=s[r+0],u=s[r+1],g=s[r+2],b=s[r+3];if(h!==b||a!==f||l!==u||c!==g){let v=a*f+l*u+c*g+h*b;if(v<0)f=-f,u=-u,g=-g,b=-b,v=-v;let p=1-o;if(v<0.9995){let m=Math.acos(v),M=Math.sin(m);p=Math.sin(p*m)/M,o=Math.sin(o*m)/M,a=a*p+f*o,l=l*p+u*o,c=c*p+g*o,h=h*p+b*o}else{a=a*p+f*o,l=l*p+u*o,c=c*p+g*o,h=h*p+b*o;let m=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=m,l*=m,c*=m,h*=m}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],f=s[r+1],u=s[r+2],g=s[r+3];return e[t]=o*g+c*h+a*u-l*f,e[t+1]=a*g+c*f+l*h-o*u,e[t+2]=l*g+c*u+o*f-a*h,e[t+3]=c*g-o*h-a*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),f=a(n/2),u=a(i/2),g=a(s/2);switch(r){case"XYZ":this._x=f*c*h+l*u*g,this._y=l*u*h-f*c*g,this._z=l*c*g+f*u*h,this._w=l*c*h-f*u*g;break;case"YXZ":this._x=f*c*h+l*u*g,this._y=l*u*h-f*c*g,this._z=l*c*g-f*u*h,this._w=l*c*h+f*u*g;break;case"ZXY":this._x=f*c*h-l*u*g,this._y=l*u*h+f*c*g,this._z=l*c*g+f*u*h,this._w=l*c*h-f*u*g;break;case"ZYX":this._x=f*c*h-l*u*g,this._y=l*u*h+f*c*g,this._z=l*c*g-f*u*h,this._w=l*c*h+f*u*g;break;case"YZX":this._x=f*c*h+l*u*g,this._y=l*u*h+f*c*g,this._z=l*c*g-f*u*h,this._w=l*c*h-f*u*g;break;case"XZY":this._x=f*c*h-l*u*g,this._y=l*u*h-f*c*g,this._z=l*c*g+f*u*h,this._w=l*c*h+f*u*g;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],f=n+o+h;if(f>0){let u=0.5/Math.sqrt(f+1);this._w=0.25/u,this._x=(c-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(c-a)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:a,_z:l,_w:c}=t;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,o=this.dot(e);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-t;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ru.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=e,l=2*(r*i-o*n),c=2*(o*t-s*i),h=2*(s*n-r*t);return this.x=t+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:a}=t;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Tl=new D,Ru=new En;class rt{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],f=n[2],u=n[5],g=n[8],b=i[0],v=i[3],p=i[6],m=i[1],M=i[4],R=i[7],w=i[2],E=i[5],A=i[8];return s[0]=r*b+o*m+a*w,s[3]=r*v+o*M+a*E,s[6]=r*p+o*R+a*A,s[1]=l*b+c*m+h*w,s[4]=l*v+c*M+h*E,s[7]=l*p+c*R+h*A,s[2]=f*b+u*m+g*w,s[5]=f*v+u*M+g*E,s[8]=f*p+u*R+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*r-o*l,f=o*a-c*s,u=l*s-r*a,g=t*h+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(i*l-c*n)*b,e[2]=(o*n-i*r)*b,e[3]=f*b,e[4]=(c*t-i*a)*b,e[5]=(i*s-o*t)*b,e[6]=u*b,e[7]=(n*a-l*t)*b,e[8]=(r*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Al.makeScale(e,t)),this}rotate(e){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Al.makeRotation(-e)),this}translate(e,t){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Al.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Al=new rt,Cu=new rt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Pu=new rt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function wm(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Cu,fromXYZ:Pu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var bt=wm();function ki(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function ar(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var qs;class nh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(qs===void 0)qs=lr("canvas");qs.width=e.width,qs.height=e.height;let i=qs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ki(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(ki(t[n]/255)*255);else t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Tm=0;class eo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(El(i[r].image));else s.push(El(i[r]))}else s=El(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function El(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return nh.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Qe("Texture: Unable to serialize Texture."),{}}var Am=0,Rl=new D;class on extends Ei{constructor(e=on.DEFAULT_IMAGE,t=on.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=on.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=mr(),this.name="",this.source=new eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=300;on.DEFAULT_ANISOTROPY=1;class kt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,o=0.1,a=e.elements,l=a[0],c=a[4],h=a[8],f=a[1],u=a[5],g=a[9],b=a[2],v=a[6],p=a[10];if(Math.abs(c-f)<0.01&&Math.abs(h-b)<0.01&&Math.abs(g-v)<0.01){if(Math.abs(c+f)<0.1&&Math.abs(h+b)<0.1&&Math.abs(g+v)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,R=(u+1)/2,w=(p+1)/2,E=(c+f)/4,A=(h+b)/4,d=(g+v)/4;if(M>R&&M>w)if(M<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(M),i=E/n,s=A/n;else if(R>w)if(R<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(R),n=E/i,s=d/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=A/s,i=d/s;return this.set(n,i,s,t),this}let m=Math.sqrt((v-g)*(v-g)+(h-b)*(h-b)+(f-c)*(f-c));if(Math.abs(m)<0.001)m=1;return this.x=(v-g)/m,this.y=(h-b)/m,this.z=(f-c)/m,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ih extends Ei{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new on({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=e,a.height=t,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new eo(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends ih{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Sa extends on{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sh extends on{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class It{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,o,a,l,c,h,f,u,g,b,v){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l,c,h,f,u,g,b,v)}set(e,t,n,i,s,r,o,a,l,c,h,f,u,g,b,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=c,p[10]=h,p[14]=f,p[3]=u,p[7]=g,p[11]=b,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ys.setFromMatrixColumn(e,0).length(),s=1/Ys.setFromMatrixColumn(e,1).length(),r=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=r*c,u=r*h,g=o*c,b=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=u+g*l,t[5]=f-b*l,t[9]=-o*a,t[2]=b-f*l,t[6]=g+u*l,t[10]=r*a}else if(e.order==="YXZ"){let f=a*c,u=a*h,g=l*c,b=l*h;t[0]=f+b*o,t[4]=g*o-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-o,t[2]=u*o-g,t[6]=b+f*o,t[10]=r*a}else if(e.order==="ZXY"){let f=a*c,u=a*h,g=l*c,b=l*h;t[0]=f-b*o,t[4]=-r*h,t[8]=g+u*o,t[1]=u+g*o,t[5]=r*c,t[9]=b-f*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let f=r*c,u=r*h,g=o*c,b=o*h;t[0]=a*c,t[4]=g*l-u,t[8]=f*l+b,t[1]=a*h,t[5]=b*l+f,t[9]=u*l-g,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let f=r*a,u=r*l,g=o*a,b=o*l;t[0]=a*c,t[4]=b-f*h,t[8]=g*h+u,t[1]=h,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=u*h+g,t[10]=f-b*h}else if(e.order==="XZY"){let f=r*a,u=r*l,g=o*a,b=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=f*h+b,t[5]=r*c,t[9]=u*h-g,t[2]=g*h-u,t[6]=o*c,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Em,e,Rm)}lookAt(e,t,n){let i=this.elements;if(Un.subVectors(e,t),Un.lengthSq()===0)Un.z=1;if(Un.normalize(),ji.crossVectors(n,Un),ji.lengthSq()===0){if(Math.abs(n.z)===1)Un.x+=0.0001;else Un.z+=0.0001;Un.normalize(),ji.crossVectors(n,Un)}return ji.normalize(),ko.crossVectors(Un,ji),i[0]=ji.x,i[4]=ko.x,i[8]=Un.x,i[1]=ji.y,i[5]=ko.y,i[9]=Un.y,i[2]=ji.z,i[6]=ko.z,i[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],f=n[9],u=n[13],g=n[2],b=n[6],v=n[10],p=n[14],m=n[3],M=n[7],R=n[11],w=n[15],E=i[0],A=i[4],d=i[8],x=i[12],T=i[1],I=i[5],C=i[9],z=i[13],O=i[2],V=i[6],H=i[10],ee=i[14],G=i[3],se=i[7],q=i[11],K=i[15];return s[0]=r*E+o*T+a*O+l*G,s[4]=r*A+o*I+a*V+l*se,s[8]=r*d+o*C+a*H+l*q,s[12]=r*x+o*z+a*ee+l*K,s[1]=c*E+h*T+f*O+u*G,s[5]=c*A+h*I+f*V+u*se,s[9]=c*d+h*C+f*H+u*q,s[13]=c*x+h*z+f*ee+u*K,s[2]=g*E+b*T+v*O+p*G,s[6]=g*A+b*I+v*V+p*se,s[10]=g*d+b*C+v*H+p*q,s[14]=g*x+b*z+v*ee+p*K,s[3]=m*E+M*T+R*O+w*G,s[7]=m*A+M*I+R*V+w*se,s[11]=m*d+M*C+R*H+w*q,s[15]=m*x+M*z+R*ee+w*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],f=e[10],u=e[14],g=e[3],b=e[7],v=e[11],p=e[15],m=a*u-l*f,M=o*u-l*h,R=o*f-a*h,w=r*u-l*c,E=r*f-a*c,A=r*h-o*c;return t*(b*m-v*M+p*R)-n*(g*m-v*w+p*E)+i*(g*M-b*w+p*A)-s*(g*R-b*E+v*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],a=e[2],l=e[6],c=e[10];return t*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],f=e[10],u=e[11],g=e[12],b=e[13],v=e[14],p=e[15],m=t*o-n*r,M=t*a-i*r,R=t*l-s*r,w=n*a-i*o,E=n*l-s*o,A=i*l-s*a,d=c*b-h*g,x=c*v-f*g,T=c*p-u*g,I=h*v-f*b,C=h*p-u*b,z=f*p-u*v,O=m*z-M*C+R*I+w*T-E*x+A*d;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return e[0]=(o*z-a*C+l*I)*V,e[1]=(i*C-n*z-s*I)*V,e[2]=(b*A-v*E+p*w)*V,e[3]=(f*E-h*A-u*w)*V,e[4]=(a*T-r*z-l*x)*V,e[5]=(t*z-i*T+s*x)*V,e[6]=(v*R-g*A-p*M)*V,e[7]=(c*A-f*R+u*M)*V,e[8]=(r*C-o*T+l*d)*V,e[9]=(n*T-t*C-s*d)*V,e[10]=(g*E-b*R+p*m)*V,e[11]=(h*R-c*E-u*m)*V,e[12]=(o*x-r*I-a*d)*V,e[13]=(t*I-n*x+i*d)*V,e[14]=(b*M-g*w-v*m)*V,e[15]=(c*w-h*M+f*m)*V,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:a}=e,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=t,l=s+s,c=r+r,h=o+o,f=s*l,u=s*c,g=s*h,b=r*c,v=r*h,p=o*h,m=a*l,M=a*c,R=a*h,{x:w,y:E,z:A}=n;return i[0]=(1-(b+p))*w,i[1]=(u+R)*w,i[2]=(g-M)*w,i[3]=0,i[4]=(u-R)*E,i[5]=(1-(f+p))*E,i[6]=(v+m)*E,i[7]=0,i[8]=(g+M)*A,i[9]=(v-m)*A,i[10]=(1-(f+b))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Ys.set(i[0],i[1],i[2]).length(),o=Ys.set(i[4],i[5],i[6]).length(),a=Ys.set(i[8],i[9],i[10]).length();if(s<0)r=-r;oi.copy(this);let l=1/r,c=1/o,h=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=c,oi.elements[5]*=c,oi.elements[6]*=c,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,t.setFromRotationMatrix(oi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i),g,b;if(a)g=s/(r-s),b=r*s/(r-s);else if(o===2000)g=-(r+s)/(r-s),b=-2*r*s/(r-s);else if(o===2001)g=-r/(r-s),b=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),u=-(n+i)/(n-i),g,b;if(a)g=1/(r-s),b=r/(r-s);else if(o===2000)g=-2/(r-s),b=-(r+s)/(r-s);else if(o===2001)g=-1/(r-s),b=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Ys=new D,oi=new It,Em=new D(0,0,0),Rm=new D(1,1,1),ji=new D,ko=new D,Un=new D,Iu=new It,Du=new En;class Zn{constructor(e=0,t=0,n=0,i=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],f=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ct(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,u),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(f,u),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ct(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,u);break;case"XZY":if(this._z=Math.asin(-ct(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Iu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Du.setFromEuler(this),this.setFromQuaternion(Du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class Ma{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Cm=0,Nu=new D,$s=new En,Ni=new It,zo=new D,Or=new D,Pm=new D,Im=new En,Lu=new D(1,0,0),Uu=new D(0,1,0),Ou=new D(0,0,1),Fu={type:"added"},Dm={type:"removed"},Zs={type:"childadded",child:null},Cl={type:"childremoved",child:null},Pl=!0,Il=!0;class An extends Ei{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();let e=new D,t=new Zn,n=new En,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new It},normalMatrix:{value:new rt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=Pl,this.matrixWorldAutoUpdate=Il,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(Lu,e)}rotateY(e){return this.rotateOnAxis(Uu,e)}rotateZ(e){return this.rotateOnAxis(Ou,e)}translateOnAxis(e,t){return Nu.copy(e).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lu,e)}translateY(e){return this.translateOnAxis(Uu,e)}translateZ(e){return this.translateOnAxis(Ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)zo.copy(e);else zo.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ni.lookAt(Or,zo,this.up);else Ni.lookAt(zo,Or,this.up);if(this.quaternion.setFromRotationMatrix(Ni),i)Ni.extractRotation(i.matrixWorld),$s.setFromRotationMatrix(Ni),this.quaternion.premultiply($s.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return et("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fu),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null;else et("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dm),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld);return e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fu),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,Pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),f=r(e.skeletons),u=r(e.animations),g=r(e.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(f.length>0)n.skeletons=f;if(u.length>0)n.animations=u;if(g.length>0)n.nodes=g}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Il=e}}An.DEFAULT_UP=new D(0,1,0);class Ze extends An{constructor(){super();this.isGroup=!0,this.type="Group"}}var Nm={type:"move"};class to{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let b of e.hand.values()){let v=t.getJointPose(b,n),p=this._getHandJoint(l,b);if(v!==null)p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius;p.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=c.position.distanceTo(h.position),u=0.02,g=0.005;if(l.inputState.pinching&&f>u+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&f<=u-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Nm)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Dl(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class ut{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=bt.workingColorSpace){if(e=Qc(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Dl(r,s,e+0.3333333333333333),this.g=Dl(r,s,e),this.b=Dl(r,s,e-0.3333333333333333)}return bt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=af[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Qe("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return bt.workingToColorSpace(bn.copy(this),e),Math.round(ct(bn.r*255,0,255))*65536+Math.round(ct(bn.g*255,0,255))*256+Math.round(ct(bn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(bn.copy(this),t);let{r:n,g:i,b:s}=bn,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=0.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e="srgb"){bt.workingToColorSpace(bn.copy(this),e);let{r:t,g:n,b:i}=bn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(ai),e.getHSL(Ss),ai.s===0)ai.h=Ss.h;if(Ss.s===0)Ss.h=ai.h;let n=Hr(ai.h,Ss.h,t),i=Hr(ai.s,Ss.s,t),s=Hr(ai.l,Ss.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var bn=new ut;ut.NAMES=af;class gr extends An{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var li=new D,Li=new D,Nl=new D,Ui=new D,Ks=new D,Js=new D,Bu=new D,Ll=new D,Ul=new D,Ol=new D,Fl=new kt,Bl=new kt,kl=new kt;class Bi{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),li.subVectors(e,t),i.cross(li);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){li.subVectors(i,t),Li.subVectors(n,t),Nl.subVectors(e,t);let r=li.dot(li),o=li.dot(Li),a=li.dot(Nl),l=Li.dot(Li),c=Li.dot(Nl),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,u=(l*a-o*c)*f,g=(r*c-o*a)*f;return s.set(1-u-g,g,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Ui)===null)return!1;return Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,i,s,r,o,a){if(this.getBarycoord(e,t,n,i,Ui)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Ui.x),a.addScaledVector(r,Ui.y),a.addScaledVector(o,Ui.z),a}static getInterpolatedAttribute(e,t,n,i,s,r){return Fl.setScalar(0),Bl.setScalar(0),kl.setScalar(0),Fl.fromBufferAttribute(e,t),Bl.fromBufferAttribute(e,n),kl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Fl,s.x),r.addScaledVector(Bl,s.y),r.addScaledVector(kl,s.z),r}static isFrontFacing(e,t,n,i){return li.subVectors(n,t),Li.subVectors(e,t),li.cross(Li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),li.cross(Li).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Bi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;Ks.subVectors(i,n),Js.subVectors(s,n),Ll.subVectors(e,n);let a=Ks.dot(Ll),l=Js.dot(Ll);if(a<=0&&l<=0)return t.copy(n);Ul.subVectors(e,i);let c=Ks.dot(Ul),h=Js.dot(Ul);if(c>=0&&h<=c)return t.copy(i);let f=a*h-c*l;if(f<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),t.copy(n).addScaledVector(Ks,r);Ol.subVectors(e,s);let u=Ks.dot(Ol),g=Js.dot(Ol);if(g>=0&&u<=g)return t.copy(s);let b=u*l-a*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Js,o);let v=c*g-u*h;if(v<=0&&h-c>=0&&u-g>=0)return Bu.subVectors(s,i),o=(h-c)/(h-c+(u-g)),t.copy(i).addScaledVector(Bu,o);let p=1/(v+b+f);return r=b*p,o=f*p,t.copy(n).addScaledVector(Ks,r).addScaledVector(Js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Vi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,ci);else ci.fromBufferAttribute(s,r);ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Go.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Go.copy(n.boundingBox)}Go.applyMatrix4(e.matrixWorld),this.union(Go)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Fr),Vo.subVectors(this.max,Fr),js.subVectors(e.a,Fr),Qs.subVectors(e.b,Fr),er.subVectors(e.c,Fr),!zl(Lm,js,Qs,er,Vo))return!1;Qi.subVectors(Qs,js),es.subVectors(er,Qs),Ms.subVectors(js,er);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-Ms.z,Ms.y,Qi.z,0,-Qi.x,es.z,0,-es.x,Ms.z,0,-Ms.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-Ms.y,Ms.x,0];if(!zl(t,js,Qs,er,Vo))return!1;return Ho.crossVectors(Qi,es),t=[Ho.x,Ho.y,Ho.z],zl(t,js,Qs,er,Vo)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(ci).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Oi=[new D,new D,new D,new D,new D,new D,new D,new D],ci=new D,Go=new Vi,js=new D,Qs=new D,er=new D,Qi=new D,es=new D,Ms=new D,Fr=new D,Vo=new D,Ho=new D,ws=new D,Lm=[1,0,0,0,1,0,0,0,1];function zl(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){ws.fromArray(e,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),c=n.dot(ws),h=i.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $t=new D,Wo=new Ne,Um=0;class Mi extends Ei{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Um++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?eh(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wo.fromBufferAttribute(this,t),Wo.applyMatrix3(e),this.setXY(t,Wo.x,Wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.array)}}class wa extends Mi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ta extends Mi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ft extends Mi{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Om=new Vi,Br=new D,Gl=new D;class Ls{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Om.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Br,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(Gl)),this.expandByPoint(Br.copy(e.center).sub(Gl));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Fm=0,Yn=new It,Vl=new An,tr=new D,On=new Vi,kr=new Vi,yi=new D,Xo=new D,qo=new D;class Pn extends Ei{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((om(e))?Ta:wa)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new rt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Vi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(On.setFromBufferAttribute(s),this.morphTargetsRelative)Xo.addVectors(this.boundingBox.min,On.min),qo.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Xo),this.boundingBox.expandByPoint(qo);else this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ls;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(kr.setFromBufferAttribute(o),this.morphTargetsRelative)Xo.addVectors(On.min,kr.min),qo.addVectors(On.max,kr.max),On.expandByPoint(Xo),On.expandByPoint(qo);else On.expandByPoint(kr.min),On.expandByPoint(kr.max)}On.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)yi.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(yi));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(yi.fromBufferAttribute(o,l),a)tr.fromBufferAttribute(e,l),yi.add(tr);i=Math.max(i,n.distanceToSquared(yi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Mi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let x=0;x<n.count;x++)o[x]=new D,a[x]=new D;let c=new D,h=new D,f=new D,u=new Ne,g=new Ne,b=new Ne,v=new D,p=new D;function m(x,T,I){l[x]=l[T]=l[I]=1,c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,I),u.fromBufferAttribute(s,x),g.fromBufferAttribute(s,T),b.fromBufferAttribute(s,I),h.sub(c),f.sub(c),g.sub(u),b.sub(u);let C=1/(g.x*b.y-b.x*g.y);if(!isFinite(C))return;v.copy(h).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(C),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-b.x).multiplyScalar(C),o[x].add(v),o[T].add(v),o[I].add(v),a[x].add(p),a[T].add(p),a[I].add(p)}let M=this.groups;if(M.length===0)M=[{start:0,count:e.count}];for(let x=0,T=M.length;x<T;++x){let I=M[x],{start:C,count:z}=I;for(let O=C,V=Math.min(e.count,C+z);O<V;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let R=new D,w=new D,E=new D,A=new D;function d(x){E.fromBufferAttribute(i,x),A.copy(E);let T=o[x];if(R.copy(T),R.sub(E.multiplyScalar(E.dot(T))).normalize(),R.lengthSq()===0){if(Math.abs(A.x)<0.9)R.set(1,0,0);else R.set(0,1,0);R.crossVectors(A,R).normalize()}w.crossVectors(A,T);let C=w.dot(a[x])<0?-1:1;r.setXYZW(x,R.x,R.y,R.z,C)}for(let x=0,T=n.count;x<T;++x)if(l[x])d(x);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new D,s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),b=e.getX(f+1),v=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,v),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,g),a.fromBufferAttribute(n,b),l.fromBufferAttribute(n,v),o.add(c),a.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yi.fromBufferAttribute(e,t),yi.normalize(),e.setXYZ(t,yi.x,yi.y,yi.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:c,normalized:h}=o,f=new l.constructor(a.length*c),u=0,g=0;for(let b=0,v=a.length;b<v;b++){if(o.isInterleavedBufferAttribute)u=a[b]*o.data.stride+o.offset;else u=a[b]*c;for(let p=0;p<c;p++)f[g++]=l[u++]}return new Mi(f,c,h)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Pn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let f=l[c],u=e(f,n);a.push(u)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,f=l.length;h<f;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[a]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let f=0,u=h.length;f<u;f++)c.push(h[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Hl=new D,Bm=new D,km=new rt;class $n{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Hl.subVectors(n,t).cross(Bm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Hl),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||km.getNormalMatrix(e),i=this.coplanarPoint(Hl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var zm=0;class os extends Ei{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new ut().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new $n().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ne().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Fi=new D,Wl=new D,Yo=new D,$o=new D;class no{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Wl.copy(e).add(t).multiplyScalar(0.5),Yo.copy(t).sub(e).normalize(),$o.copy(this.origin).sub(Wl);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Yo),o=$o.dot(this.direction),a=-$o.dot(Yo),l=$o.lengthSq(),c=Math.abs(1-r*r),h,f,u,g;if(c>0)if(h=r*a-o,f=r*o-a,g=s*c,h>=0)if(f>=-g)if(f<=g){let b=1/c;h*=b,f*=b,u=h*(h+r*f+2*o)+f*(r*h+f+2*a)+l}else f=s,h=Math.max(0,-(r*f+o)),u=-h*h+f*(f+2*a)+l;else f=-s,h=Math.max(0,-(r*f+o)),u=-h*h+f*(f+2*a)+l;else if(f<=-g)h=Math.max(0,-(-r*s+o)),f=h>0?-s:Math.min(Math.max(-s,-a),s),u=-h*h+f*(f+2*a)+l;else if(f<=g)h=0,f=Math.min(Math.max(-s,-a),s),u=f*(f+2*a)+l;else h=Math.max(0,-(r*s+o)),f=h>0?s:Math.min(Math.max(-s,-a),s),u=-h*h+f*(f+2*a)+l;else f=r>0?-s:s,h=Math.max(0,-(r*f+o)),u=-h*h+f*(f+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Wl).addScaledVector(Yo,f);return u}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),i=Fi.dot(Fi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,t);return this.at(o,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;if(l>=0)n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l;else n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l;if(c>=0)s=(e.min.y-f.y)*c,r=(e.max.y-f.y)*c;else s=(e.max.y-f.y)*c,r=(e.min.y-f.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(e.min.z-f.z)*h,a=(e.max.z-f.z)*h;else o=(e.max.z-f.z)*h,a=(e.min.z-f.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=e.x-r.x,f=e.y-r.y,u=e.z-r.z,g=t.x-r.x,b=t.y-r.y,v=t.z-r.z,p=n.x-r.x,m=n.y-r.y,M=n.z-r.z,R=Math.abs(a),w=Math.abs(l),E=Math.abs(c),A,d,x,T,I,C,z,O,V,H,ee,G;if(R>=w&&R>=E)if(x=a,C=h,V=g,G=p,a>=0)A=l,d=c,T=f,I=u,z=b,O=v,H=m,ee=M;else A=c,d=l,T=u,I=f,z=v,O=b,H=M,ee=m;else if(w>=E)if(x=l,C=f,V=b,G=m,l>=0)A=c,d=a,T=u,I=h,z=v,O=g,H=M,ee=p;else A=a,d=c,T=h,I=u,z=g,O=v,H=p,ee=M;else if(x=c,C=u,V=v,G=M,c>=0)A=a,d=l,T=h,I=f,z=g,O=b,H=p,ee=m;else A=l,d=a,T=f,I=h,z=b,O=g,H=m,ee=p;if(x===0)return null;let se=A/x,q=d/x,K=1/x,_e=T-se*C,B=I-q*C,N=z-se*V,j=O-q*V,U=H-se*G,X=ee-q*G,Q=U*j-X*N,re=_e*X-B*U,de=N*B-j*_e;if(i){if(Q<0||re<0||de<0)return null}else if((Q<0||re<0||de<0)&&(Q>0||re>0||de>0))return null;let ge=Q+re+de;if(ge===0)return null;let fe=K*(Q*C+re*V+de*G);if(ge>0?fe<0:fe>0)return null;return this.at(fe/ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class di extends os{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var ku=new It,Ts=new no,Zo=new Ls,zu=new D,Ko=new D,Jo=new D,jo=new D,Gu=new D,Vu=new D,Hu=new D,Qo=new Ne,ea=new Ne,ta=new Ne,Xl=new kt,na=new kt,Wu=new D,ia=new D;class Wt extends An{constructor(e=new Pn,t=new di){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){na.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(Xl.fromBufferAttribute(r[l],t),o)na.addScaledVector(Xl,h);else na.addScaledVector(Xl.sub(n),h)}n.add(na)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Ts.copy(e.ray).recast(e.near),Zo.containsPoint(Ts.origin)===!1){if(Ts.intersectSphere(Zo,zu)===null)return;if(Ts.origin.distanceToSquared(zu)>(e.far-e.near)**2)return}if(ku.copy(s).invert(),Ts.copy(e.ray).applyMatrix4(ku),n.boundingBox!==null){if(Ts.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Ts)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:f,drawRange:u}=s;if(o!==null)if(Array.isArray(r))for(let g=0,b=f.length;g<b;g++){let v=f[g],p=r[v.materialIndex],m=Math.max(v.start,u.start),M=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let R=m,w=M;R<w;R+=3){let E=o.getX(R),A=o.getX(R+1),d=o.getX(R+2);if(i=sa(this,p,e,n,l,c,h,E,A,d),i)i.faceIndex=Math.floor(R/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),b=Math.min(o.count,u.start+u.count);for(let v=g,p=b;v<p;v+=3){let m=o.getX(v),M=o.getX(v+1),R=o.getX(v+2);if(i=sa(this,r,e,n,l,c,h,m,M,R),i)i.faceIndex=Math.floor(v/3),t.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let g=0,b=f.length;g<b;g++){let v=f[g],p=r[v.materialIndex],m=Math.max(v.start,u.start),M=Math.min(a.count,Math.min(v.start+v.count,u.start+u.count));for(let R=m,w=M;R<w;R+=3){let E=R,A=R+1,d=R+2;if(i=sa(this,p,e,n,l,c,h,E,A,d),i)i.faceIndex=Math.floor(R/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),b=Math.min(a.count,u.start+u.count);for(let v=g,p=b;v<p;v+=3){let m=v,M=v+1,R=v+2;if(i=sa(this,r,e,n,l,c,h,m,M,R),i)i.faceIndex=Math.floor(v/3),t.push(i)}}}}function Gm(e,t,n,i,s,r,o,a){let l;if(t.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,t.side===0,a);if(l===null)return null;ia.copy(a),ia.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ia);if(c<n.near||c>n.far)return null;return{distance:c,point:ia.clone(),object:e}}function sa(e,t,n,i,s,r,o,a,l,c){e.getVertexAttribute("position",a,Ko),e.getVertexAttribute("position",l,Jo),e.getVertexAttribute("position",c,jo);let h=Gm(e,t,n,i,Ko,Jo,jo,Wu);if(h){let f=new D;if(Bi.getBarycoord(Wu,Ko,Jo,jo,f),s)e.getVertexAttribute("uv",a,Qo),e.getVertexAttribute("uv",l,ea),e.getVertexAttribute("uv",c,ta),h.uv=new Ne().addScaledVector(Qo,f.x).addScaledVector(ea,f.y).addScaledVector(ta,f.z);if(r)e.getVertexAttribute("uv1",a,Qo),e.getVertexAttribute("uv1",l,ea),e.getVertexAttribute("uv1",c,ta),h.uv1=new Ne().addScaledVector(Qo,f.x).addScaledVector(ea,f.y).addScaledVector(ta,f.z);if(o){if(e.getVertexAttribute("normal",a,Gu),e.getVertexAttribute("normal",l,Vu),e.getVertexAttribute("normal",c,Hu),h.normal=new D().addScaledVector(Gu,f.x).addScaledVector(Vu,f.y).addScaledVector(Hu,f.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a,b:l,c,normal:new D,materialIndex:0};Bi.getNormal(Ko,Jo,jo,u.normal),h.face=u,h.barycoord=f}return h}class Aa extends on{constructor(e=null,t=1,n=1,i,s,r,o,a,l=1003,c=1003,h,f){super(null,r,o,a,l,c,i,s,h,f);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class da extends Mi{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var nr=new It,Xu=new It,ra=[],qu=new Vi,Vm=new It,zr=new Wt,Gr=new Ls;class Ea extends Wt{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new da(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vm)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Vi;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),qu.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(qu)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ls;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Gr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),e.ray.intersectsSphere(Gr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,nr),Xu.multiplyMatrices(n,nr),zr.matrixWorld=Xu,zr.raycast(e,ra);for(let r=0,o=ra.length;r<o;r++){let a=ra[r];a.instanceId=s,a.object=this,t.push(a)}ra.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new da(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Aa(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var As=new Ls,Hm=new Ne(0.5,0.5),oa=new D;class Es{constructor(e=new $n,t=new $n,n=new $n,i=new $n,s=new $n,r=new $n){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],g=s[8],b=s[9],v=s[10],p=s[11],m=s[12],M=s[13],R=s[14],w=s[15];if(i[0].setComponents(l-r,u-c,p-g,w-m).normalize(),i[1].setComponents(l+r,u+c,p+g,w+m).normalize(),i[2].setComponents(l+o,u+h,p+b,w+M).normalize(),i[3].setComponents(l-o,u-h,p-b,w-M).normalize(),n)i[4].setComponents(a,f,v,R).normalize(),i[5].setComponents(l-a,u-f,p-v,w-R).normalize();else if(i[4].setComponents(l-a,u-f,p-v,w-R).normalize(),t===2000)i[5].setComponents(l+a,u+f,p+v,w+R).normalize();else if(t===2001)i[5].setComponents(a,f,v,R).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=Hm.distanceTo(e.center);return As.radius=0.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(oa.x=i.normal.x>0?e.max.x:e.min.x,oa.y=i.normal.y>0?e.max.y:e.min.y,oa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Yu=new It;class Ra{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Yu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Es;n[i].setFromProjectionMatrix(Yu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Es;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Ra().copy(this)}}class Ca extends on{constructor(e=[],t=301,n,i,s,r,o,a,l,c){super(e,t,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pa extends on{constructor(e,t,n,i,s,r,o,a,l){super(e,t,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class as extends on{constructor(e,t,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ia extends as{constructor(e,t=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,o,a,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Da extends on{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class jn extends Pn{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],f=0,u=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2));function g(b,v,p,m,M,R,w,E,A,d,x){let T=R/A,I=w/d,C=R/2,z=w/2,O=E/2,V=A+1,H=d+1,ee=0,G=0,se=new D;for(let q=0;q<H;q++){let K=q*I-z;for(let _e=0;_e<V;_e++){let B=_e*T-C;se[b]=B*m,se[v]=K*M,se[p]=O,l.push(se.x,se.y,se.z),se[b]=0,se[v]=0,se[p]=E>0?1:-1,c.push(se.x,se.y,se.z),h.push(_e/A),h.push(1-q/d),ee+=1}}for(let q=0;q<d;q++)for(let K=0;K<A;K++){let _e=f+K+V*q,B=f+K+V*(q+1),N=f+(K+1)+V*(q+1),j=f+(K+1)+V*q;a.push(_e,B,j),a.push(B,N,j),G+=6}o.addGroup(u,G,x),u+=G,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Na extends Pn{constructor(e=1,t=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],o=[],a=[],l=[],c=t/2,h=Math.PI/2*e,f=t,u=2*h+f,g=n*2+s,b=i+1,v=new D,p=new D;for(let m=0;m<=g;m++){let M=0,R=0,w=0,E=0;if(m<=n){let x=m/n,T=x*Math.PI/2;R=-c-e*Math.cos(T),w=e*Math.sin(T),E=-e*Math.cos(T),M=x*h}else if(m<=n+s){let x=(m-n)/s;R=-c+x*t,w=e,E=0,M=h+x*f}else{let x=(m-n-s)/n,T=x*Math.PI/2;R=c+e*Math.sin(T),w=e*Math.cos(T),E=e*Math.sin(T),M=h+f+x*h}let A=Math.max(0,Math.min(1,M/u)),d=0;if(m===0)d=-0.5/i;else if(m===g)d=0.5/i;for(let x=0;x<=i;x++){let T=x/i,I=T*Math.PI*2,C=Math.sin(I),z=Math.cos(I);p.x=-w*z,p.y=R,p.z=w*C,o.push(p.x,p.y,p.z),v.set(-w*z,E,w*C),v.normalize(),a.push(v.x,v.y,v.z),l.push(T+d,A)}if(m>0){let x=(m-1)*b;for(let T=0;T<i;T++){let I=x+T,C=x+T+1,z=m*b+T,O=m*b+T+1;r.push(I,C,z),r.push(C,O,z)}}}this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Na(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Hi extends Pn{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],f=[],u=[],g=0,b=[],v=n/2,p=0;if(m(),r===!1){if(e>0)M(!0);if(t>0)M(!1)}this.setIndex(c),this.setAttribute("position",new Ft(h,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(u,2));function m(){let R=new D,w=new D,E=0,A=(t-e)/n;for(let d=0;d<=s;d++){let x=[],T=d/s,I=T*(t-e)+e;for(let C=0;C<=i;C++){let z=C/i,O=z*a+o,V=Math.sin(O),H=Math.cos(O);w.x=I*V,w.y=-T*n+v,w.z=I*H,h.push(w.x,w.y,w.z),R.set(V,A,H).normalize(),f.push(R.x,R.y,R.z),u.push(z,1-T),x.push(g++)}b.push(x)}for(let d=0;d<i;d++)for(let x=0;x<s;x++){let T=b[x][d],I=b[x+1][d],C=b[x+1][d+1],z=b[x][d+1];if(e>0||x!==0)c.push(T,I,z),E+=3;if(t>0||x!==s-1)c.push(I,C,z),E+=3}l.addGroup(p,E,0),p+=E}function M(R){let w=g,E=new Ne,A=new D,d=0,x=R===!0?e:t,T=R===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,v*T,0),f.push(0,T,0),u.push(0.5,0.5),g++;let I=g;for(let C=0;C<=i;C++){let O=C/i*a+o,V=Math.cos(O),H=Math.sin(O);A.x=x*H,A.y=v*T,A.z=x*V,h.push(A.x,A.y,A.z),f.push(0,T,0),E.x=V*0.5+0.5,E.y=H*0.5*T+0.5,u.push(E.x,E.y),g++}for(let C=0;C<i;C++){let z=w+C,O=I+C;if(R===!0)c.push(O,O+1,z);else c.push(O+1,O,z);d+=3}l.addGroup(p,d,R===!0?1:2),p+=d}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class La extends Hi{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,s,r,o);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new La(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],f=n[i+1]-c,u=(r-c)/f;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new Ne:new D);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],s=[],r=[],o=new D,a=new It;for(let u=0;u<=e;u++){let g=u/e;i[u]=this.getTangentAt(g,new D)}s[0]=new D,r[0]=new D;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(f<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ct(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,g))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(ct(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0)u=-u;for(let g=1;g<=e;g++)s[g].applyMatrix4(a.makeRotationAxis(i[g],u*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ua extends fi{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new Ne){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=a-this.aX,u=l-this.aY;a=f*c-u*h+this.aX,l=f*h+u*c+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class rh extends Ua{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function oh(){let e=0,t=0,n=0,i=0;function s(r,o,a,l){e=r,t=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,g=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,g*=h,s(o,a,u,g)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var $u=new D,Zu=new D,ql=new oh,Yl=new oh,$l=new oh;class ls extends fi{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else Zu.subVectors(i[0],i[1]).add(i[0]),l=Zu;let h=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else $u.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=$u;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,g=Math.pow(l.distanceToSquared(h),u),b=Math.pow(h.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(c),u);if(b<0.0001)b=1;if(g<0.0001)g=b;if(v<0.0001)v=b;ql.initNonuniformCatmullRom(l.x,h.x,f.x,c.x,g,b,v),Yl.initNonuniformCatmullRom(l.y,h.y,f.y,c.y,g,b,v),$l.initNonuniformCatmullRom(l.z,h.z,f.z,c.z,g,b,v)}else if(this.curveType==="catmullrom")ql.initCatmullRom(l.x,h.x,f.x,c.x,this.tension),Yl.initCatmullRom(l.y,h.y,f.y,c.y,this.tension),$l.initCatmullRom(l.z,h.z,f.z,c.z,this.tension);return n.set(ql.calc(a),Yl.calc(a),$l.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ku(e,t,n,i,s){let r=(i-t)*0.5,o=(s-n)*0.5,a=e*e,l=e*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*e+n}function Wm(e,t){let n=1-e;return n*n*t}function Xm(e,t){return 2*(1-e)*e*t}function qm(e,t){return e*e*t}function Wr(e,t,n,i){return Wm(e,t)+Xm(e,n)+qm(e,i)}function Ym(e,t){let n=1-e;return n*n*n*t}function $m(e,t){let n=1-e;return 3*n*n*e*t}function Zm(e,t){return 3*(1-e)*e*e*t}function Km(e,t){return e*e*e*t}function Xr(e,t,n,i,s){return Ym(e,t)+$m(e,n)+Zm(e,i)+Km(e,s)}class ah extends fi{constructor(e=new Ne,t=new Ne,n=new Ne,i=new Ne){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ne){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Xr(e,i.x,s.x,r.x,o.x),Xr(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lh extends fi{constructor(e=new D,t=new D,n=new D,i=new D){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Xr(e,i.x,s.x,r.x,o.x),Xr(e,i.y,s.y,r.y,o.y),Xr(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ch extends fi{constructor(e=new Ne,t=new Ne){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hh extends fi{constructor(e=new D,t=new D){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uh extends fi{constructor(e=new Ne,t=new Ne,n=new Ne){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Wr(e,i.x,s.x,r.x),Wr(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Oa extends fi{constructor(e=new D,t=new D,n=new D){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Wr(e,i.x,s.x,r.x),Wr(e,i.y,s.y,r.y),Wr(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dh extends fi{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Ku(o,a.x,l.x,c.x,h.x),Ku(o,a.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ne().fromArray(i))}return this}}var Jm=Object.freeze({__proto__:null,ArcCurve:rh,CatmullRomCurve3:ls,CubicBezierCurve:ah,CubicBezierCurve3:lh,EllipseCurve:Ua,LineCurve:ch,LineCurve3:hh,QuadraticBezierCurve:uh,QuadraticBezierCurve3:Oa,SplineCurve:dh});class Bn extends Pn{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=e/o,f=t/a,u=[],g=[],b=[],v=[];for(let p=0;p<c;p++){let m=p*f-r;for(let M=0;M<l;M++){let R=M*h-s;g.push(R,-m,0),b.push(0,0,1),v.push(M/o),v.push(1-p/a)}}for(let p=0;p<a;p++)for(let m=0;m<o;m++){let M=m+l*p,R=m+l*(p+1),w=m+1+l*(p+1),E=m+1+l*p;u.push(M,R,E),u.push(R,w,E)}this.setIndex(u),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(b,3)),this.setAttribute("uv",new Ft(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class kn extends Pn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new D,f=new D,u=[],g=[],b=[],v=[];for(let p=0;p<=n;p++){let m=[],M=p/n,R=r+M*o,w=e*Math.cos(R),E=Math.sqrt(e*e-w*w),A=0;if(p===0&&r===0)A=0.5/t;else if(p===n&&a===Math.PI)A=-0.5/t;for(let d=0;d<=t;d++){let x=d/t,T=i+x*s;h.x=-E*Math.cos(T),h.y=w,h.z=E*Math.sin(T),g.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),v.push(x+A,1-M),m.push(l++)}c.push(m)}for(let p=0;p<n;p++)for(let m=0;m<t;m++){let M=c[p][m+1],R=c[p][m],w=c[p+1][m],E=c[p+1][m+1];if(p!==0||r>0)u.push(M,R,E);if(p!==n-1||a<Math.PI)u.push(R,w,E)}this.setIndex(u),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(b,3)),this.setAttribute("uv",new Ft(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pi extends Pn{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],f=new D,u=new D,g=new D;for(let b=0;b<=n;b++){let v=r+b/n*o;for(let p=0;p<=i;p++){let m=p/i*s;u.x=(e+t*Math.cos(v))*Math.cos(m),u.y=(e+t*Math.cos(v))*Math.sin(m),u.z=t*Math.sin(v),l.push(u.x,u.y,u.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),g.subVectors(u,f).normalize(),c.push(g.x,g.y,g.z),h.push(p/i),h.push(b/n)}}for(let b=1;b<=n;b++)for(let v=1;v<=i;v++){let p=(i+1)*b+v-1,m=(i+1)*(b-1)+v-1,M=(i+1)*(b-1)+v,R=(i+1)*b+v;a.push(p,m,R),a.push(m,M,R)}this.setIndex(a),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class cs extends Pn{constructor(e=new Oa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new D,a=new D,l=new Ne,c=new D,h=[],f=[],u=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new Ft(h,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(u,2));function b(){for(let M=0;M<t;M++)v(M);v(s===!1?t:0),m(),p()}function v(M){c=e.getPointAt(M/t,c);let R=r.normals[M],w=r.binormals[M];for(let E=0;E<=i;E++){let A=E/i*Math.PI*2,d=Math.sin(A),x=-Math.cos(A);a.x=x*R.x+d*w.x,a.y=x*R.y+d*w.y,a.z=x*R.z+d*w.z,a.normalize(),f.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let R=1;R<=i;R++){let w=(i+1)*(M-1)+(R-1),E=(i+1)*M+(R-1),A=(i+1)*M+R,d=(i+1)*(M-1)+R;g.push(w,E,d),g.push(E,A,d)}}function m(){for(let M=0;M<=t;M++)for(let R=0;R<=i;R++)l.x=M/t,l.y=R/i,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new cs(new Jm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Us(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Ju(s))if(s.isRenderTargetTexture)Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Ju(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function vn(e){let t={};for(let n=0;n<e.length;n++){let i=Us(e[n]);for(let s in i)t[s]=i[s]}return t}function Ju(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function jm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function fh(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return bt.workingColorSpace}var lf={clone:Us,merge:vn},Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wi extends os{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ut().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new It().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class ph extends Wi{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Os extends os{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fa extends os{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mh extends os{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gh extends os{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ir(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function aa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Fs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class _h extends Fs{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*n-t;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(i-t),b=g*g,v=b*g,p=-f*v+2*f*b-f*g,m=(1+f)*v+(-1.5-2*f)*b+(-0.5+f)*g+1,M=(-1-u)*v+(1.5+u)*b+0.5*g,R=u*v-u*b;for(let w=0;w!==o;++w)s[w]=p*r[c+w]+m*r[l+w]+M*r[a+w]+R*r[h+w];return s}}class bh extends Fs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),h=1-c;for(let f=0;f!==o;++f)s[f]=r[l+f]*h+r[a+f]*c;return s}}class xh extends Fs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class yh extends Fs{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let g=(n-t)/(i-t),b=1-g;for(let v=0;v!==o;++v)s[v]=r[l+v]*b+r[a+v]*g;return s}let f=o*2,u=e-1;for(let g=0;g!==o;++g){let b=r[l+g],v=r[a+g],p=u*f+g*2,m=h[p],M=h[p+1],R=e*f+g*2,w=c[R],E=c[R+1],A=ng(n,t,m,w,i);s[g]=cf(A,b,M,E,v)}return s}}function cf(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function tg(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function ng(e,t,n,i,s){let r=(e-t)/(s-t);for(let o=0;o<8;o++){let a=cf(r,t,n,i,s)-e;if(Math.abs(a)<0.0000000001)break;let l=tg(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Qn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(aa(e.settings))n.settings={inTangents:ir(e.settings.inTangents,Array),outTangents:ir(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yh(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(aa(this.settings))ju(this.settings.inTangents,e),ju(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(aa(this.settings))Qu(this.settings.inTangents,e),Qu(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)et("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)et("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){et("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){et("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0){if(lm(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){et("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(!i){let h=o*n,f=h-n,u=h+n;for(let g=0;g!==n;++g){let b=t[h+g];if(b!==t[f+g]||b!==t[u+g]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let h=o*n,f=r*n;for(let u=0;u!==n;++u)t[f+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,aa(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function ju(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Qu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=2301;class Bs extends Qn{constructor(e,t,n){super(e,t,n)}}Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=2300;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;class vh extends Qn{constructor(e,t,n,i){super(e,t,n,i)}}vh.prototype.ValueTypeName="color";class Sh extends Qn{constructor(e,t,n,i){super(e,t,n,i)}}Sh.prototype.ValueTypeName="number";class Mh extends Fs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)En.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Ba extends Qn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}}Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;class ks extends Qn{constructor(e,t,n){super(e,t,n)}}ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=2300;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;class wh extends Qn{constructor(e,t,n,i){super(e,t,n,i)}}wh.prototype.ValueTypeName="vector";var ua={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;if(ed(e))return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;if(ed(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ed(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}class Th{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,f=l.length;h<f;h+=2){let u=l[h],g=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var hf=new Th;class io{constructor(e){if(this.manager=e!==void 0?e:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}io.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=new WeakMap;class Ah extends io{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=ua.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let h=sr.get(r);if(h===void 0)h=[],sr.set(r,h);h.push({onLoad:t,onError:i})}return r}let o=lr("img");function a(){if(c(),t)t(this);let h=sr.get(this)||[];for(let f=0;f<h.length;f++){let u=h[f];if(u.onLoad)u.onLoad(this)}sr.delete(this),s.manager.itemEnd(e)}function l(h){if(c(),i)i(h);ua.remove(`image:${e}`);let f=sr.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];if(g.onError)g.onError(h)}sr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){o.removeEventListener("load",a,!1),o.removeEventListener("error",l,!1)}if(o.addEventListener("load",a,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)o.crossOrigin=this.crossOrigin}return ua.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Eh extends io{constructor(e){super(e)}load(e,t,n,i){let s=new on,r=new Ah(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){if(s.image=o,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class ka extends An{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var Zl=new It,td=new D,nd=new D;class za{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;td.setFromMatrixPosition(e.matrixWorld),t.position.copy(td),nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var la=new D,ca=new En,vi=new D;class Ga extends An{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(la,ca,vi),vi.x===1&&vi.y===1&&vi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(la,ca,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(la,ca,vi),vi.x===1&&vi.y===1&&vi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(la,ca,vi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var ts=new D,id=new Ne,sd=new Ne;class xn extends Ga{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vr*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(Vr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ts.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,id,sd),t.subVectors(sd,id)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vr*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class uf extends za{constructor(){super(new xn(90,1,0.5,500));this.isPointLightShadow=!0}}class Va extends ka{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ha extends Ga{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class df extends za{constructor(){super(new Ha(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Wa extends ka{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new df}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var rr=-90,or=1;class so extends An{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new xn(rr,or,e,t);i.layers=this.layers,this.add(i);let s=new xn(rr,or,e,t);s.layers=this.layers,this.add(s);let r=new xn(rr,or,e,t);r.layers=this.layers,this.add(r);let o=new xn(rr,or,e,t);o.layers=this.layers,this.add(o);let a=new xn(rr,or,e,t);a.layers=this.layers,this.add(a);let l=new xn(rr,or,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;if(e.isWebGLRenderer===!0)v=e.state.buffers.depth.getReversed();else v=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,3,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,4,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,i),v&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rh extends xn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Ch="\\[\\]\\.:\\/",ig=new RegExp("["+Ch+"]","g"),Ph="[^"+Ch+"]",sg="[^"+Ch.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",Ph),og=/(WCOD+)?/.source.replace("WCOD",sg),ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),cg=new RegExp("^"+rg+og+ag+lg+"$"),hg=["material","materials","bones","map"],ha=["__proto__","constructor","prototype"];class ff{constructor(e,t,n){let i=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Pt{constructor(e,t,n){this.path=t,this.parsedPath=n||Pt.parseTrackName(t),this.node=Pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Pt(e,t,n);else return new Pt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(e){let t=cg.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(hg.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Pt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ha.includes(n)||ha.includes(t.objectIndex)||ha.includes(i)||ha.includes(s)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;et("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Pt.Composite=ff;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cv=new Float32Array(1);class ro{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ct(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(ct(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class pf{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}class Xa extends Ei{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function Ih(e,t,n,i){let s=ug(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ug(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Qe("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Of(){let e=null,t=!1,n=null,i=null;function s(r,o){i=e.requestAnimationFrame(s),n(r,o)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function dg(e){let t=new WeakMap;function n(l,c){let{array:h,usage:f}=l,u=h.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,h,f),l.onUploadCallback();let b;if(h instanceof Float32Array)b=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)b=e.HALF_FLOAT;else if(h instanceof Uint16Array)b=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)b=e.SHORT;else if(h instanceof Uint32Array)b=e.UNSIGNED_INT;else if(h instanceof Int32Array)b=e.INT;else if(h instanceof Int8Array)b=e.BYTE;else if(h instanceof Uint8Array)b=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)b=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:b,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:f,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,f);else{u.sort(s);let g=0;for(let b=1;b<u.length;b++){let v=u[g],p=u[b];if(p.start<=v.start+v.count+1)v.count=Math.max(v.count,p.start+p.count-v.start);else++g,u[g]=p}u.length=g+1;for(let b=0,v=u.length;b<v;b++){let p=u[b];e.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let f=t.get(l);if(!f||f.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pg=`#ifdef USE_ALPHAHASH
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
#endif`,mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xg=`#ifdef USE_AOMAP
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
#endif`,yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vg=`#ifdef USE_BATCHING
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
#endif`,Sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ag=`#ifdef USE_IRIDESCENCE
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
#endif`,Eg=`#ifdef USE_BUMPMAP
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,Fg=`vec3 transformedNormal = objectNormal;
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
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qg=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ANISOTROPY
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
}`,u0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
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
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,e_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t_=`#ifdef USE_SKINNING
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
#endif`,n_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,a_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f_=`uniform sampler2D t2D;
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform float backgroundBlurriness;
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`#include <common>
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
}`,x_=`#if DEPTH_PACKING == 3200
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
}`,y_=`#define DISTANCE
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
}`,v_=`#define DISTANCE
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`uniform float scale;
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
}`,T_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,E_=`uniform vec3 diffuse;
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
}`,R_=`#define LAMBERT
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
}`,C_=`#define LAMBERT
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
}`,P_=`#define MATCAP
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
}`,I_=`#define MATCAP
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
}`,D_=`#define NORMAL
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
}`,N_=`#define NORMAL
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
}`,L_=`#define PHONG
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
}`,U_=`#define PHONG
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
}`,O_=`#define STANDARD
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
}`,F_=`#define STANDARD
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
}`,B_=`#define TOON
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
}`,k_=`#define TOON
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
}`,z_=`uniform float size;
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
}`,G_=`uniform vec3 diffuse;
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
}`,V_=`#include <common>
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
}`,H_=`uniform vec3 color;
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
}`,W_=`uniform float rotation;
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
}`,X_=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:fg,alphahash_pars_fragment:pg,alphamap_fragment:mg,alphamap_pars_fragment:gg,alphatest_fragment:_g,alphatest_pars_fragment:bg,aomap_fragment:xg,aomap_pars_fragment:yg,batching_pars_vertex:vg,batching_vertex:Sg,begin_vertex:Mg,beginnormal_vertex:wg,bsdfs:Tg,iridescence_fragment:Ag,bumpmap_pars_fragment:Eg,clipping_planes_fragment:Rg,clipping_planes_pars_fragment:Cg,clipping_planes_pars_vertex:Pg,clipping_planes_vertex:Ig,color_fragment:Dg,color_pars_fragment:Ng,color_pars_vertex:Lg,color_vertex:Ug,common:Og,defaultnormal_vertex:Fg,displacementmap_pars_vertex:Bg,displacementmap_vertex:kg,emissivemap_fragment:zg,emissivemap_pars_fragment:Gg,colorspace_fragment:Vg,colorspace_pars_fragment:Hg,envmap_fragment:Wg,envmap_common_pars_fragment:Xg,envmap_pars_fragment:qg,envmap_pars_vertex:Yg,envmap_physical_pars_fragment:s0,envmap_vertex:$g,fog_vertex:Zg,fog_pars_vertex:Kg,fog_fragment:Jg,fog_pars_fragment:jg,gradientmap_pars_fragment:Qg,lightmap_pars_fragment:e0,lights_lambert_fragment:t0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:o0,lights_phong_fragment:a0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:d0,lights_fragment_end:f0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:b0,map_fragment:x0,map_pars_fragment:y0,map_particle_fragment:v0,map_particle_pars_fragment:S0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:w0,morphinstance_vertex:T0,morphcolor_vertex:A0,morphnormal_vertex:E0,morphtarget_pars_vertex:R0,morphtarget_vertex:C0,normal_fragment_begin:P0,normal_fragment_maps:I0,normal_pars_fragment:D0,normal_pars_vertex:N0,normal_vertex:L0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:k0,opaque_fragment:z0,packing:G0,premultiplied_alpha_fragment:V0,project_vertex:H0,dithering_fragment:W0,dithering_pars_fragment:X0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:Z0,shadowmap_vertex:K0,shadowmask_pars_fragment:J0,skinbase_vertex:j0,skinning_pars_vertex:Q0,skinning_vertex:e_,skinnormal_vertex:t_,specularmap_fragment:n_,specularmap_pars_fragment:i_,tonemapping_fragment:s_,tonemapping_pars_fragment:r_,transmission_fragment:o_,transmission_pars_fragment:a_,uv_pars_fragment:l_,uv_pars_vertex:c_,uv_vertex:h_,worldpos_vertex:u_,background_vert:d_,background_frag:f_,backgroundCube_vert:p_,backgroundCube_frag:m_,cube_vert:g_,cube_frag:__,depth_vert:b_,depth_frag:x_,distance_vert:y_,distance_frag:v_,equirect_vert:S_,equirect_frag:M_,linedashed_vert:w_,linedashed_frag:T_,meshbasic_vert:A_,meshbasic_frag:E_,meshlambert_vert:R_,meshlambert_frag:C_,meshmatcap_vert:P_,meshmatcap_frag:I_,meshnormal_vert:D_,meshnormal_frag:N_,meshphong_vert:L_,meshphong_frag:U_,meshphysical_vert:O_,meshphysical_frag:F_,meshtoon_vert:B_,meshtoon_frag:k_,points_vert:z_,points_frag:G_,shadow_vert:V_,shadow_frag:H_,sprite_vert:W_,sprite_frag:X_};class Za extends Jn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ca(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jn(5,5,5),s=new Wi({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Rs});s.uniforms.tEquirect.value=t;let r=new Wt(i,s),o=t.minFilter;if(t.minFilter===pr)t.minFilter=Kn;return new so(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Uh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new so(1,10,null),this._boxMesh=new Wt(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Cs||e.mapping===ss){if(this._cubemapMaterial===null)this._cubemapMaterial=gf(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=mf(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=gf(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=mf(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function $a(e,t,n){return new Za(e,{minFilter:pr,generateMipmaps:t,type:Ai,colorSpace:Xc,depthBuffer:n})}function br(e,t,n){return new Wi({name:e,uniforms:t,vertexShader:dt.cube_vert,fragmentShader:n,side:yn,blending:Rs,depthTest:!1,depthWrite:!1})}function mf(e){return br(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gf(e){return br(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var q_=256,_f=256,Y_=512;class Ff{constructor(e){this._cubeMapGenerator=new Uh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Qr(6/s),16),q_),o=Math.min(2*r,_f),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=$a(r,!1,!1),n.texture.minFilter=Kn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=$_();let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-0.5/(c*c),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Cs||e.mapping===ss?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Qr(i),_f),Y_);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=$a(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function $_(){return br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Ne(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Ci={basic:{uniforms:vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:vn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:vn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ut(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:vn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:vn([Re.points,Re.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:vn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:vn([Re.common,Re.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:vn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:vn([Re.sprite,Re.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:vn([Re.common,Re.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:vn([Re.lights,Re.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Ci.physical={uniforms:vn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var qa={r:0,b:0,g:0},Z_=new It,Bf=new rt;Bf.set(-1,0,0,0,1,0,0,0,1);function K_(e,t,n,i,s,r){let o=new ut(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,g=new WeakMap,b=null;function v(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let d=A.mapping;if((d===Cs||d===ss||d===Zr||d===Kr)&&E.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=p(E);else A=t.get(A)}return A}function p(E){let A=E.background,d=g.get(E);if(d===void 0)d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(E,d);let x=E.backgroundBlurriness;if(d.texture!==A||d.version!==A.pmremVersion||d.blurriness!==x){let T=A.image;if(!(T&&(A.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;if(b===null)b=new Ff(e);if(d.renderTarget=b.fromTexture(A,x,d.renderTarget),d.texture!==A){if(d.texture!==null)d.texture.removeEventListener("dispose",d.onTextureDispose);A.addEventListener("dispose",d.onTextureDispose),d.texture=A}d.version=A.pmremVersion,d.blurriness=x}return d.renderTarget.texture}function m(E){let A=!1,d=v(E);if(d===null)R(o,a);else if(d&&d.isColor)R(d,1),A=!0;let x=e.xr.getEnvironmentBlendMode();if(x==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(x==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||A)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function M(E,A){let d=v(A);if(d&&d.isCubeTexture){if(c===void 0)c=new Wt(new jn(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:Us(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(A.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Bf);if(c.material.toneMapped=bt.getTransfer(d.colorSpace)!==Ut,h!==d||f!==d.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=d,f=d.version,u=e.toneMapping;c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)}else if(d&&d.isTexture){if(l===void 0)l=new Wt(new Bn(2,2),new Wi({name:"BackgroundMaterial",uniforms:Us(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=bt.getTransfer(d.colorSpace)!==Ut,d.matrixAutoUpdate===!0)d.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(d.matrix),h!==d||f!==d.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=d,f=d.version,u=e.toneMapping;l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)}}function R(E,A){E.getRGB(qa,fh(e)),n.buffers.color.setClear(qa.r,qa.g,qa.b,A,r)}function w(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,b!==null)b.dispose(),b=null}return{getClearColor:function(){return o},setClearColor:function(E,A=1){o.set(E),a=A,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,R(o,a)},render:m,addToRenderList:M,dispose:w}}function J_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(C,z,O,V,H){let ee=!1,G=f(C,V,O,z);if(r!==G)r=G,c(r.object);if(ee=g(C,V,O,H),ee)b(C,V,O,H);if(H!==null)t.update(H,e.ELEMENT_ARRAY_BUFFER);if(ee||o){if(o=!1,w(C,z,O,V),H!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer)}}function l(){return e.createVertexArray()}function c(C){return e.bindVertexArray(C)}function h(C){return e.deleteVertexArray(C)}function f(C,z,O,V){let H=V.wireframe===!0,ee=i[z.id];if(ee===void 0)ee={},i[z.id]=ee;let G=C.isInstancedMesh===!0?C.id:0,se=ee[G];if(se===void 0)se={},ee[G]=se;let q=se[O.id];if(q===void 0)q={},se[O.id]=q;let K=q[H];if(K===void 0)K=u(l()),q[H]=K;return K}function u(C){let z=[],O=[],V=[];for(let H=0;H<n;H++)z[H]=0,O[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:O,attributeDivisors:V,object:C,attributes:{},index:null}}function g(C,z,O,V){let H=r.attributes,ee=z.attributes,G=0,se=O.getAttributes();for(let q in se)if(se[q].location>=0){let _e=H[q],B=ee[q];if(B===void 0){if(q==="instanceMatrix"&&C.instanceMatrix)B=C.instanceMatrix;if(q==="instanceColor"&&C.instanceColor)B=C.instanceColor}if(_e===void 0)return!0;if(_e.attribute!==B)return!0;if(B&&_e.data!==B.data)return!0;G++}if(r.attributesNum!==G)return!0;if(r.index!==V)return!0;return!1}function b(C,z,O,V){let H={},ee=z.attributes,G=0,se=O.getAttributes();for(let q in se)if(se[q].location>=0){let _e=ee[q];if(_e===void 0){if(q==="instanceMatrix"&&C.instanceMatrix)_e=C.instanceMatrix;if(q==="instanceColor"&&C.instanceColor)_e=C.instanceColor}let B={};if(B.attribute=_e,_e&&_e.data)B.data=_e.data;H[q]=B,G++}r.attributes=H,r.attributesNum=G,r.index=V}function v(){let C=r.newAttributes;for(let z=0,O=C.length;z<O;z++)C[z]=0}function p(C){m(C,0)}function m(C,z){let O=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;if(O[C]=1,V[C]===0)e.enableVertexAttribArray(C),V[C]=1;if(H[C]!==z)e.vertexAttribDivisor(C,z),H[C]=z}function M(){let C=r.newAttributes,z=r.enabledAttributes;for(let O=0,V=z.length;O<V;O++)if(z[O]!==C[O])e.disableVertexAttribArray(O),z[O]=0}function R(C,z,O,V,H,ee,G){if(G===!0)e.vertexAttribIPointer(C,z,O,H,ee);else e.vertexAttribPointer(C,z,O,V,H,ee)}function w(C,z,O,V){v();let H=V.attributes,ee=O.getAttributes(),G=z.defaultAttributeValues;for(let se in ee){let q=ee[se];if(q.location>=0){let K=H[se];if(K===void 0){if(se==="instanceMatrix"&&C.instanceMatrix)K=C.instanceMatrix;if(se==="instanceColor"&&C.instanceColor)K=C.instanceColor}if(K!==void 0){let _e=K.normalized,B=K.itemSize,N=t.get(K);if(N===void 0)continue;let{buffer:j,type:U,bytesPerElement:X}=N,Q=U===e.INT||U===e.UNSIGNED_INT||K.gpuType===lc;if(K.isInterleavedBufferAttribute){let re=K.data,de=re.isInterleavedBuffer===!0?re.stride:re.itemSize,ge=K.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let fe=0;fe<q.locationSize;fe++)m(q.location+fe,re.meshPerAttribute);if(C.isInstancedMesh!==!0&&V._maxInstanceCount===void 0)V._maxInstanceCount=re.meshPerAttribute*re.count}else for(let fe=0;fe<q.locationSize;fe++)p(q.location+fe);e.bindBuffer(e.ARRAY_BUFFER,j);for(let fe=0;fe<q.locationSize;fe++)R(q.location+fe,B/q.locationSize,U,_e,de*X,(ge+B/q.locationSize*fe)*X,Q)}else{if(K.isInstancedBufferAttribute){for(let re=0;re<q.locationSize;re++)m(q.location+re,K.meshPerAttribute);if(C.isInstancedMesh!==!0&&V._maxInstanceCount===void 0)V._maxInstanceCount=K.meshPerAttribute*K.count}else for(let re=0;re<q.locationSize;re++)p(q.location+re);e.bindBuffer(e.ARRAY_BUFFER,j);for(let re=0;re<q.locationSize;re++)R(q.location+re,B/q.locationSize,U,_e,B*X,B/q.locationSize*re*X,Q)}}else if(G!==void 0){let _e=G[se];if(_e!==void 0)switch(_e.length){case 2:e.vertexAttrib2fv(q.location,_e);break;case 3:e.vertexAttrib3fv(q.location,_e);break;case 4:e.vertexAttrib4fv(q.location,_e);break;default:e.vertexAttrib1fv(q.location,_e)}}}}M()}function E(){T();for(let C in i){let z=i[C];for(let O in z){let V=z[O];for(let H in V){let ee=V[H];for(let G in ee)h(ee[G].object),delete ee[G];delete V[H]}}delete i[C]}}function A(C){if(i[C.id]===void 0)return;let z=i[C.id];for(let O in z){let V=z[O];for(let H in V){let ee=V[H];for(let G in ee)h(ee[G].object),delete ee[G];delete V[H]}}delete i[C.id]}function d(C){for(let z in i){let O=i[z];for(let V in O){let H=O[V];if(H[C.id]===void 0)continue;let ee=H[C.id];for(let G in ee)h(ee[G].object),delete ee[G];delete H[C.id]}}}function x(C){for(let z in i){let O=i[z],V=C.isInstancedMesh===!0?C.id:0,H=O[V];if(H===void 0)continue;for(let ee in H){let G=H[ee];for(let se in G)h(G[se].object),delete G[se];delete H[ee]}if(delete O[V],Object.keys(O).length===0)delete i[z]}}function T(){if(I(),o=!0,r===s)return;r=s,c(r.object)}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:d,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function j_(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Q_(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){if(d!==zi&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(d){let x=d===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(d!==ui&&d!==Ti&&!x&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(d){if(d==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";d="mediump"}if(d==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&f===!1;if(n.reversedDepthBuffer===!0&&f===!1)Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&f===!0)Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),R=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:b,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:w,maxSamples:E,samples:A}}function eb(e){let t=this,n=null,i=0,s=!1,r=!1,o=new $n,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let g=f.length!==0||u||i!==0||s;return s=u,i=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=h(f,u,0)},this.setState=function(f,u,g){let{clippingPlanes:b,clipIntersection:v,clipShadows:p}=f,m=e.get(f);if(!s||b===null||b.length===0||r&&!p)if(r)h(null);else c();else{let M=r?0:i,R=M*4,w=m.clippingState||null;l.value=w,w=h(b,u,R,g);for(let E=0;E!==R;++E)w[E]=n[E];m.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(f,u,g,b){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,b!==!0||p===null){let m=g+v*4,M=u.matrixWorldInverse;if(a.getNormalMatrix(M),p===null||p.length<m)p=new Float32Array(m);for(let R=0,w=g;R!==v;++R,w+=4)o.copy(f[R]).applyMatrix4(M,a),o.normal.toArray(p,w),p[w+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var bf=256,tb=3,nb=20,kf=256,zf=16,ib=3,sb=new D,rb=new ut;class _r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:o=sb}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:f,autoClearDepth:u,autoClearStencil:g}=a,b=e.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,b===null)e.background=a.getClearColor(rb);let v=new so(n,i,c);if(v.position.copy(o),v.update(a,e),a.autoClear=h,a.autoClearColor=f,a.autoClearDepth=u,a.autoClearStencil=g,e.background=b,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bf,Qr(e))}_fromTexture(e,t){if(e.mapping===Cs||e.mapping===ss)this._setSize(e.image.length===0?bf:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$a(e,!1,!1),n=Math.log2(e)-tb;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=$a(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=ob(),this._integrationMaterial=ab();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/zf);for(let r=0;r<=n;r++){let o=_r.lodToRoughness(r,n);if(r>n-ib)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let a=o>0?Math.log2(t)+0.5*Math.log2(6/(kf*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=lb();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function ob(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kf}u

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
	`)}function ab(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zf}},`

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
	`)}function lb(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nb}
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
	`)}function cb(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,g=!1){if(u===null||u===void 0)return null;if(g)return o(u);return r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Zr||g===Kr)if(t.has(u)){let b=t.get(u).texture;return a(b,u.mapping)}else{let b=u.image;if(b&&b.height>0){let v=new Za(b.height);return v.fromEquirectangularTexture(e,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,b=g===Zr||g===Kr,v=g===Cs||g===ss;if(b||v){let p=n.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m){if(i===null)i=new _r(e);return p=b?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture}else if(p!==void 0)return p.texture;else{let M=u.image;if(b&&M&&M.height>0||v&&M&&l(M)){if(i===null)i=new _r(e);return p=b?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",h),p.texture}else return null}}}return u}function a(u,g){if(g===Zr)u.mapping=Cs;else if(g===Kr)u.mapping=ss;return u}function l(u){let g=0,b=6;for(let v=0;v<b;v++)if(u[v]!==void 0)g++;return g===b}function c(u){let g=u.target;g.removeEventListener("dispose",c);let b=t.get(g);if(b!==void 0)t.delete(g),b.dispose()}function h(u){let g=u.target;g.removeEventListener("dispose",h);let b=n.get(g);if(b!==void 0)n.delete(g),b.dispose()}function f(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:f}}function hb(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Si("WebGLRenderer: "+i+" extension not supported.");return s}}}function ub(e,t,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((b)=>delete s[b]);function a(b){l(b.target)}function l(b){if(b.index!==null)t.remove(b.index);for(let p in b.attributes)t.remove(b.attributes[p]);b.removeEventListener("dispose",a),delete s[b.id],o.unregister(b);let v=r.get(b);if(v)t.remove(v),r.delete(b);if(i.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0)delete b._maxInstanceCount;n.memory.geometries--}function c(b,v){if(s[v.id]!==void 0)return v;return v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),n.memory.geometries++,v}function h(b){let v=b.attributes;for(let p in v)t.update(v[p],e.ARRAY_BUFFER)}function f(b){let v=b.index,p=b.attributes.position,m=0;if(p===void 0)return;let M=v!==null?v.count:p.count-1,w=new(p.count>=65535?Ta:wa)(Math.ceil(M/3)*6,1),E=w.array;if(v!==null){let d=v.array;m=v.version;for(let x=0,T=0;x<M;x+=3){let I=d[x+0],C=d[x+1],z=d[x+2];E[T++]=I,E[T++]=C,E[T++]=C,E[T++]=z,E[T++]=z,E[T++]=I}}else{m=p.version;for(let d=0,x=0;d<M;d+=3){let T=d+0,I=d+1,C=d+2;E[x++]=T,E[x++]=I,E[x++]=I,E[x++]=C,E[x++]=C,E[x++]=T}}w.version=m;let A=r.get(b);if(A)t.remove(A);r.set(b,w)}function u(b){let v=r.get(b);if(v){let p=b.index;if(p!==null){if(v.version<p.version)f(b)}}else f(b);return r.get(b)}function g(){for(let b in s){let v=s[b].deref();if(v!==void 0)l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function db(e,t,n){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){e.drawElements(i,u,r,f*o),n.update(u,i,1)}function c(f,u,g){if(g===0)return;e.drawElementsInstanced(i,u,r,f*o,g),n.update(u,i,g)}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,g);let v=0;for(let p=0;p<g;p++)v+=u[p];n.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fb(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function pb(e,t,n){let i=new WeakMap,s=new kt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let T=function(){d.dispose(),i.delete(a),a.removeEventListener("dispose",T)};if(u!==void 0)u.texture.dispose();let g=a.morphAttributes.position!==void 0,b=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],R=0;if(g===!0)R=1;if(b===!0)R=2;if(v===!0)R=3;let w=a.attributes.position.count*R,E=1;if(w>t.maxTextureSize)E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize;let A=new Float32Array(w*E*4*f),d=new Sa(A,w,E,f);d.type=Ti,d.needsUpdate=!0;let x=R*4;for(let I=0;I<f;I++){let C=p[I],z=m[I],O=M[I],V=w*E*4*I;for(let H=0;H<C.count;H++){let ee=H*x;if(g===!0)s.fromBufferAttribute(C,H),A[V+ee+0]=s.x,A[V+ee+1]=s.y,A[V+ee+2]=s.z,A[V+ee+3]=0;if(b===!0)s.fromBufferAttribute(z,H),A[V+ee+4]=s.x,A[V+ee+5]=s.y,A[V+ee+6]=s.z,A[V+ee+7]=0;if(v===!0)s.fromBufferAttribute(O,H),A[V+ee+8]=s.x,A[V+ee+9]=s.y,A[V+ee+10]=s.z,A[V+ee+11]=O.itemSize===4?s.w:1}}u={count:f,texture:d,size:new Ne(w,E)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];let b=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",b),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function mb(e,t,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let g=c.skeleton;if(r.get(g)!==h)g.update(),r.set(g,h)}return u}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var gb={[tc]:"LINEAR_TONE_MAPPING",[nc]:"REINHARD_TONE_MAPPING",[ic]:"CINEON_TONE_MAPPING",[$r]:"ACES_FILMIC_TONE_MAPPING",[rc]:"AGX_TONE_MAPPING",[oc]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};function _b(e,t,n,i,s,r){let o=new Jn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Pn;h.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let f=new ph({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Wt(h,f),g=new Ha(-1,1,1,-1,0,1),b=null,v=null,p=!1,m,M=null,R=[],w=!1,E=performance.now();this.setSize=function(A,d){if(o.setSize(A,d),a!==null)a.setSize(A,d);if(l!==null)l.setSize(A,d);for(let x=0;x<R.length;x++){let T=R[x];if(T.setSize)T.setSize(A,d)}},this.setEffects=function(A){R=A,w=R.length>0&&R[0].isRenderPass===!0;let{width:d,height:x}=o;if(R.length>0&&a===null)a=new Jn(d,x,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(d,x,{type:Ai,depthBuffer:!1,stencilBuffer:!1});let T=s===!0&&R.some((I)=>I.needsDepthTexture===!0);if(T!==(o.depthTexture!==null)){if(T===!0&&c===null){if(c=new as(d,x),r===!0)c.format=Gi,c.type=Ps}o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T}for(let I=0;I<R.length;I++){let C=R[I];if(C.setSize)C.setSize(d,x);if(T&&C.needsDepthTexture===!0&&C.setDepthTexture)C.setDepthTexture(c)}},this.begin=function(A,d){if(p)return!1;if(A.toneMapping===wi&&R.length===0)return!1;if(M=d,d!==null){let{width:x,height:T}=d;if(o.width!==x||o.height!==T)this.setSize(x,T)}if(w===!1)A.setRenderTarget(o);return m=A.toneMapping,A.toneMapping=wi,!0},this.hasRenderPass=function(){return w},this.end=function(A){A.toneMapping=m,p=!0;let d=performance.now(),x=(d-E)/1000;E=d;let T=o,I=a;for(let C=0;C<R.length;C++){let z=R[C];if(z.enabled===!1)continue;if(z.render(A,I,T,x),z.needsSwap!==!1)T=I,I=I===a?l:a}if(b!==A.outputColorSpace||v!==A.toneMapping){if(b=A.outputColorSpace,v=A.toneMapping,f.defines={},bt.getTransfer(b)===Ut)f.defines.SRGB_TRANSFER="";let C=gb[v];if(C)f.defines[C]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,A.setRenderTarget(M),A.render(u,g),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),f.dispose()}}var Gf=new on,Vf=new as(1,1),Hf=new Ia(1),Wf=new Sa,Xf=new sh,qf=new Ca,xf=[],yf=[],vf=new Float32Array(16),Sf=new Float32Array(9),Mf=new Float32Array(4);function xr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=xf[s];if(r===void 0)r=new Float32Array(s),xf[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Qt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function en(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Ka(e,t){let n=yf[t];if(n===void 0)n=new Int32Array(t),yf[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function bb(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function xb(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Qt(n,t))return;e.uniform2fv(this.addr,t),en(n,t)}}function yb(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Qt(n,t))return;e.uniform3fv(this.addr,t),en(n,t)}}function vb(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Qt(n,t))return;e.uniform4fv(this.addr,t),en(n,t)}}function Sb(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Qt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),en(n,t)}else{if(Qt(n,i))return;Mf.set(i),e.uniformMatrix2fv(this.addr,!1,Mf),en(n,i)}}function Mb(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Qt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),en(n,t)}else{if(Qt(n,i))return;Sf.set(i),e.uniformMatrix3fv(this.addr,!1,Sf),en(n,i)}}function wb(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Qt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),en(n,t)}else{if(Qt(n,i))return;vf.set(i),e.uniformMatrix4fv(this.addr,!1,vf),en(n,i)}}function Tb(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Ab(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Qt(n,t))return;e.uniform2iv(this.addr,t),en(n,t)}}function Eb(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Qt(n,t))return;e.uniform3iv(this.addr,t),en(n,t)}}function Rb(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Qt(n,t))return;e.uniform4iv(this.addr,t),en(n,t)}}function Cb(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Pb(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Qt(n,t))return;e.uniform2uiv(this.addr,t),en(n,t)}}function Ib(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Qt(n,t))return;e.uniform3uiv(this.addr,t),en(n,t)}}function Db(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Qt(n,t))return;e.uniform4uiv(this.addr,t),en(n,t)}}function Ja(e){if(e.version===0)e.compareFunction=Zc,e.needsUpdate=!0;return e}function Nb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Ja(Vf);else r=Gf;n.setTexture2D(t||r,s)}function Lb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Xf,s)}function Ub(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Ja(Hf);else r=qf;n.setTextureCube(t||r,s)}function Ob(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Wf,s)}function Fb(e){switch(e){case 5126:return bb;case 35664:return xb;case 35665:return yb;case 35666:return vb;case 35674:return Sb;case 35675:return Mb;case 35676:return wb;case 5124:case 35670:return Tb;case 35667:case 35671:return Ab;case 35668:case 35672:return Eb;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Pb;case 36295:return Ib;case 36296:return Db;case 35678:case 36198:case 36298:case 36306:case 35682:return Nb;case 35679:case 36299:case 36307:return Lb;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Ob}}function Bb(e,t){e.uniform1fv(this.addr,t)}function kb(e,t){let n=xr(t,this.size,2);e.uniform2fv(this.addr,n)}function zb(e,t){let n=xr(t,this.size,3);e.uniform3fv(this.addr,n)}function Gb(e,t){let n=xr(t,this.size,4);e.uniform4fv(this.addr,n)}function Vb(e,t){let n=xr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Hb(e,t){let n=xr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Wb(e,t){let n=xr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Xb(e,t){e.uniform1iv(this.addr,t)}function qb(e,t){e.uniform2iv(this.addr,t)}function Yb(e,t){e.uniform3iv(this.addr,t)}function $b(e,t){e.uniform4iv(this.addr,t)}function Zb(e,t){e.uniform1uiv(this.addr,t)}function Kb(e,t){e.uniform2uiv(this.addr,t)}function Jb(e,t){e.uniform3uiv(this.addr,t)}function jb(e,t){e.uniform4uiv(this.addr,t)}function Qb(e,t,n){let i=this.cache,s=t.length,r=Ka(n,s);if(!Qt(i,r))e.uniform1iv(this.addr,r),en(i,r);let o;if(this.type===e.SAMPLER_2D_SHADOW)o=Ja(Vf);else o=Gf;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function ex(e,t,n){let i=this.cache,s=t.length,r=Ka(n,s);if(!Qt(i,r))e.uniform1iv(this.addr,r),en(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Xf,r[o])}function tx(e,t,n){let i=this.cache,s=t.length,r=Ka(n,s);if(!Qt(i,r))e.uniform1iv(this.addr,r),en(i,r);let o;if(this.type===e.SAMPLER_CUBE_SHADOW)o=Ja(Hf);else o=qf;for(let a=0;a!==s;++a)n.setTextureCube(t[a]||o,r[a])}function nx(e,t,n){let i=this.cache,s=t.length,r=Ka(n,s);if(!Qt(i,r))e.uniform1iv(this.addr,r),en(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||Wf,r[o])}function ix(e){switch(e){case 5126:return Bb;case 35664:return kb;case 35665:return zb;case 35666:return Gb;case 35674:return Vb;case 35675:return Hb;case 35676:return Wb;case 5124:case 35670:return Xb;case 35667:case 35671:return qb;case 35668:case 35672:return Yb;case 35669:case 35673:return $b;case 5125:return Zb;case 36294:return Kb;case 36295:return Jb;case 36296:return jb;case 35678:case 36198:case 36298:case 36306:case 35682:return Qb;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}}class Yf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fb(t.type)}}class $f{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ix(t.type)}}class Zf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var Dh=/(\w+)(\])?(\[|\.)?/g;function wf(e,t){e.seq.push(t),e.map[t.id]=t}function sx(e,t,n){let i=e.name,s=i.length;Dh.lastIndex=0;while(!0){let r=Dh.exec(i),o=Dh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){wf(n,c===void 0?new Yf(a,e,t):new $f(a,e,t));break}else{let f=n.map[a];if(f===void 0)f=new Zf(a),wf(n,f);n=f}}}class lo{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);sx(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Tf(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var rx=37297,ox=0;function ax(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Af=new rt;function lx(e){bt._getMatrix(Af,bt.workingColorSpace,e);let t=`mat3( ${Af.elements.map((n)=>n.toFixed(4))} )`;switch(bt.getTransfer(e)){case qc:return[t,"LinearTransferOETF"];case Ut:return[t,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ef(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+ax(e.getShaderSource(t),a)}else return r}function cx(e,t){let n=lx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hx={[tc]:"Linear",[nc]:"Reinhard",[ic]:"Cineon",[$r]:"ACESFilmic",[rc]:"AgX",[oc]:"Neutral",[sc]:"Custom"};function ux(e,t){let n=hx[t];if(n===void 0)return Qe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ya=new D;function dx(){bt.getLuminanceCoefficients(Ya);let e=Ya.x.toFixed(4),t=Ya.y.toFixed(4),n=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function fx(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function px(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function mx(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;if(r.type===e.FLOAT_MAT2)a=2;if(r.type===e.FLOAT_MAT3)a=3;if(r.type===e.FLOAT_MAT4)a=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function ao(e){return e!==""}function Rf(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(e){return e.replace(gx,_x)}function _x(e,t){let n=dt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lh(n)}var bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(e){return e.replace(bx,xx)}function xx(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function If(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var yx={[qr]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function vx(e){return yx[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sx={[ss]:"ENVMAP_MODE_REFRACTION"};function Mx(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Sx[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wx={[Ud]:"ENVMAP_BLENDING_MULTIPLY",[Od]:"ENVMAP_BLENDING_MIX",[Fd]:"ENVMAP_BLENDING_ADD"};function Tx(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return wx[e.combine]||"ENVMAP_BLENDING_NONE"}function Ax(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=vx(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Mx(n),f=Tx(n),u=fx(n),g=px(r),b=s.createProgram(),v,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ao).join(`
`),v.length>0)v+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ao).join(`
`),p.length>0)p+=`
`}else v=[If(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),p=[If(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==wi?"#define TONE_MAPPING":"",n.toneMapping!==wi?dt.tonemapping_pars_fragment:"",n.toneMapping!==wi?ux("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,cx("linearToOutputTexel",n.outputColorSpace),dx(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ao).join(`
`);if(o=Lh(o),o=Rf(o,n),o=Cf(o,n),a=Lh(a),a=Rf(a,n),a=Cf(a,n),o=Pf(o),a=Pf(a),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",n.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let M=m+v+o,R=m+p+a,w=Tf(s,s.VERTEX_SHADER,M),E=Tf(s,s.FRAGMENT_SHADER,R);if(s.attachShader(b,w),s.attachShader(b,E),n.index0AttributeName!==void 0)s.bindAttribLocation(b,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(b,0,"position");s.linkProgram(b);function A(I){if(e.debug.checkShaderErrors){let C=s.getProgramInfoLog(b)||"",z=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(E)||"",V=C.trim(),H=z.trim(),ee=O.trim(),G=!0,se=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,b,w,E);else{let q=Ef(s,w,"vertex"),K=Ef(s,E,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+q+`
`+K)}else if(V!=="")Qe("WebGLProgram: Program Info Log:",V);else if(H===""||ee==="")se=!1;if(se)I.diagnostics={runnable:G,programLog:V,vertexShader:{log:H,prefix:v},fragmentShader:{log:ee,prefix:p}}}s.deleteShader(w),s.deleteShader(E),d=new lo(s,b),x=mx(s,b)}let d;this.getUniforms=function(){if(d===void 0)A(this);return d};let x;this.getAttributes=function(){if(x===void 0)A(this);return x};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=s.getProgramParameter(b,rx);return T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ox++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=E,this}var Ex=0;class Kf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Jf(e),t.set(e,n);return n}}class Jf{constructor(e){this.id=Ex++,this.code=e,this.usedTimes=0}}function Rx(e){return e===Ds||e===ya||e===va}function Cx(e,t,n,i,s,r){let o=new Ma,a=new Kf,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){if(l.add(d),d===0)return"uv";return`uv${d}`}function b(d,x,T,I,C,z){let O=I.fog,V=C.geometry,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?I.environment:null,ee=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,G=t.get(d.envMap||H,ee),se=u[d.type],q=i.precision;if(d.precision!==null){if(q=i.getMaxPrecision(d.precision),q!==d.precision)Qe("WebGLProgram.getParameters:",d.precision,"not supported, using",q,"instead.")}let K=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_e=K!==void 0?K.length:0,B=0;if(V.morphAttributes.position!==void 0)B=1;if(V.morphAttributes.normal!==void 0)B=2;if(V.morphAttributes.color!==void 0)B=3;let N,j,U,X;if(se){let Ee=Ci[se];N=Ee.vertexShader,j=Ee.fragmentShader}else{N=d.vertexShader,j=d.fragmentShader;let Ee=a.getVertexShaderStage(d),ft=a.getFragmentShaderStage(d);a.update(d,Ee,ft),U=Ee.id,X=ft.id}let Q=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),de=C.isInstancedMesh===!0,ge=C.isBatchedMesh===!0,fe=!!d.map,Ie=!!d.matcap,Ve=!!G,Je=Ve&&G.isPMREMTexture===!0,gt=!!d.aoMap,Ct=!!d.lightMap,Oe=!!d.bumpMap&&d.wireframe===!1,nt=!!d.normalMap,Tt=!!d.displacementMap,Dt=!!d.emissiveMap,qt=!!d.metalnessMap,pn=!!d.roughnessMap,k=d.anisotropy>0,sn=d.clearcoat>0,vt=d.diffuseRoughness>0,Ht=d.dispersion>0,ve=d.retroreflectivity>0,xt=d.iridescence>0,je=d.sheen>0,st=d.transmission>0,F=k&&!!d.anisotropyMap,S=sn&&!!d.clearcoatMap,_=sn&&!!d.clearcoatNormalMap,W=sn&&!!d.clearcoatRoughnessMap,ce=vt&&!!d.diffuseRoughnessMap,ae=xt&&!!d.iridescenceMap,pe=xt&&!!d.iridescenceThicknessMap,Se=je&&!!d.sheenColorMap,ne=je&&!!d.sheenRoughnessMap,oe=!!d.specularMap,xe=!!d.specularColorMap,qe=!!d.specularIntensityMap,P=st&&!!d.transmissionMap,ie=st&&!!d.thicknessMap,he=!!d.gradientMap,me=!!d.alphaMap,Ae=d.alphaTest>0,Ce=!!d.alphaHash,Le=!!d.extensions,be=wi;if(d.toneMapped){if(Q===null||Q.isXRRenderTarget===!0)be=e.toneMapping}let lt=Je?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ze={shaderID:se,shaderType:d.type,shaderName:d.name,vertexShader:N,fragmentShader:j,defines:d.defines,customVertexShaderID:U,customFragmentShaderID:X,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:q,batching:ge,batchingColor:ge&&C._colorsTexture!==null,instancing:de,instancingColor:de&&C.instanceColor!==null,instancingMorph:de&&C.morphTexture!==null,outputColorSpace:Q===null?e.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:fe,matcap:Ie,envMap:Ve,envMapMode:Ve&&G.mapping,envMapPMREM:Je,envMapMaxLod:Je?lt.length-1:null,envMapSize:Je?lt[0].width:null,aoMap:gt,lightMap:Ct,bumpMap:Oe,normalMap:nt,displacementMap:Tt,emissiveMap:Dt,normalMapObjectSpace:nt&&d.normalMapType===$d,normalMapTangentSpace:nt&&d.normalMapType===Wc,packedNormalMap:nt&&d.normalMapType===Wc&&Rx(d.normalMap.format),metalnessMap:qt,roughnessMap:pn,anisotropy:k,anisotropyMap:F,clearcoat:sn,clearcoatMap:S,clearcoatNormalMap:_,clearcoatRoughnessMap:W,diffuseRoughness:vt,diffuseRoughnessMap:ce,dispersion:Ht,retroreflection:ve,iridescence:xt,iridescenceMap:ae,iridescenceThicknessMap:pe,sheen:je,sheenColorMap:Se,sheenRoughnessMap:ne,specularMap:oe,specularColorMap:xe,specularIntensityMap:qe,transmission:st,transmissionMap:P,thicknessMap:ie,gradientMap:he,opaque:d.transparent===!1&&d.blending===Yr&&d.alphaToCoverage===!1,alphaMap:me,alphaTest:Ae,alphaHash:Ce,combine:d.combine,mapUv:fe&&g(d.map.channel),aoMapUv:gt&&g(d.aoMap.channel),lightMapUv:Ct&&g(d.lightMap.channel),bumpMapUv:Oe&&g(d.bumpMap.channel),normalMapUv:nt&&g(d.normalMap.channel),displacementMapUv:Tt&&g(d.displacementMap.channel),emissiveMapUv:Dt&&g(d.emissiveMap.channel),metalnessMapUv:qt&&g(d.metalnessMap.channel),roughnessMapUv:pn&&g(d.roughnessMap.channel),anisotropyMapUv:F&&g(d.anisotropyMap.channel),clearcoatMapUv:S&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:_&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:ne&&g(d.sheenRoughnessMap.channel),specularMapUv:oe&&g(d.specularMap.channel),specularColorMapUv:xe&&g(d.specularColorMap.channel),specularIntensityMapUv:qe&&g(d.specularIntensityMap.channel),transmissionMapUv:P&&g(d.transmissionMap.channel),thicknessMapUv:ie&&g(d.thicknessMap.channel),alphaMapUv:me&&g(d.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(nt||k),vertexNormals:!!V.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!V.attributes.uv&&(fe||me),fog:!!O,useFog:d.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||V.attributes.normal===void 0&&nt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:re,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:B,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter((Ee)=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:e.shadowMap.enabled&&T.length>0,shadowMapType:e.shadowMap.type,toneMapping:be,decodeVideoTexture:fe&&d.map.isVideoTexture===!0&&bt.getTransfer(d.map.colorSpace)===Ut,decodeVideoTextureEmissive:Dt&&d.emissiveMap.isVideoTexture===!0&&bt.getTransfer(d.emissiveMap.colorSpace)===Ut,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===hi,flipSided:d.side===yn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Le&&d.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&d.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function v(d){let x=[];if(d.shaderID)x.push(d.shaderID);else x.push(d.customVertexShaderID),x.push(d.customFragmentShaderID);if(d.defines!==void 0)for(let T in d.defines)x.push(T),x.push(d.defines[T]);if(d.isRawShaderMaterial===!1)p(x,d),m(x,d);return x.push(d.customProgramCacheKey),x.join()}function p(d,x){d.push(x.precision),d.push(x.outputColorSpace),d.push(x.envMapMode),d.push(x.envMapPMREM),d.push(x.envMapMaxLod),d.push(x.envMapSize),d.push(x.mapUv),d.push(x.alphaMapUv),d.push(x.lightMapUv),d.push(x.aoMapUv),d.push(x.bumpMapUv),d.push(x.normalMapUv),d.push(x.displacementMapUv),d.push(x.emissiveMapUv),d.push(x.metalnessMapUv),d.push(x.roughnessMapUv),d.push(x.anisotropyMapUv),d.push(x.clearcoatMapUv),d.push(x.clearcoatNormalMapUv),d.push(x.clearcoatRoughnessMapUv),d.push(x.diffuseRoughnessMapUv),d.push(x.iridescenceMapUv),d.push(x.iridescenceThicknessMapUv),d.push(x.sheenColorMapUv),d.push(x.sheenRoughnessMapUv),d.push(x.specularMapUv),d.push(x.specularColorMapUv),d.push(x.specularIntensityMapUv),d.push(x.transmissionMapUv),d.push(x.thicknessMapUv),d.push(x.combine),d.push(x.fogExp2),d.push(x.sizeAttenuation),d.push(x.morphTargetsCount),d.push(x.numSunLights),d.push(x.numDirLights),d.push(x.numPointLights),d.push(x.numSpotLights),d.push(x.numSpotLightMaps),d.push(x.numHemiLights),d.push(x.numRectAreaLights),d.push(x.numSunLightShadows),d.push(x.numDirLightShadows),d.push(x.numPointLightShadows),d.push(x.numSpotLightShadows),d.push(x.numSpotLightShadowsWithMaps),d.push(x.numLightProbeGrids),d.push(x.shadowMapType),d.push(x.toneMapping),d.push(x.numClippingPlanes),d.push(x.numClipIntersection),d.push(x.depthPacking)}function m(d,x){if(o.disableAll(),x.instancing)o.enable(0);if(x.instancingColor)o.enable(1);if(x.instancingMorph)o.enable(2);if(x.matcap)o.enable(3);if(x.envMap)o.enable(4);if(x.normalMapObjectSpace)o.enable(5);if(x.normalMapTangentSpace)o.enable(6);if(x.clearcoat)o.enable(7);if(x.iridescence)o.enable(8);if(x.alphaTest)o.enable(9);if(x.vertexColors)o.enable(10);if(x.vertexAlphas)o.enable(11);if(x.vertexUv1s)o.enable(12);if(x.vertexUv2s)o.enable(13);if(x.vertexUv3s)o.enable(14);if(x.vertexTangents)o.enable(15);if(x.anisotropy)o.enable(16);if(x.alphaHash)o.enable(17);if(x.batching)o.enable(18);if(x.dispersion)o.enable(19);if(x.retroreflection)o.enable(24);if(x.diffuseRoughness)o.enable(25);if(x.batchingColor)o.enable(20);if(x.gradientMap)o.enable(21);if(x.packedNormalMap)o.enable(22);if(x.vertexNormals)o.enable(23);if(d.push(o.mask),o.disableAll(),x.fog)o.enable(0);if(x.useFog)o.enable(1);if(x.flatShading)o.enable(2);if(x.logarithmicDepthBuffer)o.enable(3);if(x.reversedDepthBuffer)o.enable(4);if(x.skinning)o.enable(5);if(x.morphTargets)o.enable(6);if(x.morphNormals)o.enable(7);if(x.morphColors)o.enable(8);if(x.premultipliedAlpha)o.enable(9);if(x.shadowMapEnabled)o.enable(10);if(x.doubleSided)o.enable(11);if(x.flipSided)o.enable(12);if(x.useDepthPacking)o.enable(13);if(x.dithering)o.enable(14);if(x.transmission)o.enable(15);if(x.sheen)o.enable(16);if(x.opaque)o.enable(17);if(x.pointsUvs)o.enable(18);if(x.decodeVideoTexture)o.enable(19);if(x.decodeVideoTextureEmissive)o.enable(20);if(x.alphaToCoverage)o.enable(21);if(x.numLightProbeGrids>0)o.enable(22);if(x.hasPositionAttribute)o.enable(23);d.push(o.mask)}function M(d){let x=u[d.type],T;if(x){let I=Ci[x];T=lf.clone(I.uniforms)}else T=d.uniforms;return T}function R(d,x){let T=h.get(x);if(T!==void 0)++T.usedTimes;else T=new Ax(e,x,d,s),c.push(T),h.set(x,T);return T}function w(d){if(--d.usedTimes===0){let x=c.indexOf(d);c[x]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function E(d){a.remove(d)}function A(){a.dispose()}return{getParameters:b,getProgramCacheKey:v,getUniforms:M,acquireProgram:R,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:A}}function Px(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Ix(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Df(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Nf(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u){let g=0;if(u.isInstancedMesh)g+=2;if(u.isSkinnedMesh)g+=1;return g}function a(u,g,b,v,p,m){let M=e[t];if(M===void 0)M={id:u.id,object:u,geometry:g,material:b,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:m},e[t]=M;else M.id=u.id,M.object=u,M.geometry=g,M.material=b,M.materialVariant=o(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=p,M.group=m;return t++,M}function l(u,g,b,v,p,m,M){if(M.reversedDepth===!0)p=-p;let R=a(u,g,b,v,p,m);if(b.transmission>0)i.push(R);else if(b.transparent===!0)s.push(R);else n.push(R)}function c(u,g,b,v,p,m){let M=a(u,g,b,v,p,m);if(b.transmission>0)i.unshift(M);else if(b.transparent===!0)s.unshift(M);else n.unshift(M)}function h(u,g){if(n.length>1)n.sort(u||Ix);if(i.length>1)i.sort(g||Df);if(s.length>1)s.sort(g||Df)}function f(){for(let u=t,g=e.length;u<g;u++){let b=e[u];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Dx(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new Nf,e.set(i,[o]);else if(s>=r.length)o=new Nf,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Nx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new D,color:new ut};break;case"SpotLight":n={position:new D,direction:new D,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new ut,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":n={color:new ut,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=n,n}}}function Lx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Ux=0;function Ox(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Fx(e){let t=new Nx,n=Lx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new It,o=new It;function a(c){let h=0,f=0,u=0,g=0,b=0,v=0,p=0,m=0,M=0,R=0,w=0,E=0,A=0,d=0,x=0,T=0;c.sort(Ox);for(let C=0,z=c.length;C<z;C++){let O=c[C],{color:V,intensity:H,distance:ee}=O,G=null;if(O.shadow&&O.shadow.map)if(O.shadow.map.texture.format===Ds)G=O.shadow.map.texture;else G=O.shadow.map.depthTexture||O.shadow.map.texture;if(O.isAmbientLight)h+=V.r*H,f+=V.g*H,u+=V.b*H;else if(O.isSunLight){let se=t.get(O);if(se.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let q=O.shadow,K=n.get(O);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[b]=K,i.sunShadowMap[b]=G;let _e=q.getViewportCount();for(let B=0;B<_e;B++)i.sunShadowMatrix[v+B]=q.getMatrix(B),i.sunShadowCascade[v+B]=q._cascadeData[B];v+=_e,b++}i.sun[g]=se,g++}else if(O.isDirectionalLight){let se=t.get(O);if(se.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let q=O.shadow,K=n.get(O);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,i.directionalShadow[p]=K,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=O.shadow.matrix,E++}i.directional[p]=se,p++}else if(O.isSpotLight){let se=t.get(O);se.position.setFromMatrixPosition(O.matrixWorld),se.color.copy(V).multiplyScalar(H),se.distance=ee,se.coneCos=Math.cos(O.angle),se.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),se.decay=O.decay,i.spot[M]=se;let q=O.shadow;if(O.map){if(i.spotLightMap[x]=O.map,x++,q.updateMatrices(O),O.castShadow)T++}if(i.spotLightMatrix[M]=q.matrix,O.castShadow){let K=n.get(O);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,i.spotShadow[M]=K,i.spotShadowMap[M]=G,d++}M++}else if(O.isRectAreaLight){let se=t.get(O);se.color.copy(V).multiplyScalar(H),se.halfWidth.set(O.width*0.5,0,0),se.halfHeight.set(0,O.height*0.5,0),i.rectArea[R]=se,R++}else if(O.isPointLight){let se=t.get(O);if(se.color.copy(O.color).multiplyScalar(O.intensity),se.distance=O.distance,se.decay=O.decay,O.castShadow){let q=O.shadow,K=n.get(O);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,K.shadowCameraNear=q.camera.near,K.shadowCameraFar=q.camera.far,i.pointShadow[m]=K,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=O.shadow.matrix,A++}i.point[m]=se,m++}else if(O.isHemisphereLight){let se=t.get(O);se.skyColor.copy(O.color).multiplyScalar(H),se.groundColor.copy(O.groundColor).multiplyScalar(H),i.hemi[w]=se,w++}}if(R>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2;else i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;if(I.sunLength!==g||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==M||I.rectAreaLength!==R||I.hemiLength!==w||I.numSunShadows!==b||I.numDirectionalShadows!==E||I.numPointShadows!==A||I.numSpotShadows!==d||I.numSpotMaps!==x)i.sun.length=g,i.directional.length=p,i.spot.length=M,i.rectArea.length=R,i.point.length=m,i.hemi.length=w,i.sunShadow.length=b,i.sunShadowMap.length=b,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+x-T,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=T,I.sunLength=g,I.directionalLength=p,I.pointLength=m,I.spotLength=M,I.rectAreaLength=R,I.hemiLength=w,I.numSunShadows=b,I.numDirectionalShadows=E,I.numPointShadows=A,I.numSpotShadows=d,I.numSpotMaps=x,i.version=Ux++}function l(c,h){let f=0,u=0,g=0,b=0,v=0,p=0,m=h.matrixWorldInverse;for(let M=0,R=c.length;M<R;M++){let w=c[M];if(w.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(m),f++}else if(w.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(w.isSpotLight){let E=i.spot[b];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),b++}else if(w.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(w.width*0.5,0,0),E.halfHeight.set(0,w.height*0.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let E=i.point[g];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),g++}else if(w.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Lf(e){let t=new Fx(e),n=[],i=[],s=[];function r(f){h.camera=f,n.length=0,i.length=0,s.length=0}function o(f){if(f.isLightProbeGrid)s.push(f);else n.push(f)}function a(f){i.push(f)}function l(){t.setup(n),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(n,f)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Bx(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;if(o===void 0)a=new Lf(e),t.set(s,[a]);else if(r>=o.length)a=new Lf(e),o.push(a);else a=o[r];return a}function i(){t=new WeakMap}return{get:n,dispose:i}}var kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zx=`uniform sampler2D shadow_pass;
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
}`,Gx=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Vx=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Uf=new It,oo=new D,Nh=new D;function Hx(e,t,n){let i=new Es,s=new Ne,r=new Ne,o=new kt,a=new mh,l=new gh,c={},h=n.maxTextureSize,f={[dr]:yn,[yn]:dr,[hi]:hi},u=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:kx,fragmentShader:zx}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let b=new Pn;b.setAttribute("position",new Mi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let v=new Wt(b,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let m=this.type;this.render=function(A,d,x){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(A.length===0)return;if(this.type===fa)Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qr;let T=e.getRenderTarget(),I=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),z=e.state;if(z.setBlending(Rs),z.buffers.depth.getReversed()===!0)z.buffers.color.setClear(0,0,0,0);else z.buffers.color.setClear(1,1,1,1);z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=m!==this.type;if(O)d.traverse(function(V){if(V.material)if(Array.isArray(V.material))V.material.forEach((H)=>H.needsUpdate=!0);else V.material.needsUpdate=!0});for(let V=0,H=A.length;V<H;V++){let ee=A[V],G=ee.shadow;if(G===void 0){Qe("WebGLShadowMap:",ee,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let se=G.getFrameExtents();if(s.multiply(se),r.copy(G.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/se.x),s.x=r.x*se.x,G.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/se.y),s.y=r.y*se.y,G.mapSize.y=r.y}let q=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||O===!0){if(G.map!==null){if(G.map.depthTexture!==null)G.map.depthTexture.dispose(),G.map.depthTexture=null;G.map.dispose()}if(this.type===ur){if(ee.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Jn(s.x,s.y,{format:Ds,type:Ai,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),G.map.texture.name=ee.name+".shadowMap",G.map.depthTexture=new as(s.x,s.y,Ti),G.map.depthTexture.name=ee.name+".shadowMapDepth",G.map.depthTexture.format=Is,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Fn,G.map.depthTexture.magFilter=Fn}else{if(ee.isPointLight)G.map=new Za(s.x),G.map.depthTexture=new Ia(s.x,rs);else G.map=new Jn(s.x,s.y),G.map.depthTexture=new as(s.x,s.y,rs);if(G.map.depthTexture.name=ee.name+".shadowMap",G.map.depthTexture.format=Is,this.type===qr)G.map.depthTexture.compareFunction=q?$c:Yc,G.map.depthTexture.minFilter=Kn,G.map.depthTexture.magFilter=Kn;else G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Fn,G.map.depthTexture.magFilter=Fn}G.camera.updateProjectionMatrix()}if(G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y))G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();if(ee.isPointLight!==!0)G.updateMatrices(ee,x);let _e=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:x.layers;for(let B=0;B<K;B++){let N=G.getCamera(B);if(ee.isPointLight){let{camera:j,matrix:U}=G,X=ee.distance||j.far;if(X!==j.far)j.far=X,j.updateProjectionMatrix();oo.setFromMatrixPosition(ee.matrixWorld),j.position.copy(oo),Nh.copy(j.position),Nh.add(Gx[B]),j.up.copy(Vx[B]),j.lookAt(Nh),j.updateMatrixWorld(),U.makeTranslation(-oo.x,-oo.y,-oo.z),Uf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Uf,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,B),e.clear();else{if(B===0)e.setRenderTarget(G.map),e.clear();let j=G.getViewport(B);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),z.viewport(o)}i=G.getFrustum(B),w(d,x,N,ee,_e,this.type)}if(G.isPointLightShadow!==!0&&this.type===ur)M(G,x);G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,e.setRenderTarget(T,I,C)};function M(A,d){let x=t.update(v);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Jn(s.x,s.y,{format:Ds,type:Ai});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(d,null,x,u,v,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(d,null,x,g,v,null)}function R(A,d,x,T){let I=null,C=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)I=C;else if(I=x.isPointLight===!0?l:a,e.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let z=I.uuid,O=d.uuid,V=c[z];if(V===void 0)V={},c[z]=V;let H=V[O];if(H===void 0)H=I.clone(),V[O]=H,d.addEventListener("dispose",E);I=H}if(I.visible=d.visible,I.wireframe=d.wireframe,T===ur)I.side=d.shadowSide!==null?d.shadowSide:d.side;else I.side=d.shadowSide!==null?d.shadowSide:f[d.side];if(I.alphaMap=d.alphaMap,I.alphaTest=d.alphaToCoverage===!0?0.5:d.alphaTest,I.map=d.map,I.clipShadows=d.clipShadows,I.clippingPlanes=d.clippingPlanes,I.clipIntersection=d.clipIntersection,I.displacementMap=d.displacementMap,I.displacementScale=d.displacementScale,I.displacementBias=d.displacementBias,I.wireframeLinewidth=d.wireframeLinewidth,I.linewidth=d.linewidth,x.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let z=e.properties.get(I);z.light=x}return I}function w(A,d,x,T,I,C){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&C===ur)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);let V=t.update(A),H=A.material;if(Array.isArray(H)){let ee=V.groups;for(let G=0,se=ee.length;G<se;G++){let q=ee[G],K=H[q.materialIndex];if(K&&K.visible){let _e=R(A,K,T,C);A.onBeforeShadow(e,A,d,x,V,_e,q),e.renderBufferDirect(x,null,V,_e,A,q),A.onAfterShadow(e,A,d,x,V,_e,q)}}}else if(H.visible){let ee=R(A,H,T,C);A.onBeforeShadow(e,A,d,x,V,ee,null),e.renderBufferDirect(x,null,V,ee,A,null),A.onAfterShadow(e,A,d,x,V,ee,null)}}}let O=A.children;for(let V=0,H=O.length;V<H;V++)w(O[V],d,x,T,I,C)}function E(A){A.target.removeEventListener("dispose",E);for(let x in c){let T=c[x],I=A.target.uuid;if(I in T)T[I].dispose(),delete T[I]}}}function Wx(e,t){function n(){let P=!1,ie=new kt,he=null,me=new kt(0,0,0,0);return{setMask:function(Ae){if(he!==Ae&&!P)e.colorMask(Ae,Ae,Ae,Ae),he=Ae},setLocked:function(Ae){P=Ae},setClear:function(Ae,Ce,Le,be,lt){if(lt===!0)Ae*=be,Ce*=be,Le*=be;if(ie.set(Ae,Ce,Le,be),me.equals(ie)===!1)e.clearColor(Ae,Ce,Le,be),me.copy(ie)},reset:function(){P=!1,he=null,me.set(-1,0,0,0)}}}function i(){let P=!1,ie=!1,he=null,me=null,Ae=null;return{setReversed:function(Ce){if(ie!==Ce){let Le=t.get("EXT_clip_control");if(Ce)Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT);else Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);ie=Ce;let be=Ae;Ae=null,this.setClear(be)}},getReversed:function(){return ie},setTest:function(Ce){if(Ce)re(e.DEPTH_TEST);else de(e.DEPTH_TEST)},setMask:function(Ce){if(he!==Ce&&!P)e.depthMask(Ce),he=Ce},setFunc:function(Ce){if(ie)Ce=sf[Ce];if(me!==Ce){switch(Ce){case Rd:e.depthFunc(e.NEVER);break;case Cd:e.depthFunc(e.ALWAYS);break;case Pd:e.depthFunc(e.LESS);break;case ec:e.depthFunc(e.LEQUAL);break;case Id:e.depthFunc(e.EQUAL);break;case Dd:e.depthFunc(e.GEQUAL);break;case Nd:e.depthFunc(e.GREATER);break;case Ld:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}me=Ce}},setLocked:function(Ce){P=Ce},setClear:function(Ce){if(Ae!==Ce){if(Ae=Ce,ie)Ce=1-Ce;e.clearDepth(Ce)}},reset:function(){P=!1,he=null,me=null,Ae=null,ie=!1}}}function s(){let P=!1,ie=null,he=null,me=null,Ae=null,Ce=null,Le=null,be=null,lt=null;return{setTest:function(ze){if(!P)if(ze)re(e.STENCIL_TEST);else de(e.STENCIL_TEST)},setMask:function(ze){if(ie!==ze&&!P)e.stencilMask(ze),ie=ze},setFunc:function(ze,Ee,ft){if(he!==ze||me!==Ee||Ae!==ft)e.stencilFunc(ze,Ee,ft),he=ze,me=Ee,Ae=ft},setOp:function(ze,Ee,ft){if(Ce!==ze||Le!==Ee||be!==ft)e.stencilOp(ze,Ee,ft),Ce=ze,Le=Ee,be=ft},setLocked:function(ze){P=ze},setClear:function(ze){if(lt!==ze)e.clearStencil(ze),lt=ze},reset:function(){P=!1,ie=null,he=null,me=null,Ae=null,Ce=null,Le=null,be=null,lt=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},g=new WeakMap,b=[],v=null,p=!1,m=null,M=null,R=null,w=null,E=null,A=null,d=null,x=new ut(0,0,0),T=0,I=!1,C=null,z=null,O=null,V=null,H=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,se=0,q=e.getParameter(e.VERSION);if(q.indexOf("WebGL")!==-1)se=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=se>=1;else if(q.indexOf("OpenGL ES")!==-1)se=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=se>=2;let K=null,_e={},B=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),j=new kt().fromArray(B),U=new kt().fromArray(N);function X(P,ie,he,me){let Ae=new Uint8Array(4),Ce=e.createTexture();e.bindTexture(P,Ce),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Le=0;Le<he;Le++)if(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)e.texImage3D(ie,0,e.RGBA,1,1,me,0,e.RGBA,e.UNSIGNED_BYTE,Ae);else e.texImage2D(ie+Le,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ae);return Ce}let Q={};Q[e.TEXTURE_2D]=X(e.TEXTURE_2D,e.TEXTURE_2D,1),Q[e.TEXTURE_CUBE_MAP]=X(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[e.TEXTURE_2D_ARRAY]=X(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Q[e.TEXTURE_3D]=X(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(e.DEPTH_TEST),o.setFunc(ec),nt(!1),Tt(Kl),re(e.CULL_FACE),Ct(Rs);function re(P){if(h[P]!==!0)e.enable(P),h[P]=!0}function de(P){if(h[P]!==!1)e.disable(P),h[P]=!1}function ge(P,ie){if(P===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===ie&&u[e.READ_FRAMEBUFFER]===ie)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,ie),u[e.DRAW_FRAMEBUFFER]=ie,u[e.READ_FRAMEBUFFER]=ie,!0}if(u[P]===ie)return!1;return e.bindFramebuffer(P,ie),u[P]=ie,!0}function fe(P){if(P===e.FRAMEBUFFER)P=e.DRAW_FRAMEBUFFER;return u[P]||null}function Ie(P,ie){let he=b,me=!1;if(P){if(he=g.get(ie),he===void 0)he=[],g.set(ie,he);let Ae=P.textures;if(he.length!==Ae.length||he[0]!==e.COLOR_ATTACHMENT0){for(let Ce=0,Le=Ae.length;Ce<Le;Ce++)he[Ce]=e.COLOR_ATTACHMENT0+Ce;he.length=Ae.length,me=!0}}else if(he[0]!==e.BACK)he[0]=e.BACK,me=!0;if(me)e.drawBuffers(he)}function Ve(P){if(v!==P)return e.useProgram(P),v=P,!0;return!1}let Je={[fr]:e.FUNC_ADD,[cd]:e.FUNC_SUBTRACT,[hd]:e.FUNC_REVERSE_SUBTRACT};Je[ud]=e.MIN,Je[dd]=e.MAX;let gt={[fd]:e.ZERO,[pd]:e.ONE,[md]:e.SRC_COLOR,[_d]:e.SRC_ALPHA,[Md]:e.SRC_ALPHA_SATURATE,[vd]:e.DST_COLOR,[xd]:e.DST_ALPHA,[gd]:e.ONE_MINUS_SRC_COLOR,[bd]:e.ONE_MINUS_SRC_ALPHA,[Sd]:e.ONE_MINUS_DST_COLOR,[yd]:e.ONE_MINUS_DST_ALPHA,[wd]:e.CONSTANT_COLOR,[Td]:e.ONE_MINUS_CONSTANT_COLOR,[Ad]:e.CONSTANT_ALPHA,[Ed]:e.ONE_MINUS_CONSTANT_ALPHA};function Ct(P,ie,he,me,Ae,Ce,Le,be,lt,ze){if(P===Rs){if(p===!0)de(e.BLEND),p=!1;return}if(p===!1)re(e.BLEND),p=!0;if(P!==ld){if(P!==m||ze!==I){if(M!==fr||E!==fr)e.blendEquation(e.FUNC_ADD),M=fr,E=fr;if(ze)switch(P){case Yr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Jl:e.blendFunc(e.ONE,e.ONE);break;case jl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ql:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:et("WebGLState: Invalid blending: ",P);break}else switch(P){case Yr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Jl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case jl:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",P);break}R=null,w=null,A=null,d=null,x.set(0,0,0),T=0,m=P,I=ze}return}if(Ae=Ae||ie,Ce=Ce||he,Le=Le||me,ie!==M||Ae!==E)e.blendEquationSeparate(Je[ie],Je[Ae]),M=ie,E=Ae;if(he!==R||me!==w||Ce!==A||Le!==d)e.blendFuncSeparate(gt[he],gt[me],gt[Ce],gt[Le]),R=he,w=me,A=Ce,d=Le;if(be.equals(x)===!1||lt!==T)e.blendColor(be.r,be.g,be.b,lt),x.copy(be),T=lt;m=P,I=!1}function Oe(P,ie){P.side===hi?de(e.CULL_FACE):re(e.CULL_FACE);let he=P.side===yn;if(ie)he=!he;nt(he),P.blending===Yr&&P.transparent===!1?Ct(Rs):Ct(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let me=P.stencilWrite;if(a.setTest(me),me)a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);qt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function nt(P){if(C!==P){if(P)e.frontFace(e.CW);else e.frontFace(e.CCW);C=P}}function Tt(P){if(P!==od){if(re(e.CULL_FACE),P!==z)if(P===Kl)e.cullFace(e.BACK);else if(P===ad)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else de(e.CULL_FACE);z=P}function Dt(P){if(P!==O){if(G)e.lineWidth(P);O=P}}function qt(P,ie,he){if(P){if(re(e.POLYGON_OFFSET_FILL),V!==ie||H!==he){if(V=ie,H=he,o.getReversed())ie=-ie,he=-he;e.polygonOffset(ie,he)}}else de(e.POLYGON_OFFSET_FILL)}function pn(P){if(P)re(e.SCISSOR_TEST);else de(e.SCISSOR_TEST)}function k(P){if(P===void 0)P=e.TEXTURE0+ee-1;if(K!==P)e.activeTexture(P),K=P}function sn(P,ie,he){if(he===void 0)if(K===null)he=e.TEXTURE0+ee-1;else he=K;let me=_e[he];if(me===void 0)me={type:void 0,texture:void 0},_e[he]=me;if(me.type!==P||me.texture!==ie){if(K!==he)e.activeTexture(he),K=he;e.bindTexture(P,ie||Q[P]),me.type=P,me.texture=ie}}function vt(){let P=_e[K];if(P!==void 0&&P.type!==void 0)e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function Ht(){try{e.compressedTexImage2D(...arguments)}catch(P){et("WebGLState:",P)}}function ve(){try{e.compressedTexImage3D(...arguments)}catch(P){et("WebGLState:",P)}}function xt(){try{e.texSubImage2D(...arguments)}catch(P){et("WebGLState:",P)}}function je(){try{e.texSubImage3D(...arguments)}catch(P){et("WebGLState:",P)}}function st(){try{e.compressedTexSubImage2D(...arguments)}catch(P){et("WebGLState:",P)}}function F(){try{e.compressedTexSubImage3D(...arguments)}catch(P){et("WebGLState:",P)}}function S(){try{e.texStorage2D(...arguments)}catch(P){et("WebGLState:",P)}}function _(){try{e.texStorage3D(...arguments)}catch(P){et("WebGLState:",P)}}function W(){try{e.texImage2D(...arguments)}catch(P){et("WebGLState:",P)}}function ce(){try{e.texImage3D(...arguments)}catch(P){et("WebGLState:",P)}}function ae(P){if(f[P]!==void 0)return f[P];else return e.getParameter(P)}function pe(P,ie){if(f[P]!==ie)e.pixelStorei(P,ie),f[P]=ie}function Se(P){if(j.equals(P)===!1)e.scissor(P.x,P.y,P.z,P.w),j.copy(P)}function ne(P){if(U.equals(P)===!1)e.viewport(P.x,P.y,P.z,P.w),U.copy(P)}function oe(P,ie){let he=c.get(ie);if(he===void 0)he=new WeakMap,c.set(ie,he);let me=he.get(P);if(me===void 0)me=e.getUniformBlockIndex(ie,P.name),e.uniformBlockBinding(ie,me,me),he.set(P,me)}function xe(P,ie,he){let Ae=c.get(ie).get(P);if(l[Ae]!==he)e.bindBufferBase(e.UNIFORM_BUFFER,Ae,he),l[Ae]=he}function qe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,_e={},u={},l={},g=new WeakMap,b=[],v=null,p=!1,m=null,M=null,R=null,w=null,E=null,A=null,d=null,x=new ut(0,0,0),T=0,I=!1,C=null,z=null,O=null,V=null,H=null,j.set(0,0,e.canvas.width,e.canvas.height),U.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:de,bindFramebuffer:ge,getBoundFramebuffer:fe,drawBuffers:Ie,useProgram:Ve,setBlending:Ct,setMaterial:Oe,setFlipSided:nt,setCullFace:Tt,setLineWidth:Dt,setPolygonOffset:qt,setScissorTest:pn,activeTexture:k,bindTexture:sn,unbindTexture:vt,compressedTexImage2D:Ht,compressedTexImage3D:ve,texImage2D:W,texImage3D:ce,pixelStorei:pe,getParameter:ae,updateUBOMapping:oe,uniformBlockBinding:xe,texStorage2D:S,texStorage3D:_,texSubImage2D:xt,texSubImage3D:je,compressedTexSubImage2D:st,compressedTexSubImage3D:F,scissor:Se,viewport:ne,reset:qe}}function Xx(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,h=new WeakMap,f=new Set,u,g=new WeakMap,b=new Set,v=new FinalizationRegistry((S)=>b.delete(S)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(S){}function m(S,_){return p?new OffscreenCanvas(S,_):lr("canvas")}function M(S,_,W){let ce=1,ae=F(S);if(ae.width>W||ae.height>W)ce=W/Math.max(ae.width,ae.height);if(ce<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let pe=Math.floor(ce*ae.width),Se=Math.floor(ce*ae.height);if(u===void 0)u=m(pe,Se);let ne=_?m(pe,Se):u;return ne.width=pe,ne.height=Se,ne.getContext("2d").drawImage(S,0,0,pe,Se),Qe("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+pe+"x"+Se+")."),ne}else{if("data"in S)Qe("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+").");return S}return S}function R(S){if(S.type===Ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return S.generateMipmaps}function w(S){e.generateMipmap(S)}function E(S){if(S.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(S.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function A(S,_,W,ce,ae,pe=!1){if(S!==null){if(e[S]!==void 0)return e[S];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Se;if(ce){if(Se=t.get("EXT_texture_norm16"),!Se)Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let ne=_;if(_===e.RED){if(W===e.FLOAT)ne=e.R32F;if(W===e.HALF_FLOAT)ne=e.R16F;if(W===e.UNSIGNED_BYTE)ne=e.R8;if(W===e.UNSIGNED_SHORT&&Se)ne=Se.R16_EXT;if(W===e.SHORT&&Se)ne=Se.R16_SNORM_EXT}if(_===e.RED_INTEGER){if(W===e.UNSIGNED_BYTE)ne=e.R8UI;if(W===e.UNSIGNED_SHORT)ne=e.R16UI;if(W===e.UNSIGNED_INT)ne=e.R32UI;if(W===e.BYTE)ne=e.R8I;if(W===e.SHORT)ne=e.R16I;if(W===e.INT)ne=e.R32I}if(_===e.RG){if(W===e.FLOAT)ne=e.RG32F;if(W===e.HALF_FLOAT)ne=e.RG16F;if(W===e.UNSIGNED_BYTE)ne=e.RG8;if(W===e.UNSIGNED_SHORT&&Se)ne=Se.RG16_EXT;if(W===e.SHORT&&Se)ne=Se.RG16_SNORM_EXT}if(_===e.RG_INTEGER){if(W===e.UNSIGNED_BYTE)ne=e.RG8UI;if(W===e.UNSIGNED_SHORT)ne=e.RG16UI;if(W===e.UNSIGNED_INT)ne=e.RG32UI;if(W===e.BYTE)ne=e.RG8I;if(W===e.SHORT)ne=e.RG16I;if(W===e.INT)ne=e.RG32I}if(_===e.RGB_INTEGER){if(W===e.UNSIGNED_BYTE)ne=e.RGB8UI;if(W===e.UNSIGNED_SHORT)ne=e.RGB16UI;if(W===e.UNSIGNED_INT)ne=e.RGB32UI;if(W===e.BYTE)ne=e.RGB8I;if(W===e.SHORT)ne=e.RGB16I;if(W===e.INT)ne=e.RGB32I}if(_===e.RGBA_INTEGER){if(W===e.UNSIGNED_BYTE)ne=e.RGBA8UI;if(W===e.UNSIGNED_SHORT)ne=e.RGBA16UI;if(W===e.UNSIGNED_INT)ne=e.RGBA32UI;if(W===e.BYTE)ne=e.RGBA8I;if(W===e.SHORT)ne=e.RGBA16I;if(W===e.INT)ne=e.RGBA32I}if(_===e.RGB){if(W===e.UNSIGNED_SHORT&&Se)ne=Se.RGB16_EXT;if(W===e.SHORT&&Se)ne=Se.RGB16_SNORM_EXT;if(W===e.UNSIGNED_INT_5_9_9_9_REV)ne=e.RGB9_E5;if(W===e.UNSIGNED_INT_10F_11F_11F_REV)ne=e.R11F_G11F_B10F}if(_===e.RGBA){let oe=pe?qc:bt.getTransfer(ae);if(W===e.FLOAT)ne=e.RGBA32F;if(W===e.HALF_FLOAT)ne=e.RGBA16F;if(W===e.UNSIGNED_BYTE)ne=oe===Ut?e.SRGB8_ALPHA8:e.RGBA8;if(W===e.UNSIGNED_SHORT&&Se)ne=Se.RGBA16_EXT;if(W===e.SHORT&&Se)ne=Se.RGBA16_SNORM_EXT;if(W===e.UNSIGNED_SHORT_4_4_4_4)ne=e.RGBA4;if(W===e.UNSIGNED_SHORT_5_5_5_1)ne=e.RGB5_A1}if(ne===e.R16F||ne===e.R32F||ne===e.RG16F||ne===e.RG32F||ne===e.RGBA16F||ne===e.RGBA32F)t.get("EXT_color_buffer_float");return ne}function d(S,_){let W;if(S){if(_===null||_===rs||_===Ps)W=e.DEPTH24_STENCIL8;else if(_===Ti)W=e.DEPTH32F_STENCIL8;else if(_===Jr)W=e.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(_===null||_===rs||_===Ps)W=e.DEPTH_COMPONENT24;else if(_===Ti)W=e.DEPTH_COMPONENT32F;else if(_===Jr)W=e.DEPTH_COMPONENT16;return W}function x(S,_){if(R(S)===!0||S.isFramebufferTexture&&S.minFilter!==Fn&&S.minFilter!==Kn)return Math.log2(Math.max(_.width,_.height))+1;else if(S.mipmaps.length>0)return S.mipmaps.length;else if(S.isCompressedTexture&&Array.isArray(S.image))return _.mipmaps.length;else return 1}function T(S){let _=new WeakRef(S);i.get(S).__ref=_,b.add(_),v.register(S,_,_)}function I(S){let _=i.get(S).__ref;if(_===void 0)return;b.delete(_),v.unregister(_)}function C(S){O(S.target)}function z(S){V(S.target)}function O(S){if(S.removeEventListener("dispose",C),I(S),ee(S),S.isVideoTexture)h.delete(S);if(S.isHTMLTexture)f.delete(S)}function V(S){S.removeEventListener("dispose",z),I(S),se(S)}function H(){for(let S of b){let _=S.deref();if(_===void 0)continue;if(_.isRenderTarget===!0)V(_);else O(_)}b.clear(),f.clear()}function ee(S){let _=i.get(S);if(_.__webglInit===void 0)return;let W=S.source,ce=g.get(W);if(ce){let ae=ce[_.__cacheKey];if(ae.usedTimes--,ae.usedTimes===0)G(S);if(Object.keys(ce).length===0)g.delete(W)}i.remove(S)}function G(S){let _=i.get(S);e.deleteTexture(_.__webglTexture);let W=S.source,ce=g.get(W);delete ce[_.__cacheKey],o.memory.textures--}function se(S){let _=i.get(S);if(_.__depthDisposeCallback)_.__depthDisposeCallback();let W=S.depthTexture;if(W&&W.renderTarget===S)O(W);if(S.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(_.__webglFramebuffer[ae]))for(let pe=0;pe<_.__webglFramebuffer[ae].length;pe++)e.deleteFramebuffer(_.__webglFramebuffer[ae][pe]);else e.deleteFramebuffer(_.__webglFramebuffer[ae]);if(_.__webglDepthbuffer)e.deleteRenderbuffer(_.__webglDepthbuffer[ae])}else{if(Array.isArray(_.__webglFramebuffer))for(let ae=0;ae<_.__webglFramebuffer.length;ae++)e.deleteFramebuffer(_.__webglFramebuffer[ae]);else e.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer)e.deleteRenderbuffer(_.__webglDepthbuffer);if(_.__webglMultisampledFramebuffer)e.deleteFramebuffer(_.__webglMultisampledFramebuffer);if(_.__webglColorRenderbuffer){for(let ae=0;ae<_.__webglColorRenderbuffer.length;ae++)if(_.__webglColorRenderbuffer[ae])e.deleteRenderbuffer(_.__webglColorRenderbuffer[ae])}if(_.__webglDepthRenderbuffer)e.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ce=S.textures;for(let ae=0,pe=ce.length;ae<pe;ae++){let Se=i.get(ce[ae]);if(Se.__webglTexture)e.deleteTexture(Se.__webglTexture),o.memory.textures--;i.remove(ce[ae])}i.remove(S)}let q=0;function K(){q=0}function _e(){return q}function B(S){q=S}function N(){let S=q;if(S>=s.maxTextures)Qe("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures);return q+=1,S}function j(S){let _=[];return _.push(S.wrapS),_.push(S.wrapT),_.push(S.wrapR||0),_.push(S.magFilter),_.push(S.minFilter),_.push(S.anisotropy),_.push(S.internalFormat),_.push(S.format),_.push(S.type),_.push(S.generateMipmaps),_.push(S.mipmapsAutoUpdate),_.push(S.premultiplyAlpha),_.push(S.flipY),_.push(S.unpackAlignment),_.push(S.colorSpace),_.join()}function U(S,_){let W=i.get(S);if(S.isVideoTexture)je(S);if(S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&W.__version!==S.version){let ce=S.image;if(ce===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(W,S,_);return}}else if(S.isExternalTexture)W.__webglTexture=S.sourceTexture?S.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+_)}function X(S,_){let W=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&W.__version!==S.version){Ct(W,S,_);return}else if(S.isExternalTexture)W.__webglTexture=S.sourceTexture?S.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+_)}function Q(S,_){let W=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&W.__version!==S.version){Ct(W,S,_);return}n.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+_)}function re(S,_){let W=i.get(S);if(S.version>0&&W.__version!==S.version){Oe(W,S,_);return}n.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+_)}let de={[Bd]:e.REPEAT,[pa]:e.CLAMP_TO_EDGE,[kd]:e.MIRRORED_REPEAT},ge={[Fn]:e.NEAREST,[ma]:e.NEAREST_MIPMAP_NEAREST,[ac]:e.NEAREST_MIPMAP_LINEAR,[Kn]:e.LINEAR,[zd]:e.LINEAR_MIPMAP_NEAREST,[pr]:e.LINEAR_MIPMAP_LINEAR},fe={[Zd]:e.NEVER,[Zc]:e.ALWAYS,[Kd]:e.LESS,[Yc]:e.LEQUAL,[Jd]:e.EQUAL,[$c]:e.GEQUAL,[jd]:e.GREATER,[Qd]:e.NOTEQUAL};function Ie(S,_){let{magFilter:W,minFilter:ce}=_;if(_.type===Ti&&_.format!==Is&&_.format!==Gi&&t.has("OES_texture_float_linear")===!1){if(W!==Fn||ce!==Fn&&ce!==ma)Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");W=Fn,ce=ce!==Fn&&ce!==Kn&&_.mipmaps.length>0?ma:Fn}if(e.texParameteri(S,e.TEXTURE_WRAP_S,de[_.wrapS]),e.texParameteri(S,e.TEXTURE_WRAP_T,de[_.wrapT]),S===e.TEXTURE_3D||S===e.TEXTURE_2D_ARRAY)e.texParameteri(S,e.TEXTURE_WRAP_R,de[_.wrapR]);if(e.texParameteri(S,e.TEXTURE_MAG_FILTER,ge[W]),e.texParameteri(S,e.TEXTURE_MIN_FILTER,ge[ce]),_.compareFunction)e.texParameteri(S,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(S,e.TEXTURE_COMPARE_FUNC,fe[_.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Fn)return;if(_.minFilter!==ac&&_.minFilter!==pr)return;if(_.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let ae=t.get("EXT_texture_filter_anisotropic");e.texParameterf(S,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Ve(S,_){let W=!1;if(S.__webglInit===void 0)S.__webglInit=!0,_.addEventListener("dispose",C),T(_);let ce=_.source,ae=g.get(ce);if(ae===void 0)ae={},g.set(ce,ae);let pe=j(_);if(pe!==S.__cacheKey){if(ae[pe]===void 0)ae[pe]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,W=!0;ae[pe].usedTimes++;let Se=ae[S.__cacheKey];if(Se!==void 0){if(ae[S.__cacheKey].usedTimes--,Se.usedTimes===0)G(_)}S.__cacheKey=pe,S.__webglTexture=ae[pe].texture}return W}function Je(S,_,W){return Math.floor(Math.floor(S/W)/_)}function gt(S,_,W,ce){let pe=S.updateRanges;if(pe.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_.width,_.height,W,ce,_.data);else{pe.sort((qe,P)=>qe.start-P.start);let Se=0;for(let qe=1;qe<pe.length;qe++){let P=pe[Se],ie=pe[qe],he=P.start+P.count,me=Je(ie.start,_.width,4),Ae=Je(P.start,_.width,4);if(ie.start<=he+1&&me===Ae&&Je(ie.start+ie.count-1,_.width,4)===me)P.count=Math.max(P.count,ie.start+ie.count-P.start);else++Se,pe[Se]=ie}pe.length=Se+1;let ne=n.getParameter(e.UNPACK_ROW_LENGTH),oe=n.getParameter(e.UNPACK_SKIP_PIXELS),xe=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,_.width);for(let qe=0,P=pe.length;qe<P;qe++){let ie=pe[qe],he=Math.floor(ie.start/4),me=Math.ceil(ie.count/4),Ae=he%_.width,Ce=Math.floor(he/_.width),Le=me,be=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ce),n.texSubImage2D(e.TEXTURE_2D,0,Ae,Ce,Le,1,W,ce,_.data)}S.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,ne),n.pixelStorei(e.UNPACK_SKIP_PIXELS,oe),n.pixelStorei(e.UNPACK_SKIP_ROWS,xe)}}function Ct(S,_,W){let ce=e.TEXTURE_2D;if(_.isDataArrayTexture||_.isCompressedArrayTexture)ce=e.TEXTURE_2D_ARRAY;if(_.isData3DTexture)ce=e.TEXTURE_3D;let ae=Ve(S,_),pe=_.source;n.bindTexture(ce,S.__webglTexture,e.TEXTURE0+W);let Se=i.get(pe);if(pe.version!==Se.__version||ae===!0){if(n.activeTexture(e.TEXTURE0+W),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let be=bt.getPrimaries(bt.workingColorSpace),lt=_.colorSpace===Ns?null:bt.getPrimaries(_.colorSpace),ze=_.colorSpace===Ns||be===lt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}n.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment);let oe=M(_.image,!1,s.maxTextureSize);oe=st(_,oe);let xe=r.convert(_.format,_.colorSpace),qe=r.convert(_.type),P=A(_.internalFormat,xe,qe,_.normalized,_.colorSpace,_.isVideoTexture);Ie(ce,_);let ie,he=_.mipmaps,me=_.isVideoTexture!==!0,Ae=Se.__version===void 0||ae===!0,Ce=pe.dataReady,Le=x(_,oe);if(_.isDepthTexture){if(P=d(_.format===Gi,_.type),Ae)if(me)n.texStorage2D(e.TEXTURE_2D,1,P,oe.width,oe.height);else n.texImage2D(e.TEXTURE_2D,0,P,oe.width,oe.height,0,xe,qe,null)}else if(_.isDataTexture)if(he.length>0){if(me&&Ae)n.texStorage2D(e.TEXTURE_2D,Le,P,he[0].width,he[0].height);for(let be=0,lt=he.length;be<lt;be++)if(ie=he[be],me){if(Ce)n.texSubImage2D(e.TEXTURE_2D,be,0,0,ie.width,ie.height,xe,qe,ie.data)}else n.texImage2D(e.TEXTURE_2D,be,P,ie.width,ie.height,0,xe,qe,ie.data);_.generateMipmaps=!1}else if(me){if(Ae)n.texStorage2D(e.TEXTURE_2D,Le,P,oe.width,oe.height);if(Ce)gt(_,oe,xe,qe)}else n.texImage2D(e.TEXTURE_2D,0,P,oe.width,oe.height,0,xe,qe,oe.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){if(me&&Ae)n.texStorage3D(e.TEXTURE_2D_ARRAY,Le,P,he[0].width,he[0].height,oe.depth);for(let be=0,lt=he.length;be<lt;be++)if(ie=he[be],_.format!==zi)if(xe!==null)if(me){if(Ce)if(_.layerUpdates.size>0){let ze=Ih(ie.width,ie.height,_.format,_.type);for(let Ee of _.layerUpdates){let ft=ie.data.subarray(Ee*ze/ie.data.BYTES_PER_ELEMENT,(Ee+1)*ze/ie.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,be,0,0,Ee,ie.width,ie.height,1,xe,ft)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,be,0,0,0,ie.width,ie.height,oe.depth,xe,ie.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,be,P,ie.width,ie.height,oe.depth,0,ie.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(me){if(Ce)n.texSubImage3D(e.TEXTURE_2D_ARRAY,be,0,0,0,ie.width,ie.height,oe.depth,xe,qe,ie.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,be,P,ie.width,ie.height,oe.depth,0,xe,qe,ie.data);if(_.layerUpdates.size>0)_.clearLayerUpdates()}else{if(me&&Ae)n.texStorage2D(e.TEXTURE_2D,Le,P,he[0].width,he[0].height);for(let be=0,lt=he.length;be<lt;be++)if(ie=he[be],_.format!==zi)if(xe!==null)if(me){if(Ce)n.compressedTexSubImage2D(e.TEXTURE_2D,be,0,0,ie.width,ie.height,xe,ie.data)}else n.compressedTexImage2D(e.TEXTURE_2D,be,P,ie.width,ie.height,0,ie.data);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(me){if(Ce)n.texSubImage2D(e.TEXTURE_2D,be,0,0,ie.width,ie.height,xe,qe,ie.data)}else n.texImage2D(e.TEXTURE_2D,be,P,ie.width,ie.height,0,xe,qe,ie.data)}else if(_.isDataArrayTexture)if(me){if(Ae)n.texStorage3D(e.TEXTURE_2D_ARRAY,Le,P,oe.width,oe.height,oe.depth);if(Ce)if(_.layerUpdates.size>0){let be=Ih(oe.width,oe.height,_.format,_.type);for(let lt of _.layerUpdates){let ze=oe.data.subarray(lt*be/oe.data.BYTES_PER_ELEMENT,(lt+1)*be/oe.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,lt,oe.width,oe.height,1,xe,qe,ze)}_.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,xe,qe,oe.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,P,oe.width,oe.height,oe.depth,0,xe,qe,oe.data);else if(_.isData3DTexture)if(me){if(Ae)n.texStorage3D(e.TEXTURE_3D,Le,P,oe.width,oe.height,oe.depth);if(Ce)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,xe,qe,oe.data)}else n.texImage3D(e.TEXTURE_3D,0,P,oe.width,oe.height,oe.depth,0,xe,qe,oe.data);else if(_.isFramebufferTexture){if(Ae)if(me)n.texStorage2D(e.TEXTURE_2D,Le,P,oe.width,oe.height);else{let be=oe.width,lt=oe.height;for(let ze=0;ze<Le;ze++)n.texImage2D(e.TEXTURE_2D,ze,P,be,lt,0,xe,qe,null),be>>=1,lt>>=1}}else if(_.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let be=e.canvas;if(be.getAttribute("content")!=="drawable")be.setAttribute("content","drawable");if(!oe.hasAttribute("drawable"))oe.setAttribute("drawable","");if(oe.parentNode!==be){be.appendChild(oe),f.add(_),be.onpaint=(ft)=>{let Yt=ft.changedElements;for(let qn of f)if(Yt.includes(qn.image))qn.needsUpdate=!0},be.requestPaint();return}let lt;try{lt=be.getElementImageDefaultSize(oe)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;be.requestPaint();return}let ze=Math.ceil(lt.width),Ee=Math.ceil(lt.height);if(ze===0||Ee===0)return;if(Ae||S.__width!==ze||S.__height!==Ee)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ze,Ee,0,e.RGBA,e.UNSIGNED_BYTE,null),S.__width=ze,S.__height=Ee;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,oe,{width:ze,height:Ee}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(he.length>0){if(me&&Ae){let be=F(he[0]);n.texStorage2D(e.TEXTURE_2D,Le,P,be.width,be.height)}for(let be=0,lt=he.length;be<lt;be++)if(ie=he[be],me){if(Ce)n.texSubImage2D(e.TEXTURE_2D,be,0,0,xe,qe,ie)}else n.texImage2D(e.TEXTURE_2D,be,P,xe,qe,ie);_.generateMipmaps=!1}else if(me){if(Ae){let be=F(oe);n.texStorage2D(e.TEXTURE_2D,Le,P,be.width,be.height)}if(Ce)n.texSubImage2D(e.TEXTURE_2D,0,0,0,xe,qe,oe)}else n.texImage2D(e.TEXTURE_2D,0,P,xe,qe,oe);if(R(_)&&_.mipmapsAutoUpdate===!0)w(ce);if(Se.__version=pe.version,_.onUpdate)_.onUpdate(_)}S.__version=_.version}function Oe(S,_,W){if(_.image.length!==6)return;let ce=Ve(S,_),ae=_.source;n.bindTexture(e.TEXTURE_CUBE_MAP,S.__webglTexture,e.TEXTURE0+W);let pe=i.get(ae);if(ae.version!==pe.__version||ce===!0){n.activeTexture(e.TEXTURE0+W);let Se=bt.getPrimaries(bt.workingColorSpace),ne=_.colorSpace===Ns?null:bt.getPrimaries(_.colorSpace),oe=_.colorSpace===Ns||Se===ne?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let xe=_.isCompressedTexture||_.image[0].isCompressedTexture,qe=_.image[0]&&_.image[0].isDataTexture,P=[];for(let Ee=0;Ee<6;Ee++){if(!xe&&!qe)P[Ee]=M(_.image[Ee],!0,s.maxCubemapSize);else P[Ee]=qe?_.image[Ee].image:_.image[Ee];P[Ee]=st(_,P[Ee])}let ie=P[0],he=r.convert(_.format,_.colorSpace),me=r.convert(_.type),Ae=A(_.internalFormat,he,me,_.normalized,_.colorSpace),Ce=_.isVideoTexture!==!0,Le=pe.__version===void 0||ce===!0,be=ae.dataReady,lt=x(_,ie);Ie(e.TEXTURE_CUBE_MAP,_);let ze;if(_.isDepthTexture){if(Ae=d(_.format===Gi,_.type),Le)if(Ce)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ae,ie.width,ie.height);else for(let Ee=0;Ee<6;Ee++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,ie.width,ie.height,0,he,me,null)}else if(xe){if(Ce&&Le)n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,Ae,ie.width,ie.height);for(let Ee=0;Ee<6;Ee++){ze=P[Ee].mipmaps;for(let ft=0;ft<ze.length;ft++){let Yt=ze[ft];if(_.format!==zi)if(he!==null)if(Ce){if(be)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft,0,0,Yt.width,Yt.height,he,Yt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft,Ae,Yt.width,Yt.height,0,Yt.data);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ce){if(be)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft,0,0,Yt.width,Yt.height,he,me,Yt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft,Ae,Yt.width,Yt.height,0,he,me,Yt.data)}}}else{if(ze=_.mipmaps,Ce&&Le){if(ze.length>0)lt++;let Ee=F(P[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,Ae,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(qe){if(Ce){if(be)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,P[Ee].width,P[Ee].height,he,me,P[Ee].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,P[Ee].width,P[Ee].height,0,he,me,P[Ee].data);for(let ft=0;ft<ze.length;ft++){let qn=ze[ft].image[Ee].image;if(Ce){if(be)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft+1,0,0,qn.width,qn.height,he,me,qn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft+1,Ae,qn.width,qn.height,0,he,me,qn.data)}}else{if(Ce){if(be)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,he,me,P[Ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,he,me,P[Ee]);for(let ft=0;ft<ze.length;ft++){let Yt=ze[ft];if(Ce){if(be)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft+1,0,0,he,me,Yt.image[Ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft+1,Ae,he,me,Yt.image[Ee])}}}if(R(_)&&_.mipmapsAutoUpdate===!0)w(e.TEXTURE_CUBE_MAP);if(pe.__version=ae.version,_.onUpdate)_.onUpdate(_)}S.__version=_.version}function nt(S,_,W,ce,ae,pe){let Se=r.convert(W.format,W.colorSpace),ne=r.convert(W.type),oe=A(W.internalFormat,Se,ne,W.normalized,W.colorSpace),xe=i.get(_),qe=i.get(W);if(qe.__renderTarget=_,!xe.__hasExternalTextures){let P=Math.max(1,_.width>>pe),ie=Math.max(1,_.height>>pe);if(ae===e.TEXTURE_3D||ae===e.TEXTURE_2D_ARRAY)n.texImage3D(ae,pe,oe,P,ie,_.depth,0,Se,ne,null);else n.texImage2D(ae,pe,oe,P,ie,0,Se,ne,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,S),xt(_))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,ae,qe.__webglTexture,0,ve(_));else if(ae===e.TEXTURE_2D||ae>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ce,ae,qe.__webglTexture,pe);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Tt(S,_,W){if(e.bindRenderbuffer(e.RENDERBUFFER,S),_.depthBuffer){let ce=_.depthTexture,ae=ce&&ce.isDepthTexture?ce.type:null,pe=d(_.stencilBuffer,ae),Se=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(xt(_))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(_),pe,_.width,_.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(_),pe,_.width,_.height);else e.renderbufferStorage(e.RENDERBUFFER,pe,_.width,_.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Se,e.RENDERBUFFER,S)}else{let ce=_.textures;for(let ae=0;ae<ce.length;ae++){let pe=ce[ae],Se=r.convert(pe.format,pe.colorSpace),ne=r.convert(pe.type),oe=A(pe.internalFormat,Se,ne,pe.normalized,pe.colorSpace);if(xt(_))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(_),oe,_.width,_.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(_),oe,_.width,_.height);else e.renderbufferStorage(e.RENDERBUFFER,oe,_.width,_.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Dt(S,_,W){let ce=_.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,S),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(_.depthTexture);ae.__renderTarget=_;let pe=ce?_.depthTexture.image[0]:_.depthTexture.image;if(!ae.__webglTexture||pe.width!==_.width||pe.height!==_.height)pe.width=_.width,pe.height=_.height,_.depthTexture.needsUpdate=!0;if(ce)re(_.depthTexture,0);else U(_.depthTexture,0);let Se=ae.__webglTexture,ne=ve(_),oe=ce?e.TEXTURE_CUBE_MAP_POSITIVE_X+W:e.TEXTURE_2D,xe=_.depthTexture.format===Gi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(_.depthTexture.format===Is)if(xt(_))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,oe,Se,0,ne);else e.framebufferTexture2D(e.FRAMEBUFFER,xe,oe,Se,0);else if(_.depthTexture.format===Gi)if(xt(_))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,oe,Se,0,ne);else e.framebufferTexture2D(e.FRAMEBUFFER,xe,oe,Se,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(S){let _=i.get(S),W=S.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==S.depthTexture){let ce=S.depthTexture;if(_.__depthDisposeCallback)_.__depthDisposeCallback();if(ce){let ae=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ce.removeEventListener("dispose",ae)};ce.addEventListener("dispose",ae),_.__depthDisposeCallback=ae}_.__boundDepthTexture=ce}if(S.depthTexture&&!_.__autoAllocateDepthBuffer)if(W)for(let ce=0;ce<6;ce++)Dt(_.__webglFramebuffer[ce],S,ce);else if(S.texture.mipmaps.length>0)Dt(_.__webglFramebuffer[0],S,0);else Dt(_.__webglFramebuffer,S,0);else if(W){_.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[ce]),_.__webglDepthbuffer[ce]===void 0)_.__webglDepthbuffer[ce]=e.createRenderbuffer(),Tt(_.__webglDepthbuffer[ce],S,!1);else{let ae=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=_.__webglDepthbuffer[ce];e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,pe)}}else{if(S.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer);if(_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=e.createRenderbuffer(),Tt(_.__webglDepthbuffer,S,!1);else{let ae=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=_.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,pe)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function pn(S,_,W){let ce=i.get(S);if(_!==void 0)nt(ce.__webglFramebuffer,S,S.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(W!==void 0)qt(S)}function k(S){let _=S.texture,W=i.get(S),ce=i.get(_);S.addEventListener("dispose",z),T(S);let ae=S.textures,pe=S.isWebGLCubeRenderTarget===!0,Se=ae.length>1;if(!Se){if(ce.__webglTexture===void 0)ce.__webglTexture=e.createTexture();ce.__version=_.version,o.memory.textures++}if(pe){W.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(_.mipmaps.length>0){W.__webglFramebuffer[ne]=[];for(let oe=0;oe<_.mipmaps.length;oe++)W.__webglFramebuffer[ne][oe]=e.createFramebuffer()}else W.__webglFramebuffer[ne]=e.createFramebuffer()}else{if(_.mipmaps.length>0){W.__webglFramebuffer=[];for(let ne=0;ne<_.mipmaps.length;ne++)W.__webglFramebuffer[ne]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(Se)for(let ne=0,oe=ae.length;ne<oe;ne++){let xe=i.get(ae[ne]);if(xe.__webglTexture===void 0)xe.__webglTexture=e.createTexture(),o.memory.textures++}if(S.samples>0&&xt(S)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){let oe=ae[ne];W.__webglColorRenderbuffer[ne]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[ne]);let xe=r.convert(oe.format,oe.colorSpace),qe=r.convert(oe.type),P=A(oe.internalFormat,xe,qe,oe.normalized,oe.colorSpace,S.isXRRenderTarget===!0),ie=ve(S);e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,P,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,W.__webglColorRenderbuffer[ne])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),S.depthBuffer)W.__webglDepthRenderbuffer=e.createRenderbuffer(),Tt(W.__webglDepthRenderbuffer,S,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(pe){n.bindTexture(e.TEXTURE_CUBE_MAP,ce.__webglTexture),Ie(e.TEXTURE_CUBE_MAP,_);for(let ne=0;ne<6;ne++)if(_.mipmaps.length>0)for(let oe=0;oe<_.mipmaps.length;oe++)nt(W.__webglFramebuffer[ne][oe],S,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,oe);else nt(W.__webglFramebuffer[ne],S,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);if(R(_))w(e.TEXTURE_CUBE_MAP);else if(_.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);n.unbindTexture()}else if(Se){for(let ne=0,oe=ae.length;ne<oe;ne++){let xe=ae[ne],qe=i.get(xe),P=e.TEXTURE_2D;if(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)P=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(P,qe.__webglTexture),Ie(P,xe),nt(W.__webglFramebuffer,S,xe,e.COLOR_ATTACHMENT0+ne,P,0),R(xe))w(P)}n.unbindTexture()}else{let ne=e.TEXTURE_2D;if(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)ne=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ne,ce.__webglTexture),Ie(ne,_),_.mipmaps.length>0)for(let oe=0;oe<_.mipmaps.length;oe++)nt(W.__webglFramebuffer[oe],S,_,e.COLOR_ATTACHMENT0,ne,oe);else nt(W.__webglFramebuffer,S,_,e.COLOR_ATTACHMENT0,ne,0);if(R(_))w(ne);else if(_.mipmaps.length>0)e.texParameteri(ne,e.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);n.unbindTexture()}if(S.depthBuffer)qt(S)}function sn(S){let _=S.textures;for(let W=0,ce=_.length;W<ce;W++){let ae=_[W];if(R(ae)&&ae.mipmapsAutoUpdate===!0){let pe=E(S),Se=i.get(ae).__webglTexture;n.bindTexture(pe,Se),w(pe),n.unbindTexture()}}}let vt=[];function Ht(S){if(S.samples>0){if(xt(S)===!1){let{textures:_,width:W,height:ce}=S,ae=e.COLOR_BUFFER_BIT,pe=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=i.get(S),ne=_.length>1;if(ne)for(let xe=0;xe<_.length;xe++)n.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let xe=0;xe<_.length;xe++){if(S.resolveDepthBuffer){if(S.depthBuffer)ae|=e.DEPTH_BUFFER_BIT;if(S.stencilBuffer&&S.resolveStencilBuffer)ae|=e.STENCIL_BUFFER_BIT}if(ne){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Se.__webglColorRenderbuffer[xe]);let qe=i.get(_[xe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,qe,0)}if(e.blitFramebuffer(0,0,W,ce,0,0,W,ce,ae,e.NEAREST),l===!0){if(vt.length=0,vt.push(e.COLOR_ATTACHMENT0+xe),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1)vt.push(pe);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,vt)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ne)for(let xe=0;xe<_.length;xe++){n.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,Se.__webglColorRenderbuffer[xe]);let qe=i.get(_[xe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,qe,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let _=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_])}}}function ve(S){return Math.min(s.maxSamples,S.samples)}function xt(S){let _=i.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function je(S){let _=o.render.frame;if(h.get(S)!==_)h.set(S,_),S.update()}function st(S,_){let{colorSpace:W,format:ce,type:ae}=S;if(S.isCompressedTexture===!0||S.isVideoTexture===!0)return _;if(W!==Xc&&W!==Ns)if(bt.getTransfer(W)===Ut){if(ce!==zi||ae!==ui)Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else et("WebGLTextures: Unsupported texture color space:",W);return _}function F(S){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement)c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height;else if(typeof VideoFrame<"u"&&S instanceof VideoFrame)c.width=S.displayWidth,c.height=S.displayHeight;else c.width=S.width,c.height=S.height;return c}this.allocateTextureUnit=N,this.resetTextureUnits=K,this.getTextureUnits=_e,this.setTextureUnits=B,this.setTexture2D=U,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=re,this.rebindTextures=pn,this.setupRenderTarget=k,this.updateRenderTargetMipmap=sn,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=xt,this.dispose=H}function qx(e,t){function n(i,s=Ns){let r,o=bt.getTransfer(s);if(i===ui)return e.UNSIGNED_BYTE;if(i===cc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===hc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Hd)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Wd)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gd)return e.BYTE;if(i===Vd)return e.SHORT;if(i===Jr)return e.UNSIGNED_SHORT;if(i===lc)return e.INT;if(i===rs)return e.UNSIGNED_INT;if(i===Ti)return e.FLOAT;if(i===Ai)return e.HALF_FLOAT;if(i===Xd)return e.ALPHA;if(i===qd)return e.RGB;if(i===zi)return e.RGBA;if(i===Is)return e.DEPTH_COMPONENT;if(i===Gi)return e.DEPTH_STENCIL;if(i===Yd)return e.RED;if(i===uc)return e.RED_INTEGER;if(i===Ds)return e.RG;if(i===dc)return e.RG_INTEGER;if(i===fc)return e.RGBA_INTEGER;if(i===ga||i===_a||i===ba||i===xa)if(o===Ut)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pc||i===mc||i===gc||i===_c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bc||i===xc||i===yc||i===vc||i===Sc||i===ya||i===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bc||i===xc)return o===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===vc)return r.COMPRESSED_R11_EAC;if(i===Sc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ya)return r.COMPRESSED_RG11_EAC;if(i===Mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wc||i===Tc||i===Ac||i===Ec||i===Rc||i===Cc||i===Pc||i===Ic||i===Dc||i===Nc||i===Lc||i===Uc||i===Oc||i===Fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ac)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ec)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bc||i===kc||i===zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bc)return o===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gc||i===Vc||i===va||i===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ps)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`;class jf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Da(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Wi({vertexShader:Yx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wt(new Bn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qf extends Ei{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,f=null,u=null,g=null,b=typeof XRWebGLBinding<"u",v=new jf,p={},m=t.getContextAttributes(),M=null,R=null,w=[],E=[],A=new Ne,d=null,x=null,T=new xn;T.viewport=new kt;let I=new xn;I.viewport=new kt;let C=[T,I],z=new Rh,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let j=w[N];if(j===void 0)j=new to,w[N]=j;return j.getTargetRaySpace()},this.getControllerGrip=function(N){let j=w[N];if(j===void 0)j=new to,w[N]=j;return j.getGripSpace()},this.getHand=function(N){let j=w[N];if(j===void 0)j=new to,w[N]=j;return j.getHandSpace()};function H(N){let j=E.indexOf(N.inputSource);if(j===-1)return;let U=w[j];if(U!==void 0)U.update(N.inputSource,N.frame,l||r),U.dispatchEvent({type:N.type,data:N.inputSource})}function ee(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",ee),i.removeEventListener("inputsourceschange",G);for(let N=0;N<w.length;N++){let j=E[N];if(j===null)continue;E[N]=null,w[N].disconnect(j)}O=null,V=null,v.reset();for(let N in p)delete p[N];if(e.setRenderTarget(M),u=null,f=null,h=null,i=null,R=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(d),e.setSize(A.width,A.height,!1),x!==null){let N=x.camera;N.fov=x.fov,N.zoom=x.zoom,N.updateProjectionMatrix(),x=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){if(s=N,n.isPresenting===!0)Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){if(o=N,n.isPresenting===!0)Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){if(h===null&&b)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",ee),i.addEventListener("inputsourceschange",G),m.xrCompatible!==!0)await t.makeXRCompatible();if(d=e.getPixelRatio(),e.getSize(A),!(b&&("createProjectionLayer"in XRWebGLBinding.prototype))){let U={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,U),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),R=new Jn(u.framebufferWidth,u.framebufferHeight,{format:zi,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let U=null,X=null,Q=null;if(m.depth)Q=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,U=m.stencil?Gi:Is,X=m.stencil?Ps:rs;let re={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(re),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),R=new Jn(f.textureWidth,f.textureHeight,{format:zi,type:ui,depthTexture:new as(f.textureWidth,f.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),B.setContext(i),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(N){for(let j=0;j<N.removed.length;j++){let U=N.removed[j],X=E.indexOf(U);if(X>=0)E[X]=null,w[X].disconnect(U)}for(let j=0;j<N.added.length;j++){let U=N.added[j],X=E.indexOf(U);if(X===-1){for(let re=0;re<w.length;re++)if(re>=E.length){E.push(U),X=re;break}else if(E[re]===null){E[re]=U,X=re;break}if(X===-1)break}let Q=w[X];if(Q)Q.connect(U)}}function se(N,j){if(j===null)N.matrixWorld.copy(N.matrix);else N.matrixWorld.multiplyMatrices(j.matrixWorld,N.matrix);N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let{near:j,far:U}=N;if(v.texture!==null){if(v.depthNear>0)j=v.depthNear;if(v.depthFar>0)U=v.depthFar}if(z.near=I.near=T.near=j,z.far=I.far=T.far=U,O!==z.near||V!==z.far)i.updateRenderState({depthNear:z.near,depthFar:z.far}),O=z.near,V=z.far;z.layers.mask=N.layers.mask|6,T.layers.mask=z.layers.mask&-5,I.layers.mask=z.layers.mask&-3;let X=N.parent,Q=z.cameras;se(z,X);for(let re=0;re<Q.length;re++)se(Q[re],X);if(z.projectionMatrix.copy(T.projectionMatrix),z.projectionMatrixInverse.copy(T.projectionMatrixInverse),x===null&&N.isPerspectiveCamera)x={camera:N,fov:N.fov,zoom:N.zoom};q(N,z,X)};function q(N,j,U){if(U===null)N.matrix.copy(j.matrixWorld);else N.matrix.copy(U.matrixWorld),N.matrix.invert(),N.matrix.multiply(j.matrixWorld);if(N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),N.isPerspectiveCamera)N.fov=hr*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1}this.getCamera=function(){return z},this.getFoveation=function(){if(f===null&&u===null)return;return a},this.setFoveation=function(N){if(a=N,f!==null)f.fixedFoveation=N;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=N},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)},this.getCameraTexture=function(N){return p[N]};let K=null;function _e(N,j){if(c=j.getViewerPose(l||r),g=j,c!==null){let U=c.views;if(u!==null)e.setRenderTargetFramebuffer(R,u.framebuffer),e.setRenderTarget(R);let X=!1;if(U.length!==z.cameras.length)z.cameras.length=0,X=!0;for(let ge=0;ge<U.length;ge++){let fe=U[ge],Ie=null;if(u!==null)Ie=u.getViewport(fe);else{let Je=h.getViewSubImage(f,fe);if(Ie=Je.viewport,ge===0)e.setRenderTargetTextures(R,Je.colorTexture,Je.depthStencilTexture),e.setRenderTarget(R)}let Ve=C[ge];if(Ve===void 0)Ve=new xn,Ve.layers.enable(ge),Ve.viewport=new kt,C[ge]=Ve;if(Ve.matrix.fromArray(fe.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(fe.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),ge===0)z.matrix.copy(Ve.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale);if(X===!0)z.cameras.push(Ve)}let Q=i.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let ge=h.getDepthInformation(U[0]);if(ge&&ge.isValid&&ge.texture)v.init(ge,i.renderState)}if(Q&&Q.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let ge=0;ge<U.length;ge++){let fe=U[ge].camera;if(fe){let Ie=p[fe];if(!Ie)Ie=new Da,p[fe]=Ie;let Ve=h.getCameraImage(fe);Ie.sourceTexture=Ve}}}}for(let U=0;U<w.length;U++){let X=E[U],Q=w[U];if(X!==null&&Q!==void 0)Q.update(X,j,l||r)}if(K)K(N,j);if(j.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:j});g=null}let B=new Of;B.setAnimationLoop(_e),this.setAnimationLoop=function(N){K=N},this.dispose=function(){}}}var Zx=new It,ep=new rt;ep.set(-1,0,0,0,1,0,0,0,1);function Kx(e,t){function n(p,m){if(p.matrixAutoUpdate===!0)p.updateMatrix();m.value.copy(p.matrix)}function i(p,m){if(m.color.getRGB(p.fogColor.value,fh(e)),m.isFog)p.fogNear.value=m.near,p.fogFar.value=m.far;else if(m.isFogExp2)p.fogDensity.value=m.density}function s(p,m,M,R,w){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(p,m);else if(m.isMeshLambertMaterial){if(r(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(p,m),f(p,m);else if(m.isMeshPhongMaterial){if(r(p,m),h(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(p,m),u(p,m),m.isMeshPhysicalMaterial)g(p,m,w)}else if(m.isMeshMatcapMaterial)r(p,m),b(p,m);else if(m.isMeshDepthMaterial)r(p,m);else if(m.isMeshDistanceMaterial)r(p,m),v(p,m);else if(m.isMeshNormalMaterial)r(p,m);else if(m.isLineBasicMaterial){if(o(p,m),m.isLineDashedMaterial)a(p,m)}else if(m.isPointsMaterial)l(p,m,M,R);else if(m.isSpriteMaterial)c(p,m);else if(m.isShadowMaterial)p.color.value.copy(m.color),p.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(p,m){if(p.opacity.value=m.opacity,m.color)p.diffuse.value.copy(m.color);if(m.emissive)p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.bumpMap){if(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===yn)p.bumpScale.value*=-1}if(m.normalMap){if(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===yn)p.normalScale.value.negate()}if(m.displacementMap)p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias;if(m.emissiveMap)p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform);if(m.specularMap)p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest;let M=t.get(m),{envMap:R,envMapRotation:w}=M;if(R){if(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(w)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(ep);p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio}if(m.lightMap)p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform);if(m.aoMap)p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform)}function o(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map)p.map.value=m.map,n(m.map,p.mapTransform)}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,R){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=R*0.5,m.map)p.map.value=m.map,n(m.map,p.uvTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function c(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,0.0001)}function f(p,m){if(m.gradientMap)p.gradientMap.value=m.gradientMap}function u(p,m){if(p.metalness.value=m.metalness,m.metalnessMap)p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=m.roughness,m.roughnessMap)p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform);if(m.envMap)p.envMapIntensity.value=m.envMapIntensity}function g(p,m,M){if(p.ior.value=m.ior,m.diffuseRoughness>0){if(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(m.sheen>0){if(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform);if(m.sheenRoughnessMap)p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform);if(m.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn)p.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)p.dispersion.value=m.dispersion;if(m.retroreflectivity>0)p.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform);if(m.iridescenceThicknessMap)p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(m.transmission>0){if(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap)p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=m.thickness,m.thicknessMap)p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap)p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform);if(m.specularIntensityMap)p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform)}function b(p,m){if(m.matcap)p.matcap.value=m.matcap}function v(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Jx(e,t,n,i){let s={},r={};function o(M,R){let w=R.program;i.uniformBlockBinding(M,w,s[M.id])}function a(M,R){let w=s[M.id];if(w===void 0)b(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",p);let E=R.program;i.updateUBOMapping(M,E);let A=t.render.frame;if(r[M.id]!==A)c(M),r[M.id]=A}function l(M){let R=e.createBuffer(),{__size:w,usage:E}=M;return e.bindBuffer(e.UNIFORM_BUFFER,R),e.bufferData(e.UNIFORM_BUFFER,w,E),e.bindBuffer(e.UNIFORM_BUFFER,null),R}function c(M){let R=s[M.id],{uniforms:w,__cache:E}=M;e.bindBuffer(e.UNIFORM_BUFFER,R);for(let A=0,d=w.length;A<d;A++){let x=w[A];if(Array.isArray(x))for(let T=0,I=x.length;T<I;T++)h(x[T],A,T,E);else h(x,A,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(M,R,w,E){if(u(M,R,w,E)===!0){let{__offset:A,value:d}=M;if(Array.isArray(d)){let x=0;for(let T=0;T<d.length;T++){let I=d[T],C=v(I,!0);f(I,M.__data,x),x+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,M.__data)}}function f(M,R,w){if(typeof M==="number"||typeof M==="boolean")R[w]=M;else if(M.isMatrix3)R[w]=M.elements[0],R[w+1]=M.elements[1],R[w+2]=M.elements[2],R[w+3]=0,R[w+4]=M.elements[3],R[w+5]=M.elements[4],R[w+6]=M.elements[5],R[w+7]=0,R[w+8]=M.elements[6],R[w+9]=M.elements[7],R[w+10]=M.elements[8],R[w+11]=0;else if(ArrayBuffer.isView(M))R.set(M.subarray(0,R.length-w),w);else M.toArray(R,w)}function u(M,R,w,E){let A=M.value,d=R+"_"+w;if(Array.isArray(A)){if(E[d]===void 0)E[d]=[];let x=E[d],T=!1;for(let I=0;I<A.length;I++)if(g(A[I],x,I)===!0)T=!0;return T}return g(A,E,d)}function g(M,R,w){if(R[w]===void 0){if(typeof M==="number"||typeof M==="boolean")R[w]=M;else if(ArrayBuffer.isView(M))R[w]=M.slice();else R[w]=M.clone();return!0}else{let E=R[w];if(typeof M==="number"||typeof M==="boolean"){if(E!==M)return R[w]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function b(M){let R=M.uniforms,w=0,E=16;for(let d=0,x=R.length;d<x;d++){let T=Array.isArray(R[d])?R[d]:[R[d]];for(let I=0,C=T.length;I<C;I++){let z=T[I],O=Array.isArray(z.value)?z.value:[z.value],V=Array.isArray(R[d])||Array.isArray(z.value),H=w;for(let G=0,se=O.length;G<se;G++){let q=O[G],K=v(q,V),_e=w%E,B=_e%K.boundary,N=_e+B;if(w+=B,N!==0&&E-N<K.storage)w+=E-N;if(G===0)H=w;w+=K.storage}let ee=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new ee((w-H)/Float32Array.BYTES_PER_ELEMENT),z.__offset=H}}let A=w%E;if(A>0)w+=E-A;return M.__size=w,M.__cache={},this}function v(M,R){let w={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")w.boundary=4,w.storage=4;else if(M.isVector2)w.boundary=8,w.storage=8;else if(M.isVector3||M.isColor)w.boundary=16,w.storage=12;else if(M.isVector4)w.boundary=16,w.storage=16;else if(M.isMatrix3)w.boundary=16,w.storage=48;else if(M.isMatrix4)w.boundary=16,w.storage=64;else if(M.isTexture)Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))w.boundary=16,w.storage=M.byteLength;else Qe("WebGLRenderer: Unsupported uniform value type.",M);if(R===!0)w.boundary=16,w.storage=Math.ceil(w.storage/16)*16;return w}function p(M){let R=M.target;R.removeEventListener("dispose",p),e.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let M in s)e.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function Qx(){if(Ri===null)Ri=new Aa(jx,16,16,Ds,Ai),Ri.name="DFG_LUT",Ri.minFilter=Kn,Ri.magFilter=Kn,Ri.wrapS=pa,Ri.wrapT=pa,Ri.generateMipmaps=!1,Ri.needsUpdate=!0;return Ri}class Oh{constructor(e={}){let{canvas:t=ef(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:u=ui}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let b=u,v=new Set([fc,dc,uc]),p=new Set([ui,rs,Jr,Ps,cc,hc]),m=new Uint32Array(4),M=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,E=null,A=[],d=[],x=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,C=null,z=null,O=null,V=null;this._outputColorSpace=jr;let H=0,ee=0,G=null,se=-1,q=null,K=new kt,_e=new kt,B=null,N=new ut(0),j=0,{width:U,height:X}=t,Q=1,re=null,de=null,ge=new kt(0,0,U,X),fe=new kt(0,0,U,X),Ie=!1,Ve=new Es,Je=new Ra,gt=!1,Ct=!1,Oe=new It,nt=new D,Tt=new kt,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function pn(){return G===null?Q:1}let k=n;function sn(y,L){return t.getContext(y,L)}let vt,Ht,ve,xt,je,st,F,S,_,W,ce,ae,pe,Se,ne,oe,xe,qe,P,ie,he,me,Ae;try{let y={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${rd}`);if(t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",ze,!1),k===null){if(k=sn("webgl2",y),k===null)if(sn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(y){throw t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),et("WebGLRenderer: "+y.message),y}function Ce(){if(vt=new hb(k),vt.init(),he=new qx(k,vt),Ht=new Q_(k,vt,e,he),ve=new Wx(k,vt),Ht.reversedDepthBuffer&&f)ve.buffers.depth.setReversed(!0);z=k.createFramebuffer(),O=k.createFramebuffer(),V=k.createFramebuffer(),xt=new fb(k),je=new Px,st=new Xx(k,vt,ve,je,Ht,he,xt),F=new cb(T),S=new dg(k),me=new J_(k,S),_=new ub(k,S,xt,me),W=new mb(k,_,S,me,xt),qe=new pb(k,Ht,st),ne=new eb(je),ce=new Cx(T,F,vt,Ht,me,ne),ae=new Kx(T,je),pe=new Dx,Se=new Bx(vt),xe=new K_(T,F,ve,W,g,a),oe=new Hx(T,W,Ht),Ae=new Jx(k,xt,Ht,ve),P=new j_(k,vt,xt),ie=new db(k,vt,xt),xt.programs=ce.programs,T.capabilities=Ht,T.extensions=vt,T.properties=je,T.renderLists=pe,T.shadowMap=oe,T.state=ve,T.info=xt}if(b!==ui)x=new _b(b,t.width,t.height,o,i,s);let Le=new Qf(T,k);this.xr=Le,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let y=vt.get("WEBGL_lose_context");if(y)y.loseContext()},this.forceContextRestore=function(){let y=vt.get("WEBGL_lose_context");if(y)y.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(y){if(y===void 0||y===Q)return;Q=y,this.setSize(U,X,!1)},this.getSize=function(y){return y.set(U,X)},this.setSize=function(y,L,te=!0){if(Le.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}if(U=y,X=L,t.width=Math.floor(y*Q),t.height=Math.floor(L*Q),te===!0)t.style.width=y+"px",t.style.height=L+"px";if(x!==null)x.setSize(t.width,t.height);this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(U*Q,X*Q).floor()},this.setDrawingBufferSize=function(y,L,te){if(U=y,X=L,Q=te,t.width=Math.floor(y*te),t.height=Math.floor(L*te),x!==null)x.setSize(t.width,t.height);this.setViewport(0,0,y,L)},this.setEffects=function(y){if(b===ui){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let L=0;L<y.length;L++)if(y[L].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(K)},this.getViewport=function(y){return y.copy(ge)},this.setViewport=function(y,L,te,Z){if(y.isVector4)ge.set(y.x,y.y,y.z,y.w);else ge.set(y,L,te,Z);ve.viewport(K.copy(ge).multiplyScalar(pn()).round())},this.getScissor=function(y){return y.copy(fe)},this.setScissor=function(y,L,te,Z){if(y.isVector4)fe.set(y.x,y.y,y.z,y.w);else fe.set(y,L,te,Z);ve.scissor(_e.copy(fe).multiplyScalar(pn()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(y){ve.setScissorTest(Ie=y)},this.setOpaqueSort=function(y){re=y},this.setTransparentSort=function(y){de=y},this.getClearColor=function(y){return y.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,te=!0){let Z=0;if(y){let J=!1;if(G!==null){let Me=G.texture.format;J=v.has(Me)}if(J){let Me=G.texture.type,Fe=p.has(Me),we=xe.getClearColor(),Pe=xe.getClearAlpha(),{r:Ye,g:tt,b:_t}=we;if(Fe)m[0]=Ye,m[1]=tt,m[2]=_t,m[3]=Pe,k.clearBufferuiv(k.COLOR,0,m);else M[0]=Ye,M[1]=tt,M[2]=_t,M[3]=Pe,k.clearBufferiv(k.COLOR,0,M)}else Z|=k.COLOR_BUFFER_BIT}if(L)Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(te)Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(Z!==0)k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),C=y},this.dispose=function(){if(t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),x!==null)x.dispose();xe.dispose(),pe.dispose(),Se.dispose(),st.dispose(),je.dispose(),F.dispose(),W.dispose(),_.dispose(),me.dispose(),Ae.dispose(),ce.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",gu),Le.removeEventListener("sessionend",_u),xs.stop()};function be(y){y.preventDefault(),jc("WebGLRenderer: Context Lost."),I=!0}function lt(){jc("WebGLRenderer: Context Restored."),I=!1;let y=xt.autoReset,L=oe.enabled,te=oe.autoUpdate,Z=oe.needsUpdate,J=oe.type;Ce(),xt.autoReset=y,oe.enabled=L,oe.autoUpdate=te,oe.needsUpdate=Z,oe.type=J}function ze(y){et("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ee(y){let L=y.target;L.removeEventListener("dispose",Ee),ft(L)}function ft(y){Yt(y),je.remove(y)}function Yt(y){let L=je.get(y).programs;if(L!==void 0){if(L.forEach(function(te){ce.releaseProgram(te)}),y.isShaderMaterial||y.isNodeMaterial)ce.releaseShaderCache(y)}}this.renderBufferDirect=function(y,L,te,Z,J,Me){if(L===null)L=Dt;let Fe=J.isMesh&&J.matrixWorld.determinantAffine()<0,we=im(y,L,te,Z,J);ve.setMaterial(Z,Fe);let Pe=te.index,Ye=1;if(Z.wireframe===!0){if(Pe=_.getWireframeAttribute(te),Pe===void 0)return;Ye=2}let tt=te.drawRange,_t=te.attributes.position,ke=tt.start*Ye,pt=(tt.start+tt.count)*Ye;if(Me!==null)ke=Math.max(ke,Me.start*Ye),pt=Math.min(pt,(Me.start+Me.count)*Ye);if(Pe!==null)ke=Math.max(ke,0),pt=Math.min(pt,Pe.count);else if(_t!==void 0&&_t!==null)ke=Math.max(ke,0),pt=Math.min(pt,_t.count);let zt=pt-ke;if(zt<0||zt===1/0)return;me.setup(J,Z,we,te,Pe);let Ot,Lt=P;if(Pe!==null)Ot=S.get(Pe),Lt=ie,Lt.setIndex(Ot);if(J.isMesh)if(Z.wireframe===!0)ve.setLineWidth(Z.wireframeLinewidth*pn()),Lt.setMode(k.LINES);else Lt.setMode(k.TRIANGLES);else if(J.isLine){let mn=Z.linewidth;if(mn===void 0)mn=1;if(ve.setLineWidth(mn*pn()),J.isLineSegments)Lt.setMode(k.LINES);else if(J.isLineLoop)Lt.setMode(k.LINE_LOOP);else Lt.setMode(k.LINE_STRIP)}else if(J.isPoints)Lt.setMode(k.POINTS);else if(J.isSprite)Lt.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(!vt.get("WEBGL_multi_draw")){let{_multiDrawStarts:mn,_multiDrawCounts:Be,_multiDrawCount:Tn}=J,At=Pe?S.get(Pe).bytesPerElement:1,ys=je.get(Z).currentProgram.getUniforms();for(let gn=0;gn<Tn;gn++)ys.setValue(k,"_gl_DrawID",gn),Lt.render(mn[gn]/At,Be[gn])}else Lt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else if(J.isInstancedMesh)Lt.renderInstances(ke,zt,J.count);else if(te.isInstancedBufferGeometry){let mn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Be=Math.min(te.instanceCount,mn);Lt.renderInstances(ke,zt,Be)}else Lt.render(ke,zt)};function qn(y,L,te,Z){if(C!==null&&y.isNodeMaterial)C.setObject(Z,y);if(gt===!0)ne.setState(y,te,!1);if(y.transparent===!0&&y.side===hi&&y.forceSinglePass===!1)y.side=yn,y.needsUpdate=!0,Ur(y,L,Z),y.side=dr,y.needsUpdate=!0,Ur(y,L,Z),y.side=hi;else Ur(y,L,Z)}this.compile=function(y,L,te=null){if(te===null)te=y;if(C!==null)C.renderStart(y,L,te);if(E=Se.get(te),E.init(L),d.push(E),te.traverseVisible(function(J){if(J.isLight&&J.layers.test(L.layers)){if(E.pushLight(J),J.castShadow)E.pushShadow(J)}}),y!==te)y.traverseVisible(function(J){if(J.isLight&&J.layers.test(L.layers)){if(E.pushLight(J),J.castShadow)E.pushShadow(J)}});if(E.setupLights(),C!==null)C.updateLights(E.state.lightsArray);if(Ct=this.localClippingEnabled,gt=ne.init(this.clippingPlanes,Ct),gt===!0)ne.setGlobalState(this.clippingPlanes,L);if(C!==null)oe.render(E.state.shadowsArray,te,L);let Z=new Set;if(y.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Me=J.material;if(Me)if(Array.isArray(Me))for(let Fe=0;Fe<Me.length;Fe++){let we=Me[Fe];qn(we,te,L,J),Z.add(we)}else qn(Me,te,L,J),Z.add(Me)}),E=d.pop(),C!==null)C.renderEnd();return Z},this.compileAsync=function(y,L,te=null){let Z=this.compile(y,L,te);return new Promise((J)=>{function Me(){if(Z.forEach(function(Fe){let Pe=je.get(Fe).currentProgram;if(Pe===void 0||Pe.isReady())Z.delete(Fe)}),Z.size===0){J(y);return}setTimeout(Me,10)}if(vt.get("KHR_parallel_shader_compile")!==null)Me();else setTimeout(Me,10)})};let Ml=null;function tm(y){if(Ml)Ml(y)}function gu(){xs.stop()}function _u(){xs.start()}let xs=new Of;if(xs.setAnimationLoop(tm),typeof self<"u")xs.setContext(self);this.setAnimationLoop=function(y){Ml=y,Le.setAnimationLoop(y),y===null?xs.stop():xs.start()},Le.addEventListener("sessionstart",gu),Le.addEventListener("sessionend",_u),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(C!==null)C.renderStart(y,L);let te=Le.enabled===!0&&Le.isPresenting===!0,Z=x!==null&&(G===null||te)&&x.begin(T,G);if(y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(L.parent===null&&L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(Le.enabled===!0&&Le.isPresenting===!0&&(x===null||x.isCompositing()===!1)){if(Le.cameraAutoUpdate===!0)Le.updateCamera(L);L=Le.getCamera()}if(y.isScene===!0)y.onBeforeRender(T,y,L,G);if(E=Se.get(y,d.length),E.init(L),E.state.textureUnits=st.getTextureUnits(),d.push(E),Oe.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera)Je.setFromArrayCamera(L);else Ve.setFromProjectionMatrix(Oe,Jc,L.reversedDepth);if(Ct=this.localClippingEnabled,gt=ne.init(this.clippingPlanes,Ct),w=pe.get(y,A.length),w.init(),A.push(w),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Fe=T.xr.getDepthSensingMesh();if(Fe!==null)wl(Fe,L,-1/0,T.sortObjects)}if(wl(y,L,0,T.sortObjects),w.finish(),C!==null)C.updateLights(E.state.lightsArray);if(T.sortObjects===!0)w.sort(re,de);if(qt=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,qt)xe.addToRenderList(w,y);if(this.info.autoReset===!0)this.info.reset();if(gt===!0)ne.beginShadows();let J=E.state.shadowsArray;if(oe.render(J,y,L),gt===!0)ne.endShadows();if((Z&&x.hasRenderPass())===!1){let Fe=w.opaque,we=w.transmissive;if(E.setupLights(),L.isArrayCamera){let Pe=L.cameras;if(we.length>0)for(let Ye=0,tt=Pe.length;Ye<tt;Ye++){let _t=Pe[Ye];xu(Fe,we,y,_t)}if(qt)xe.render(y);for(let Ye=0,tt=Pe.length;Ye<tt;Ye++){let _t=Pe[Ye];bu(w,y,_t,_t.viewport)}}else{if(we.length>0)xu(Fe,we,y,L);if(qt)xe.render(y);bu(w,y,L)}}if(G!==null&&ee===0)st.updateMultisampleRenderTarget(G),st.updateRenderTargetMipmap(G);if(Z)x.end(T);if(y.isScene===!0)y.onAfterRender(T,y,L);if(me.resetDefaultState(),se=-1,q=null,d.pop(),d.length>0){if(E=d[d.length-1],st.setTextureUnits(E.state.textureUnits),gt===!0)ne.setGlobalState(T.clippingPlanes,E.state.camera)}else E=null;if(A.pop(),A.length>0)w=A[A.length-1];else w=null;if(C!==null)C.renderEnd()};function wl(y,L,te,Z){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)te=y.renderOrder;else if(y.isLOD){if(y.autoUpdate===!0)y.update(L)}else if(y.isLight){if(E.pushLight(y),y.castShadow)E.pushShadow(y)}else if(y.isSprite){let Fe=L.isArrayCamera?Je:Ve;if(!y.frustumCulled||y.intersectsFrustum(Fe)){if(Z)Tt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Oe);let we=W.update(y),Pe=y.material;if(Pe.visible)w.push(y,we,Pe,te,Tt.z,null,L)}}else if(y.isMesh||y.isLine||y.isPoints){let Fe=L.isArrayCamera?Je:Ve;if(!y.frustumCulled||y.intersectsFrustum(Fe)){let we=W.update(y),Pe=y.material;if(Z){if(y.boundingSphere!==void 0){if(y.boundingSphere===null)y.computeBoundingSphere();Tt.copy(y.boundingSphere.center)}else{if(we.boundingSphere===null)we.computeBoundingSphere();Tt.copy(we.boundingSphere.center)}Tt.applyMatrix4(y.matrixWorld).applyMatrix4(Oe)}if(Array.isArray(Pe)){let Ye=we.groups;for(let tt=0,_t=Ye.length;tt<_t;tt++){let ke=Ye[tt],pt=Pe[ke.materialIndex];if(pt&&pt.visible)w.push(y,we,pt,te,Tt.z,ke,L)}}else if(Pe.visible)w.push(y,we,Pe,te,Tt.z,null,L)}}}let Me=y.children;for(let Fe=0,we=Me.length;Fe<we;Fe++)wl(Me[Fe],L,te,Z)}function bu(y,L,te,Z){let{opaque:J,transmissive:Me,transparent:Fe}=y;if(E.setupLightsView(te),gt===!0)ne.setGlobalState(T.clippingPlanes,te);if(Z)ve.viewport(K.copy(Z));if(J.length>0)Fo(J,L,te);if(Me.length>0)Fo(Me,L,te);if(Fe.length>0)Fo(Fe,L,te);ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function xu(y,L,te,Z){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){let ke=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new Jn(1,1,{generateMipmaps:!0,type:ke?Ai:ui,minFilter:pr,samples:Math.max(4,Ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Me=E.state.transmissionRenderTarget[Z.id],Fe=Z.viewport||K;Me.setSize(Fe.z*T.transmissionResolutionScale,Fe.w*T.transmissionResolutionScale);let we=T.getRenderTarget(),Pe=T.getActiveCubeFace(),Ye=T.getActiveMipmapLevel();if(T.setRenderTarget(Me),T.getClearColor(N),j=T.getClearAlpha(),j<1)T.setClearColor(16777215,0.5);if(T.clear(),qt)xe.render(te);let tt=T.toneMapping;T.toneMapping=wi;let _t=Z.viewport;if(Z.viewport!==void 0)Z.viewport=void 0;if(E.setupLightsView(Z),gt===!0)ne.setGlobalState(T.clippingPlanes,Z);if(Fo(y,te,Z),st.updateMultisampleRenderTarget(Me),st.updateRenderTargetMipmap(Me),vt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let pt=0,zt=L.length;pt<zt;pt++){let Ot=L[pt],{object:Lt,geometry:mn,material:Be,group:Tn}=Ot;if(Be.side===hi&&Lt.layers.test(Z.layers)){let At=Be.side;Be.side=yn,Be.needsUpdate=!0,yu(Lt,te,Z,mn,Be,Tn),Be.side=At,Be.needsUpdate=!0,ke=!0}}if(ke===!0)st.updateMultisampleRenderTarget(Me),st.updateRenderTargetMipmap(Me)}if(T.setRenderTarget(we,Pe,Ye),T.setClearColor(N,j),_t!==void 0)Z.viewport=_t;T.toneMapping=tt}function Fo(y,L,te){let Z=L.isScene===!0?L.overrideMaterial:null;for(let J=0,Me=y.length;J<Me;J++){let Fe=y[J],{object:we,geometry:Pe,group:Ye}=Fe,tt=Fe.material;if(tt.allowOverride===!0&&Z!==null)tt=Z;if(we.layers.test(te.layers))yu(we,L,te,Pe,tt,Ye)}}function yu(y,L,te,Z,J,Me){if(C!==null&&J.isNodeMaterial)C.setObject(y,J);if(y.onBeforeRender(T,L,te,Z,J,Me),y.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),J.onBeforeRender(T,L,te,Z,y,Me),J.transparent===!0&&J.side===hi&&J.forceSinglePass===!1)J.side=yn,J.needsUpdate=!0,T.renderBufferDirect(te,L,Z,J,y,Me),J.side=dr,J.needsUpdate=!0,T.renderBufferDirect(te,L,Z,J,y,Me),J.side=hi;else T.renderBufferDirect(te,L,Z,J,y,Me);y.onAfterRender(T,L,te,Z,J,Me)}function vu(y){let L=0;for(let te of y)if(te.texture!==null)L++;return L}function Ur(y,L,te){if(L.isScene!==!0)L=Dt;let Z=je.get(y),J=E.state.lights,Me=E.state.shadowsArray,Fe=J.state.version,we=ce.getParameters(y,J.state,Me,L,te,E.state.lightProbeGridArray),Pe=ce.getProgramCacheKey(we),Ye=Z.programs;Z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,Z.fog=L.fog;let tt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;if(Z.envMap=F.get(y.envMap||Z.environment,tt),Z.envMapRotation=Z.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Ye===void 0)y.addEventListener("dispose",Ee),Ye=new Map,Z.programs=Ye,Z.programVariants=new Map;let _t=Ye.get(Pe);if(_t!==void 0){if(Z.currentProgram===_t&&Z.lightsStateVersion===Fe)return Mu(y,we),_t}else{if(we.uniforms=ce.getUniforms(y),C!==null&&y.isNodeMaterial)C.build(y,te,we);y.onBeforeCompile(we,T),_t=ce.acquireProgram(we,Pe),Ye.set(Pe,_t),Z.uniforms=we.uniforms}let ke=Z.uniforms;if(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)ke.clippingPlanes=ne.uniform;if(Mu(y,we),Z.needsLights=rm(y),Z.lightsStateVersion=Fe,Z.needsLights)ke.ambientLightColor.value=J.state.ambient,ke.sunLights.value=J.state.sun,ke.sunLightShadows.value=J.state.sunShadow,ke.directionalLights.value=J.state.directional,ke.directionalLightShadows.value=J.state.directionalShadow,ke.spotLights.value=J.state.spot,ke.spotLightShadows.value=J.state.spotShadow,ke.rectAreaLights.value=J.state.rectArea,ke.ltc_1.value=J.state.rectAreaLTC1,ke.ltc_2.value=J.state.rectAreaLTC2,ke.pointLights.value=J.state.point,ke.pointLightShadows.value=J.state.pointShadow,ke.hemisphereLights.value=J.state.hemi,ke.sunShadowMatrix.value=J.state.sunShadowMatrix,ke.sunShadowCascade.value=J.state.sunShadowCascade,ke.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ke.spotLightMatrix.value=J.state.spotLightMatrix,ke.spotLightMap.value=J.state.spotLightMap,ke.pointShadowMatrix.value=J.state.pointShadowMatrix;return Z.numLightProbeGrids=vu(E.state.lightProbeGridArray),Z.currentProgram=_t,Z.uniformsList=null,_t}function nm(y,L,te,Z,J){let Me=je.get(y),Fe=Me.currentProgram.id+","+Z+","+J,we=Me.programVariants.get(Fe);if(we===void 0)we=Ur(y,L,te),Me.programVariants.set(Fe,we);else Me.currentProgram=we,Me.uniformsList=null,Me.outputColorSpace=Z,Me.toneMapping=J;return we}function Su(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=lo.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function Mu(y,L){let te=je.get(y);te.outputColorSpace=L.outputColorSpace,te.batching=L.batching,te.batchingColor=L.batchingColor,te.instancing=L.instancing,te.instancingColor=L.instancingColor,te.instancingMorph=L.instancingMorph,te.skinning=L.skinning,te.morphTargets=L.morphTargets,te.morphNormals=L.morphNormals,te.morphColors=L.morphColors,te.morphTargetsCount=L.morphTargetsCount,te.numClippingPlanes=L.numClippingPlanes,te.numIntersection=L.numClipIntersection,te.vertexAlphas=L.vertexAlphas,te.vertexTangents=L.vertexTangents,te.toneMapping=L.toneMapping}function im(y,L,te,Z,J){if(L.isScene!==!0)L=Dt;st.resetTextureUnits();let Me=L.fog,Fe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?L.environment:null,we=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:bt.workingColorSpace,Pe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ye=F.get(Z.envMap||Fe,Pe),tt=Z.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,_t=!!te.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ke=!!te.morphAttributes.position,pt=!!te.morphAttributes.normal,zt=!!te.morphAttributes.color,Ot=wi;if(Z.toneMapped){if(G===null||G.isXRRenderTarget===!0)Ot=T.toneMapping}let Lt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,mn=Lt!==void 0?Lt.length:0,Be=je.get(Z),Tn=E.state.lights;if(gt===!0){if(Ct===!0||y!==q){let Bt=y===q&&Z.id===se;ne.setState(Z,y,Bt)}}let At=!1,ys=!1;if(Z.version===Be.__version){if(Be.needsLights&&Be.lightsStateVersion!==Tn.state.version)At=!0;else if(J.isBatchedMesh&&Be.batching===!1)At=!0;else if(!J.isBatchedMesh&&Be.batching===!0)At=!0;else if(J.isBatchedMesh&&Be.batchingColor===!0&&J._colorsTexture===null)At=!0;else if(J.isBatchedMesh&&Be.batchingColor===!1&&J._colorsTexture!==null)At=!0;else if(J.isInstancedMesh&&Be.instancing===!1)At=!0;else if(!J.isInstancedMesh&&Be.instancing===!0)At=!0;else if(J.isSkinnedMesh&&Be.skinning===!1)At=!0;else if(!J.isSkinnedMesh&&Be.skinning===!0)At=!0;else if(J.isInstancedMesh&&Be.instancingColor===!0&&J.instanceColor===null)At=!0;else if(J.isInstancedMesh&&Be.instancingColor===!1&&J.instanceColor!==null)At=!0;else if(J.isInstancedMesh&&Be.instancingMorph===!0&&J.morphTexture===null)At=!0;else if(J.isInstancedMesh&&Be.instancingMorph===!1&&J.morphTexture!==null)At=!0;else if(Be.envMap!==Ye)At=!0;else if(Z.fog===!0&&Be.fog!==Me)At=!0;else if(Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ne.numPlanes||Be.numIntersection!==ne.numIntersection))At=!0;else if(Be.vertexAlphas!==tt)At=!0;else if(Be.vertexTangents!==_t)At=!0;else if(Be.morphTargets!==ke)At=!0;else if(Be.morphNormals!==pt)At=!0;else if(Be.morphColors!==zt)At=!0;else if(Be.morphTargetsCount!==mn)At=!0;else if(Be.numLightProbeGrids!==vu(E.state.lightProbeGridArray))At=!0;else if(Be.outputColorSpace!==we||Be.toneMapping!==Ot)ys=!0}else At=!0,Be.__version=Z.version;let gn=Be.currentProgram;if(At===!0||ys===!0){if(gn=ys===!0?nm(Z,L,J,we,Ot):Ur(Z,L,J),C&&Z.isNodeMaterial)C.onUpdateProgram(Z,gn,Be)}let Bo=!1,Ji=!1,vs=!1,St=gn.getUniforms(),rn=Be.uniforms;if(ve.useProgram(gn.program))Bo=!0,Ji=!0,vs=!0;if(Z.id!==se)se=Z.id,Ji=!0;if(Bo||q!==y){if(ve.buffers.depth.getReversed()&&y.reversedDepth!==!0)y._reversedDepth=!0,y.updateProjectionMatrix();St.setValue(k,"projectionMatrix",y.projectionMatrix),St.setValue(k,"viewMatrix",y.matrixWorldInverse);let jt=St.map.cameraPosition;if(jt!==void 0)jt.setValue(k,nt.setFromMatrixPosition(y.matrixWorld));if(Ht.logarithmicDepthBuffer)St.setValue(k,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2));if(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)St.setValue(k,"isOrthographic",y.isOrthographicCamera===!0);if(q!==y)q=y,Ji=!0,vs=!0}if(Be.needsLights){if(Tn.state.sunShadowMap.length>0)St.setValue(k,"sunShadowMap",Tn.state.sunShadowMap,st);if(Tn.state.directionalShadowMap.length>0)St.setValue(k,"directionalShadowMap",Tn.state.directionalShadowMap,st);if(Tn.state.spotShadowMap.length>0)St.setValue(k,"spotShadowMap",Tn.state.spotShadowMap,st);if(Tn.state.pointShadowMap.length>0)St.setValue(k,"pointShadowMap",Tn.state.pointShadowMap,st)}if(J.isSkinnedMesh){St.setOptional(k,J,"bindMatrix"),St.setOptional(k,J,"bindMatrixInverse");let Bt=J.skeleton;if(Bt){if(Bt.boneTexture===null)Bt.computeBoneTexture();St.setValue(k,"boneTexture",Bt.boneTexture,st)}}if(J.isBatchedMesh){if(St.setOptional(k,J,"batchingTexture"),St.setValue(k,"batchingTexture",J._matricesTexture,st),St.setOptional(k,J,"batchingIdTexture"),St.setValue(k,"batchingIdTexture",J._indirectTexture,st),St.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null)St.setValue(k,"batchingColorTexture",J._colorsTexture,st)}let ri=te.morphAttributes;if(ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)qe.update(J,te,gn);if(Ji||Be.receiveShadow!==J.receiveShadow)Be.receiveShadow=J.receiveShadow,St.setValue(k,"receiveShadow",J.receiveShadow);if((Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&L.environment!==null)rn.envMapIntensity.value=L.environmentIntensity;if(rn.dfgLUT!==void 0)rn.dfgLUT.value=Qx();if(Ji){if(St.setValue(k,"toneMappingExposure",T.toneMappingExposure),Be.needsLights)sm(rn,vs);if(Me&&Z.fog===!0)ae.refreshFogUniforms(rn,Me);if(ae.refreshMaterialUniforms(rn,Z,Q,X,E.state.transmissionRenderTarget[y.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Bt=R,jt=0;for(let xi of E.state.lightProbeGridArray){if(xi.texture===null)continue;Bt.textures[jt]=xi.texture,Bt.min[jt]=xi.boundingBox.min,Bt.max[jt]=xi.boundingBox.max,Bt.resolution[jt]=xi.resolution,Bt.intensity[jt]=xi.intensity,jt++}for(let xi in Bt)Bt[xi].length=jt;rn.probesSH.value=Bt.textures,rn.probesMin.value=Bt.min,rn.probesMax.value=Bt.max,rn.probesResolution.value=Bt.resolution,rn.probesIntensity.value=Bt.intensity}lo.upload(k,Su(Be),rn,st)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0)lo.upload(k,Su(Be),rn,st),Z.uniformsNeedUpdate=!1;if(Z.isSpriteMaterial)St.setValue(k,"center",J.center);if(St.setValue(k,"modelViewMatrix",J.modelViewMatrix),St.setValue(k,"normalMatrix",J.normalMatrix),St.setValue(k,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Bt=Z.uniformsGroups;for(let jt=0,xi=Bt.length;jt<xi;jt++){let Tu=Bt[jt];Ae.update(Tu,gn),Ae.bind(Tu,gn)}}return gn}function sm(y,L){y.ambientLightColor.needsUpdate=L,y.sunLights.needsUpdate=L,y.sunLightShadows.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function rm(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(y,L,te){let Z=je.get(y);if(Z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1)Z.__useRenderToTexture=!1;je.get(y.texture).__webglTexture=L,je.get(y.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:te,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let te=je.get(y);te.__webglFramebuffer=L,te.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,te=0){G=y,H=L,ee=te;let Z=null,J=!1,Me=!1;if(y){let we=je.get(y);if(we.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(k.FRAMEBUFFER,we.__webglFramebuffer),K.copy(y.viewport),_e.copy(y.scissor),B=y.scissorTest,ve.viewport(K),ve.scissor(_e),ve.setScissorTest(B),se=-1;return}else if(we.__webglFramebuffer===void 0)st.setupRenderTarget(y);else if(we.__hasExternalTextures)st.rebindTextures(y,je.get(y.texture).__webglTexture,je.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let tt=y.depthTexture;if(we.__boundDepthTexture!==tt){if(tt!==null&&je.has(tt)&&(y.width!==tt.image.width||y.height!==tt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(y)}}let Pe=y.texture;if(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)Me=!0;let Ye=je.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget){if(Array.isArray(Ye[L]))Z=Ye[L][te];else Z=Ye[L];J=!0}else if(y.samples>0&&st.useMultisampledRTT(y)===!1)Z=je.get(y).__webglMultisampledFramebuffer;else if(Array.isArray(Ye))Z=Ye[te];else Z=Ye;K.copy(y.viewport),_e.copy(y.scissor),B=y.scissorTest}else K.copy(ge).multiplyScalar(Q).round(),_e.copy(fe).multiplyScalar(Q).round(),B=Ie;if(te!==0)Z=z;if(ve.bindFramebuffer(k.FRAMEBUFFER,Z))ve.drawBuffers(y,Z);if(ve.viewport(K),ve.scissor(_e),ve.setScissorTest(B),J){let we=je.get(y.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+L,we.__webglTexture,te)}else if(Me){let we=L;for(let Pe=0;Pe<y.textures.length;Pe++){let Ye=je.get(y.textures[Pe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Pe,Ye.__webglTexture,te,we)}}else if(y!==null&&te!==0){let we=je.get(y.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,we.__webglTexture,te)}se=-1};function wu(y){let L=je.get(y);if(L.__readFormat!==y.format||L.__readType!==y.type)L.__readFormat=y.format,L.__readType=y.type,L.__formatReadable=Ht.textureFormatReadable(y.format),L.__typeReadable=Ht.textureTypeReadable(y.type);return L}if(this.readRenderTargetPixels=function(y,L,te,Z,J,Me,Fe,we=0){if(!(y&&y.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=je.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Fe!==void 0)Pe=Pe[Fe];if(Array.isArray(Pe))Pe=Pe[0];if(Pe){let Ye=ve.getBoundFramebuffer(k.READ_FRAMEBUFFER);ve.bindFramebuffer(k.READ_FRAMEBUFFER,Pe);try{let tt=y.textures[we],{format:_t,type:ke}=tt;if(y.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+we);let pt=wu(tt);if(pt.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(L>=0&&L<=y.width-Z&&(te>=0&&te<=y.height-J))k.readPixels(L,te,Z,J,he.convert(_t),he.convert(ke),Me)}finally{ve.bindFramebuffer(k.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(y,L,te,Z,J,Me,Fe,we=0){if(!(y&&y.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=je.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Fe!==void 0)Pe=Pe[Fe];if(Array.isArray(Pe))Pe=Pe[0];if(Pe)if(L>=0&&L<=y.width-Z&&(te>=0&&te<=y.height-J)){let Ye=ve.getBoundFramebuffer(k.READ_FRAMEBUFFER);ve.bindFramebuffer(k.READ_FRAMEBUFFER,Pe);let tt=y.textures[we],{format:_t,type:ke}=tt;if(y.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+we);let pt=wu(tt);if(pt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,zt),k.bufferData(k.PIXEL_PACK_BUFFER,Me.byteLength,k.STREAM_READ),k.readPixels(L,te,Z,J,he.convert(_t),he.convert(ke),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(k.READ_FRAMEBUFFER,Ye);let Ot=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await nf(k,Ot,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,zt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Me),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(zt),k.deleteSync(Ot),Me}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,te=0){let Z=Math.pow(2,-te),J=Math.floor(y.image.width*Z),Me=Math.floor(y.image.height*Z),Fe=L!==null?L.x:0,we=L!==null?L.y:0;st.setTexture2D(y,0),ve.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,te,0,0,Fe,we,J,Me),ve.unbindTexture()},this.copyTextureToTexture=function(y,L,te=null,Z=null,J=0,Me=0){let Fe,we,Pe,Ye,tt,_t,ke,pt,zt,Ot=y.isCompressedTexture?y.mipmaps[Me]:y.image;if(te!==null)Fe=te.max.x-te.min.x,we=te.max.y-te.min.y,Pe=te.isBox3?te.max.z-te.min.z:1,Ye=te.min.x,tt=te.min.y,_t=te.isBox3?te.min.z:0;else{let St=Math.pow(2,-J);if(Fe=Math.floor(y.width*St),we=Math.floor(y.height*St),y.isDataArrayTexture)Pe=Ot.depth;else if(y.isData3DTexture)Pe=Math.floor(Ot.depth*St);else Pe=1;Ye=0,tt=0,_t=0}if(Z!==null)ke=Z.x,pt=Z.y,zt=Z.z;else ke=0,pt=0,zt=0;let Lt=he.convert(L.format),mn=he.convert(L.type),Be;if(L.isData3DTexture)st.setTexture3D(L,0),Be=k.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)st.setTexture2DArray(L,0),Be=k.TEXTURE_2D_ARRAY;else st.setTexture2D(L,0),Be=k.TEXTURE_2D;ve.activeTexture(k.TEXTURE0),ve.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,L.flipY),ve.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ve.pixelStorei(k.UNPACK_ALIGNMENT,L.unpackAlignment);let Tn=ve.getParameter(k.UNPACK_ROW_LENGTH),At=ve.getParameter(k.UNPACK_IMAGE_HEIGHT),ys=ve.getParameter(k.UNPACK_SKIP_PIXELS),gn=ve.getParameter(k.UNPACK_SKIP_ROWS),Bo=ve.getParameter(k.UNPACK_SKIP_IMAGES);ve.pixelStorei(k.UNPACK_ROW_LENGTH,Ot.width),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ot.height),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,Ye),ve.pixelStorei(k.UNPACK_SKIP_ROWS,tt),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,_t);let Ji=y.isDataArrayTexture||y.isData3DTexture,vs=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let St=je.get(y),rn=je.get(L),ri=je.get(St.__renderTarget),Bt=je.get(rn.__renderTarget);ve.bindFramebuffer(k.READ_FRAMEBUFFER,ri.__webglFramebuffer),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let jt=0;jt<Pe;jt++){if(Ji)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,je.get(y).__webglTexture,J,_t+jt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,je.get(L).__webglTexture,Me,zt+jt);k.blitFramebuffer(Ye,tt,Ye+Fe,tt+we,ke,pt,ke+Fe,pt+we,k.DEPTH_BUFFER_BIT,k.NEAREST)}ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||y.isRenderTargetTexture||je.has(y)){let St=je.get(y),rn=je.get(L);ve.bindFramebuffer(k.READ_FRAMEBUFFER,O),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,V);for(let ri=0;ri<Pe;ri++){if(Ji)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,St.__webglTexture,J,_t+ri);else k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,St.__webglTexture,J);if(vs)k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rn.__webglTexture,Me,zt+ri);else k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,rn.__webglTexture,Me);if(J!==0)k.blitFramebuffer(Ye,tt,Ye+Fe,tt+we,ke,pt,ke+Fe,pt+we,k.COLOR_BUFFER_BIT,k.NEAREST);else if(vs)k.copyTexSubImage3D(Be,Me,ke,pt,zt+ri,Ye,tt,Fe,we);else k.copyTexSubImage2D(Be,Me,ke,pt,Ye,tt,Fe,we)}ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(vs)if(y.isDataTexture||y.isData3DTexture)k.texSubImage3D(Be,Me,ke,pt,zt,Fe,we,Pe,Lt,mn,Ot.data);else if(L.isCompressedArrayTexture)k.compressedTexSubImage3D(Be,Me,ke,pt,zt,Ot.width,Ot.height,Pe,Lt,Ot.data);else k.texSubImage3D(Be,Me,ke,pt,zt,Fe,we,Pe,Lt,mn,Ot);else if(y.isDataTexture)k.texSubImage2D(k.TEXTURE_2D,Me,ke,pt,Fe,we,Lt,mn,Ot.data);else if(y.isCompressedTexture)k.compressedTexSubImage2D(k.TEXTURE_2D,Me,ke,pt,Ot.width,Ot.height,Lt,Ot.data);else k.texSubImage2D(k.TEXTURE_2D,Me,ke,pt,Fe,we,Lt,mn,Ot);if(ve.pixelStorei(k.UNPACK_ROW_LENGTH,Tn),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,At),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,ys),ve.pixelStorei(k.UNPACK_SKIP_ROWS,gn),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,Bo),Me===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0)k.generateMipmap(Be);ve.unbindTexture()},this.initRenderTarget=function(y){if(je.get(y).__webglFramebuffer===void 0)st.setupRenderTarget(y)},this.initTexture=function(y){if(y.isCubeTexture)st.setTextureCube(y,0);else if(y.isData3DTexture)st.setTexture3D(y,0);else if(y.isDataArrayTexture||y.isCompressedArrayTexture)st.setTexture2DArray(y,0);else st.setTexture2D(y,0);ve.unbindTexture()},this.resetState=function(){H=0,ee=0,G=null,ve.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}var tp={type:"change"},Bh={type:"start"},ip={type:"end"},ja=new no,np=new $n,ey=Math.cos(70*th.DEG2RAD),tn=new D,In=2*Math.PI,Et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fh=0.000001;class kh extends Xa{constructor(e,t=null){super(e,t);if(this.state=Et.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ns.ROTATE,MIDDLE:ns.DOLLY,RIGHT:ns.PAN},this.touches={ONE:is.ROTATE,TWO:is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new En,this._lastTargetPosition=new D,this._quat=new En().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ro,this._sphericalDelta=new ro,this._scale=1,this._panOffset=new D,this._rotateStart=new Ne,this._rotateEnd=new Ne,this._rotateDelta=new Ne,this._panStart=new Ne,this._panEnd=new Ne,this._panDelta=new Ne,this._dollyStart=new Ne,this._dollyEnd=new Ne,this._dollyDelta=new Ne,this._dollyDirection=new D,this._mouse=new Ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ny.bind(this),this._onPointerDown=ty.bind(this),this._onPointerUp=iy.bind(this),this._onContextMenu=hy.bind(this),this._onMouseWheel=oy.bind(this),this._onKeyDown=ay.bind(this),this._onTouchStart=ly.bind(this),this._onTouchMove=cy.bind(this),this._onMouseDown=sy.bind(this),this._onMouseMove=ry.bind(this),this._interceptControlDown=uy.bind(this),this._interceptControlUp=dy.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(e){if(this._cursorStyle=e,e==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=Et.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(tp),this.update(),this.state=Et.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;if(tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===Et.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=In;else if(n>Math.PI)n-=In;if(i<-Math.PI)i+=In;else if(i>Math.PI)i-=In;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=tn.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(ja.origin.copy(this.object.position),ja.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ja.direction))<ey)this.object.lookAt(this.target);else np.setFromNormalAndCoplanarPoint(this.object.up,this.target),ja.intersectPlane(np,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Fh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fh||this._lastTargetPosition.distanceToSquared(this.target)>Fh)return this.dispatchEvent(tp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return In/60*this.autoRotateSpeed*e;else return In/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){if(this.screenSpacePanning===!0)tn.setFromMatrixColumn(t,1);else tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn);tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;tn.copy(i).sub(this.target);let s=tn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,o=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Ne,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function ty(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function ny(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function iy(e){switch(this._removePointer(e),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ip),this.state=Et.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function sy(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Et.DOLLY;break;case ns.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Et.ROTATE}break;case ns.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Et.PAN}break;default:this.state=Et.NONE}if(this.state!==Et.NONE)this.dispatchEvent(Bh)}function ry(e){switch(this.state){case Et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function oy(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==Et.NONE)return;e.preventDefault(),this.dispatchEvent(Bh),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(ip)}function ay(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function ly(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case is.ROTATE:if(this.enableRotate===!1){this.state=Et.NONE;break}this._handleTouchStartRotate(e),this.state=Et.TOUCH_ROTATE;break;case is.PAN:if(this.enablePan===!1){this.state=Et.NONE;break}this._handleTouchStartPan(e),this.state=Et.TOUCH_PAN;break;default:this.state=Et.NONE}break;case 2:switch(this.touches.TWO){case is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Et.TOUCH_DOLLY_PAN;break;case is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Et.TOUCH_DOLLY_ROTATE;break;default:this.state=Et.NONE}break;default:this.state=Et.NONE}if(this.state!==Et.NONE)this.dispatchEvent(Bh)}function cy(e){switch(this._trackPointer(e),this.state){case Et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Et.NONE}}function hy(e){if(this.enabled===!1)return;e.preventDefault()}function uy(e){if(e.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function dy(e){if(e.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class zh extends gr{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let e=new jn;e.deleteAttribute("uv");let t=new Os({side:yn}),n=new Os,i=new Va(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new Wt(e,t);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new Ea(e,n,6),o=new An;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new Wt(e,yr(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new Wt(e,yr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new Wt(e,yr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let h=new Wt(e,yr(43));h.position.set(-0.462,8.89,14.52),h.scale.set(4.38,5.441,0.088),this.add(h);let f=new Wt(e,yr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,0.1),this.add(f);let u=new Wt(e,yr(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){super.dispose();let e=new Set;this.traverse((t)=>{if(t.isMesh)e.add(t.geometry),e.add(t.material)});for(let t of e)t.dispose()}}function yr(e){return new Fa({color:0,emissive:16777215,emissiveIntensity:e})}var co=new D;function ei(e,t,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;co.copy(t),co[i]=0,co.normalize();let c=0.5*o/(o+a),h=1-co.angleTo(e)/l;if(Math.sign(co[n])===1)return h*c;else return a/(o+a)+c+c*(1-h)}class Qa extends jn{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new D,l=new D,c=new D(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,b=new D,v=0.5/r;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*s,h[p+1]=c.y*Math.sign(a.y)+l.y*s,h[p+2]=c.z*Math.sign(a.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:b.set(1,0,0),u[m+0]=ei(b,l,"z","y",s,n),u[m+1]=1-ei(b,l,"y","z",s,t);break;case 1:b.set(-1,0,0),u[m+0]=1-ei(b,l,"z","y",s,n),u[m+1]=1-ei(b,l,"y","z",s,t);break;case 2:b.set(0,1,0),u[m+0]=1-ei(b,l,"x","z",s,e),u[m+1]=ei(b,l,"z","x",s,n);break;case 3:b.set(0,-1,0),u[m+0]=1-ei(b,l,"x","z",s,e),u[m+1]=1-ei(b,l,"z","x",s,n);break;case 4:b.set(0,0,1),u[m+0]=1-ei(b,l,"x","y",s,e),u[m+1]=1-ei(b,l,"y","x",s,t);break;case 5:b.set(0,0,-1),u[m+0]=ei(b,l,"x","y",s,e),u[m+1]=1-ei(b,l,"y","x",s,t);break}}static fromJSON(e){return new Qa(e.width,e.height,e.depth,e.segments,e.radius)}}var Ue=Math.PI,ue=(e,t=0.6,n=0,i={})=>new Os({color:e,roughness:t,metalness:n,...i}),Xt=ue(1513243,0.55),ho=ue(2368554,0.7),Rt=ue(11843775,0.3,0.95),mi=ue(14725194,0.3,0.95),Dn=ue(1118484,0.4),zn=ue(11580603,0.35,0.9),Pi=ue(15921902,0.5),ye=(e,t,n,i=0)=>i?new Qa(e,t,n,3,i):new jn(e,t,n),Xe=(e,t,n=32,i=e)=>new Hi(e,i,t,n),Y=(e,t,n,i=0,s=0,r=0)=>{let o=new Wt(t,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,e.add(o),o},fy=24,nn=(e,t,n,i=fy)=>{let s=document.createElement("canvas");s.width=e*i,s.height=t*i;let r=s.getContext("2d"),o=new Pa(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,e,t),r.textBaseline="middle",n(r,e,t),o.needsUpdate=!0},o.userData.go(),o.colorSpace=jr,o.anisotropy=8,o},it=(e,t,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{e.save(),e.translate(n,i),e.rotate(a),e.fillStyle=r,e.font=`700 ${s}px Cove,Menlo,monospace`,e.textAlign=o,e.fillText(t,0,0),e.restore()},qi=(e,t,n,i,s,r=1.6,o)=>{let a=ue(i,0.5),l=(c)=>ue(16777215,0.45,0.05,{map:nn(t,n,(h)=>{h.fillStyle="#"+new ut(i).getHexString(),h.fillRect(0,0,t,n),c(h,t,n)})});return Y(e,ye(t,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},vr=(e,t,n,i=0.85,s="#d8b25a")=>{e.fillStyle=s,e.beginPath(),e.arc(t,n,i,0,7),e.fill(),e.fillStyle="#1a1a1a",e.beginPath(),e.arc(t,n,i*0.5,0,7),e.fill()},el=(e,t,n,i=1.6,s=0.8,r=Dn)=>{Y(e,ye(i,0.6,s),r,t,0.3,n),Y(e,ye(i*0.22,0.64,s),zn,t-i*0.4,0.32,n),Y(e,ye(i*0.22,0.64,s),zn,t+i*0.4,0.32,n)},sp=(e)=>e.traverse((t)=>{for(let n of[].concat(t.material||[]))n.map?.userData.go?.()});function rp(e=470,t=330){return Y(new Ze,ye(e,3,t,1.4),[0,0,1,0,0,0].map((n)=>n?ue(16777215,0.85,0,{map:nn(e/10,t/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):ue(1906744,0.9)),0,-1.5,8)}function op(e,t){let n=new Oh({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=fa,n.toneMapping=$r,n.toneMappingExposure=0.82,e.prepend(n.domElement);let i=new gr;i.background=new ut(1380395),i.environment=new _r(n).fromScene(new zh,0.04).texture,i.environmentIntensity=0.55;let s=new xn(30,1,5,4000),r=new kh(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new Wa(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-t,right:t,top:t*0.8,bottom:-t*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var Mr="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),wr="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),He=(e)=>(e-12.5)*2.54,mt=(e)=>(e-9.5)*2.54,tl=(e)=>23-e,ot={pinBack:1,sockBack:3,sockFront:13,pinFront:15,extra:16,power:18},Nn={"5V":[1,6],"3V3":[8,11],GND:[13,24]},Gh=[{k:"mic",n:"Microphone",c:16762967,p:{WS:"4",SCK:"5",SD:"6"}},{k:"amp",n:"Amplifier",c:15763770,p:{DIN:"7",BCLK:"15",LRC:"16"}},{k:"blue",n:"Blue button",c:3516392,p:{A:"17"}},{k:"led",n:"Light bar",c:15329774,p:{DIN:"18"}},{k:"knob",n:"Knob press",c:4177762,p:{SW:"8"}},{k:"touch",n:"Touch",c:10124266,p:{T_IRQ:"12",T_DO:"13",T_CS:"14"}},{k:"turn",n:"Knob",c:4177762,p:{CLK:"1",DT:"2"}},{k:"screen",n:"Screen",c:15229108,p:{LED:"42",CS:"41",DC:"40",RESET:"39"}},{k:"red",n:"Red button",c:14826318,p:{A:"38"}},{k:"bus",n:"Screen and touch",c:15229108,p:{SCK:"21",SDI:"47",T_CLK:"21b",T_DIN:"47b"}}],py=[...new Set(Gh.flatMap((e)=>Object.values(e.p)).map((e)=>e.replace("b","")))],my=["21","47"],Sr=(e)=>{let t=Mr.indexOf(e);return t>=0?{c:tl(t),r:ot.pinBack,s:ot.sockBack}:{c:tl(wr.indexOf(e)),r:ot.pinFront,s:ot.sockFront}},il=py.map((e)=>({v:e,...Sr(e),e:my.includes(e)?ot.extra:Sr(e).r})).sort((e,t)=>e.r-t.r||t.c-e.c),Vh=[[9,12,ot.pinBack],[3,4,ot.pinBack],[7,14,ot.pinFront],[2,6,ot.pinFront],[2,6,ot.extra],...Object.values(Nn).map(([e,t])=>[t-e+1,e,ot.power])],Hh=[ot.sockBack,ot.sockFront].flatMap((e)=>[...new Set([2,23,...e==ot.sockBack?[3]:[],...il.filter((t)=>t.s==e).map((t)=>t.c)])].sort((t,n)=>t-n).map((t)=>[t,e])),Wh=[["w_5v","5V",[3,ot.sockBack],[1,ot.power],55],["w_3v3","3V3",[23,ot.sockBack],[11,ot.power],65],["w_gnd","GND",[23,ot.sockFront],[23,ot.power],20]],Ii=(e,t)=>String.fromCharCode(83-t)+e,fo=(e)=>[+e.slice(1),83-e.charCodeAt(0)],nl=(e,t)=>(t==ot.sockBack?Mr:wr)[23-e],uo=(e,t)=>[Ii(e,t),"ESP32 socket, "+(/^\d/.test(nl(e,t))?"pin ":"")+nl(e,t)],hs=(e,t)=>[Ii(t,ot.power),e+" row"],gy=(e,t)=>e==t,ap=(e)=>{let t=(i)=>Hh.some((s)=>s[0]==i&&s[1]==e),n=[];for(let i=22;i>=2;i--)if((t(i)||t(i+1))&&!gy(nl(i,e),nl(i+1,e)))n.push([...uo(i+1,e),...uo(i,e),[]]);return n},lp=(e)=>il.flatMap((t,n)=>t.s!=e?[]:[[...uo(t.c,e),Ii(t.c,t.r),"wire pin "+t.v,["links:"+n]],...t.e!=t.r?[[...uo(t.c,e),Ii(t.c,t.e),"second wire pin "+t.v,["links:"+n]]]:[]]),VM=[{k:"jback",n:"Back row: pin wires",ok:1,step:8,p:lp(ot.sockBack)},{k:"jfront",n:"Front row: pin wires",ok:1,step:8,p:lp(ot.sockFront)},{k:"nback",n:"Back row: neighbours",step:8,p:ap(ot.sockBack)},{k:"nfront",n:"Front row: neighbours",step:8,p:ap(ot.sockFront)},{k:"rails",n:"The 3 power rows, end to end",ok:1,step:11,p:Object.entries(Nn).map(([e,[t,n]],i)=>[Ii(t,ot.power),e+" row, first pin",Ii(n,ot.power),e+" row, last pin",["rails:"+i]])},{k:"feeds",n:"ESP32 sockets to the power rows",ok:1,step:11,p:Wh.map(([e,t,[n,i]])=>[...uo(n,i),...hs(t,t=="GND"?13:t=="3V3"?8:6),[e]])},{k:"apart",n:"Power rows apart",step:11,p:[[...hs("5V",5),...hs("GND",16),[]],[...hs("3V3",10),...hs("GND",14),[]],[...hs("5V",6),...hs("3V3",8),[]],[Ii(6,ot.extra),"second wire pin 21",...hs("5V",6),[]]]}];var cp=(e)=>String.fromCharCode(64+e),hp=Math.PI,up=(e,t,n,i,s,r,o)=>{e.fillStyle=r,e.beginPath(),e.arc(t,n,i,0,7),e.fill(),e.fillStyle=o,e.beginPath(),e.arc(t,n,s,0,7),e.fill()},_y=(e,t,n,i,s)=>{for(let r=1;r<=24;r++)for(let o=1;o<=18;o++)up(e,35+He(r),t(mt(o)),0.92,s,"#e9ecea","#0b2018");e.fillStyle=n;for(let r of[i,70-i])for(let o=2;o<=17;o++)e.beginPath(),e.roundRect(r-1.5,t(mt(o))-0.85,3,1.7,0.85),e.fill();for(let r of[2.7,67.3])for(let o of[2.7,47.3])up(e,r,o,1.45,1.1,"#cfe3d8","#0b2018")};var Xh={color:675125,col:(e)=>String(e),row:(e)=>cp(19-e),face(e,t){if(_y(e,(n)=>25+(t?-n:n),"#c9cfcb",2.2,0.58),t)return;for(let n=1;n<=24;n++)it(e,String(n),35+He(n),48.5,1.25,"#a9d3bd","center",-hp/2);for(let n=1;n<=18;n++)it(e,cp(19-n),4.45,25+mt(n),1.15,"#a9d3bd","center",-hp/2);it(e,"50X70MM",42.3,1.45,1.6,"#e2f2ea")}};var dp=(e,t,n)=>Y(e,Xe(0.35,1.5,14,0.95),zn,He(t),-2.3,mt(n)).rotation.x=Ue,fp=(e,t,n,i,s)=>{for(let r=0;r<n;r++){let o=He(t+r),a=mt(i);if(s)Y(e,ye(2.44,8.5,2.5),Xt,o,4.25,a),Y(e,ye(1.1,0.2,1.1),ue(328966,0.9),o,8.5,a),Y(e,ye(0.6,3.4,0.3),mi,o,-1.5,a);else Y(e,ye(2.44,2.5,2.5),Xt,o,1.25,a),Y(e,ye(0.64,8.5,0.64),mi,o,4.25,a),Y(e,ye(0.64,3.2,0.64),mi,o,-1.5,a)}},pp=ue(13666894,0.35,0.85),by={"5V":"#ff5d73","3V3":"#ff9f5a",GND:"#b9aef0"},xy=(e)=>"#"+e.toString(16).padStart(6,"0"),yy={w_5v:14826318,w_3v3:15911244,w_gnd:2894390},vy={w_5v:[[1,5],[1,15]],w_3v3:[[11,8.4],[11,15]],w_gnd:[[23.35,14.5],[23.35,16.5]]},Tr=(e,t,n,i=-2.5,s=1.05)=>{let r=Y(e,new kn(s,16,12),zn,He(t),i,mt(n));return r.scale.y=0.8,r},po=()=>{let e=new Ze,t=(s)=>He(tl(s)),n=(s,r,o,a)=>r.forEach((l,c)=>{vr(s,31.5+t(c),o),it(s,l,31.5+t(c),o+a*2.9,l.length>2?1.12:1.45,"#fff","center",-Ue/2)});qi(e,63,28,1381658,(s)=>{n(s,Mr,1.3,1),n(s,wr,26.7,-1),it(s,"USB",4.6,14,1.2,"#fff","center",-Ue/2),it(s,"BOOT",30.9,21.6,1.15),it(s,"RST",36.9,21.6,1.15)},1.4),Y(e,ye(18,3.1,17.4,0.5),Rt,17.4,1.55,0),Y(e,ye(6.4,0.8,18),ue(1908002,0.6),29.6,0.4,0);let i=Y(e,new Bn(16,15),ue(16777215,0.4,0.5,{map:nn(16,15,(s)=>{s.fillStyle="#c9ccd1",s.fillRect(0,0,16,15),it(s,"ESP32-S3-WROOM-1",8,5,1.35,"#333"),it(s,"MCN16R8",8,8,1.6,"#333"),it(s,"FCC ID",8,11,1,"#555")})}),17.4,3.13,0);i.rotation.x=-Ue/2;for(let s of[-6.2,6.2])Y(e,ye(7.6,3.2,9,1.3),Rt,-29.4,1.7,s),Y(e,ye(0.3,1.7,6.6,0.1),Dn,-33.25,1.7,s);for(let s of[-0.6,5.4])Y(e,ye(3.6,1.6,3.6,0.3),Rt,s,0.8,4.4),Y(e,Xe(0.95,0.7),Dn,s,1.9,4.4);Y(e,ye(5,1.6,5,0.3),Pi,-15,0.8,-5),Y(e,ye(5,1,5),Dn,-20.5,0.5,-1.5),Y(e,ye(4,0.9,4),Dn,-14,0.45,4);for(let[s,r]of[[-22,6],[-19,6],[-9,7],[-2,1],[-4.6,6],[1,-6],[-22,-7],[2,-2]])el(e,s,r);for(let s of[-12.7,12.7])for(let r=0;r<22;r++)Y(e,Xe(0.75,0.9,10),zn,t(r),0.4,s),Y(e,ye(0.6,6,0.6),mi,t(r),-3.6,s),Y(e,ye(2.44,2.5,2.5),ue(15254058,0.5),t(r),-2.65,s);return e};function mp(e){e("marks",(t)=>{let n=Y(t,new Bn(70,50),ue(16777215,0.5,0,{transparent:!0,map:nn(70,50,(i)=>{let s=(r,o,a,l,c)=>{i.strokeStyle=c,i.lineWidth=0.55,i.strokeRect(35+He(r)-1.55,25+mt(a)-1.6,He(o)-He(r)+3.1,mt(l)-mt(a)+3.2)};for(let r of Gh){let o=Object.values(r.p).map((l)=>Sr(l.replace("b",""))),a=o.map((l)=>l.c);s(Math.min(...a)+0.12,Math.max(...a)-0.12,o[0].r,r.k=="bus"?ot.extra:o[0].r,xy(r.c))}for(let r in Nn)s(...Nn[r],ot.power,ot.power,by[r])})}),0,0.06,0);n.rotation.x=-Ue/2,n.castShadow=!1}),e("sockets",(t)=>{for(let n of[ot.sockBack,ot.sockFront]){let i=new Ze;fp(i,2,22,n,1),t.add(i)}}),e("sockJoints",(t)=>{for(let[n,i]of Hh)dp(t,n,i)}),e("pins",(t)=>{for(let[n,i,s]of Vh){let r=new Ze;fp(r,i,n,s),t.add(r)}}),e("pinJoints",(t)=>{for(let[n,i,s]of Vh)for(let r=0;r<n;r++)dp(t,i+r,s)}),e("links",(t)=>{for(let n of il){let i=new Ze,s=Math.min(mt(n.s),mt(n.e)),r=Math.max(mt(n.s),mt(n.e));if(Y(i,Xe(0.38,r-s+1.4,12),pp,He(n.c),-2.75,(s+r)/2).rotation.x=Ue/2,Tr(i,n.c,n.s),Tr(i,n.c,n.r),n.e!=n.r)Tr(i,n.c,n.e);t.add(i)}}),e("rails",(t)=>{for(let n in Nn){let[i,s]=Nn[n],r=new Ze;Y(r,Xe(0.45,He(s)-He(i)+1.6,12),pp,(He(i)+He(s))/2,-2.75,mt(ot.power)).rotation.z=Ue/2,t.add(r)}}),e("railDots",(t)=>{for(let n in Nn)for(let i=Nn[n][0];i<=Nn[n][1];i++)Tr(t,i,ot.power)});for(let[t,,n,i]of Wh)e(t,(s)=>{let r=([a,l],c)=>new D(He(a),c,mt(l)),o=new ls([r(n,-2.6),...vy[t].map((a)=>r(a,-4.5)),r(i,-2.9)],!1,"centripetal");Y(s,new cs(o,72,0.85,12),ue(yy[t],0.45)),Tr(s,...n,-2.7,1.15),Tr(s,...i,-3,1.15)})}var Te=(e,t,n)=>{let i=Math.max(0,Math.min(1,(e-t)/(n-t)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function gp({G:e,P:t,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:h,sc:f,cam:u,ctl:g}=op(l,o),b=rp(...a);b.position.z=6,f.add(b,e);for(let X in n)f.add(n[X]);let v=ue(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),p=new Map,m=new D;e.traverse((X)=>X.isMesh&&p.set(X,X.material));let M=0,R=0,w=0,E=0,A=!1,d=0,x=!1,T=0,I=()=>s[M],C=()=>I().play?.d||0,z=()=>{let X=I();for(let Q in t)t[Q].visible=X.on.includes(Q);for(let Q in n)n[Q].visible=X.loose==Q;e.traverse((Q)=>{if(Q.isMesh)Q.material=p.get(Q)});for(let Q of X.hot||[])t[Q].traverse((re)=>{if(re.isMesh)re.material=v})},O=()=>{e.rotation.x=R*Ue,e.position.set(0,9+R*13+Math.sin(R*Ue)*22,I().z||0),e.updateMatrixWorld(!0)},V=()=>{let{clientWidth:X,clientHeight:Q}=l,re=[...I().lab||[],...I().say?.(d)||[]].map(([de,ge,fe,Ie,Ve])=>[de,e.localToWorld(new D(ge,fe,Ie)),Ve]);for(let[de,ge,fe,Ie]of i)if(n[Ie].visible)ge.updateWorldMatrix(!0,!1),re.push([de,ge.localToWorld(fe.clone())]);c.innerHTML=re.map(([de,ge,fe])=>{m.copy(ge).project(u);let Ie=de.length*4.4+12;return`<span class="${fe||""}" style="left:${Math.max(Ie,Math.min(X-Ie,(m.x+1)/2*X)).toFixed(1)}px;top:${((1-m.y)/2*Q).toFixed(1)}px">${de}</span>`}).join("")},H=new xn(24,1,5,500),ee=()=>{let X=I().zoom?.(d);if(!X?.length)return;let{clientWidth:Q,clientHeight:re}=l,de=Math.round(Math.min(190,Q*0.27,re*0.34)),ge=Math.round(de*0.86),fe="";h.setScissorTest(!0),X.forEach((Ie,Ve)=>{let Je=X.length>1?de:de*2+10,gt=Ie.right?Q-10-Je:10+Ve*(Je+10),Ct=Ie.low?re-ge-98:10,Oe=e.localToWorld(new D(...Ie.p));H.aspect=Je/ge,H.position.copy(Oe).add(new D(0,0.95,0.3).normalize().multiplyScalar(Ie.w/H.aspect/2/Math.tan(H.fov*Ue/360))),H.lookAt(Oe),H.updateProjectionMatrix(),H.updateMatrixWorld(),h.setViewport(gt,re-Ct-ge,Je,ge),h.setScissor(gt,re-Ct-ge,Je,ge),h.render(f,H),fe+=`<div class="cu ${Ie.c||""}" style="left:${gt}px;top:${Ct}px;width:${Je}px;height:${ge}px"><b>${Ie.q}</b></div>`+(Ie.marks||[]).map(([nt,Tt,...Dt])=>(m.copy(e.localToWorld(new D(...Dt))).project(H),`<span class="mk" style="left:${(gt+(m.x+1)/2*Je+Tt*Je*0.2).toFixed(1)}px;top:${(Ct+(1-m.y)/2*ge).toFixed(1)}px">${nt}</span>`)).join("")}),h.setScissorTest(!1),h.setViewport(0,0,Q,re),c.insertAdjacentHTML("beforeend",fe)},G=()=>{E||=requestAnimationFrame(()=>{E=0,h.render(f,u),V(),ee()})};g.addEventListener("change",G),g.addEventListener("start",()=>A=!0);let se=()=>{},q=()=>{},K=(X)=>{se(I().on),d=Math.max(0,Math.min(C(),X)),I().play?.f(d),q(),e.updateMatrixWorld(!0),r(C()?d/C():1,x),G()},_e=(X)=>{if(!x)return;let Q=Math.min(0.25,(X-T)/1000);if(T=X,d+Q>=C())x=!1;if(K(d+Q),x)requestAnimationFrame(_e)},B=()=>{if(!C())return;if(d>=C())K(0);x=!0,T=performance.now(),r(d/C(),x),requestAnimationFrame(_e)},N=()=>{x=!1,r(C()?d/C():1,x)},j=()=>{let X=I(),Q=l.clientWidth/l.clientHeight,[re,de,ge,fe=0,Ie=6]=X.view||[94,84,2],Ve=new D(fe,Ie,ge),Je=Math.max(de,re/Q)/2/Math.tan(u.fov*Ue/360)*1.06;return[Ve.clone().addScaledVector((X.dir?new D(...X.dir):new D(0,1,R>0.5?0.34:X.tilt??0.8)).normalize(),Je),Ve]};function U(X=850,Q){cancelAnimationFrame(w);let re=R,de=I().flip?1:0;R=de,O();let[ge,fe]=j(),Ie=u.position.clone(),Ve=g.target.clone(),Je=(Oe)=>{R=re+(de-re)*Oe,O(),u.position.lerpVectors(Ie,ge,Oe),g.target.lerpVectors(Ve,fe,Oe),g.update(),G()};if(!X)return Je(1),Q?.();Je(0);let gt=performance.now(),Ct=(Oe)=>{let nt=Math.max(0,Math.min(1,(Oe-gt)/X));if(Je(Te(nt,0,1)),nt<1)w=requestAnimationFrame(Ct);else Q?.()};w=requestAnimationFrame(Ct)}return new ResizeObserver(()=>{let{clientWidth:X,clientHeight:Q}=l;if(!X||!Q)return;if(h.setSize(X,Q,!1),u.aspect=X/Q,u.updateProjectionMatrix(),!A)U(0);G()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{sp(f),G()}),z(),O(),{STEPS:s,onPose(X,Q){se=X,q=Q},repose(){K(d)},info:()=>{let X=performance.now();return h.render(f,u),h.getContext().finish(),[+(performance.now()-X).toFixed(1),h.info.render.calls]},at:K,play:B,pause:N,get f(){return R},get t(){return d},get d(){return C()},get on(){return x},toggle(){x?N():B()},home(){A=!1,U(600)},step(X,Q=!0){let re=!!I().loose!=!!s[X].loose||!!I().far!=!!s[X].far;N(),I().play?.f(C()),M=X,A=!1,d=0,z(),K(Q?0:C()),U(re?0:850,()=>{if(Q&&M==X)B()})}}}var qh=new Ze,le={};var yt=(e,t)=>{let n=new Ze;t(n),qh.add(n),le[e]=n},_p=(e)=>{yt("board",(t)=>qi(t,70,50,e.color,(n)=>e.face(n),1.6,(n)=>e.face(n,!0))),yt("ruler",(t)=>{for(let n of[1,-1]){let i=Y(t,new Bn(84,62),ue(16777215,0.6,0,{transparent:!0,map:nn(84,62,(s)=>{for(let r=1;r<=24;r++)for(let o of[2.6,59.4]){let a=e.col(r,n<0);it(s,a,42+He(r),o,a.length>1?1.75:2.1,"#ffc857")}for(let r=1;r<=18;r++)for(let o of[3.4,80.6])it(s,e.row(r),o,31+n*mt(r),1.8,"#7cf29a")})}),0,n>0?-0.2:-1.4,0);i.rotation.x=-n*Ue/2,i.castShadow=!1}})},iw=ue(13666894,0.35,0.85),Sy=ue(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8});var zs=new D(0,-1,0),us=(e,t,n,i)=>e.quaternion.setFromUnitVectors(zs,new D(t,n,i).normalize());yt("iron",(e)=>{let t=new Ze;Y(t,Xe(1.3,7,20,0.25),ue(13209434,0.35,0.8),0,3.5,0),Y(t,Xe(2,16),Rt,0,15,0),Y(t,Xe(3.4,3),ue(2763312,0.6),0,24,0),Y(t,Xe(3,34),ue(4156415,0.5),0,42,0),us(t,0.55,1,0.5),e.add(t);let n=new Ze;Y(n,Xe(0.4,40,10),ue(14672874,0.3,0.9),0,20,0),us(n,-0.9,1,0.35),e.add(n)});var sl=(e,t)=>{let n=new Ze;return Y(n,Xe(0.7,9,14,0.12),Rt,0,4.5,0),Y(n,Xe(2.1,26,20,1.6),ue(t,0.5),0,22,0),Y(n,Xe(2.8,1.6),ue(t,0.5),0,10,0),n.scale.setScalar(0.75),e.add(n),n};yt("probes",(e)=>{us(sl(e,14826318),0.45,-1,-0.25),us(sl(e,2434348),-0.45,-1,-0.25)});var bp=(e,t)=>e.position.y=t;var mo=le.iron.children,xp=(e,t,n,i=-1.9)=>{mo[0].position.set(e,i-n,t),mo[1].position.set(e-0.3,i-0.2-n*1.6,t)};for(let e of mo)e.scale.setScalar(0.6);mo[0].quaternion.setFromUnitVectors(zs,new D(-0.5,1,0.45).normalize());mo[1].quaternion.setFromUnitVectors(zs,new D(0.8,1,0.3).normalize());var sw=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((e)=>new En().setFromUnitVectors(zs,new D(...e).normalize())),rw=[[0.45,1,0.3],[-0.45,1,0.3]].map((e)=>new En().setFromUnitVectors(zs,new D(...e).normalize()));var My=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],wy=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],Gn=10,an=17,Ty=0,Zh=2,_o=(e)=>e*Ue/10,rl=(e,t)=>[Math.sin(_o(e))*t,Zh-Math.cos(_o(e))*t],Ar=(e)=>new D(...e),Kh={red:[23,38],black:[23,52]},go="",Ln,Gs,Sp,ol;yt("dmm",(e)=>{Ln=new Ze,e.add(Ln),Y(Ln,ye(70,24,126,5),ue(1710623,0.6),0,12,0);let t=Y(Ln,new Bn(66,122),ue(16777215,0.6,0,{map:nn(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of wy)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,Zh,30,_o(s)-Ue/2-0.11,_o(r)-Ue/2+0.11),i.stroke();My.forEach((s,r)=>{let[o,a]=rl(r,24.6);it(i,s,o,a,r==Gn||r==an?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=rl(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=rl(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}it(i,"DCV",-27,-25,3.4,"#fff"),it(i,"ACV",27,-25,3.4,"#fff"),it(i,"Ω",-14,32,4.4,"#4fc06a"),it(i,"DT-830B",-18,42,4,"#fff"),it(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),it(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),it(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),it(i,"COM",12.5,52,3.4,"#fff"),it(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);t.rotation.x=-Ue/2,t.castShadow=!1;for(let[i,s]of[[29,32],...Object.values(Kh)])Y(Ln,Xe(3.4,0.8),Xt,i==29?29:i,24.3,s);let n=Y(Ln,new Bn(50,21),ue(16777215,0.35,0,{map:nn(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!go)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle";let s=/^-?1$/.test(go);i.textAlign=s?"left":"right",i.fillText(go,s?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Ue/2,n.castShadow=!1,Sp=n.material.map,Gs=new Ze,Gs.position.set(0,24,Zh),Ln.add(Gs),Y(Gs,Xe(17,4,48),ue(986899,0.5),0,2,0),Y(Gs,ye(8,5,32,1.5),ue(2105382,0.5),0,5.5,0),Y(Gs,ye(1.6,0.5,9),ue(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),ol=Y(Ln,new pi(4.3,0.55,10,32),ue(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),ol.rotation.x=Ue/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=Kh[i];Y(Ln,Xe(3,9),ue(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=sl(e,i);s.name="tip"}for(let i of[14164783,2434348])Y(e,new Pn,ue(i,0.5)).name="lead";for(let i of[0,1]){let s=Y(e,new pi(2.6,0.45,8,32),new di({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Ue/2}});var jh=(e)=>le.dmm.children.filter((t)=>t.name==e),Yh=jh("tip"),Ay=jh("lead"),Ey=jh("halo"),Mp=(e)=>{if(e!=go)go=e,Sp.userData.go()},Ry=(e)=>{let t=Math.floor(e);return _o(t)+(e-t)*Ue/10},wp=(e)=>{Gs.rotation.y=-Ry(e);let[t,n]=rl(Math.round(e),24.6);ol.position.set(t,24.6,n),ol.visible=Math.round(e)!=0},Qh=(e,t)=>{wp(e),Mp(t)},Vs=(e,t,n)=>new En().setFromUnitVectors(zs,Ar([e,t,n]).normalize()),Cy={1:[Vs(0.4,-1,-0.75),Vs(-0.4,-1,-0.75)],"-1":[Vs(0.4,1,0.75),Vs(-0.4,1,0.75)]},Mt=2.8,Gt=1.5;function ll(e,{to:t=Gn,from:n=t,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:h,lean:f,halo:u=1,lead:g=Gt,good:b=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let v=g+e.length*Mt+0.2,p=t==an?"0.00":"1",m=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],M=(E)=>{let A=Math.floor((E-g)/Mt);return E<g?[-1,0]:[Math.min(A,e.length-1),E-g-Math.min(A,e.length-1)*Mt]};return{play:{d:v,f:(E)=>{c?.(E),Ln.position.set(...i),Ln.scale.setScalar(s),Ln.rotation.x=o>0?0:Ue;let A=Te(E,0.2,1.1),[d,x]=M(E),T=(q)=>e[q]?.[8]??t,I=T(Math.max(d,0)),C=I==an+1?"00.0":I>=Gn&&I<=Gn+4?"1":"0.00";wp(d<1?n+(I-n)*A:T(d-1)+(I-T(d-1))*Te(x,0.1,0.75));let z=d<1?m:e[d-1],O=d<0?m:e[d],V=Te(x,0,0.85),H=d>=0&&x>0.85&&!e[d][7],ee=d<0?"":e[d][2],G=typeof ee=="function"?ee(x):ee;Mp(Jh&&H?G=="1"?"00.3":C:n==Ty&&E<0.5?"":!H?C:x<1.05&&G!="1"&&I==an?(+G*0.93).toFixed(2):G),Yh.forEach((q,K)=>{if(q.scale.setScalar(r*0.75),q.quaternion.copy((f||Cy[o])[K]),q.position.set(...[0,1,2].map((_e)=>z[K][_e]+(O[K][_e]-z[K][_e])*V)),z[K].some((_e,B)=>Math.abs(_e-O[K][B])>0.1))q.position.y+=o*Math.sin(V*Ue)*14;if(H&&!K&&e[d][9])q.position.x+=e[d][9]*Te(x,1.1,2.6);q.updateMatrix()}),Ey.forEach((q,K)=>{if(q.visible=H,H){if(q.position.set(...O[K]),q.position.y+=o*0.3,!K&&e[d][9])q.position.x+=e[d][9]*Te(x,1.1,2.6);q.scale.setScalar(u*r*(0.75+0.3*Math.abs(Math.sin((x-0.85)*4)))),q.material.color.set(Jh?16727536:O[3]===!1?16762967:8188570)}}),Ln.updateMatrix(),Ay.forEach((q,K)=>{let[_e,B]=Kh[K?"black":"red"],N=Ar([_e,32,B]).applyMatrix4(Ln.matrix),j=Ar([0,36,0]).applyMatrix4(Yh[K].matrix),U=Ar([0,1,0]).applyQuaternion(Yh[K].quaternion),X=i[1]+o*3,Q=new ls([N,N.clone().add(Ar([5,o*5,0])),Ar([N.x+(j.x-N.x)*0.5,X+o*(10+K*3),Math[o>0?"max":"min"](N.z,j.z)+o*(4+K*5)]),j.clone().addScaledVector(U,11),j],!1,"centripetal");q.geometry.dispose(),q.geometry=new cs(Q,48,0.95*r/1.5,8)});let se=new Set(d>=0&&(H||e[d][7]&&x>1.3)?e[d][4]||[]:[]);for(let q of $h)if(!se.has(q))yp(q).material=vp[q],$h.delete(q);for(let q of se){let K=yp(q);if(K.material!=al)vp[q]=K.material,K.material=al,$h.add(q)}},lead:g,list:e},say:(E)=>{let[A,d]=M(E);if(A<0)return[];if(e[A][7])return[[e[A][5],...a]];if(e[A][6]==="")return[[e[A][5],...a]];let x=e[A][6]||(e[A][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(h?"":`${A+1} of ${e.length}: `)+e[A][5],...a],[`Good: ${x}`,...b,"good"]]}}}var yp=(e)=>{let[t,n]=e.split(":"),i=le[t];return n?i.children[n].children[0]:i.children[0]},al=ue(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),$h=new Set,vp={};var Jh=!1;var Tp=(e)=>{Jh=!!e,al.color.set(e?16727536:8188570),al.emissive.set(e?14684368:4186218)};var Nt=(e,t,n,i,s,r,o)=>({id:e,side:"under",a:t,an:n,b:i,bn:s,col:r,thick:o}),hl={drvPower:[Nt("v1","K4","BAT row","X11","Driver 1, VM","red",1),Nt("g1","P2","GND row","X13","Driver 1, GND","black",1),Nt("v2","L4","BAT row","X2","Driver 2, VM","red",1),Nt("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[Nt("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),Nt("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),Nt("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),Nt("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),Nt("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),Nt("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[Nt("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),Nt("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[Nt("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),Nt("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),Nt("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),Nt("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[Nt("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),Nt("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),Nt("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),Nt("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[Nt("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[Nt("wl","E4","5V row","whiteL","white lights, resistors","red"),Nt("ws","I6","ESP32 pin 18","whiteS","white lights, short legs","white"),Nt("rs","J6","ESP32 pin 19","redL","red lights, resistors","yellow"),Nt("rg","K2","GND row","redS","red lights, short legs","black"),Nt("ol","C16","ESP32 pin 13","leftL","left yellow light, resistor","orange"),Nt("or","O6","ESP32 pin 23","rightL","right yellow light, resistor","blue"),Nt("og","M2","GND row","turnS","yellow lights, short legs","black")]},bo=(e)=>hl[e].map((t)=>[t.a,t.an,t.b,t.bn,["w_"+t.id]]),Ap=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],Ep=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],cl=(e,t,n,i)=>i.slice(1).map((s,r)=>[n+(t-r),`Driver ${e}, ${i[r]}`,n+(t-r-1),`Driver ${e}, ${s}`,[]]),Er={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},Py=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:bo("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:bo("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:bo("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:bo("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:bo("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([e,t])=>Er[e][0]<Er[t][0]?[...Er[e],...Er[t],[]]:[...Er[t],...Er[e],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:cl(1,18,"R",Ap)},{k:"d1r",n:"Driver 1, motor side",p:cl(1,18,"X",Ep)},{k:"d2l",n:"Driver 2, ESP32 side",p:cl(2,9,"R",Ap)},{k:"d2r",n:"Driver 2, motor side",p:cl(2,9,"X",Ep)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([e,t,n,i])=>[e,"ESP32 pin "+t,n,"ESP32 pin "+i,[]])}],Iy="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),Dy="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),Rp=(e)=>String.fromCharCode(65+e),Cp=(e,t)=>e.map((n,i)=>[Rp(i)+t,"ESP32 pin "+n,Rp(i+1)+t,i<14?"ESP32 pin "+e[i+1]:"empty leg",[]]),Rr=(e)=>Py.find((t)=>t.k==e),uw=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},Rr("rows"),Rr("apart"),{k:"e16",n:"ESP32 legs, row 16",p:Cp(Iy,16)},{k:"e6",n:"ESP32 legs, row 6",p:Cp(Dy,6)},Rr("d1l"),Rr("d1r"),Rr("d2l"),Rr("d2r")],dw={k:"motor",n:"The 4 motors",ok:1,p:hl.motors.map(([e,t,n,i,s],r)=>[t,`${e}, ${n}`,i,`${e}, ${s}`,[]])},fw={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((e)=>[...e,[]])};var ti=(e,t,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",e,t],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",t]],Sn=(e)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",e]];var Yi="Must be connected",xo="Must not touch",ds="Measure volts";yt("blob",(e)=>{Y(e,new kn(1,18,12),ue(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var Sw=[Vs(0.95,1,0.12),Vs(-0.95,1,0.12)];var Ny=[["A16","A4"],["B6","B2"],["A6","B10"]],Mw=[...Ny,...["drvPower","drv3v3","standby","front","rear"].flatMap((e)=>hl[e].map((t)=>[t.a,t.b]))];function Pp(e){let t=[];for(let a in le)if(a.startsWith("w_")){let[,l,c]=le[a].children;t.push({id:a,o:[le[a]],e:[l.position,c.position]})}for(let a of["mbred","mbblk"])if(le[a])t.push({id:a,o:[le[a]],e:[]});if(le.links?.children.forEach((a,l)=>t.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),le.mstub)for(let a=0;a<le.mstub.children.length;a+=2){let[l,c]=le.mstub.children.slice(a,a+2);t.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>le[a]?a=="dmm"?le[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):le[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(le).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return e.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of t)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((h)=>o(c,h)))))l.o.forEach(a)}),e.show=(a)=>{Object.assign(i,a),e.repose()},e.shown=()=>t.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||le.links.visible)&&(a.id!="mstub"||le.mstub.visible)).map((a)=>a.id),e}var yo={base:"",ready:()=>{}},Ly=[0,1,0],Cr=[0,-1,0],fs={mic:["Microphone","mic",(e,t)=>{Y(e,Xe(7,1.6,48),[ue(1118484,0.5),ue(16777215,0.45,0.05,{map:nn(14,14,(n)=>{n.fillStyle="#121216",n.fillRect(0,0,14,14),n.strokeStyle="#d8b25a",n.lineWidth=0.9;for(let i of[0.3,3.45])n.beginPath(),n.arc(7,7,6.2,i,i+2.5),n.stroke();vr(n,7,7,1,"#d8b25a"),["L/R","WS","SCK"].forEach((i,s)=>it(n,i,7+(s-1)*2.54,5,0.95)),["GND","VDD","SD"].forEach((i,s)=>it(n,i,7+(s-1)*2.54,9.1,0.95))})}),ue(1118484,0.5)],0,-0.8,0),[["L/R","WS","SCK"],["GND","VDD","SD"]].forEach((n,i)=>n.forEach((s,r)=>{let o=(r-1)*2.54,a=i?3.8:-3.8;Y(e,Xe(0.8,0.8,12),zn,o,0.3,a),Y(e,ye(2.5,2.5,2.5),ue(15254058,0.5),o,-2.9,a),Y(e,ye(0.64,8,0.64),mi,o,-3.5,a),t[s]=[o,-4.6,a,Cr]}))}],amp:["Amplifier MAX98357",2724,(e,t)=>{qi(e,18,19,4857734,(i)=>{["LRC","BCLK","DIN","GAIN","SD","GND","VIN"].forEach((s,r)=>{vr(i,16.2,9.5+(r-3)*2.54),it(i,s,14.7,9.5+(r-3)*2.54,1.2,"#fff","right")}),it(i,"MAX98357A",8.2,1.4,1.1),it(i,"+",5.4,7,1.8),it(i,"-",5.4,12,1.8)});let n=ue(3124810,0.45);Y(e,ye(7.4,8.4,10.2,0.3),n,-6.6,4.2,0);for(let i of[-2.5,2.5])Y(e,Xe(1.7,0.4),Rt,-6.2,8.4,i),Y(e,ye(2.6,0.5,0.4),Dn,-6.2,8.5,i),Y(e,ye(0.4,2.6,2.8),Dn,-10.35,2.6,i);Y(e,ye(3,0.8,3),Dn,1.4,0.4,0.4);for(let[i,s]of[[0,-4],[2.6,-4.2],[0,5],[2.4,5.4]])el(e,i,s);["LRC","BCLK","DIN","GAIN","SD","GND","VIN"].forEach((i,s)=>{let r=(s-3)*2.54;Y(e,Xe(0.8,0.8,12),zn,7.2,0.3,r),Y(e,ye(2.5,2.5,2.5),ue(15254058,0.5),7.2,-2.9,r),Y(e,ye(0.64,8,0.64),mi,7.2,-3.5,r),t[i]=[7.2,-4.6,r,Cr]}),t["SPK+"]=[-10.6,2.6,-2.5,[-1,0,0]],t["SPK-"]=[-10.6,2.6,2.5,[-1,0,0]]}],speaker:["Speaker, 3070","spk",(e,t)=>{Y(e,ye(31,15,70,1),ho,0,8,0),Y(e,ye(31,2,70,0.8),ho,0,16,0);let n=Y(e,Xe(12.5,1.4,48),ue(986898,0.5),0,17.2,0);n.scale.z=1.7;let i=Y(e,new pi(10,1.7,14,48),ue(1842208,0.4),0,17.6,0);i.rotation.x=Ue/2,i.scale.y=1.7,Y(e,new kn(6,32,16,0,7,0,1.2),ue(2763312,0.35),0,14.7,0).scale.set(1,0.8,1.5);for(let r of[-13,13])for(let o of[-32,32])Y(e,Xe(2,0.3),Dn,r,17,o);t["+"]=[15.5,8,24,[1,0,0]],t["-"]=[15.5,8,27,[1,0,0]]}],knob:["Knob module",1103,(e,t)=>{qi(e,27,19,1118486,(n)=>{["CLK","DT","SW","+","GND"].forEach((i,s)=>{vr(n,25,9.5+(s-2)*2.54),it(n,i,23.4,9.5+(s-2)*2.54,1.4,"#fff","right")}),it(n,"KY-040",4,17.4,1.4)}),Y(e,ye(12,6.6,12.4,0.3),ue(2072210,0.45),-5.2,3.3,0),Y(e,ye(12.2,1.4,12.6,0.3),Rt,-5.2,6.4,0),Y(e,Xe(3.5,6),Rt,-5.2,9.4,0),Y(e,Xe(3,13,40),Rt,-5.2,18,0),Y(e,ye(1.4,9,6.4),ue(1380395,0.9),-3,20.4,0).visible=!1,["CLK","DT","SW","+","GND"].forEach((n,i)=>{let s=(i-2)*2.54;Y(e,ye(2.5,2.5,2.5),Xt,11.6,1.25,s),Y(e,ye(7.6,0.64,0.64),mi,15.6,1.4,s),t[n]=[14,1.4,s,[1,0,0]]})}],screen:["Touch screen, back side up","pen",(e,t)=>{let n=new Eh,i=(r)=>{let o=n.load(yo.base+r,()=>yo.ready());return o.colorSpace=jr,o.anisotropy=16,o},s=ue(11740718,0.5);Y(e,ye(86,1.6,50),[s,s,ue(16777215,0.42,0.05,{map:i("screen-back.jpg")}),ue(16777215,0.3,0,{map:i("screen-front.jpg")}),s,s],0,-0.8,0),Y(e,ye(69,4,49.6,0.4),Pi,1,-3.6,0),Y(e,ye(26,2.8,27,0.3),Rt,-3.4,1.4,11.3).material=ue(13619926,0.32,0.9);for(let r of[-38,38])for(let o of[-21,21])Y(e,Xe(2,3.4),Pi,r*1.02,-7.3,o);["T_IRQ","T_DO","T_DIN","T_CS","T_CLK","SDO","LED","SCK","SDI","DC","RESET","CS","GND","VCC"].forEach((r,o)=>{let a=(o-6.5)*2.54;Y(e,ye(2.5,2.5,2.5),Xt,-41.4,1.25,a),Y(e,ye(0.64,8.5,0.64),mi,-41.4,4.25,a),t[r]=[-41.4,5.5,a,Ly]})}],led:["Light bar",1818,(e,t)=>{qi(e,54.2,10.2,1118484,(n)=>{[["GND",1.6],["DIN",4],["5V",6.3],["GND",8.6]].forEach(([i,s])=>{n.fillStyle="#d3d6da",n.fillRect(51.6,s-0.85,2.6,1.7),it(n,i,51,s,1.25,"#fff","right")})},1.2);for(let n=0;n<8;n++){let i=-22.4+n*5.75;Y(e,ye(5,1.5,5,0.2),Pi,i,0.75,0);let s=Y(e,Xe(1.9,0.2,32),ue(16773568,0.2,0,{emissive:16762967,emissiveIntensity:0.35}),i,1.55,0);Y(e,ye(0.7,0.2,0.7),Dn,i,1.6,0)}t.GND=[25.8,0.5,-3.5,[1,0,0]],t.DIN=[25.8,0.5,-1.1,[1,0,0]],t["4-7VDC"]=[25.8,0.5,1.2,[1,0,0]]}],usb:["USB-C socket",3393,(e,t)=>{Y(e,ye(11,9,15,3),Xt,0,5,0),Y(e,ye(3,11,17,3),Xt,-5.6,5.4,0);let n=Y(e,ye(1,3.4,9.2,0.5),Rt,-7,5.4,0);Y(e,ye(1.1,1,6.4),Dn,-7.1,5.4,0),t.red=[5.5,5,-2,[1,0,0]],t.black=[5.5,5,2,[1,0,0]]}],sw:["Power switch",1864,(e,t)=>{Y(e,ye(15,2,10.5,0.5),ho,0,13,0),Y(e,ye(12.6,9,8.4),ho,0,8,0);let n=Y(e,ye(11,4,7,0.6),Xt,0,14.4,0);n.rotation.z=-0.2,n.name="rock";let i=Y(e,new Bn(9,5),ue(16777215,0.5,0,{transparent:!0,map:nn(9,5,(s)=>{it(s,"I",2,2.5,3),it(s,"O",7,2.5,3)})}),0,2.05,0);i.rotation.x=-Ue/2,n.add(i);for(let s of[-3,3])Y(e,ye(0.8,4.4,4),Rt,s,2.4,0);t.in=[-3,0.4,0,Cr],t.out=[3,0.4,0,Cr]}]},Ip=(e)=>(t,n)=>{Y(t,Xe(8,3.6,48,9),Xt,0,0,0);let i=Y(t,new kn(6,40,20,0,7,0,1.35),ue(e,0.3),0,0,0);i.scale.y=0.72;let s=Y(t,new pi(6.4,1.4,14,48),Xt,0,1.8,0);s.rotation.x=Ue/2,Y(t,Xe(5.8,11,40),Xt,0,-7,0);let r=Y(t,Xe(8.2,2.4,6),Rt,0,-6,0);for(let o of[-2.5,2.5])Y(t,ye(0.6,7,2.2),Rt,o,-15.6,0);Y(t,Xe(9,1.2,40),ue(16777215,0.3,0,{transparent:!0,opacity:0.25}),0,-21.4,0).name="stand",n.A=[-2.5,-18.4,0,Cr],n.B=[2.5,-18.4,0,Cr]};fs.red=["Red button",2561,Ip(13117470)];fs.blue=["Blue button",2559,Ip(2064342)];var Uy=(e,t)=>{let n=new Ze;Y(n,Xe(5,17,48),[ue(1381916,0.35,0.1),Rt,Xt]);let i=Y(n,new Hi(5.06,5.06,16.6,16,1,!0,-0.85,1.7),ue(16777215,0.4,0.1,{map:nn(9,17,(r)=>{r.fillStyle="#c3cad6",r.fillRect(0,0,9,17);for(let o=0;o<4;o++)r.fillStyle="#15161c",r.fillRect(3,2+o*4,3,0.9)},12)}));i.rotation.y=Ue/2;let s=Y(n,new Hi(5.06,5.06,16.6,24,1,!0,-0.9,1.8),ue(16777215,0.4,0.1,{transparent:!0,map:nn(18,17,(r)=>{r.fillStyle="#e9ecf2",it(r,"1000uF",9,6,3.6,"#e9ecf2"),it(r,"16V",9,11,3.6,"#e9ecf2")},12)}));return s.rotation.y=-0.55,n.rotation.x=-Ue/2,n.position.set(0,t,0),e.add(n),n},Oy=(e,t)=>Y(e,new cs(new ls(t.map((n)=>new D(...n)),!1,"centripetal"),24,0.32,8),Rt);fs.caps=["2 capacitors, 1000uF",515,(e,t)=>{[5.2,15.4].forEach((i,s)=>{let r=new Ze;r.name="cap"+s,Uy(r,i);for(let o of[-1,1])Oy(r,[[o*2.5,i,-8.4],[o*2.7,i,-11],[o*4,(i+10.3)/2,-16],[o*4,10.3+(s?0.35:-0.35),-20],[o*4,10.3+(s?0.3:-0.3),-24.4]]);e.add(r)});let n=Y(e,ye(10.8,20.8,6,4.6),ue(15324554,0.8,0,{transparent:!0,opacity:0.55}),0,10.3,1);n.name="band",t["+"]=[-4,10.3,-23,[0,0,-1]],t["-"]=[4,10.3,-23,[0,0,-1]]}];fs.ledb=["Light bar, back side",1818,(e,t)=>{let n=[["GND",1.4],["4-7VDC",3.8],["DIN",6.3],["GND",8.8]];qi(e,54.2,10.2,1118484,(i)=>{for(let[s,r]of n)i.fillStyle="#d3d6da",i.fillRect(51.2,r-0.8,3,1.6),i.fillRect(0,r-0.8,3,1.6),it(i,s,50.6,r,1.4,"#fff","right"),it(i,s=="DIN"?"DOUT":s,3.6,r,1.4,"#fff","left");for(let s of[16,38])i.fillStyle="#d9dade",i.beginPath(),i.arc(s,5.1,1.3,0,7),i.fill()},1.2);for(let i=0;i<8;i++)Y(e,ye(5,1.5,5,0.2),Pi,-22.4+i*5.75,-1.95,0);n.forEach(([i,s],r)=>t[r==3?"GND2":i]=[25.6,0.4,s-5.1,[1,0,0]])}];var ul={r:14826318,o:15763770,k:4604495,n:9067060,y:15909424,g:4177762,b:3516392,v:10117848,e:10132646,w:15856110},Vn={r:"red",o:"orange",k:"black",n:"brown",y:"yellow",g:"green",b:"blue",v:"purple",e:"grey",w:"white"},dl=[[2,"usb","red","sw:in","r","thick"],[2,"sw","out","B4","r","thick"],[2,"caps","+","B3","r","thick"],[2,"caps","-","B13","k","thick"],[2,"usb","black","B14","k","thick"],[3,"screen","VCC","A10","o",""],[3,"screen","GND","A20","k",""],[3,"screen","CS","41","b",""],[3,"screen","RESET","39","e",""],[3,"screen","DC","40","v",""],[3,"screen","SDI","47","g",""],[3,"screen","SCK","21","y",""],[3,"screen","LED","42","w",""],[3,"screen","T_CLK","21b","y",""],[3,"screen","T_CS","14","b",""],[3,"screen","T_DIN","47b","g",""],[3,"screen","T_DO","13","v",""],[3,"screen","T_IRQ","12","e",""],[4,"mic","VDD","A9","o",""],[4,"mic","GND","A15","k",""],[4,"mic","L/R","A16","n",""],[4,"mic","WS","4","y",""],[4,"mic","SCK","5","g",""],[4,"mic","SD","6","b",""],[4,"amp","VIN","A5","r",""],[4,"amp","GND","A17","k",""],[4,"amp","DIN","7","v",""],[4,"amp","BCLK","15","e",""],[4,"amp","LRC","16","w",""],[4,"speaker","+","amp:SPK+","r","own"],[4,"speaker","-","amp:SPK-","k","own"],[5,"red","A","38","w","half"],[5,"red","B","A21","n","half"],[5,"blue","A","17","w","half"],[5,"blue","B","A22","n","half"],[5,"knob","+","A8","o",""],[5,"knob","GND","A18","k",""],[5,"knob","CLK","1","y",""],[5,"knob","DT","2","g",""],[5,"knob","SW","8","b",""],[5,"led","4-7VDC","A2","r","half"],[5,"led","GND","A19","n","half"],[5,"led","DIN","18","v","half"]];var vo=(e)=>/^[A-R]\d+$/.test(e);var ni=(e)=>{if(vo(e))return e;let t=/b$/.test(e),n=Sr(e.replace("b",""));return Ii(n.c,t?ot.extra:n.r)},Fy=(e)=>{let[t,n]=fo(e);if(n!=ot.power&&n!=ot.power-1)return"";return Object.keys(Nn).find((i)=>t>=Nn[i][0]&&t<=Nn[i][1])||""},Pr=(e)=>vo(e)?Fy(e)+" row":"pin "+e.replace("b",", second wire pin"),So=(e,t)=>`w_${e}_${t}`;var De=-9,Kt=(e)=>new D(...e),cn=+document.body.dataset.part.slice(1);yo.base="../../arcade-3d/";yo.ready=()=>dispatchEvent(new Event("resize"));_p(Xh);mp(yt);var Mn={},Zt=(e,t,n,i,s,r=[0,0,0])=>yt(e,(o)=>{let a=new Ze,l={};fs[t][2](a,l),a.position.set(n,De+i,s),a.rotation.set(...r),a.updateMatrix();for(let c in l){let[h,f,u,g]=l[c];Mn[e+":"+c]={p:Kt([h,f,u]).applyMatrix4(a.matrix),d:Kt(g).transformDirection(a.matrix)}}a.traverse((c)=>{if(c.name=="stand")c.visible=!1}),o.add(a)}),tu=(e,t,n,i)=>yt(e,(s)=>{let r=new Ze;r.position.set(t,De,n),i(r),s.add(r)}),nu=(e,t,n,i,s,r)=>{let o=Y(e,new Bn(t,n),ue(16777215,0.6,0,{transparent:!0,map:nn(t,n,s,r)}),0,i,0);return o.rotation.x=-Ue/2,o.castShadow=!1,o},To=(e,t,n,i,s=90)=>Y(e,new cs(t,s,n,10),i),Nr=(e)=>new ls(e.map((t)=>Array.isArray(t)?Kt(t):t),!1,"centripetal");Zt("usb","usb",-88,0,66);Zt("sw","sw",-40,5.3,46,[Ue/2,0,0]);Zt("caps","caps",40,0,74);if(cn==3)Zt("screen","screen",104,9,-4);if(cn==4)Zt("mic","mic",-66,15,-44,[1.05,0,0]),Zt("amp","amp",-72,20,8,[1.05,Ue/2,0]),Zt("speaker","speaker",-136,0,12);if(cn==5)Zt("red","red",76,5,56,[Ue,0,0]),Zt("blue","blue",106,5,56,[Ue,0,0]),Zt("knob","knob",100,6,-2,[0,Ue,0]),Zt("led","ledb",-104,3.6,-8);if(cn==7)Zt("screen","screen",104,9,-4),Zt("mic","mic",-66,15,-44,[1.05,0,0]),Zt("amp","amp",-72,20,8,[1.05,Ue/2,0]),Zt("speaker","speaker",-136,0,12),Zt("red","red",76,5,56,[Ue,0,0]),Zt("blue","blue",106,5,56,[Ue,0,0]),Zt("knob","knob",-12,6,-84,[0,-Ue/2,0]),Zt("led","ledb",62,3.6,-84);yt("esp",(e)=>{let t=po(),n=Y(t,new kn(0.9,14,10),new di({color:16728128}),-24.5,1.2,9.2),i=Y(t,new kn(2.6,16,12),new di({color:16724016,transparent:!0,opacity:0.35,depthWrite:!1}),-24.5,1.2,9.2);n.name=i.name="pled",e.add(t)});var hn=[0,12.6,mt(8)],Np=(e,t)=>{Y(e,ye(8.4,2.6,8.6,1.2),Rt,t-0.6,0,0),Y(e,ye(20,6.6,11.4,2.6),ue(2763313,0.5),t-14.6,0,0)},By=ue(3487037,0.55);tu("chg",0,0,(e)=>{let t=new Ze;Np(t,0),To(t,Nr([[-24,0,0],[-33,-1,-1],[-40,-2.6,-10],[-42,-2.8,-30],[-42,-2.8,-46]]),1.7,By),t.position.set(-95.5,5.4,66);let n=new Ze;Y(n,ye(34,24,30,4),ue(15856116,0.4),0,12,0),nu(n,30,12,24.1,(i)=>{it(i,"5V 2A",15,6,6,"#50505a")}),n.position.set(-42,-5.4,-60),t.add(n),e.add(t)});yt("mac",(e)=>{let t=new Ze;Np(t,0),To(t,Nr([[-24,0,0],[-34,-1,0],[-52,-10,6],[-74,-22,10],[-120,-22,6]]),1.7,ue(15329774,0.5)),e.add(t)});yt("press",(e)=>{let t=ue(16762967,0.35,0,{emissive:16753183,emissiveIntensity:0.5}),n=new Ze;Y(n,Xe(2.6,7,24,0.1),t,0,3.5,0),Y(n,Xe(1.1,11),t,0,12,0),n.rotation.x=Ue/2,e.add(n)});var ky=[-95.5,De+5.4,66],wo=[-40,De+5.3,60],zy=()=>{let e;return le.sw.traverse((t)=>{if(t.name=="rock")e=t}),e},Gy=zy(),ms={sw:null,cable:null,mac:null},wn=(e)=>{ms.sw=!!e,Gy.rotation.z=e?0.2:-0.2},ii=(e)=>{ms.cable=e>0.98,le.chg.children[0].children[0].position.x=ky[0]-34*(1-e)},gs=(e,t=[-33.3,hn[1]+1.7,hn[2]+6.2])=>{ms.mac=e>0.98,le.mac.children[0].position.set(t[0]-34*(1-e),t[1],t[2])},Ao=(e,t,n)=>{let i=e>t-0.9&&e<t+0.5,s=wo[0]+(n?-3:3);le.press.visible=i,le.press.position.set(s,wo[1],wo[2]+1.5+13*(1-Te(e,t-0.7,t))+16*Te(e,t+0.1,t+0.5))},Lp=(e,t)=>{le.press.visible=!1,ii(Te(e,t,t+1)),Ao(e,t+2,1),wn(e>t+2),gi(e>t+2.1)},gi=(e)=>le.esp.traverse((t)=>{if(t.name=="pled")t.visible=!!e});yt("ironT",(e)=>{let t=new Ze;Y(t,Xe(1.3,7,20,0.25),ue(13209434,0.35,0.8),0,3.5,0),Y(t,Xe(2,16),Rt,0,15,0),Y(t,Xe(3.4,3),ue(2763312,0.6),0,24,0),Y(t,Xe(3,34),ue(4156415,0.5),0,42,0),us(t,0.5,-1,-0.45),t.scale.setScalar(0.7),e.add(t);let n=new Ze;Y(n,Xe(0.4,40,10),ue(14672874,0.3,0.9),0,20,0),us(n,-0.85,-1,-0.3),n.scale.setScalar(0.7),e.add(n)});var Ws=(e,t,n=1.3)=>{let i=0,s=null;for(let[r,o]of t){if(e>r+n*0.55)i++;if(e>r-0.35&&e<r+n+0.3)s=[r,o]}if(le.ironT.visible=!!s,s){let[r,o]=s,a=26*(1-Te(e,r-0.35,r))+26*Te(e,r+n-0.1,r+n+0.3),l=Array.isArray(o)?o:o.toArray();le.ironT.children[0].position.set(l[0],l[1]+0.5+a,l[2]),le.ironT.children[1].position.set(l[0]+0.4,l[1]+0.5+a*1.5+(e>r+n*0.7?5:0),l[2])}return i};yt("cutter",(e)=>{for(let t of[-1,1]){let n=new Ze;Y(n,ye(1.6,1.8,13,0.5),Rt,0,0,6),Y(n,ye(4.4,4,40,1.8),ue(14826318,0.5),t*1.6,0,32),n.rotation.y=t*0.22,e.add(n)}});var Up=(e,t,n,i,s)=>{le.cutter.visible=e>t-0.7&&e<t+0.7,le.cutter.position.set(n,i,s+34*(1-Te(e,t-0.7,t-0.1))+34*Te(e,t+0.25,t+0.7));let r=0.22*(1-Te(e,t-0.08,t+0.1));le.cutter.children.forEach((o,a)=>o.rotation.y=(a?1:-1)*r)};yt("finger",(e)=>{let t=new Ze,n=ue(14262396,0.6);Y(t,new Na(5,30,10,24),n,0,20,0),Y(t,new kn(3.4,20,14),ue(15780272,0.35),0,6.5,-3.6).scale.set(1,1.25,0.5),us(t,-0.25,-1,-0.55),e.add(t)});yt("eyes",(e)=>{for(let t=0;t<2;t++){let n=Y(e,new pi(2.9,0.5,8,32),new di({color:16762967,depthTest:!1}));n.renderOrder=9,n.castShadow=!1,n.rotation.x=Ue/2}});var pl={},ln={};var Op=(e,t)=>{let n=Y(e,ye(2.45,14,2.45,0.15),Xt);n.position.copy(t).multiplyScalar(5.5),n.quaternion.setFromUnitVectors(Kt([0,1,0]),t)},Fp=(e,t=1.05)=>Y(e,new kn(t,14,10),zn),Bp=(e,t,n,i,s,r,o,a,l,c)=>{pl[e]=t,ln[e]={A:s,B:r,da:o,db:a},yt(e,(h)=>{To(h,t,n,ue(i,0.45));for(let[f,u,g]of[[s,o,l],[r,a,c]]){let b=new Ze;if(b.position.copy(f),g=="plug")Op(b,u);else if(g=="ball")Fp(b,n>0.8?1.25:1);h.add(b)}})},fl=Kt([0,1,0]),Hn=mt(17),ps=He(7),Hs=He(12),Ir=(e)=>Mn[e].p.toArray(),eu={w_usb_red:["r",[Ir("usb:red"),[-76,-5,62],[-60,-7,46],[-48,-6,40],[-43.2,-4,42.5],Ir("sw:in")]],w_sw_out:["r",[Ir("sw:out"),[-36.6,-4,42],[-30,-3,36],[-20,1,31],[ps-0.3,2.6,28],[ps,1.2,24],[ps,1.1,21.6],[ps-0.8,1.1,19.4],[He(5.6),1.1,Hn],[He(4)+1.1,1.3,Hn],[He(4),0.5,Hn]]],"w_caps_+":["r",[Ir("caps:+"),[35,1,45],[28,3.5,41],[8,6.5,34],[-8,6.3,30.5],[ps+0.3,4.4,27.6],[ps,2.9,24],[ps,2.8,21.6],[ps-0.8,2.8,19.4],[He(4.6),2.8,Hn],[He(3)+1.1,2.3,Hn],[He(3),0.5,Hn]]],"w_caps_-":["k",[Ir("caps:-"),[44,-1,44],[42,-5,36],[26,-5.5,31.5],[8,-1,31],[1.5,2.4,29],[Hs,1.4,25.4],[Hs,1.1,21.6],[Hs+0.5,1.1,19.5],[He(13),0.5,Hn]]],w_usb_black:["k",[Ir("usb:black"),[-72,-7.8,75],[-42,-7.8,71],[-12,-7.6,58],[-2,-3,40],[Hs-0.2,4,29],[Hs,2.9,24],[Hs,2.8,21.6],[Hs+0.8,2.8,19.5],[He(13),2.8,Hn],[He(14)-0.5,2,Hn],[He(14),0.5,Hn]]]};for(let e in eu){let[t,n]=eu[e];Bp(e,Nr(n),0.82,ul[t],Kt(n[0]),Kt(n.at(-1)),fl,fl,e.startsWith("w_usb")?"":"ball",e=="w_usb_red"?"ball":"")}var iu=Object.keys(eu),Vy=iu.slice(1),Hy=[4,3,13,14];yt("bends",(e)=>Hy.forEach((t)=>{let n=new Ze;To(n,Nr([[He(t),0.4,Hn],[He(t),-2.2,Hn],[He(t),-3,Hn+0.7],[He(t),-3.3,mt(18)-0.4],[He(t),-3.4,mt(18)+1]]),0.42,ue(13666894,0.35,0.85),24);let i=Y(n,new kn(1.25,16,12),zn,He(t),-3,mt(18));i.scale.y=0.8,e.add(n)}));var Eo=[16108573,8077252,7027222,13214266],Dr=13.5;if(cn==5||cn==7)yt("res",(e)=>{let t=Mn["led:DIN"].p,n=new Ze;n.position.copy(t);let i=ue(14205588,0.55),s=(r,o,a,l)=>{Y(n,Xe(r,o,20),a,l,0.5,0).rotation.z=Ue/2};s(0.32,Dr+0.6,Rt,Dr/2),s(1.05,4.4,i,Dr/2);for(let r of[-1,1])s(1.3,1.5,i,Dr/2+r*2.4);[1.9,0.8,-0.4,-2.4].map((r,o)=>[Eo[o],r]).forEach(([r,o])=>s(1.33,0.55,ue(r,0.5),Dr/2-o)),Fp(n,0.9),e.add(n)});var kp=(e)=>{let[t,n]=fo(ni(e));return Kt([He(t),n==ot.power-1?0.5:5.5,mt(n)])},zp=(e)=>(cn==7?e[0]>2:e[0]==cn)&&e[5]!="thick",Wy=dl.filter(zp);Wy.forEach(([,e,t,n,i,s],r)=>{let o=So(e,t),a=Mn[e+":"+t],l=e=="led"&&t=="DIN",c=a.p.clone(),h=s=="own";if(l)c.x+=Dr;let f=h?Mn[n].p:kp(n),u=h?Mn[n].d:fl,g=s?1:12.5,b=c.clone().addScaledVector(a.d,g),v=f.clone().addScaledVector(u,h?0.6:12.5),p=b.distanceTo(v),m=Math.min(26,6+p*0.14),M=Math.max(b.y,v.y)+Math.min(30,5+p*0.12)+r%6*1.7,R=b.clone().addScaledVector(a.d,m*(s=="half"?0.5:1)),w=v.clone().addScaledVector(u,h?9:m*0.8),E=R.clone().lerp(w,0.5);E.y=h?De+2+r%2:Math.max(M,9),E.z+=h?12:(r%5-2)*1.6,R.y=Math.max(R.y,De+2),w.y=Math.max(w.y,De+2),Bp(o,Nr([b,b.clone().addScaledVector(a.d,2.5),R,E,w,v.clone().addScaledVector(u,2.5),v]),h?0.8:0.72,ul[i],c,f,a.d,u,h?"":s?"ball":"plug",h?"":"plug")});var Gp=(e,t)=>yt(e,(n)=>{for(let[i,s,,r,o,a]of dl)if(i>2&&a!="own"&&t(i,s)){let l=new Ze,c=kp(r),h=c.z<0?-1:1;l.position.copy(c),Op(l,fl),To(l,Nr([[0,12.4,0],[0,16,0],[0,19,h*3],[0,20,h*8]]),0.72,ue(ul[o],0.45),16),n.add(l)}});Gp("stubs",(e)=>e<cn&&cn<7);if(cn==7)for(let e of["screen","mic","amp","red","blue","knob","led"])Gp("stub_"+e,(t,n)=>n==e);var _i=(e,t)=>{let n=le[e].children[0].geometry,i=n.index.count;n.setDrawRange(0,Math.floor(i/60*t)*60)},Xy=(e)=>{let[t,n,i]=le[e].children,s=ln[e];t.visible=n.visible=i.visible=!0,n.position.copy(s.A),i.position.copy(s.B),_i(e,1)},Mo=2.5,su=(e,t)=>{let[n,i,s]=le[e].children,{A:r,B:o,da:a,db:l}=ln[e];le[e].visible=t>0,i.position.copy(r).addScaledVector(a,22*(1-Te(t,0,0.7))),n.visible=t>0.6,_i(e,0.02+0.98*Te(t,0.6,1.4)),s.visible=t>1.3,s.position.copy(o).addScaledVector(l,22*(1-Te(t,1.35,2)))},ru=(e)=>{let t=le.caps.children[0];t.rotation.z=e,t.position.set(40+10.3*Math.sin(e),De+10.3-10.3*Math.cos(e),74)},ou=(e,t)=>{let[n,i]=le[e].children,s=n.geometry.index.count,r=Math.floor(s/60*0.07*t)*60;n.geometry.setDrawRange(r,s-r),i.visible=t<0.02},Vp=()=>{for(let e in ln)Xy(e);ru(0),le.esp.children[0].position.set(...hn),le.esp.children[0].rotation.set(0,0,0),gi(!1),wn(!1),ms.sw=ms.cable=ms.mac=null,le.bends.children.forEach((e)=>{e.visible=!0,e.children[1].visible=!0});for(let e of["red","blue","knob"])if(le[e])le[e].position.y=0},$e={},$i=(e)=>{if($e[e])return $e[e];let[t,n]=fo(e);return[He(t),8.7,mt(n)]},Dp=(e,t)=>t.length>7||t.startsWith("ESP ")?t:`${e} tip: ${t}`,Vt=(e,t={})=>{let n=ll(e.map((s)=>[$i(s.a),$i(s.b),s.r,!0,s.w||[],s.n||`${s.a} and ${s.b}`,s.good,!!s.free,s.d]),{plain:1,spot:[92,De,-14],scale:0.62,size:1,halo:0.6,cap:[2,20,-46],good:[2,20,-34],rest:[[60,De+3,34],[60,De+3,44]],...t}),i=t.lead??Gt;return{...n,zoom:(s)=>{let r=Math.max(0,Math.min(e.length-1,Math.floor((s-i)/Mt))),o=e[r];return o.free?[]:[{p:$i(o.a),w:t.zw||17,q:Dp("Red",o.a),c:"rd"},{p:$i(o.b),w:t.zw||17,q:Dp("Black",o.b)}]}}};var Ro=(e,t)=>({"usb:red":"Red wire","usb:black":"Black wire","sw:in":"Tab 1","sw:out":"Tab 2","red:A":"Leg 1","red:B":"Leg 2","blue:A":"Leg 1","blue:B":"Leg 2","caps:+":"Long legs","caps:-":"Stripe legs"})[e+":"+t]||t,qy={screen:"screen",mic:"microphone",amp:"amplifier",speaker:"speaker",knob:"knob",red:"red button",blue:"blue button",led:"light bar"},Rn=(...e)=>dl.filter((t)=>zp(t)&&e.some((n)=>n==t[1]||n==t[1]+":"+t[2])),Hp=(e)=>{let t=So(e[1],e[2]),n=ln[t],i=e[5]=="own";return[{p:n.A.toArray(),w:24,q:`${Ro(e[1],e[2])}, ${qy[e[1]]}`},{p:n.B.toArray(),w:24,q:i?e[3].slice(-1)+" screw":`${ni(e[3])}, board`}]},Co=(e,t,n={})=>{let i=e.map((o)=>So(o[1],o[2])),s=n.cap||[2,26,-46],r=(o)=>Math.min(e.length-1,Math.floor(o/Mo));return{on:[...t,...i],far:1,lab:[],view:n.view,zoom:(o)=>o>e.length*Mo?[]:Hp(e[r(o)]),say:(o)=>{let a=e[r(o)];return[[o>e.length*Mo?`${e.length} wires done`:`${r(o)+1} of ${e.length}: ${Vn[a[4]]} wire, ${Ro(a[1],a[2])} to ${ni(a[3])}`,...s]]},play:{d:e.length*Mo+0.7,f:(o)=>i.forEach((a,l)=>su(a,o-l*Mo))}}},Wp=(e,t,n={})=>{let i=e.map((r)=>So(r[1],r[2])),s=ll(e.map((r,o)=>[ln[i[o]].A.toArray(),ln[i[o]].B.toArray(),"",!0,[i[o]],`${Vn[r[4]]} wire: ${Ro(r[1],r[2])} to ${r[5]=="own"?r[3].slice(-1)+" screw":ni(r[3])}`,""]),{plain:1,cap:n.cap||[2,26,-46],before:(r)=>{let o=Math.max(0,Math.min(e.length-1,Math.floor((r-Gt)/Mt))),a=ln[i[o]];le.eyes.children.forEach((l,c)=>{l.position.copy(c?a.B:a.A),l.scale.setScalar(1+0.18*Math.sin(r*5))})}});return{on:[...t,...i,"eyes"],far:1,lab:[],view:n.view,...s,zoom:(r)=>Hp(e[Math.max(0,Math.min(e.length-1,Math.floor((r-Gt)/Mt)))]),wires:e}};var We=(e)=>`<ol class="do">${e.map((t)=>`<li>${t}</li>`).join("")}</ol>`,ht=(e)=>`<div class="box ok"><b>Check</b>${e}</div>`,wt=(e)=>`<div class="box no"><b>Careful</b>${e}</div>`,Yp=(e)=>`<div class="box"><b>Easy trick</b>${e}</div>`,Jt=(e,t)=>`<table class="bk"><tr>${e.map((n)=>`<th>${n}</th>`).join("")}</tr>${t.map((n)=>`<tr>${n.map((i)=>`<td>${i}</td>`).join("")}</tr>`).join("")}</table>`,fn='<b class="pon">I (ON)</b>',at='<b class="pof">O (OFF)</b>',Di="Dial on <b>20</b> in the white <b>DCV</b> part.",Xn="Dial on <b>200 Ω</b>.",$p="Look at every wire",un="Press O and pull out the cable first. ",Io=[],au=[],Zp=[],Ke=(e,t,n,i=[])=>{let s=Io.length;Io.push({h:e,t,...n});for(let r of i){let o=()=>s;if(r.scene!==n){let a=au.length;au.push({hide:1,h:"",t:"",...r.scene}),o=()=>Io.length+a}Zp.push([r,s,o])}},Ge=(e,t,n,i,s,r={})=>({a:[e,t],b:[n,i],q:s,...r}),Zi=(e,...t)=>[[e+" V","g","ok"],...t.map(([n,i])=>[n,"r","bad",i])],si=(e,t,n)=>[[e,"g","ok"],[t,"r","bad",n]],Yy=(e)=>e.map((t)=>{let[,n,i,s,r,o]=t,a=o=="own",l=a?"Screw "+s.slice(-1):ni(s),c=n=="red"||n=="blue",h=c?Vn[r][0].toUpperCase()+Vn[r].slice(1)+" wire":Ro(n,i);return{nm:c?`${n=="red"?"Red":"Blue"} button, ${Vn[r]}, to ${l}`:`${h} to ${l}`,lab:["On the part",a?"Amplifier":"Solder board"],a:[h,{screen:"Screen",mic:"Microphone",amp:"Amplifier",speaker:"Speaker",knob:"Knob",red:"Red button",blue:"Blue button",led:"Light bar, back side"}[n]],b:[l,a?"green connector":Pr(s)],ask:`Follow the ${Vn[r]} wire with your finger. Are both ends right?`,more:e.indexOf(t)?"":"Your wire can have another colour. Only the 2 names count.",q:si("Yes, both ends are right","No, one end is wrong",a?`Loosen the screw, move the wire to <b>${l}</b>, and turn the screw tight again.`:`Pull that plug out and put it on <b>${l}</b>. Count from the end of the row: letter first, then number.`)}}),cu=(e,t,n,i)=>{let s=Wp(e,t,{view:n,cap:i});return[s,{k:"look",n:"Every wire on the right name",g:$p,set:"Everything is off: switch on O, no cable in. Hold the board like in the picture: <b>1 on the left, A close to you</b>.",items:Yy(e),scene:s}]},dn=["board","ruler","sockets","sockJoints","marks","pins","pinJoints","links","rails","railDots","w_5v","w_3v3","w_gnd"],Cn=["usb","sw","caps",...iu,"bends"];var Ki=[...dn,...Cn,"esp",...cn>3?["stubs"]:[]],Uo=["chg","press","dmm"],Xs=[246,150,16,-10],Wn={cap:[2,22,-48],good:[2,22,-34]};$e["Tab 1"]=Mn["sw:in"].p.toArray();$e["Tab 2"]=Mn["sw:out"].p.toArray();$e["Long legs"]=Mn["caps:+"].p.toArray();$e["Stripe legs"]=Mn["caps:-"].p.toArray();var $y=()=>Vt([{a:"A11",b:"A24",r:"1",good:"only a 1, or above 50"},{a:"A1",b:"A24",r:"1",good:"only a 1, or above 50"},{a:"A1",b:"A11",r:"1",good:"only a 1, or above 50"}],{...Wn,before:()=>wn(!1)}),bs="The number can climb first, because the capacitors fill up. Wait until it stops.",Do="Pull off the wires you added in this part, one by one, and test again after each one. The wire that makes it good is on a wrong pin, or its part is broken.",hu=()=>({k:"rows",n:"Power rows apart",g:xo,set:`Switch on ${at}, <b>no cable</b> in. ${Xn} Use the free pins, there is no plug on them.`,scene:{on:[...Ki,"dmm"],far:1,view:Xs,lab:[],...$y()},items:[Ge("A11","3V3 row","A24","GND row",Sn(`3V3 and GND are joined. Do <b>not</b> switch on. ${Do}`),{more:bs}),Ge("A1","5V row","A24","GND row",Sn(`5V and GND are joined. Do <b>not</b> switch on. ${Do}`),{more:bs}),Ge("A1","5V row","A11","3V3 row",Sn(`5V and 3V3 are joined. This breaks the ESP32-S3. Do <b>not</b> switch on. ${Do}`),{more:bs})]}),Xp=4.2,No=[He(16.6),14,mt(8)],Zy=(e,t)=>{let n=e-t;le.finger.visible=n>0,le.finger.position.set(No[0],No[1]+2.2+26*(1-Te(n,0.1,0.9)),No[2]+14*(1-Te(n,0.1,0.9)))};$e.finger=No;var Ky=(e="4.75")=>Vt([{a:"A1",b:"A24",r:"5.03",good:e+" to 5.25 V"},{a:"A11",b:"A24",r:"3.30",good:"3.20 to 3.40 V"},{a:"finger",b:"A24",r:"",good:"",n:"Feel the metal box: cool, or a little warm",free:1}],{...Wn,to:an,from:Gn,lead:Xp,before:(t)=>{Lp(t,0.4),Zy(t,Xp+2*Mt)}}),gl=(e)=>Zi(e+" to 5.25",["0, or below 0.5",un+"Is the charger in the wall, and is the switch on I? Then test the switch and the red wires again in Part 2, step 7."],[`Between 0.5 and ${e}`,"The charger is too weak, or the cable is thin. Try another charger with <b>5V 2A</b> and another cable. Still low? "+un+"Something uses too much power."],["Above 5.3",un+"Do not use this charger. It must say <b>5V</b>."],["A minus sign","The 2 tips are swapped. Red goes on A1, black on A24. Read again."]),Kp=Zi("3.20 to 3.40",["0, or below 1",un+"Is 5V good on A1? Then the ESP32-S3 gives no 3.3 volts, or 3V3 is pulled down by a wrong wire. "+Do],["Between 1 and 3.2",un+"Something on the 3V3 row uses too much power. "+Do],["Above 3.5",un+"<b>5V reaches the 3V3 row.</b> Pull out the ESP32-S3 and all plugs. Look for solder between A6 and A8, and for an orange wire on the 5V row. Send me a photo."]),_l=si("Cool, or a little warm","Too hot to keep my finger on it",un+"Do not switch it on again. A part sits the wrong way round, or a wire is on a wrong pin. Send me a photo from above."),xl=(e)=>({k:"volts",n:"5V and 3.3V are right",g:ds,set:`The ESP32-S3 has <b>no</b> cable of its own. ${Di} Put the charger cable in the USB-C socket, then press ${fn}. Hold the tips far from other pins.`,scene:{on:[...Ki,...Uo,"finger"],far:1,view:Xs,lab:[],...Ky(e)},items:[Ge("A1","5V row","A24","GND row",gl(e)),Ge("A11","3V3 row","A24","GND row",Kp),Ge("ESP32-S3","the metal box on top","Finger","2 seconds",_l,{lab:["Touch","With"],nm:"ESP32-S3 stays cool",ask:"How does the metal box feel after 1 minute?"})]}),Po={k:"off",t:0,i:0},lu;if(cn>2){let e=cn==3?104:96,t=cn==3?-4:-30;tu("scrF",e,t,(n)=>{n.position.y=De+5,Y(n,ye(86,1.6,50),ue(11740718,0.5),0,-0.8,0),Y(n,ye(69,4,49.6,0.4),Pi,-1,2,0),lu=nn(57.6,43.2,(s,r,o)=>Jy(s,r,o),12);let i=Y(n,new Bn(57.6,43.2),new di({map:lu,toneMapped:!1}),0,4.06,0);i.rotation.x=-Ue/2;for(let s=0;s<14;s++)Y(n,ye(2.5,2.5,2.5),Xt,-41.4,-2.9,(s-6.5)*2.54)}),$e.scr=[e,De+9,t]}var Jp=(e,t=0,n=0)=>{if(Po.k==e&&Math.abs(Po.t-t)<0.06&&Po.i==n)return;Object.assign(Po,{k:e,t,i:n}),lu.userData.go()},jp=[[8,7],[49.6,7],[8,36.2],[49.6,36.2]];function Jy(e,t,n){let{k:i,t:s,i:r}=Po,o=(l,c,h,f,u)=>{e.fillStyle=l,e.fillRect(c,h,f,u)},a=(l,c,h,f="#f4efff",u=t/2)=>it(e,l,u,c,h,f);if(o(i=="off"?"#08080b":"#130c2b",0,0,t,n),i=="off")return;if(i=="rgb"){[["#e0202c","RED"],["#18a047","GREEN"],["#2057e0","BLUE"]].forEach(([l,c],h)=>{o(l,h*t/3,0,t/3+0.2,n),a(c,n/2,3.6,"#fff",(h+0.5)*t/3)});return}if(i=="text"){a("Hello!",11,9,"#ffc857");for(let l=0;l<5;l++)a("straight and sharp",21+l*4.4,3.4);return}if(i=="dot"){jp.forEach(([l,c],h)=>{if(e.strokeStyle="#6b4fd8",e.lineWidth=0.5,e.beginPath(),e.arc(l,c,4,0,7),e.stroke(),h==r&&s>0.9)e.fillStyle="#7cf29a",e.beginPath(),e.arc(l,c,2.6,0,7),e.fill()}),a("Touch the ring",n/2,4);return}if(i=="voice"){a("Speak",8,5,"#ffc857");for(let l=0;l<11;l++){let c=4+17*Math.abs(Math.sin(s*5+l*1.7)*Math.sin(s*2.3+l));o(l%2?"#ff7ac6":"#b9a6ff",5.6+l*4.3,27-c/2,2.8,c)}return}if(i=="tone"){a("Test sound",8,5,"#ffc857");for(let l=0;l<4;l++)e.strokeStyle=l<s*3%5?"#7cf29a":"#3a2f66",e.lineWidth=1.3,e.beginPath(),e.arc(22,27,5+l*4,-0.8,0.8),e.stroke();o("#f4efff",13,23.5,5,7);return}if(i=="rec"){let l=3-Math.floor(s*1.5);if(a(l>0?"Recording":"Playing",9,5,l>0?"#ff5d73":"#7cf29a"),l>0)a(String(l),27,18);else e.fillStyle="#7cf29a",e.beginPath(),e.moveTo(23,18),e.lineTo(38,27),e.lineTo(23,36),e.fill();return}if(i=="red"||i=="blue"){let l=i=="red"?"#e0202c":"#2f8fe8";e.fillStyle=s>0.9?l:"#2a2150",e.beginPath(),e.arc(t/2,24,11,0,7),e.fill(),a(i=="red"?"Red button":"Blue button",6.5,4.4);return}if(i=="knob"){let l=5+Math.round(4*Math.sin(s*2));a("Knob",7,5),a(String(l),23,15,"#ffc857");for(let c=0;c<10;c++)o(c<l?"#ffc857":"#3a2f66",5+c*4.8,35,3.6,4);return}if(i=="press"){a("Knob",7,5),a(s>0.9?"pressed":"press it",24,8,s>0.9?"#7cf29a":"#f4efff");return}if(i=="light")a("Light bar",7,5),["#e0202c","#18a047","#2057e0","#f1f1ee"].forEach((l,c)=>{if(o(l,5+c*12.2,18,10,14),c==Math.floor(s*1.2)%4)e.strokeStyle="#ffc857",e.lineWidth=1,e.strokeRect(5+c*12.2,18,10,14)})}var jy=[-33.3,hn[1]+1.7,hn[2]+6.2],uu=(e,t,n,i={})=>{let s=(r)=>Math.max(0,Math.min(e.length-1,Math.floor((r-Gt)/Mt)));return{on:t,far:1,view:n,lab:[],zoom:(r)=>[{p:$e.scr,w:76,q:"The screen"}],say:(r)=>[[`${s(r)+1} of ${e.length}: ${e[s(r)][0]}`,...i.cap||[2,26,-46]]],play:{lead:Gt,d:Gt+e.length*Mt+0.1,list:e.map(()=>[[0,0,0],[0,0,0]]),f:(r)=>{let o=s(r),a=r-Gt-o*Mt;i.before?.(r),Jp(r<0.4&&!i.live?"off":e[o][1],Math.max(0,Math.round(a*16)/16),e[o][2]||0),i.during?.(e[o],a,r)}}}},du=(e)=>e.map((t)=>({nm:t[0],a:[t[6]?.[0]||"Do",t[6]?.[1]||""],b:[t[6]?.[2]||"See",t[6]?.[3]||""],lab:["You","The robot"],ask:t[3],q:t[4],more:t[5]||""})),fu='Tell me: <b>"send the test program"</b>. I send it through this cable.',yl=`The charger cable must be <b>out</b> and the switch on ${at} before this cable goes in. Never both at the same time.`,pu=(e,t,n,i)=>({on:[...e,"mac","scrF"],far:1,view:t,lab:i,zoom:(s)=>s<2.6?[{p:jy,w:40,q:"Port on the ESP32-S3"}]:[{p:$e.scr,w:76,q:"The screen"}],say:(s)=>[[s<1.6?"Cable from the Mac into the ESP32-S3":s<3?"The red light turns on":"I send the test program",2,30,-46]],play:{d:6,f:(s)=>{gs(Te(s,0.5,1.6)),gi(s>1.7),Jp(s>3.6?n:"off",s>3.6?Math.round((s-3.6)*8)/8:0)}}}),Lo={};if(cn==2)for(let[e,t,n]of[["s1","w_usb_red",0.97],["s2","w_sw_out",0.035],["s3","w_caps_+",0.02],["s4","w_caps_-",0.025]]){yt(e,(r)=>{let o=Y(r,new Hi(2.4,2.4,11,24,1,!0),ue(1579037,0.6,0,{side:hi}));o.castShadow=!1});let i=le[e].children[0],s=Kt([0,1,0]);Lo[e]=(r,o=1)=>{let a=pl[t],l=Math.max(0.001,Math.min(0.999,n+(n>0.5?-1:1)*(1-r)*(n>0.5?0.34:0.2)));i.position.copy(a.getPointAt(l)),i.quaternion.setFromUnitVectors(s,a.getTangentAt(l)),i.scale.set(o,1,o)}}var _s=["s1","s2","s3","s4"],Lr=()=>_s.forEach((e)=>Lo[e](0));var ml={w_sw_out:0.4,"w_caps_+":0.34,"w_caps_-":0.42,w_usb_black:0.5},Qy=(...e)=>e.forEach((t)=>{_i(t,ml[t]),le[t].children[2].visible=!1}),vl={},Qp=[],Oo=(e,t)=>{let n=new Ze;t(n,(i,s,r,o,a)=>Qp.push([i,s,Kt([r,o,a]),e])),vl[e]=n},bi=(e,t,n,i,s,r=[0,0,0],o=1)=>{let a=new Ze;return fs[t][2](a,{}),a.position.set(n,i,s),a.rotation.set(...r),a.scale.setScalar(o),a.traverse((l)=>{if(l.name=="stand")l.visible=!1}),e.add(a),a},qp=(e,t,n,i,s=11,r=6,o=1)=>{let a=new Ze;a.position.set(t,0,n);for(let l=0;l<r;l++)Y(a,new pi(s-l%2*2*o,o,10,60),ue(i,0.45),0,o+(l>>1)*1.9*o,0).rotation.x=Ue/2;return e.add(a),a},bl=(e,t,n,i=0.8)=>Y(e,new cs(new ls(t.map(Kt),!1,"centripetal"),60,i,10),ue(n,0.45)),mu=(e,t,n,i,s=70)=>{let r=new Ze;return r.position.set(t,0,n),i.forEach((o,a)=>{let l=new Ze;l.position.z=a*5,bl(l,[[-s/2+13,1.3,0],[0,1.3,0.6],[s/2-13,1.3,0]],o,0.72);for(let c of[-1,1])Y(l,ye(14,2.45,2.45,0.15),Xt,c*(s/2-7),1.3,0);r.add(l)}),e.add(r),r},Sl=(e)=>(t)=>vl[e].children.forEach((n,i)=>{n.userData.y??=n.position.y,bp(n,n.userData.y+(1-Te(t,i*0.22,i*0.22+0.7))*45)}),ev=()=>{Oo("table",(B,N)=>{N("USB-C socket with 2 wires",bi(B,"usb",-92,0,-30),6,0,-16),N("Small switch",bi(B,"sw",-46,0,-30),0,14,-14),N("2 capacitors, 1000uF",bi(B,"caps",0,0,-26),0,20,-22);let j=qp(B,48,-28,14826318);qp(B,76,-28,2894390),N("Red and black wire",j,14,6,-18);let U=new Ze;U.position.set(-84,0,34);for(let de=0;de<3;de++)Y(U,Xe(2.5,34,20),ue(1579037,0.6),0,2.5,de*7).rotation.z=Ue/2;B.add(U),N("Heat shrink, 5 mm",U,0,5,-8);let X=new Ze;X.position.set(-20,0,40),Y(X,ye(34,24,30,4),ue(15856116,0.4),0,12,0),nu(X,30,12,24.1,(de)=>it(de,"5V 2A",15,6,6,"#50505a")),B.add(X),N("Charger and cable",X,0,24,-22);let Q=new Ze;Q.position.set(62,8,40);let re=po();re.scale.setScalar(0.94),Q.add(re),Y(Q,ye(82,13,46,5),ue(13220095,0.15,0.1,{transparent:!0,opacity:0.34,depthWrite:!1}),0,0.5,0),B.add(Q),N("ESP32-S3 stays in its bag until step 10",Q,0,8,-28)}),Ke("Put these on the table",We(["The <b>USB-C socket</b> with one red and one black wire.","The <b>small switch</b>, with I and O on it.","2 <b>capacitors</b> that say <b>1000uF 16V</b>.","Red and black wire, 22AWG. Heat shrink tube of 5 mm.","A <b>5V 2A charger</b> with a wide USB port, and its cable to USB-C.","Your solder board from Part 1, soldering iron, wire stripper and multimeter."])+ht("The 60 tests of Part 1 are all good.")+wt("The ESP32-S3 <b>stays in its bag</b> until step 10. First we prove that the power is right."),{on:[],loose:"table",view:[250,140,8],play:{d:2.8,f:Sl("table")}}),yt("usbl",(B)=>{for(let[N,j,U,X]of[[14826318,0,46,"red"],[2894390,0,88,"black"]]){let Q=Mn["usb:"+X].p;bl(B,[Q.toArray(),[-74,-5,Q.z+(U<60?-4:5)],[-56,-7.6,U],[-40,-7.6,U]],N,0.82);let re=Y(B,Xe(0.42,6,10),Rt,-37,-7.6,U);re.rotation.z=Ue/2}}),$e["Red wire"]=[-36,-7,46],$e["Black wire"]=[-36,-7,88];let e={on:["usb","usbl","chg","dmm"],far:1,view:[210,130,40,-30],lab:[],...Vt([{a:"Red wire",b:"Black wire",r:"5.06",good:"4.75 to 5.25 V"}],{to:an,from:0,lead:3,spot:[36,De,40],rest:[[4,De+3,88],[4,De+3,98]],cap:[-40,14,10],good:[-40,14,21],before:(B)=>{ii(Te(B,1.2,2.2))}})};Ke("Test the USB-C socket alone",We(["Take off <b>5 mm</b> of plastic at the end of both wires.","Tape the 2 wires to the table, <b>5 cm apart</b>. The bare ends must never touch each other.",Di,"Now put the charger cable in the socket.","Red tip on the red wire, black tip on the black wire.","<b>Pull the cable out again.</b>"])+ht("<b>4.75 to 5.25 V</b>, without a minus sign.")+wt("Use the wide USB port of the charger. A cable with USB-C at both ends often gives no power to a simple socket like this."),e,[{k:"usb",n:"The socket gives 5 volts",g:ds,set:"The 2 bare ends are far apart. "+Di+" Charger cable <b>in</b>.",scene:e,items:[Ge("Red wire","bare end","Black wire","bare end",Zi("4.75 to 5.25",["0","Pull the cable out. Try the cable the other way round, then another cable from a <b>wide</b> USB port. Still 0? The socket is broken."],["About -5","In your socket the 2 colours are <b>swapped</b>. Stop here and tell me. Do not solder it yet."],["Another number","Use another charger. It must say <b>5V</b>."]),{nm:"Red wire and black wire"})]}]);let t=$e["Tab 1"],n=$e["Tab 2"],i=[150,88,30,-44];Ke("Solder the switch",We(["Cut <b>15 cm of red wire</b>. Take off 5 mm at both ends.","Slide a <b>15 mm piece of heat shrink</b> on each red wire, and push it far back.","Solder the red wire of the <b>USB-C socket</b> to one tab.","Solder your new red wire to the <b>other</b> tab.","Leave the black wire of the socket alone."])+ht("One red wire on each tab. Both tabs are the same, so left or right does not matter.")+Yp("Push the bare wire through the small hole of the tab and bend it. Then it stays still while you solder.")+wt("Do not shrink the tubes yet. First we test. For the case we open these 2 joints one more time."),{on:["usb","sw","w_usb_red","w_sw_out","w_usb_black","s1","s2","ironT"],far:1,view:i,lab:[["USB-C socket",-88,4,52]],say:(B)=>[[B<1.4?"Red wire of the socket":B<3.4?"Solder it to one tab":B<5?"Your new red wire, 15 cm":B<7?"Solder it to the other tab":"One red wire on each tab",-40,4,22]],zoom:(B)=>[{p:[-40,t[1],t[2]-1],w:24,q:"The 2 tabs of the switch"}],play:{d:7.8,f:(B)=>{Lr(),Qy("w_usb_black"),_i("w_usb_red",0.45+0.55*Te(B,0.2,1.4)),le.w_usb_red.children[2].visible=!1,le.w_sw_out.visible=le.s2.visible=B>3.5,_i("w_sw_out",0.02+0.38*Te(B,3.6,4.8)),le.w_sw_out.children[2].visible=!1,le.w_sw_out.children[1].visible=!1;let N=Ws(B,[[1.7,t],[5.2,n]]);le.w_usb_red.children[2].visible=N>0,le.w_sw_out.children[1].visible=N>1}}});let s=$e["Long legs"],r=$e["Stripe legs"];Ke("Join the 2 capacitors",We(["Put one capacitor <b>on top of the other</b>, with both <b>stripes on the same side</b>. Tape them.","Twist the 2 <b>long</b> legs together. Twist the 2 legs at the <b>stripe</b> together.","Cut 10 cm of red and 10 cm of black wire. Slide a heat shrink piece on each.","<b>Red</b> wire to the long legs. <b>Black</b> wire to the stripe legs.","Cut off the leg ends that stick out."])+ht("Red is on the side <b>without</b> a stripe. Black is on the side <b>with</b> the stripe.")+wt("A capacitor the wrong way round gets hot and can burst. Look at the stripes twice."),{on:["caps","w_caps_+","w_caps_-","s3","s4","ironT"],far:1,view:[110,78,58,36],lab:[],say:(B)=>[[B<1.6?"Stripes on the same side":B<2.6?"Tape them, then twist the legs":B<5?"Red wire to the long legs":B<7.4?"Black wire to the stripe legs":"Red: no stripe. Black: stripe",40,24,98]],zoom:(B)=>B<2.6?[{p:[40,4,72],w:34,q:"Both stripes on the right"}]:[{p:[40,s[1],s[2]],w:26,q:"The 2 joints",marks:[["long legs",-1.2,...s],["stripe",1.2,...r]]}],play:{d:8,f:(B)=>{le.caps.traverse((j)=>{if(j.name=="cap1")j.position.y=26*(1-Te(B,0.3,1.4));if(j.name=="band")j.visible=B>1.8}),Lo.s3(0),Lo.s4(0);for(let[j,U,X]of[["w_caps_+","s3",2.7],["w_caps_-","s4",5.1]])le[j].visible=le[U].visible=B>X,_i(j,0.02+(ml[j]-0.02)*Te(B,X,X+0.9)),le[j].children[2].visible=!1;let N=Ws(B,[[3.4,s],[5.8,r]]);le["w_caps_+"].children[1].visible=N>0,le["w_caps_-"].children[1].visible=N>1}}});let o=[["w_sw_out","B4","red, from the switch"],["w_caps_+","B3","red, from the capacitors"],["w_caps_-","B13","black, from the capacitors"],["w_usb_black","B14","black, from the USB-C socket"]],a=(B)=>{let[N,,j]=$i(B);return[N,1,j]};Ke("Put 4 wires in row B",We(["Lay the board with <b>1 on the left, A close to you</b>.","Take off <b>8 mm</b> of plastic at the end of the 4 wires. Twist each one, and melt a little solder on it.","Push each bare end down through its hole, until the plastic touches the board.","Red wires come in through the gap at <b>A7</b>, black ones through the gap at <b>A12</b>."])+Jt(["Wire","Hole"],[["Red, from the switch","B4"],["Red, from the capacitors","B3"],["Black, from the capacitors","B13"],["Black, from the USB-C socket","B14"]])+ht("Reds behind the <b>5V</b> pins, blacks behind the <b>GND</b> pins. Row B is the empty row behind row A.")+wt("Never in B6 or B7. C6 and C7 beside them belong to the ESP32-S3."),{on:[...dn,...Cn.filter((B)=>B!="bends"),..._s],far:1,view:[130,88,26,-8],lab:[],say:(B)=>{let N=Math.min(3,Math.floor(B/2));return[[B>8?"4 wires are in":`${N+1} of 4: ${o[N][2]}, in ${o[N][1]}`,0,16,-36]]},zoom:(B)=>{let N=Math.min(3,Math.floor(B/2));return[{p:a(o[N][1]),w:24,q:o[N][1]}]},play:{d:8.5,f:(B)=>{Lr(),o.forEach(([N],j)=>_i(N,ml[N]+(1-ml[N])*Te(B,j*2+0.2,j*2+1.6)))}}});let l=[4,3,13,14];Ke("Solder them under the board",We(["Turn the board over, front to back. <b>1 stays on the left</b>, row A is now at the back.","Bend each bare end towards row A, flat on the <b>bare row wire</b>.","Solder it there: heat both, then add solder until it flows on both.","Cut off what sticks out.","Pull each wire gently. It must not move."])+Jt(["End","Solder it on"],[["B3 and B4","5V row, at A3 and A4"],["B13 and B14","GND row, at A13 and A14"]])+ht("B3 and B4 may touch each other, both are 5V. B13 and B14 too, both are GND.")+wt("No solder on <b>A7 and A12</b>. They keep 5V, 3V3 and GND apart."),{on:[...dn,"bends","iron"],flip:1,lab:[],say:(B)=>{let N=Math.min(3,Math.floor(B/2.2));return[[B>8.8?"4 joints done":`B${l[N]}: bend it to A${l[N]} and solder`,0,-9,mt(8)]]},zoom:(B)=>{let N=Math.min(3,Math.floor(B/2.2));return[{p:[He(l[N]),-2.9,mt(17.5)],w:20,q:`B${l[N]} to A${l[N]}`}]},play:{d:9.3,f:(B)=>{let N=null;if(le.bends.children.forEach((j,U)=>{let X=B-U*2.2;if(j.children[0].geometry.setDrawRange(0,Math.floor(24*(0.25+0.75*Te(X,0.2,0.9)))*60),j.children[1].visible=X>1.5,X>1&&X<2)N=l[U]}),le.iron.visible=!!N,N)xp(He(N),mt(18),0,-3)}}}),$e.restA=[60,De+3,34],$e.restB=[60,De+3,44];let c=(B)=>Gt+B*Mt,h=["w_caps_+","w_caps_-"],f={a:"restA",b:"restB",r:"",good:"",free:1},u=Vt([{...f,n:"Cable out. Resistor on the 2 joints, 5 seconds"},{...f,n:"Heat both joints and pull the wires off"},{...f,n:"Turn both over: stripe to the black wire"},{a:"Long legs",b:"A1",r:"00.5",good:"00.0 to 03.0",w:["w_caps_+"]},{a:"Stripe legs",b:"A24",r:"00.5",good:"00.0 to 03.0",w:["w_caps_-"]}],{...Wn,before:(B)=>{Lr(),wn(!1),ii(1-Te(B,0.2,1.1)),le.press.visible=!1;let N=B-c(1),j=B-c(2);if(le.r470.visible=B>c(0)-0.6&&N<0,le.r470.position.y=16*(1-Te(B,c(0)-0.6,c(0)+0.2)),ru(Ue*(1-Te(j,0.1,1))),le.ironT.visible=!1,N>0&&j<=0)Ws(N,[[0.35,$e["Long legs"]],[1.55,$e["Stripe legs"]]],0.9),h.forEach((U,X)=>ou(U,Te(N,0.85+X*1.2,1.25+X*1.2)));if(j>0&&j<Mt){let U=Ws(j,[[1.15,$e["Long legs"]],[1.95,$e["Stripe legs"]]],0.65);h.forEach((X,Q)=>{ou(X,1-Te(j,0.85+Q*0.8,1.15+Q*0.8)),le[X].children[1].visible=U>Q})}}});{let B=u.zoom,N=$e["Long legs"],j=(U)=>[["stripe",U<40?-1:1,U,N[1]+2,63]];u.zoom=(U)=>U<c(1)?[{p:[40,N[1]+4,N[2]],w:28,q:"470 ohm on the 2 joints"}]:U<c(3)?[{p:[40,N[1],N[2]+11],w:50,q:U<c(2)+0.1?"Wrong: red at the stripe":"Right: black at the stripe",marks:U>c(2)+0.1&&U<c(2)+1?[]:j(U<c(2)+0.1?34:46)}]:B(U)}let g=(B,N,j)=>[[B,"g","ok"],[N,"r","bad",j]],b={k:"capfix",n:"Turn the capacitors around",g:Yi,fix:1,fin:"The capacitors are right",end:'<p>Now prove plus and minus before you press I. The next list does that in the safe order.</p><a class="big" style="text-decoration:none;box-sizing:border-box;line-height:38px" href="#check-five-1">Go on with the 5V test</a>',set:`Charger cable <b>out</b>, switch on ${at}.`,scene:{on:[...dn,...Cn,..._s,"chg","press","dmm","r470","ironT"],far:1,view:[206,128,28,10],lab:[],...u},items:[{nm:"Empty them first",a:["470 ohm","one resistor"],b:["5 seconds","on the 2 bare joints"],lab:["Hold","Time"],ask:"Is the cable out, and did you hold the resistor on both joints?",q:g("Yes, done","They already had 5V the wrong way","Then use <b>2 new capacitors</b>, 1000uF 16V. A capacitor that had power the wrong way can fail later, even when it looks good. KHMERES ZA010, 0.04 dollars each.")},{nm:"Open the 2 joints",a:["Red wire","heat it, pull it off"],b:["Black wire","heat it, pull it off"],lab:["First","Then"],ask:"Are both wires off the capacitors?",more:"Heat a joint for 2 seconds, then pull the wire off. Leave the other ends in the board.",q:g("Yes, both are off","A leg broke off","Use a new capacitor, 1000uF 16V. A short leg does not hold well.")},{nm:"Turn them and solder",a:["Long legs","red wire"],b:["Stripe legs","black wire"],lab:["No stripe","Stripe"],ask:"Are both stripes on the side of the black wire?",more:"Turn the 2 taped capacitors over <b>together</b>. Then solder the wires again.",q:g("Yes, both stripes","Only one stripe","Then one capacitor is still the wrong way round. Open the joints and the tape, turn only that one, and check again: <b>both stripes on the same side</b>.")},Ge("Long legs","capacitors, red wire","A1","5V row",ti("The red wire has no contact at the capacitors or at <b>B3</b>. Heat that joint again."),{more:`${Xn} The cable stays out.`}),Ge("Stripe legs","capacitors, black wire","A24","GND row",ti("The black wire has no contact at the capacitors or at <b>B13</b>. Heat that joint again."))]},v=[...dn,...Cn,..._s,"press","dmm"],p=(B)=>(N)=>{Lr();let j=Math.max(0,Math.floor((N-Gt)/Mt));wn(B[Math.min(j,B.length-1)]),le.press.visible=!1},m=Vt([{a:"Tab 1",b:"Tab 2",r:"00.4",good:"00.0 to 03.0",n:"Switch on I: Tab 1 to Tab 2"},{a:"Tab 2",b:"A1",r:"00.5",good:"00.0 to 03.0",w:["w_sw_out"]},{a:"Long legs",b:"A1",r:"00.5",good:"00.0 to 03.0",w:["w_caps_+"]},{a:"Stripe legs",b:"A24",r:"00.5",good:"00.0 to 03.0",w:["w_caps_-"]}],{...Wn,before:p([1,1,1,1])}),M=Vt([{a:"Tab 1",b:"Tab 2",r:"1",good:"only a 1",n:"Switch on O: Tab 1 and Tab 2"},{a:"A1",b:"A24",r:"1",good:"only a 1, or above 50"},{a:"A1",b:"A8",r:"1",good:"only a 1"},{a:"A8",b:"A24",r:"1",good:"only a 1"}],{...Wn,before:p([0,0,0,0])}),R={on:v,far:1,view:Xs,lab:[],...m},w=`<b>No cable</b> in the socket, ESP32-S3 not in. The heat shrink is pushed back, so you can touch the joints. ${Xn} First touch the tips together: about 00.4.`;Ke("Test without power",We(["<b>No cable</b> in the USB-C socket. The ESP32-S3 is not in the board.","Board with 1 on the left, A close to you.",Xn,"Press the button and follow the picture."])+ht("Joined: <b>00.0 to 03.0</b>. Apart: <b>only a 1</b>.")+wt("5V and GND: the number can climb for a few seconds. That is the capacitors. It must end at a 1.")+'<a class="fx" href="#check-capfix-1">My capacitors are the wrong way round</a>',R,[b,{k:"join",n:"The power path",g:Yi,set:w,scene:R,items:[Ge("Tab 1","switch, wire from the USB-C socket","Tab 2","switch, wire to the board",ti("Press the <b>I</b> side of the switch and test again. Still a 1? Press the tips harder on the bare tabs. If it stays a 1 on both sides, the switch is broken."),{nm:"Tab 1 to Tab 2, switch I",more:`Press ${fn}.`}),Ge("Tab 2","switch","A1","5V row",ti("The red wire has no contact. Pull gently at <b>B4</b> and at <b>Tab 2</b>. Solder the loose end again.")),Ge("Long legs","capacitors, red wire","A1","5V row",ti('Is the red wire really on the <b>long</b> legs, without a stripe? If red and black are swapped, turn the capacitors around first.<a class="fx" href="#check-capfix-1">Show me how</a><br>Not swapped? Then the wire has no contact at the capacitors or at <b>B3</b>. Solder the loose end again.')),Ge("Stripe legs","capacitors, black wire","A24","GND row",ti('Is the black wire really on the legs at the <b>stripe</b>? If red and black are swapped, turn the capacitors around first.<a class="fx" href="#check-capfix-1">Show me how</a><br>Not swapped? Then the wire has no contact at the capacitors or at <b>B13</b>. Solder the loose end again.'))]},{k:"gap",n:"What must stay apart",g:xo,set:w,scene:{on:v,far:1,view:Xs,lab:[],...M},items:[Ge("Tab 1","switch","Tab 2","switch",[["Only a 1","g","ok"],["A number","r","bad","Press the <b>O</b> side and test again. Still a number? The 2 red wires touch each other at the tabs."]],{nm:"Tab 1 and Tab 2, switch O",more:`Press ${at}.`}),Ge("A1","5V row","A24","GND row",Sn("5V and GND are joined. Do <b>not</b> put a cable in. Look under the board between A6 and A13, and at the 2 joints of the capacitors."),{more:bs}),Ge("A1","5V row","A8","3V3 row",Sn("5V and 3V3 are joined. This would break the ESP32-S3. Look for solder across <b>A7</b> under the board.")),Ge("A8","3V3 row","A24","GND row",Sn("3V3 and GND are joined. Look for solder across <b>A12</b> under the board, and at the black joints B13 and B14."))]}]);let E=3.4,A={on:[...dn,...Cn,..._s,...Uo],far:1,view:Xs,lab:[],...Vt([{a:"A1",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Switch O: 5V row and GND"},{a:"Tab 1",b:"A24",r:"5.06",good:"4.75 to 5.25 V",n:"Switch O: plus and minus are right"},{a:"A1",b:"A24",r:"5.05",good:"4.75 to 5.25 V",n:"Switch I: 5V row and GND"},{a:"A8",b:"A24",r:"0.00",good:"0.00 to 0.10 V"},{a:"R4",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Pin 14, R4 and GND"},{a:"D6",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Pin 21, D6 and GND"},{a:"D7",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Pin 47, D7 and GND"}],{...Wn,to:an,from:Gn,lead:E,before:(B)=>{Lr(),le.press.visible=!1,ii(Te(B,0.6,1.8)),Ao(B,E+2*Mt+0.8,1),wn(B>E+2*Mt+0.8)}})},d=(B)=>Zi("0.00 to 0.10",["More than 0.5",un+`Power reaches <b>${B}</b>, where it must not be. Do not put in the ESP32-S3. Look under the board for solder that touches the 5V row or the red wire P3 to A1.`]),x=Zi("4.75 to 5.25",["About -5","<b>Pull the cable out. Do not press I.</b> Plus and minus are swapped, and the capacitors would get power the wrong way round. Look at the USB-C socket: its <b>red</b> wire must go to the switch, its <b>black</b> wire to B14. Send me a photo from above."],["0","Is the cable in, and the charger in the wall? Then move the red tip to the <b>other</b> tab. About 5 there? Good, that one is Tab 1."]);yt("r470",(B)=>{let N=$e["Long legs"],j=$e["Stripe legs"],U=N[1]+9,X=(N[0]+j[0])/2,Q=N[2];for(let ge of[N,j])bl(B,[[ge[0],ge[1]+0.6,Q],[ge[0],U-2,Q],[X+(ge[0]-X)*0.75,U,Q]],11843775,0.32);let re=ue(14205588,0.55),de=(ge,fe,Ie,Ve)=>{Y(B,Xe(ge,fe,20),Ie,X+Ve,U,Q).rotation.z=Ue/2};de(1.05,4.4,re,0);for(let ge of[-1,1])de(1.3,1.5,re,ge*2.4);[-1.9,-0.8,0.4,2.4].map((ge,fe)=>[Eo[fe],ge]).forEach(([ge,fe])=>de(1.34,0.5,ue(ge,0.5),fe))});let T=(B)=>Gt+B*Mt,I=Vt([{a:"A1",b:"A24",r:"-1",good:"",d:an-1,n:"Only -1? Then the dial is not on 20"},{a:"A1",b:"A24",r:"0.00",good:"",n:"Red plug in VΩmA, black plug in COM"},{a:"A1",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Resistor on the 2 joints for 5 seconds"},{a:"Tab 1",b:"A24",r:"5.06",good:"4.75 to 5.25 V",n:"Cable in, switch O: Tab 1 and A24"},{a:"A1",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Cable in, switch O: A1 and A24"}],{...Wn,to:an,from:an-1,before:(B)=>{Lr(),le.press.visible=!1,wn(!1),ii(B<T(2.9)?1-Te(B,0.2,1.1):Te(B,T(3),T(3)+0.7)),le.r470.visible=B>T(2)+0.2&&B<T(3),le.r470.position.y=16*(1-Te(B,T(2)+0.2,T(2)+0.8))}});{let B=I.play.f,N=I.zoom;I.play.f=(j)=>{B(j);let U=j-T(0),X=j-T(2);if(U>0.85&&U<Mt){let Q=Te(U,1.6,2.1);Qh(an-1+Q,Q<0.9?"-1":"0.00")}if(X>0.85&&X<Mt)Qh(an,X<1.4?"-1.02":X<1.8?"-0.31":"0.00")},I.zoom=(j)=>j<T(1)?[{p:[92,De+16,-14],w:46,q:"Dial on 20, white part"}]:j<T(2)?[{p:[106.26,De+19,13.899999999999999],w:34,q:"The 2 plugs"}]:j<T(3)?[{p:[40,$e["Long legs"][1]+4,$e["Long legs"][2]],w:26,q:"470 ohm on the 2 joints"}]:N(j)}let C={k:"minus",n:"Find the reason for -1",g:ds,fix:1,fin:"Now it is safe to go on",end:'<p>Plus and minus are right, and the switch works. Go back to the list. Now you may press I when it asks you.</p><a class="big" style="text-decoration:none;box-sizing:border-box;line-height:38px" href="#check-five-1">Go on with the 5V test</a>',set:`First <b>pull the charger cable out</b>. Switch on ${at}.`,scene:{on:[...dn,...Cn,..._s,...Uo,"r470"],far:1,view:Xs,lab:[],...I},items:[Ge("20","white part, DCV","-1","alone means: wrong place",[["Yes, on 20 in the white part","g","ok"],["It was on another number","r","bad","That was the reason. <b>-1 with nothing behind it</b> only means: too much for this place of the dial. <b>20m</b> and <b>2000m</b> are not 20. Turn the dial to <b>20</b> in the white DCV part."]],{nm:"The dial",lab:["Dial on","Display"],ask:"Does the dial point to 20 in the white DCV part?"}),Ge("VΩmA","the middle hole","COM","the lowest hole",[["Yes","g","ok"],["No, they were swapped","r","bad","That gives a <b>minus sign</b> in front of every number. Put the red plug in <b>VΩmA</b> and the black plug in <b>COM</b>."]],{nm:"The 2 plugs of the meter",lab:["Red plug","Black plug"],ask:"Is the red plug in VΩmA, and the black plug in COM?"}),Ge("A1","5V row","A24","GND row",[["0.00 to 0.10, also with a minus","g","ok"],["Still about 1 or -1","r","bad","Hold the resistor on longer: 10 seconds, on bare metal at both joints. Is it still there after that? Then leave the cable out and send me a photo of the display and the board."]],{nm:"Empty the capacitors",more:"Hold the 2 legs of a <b>470 ohm</b> resistor on the 2 bare joints of the capacitors for <b>5 seconds</b>. The 200 Ω test can leave a little power in them. Then measure."}),Ge("Tab 1","switch, wire from the USB-C socket","A24","GND row",x,{nm:"Plus and minus are right",more:`Now the charger cable <b>in</b>. The switch stays on ${at}.`}),Ge("A1","5V row","A24","GND row",[["0.00 to 0.10 V","g","ok"],["About 5","r","bad",`The switch is on I. Press ${at}. Still 5? The 2 red wires touch at the switch.`],["A minus number","r","bad","Pull the cable out. Send me a photo of the display and of the board from above."]],{nm:"A1, switch O",more:`The cable is in, the switch is still on ${at}.`})]};Ke("Measure 5V, without the ESP32-S3",We(["The ESP32-S3 is <b>still in its bag</b>.",`Switch on ${at}. ${Di}`,"Put the charger cable in the USB-C socket.",`Press ${fn} when the picture tells you.`,"At the end press O, and <b>pull the cable out</b>."])+Jt(["Place","Good"],[["A1, switch O","0.00"],["Tab 1, switch O","4.75 to 5.25"],["A1, switch I","4.75 to 5.25"],["A8 and all other pins","0.00"]])+wt("Hold the 2 tips far apart. If they touch each other or 2 pins at once, there is a short.")+'<a class="fx" href="#check-minus-1">My multimeter shows -1 or a minus sign</a>',A,[{k:"five",n:"5V only where it belongs",g:ds,set:`ESP32-S3 <b>not</b> in the board. ${Di} Switch on ${at}, then the charger cable in.`,scene:A,items:[Ge("A1","5V row","A24","GND row",Zi("0.00 to 0.10",["About 5",`The switch is on I. Press ${at} and read again. Still 5? The 2 red wires touch at the switch.`],["-1, or a minus sign",'<b>Pull the cable out, and do not press I.</b> A number like -0.01 is fine, that is 0. For every other minus number, follow this short test.<a class="fx" href="#check-minus-1">Show me how, 5 places</a>']),{nm:"A1, switch O",more:`The switch is on ${at}.`}),Ge("Tab 1","switch, wire from the USB-C socket","A24","GND row",x,{nm:"Tab 1, switch O",more:"This proves that plus and minus are right, <b>before</b> power reaches the capacitors."}),Ge("A1","5V row","A24","GND row",gl("4.75"),{nm:"A1, switch I",more:`Now press ${fn}.`}),Ge("A8","3V3 row","A24","GND row",d("A8"),{more:"Leave the switch on I."}),Ge("R4","pin 14, beside 5V","A24","GND row",d("R4")),Ge("D6","pin 21","A24","GND row",d("D6")),Ge("D7","pin 47","A24","GND row",d("D7"),{more:`After this one: press ${at} and pull the cable out.`})]},C]);let z=["Tab 1","Tab 2","Long legs","Stripe legs"];Ke("Cover the 4 joints",We(["Cable <b>out</b>, switch on O.","Slide each heat shrink tube over its joint. No bare metal may show.","Hold a lighter <b>below</b> it for 2 seconds, or roll the hot iron along it. The tube gets tight.","Put a drop of hot glue where the 4 wires enter row B, so they cannot bend and break."])+ht("You see no bare metal at the switch and the capacitors.")+wt("Keep the flame moving. If the plastic of the wire gets soft, stop."),{on:[...dn,...Cn,..._s,"ironT"],far:1,view:[150,100,34,-6],lab:[],say:(B)=>{let N=Math.min(3,Math.floor(B/1.9));return[[B>7.6?"All 4 joints are covered":`${N+1} of 4: ${z[N]}`,0,24,8]]},zoom:(B)=>{let N=Math.min(3,Math.floor(B/1.9));return[{p:$i(z[N]),w:30,q:z[N]}]},play:{d:8.2,f:(B)=>{let N=null;if(_s.forEach((j,U)=>{let X=B-U*1.9;if(Lo[j](Te(X,0.1,0.9),1-0.38*Te(X,1.1,1.6)),X>1&&X<1.7)N=[U,X]}),le.ironT.visible=!!N,N){let j=$i(z[N[0]]);le.ironT.children[0].position.set(j[0],j[1]+1.8,j[2]-8+14*(N[1]-1)),le.ironT.children[1].visible=!1}else le.ironT.children[1].visible=!0}}}),yt("espU",(B)=>{let N=po();N.rotation.x=Ue,N.position.set(0,De+4.6,0),B.add(N);let j=Y(B,ye(96,1.2,52,0.4),ue(12160346,0.9),0,De+0.6,0);j.receiveShadow=!0;let U=Y(N,new kn(4,16,12),new di({color:16724016,transparent:!0,opacity:0.4,depthWrite:!1}),-24.5,0,14.5);U.name="uled"});let O=(B,N)=>[He(B),De+4.6+6.4,N*12.7];$e["3V3 pin"]=O(23,1),$e["GND pin"]=O(23,-1),$e["5V pin"]=O(3,1),$e["GND pin 2"]=O(2,-1);let V=[["5V",He(3),4,22],["3V3",He(23),4,22],["GND",He(23),4,-22],["GND",He(2),4,-22]],H=[190,100,2,22],ee={spot:[80,De,0],cap:[0,20,-36],good:[0,20,-26],rest:[[50,De+3,34],[50,De+3,44]]},G=(B)=>le.espU.traverse((N)=>{if(N.name=="uled")N.visible=B}),se={on:["espU","dmm"],far:1,view:H,lab:V,...Vt([{a:"3V3 pin",b:"GND pin",r:"1",good:"only a 1, or above 50"},{a:"5V pin",b:"GND pin 2",r:"1",good:"only a 1, or above 50"}],{...ee,before:()=>G(!1)})},q=[-33.3,De+2.9,-6.2],K={on:["espU","mac","dmm"],far:1,view:H,lab:V,...Vt([{a:"3V3 pin",b:"GND pin",r:"3.30",good:"3.20 to 3.40 V"},{a:"5V pin",b:"GND pin 2",r:"",free:1,good:"",n:"After 1 minute: cool, or a little warm"}],{...ee,to:an,from:Gn,lead:3,before:(B)=>{gs(Te(B,0.6,1.8),q),G(B>1.9)}})};Ke("Test the ESP32-S3 alone",We(["Take the ESP32-S3 out of its bag. Hold it at the edges.","Lay it <b>on its back</b> on dry cardboard, pins up, USB ports on the <b>left</b>.","First 2 tests without a cable, on <b>200 Ω</b>.","Then put a cable from your <b>Mac</b> in one of its USB ports. Both ports are fine.","Measure 3V3, wait 1 minute, feel it, and pull the cable out."])+ht("3V3 to GND: <b>only a 1, or above 50</b>. With the cable: <b>3.20 to 3.40 V</b>, and it stays cool.")+wt("Use only the <b>corner pins</b>. In the middle a tip can touch 2 pins at once.")+'<div class="box"><b>Is it bad?</b>Then it came broken from the shop, because it was never in your board. Send me the number, and take it back.</div>',se,[{k:"esp0",n:"ESP32-S3 without a cable",g:xo,set:`No cable. The ESP32-S3 lies on its back, USB on the left. ${Xn}`,scene:se,items:[Ge("3V3 pin","front row, last pin on the right","GND pin","back row, last pin on the right",Sn("3V3 and GND are joined <b>inside</b> this ESP32-S3. Do not use it. It was never in your board, so the shop should change it.")),Ge("5V pin","front row, second pin from the left","GND pin 2","back row, first pin on the left",Sn("5V and GND are joined <b>inside</b> this ESP32-S3. Do not use it. The shop should change it."),{nm:"5V pin and GND pin"})]},{k:"esp1",n:"ESP32-S3 with the Mac cable",g:ds,set:`Cable from the Mac in the ESP32-S3. A small light turns on. ${Di}`,scene:K,items:[Ge("3V3 pin","front row, last pin on the right","GND pin","back row, last pin on the right",Zi("3.20 to 3.40",["0","Is the small light on? If not, use another cable: some cables only charge. Then press the tips on bare metal."],["Another number","Pull the cable out. Do not use this ESP32-S3. Send me the number."])),Ge("ESP32-S3","the metal box","Finger","2 seconds",_l,{lab:["Touch","With"],nm:"It stays cool",ask:"How does it feel after 1 minute?",more:"After this one: pull the cable out."})]}]),Ke("Push in the ESP32-S3",We([`Switch on ${at}, charger cable <b>out</b>, Mac cable <b>out</b>.`,"Board with 1 on the left, A close to you.","USB ports of the ESP32-S3 to the <b>left</b>, names up.","Put all 44 pins on their holes. Look from the front and from the back: no pin stands beside a hole.","Push slowly and straight, first left, then right."])+ht("Back row: <b>5V is at P3</b>, 3V3 at P23. Front row: GND is at F23.")+wt("One hole to the left or right breaks it. Holes 2 and 23 are both filled, 1 and 24 are empty."),{on:[...dn,...Cn,"esp"],far:1,view:[140,100,8,-4],tilt:0.55,lab:[["USB ports left",-46,18,mt(8)-4]],say:(B)=>[[B<2.6?"Names up, USB to the left":"All 44 pins are in",0,34,-30]],zoom:(B)=>[{p:[He(3),6,mt(3)],w:22,q:"5V at P3"},{p:[He(23),6,mt(13)],w:22,q:"GND at F23"}],play:{d:3.4,f:(B)=>{tv(),le.esp.children[0].position.set(0,hn[1]+38*(1-Te(B,0.3,2.2)),hn[2])}}});let _e=xl("4.75");Ke("First time together",We(["The ESP32-S3 has <b>no</b> cable of its own.",`${Di} Charger cable in, then press ${fn}.`,"The small light on the ESP32-S3 turns on.","Measure 5V, then 3.3V. Then feel the metal box.",`Press ${at} and pull the cable out.`])+Jt(["Place","Good"],[["A1 and A24","4.75 to 5.25"],["A11 and A24","3.20 to 3.40"],["Metal box after 1 minute","not hot"]])+wt("Smell something, or is it hot? Press O at once and pull the cable out."),_e.scene,[_e])},tv=()=>{},nv=()=>{let e=Rn("screen"),t=(...H)=>e.filter((ee)=>H.includes(ee[2])),n=[...Ki,"screen"],i=[212,112,0,46],s=[40,28,-48],r={view:i,cap:s};Oo("table",(H,ee)=>{ee("Screen, back side up",bi(H,"screen",-30,9,-20),0,6,-34),ee("13 jumper wires",mu(H,78,-44,[15763770,2894390,3516392,10132646,10117848,4177762,15909424,15856110,15909424,3516392,4177762,10117848,10132646]),0,6,-9)}),Ke("Get the screen ready",We([`Switch on ${at}. Pull out the charger cable <b>and</b> the Mac cable.`,"Lay the screen on its face, on a soft cloth. The 14 pins point up, on the <b>left</b>.","Read the pin names on the back.","Take 13 whole jumper wires, with a plug at both ends."])+'<img src="../../assets/u1.jpg" alt="The place U1 on the back of the screen" loading="lazy">'+ht("On the back, <b>U1 has a black chip</b>. Without it the picture works, but touch does not.")+wt("Never plug a wire in or out while the power is on."),{on:[],loose:"table",view:[240,130,-8],play:{d:1.6,f:Sl("table")}});let o=(H,ee,G,se="",q=[])=>Ke(H,G+Jt(["Screen","Board","Colour"],ee.map((K)=>[K[2],ni(K[3])+", "+Pr(K[3]).replace("pin ","").replace(", second wire pin",", 2nd"),Vn[K[4]]]))+se,Co(ee,[...n,...a],r),q),a=[],l=t("VCC","GND"),c=t("CS","RESET","DC","SDI","SCK","LED"),h=t("T_CLK","T_CS","T_DIN","T_DO","T_IRQ"),f=(H)=>H.map((ee)=>`w_${ee[1]}_${ee[2]}`);o("Screen: 2 power wires",l,We(["First put the plug on the screen, then on the board.","Read the name, then count the hole: letter, number."]),wt("VCC goes to the <b>3V3 row</b>, never to 5V.")),a.push(...f(l)),$e.restA=[60,De+3,34],$e.restB=[60,De+3,44],$e["CS pin"]=ln.w_screen_CS.A.toArray();let u=$i("D17"),g=new di({color:16762967}),b=(H)=>Gt+H*Mt,v=u[1]+1.2,p=-33.2,m=24;yt("find",(H)=>{let ee=(se,q)=>{let K=new Ze,_e=Y(K,ye(se,0.5,q,0.1),g,se>q?se/2:0,0,se>q?0:-q/2);return _e.castShadow=!1,H.add(K),K};ee(u[0]-p,0.8).position.set(p,v,u[2]),ee(0.8,m-u[2]).position.set(u[0],v,m);let G=Y(H,new pi(1.9,0.42,10,36),g);G.rotation.x=Ue/2,G.castShadow=!1});let M={a:"restA",b:"restB",r:"",good:"",free:1},R=Vt([{...M,n:"1. Row D: follow the letter D"},{...M,n:"2. Number 17: the middle one of 7 pins"},{...M,a:"CS pin",b:"D17",n:"3. Blue wire: CS on the screen, then D17"}],{cap:s,before:(H)=>{let ee=H-b(0),G=H-b(1),se=H-b(2),[q,K,_e]=le.find.children;le.find.visible=ee>0&&se<1.2,q.scale.x=Math.max(0.01,Te(ee,0.1,1.3)),K.visible=G>0,K.scale.z=Math.max(0.01,Te(G,0.1,1)),_e.visible=G>0.1;let B=14+Math.min(3,Math.max(0,Math.floor((G-0.1)/0.5)));_e.position.set(He(B),v+0.2,u[2]),su("w_screen_CS",se)}}),w=(H,ee)=>[{p:[u[0],5,u[2]+1.5],w:25,q:ee,marks:H}],E=(H)=>[`D${H}`,0,He(H),1,u[2]+4.6];R.zoom=(H)=>H<b(1)?w([],"7 metal pins in row D"):H<b(2)?w([14,17,20].map(E),"D17, the middle pin"):[{p:ln.w_screen_CS.A.toArray(),w:24,q:"CS, screen"},{p:ln.w_screen_CS.B.toArray(),w:24,q:"D17, board"}];let A={k:"find",n:"Find D17",g:"Screen: 6 picture wires",fix:1,all:1,fin:"You can find every pin now",end:"<p>All names work the same way: <b>first the letter, then the number</b>. D15 is 2 pins to the left of D17.</p>",set:`Switch on ${at}, both cables <b>out</b>. Board with 1 on the left, A close to you.`,scene:{on:[...n,...f(l),"w_screen_CS","find"],far:1,view:[158,100,2,22],lab:[],...R},items:[{nm:"Find row D",a:["D","letter on the left edge"],b:["7 metal pins","in front of the ESP32-S3"],lab:["Look for","You see"],ask:"Do you see the 7 pins in row D?",more:"The letters go from A, close to you, to R at the back.",q:si("Yes, I see them","No","A is the row close to you. Count A, B, C, D. The board must lie with <b>1 on the left</b>.")},{nm:"Find number 17",a:["17","number on the front edge"],b:["Middle pin","of the 7 pins"],lab:["Look for","You see"],ask:"Did you find the middle pin?",more:"The 7 pins are D14, D15, D16, <b>D17</b>, D18, D19 and D20.",q:si("Yes, that is D17","I count fewer than 7 pins","Then do not plug in yet. Send me a photo of the board from above.")},{nm:"Plug in the blue wire",a:["CS","pin on the screen"],b:["D17","metal pin on the board"],lab:["One plug","Other plug"],ask:"Is one plug on CS and the other on D17?",more:"The black plug of the wire has a small hole. Push it down over the metal pin until it stops.",q:si("Yes, both ends are in","It is on another pin","Pull the plug straight up and put it on the middle pin of the 7. Power stays off.")}]};o("Screen: 6 picture wires",c,We(["All 6 go to <b>row D</b>, in front of the ESP32-S3.","One wire at a time. Push until you feel it stop."]),ht("D15 to D18 are side by side, and D6 and D7 are side by side.")+'<a class="fx" href="#check-find-1">What is D17? Show me</a>',[A]),a.push(...f(c)),o("Touch: 5 wires",h,We(["T_CLK and T_DIN go to <b>row C</b>, right in front of D6 and D7.","The other 3 go to <b>row R</b>, behind the ESP32-S3."]),ht("One pin of the screen stays <b>empty: SDO</b>."));let[d,x]=cu(e,n,i,s);Ke("Look at every wire",We(["Do not switch on yet.","Press the button. You see only one wire each time.","Follow it with your finger, and read both names."])+ht("13 wires, and SDO is empty."),d,[x]);let T=hu(),I=xl("4.75");Ke("Test without power",We([`Switch on ${at}, both cables <b>out</b>.`,Xn,"Use the free pins A1, A11 and A24."])+ht("<b>Only a 1, or above 50</b>, when the number stops.")+wt("A small number means a wire is on a wrong pin. Do not switch on."),T.scene,[T]),Ke("Switch on and measure",We([`Charger cable in, then press ${fn}.`,"Measure 5V and 3.3V, and feel the ESP32-S3.",`Press ${at} and pull the cable out.`])+ht("The screen can stay <b>dark or white</b>. That is normal, there is no program yet."),I.scene,[I]),Ke("Send the test program",We([`Press ${at} and pull the charger cable out.`,"Put the cable from your <b>Mac</b> in the ESP32-S3.",fu,"Leave the cable in for the next step."])+ht("After about 1 minute you see 3 colours.")+wt(yl),pu([...dn,...Cn,"esp"],i,"rgb",[]));let C="Press a little harder, or use your nail. Still nothing? Check T_CS, T_DIN, T_DO, T_CLK and T_IRQ again. No chip on U1? Then this screen has no touch.",O=[["3 colours","rgb",0,"Do you see red, green and blue, in this order?",[["Yes, just like the picture","g","ok"],["Other colours, or another order","","bad","Your wires are good. I only change one line in the program. Tell me which colours you see."],["White or dark","r","bad","Check CS, DC, RESET, SDI, SCK and LED again, one by one. Dark means LED, white means one of the others."]],"",["Look","at the screen","3 colours","red, green, blue"]],["Text","text",0,"Is the text straight and sharp?",[["Yes","g","ok"],["Turned or mirrored","","bad","Your wires are good. I turn it in the program. Tell me how it looks, or send a photo."],["Lines or snow","r","bad","SCK or SDI has a bad contact. Push both plugs in again at both ends."]],"",["Look","at the screen","Hello!","straight and sharp"]],...["top left","top right","bottom left","bottom right"].map((H,ee)=>["Touch "+H,"dot",ee,"Is the green dot under your finger?",[["Yes","g","ok"],["The dot is somewhere else","","bad","Touch works. I set the corners in the program. Tell me where the dot is."],["No dot","r","bad",C]],"",["Touch","the ring "+H,"Green dot","under your finger"]])],V=uu(O,[...dn,"esp","mac","scrF","finger"],i,{cap:s,live:1,before:()=>{gs(1),gi(!0)},during:(H,ee)=>{let G=H[1]=="dot";if(le.finger.visible=G,G){let[se,q]=jp[H[2]],K=$e.scr;le.finger.position.set(K[0]-28.8+se,K[1]+24*(1-Te(ee,0.2,0.9)),K[2]-21.6+q)}}});Ke("Try the screen",We(["The Mac cable is in, the charger cable is out.","Press the button and compare with the picture.","Touch the 4 rings with your finger."])+ht("Colours, text and touch are all good. Then the screen is finished."),V,[{k:"see",n:"Picture and touch",g:"Try it",set:"The Mac cable is in the ESP32-S3, the test program is running.",scene:V,items:du(O)}])},iv=()=>{let e=[232,118,2,-52],t=[-14,30,-56],n={view:e,cap:t},i=Rn("mic"),s=Rn("amp"),r=Rn("speaker"),o=(T,...I)=>T.filter((C)=>I.includes(C[2])),a=(T)=>T.map((I)=>`w_${I[1]}_${I[2]}`),l=[...Ki],c=[];Oo("table",(T,I)=>{I("Microphone",bi(T,"mic",-96,14,-24,[1.05,0,0]),0,10,-8),I("Amplifier",bi(T,"amp",-46,16,-24,[1.05,Ue/2,0]),0,8,-14),I("Speaker",bi(T,"speaker",6,0,-14),0,18,-40),I("11 jumper wires",mu(T,76,-40,[15763770,2894390,9067060,15909424,4177762,3516392,14826318,2894390,10117848,10132646,15856110]),0,6,-9)}),Ke("Get the sound parts ready",We([`Switch on ${at}, both cables <b>out</b>. The screen stays connected.`,"The round <b>microphone</b>, the purple <b>amplifier</b> with the green connector, and the <b>speaker</b>.","11 whole jumper wires and a small screwdriver."])+ht("The microphone and the amplifier have their <b>metal pins already soldered</b>. Loose pins in the bag? Tell me first, then I add a soldering step.")+wt("Do not touch or blow into the small hole of the microphone."),{on:[],loose:"table",view:[250,130,-4],play:{d:1.8,f:Sl("table")}});let h=(T)=>[T[2],ni(T[3])+", "+Pr(T[3]).replace("pin ",""),Vn[T[4]]],f=(T,I,C,z,O="")=>{Ke(T,C+Jt([z,"Board","Colour"],I.map(h))+O,Co(I,[...l,I[0][1],...c],n)),c.push(...a(I),I[0][1])};f("Microphone: 3 power wires",o(i,"VDD","GND","L/R"),We(["Hold the microphone with its names towards you. The pins are on the back.","VDD to the <b>3V3 row</b>.","GND and L/R both to the <b>GND row</b>."]),"Microphone",wt("Never VDD on the 5V row. 5V breaks this microphone.")),f("Microphone: 3 sound wires",o(i,"WS","SCK","SD"),We(["These 3 go to <b>row R</b>, behind the ESP32-S3, side by side."]),"Microphone",ht("All 6 pins of the microphone have a wire.")),f("Amplifier: 2 power wires",o(s,"VIN","GND"),We(["Read the names on the purple board.","VIN to the <b>5V row</b>. This is the only red jumper wire here.","GND to the GND row."]),"Amplifier",wt("Do not swap VIN and GND.")),f("Amplifier: 3 sound wires",o(s,"DIN","BCLK","LRC"),We(["These 3 go to <b>row R</b>, right beside the microphone wires."]),"Amplifier",ht("<b>GAIN and SD stay empty.</b> The amplifier also has a pin with the name SD. It is not the SD of the microphone.")),yt("driver",(T)=>{let I=new Ze;Y(I,Xe(1,30,16,0.7),Rt,0,15,0),Y(I,Xe(4,26,20),ue(15910962,0.5),0,43,0),T.add(I)});let u=Kt([0,1,0]).applyEuler(new Zn(1.05,Ue/2,0)),g=new It().makeRotationFromEuler(new Zn(1.05,Ue/2,0)).setPosition(-72,De+20,8),b=[-2.5,2.5].map((T)=>Kt([-6.2,8.6,T]).applyMatrix4(g)),v=pl["w_speaker_+"].getPointAt(0.55);yt("jst",(T)=>{Y(T,ye(7,5,7,0.6),ue(15987694,0.4),0,0,0);for(let I of[-1.5,1.5]){let C=Y(T,Xe(0.8,10,12),ue(I<0?14826318:2894390,0.45),-7,0,I);C.rotation.z=Ue/2}}),Ke("Connect the speaker",We(["Cut off the small <b>white plug</b> of the speaker.","Take off <b>5 mm</b> of plastic and twist each end.","Open the 2 green screws. Red goes in at <b>+</b>, black at <b>-</b>.","Turn the screws tight. Pull gently: the wires must stay in."])+ht("No thin loose wire sticks out of the green connector.")+wt("Never connect a speaker wire to <b>GND</b>. Both wires go only to the amplifier."),{on:[...l,"mic","amp","speaker",...a(i),...a(s),...a(r),"cutter","jst","driver"],far:1,view:[170,100,10,-86],lab:[],say:(T)=>[[T<1.8?"Cut off the white plug":T<4?"Red in +, black in -":T<7.4?"Turn both screws tight":"The speaker is connected",-84,30,-36]],zoom:(T)=>T<1.8?[{p:v.toArray(),w:36,q:"White plug"}]:[{p:b[0].clone().lerp(b[1],0.5).toArray(),w:26,q:"Green connector",marks:[["+",-1.2,...ln["w_speaker_+"].B.toArray()],["-",1.2,...ln["w_speaker_-"].B.toArray()]]}],play:{d:8,f:(T)=>{a(r).forEach((H,ee)=>{_i(H,0.54+0.46*Te(T,2.1+ee*0.7,3.1+ee*0.7))}),Up(T,1.1,v.x-4,v.y,v.z+1),le.jst.visible=T<2.6,le.jst.position.set(v.x+9+16*Te(T,1.3,2.4),v.y,v.z+1+8*Te(T,1.3,2.4));let I=T<5.8?0:1,C=I?5.9:4.1,z=T-C,O=z>0&&z<1.7;le.driver.visible=O;let V=le.driver.children[0];V.position.copy(b[I]).addScaledVector(u,16*(1-Te(z,0,0.4))+16*Te(z,1.4,1.7)),V.quaternion.setFromUnitVectors(Kt([0,1,0]),u),V.rotateY(-z*5)}}});let p=[...i,...s,...r],m=["mic","amp","speaker"],[M,R]=cu(p,[...l,...m],e,t);Ke("Look at every wire",We(["Do not switch on yet.","Press the button. You see only one wire each time.","Follow it with your finger, and read both names."])+ht("11 jumper wires and 2 speaker wires. GAIN and SD on the amplifier are empty."),M,[R]),$e["Screw +"]=b[0].clone().addScaledVector(u,0.6).toArray(),$e["Screw -"]=b[1].clone().addScaledVector(u,0.6).toArray();let w=hu(),E=xl("4.75"),A={on:[...l,...m,...a(p),"dmm"],far:1,view:[250,140,8,-22],lab:[],...Vt([{a:"Screw +",b:"Screw -",r:"04.3",good:"03.0 to 10.0",n:"Through the speaker: + to -"},{a:"Screw -",b:"A24",r:"1",good:"only a 1, or above 50"}],{...Wn,zw:24})};Ke("Test without power",We([`Switch on ${at}, both cables <b>out</b>.`,Xn,"First the speaker on the 2 green screws, then the power rows."])+Jt(["Test","Good"],[["Screw + to screw -","03.0 to 10.0"],["Screw - to GND","only a 1, or above 50"],["5V, 3V3 and GND","only a 1, or above 50"]]),A,[{k:"spk",n:"The speaker",g:Yi,set:`Switch on ${at}, no cable in. ${Xn}`,scene:A,items:[Ge("Screw +","green connector","Screw -","green connector",[["03.0 to 10.0","g","ok"],["Only a 1","r","bad","A speaker wire has no contact. Open the screw, push the bare wire in deeper, and turn it tight. The metal must hold the bare wire, not the plastic."],["Below 02.0","r","bad","The 2 speaker wires touch each other at the green connector. Take them out, twist them again and put them back."]],{nm:"Speaker, + to -",more:"You hear a very soft click. That is normal."}),Ge("Screw -","green connector","A24","GND row",Sn("A speaker wire touches GND. Take it off GND. It may go only to the green connector."),{more:bs})]},w]),Ke("Switch on and measure",We([`Charger cable in, then press ${fn}.`,"Measure 5V and 3.3V, and feel the ESP32-S3.","Feel the purple amplifier too. It must stay cool.",`Press ${at} and pull the cable out.`])+ht("A soft click or hiss from the speaker is normal.")+wt("A loud noise, or a hot amplifier? Press O at once and pull the cable out."),E.scene,[E]),Ke("Send the sound program",We([`Press ${at} and pull the charger cable out.`,"Put the cable from your <b>Mac</b> in the ESP32-S3.",fu,"When I say it is done: <b>pull the Mac cable out</b>."])+wt(yl),pu([...dn,...Cn,"esp","stubs"],[250,130,-2,10],"voice",[]));let d=[["Speak","voice",0,"Speak at 30 cm. Do the bars move with your voice?",[["Yes, they jump when I speak","g","ok"],["They stay flat","r","bad",un+"Check WS, SCK and SD of the microphone, and that L/R is on GND. Push all 6 plugs in again."],["They are always full","","bad",un+"SD of the microphone has a bad contact, or SCK and WS are swapped."]],`Mac cable out. Charger cable in, then ${fn}.`,["Speak","at 30 cm","Bars","jump with your voice"]],["Test sound","tone",0,"Do you hear a clear sound?",[["Yes, clear","g","ok"],["Nothing","r","bad",un+"Check VIN on the 5V row, then DIN, BCLK and LRC. Test the speaker at the 2 screws again: 03.0 to 10.0."],["Only noise","r","bad",un+"BCLK and LRC are swapped, or a plug is loose."]],"",["Listen","to the speaker","Test sound","clear, not loud"]],["Record 3 seconds","rec",0,"Do you understand your own voice?",[["Yes","g","ok"],["Very quiet or very loud","","bad","Your wires are good. I change the loudness in the program. Tell me which one it is."],["Broken or fast","","bad","Your wires are good. I change the speed of the sound in the program. Tell me how it sounds."]],"",["Speak","3 seconds","Your voice","comes back"]]],x=uu(d,[...dn,...Cn,"esp","stubs","chg","scrF"],[250,130,-2,4],{cap:[2,30,-52],live:1,before:()=>{ii(1),wn(!0),gi(!0)}});Ke("Hear and speak",We(["Mac cable <b>out</b> first.",`Then the charger cable in the USB-C socket, and press ${fn}. The amplifier needs this 5V.`,"Press the button and follow the 3 tests."])+ht("You understand your own voice. Then the sound is finished."),x,[{k:"hear",n:"Microphone and speaker",g:"Try it",set:"The test program runs from the charger. The Mac cable is out.",scene:x,items:du(d)}])},sv=()=>{let e=[262,124,10,0],t=[2,30,-52],n={view:e,cap:t},i=Rn("knob"),s=[...Rn("red"),...Rn("blue")],r=Rn("led"),o=(U)=>U.map((X)=>`w_${X[1]}_${X[2]}`);Oo("table",(U,X)=>{X("Red and blue button",bi(U,"red",-104,24,-24,[0,0,0]),14,6,-12),bi(U,"blue",-76,24,-24),X("Knob",bi(U,"knob",-34,6,-24),0,26,-14),X("Light bar",bi(U,"ledb",24,3,-30),0,2,-12),X("10 jumper wires",mu(U,88,-44,[15763770,2894390,15909424,4177762,3516392,15856110,9067060,9067060,14826318,10117848]),0,6,-9);let Q=new Ze;Q.position.set(-30,0,40),Y(Q,Xe(0.32,30),Rt,0,1.4,0).rotation.z=Ue/2,Y(Q,Xe(1.2,6,20),ue(14205588,0.55),0,1.4,0).rotation.z=Ue/2,[-2,-0.9,0.3,2].map((re,de)=>[Eo[de],re]).forEach(([re,de])=>Y(Q,Xe(1.28,0.5,20),ue(re,0.5),de,1.4,0).rotation.z=Ue/2),U.add(Q),X("1 resistor, 470 ohm",Q,0,4,-8)});let c=[-20,De+1.6,22];$e["One leg"]=[c[0]-13,c[1]+0.4,c[2]],$e["Other leg"]=[c[0]+13,c[1]+0.4,c[2]],yt("rtest",(U)=>{let X=new Ze;X.position.set(...c);let Q=(de,ge,fe,Ie)=>{Y(X,Xe(de,ge,22),fe,Ie,0,0).rotation.z=Ue/2},re=ue(14205588,0.55);Q(0.32,32,Rt,0),Q(1.05,4.4,re,0);for(let de of[-1,1])Q(1.3,1.5,re,de*2.4);[-1.9,-0.8,0.4,2.4].forEach((de,ge)=>Q(1.34,0.5,ue(Eo[ge],0.5),de)),U.add(X)});let h=Vt([{a:"One leg",b:"Other leg",r:"470",good:"440 to 500",d:Gn+1,n:"Dial 2000: one tip on each leg"}],{spot:[60,De,20],cap:[-20,18,-14],good:[-20,18,-4],rest:[[24,De+3,40],[24,De+3,50]],zw:16,lead:3.4}),{zoom:f,say:u}=h;Object.assign(h,{on:["rtest","dmm"],far:1,view:[150,92,25,8],lab:[],zoom:(U)=>U<3?[{p:c,w:15,q:"Yellow, violet, brown"}]:f(U),say:(U)=>U<3?[["Rings: yellow, violet, brown = 470 ohm",-20,18,-14]]:u(U)}),Ke("Get the controls ready",We([`Switch on ${at}, both cables <b>out</b>.`,"The <b>red</b> and the <b>blue button</b>, the <b>knob</b> and the <b>light bar</b>.","10 jumper wires, 1 resistor of <b>470 ohm</b>, and heat shrink of 2.5 mm.","Soldering iron and wire stripper. You solder 8 joints."])+ht("The resistor has the rings <b>yellow, violet, brown</b>. A blue one has <b>yellow, violet, black, black, brown</b>. You have 330 ohm? That is good too."),{on:[],loose:"table",view:[260,140,0],play:{d:2,f:Sl("table")}},[{k:"ohm",n:"The resistor",g:"Get the controls ready",set:"The resistor lies on the table, not soldered. Dial on <b>2000</b> in the Ω part.",scene:h,items:[Ge("One leg","resistor","Other leg","same resistor",[["440 to 500","g","ok"],["300 to 360","g","ok"],["Only a 1","r","bad","The tips do not touch bare metal, or the dial is on the wrong number. Press harder and check the dial. Still a 1? Take another resistor."],["Another number","r","bad","This is not a 470 ohm resistor. Do not use it. Look at the rings again and measure another one."]],{nm:"Is it 470 ohm?",more:"300 to 360 means it is a 330 ohm resistor. You can use that one too."})]}]);let g=[[15856110,"white, for the buttons"],[9067060,"brown, for the buttons"],[9067060,"brown, for the light bar"],[14826318,"red, for the light bar"],[10117848,"purple, for the light bar"]];Oo("cutj",(U,X)=>{g.forEach(([re,de],ge)=>{for(let fe of[-1,1]){let Ie=new Ze;if(Ie.position.z=-24+ge*14,bl(Ie,[[fe*0.3,1.3,0],[fe*20,1.3,0.4],[fe*40,1.3,0]],re,0.72),Y(Ie,ye(14,2.45,2.45,0.15),Xt,fe*46,1.3,0),U.add(Ie),fe<0)X(de,Ie,-46,3,-5)}});let Q=rv();U.add(Q)}),Ke("Cut 5 jumper wires in half",We(["Take <b>1 white, 2 brown, 1 red and 1 purple</b> jumper wire.","Cut each one in the middle. Now one end is bare wire, the other end is a plug.","Take off <b>5 mm</b> of plastic at the bare ends. Twist them, and melt a little solder on them."])+Jt(["Part","Halves"],[["Red button","1 white, 1 brown"],["Blue button","1 white, 1 brown"],["Light bar","1 red, 1 brown, 1 purple"]])+ht("You use 7 halves. 3 halves are left over."),{on:[],loose:"cutj",view:[150,100,6,-4],play:{d:6,f:(U)=>{let X=vl.cutj.children,Q=X.at(-1);for(let fe=0;fe<5;fe++)for(let Ie of[0,1])X[fe*2+Ie].position.x=(Ie?1:-1)*6*Te(U,fe+0.75,fe+1.1);let re=Math.min(4,Math.floor(U-0.1)),de=U-0.1-re;Q.visible=U<5.3,Q.position.set(0,1.6,-24+re*14+3+9*(1-Te(de,0,0.45))+9*Te(de,0.75,1));let ge=0.22*(1-Te(de,0.45,0.65));Q.children.forEach((fe,Ie)=>fe.rotation.y=(Ie?1:-1)*ge)}}});let b=[["w_red_A","red","Leg 1"],["w_red_B","red","Leg 2"],["w_blue_A","blue","Leg 1"],["w_blue_B","blue","Leg 2"]],v=(U)=>ln[U].A.toArray(),p=(U)=>{_i(U,0.3),le[U].children[2].visible=!1};Ke("Solder the 2 buttons",We(["Lay each button <b>on its head</b>. The 2 metal legs point up.","Slide a piece of heat shrink on each half wire.","Solder <b>1 white and 1 brown</b> half to the 2 legs. Left or right does not matter.","Test them in the next step, then shrink the tubes over the legs."])+ht("Each button has one white and one brown wire, with a plug at the end.")+wt("Be quick: 2 seconds for each leg. Too much heat melts the plastic inside."),{on:["red","blue",...b.map((U)=>U[0]),"ironT"],far:1,view:[96,70,50,90],lab:[],say:(U)=>{let X=Math.min(3,Math.floor(U/2));return[[U>8?"4 legs done":`${X+1} of 4: ${X%2?"brown":"white"} wire on the ${b[X][1]} button`,90,30,30]]},zoom:(U)=>{let X=Math.min(3,Math.floor(U/2));return[{p:v(b[X][0]),w:22,q:`${b[X][1]} button, legs up`}]},play:{d:8.4,f:(U)=>{let X=Ws(U,b.map((Q,re)=>[re*2+0.5,v(Q[0])]),1.1);b.forEach(([Q],re)=>{le[Q].visible=U>re*2,p(Q),le[Q].children[1].visible=X>re})}}});for(let[U,X]of[["red","Red"],["blue","Blue"]])for(let Q of"AB")$e[`${X} leg ${Q=="A"?1:2}`]=v(`w_${U}_${Q}`).map((re,de)=>de==1?re+0.6:de==0?re+(Q=="A"?-0.4:0.4):re);let m=(U)=>{b.forEach(([re])=>p(re));let X=Math.max(0,Math.min(3,Math.floor((U-Gt)/Mt))),Q=U-Gt-X*Mt;for(let[re,de]of[["red",1],["blue",3]])le[re].position.y=X==de?-1.6*Te(Q,0.2,0.7):0},M={on:["red","blue",...b.map((U)=>U[0]),"dmm"],far:1,view:[170,92,44,66],lab:[],...Vt([{a:"Red leg 1",b:"Red leg 2",r:"1",good:"only a 1",n:"Red button, not pressed"},{a:"Red leg 1",b:"Red leg 2",r:"00.4",good:"00.0 to 03.0",n:"Red button, pressed down"},{a:"Blue leg 1",b:"Blue leg 2",r:"1",good:"only a 1",n:"Blue button, not pressed"},{a:"Blue leg 1",b:"Blue leg 2",r:"00.4",good:"00.0 to 03.0",n:"Blue button, pressed down"}],{spot:[14,De,50],cap:[66,30,16],good:[66,30,25],rest:[[46,De+3,84],[46,De+3,92]],before:m})},R=(U,X)=>Ge(`${U} leg 1`,"bare metal",`${U} leg 2`,"bare metal",X?ti("Press the button down harder on the table and test again. Still a 1? A leg has no contact. Heat both legs again. The same? The button is broken."):[["Only a 1","g","ok"],["A number","r","bad","The 2 legs or the 2 wires touch each other. Look for solder between the legs. Nothing there? Then the button is stuck."]],{nm:`${U} button, ${X?"pressed":"not pressed"}`,more:X?"Push the button down on the table and hold it.":"Do not press the button."});Ke("Test the 2 buttons",We(["The buttons are <b>not</b> on the board yet.",Xn,"Tips on the 2 legs. Then push the button down on the table.","When all is good, shrink the tubes over the 4 legs."])+ht("Not pressed: <b>only a 1</b>. Pressed: <b>00.0 to 03.0</b>."),M,[{k:"btn",n:"Buttons",g:"Test the button",set:`The buttons lie on their heads, their plugs are free. ${Xn}`,scene:M,items:[R("Red",0),R("Red",1),R("Blue",0),R("Blue",1)]}]);let w=(U)=>[`${U[1]=="red"?"Red button, ":U[1]=="blue"?"Blue button, ":""}${U[1]=="red"||U[1]=="blue"?Vn[U[4]]:U[2]}`,ni(U[3])+", "+Pr(U[3]).replace("pin ",""),Vn[U[4]]],E=["red","blue"],A=(U,X,Q)=>{let re=Co(U,X,Q),de=re.play.f;return re.play.f=(ge)=>{de(ge),U.forEach((fe,Ie)=>{if(fe[5]=="half"){let Ve=`w_${fe[1]}_${fe[2]}`,Je=le[Ve],gt=ge-Ie*2.5;Je.visible=!0,Je.children[0].visible=!0,Je.children[1].position.copy(ln[Ve].A),_i(Ve,0.3+0.7*Te(gt,0.3,1.3))}})},re},d=new di({color:16762967}),x=24;yt("who",(U)=>{let X=Y(U,new pi(2.3,0.38,10,40),d);X.rotation.x=Ue/2;let Q=Y(U,ye(0.7,0.4,1,0.1),d),re=Y(U,ye(2.62,14.1,2.62,0.15),ue(16762967,0.4,0,{emissive:12091152,emissiveIntensity:0.7}));for(let de of[X,Q,re])de.castShadow=!1});let T=(U,X,Q,re,de,ge)=>{let fe=(Oe)=>(He(Oe[0])+He(Oe[1]))/2,Ie=mt(18),Ve=(Oe)=>Oe[0]==Oe[1]?"A"+Oe[0]:`A${Oe[0]} and A${Oe[1]}`,Je=(Oe)=>Math.max(0,Math.min(de.length-1,Math.floor((Oe-Gt)/Mt))),gt=Vt(de.map((Oe)=>({a:"A"+Oe[0],b:"A"+Oe[1],r:"",good:"",free:1,n:`${Ve(Oe)}: ${Oe[2]?Oe[2]+" wire, ":""}${Oe[5]}`})),{cap:t,before:(Oe)=>{let nt=de[Je(Oe)],[Tt,Dt,qt]=le.who.children,pn=nt[1]>nt[0]?1.7:1;Tt.visible=!nt[2],qt.visible=!!nt[2],qt.position.set(fe(nt),11,Ie),Tt.position.set(fe(nt),10,Ie),Tt.scale.set(pn*(1+0.07*Math.sin(Oe*7)),1+0.07*Math.sin(Oe*7),1),Dt.position.set(fe(nt),1.4,(Ie+2+x+3)/2),Dt.scale.set(pn,1,x+1-Ie)}}),Ct=gt.say;return gt.say=(Oe)=>{let nt=Je(Oe);return[...Ct(Oe),...innerWidth<900?[]:de.map((Tt,Dt)=>Tt[2]&&Dt!=nt?[Tt[5],fe(Tt),25+Dt%3*5,Ie,"dim"]:0).filter(Boolean),...de[nt][2]?[[de[nt][5],fe(de[nt]),25+nt%3*5,Ie]]:[]]},gt.zoom=(Oe)=>{let nt=de[Je(Oe)];return[{p:[fe(nt),9,Ie],w:22,q:`${Ve(nt)}${nt[2]?", "+nt[2]:", empty"}`}]},{k:U,n:X,g:"Plug in the 2 buttons",fix:1,all:1,fin:"Now you know every wire here",end:ge,set:Q,scene:{on:[...Ki,"red","blue",...o(s),"who"],far:1,view:[88,64,0,re],lab:[],...gt},items:de.map((Oe)=>({nm:`${Ve(Oe)}: ${Oe[5]}`,a:[Ve(Oe),Oe[2]?Oe[2]+" wire":"empty pin"+(Oe[0]==Oe[1]?"":"s")],b:[Oe[3],Oe[4]],lab:["On the board",Oe[2]?"Other end":"For"],ask:Oe[2]?"Is it the same on your board?":"Is it empty on your board too?",more:Oe[6]||"",q:si("Yes, the same","No, it is different",Oe[2]?`Follow the wire to its other end and read the name there. It must be <b>${Oe[4]}</b> on the <b>${Oe[3].toLowerCase()}</b>. Another name? Then this plug is on a wrong pin. Only another colour is fine.`:"Follow that wire to its other end, read the name there, and send me a photo.")}))}},I=T("gnd","Row A, the GND pins","A13 to A24 are all joined. They are <b>GND, the minus</b> of the power. Every part needs one wire here.",14,[[13,14,"","2 thick black wires","soldered behind these pins, at B13 and B14","power in","They come from the USB-C socket and the capacitors. They bring the minus to this row."],[15,15,"black","Microphone","GND","microphone GND"],[16,16,"brown","Microphone","L/R","microphone L/R","L/R on GND tells the microphone to use the left side."],[17,17,"black","Amplifier","GND","amplifier GND","This is the minus of the amplifier. The speaker needs it. <b>D17 is another pin</b>, 3 rows behind."],[18,19,"","Knob and light bar","their GND wires come in steps 6 and 9","for later"],[20,20,"black","Screen","GND","screen GND"],[21,21,"brown","Red button","Leg 2","red button"],[22,22,"brown","Blue button","Leg 2","blue button"],[23,24,"","Your multimeter","the black tip goes on A24","for testing"]],'<p>All these wires are GND, so nothing breaks if 2 of them are swapped. But never move one to A1 to A11.</p><a class="fx" href="#check-plus-1">Show me A1 to A11 too</a>'),C=T("plus","Row A, the 5V and 3V3 pins","A1 to A6 are <b>5V</b>, always red. A8 to A11 are <b>3V3</b>, always orange. Never join them.",-14,[[1,1,"","Your multimeter","the red tip, to measure 5V","for testing"],[2,2,"","Light bar","its red wire comes in step 9","for later"],[3,4,"","2 thick red wires","soldered behind these pins, at B3 and B4","power in","They come from the switch and the capacitors. They bring 5V to this row."],[5,5,"red","Amplifier","VIN","amplifier VIN","The only jumper wire on 5V until the light bar comes."],[6,6,"","Nothing","this pin stays empty","stays empty"],[8,8,"","Knob","its orange wire comes in step 6","for later"],[9,9,"orange","Microphone","VDD","microphone VDD"],[10,10,"orange","Screen","VCC","screen VCC"],[11,11,"","Your multimeter","the red tip, to measure 3.3V","for testing"]],"<p>Red is 5V, orange is 3.3V, black and brown are GND.</p>");Ke("Plug in the 2 buttons",We(["Plug the white wires on their pins, and the brown ones on the GND row."])+Jt(["Wire","Board"],s.map((U)=>w(U).slice(0,2)))+ht("D14 is in front of the ESP32-S3, R14 is behind it.")+'<a class="fx" href="#check-gnd-1">What are the other wires in row A?</a>',A(s,[...Ki,...E],n),[I,C]),E.push(...o(s)),Ke("Plug in the knob",We(["5 whole jumper wires.","The <b>+</b> goes to the <b>3V3 row</b>."])+Jt(["Knob","Board","Colour"],i.map(w))+wt("Never + on 5V. Then 5V reaches the ESP32-S3 through the knob."),Co(i,[...Ki,...E,"knob"],n)),E.push("knob",...o(i));let z=[Mn["led:DIN"].p.toArray(),ln.w_led_DIN.A.toArray()],O=[120,74,-4,-74],V=[["w_led_4-7VDC",1.9],["w_led_GND",3.7]];Ke("Solder the light bar",We(["Lay the light bar with the <b>names up</b> and the lights down.","Find the end with <b>DIN</b>. The other end says DOUT, leave that end empty.","Cut the legs of the resistor to 5 mm. Solder it to <b>DIN</b>.","Red half on <b>4-7VDC</b>, brown half on <b>GND</b> beside DIN.","Purple half on the free end of the resistor. Slide the heat shrink on first."])+ht("A resistor can go either way round.")+wt("The 4 pads are small. Look with your phone camera: no solder may join 2 pads."),{on:["led","res",...o(r),"ironT"],far:1,view:O,lab:[],say:(U)=>[[U<1.8?"Resistor on DIN":U<3.6?"Red wire on 4-7VDC":U<5.4?"Brown wire on GND":U<7.2?"Purple wire on the resistor":"The light bar is ready",-74,14,-34]],zoom:(U)=>[{p:[z[0][0]+3,z[0][1],z[0][2]-0.6],w:26,q:"The end with DIN"}],play:{d:7.8,f:(U)=>{le.res.visible=U>0.1,le.res.position.y=14*(1-Te(U,0.1,0.5));let X=Ws(U,[[0.6,z[0]],[2.3,v(V[0][0])],[4.1,v(V[1][0])],[5.9,z[1]]],1.1);[[V[0][0],1.8,2],[V[1][0],3.6,3],["w_led_DIN",5.4,4]].forEach(([Q,re,de])=>{le[Q].visible=U>re,p(Q),le[Q].children[1].visible=X>=de})}}}),$e["DIN pad"]=[z[0][0]-0.4,z[0][1]+0.6,z[0][2]],$e["Purple wire"]=[z[1][0]+0.3,z[1][1]+0.8,z[1][2]];for(let U of["4-7VDC","GND"])$e[U+" pad"]=Mn["led:"+U].p.clone().add(Kt([-0.4,0.6,0])).toArray();let H={spot:[-14,De,-8],cap:[-66,20,-44],good:[-66,20,-36],rest:[[-44,De+3,30],[-44,De+3,40]],zw:16,before:()=>o(r).forEach(p)},ee={on:["led","res",...o(r),"dmm"],far:1,view:[190,96,0,-50],lab:[],...Vt([{a:"DIN pad",b:"Purple wire",r:"470",good:"440 to 500",d:Gn+1,n:"Dial 2000: through the resistor"},{a:"4-7VDC pad",b:"GND pad",r:"1",good:"only a 1, or above 50",n:"Dial 200: 4-7VDC and GND"},{a:"DIN pad",b:"4-7VDC pad",r:"1",good:"only a 1, or above 50",n:"Dial 200: DIN and 4-7VDC"}],H)};Ke("Test the light bar",We(["The light bar is <b>not</b> on the board yet.","First dial on <b>2000 Ω</b> for the resistor.","Then back to <b>200 Ω</b> for the pads.","When all is good, shrink the tube over the resistor."])+Jt(["Test","Good"],[["Through the resistor, 2000 Ω","440 to 500"],["Between the pads, 200 Ω","only a 1, or above 50"]]),ee,[{k:"bar",n:"Light bar",g:"Test the light bar",set:"The plugs of the light bar are free.",scene:ee,items:[Ge("DIN pad","light bar","Purple wire","at the resistor",[["440 to 500","g","ok"],["300 to 360, with a 330 ohm one","g","ok"],["Only a 1","r","bad","One end of the resistor has no contact. Heat both ends again. Is the dial on <b>2000 Ω</b>?"],["Below 100","r","bad","Solder or a leg jumps over the resistor. Or it is the wrong resistor: the rings must be yellow, violet, brown."]],{nm:"The resistor",more:"Dial on <b>2000 Ω</b>."}),Ge("4-7VDC pad","light bar","GND pad","beside DIN",Sn("Solder joins 2 pads. Clean the iron tip, add flux, and pull the tip through the gap."),{more:"Dial back to <b>200 Ω</b>. The number can climb first."}),Ge("DIN pad","light bar","4-7VDC pad","light bar",Sn("Solder joins these 2 pads. That would send 5V to the ESP32-S3. Clean it before you go on."))]}]),Ke("Plug in the light bar",We(["Red to the <b>5V row</b>. This is the only red half.","Brown to the GND row, purple to R13."])+Jt(["Light bar","Board","Colour"],r.map(w)),A(r,[...Ki,...E,"led","res"],n));let G=[...s,...i,...r],se=["red","blue","knob","led","res"],[q,K]=cu(G,[...Ki,...se],e,t);Ke("Look at every wire",We(["Do not switch on yet.","Press the button. You see only one wire each time.","Follow it with your finger, and read both names."])+ht("12 wires in this part."),q,[K]);let _e=hu(),B=xl("4.70");Ke("Test without power",We([`Switch on ${at}, both cables <b>out</b>.`,Xn,"Use the free pins A1, A11 and A24."])+ht("<b>Only a 1, or above 50</b>, when the number stops."),_e.scene,[_e]),Ke("Switch on and measure",We([`Charger cable in, then press ${fn}.`,"Measure 5V and 3.3V, and feel the ESP32-S3.",`Press ${at} and pull the cable out.`])+ht("Now everything is connected, so 5V can be a little lower: <b>4.70</b> is still good."),B.scene,[B]),Ke("Send the last test program",We([`Press ${at} and pull the charger cable out.`,"Put the cable from your <b>Mac</b> in the ESP32-S3.",fu,"When I say it is done: <b>pull the Mac cable out</b>."])+wt(yl),pu([...dn,...Cn,"esp","stubs"],[250,130,-2,10],"knob",[]));let N=[["Red button","red",0,"Press the red button. Does the circle turn red?",si("Yes","No",un+"The white wire of the red button goes to <b>D14</b>, the brown one to <b>A21</b>. Test the button again in step 4."),`Mac cable out. Charger cable in, then ${fn}.`,["Press","the red button","Red circle","on the screen"]],["Blue button","blue",0,"Press the blue button. Does the circle turn blue?",si("Yes","No",un+"The white wire of the blue button goes to <b>R14</b>, the brown one to <b>A22</b>. Test the button again in step 4."),"",["Press","the blue button","Blue circle","on the screen"]],["Turn the knob","knob",0,"Turn right. Does the number go up?",[["Yes","g","ok"],["It goes down","","bad","Your wires are good. I turn the direction around in the program. Tell me."],["Nothing","r","bad",un+"Check CLK on D20, DT on D19, + on A8 and GND on A18."]],"",["Turn","left and right","The number","goes up and down"]],["Press the knob","press",0,'Push the knob down. Does it say "pressed"?',si("Yes","No",un+"Check SW on <b>R12</b>."),"",["Push","the knob down","pressed","on the screen"]],["Light bar","light",0,"Do all 8 lights show red, green, blue and white?",[["Yes, all 8","g","ok"],["Some are dark, or wrong colours","","bad","Tell me which ones. If the first lights work and the rest not, one light on the bar is broken."],["All dark","r","bad",un+"Is the wire on <b>DIN</b>, not on DOUT? Then check purple on R13 and red on A2."]],"",["Look","at the light bar","8 lights","red, green, blue, white"]]],j=uu(N,[...dn,...Cn,"esp","stubs","chg","scrF"],[250,130,-2,4],{cap:[2,30,-52],live:1,before:()=>{ii(1),wn(!0),gi(!0)}});Ke("Try every control",We(["Mac cable <b>out</b> first.",`Then the charger cable in the USB-C socket, and press ${fn}.`,"Press the button and follow the 5 tests."])+ht("Everything reacts. Now all electronics are finished."),j,[{k:"ctl",n:"Buttons, knob and light",g:"Try it",set:"The test program runs from the charger. The Mac cable is out.",scene:j,items:du(N)}])},rv=()=>{let e=new Ze;for(let t of[-1,1]){let n=new Ze;Y(n,ye(1.6,1.8,13,0.5),Rt,0,0,6),Y(n,ye(4.4,4,40,1.8),ue(14826318,0.5),t*1.6,0,32),e.add(n)}return e},ov=()=>{let e={screen:"Screen",mic:"Mic",amp:"Amp",speaker:"Speaker",knob:"Knob",led:"Light bar",red:"Red button",blue:"Blue button"},t={...e,mic:"Microphone",amp:"Amplifier"},n=[...dn,...Cn,"esp"],i=Object.keys(e),s=(F)=>`w_${F[1]}_${F[2]}`,r=(F,S=Rn(...F))=>[...n,...F,...F.includes("led")?["res"]:[],...Rn(...F).map(s),...i.filter((_)=>!F.includes(_)&&le["stub_"+_]).map((_)=>"stub_"+_)];for(let F of["screen","mic","amp","knob"])for(let S of Rn(F)){let _=ln[s(S)];$e[`${e[F]} ${S[2]}`]=_.A.clone().addScaledVector(_.da,12.2).toArray()}for(let F of["DIN","GND","4-7VDC"])$e[F+" pad"]=Mn["led:"+F].p.clone().add(Kt([-0.6,0.5,0])).toArray();for(let[F,S]of[[Mr,3],[wr,13]])F.forEach((_,W)=>{if(/^\d/.test(_))$e["ESP "+_]=[He(23-W),hn[1]+1.2,mt(S)]});let o=["SPK+","SPK-"].map((F)=>Mn["amp:"+F].p);$e["Screw +"]=o[0].clone().add(Kt([0,3,0])).toArray(),$e["Screw -"]=o[1].clone().add(Kt([0,3,0])).toArray(),$e.t1=[0,4,40],$e.t2=[1.2,4,40.4];let a=`Switch on ${at}, <b>both cables out</b>. ${Xn}`,l="Red tip: push it into the <b>back of the black plug</b>, beside the wire, until it touches metal.",c="Black tip: on the <b>silver dot</b> beside that number on the ESP32-S3.",h="Push both plugs in again. The same? Take a new jumper wire.",f=(F)=>F[3].replace("b",""),u={view:[224,150,22,44],spot:[104,De,78],rest:[[60,De+3,96],[60,De+3,104]]},g={view:[236,140,4,4],spot:[94,De,34],rest:[[52,De+3,70],[52,De+3,80]]},b={view:[256,152,-26,24],spot:[104,De,36],rest:[[62,De+3,60],[62,De+3,70]]},v=(F,S,_,W={})=>({on:[...r(F),"dmm"],far:1,view:_.view,lab:[],...Vt(S,{...Wn,zw:15,spot:_.spot,rest:_.rest,...W})}),p=(F)=>({a:`${e[F[1]]} ${F[2]}`,b:"ESP "+f(F),r:"00.5",good:"00.0 to 03.0",w:[s(F)],n:`${t[F[1]]} ${F[2]} to ESP32-S3 pin ${f(F)}`}),m=(F,S)=>Ge(F[2],`${t[F[1]].toLowerCase()}, back of the plug`,f(F),"silver dot on the ESP32-S3",ti(`Press both tips harder first. Still a 1? The plug must be on <b>${ni(F[3])}</b> on the board and on <b>${F[2]}</b> on the ${t[F[1]].toLowerCase()}. Both right? Take a new jumper wire.`,0,h),{nm:`${F[2]} to pin ${f(F)}`,more:S?"":"Tip too thick for the plug? Put a needle or a cut-off resistor leg in, and touch that."}),M=(F,S,_)=>({a:F[1]=="led"?F[2]+" pad":`${e[F[1]]} ${F[2]}`,b:S,r:"00.5",good:"00.0 to 03.0",w:[s(F)],n:`${t[F[1]]} ${F[2]} to ${S}, the ${_} row`}),R=(F,S,_)=>Ge(F[2],F[1]=="led"?"light bar, bare pad":`${t[F[1]].toLowerCase()}, back of the plug`,S,_+" row, free pin",ti(`Press both tips harder first. Still a 1? The plug must be on <b>${ni(F[3])}</b>. Right pin? Take a new jumper wire.`+(F[1]=="led"?" This wire is soldered on the light bar: heat that joint again.":""),0,F[1]=="led"?"Heat the joint on the light bar again.":h),{nm:`${t[F[1]]}, ${F[2]}`}),w=(...F)=>F.map((S)=>{let[_,W]=S.split(":");return Rn(_).find((ce)=>ce[2]==W)}),E=[...n,...i,"res",...Rn(...i).map(s)],A=[["Screen",104,16,-40],["Microphone",-66,26,-58],["Amplifier",-72,34,4],["Speaker",-136,22,12],["2 buttons",92,14,78],["Knob",-12,32,-88],["Light bar",58,10,-98]],d=Vt([{a:"t1",b:"t2",r:"00.4",good:"00.0 to 01.5",n:"Tips together: the meter works"}],{...Wn,spot:[70,De,30],rest:[[20,De+3,70],[20,De+3,80]],zw:20});Ke("Switch everything off",We([`Press ${at} on the switch.`,"Pull out the <b>charger cable</b>.","Pull out the <b>Mac cable</b> from the ESP32-S3.","Leave the ESP32-S3 and all plugs in. Board with <b>1 on the left, A close to you</b>.",Xn,"Touch the 2 tips together. This shows that the meter works."])+ht("Tips together: <b>00.0 to 01.5</b>.")+wt("Nothing gets power until step 8. I tell you when."),{on:[...E,"chg","mac"],far:1,view:[286,176,-6,-14],lab:A,say:(F)=>[[F<1.4?"Press O":F<3?"Charger cable out":F<4.6?"Mac cable out":"Everything is off",0,40,60]],play:{d:5.4,f:(F)=>{wn(F<0.8),ii(1-Te(F,1.6,2.6)),gs(1-Te(F,3.2,4.2))}}},[{k:"tip",n:"The multimeter works",g:"Before you start",set:a,scene:{on:[...n,...i.filter((F)=>le["stub_"+F]).map((F)=>"stub_"+F),"dmm"],far:1,view:[180,116,12,30],lab:[],...d},items:[Ge("Red tip","metal point","Black tip","metal point",[["00.0 to 01.5","g","ok"],["Only a 1","r","bad","Red plug in <b>VΩmA</b>, black plug in <b>COM</b>, dial on <b>200</b> in the Ω part. Push both plugs in fully. Still a 1? A lead is broken, use other leads."],["Nothing on the display","r","bad","The battery of the multimeter is empty. Put in a new 9V battery."]],{nm:"Tips together"})]}]);let x="Solder joins these 2 pads. That would send 5V to the ESP32-S3. Clean it with flux and a clean iron tip.",T="Do <b>not</b> put a cable in. Pull off the plugs in row A one by one, and test again after each one. The plug that makes it good is on a wrong pin, or its part is broken.",I=v(["led"],[{a:"A1",b:"A24",r:"1",good:"only a 1, or above 50",n:"5V and GND must stay apart"},{a:"A11",b:"A24",r:"1",good:"only a 1, or above 50",n:"3V3 and GND must stay apart"},{a:"A1",b:"A11",r:"1",good:"only a 1, or above 50",n:"5V and 3V3 must stay apart"},{a:"DIN pad",b:"4-7VDC pad",r:"1",good:"only a 1, or above 50",n:"Light bar: DIN and 5V must stay apart"}],b);Ke("Is anything joined?",We([a,"These 4 tests protect the ESP32-S3. <b>Never skip them.</b>","Use the free pins A1, A11 and A24. Then the 2 pads on the light bar.","The number can climb first. Wait until it stops."])+Jt(["Red tip","Black tip","Good"],[["A1, 5V","A24, GND","1, or above 50"],["A11, 3V3","A24, GND","1, or above 50"],["A1, 5V","A11, 3V3","1, or above 50"],["DIN pad","4-7VDC pad","1, or above 50"]])+wt("A number near 0 means 2 power lines are joined. Then no cable goes in."),I,[{k:"apart",n:"Power lines stay apart",g:xo,all:1,set:a,scene:I,items:[Ge("A1","5V row, free pin","A24","GND row, free pin",Sn("5V and GND are joined. "+T),{more:bs}),Ge("A11","3V3 row, free pin","A24","GND row, free pin",Sn("3V3 and GND are joined. "+T),{more:bs}),Ge("A1","5V row, free pin","A11","3V3 row, free pin",Sn("5V and 3V3 are joined. This breaks the ESP32-S3. "+T),{more:bs}),Ge("DIN","light bar, bare pad","4-7VDC","light bar, pad beside it",Sn(x))]}]);let C=w("screen:GND","mic:GND","mic:L/R","amp:GND","knob:GND","led:GND"),z=[...w("screen:VCC","mic:VDD","knob:+").map((F)=>[F,"A11","3V3"]),...w("amp:VIN","led:4-7VDC").map((F)=>[F,"A1","5V"])],O={view:[286,180,-2,26],spot:[112,De,74],rest:[[70,De+3,92],[70,De+3,100]]},V=["screen","mic","amp","knob","led"],H=v(V,C.map((F)=>M(F,"A24","GND")),O),ee=v(V,z.map(([F,S,_])=>M(F,S,_)),O),G=(F,S)=>Jt(["Part","Pin","Black tip","Good"],F.map(([_,W])=>[t[_[1]],_[2],W||S,"00.0 to 03.0"]));Ke("The minus wires",We([a,l,"Black tip: stays on <b>A24</b> the whole time.","On the light bar, touch the bare pad."])+G(C.map((F)=>[F]),"A24")+ht("<b>00.0 to 03.0</b> means connected.")+Yp("Tip too thick for the plug? Put a needle or a cut-off resistor leg in, and touch that."),H,[{k:"minus7",n:"GND wires",g:Yi,all:0,set:a+" Black tip on <b>A24</b>.",scene:H,items:C.map((F)=>R(F,"A24","GND"))}]),Ke("The plus wires",We([a,l,"Screen, microphone and knob: black tip on <b>A11</b>.","Amplifier and light bar: black tip on <b>A1</b>."])+G(z)+wt("Screen, microphone and knob must <b>never</b> be on 5V."),ee,[{k:"plus7",n:"3V3 and 5V wires",g:Yi,all:0,set:a,scene:ee,items:z.map(([F,S,_])=>R(F,S,_))}]);let se=(F)=>Jt(["Pin","ESP32-S3","Colour"],F.map((S)=>[S[2],f(S),Vn[S[4]]])),q=(F)=>Rn(F).filter((S)=>!vo(S[3])&&S[5]!="own"),K=q("screen"),_e=v(["screen"],K.map(p),u);Ke("The screen wires",We([a,l,c,"Work from top to bottom, so you forget none."])+se(K)+ht("<b>00.0 to 03.0</b> on all 11. SCK and T_CLK are both on 21, SDI and T_DIN both on 47."),_e,[{k:"scr7",n:"Screen, 11 wires",g:Yi,all:0,set:a,scene:_e,items:K.map(m)}]);let B=[...q("mic"),...q("amp")],N=v(["mic","amp","speaker"],[...B.map(p),{a:"Screw +",b:"Screw -",r:"04.3",good:"03.0 to 10.0",w:["w_speaker_+","w_speaker_-"],n:"Through the speaker: + to -"}],g);Ke("The sound wires",We([a,l,c,"Last: one tip on each green screw of the amplifier. You hear a soft click."])+Jt(["Part","Pin","ESP32-S3"],B.map((F)=>[t[F[1]],F[2],f(F)]))+ht("Wires: <b>00.0 to 03.0</b>. Speaker: <b>03.0 to 10.0</b>."),N,[{k:"snd7",n:"Microphone, amplifier, speaker",g:Yi,all:0,set:a,scene:N,items:[...B.map(m),Ge("Screw +","green connector","Screw -","green connector",[["03.0 to 10.0","g","ok"],["Only a 1","r","bad","A speaker wire has no contact. Loosen the screw, push the bare wire in deeper, and turn it tight."],["Below 02.0","r","bad","The 2 bare speaker wires touch each other. Take them out, twist them, and put them back apart."]],{nm:"The speaker"})]}]);let[j,U,X,Q]=w("knob:CLK","knob:DT","knob:SW","led:DIN"),re=[0,1,0,1,0,0,1,0],de=(F,S,_)=>[{a:"ESP "+S,b:"A24",r:"1",good:"only a 1, or above 50",w:[`w_${F}_A`,`w_${F}_B`],n:`${e[F]}, not pressed`},{a:"ESP "+S,b:"A24",r:"00.8",good:"00.0 to 03.0",w:[`w_${F}_A`,`w_${F}_B`],n:`${e[F]}, hold it down`}],ge=v(["red","blue","knob","led"],[...de("red",38),...de("blue",17),p(j),p(U),{a:"ESP 8",b:"A24",r:"00.8",good:"00.0 to 03.0",w:["w_knob_SW","w_knob_GND"],n:"Push the knob down and hold it"},{a:"DIN pad",b:"ESP 18",r:"470",good:"440 to 500",d:Gn+1,w:[s(Q)],n:"Dial 2000: light bar DIN to ESP32-S3 pin 18"}],{view:[280,176,-14,4],spot:[-100,De,10],rest:[[-56,De+3,36],[-56,De+3,46]]},{before:(F)=>{let S=Math.floor((F-Gt)/Mt),_=F-Gt-S*Mt;for(let[W,ce]of[["red",1],["blue",3]])le[W].position.y=S==ce?-1.6*Te(_,0.2,0.7):0;le.knob.position.y=S==6?-1.2*Te(_,0.2,0.7):0}}),fe=(F,S,_)=>[Ge(String(S),"silver dot on the ESP32-S3","A24","GND row",[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",`The 2 wires of the ${F} button touch each other, or the button hangs. Look at the 2 legs.`]],{nm:`${F=="red"?"Red":"Blue"}, not pressed`,more:"Do not touch the button."}),Ge(String(S),"silver dot on the ESP32-S3","A24","GND row",ti(`Hold the ${F} button down fully. Still a 1? White wire on <b>${_[0]}</b>, brown wire on <b>${_[1]}</b>. Both right? Heat the 2 legs of the button again.`,0,"Press the button harder. The same? Heat the 2 legs again."),{nm:`${F=="red"?"Red":"Blue"}, pressed`,more:`<b>Hold the ${F} button down</b> while you measure.`})];Ke("Buttons, knob and light",We([a,"Buttons: tips on the ESP32-S3 dot and <b>A24</b>. First not pressed, then <b>hold it down</b>.","Knob: CLK and DT at the plug. For SW, push the knob down and hold it.","Light bar: dial on <b>2000 Ω</b>, because the resistor is in this wire."])+Jt(["Test","Tips","Good"],[["Red button","38 and A24","1, pressed 00.0 to 03.0"],["Blue button","17 and A24","1, pressed 00.0 to 03.0"],["Knob CLK","plug and 1","00.0 to 03.0"],["Knob DT","plug and 2","00.0 to 03.0"],["Knob pushed","8 and A24","00.0 to 03.0"],["Light bar, dial 2000","DIN pad and 18","440 to 500"]]),ge,[{k:"ctl7",n:"Buttons, knob, light bar",g:Yi,all:0,set:a,scene:ge,items:[...fe("red",38,["D14","A21"]),...fe("blue",17,["R14","A22"]),m(j),m(U,1),Ge("8","silver dot on the ESP32-S3","A24","GND row",ti("Push the knob down harder. Still a 1? SW must be on <b>R12</b>, GND on <b>A18</b>.",0,"Push the knob down harder and hold it."),{nm:"Knob, pushed down",more:"<b>Push the knob down</b> and hold it while you measure."}),Ge("DIN","light bar, bare pad","18","silver dot on the ESP32-S3",[["440 to 500","g","ok"],["300 to 360, with a 330 ohm one","g","ok"],["Only a 1","r","bad","Is the dial on <b>2000 Ω</b>? Then the purple wire must be on <b>R13</b>. Right pin? Heat both ends of the resistor again."],["Below 100","r","bad","Solder or a leg jumps over the resistor. Make the resistor free again."]],{nm:"Light bar DIN to pin 18",more:"Dial on <b>2000 Ω</b> for this one."})]}]);let Ie=[...dn,...Cn,...i.filter((F)=>le["stub_"+F]).map((F)=>"stub_"+F)],Ve=5.6,Je={on:[...Ie,"esp",...Uo],far:1,view:Xs,lab:[],...Vt([{a:"Tab 1",b:"A24",r:"5.06",good:"4.75 to 5.25 V",n:"Switch O: plus and minus are right"},{a:"A1",b:"A24",r:"5.04",good:"4.70 to 5.25 V",n:"Switch I: 5V row and GND"},{a:"A11",b:"A24",r:"0.00",good:"0.00 to 0.30 V",n:"No 5V on the 3V3 row"}],{...Wn,spot:[88,De,28],rest:[[62,De+3,62],[62,De+3,72]],to:an,from:Gn,lead:Ve,before:(F)=>{le.esp.children[0].position.set(hn[0],hn[1]+60*Te(F,0.3,1.8),hn[2]),le.esp.visible=F<1.9,le.press.visible=!1,ii(Te(F,2.6,3.8)),Ao(F,Ve+Mt+0.7,1),wn(F>Ve+Mt+0.7)}})},{zoom:gt,say:Ct}=Je;Je.zoom=(F)=>F<Ve?[]:gt(F),Je.say=(F)=>F<2.2?[["Lift the ESP32-S3 straight up, out of the board",2,22,-48]]:F<Ve?[["Charger cable in, the switch stays on O",2,22,-48]]:Ct(F);let Oe=["A minus sign","<b>Pull the cable out now.</b> Do not press I. Plus and minus are swapped. Send me a photo of the USB-C socket and the switch from above."];Ke("First power, without the ESP32-S3",We([`Switch on ${at}. <b>Lift the ESP32-S3 out</b>: straight up, a little left, a little right. Put it on something dry.`,Di,`Charger cable <b>in</b>. The switch stays on ${at}. Measure Tab 1.`,`Good? Press ${fn}. Measure A1, then A11.`,`Press ${at} and <b>pull the cable out</b>.`])+Jt(["Switch","Tips","Good"],[["O","Tab 1 and A24","4.75 to 5.25 V"],["I","A1 and A24","4.70 to 5.25 V"],["I","A11 and A24","0.00 to 0.30 V"]])+wt("With power on, touch <b>only</b> these places. A tip that slips between 2 plugs can break a part."),Je,[{k:"first7",n:"Power without the ESP32-S3",g:ds,all:1,set:`The ESP32-S3 is <b>out</b> of the board. All other plugs stay in. ${Di}`,scene:Je,items:[Ge("Tab 1","switch, wire from the USB-C socket","A24","GND row, free pin",[...Zi("4.75 to 5.25",Oe),["0","r","bad","Is the cable in, and the charger in the wall? Then touch the <b>other</b> tab. About 5 there? Good, that one is Tab 1."],["The black tube covers the tab","","bad","Pull the cable out. Pull the 2 <b>red</b> plugs off <b>A2</b> and <b>A5</b>, so no part gets power. Cable in, press I, and measure A1 and A24. No minus sign, 4.75 to 5.25? Press O, cable out, put both red plugs back, and choose the first answer here."]],{nm:"Tab 1, switch O",more:`Cable in, switch still on ${at}.`}),Ge("A1","5V row, free pin","A24","GND row, free pin",gl("4.70"),{nm:"A1, switch I",more:`Now press ${fn}.`}),Ge("A11","3V3 row, free pin","A24","GND row, free pin",Zi("0.00 to 0.30",["More than 0.5",un+"<b>5V reaches the 3V3 row.</b> Do not put in the ESP32-S3. Look for an orange wire on A1 to A6, and for solder across A7 under the board."]),{nm:"A11, still switch I",more:`Without the ESP32-S3 there is no 3.3V, so this must be 0. Good? Press ${at} and pull the cable out.`})]}]);let nt=(()=>{let F=le.amp.children[0];return F.updateMatrix(),Kt([1.4,0.8,0.4]).applyMatrix4(F.matrix)})(),Tt=7.2,Dt={on:[...r(["amp"]),...Uo,"finger"],far:1,view:[262,160,14,-14],lab:[],...Vt([{a:"A1",b:"A24",r:"4.98",good:"4.70 to 5.25 V"},{a:"A11",b:"A24",r:"3.30",good:"3.20 to 3.40 V"},{a:"finger",b:"A24",r:"",good:"",n:"Metal box: cool, or a little warm",free:1},{a:"finger",b:"A24",r:"",good:"",n:"Amplifier: cool, or a little warm",free:1}],{...Wn,spot:[88,De,28],rest:[[62,De+3,62],[62,De+3,72]],to:an,from:an,lead:Tt,before:(F)=>{le.esp.children[0].position.set(hn[0],hn[1]+50*(1-Te(F,0.3,1.8)),hn[2]),le.press.visible=!1,ii(Te(F,3,4.2)),Ao(F,5.6,1),wn(F>5.6),gi(F>5.7);let _=F-Tt-2*Mt,W=_-Mt,ce=W>0,ae=ce?W:_,pe=ce?nt.toArray():No;le.finger.visible=_>0,le.finger.position.set(pe[0],pe[1]+2.2+26*(1-Te(ae,0.1,0.9)),pe[2]+14*(1-Te(ae,0.1,0.9)))}})},{zoom:qt,say:pn}=Dt;Dt.zoom=(F)=>F<Tt?[]:qt(F),Dt.say=(F)=>F<2.6?[["ESP32-S3 in: USB ports on the left, all 44 pins in",2,22,-48]]:F<4.6?[["Charger cable in, switch on O",2,22,-48]]:F<Tt?[["Now press I",2,22,-48]]:pn(F),Ke("Power with everything",We([`Switch on ${at}, cable <b>out</b>. Put the <b>ESP32-S3 back</b>: USB ports on the left, all 44 pins in the holes, push it down evenly.`,`Charger cable <b>in</b>, then press ${fn}. A small red light turns on.`,"Measure A1 and A11.","Wait 1 minute. Then feel the metal box and the amplifier.",`Press ${at} and <b>pull the cable out</b>.`])+Jt(["Tips","Good"],[["A1 and A24","4.70 to 5.25 V"],["A11 and A24","3.20 to 3.40 V"],["Finger on 2 chips","cool, or a little warm"]])+ht("The screen can stay <b>dark or white</b>. There is no program yet.")+wt(`Too hot to touch, or a smell? Press ${at} and pull the cable out at once.`),Dt,[{k:"last7",n:"Power with the ESP32-S3",g:ds,all:1,set:`The ESP32-S3 is in, the Mac cable is <b>out</b>. ${Di}`,scene:Dt,items:[Ge("A1","5V row, free pin","A24","GND row, free pin",gl("4.70"),{more:`Charger cable in, then press ${fn}.`}),Ge("A11","3V3 row, free pin","A24","GND row, free pin",Kp),Ge("ESP32-S3","the metal box on top","Finger","2 seconds",_l,{lab:["Touch","With"],nm:"ESP32-S3 stays cool",ask:"How does the metal box feel after 1 minute?"}),Ge("Amplifier","the small black chip","Finger","2 seconds",_l,{lab:["Touch","With"],nm:"Amplifier stays cool",ask:"How does the amplifier feel?",more:`Good? Press ${at} and pull the cable out.`})]}]);let k=(F)=>[hn[0]+F,hn[1]+2.4,hn[2]+4.4],sn=k(-0.6),vt=k(5.4),Ht=ue(16762967,0.35,0,{emissive:16753183,emissiveIntensity:0.5});yt("taps",(F)=>{for(let S of[0,1]){let _=new Ze;Y(_,new La(1.5,4.4,24),Ht,0,2.2,0).rotation.x=Ue,Y(_,Xe(0.6,9),Ht,0,8.6,0),_.rotation.z=S?-0.35:0.35,F.add(_)}}),$e.restA=[60,De+3,34],$e.restB=[60,De+3,44];let ve={a:"restA",b:"restB",r:"",good:"",free:1},xt=(F)=>Gt+F*Mt,je=Vt([{...ve,n:"1. Hold BOOT down, do not let go"},{...ve,n:"2. Tap RST: press and let go"},{...ve,n:"3. Now let go of BOOT"}],{...Wn,before:(F)=>{wn(!1),gs(1);let[S,_]=le.taps.children,W=F-xt(1),ce=Te(F,xt(0)+0.1,xt(0)+0.6)*(1-Te(F,xt(2)+0.5,xt(2)+1)),ae=Te(W,0.3,0.7)*(1-Te(W,1.1,1.5));S.position.set(sn[0],sn[1]+12*(1-ce),sn[2]),_.visible=W>0&&W<2,_.position.set(vt[0],vt[1]+12*(1-ae),vt[2]),gi(!0)}});je.zoom=(F)=>[{p:[(sn[0]+vt[0])/2,sn[1],sn[2]+0.6],w:17,q:F<xt(1)?"BOOT down":F<xt(2)?"BOOT stays down, tap RST":"Let go of BOOT"}];let st={k:"boot",n:"Start the loader",g:"Ready for the program",fix:1,all:1,fin:"The program goes in by itself",end:"<p>Wait about 15 seconds. Then the screen shows <b>Lumen Arcade</b> and the first test.</p><p>Nothing after 30 seconds? Press <b>RST</b> once. Still nothing? Do the 3 presses again.</p>",set:`Charger cable <b>out</b>, switch on ${at}. The Mac cable is in the ESP32-S3.`,scene:{on:[...n,...i.filter((F)=>le["stub_"+F]).map((F)=>"stub_"+F),"mac","taps"],far:1,view:[96,66,-4,0],lab:[],...je},items:[{nm:"Hold BOOT",a:["BOOT","small button, nearer the USB ports"],b:["Hold","do not let go"],lab:["Button","Do"],ask:"Are you holding BOOT down?",q:si("Yes, I hold it","I cannot find it","Look between the USB ports and the metal box. There are 2 small silver buttons with a black dot. The names <b>BOOT</b> and <b>RST</b> are printed beside them.")},{nm:"Tap RST",a:["RST","small button beside the metal box"],b:["Tap","press and let go"],lab:["Button","Do"],ask:"Did you tap RST while you held BOOT?",q:si("Yes","I let go of BOOT","No problem. Start again: hold BOOT first, then tap RST.")},{nm:"Let go of BOOT",a:["BOOT","small button, nearer the USB ports"],b:["Let go","now the Mac can write"],lab:["Button","Do"],ask:"Did you let go of BOOT?",q:si("Yes","Nothing happens on the screen","Wait 15 seconds. Then press <b>RST</b> once. Still dark? Do the 3 presses again.")}]};Ke("Ready for the program",We([`Switch on ${at}, charger cable <b>out</b>.`,"Put the cable from your <b>Mac</b> in the ESP32-S3.","Hold <b>BOOT</b>, tap <b>RST</b>, let go of BOOT. The program goes in by itself."])+'<a class="fx" href="#check-boot-1">Show me BOOT and RST</a>'+Jt(["The multimeter showed","The program shows next"],[["Every wire is on the right pin","Picture and touch"],["Nothing is joined","The microphone hears you"],["5V and 3.3V are right","The speaker plays"],["Buttons and knob make contact","The 8 lights work"]])+wt(yl),{on:[...E,"mac"],far:1,view:[286,176,-6,-14],lab:A,say:(F)=>[[F<1.8?"Mac cable into the ESP32-S3":"Ready for the program",0,40,60]],play:{d:3.4,f:(F)=>{wn(!1),gs(Te(F,0.5,1.6)),gi(F>1.7)}}},[st]),Ke("Use the robot on the charger",We([`Press ${at} on the switch.`,"Pull out the <b>Mac cable</b>. This is safe: the program stays in the robot.","Put in the <b>charger cable</b>.",`Press ${fn}. After about 10 seconds the robot is on your Wi-Fi again.`])+ht("The clock shows, and the robot <b>speaks</b> when you hold red and ask.")+wt("Never put both cables in at the same time. Without the charger, the speaker makes no sound."),{on:[...E,"chg","mac"],far:1,view:[286,176,-6,-14],lab:A,say:(F)=>[[F<1?"Press O":F<2.8?"Mac cable out":F<4.8?"Charger cable in":F<6?"Press I":"Now it can speak",0,40,60]],play:{d:7.6,f:(F)=>{gs(1-Te(F,1.3,2.4)),ii(Te(F,3.2,4.3)),wn(F>5.2),gi(F<1.3||F>6)}}})};({2:ev,3:nv,4:iv,5:sv,7:ov})[cn]();var em=[...Io,...au];for(let e of em){if(!e.play||e.loose)continue;let t=e.play.f,n=e.say,i={};e.play.f=(s)=>{Vp(),t(s),i={...ms}},e.say=(s)=>{let r=(n?.(s)||[]).map((o,a)=>a||o[4]?o:[...o.slice(0,4),"cpt"]);if(e.on.includes("sw")&&i.sw!=null&&e.on.some((o)=>o=="dmm"||o=="chg"))r.push([i.sw?"Switch: I (ON)":"Switch: O (OFF)",wo[0],De+2,80,i.sw?"swn":"swf"]);if(e.on.includes("chg")&&i.cable!=null)r.push([i.cable?"Cable in":"Cable out",-104,De+2,84,i.cable?"swn":"swf"]);if(e.on.includes("mac")&&i.mac!=null)r.push([i.mac?"Mac cable in":"Mac cable",-64,De+6,e.on.includes("espU")?14:22,i.mac?"swn":"swf"]);return r}}var av=gp({G:qh,P:le,loose:vl,tags:Qp,STEPS:em,area:210,matSize:[460,280],onPlay:(e,t)=>dispatchEvent(new CustomEvent("guide",{detail:[e,t]}))}),lv=Zp.map(([e,t,n])=>({k:e.k,n:e.n,g:e.g,step:t,s:n(),set:e.set,items:e.items,all:e.all??e.g!=$p,fix:e.fix,fin:e.fin,end:e.end}));window.B1=Object.assign(Pp(av),{X:Io.map((e)=>[e.h,e.t]),fault:Tp,LEAD:Gt,DM:Mt,SCENE:{},CHECKS:lv,SIDE:["Top: 1 on the left, A in front","Underside: 1 on the left, A at the back"]});})();
