(()=>{var sd="188",ts={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rd=0,Zl=1,od=2;var qr=1,fa=2,hr=3,ur=0,xn=1,li=2,Es=0,Yr=1,Kl=2,Jl=3,jl=4,ad=5;var dr=100,ld=101,cd=102,hd=103,ud=104,dd=200,fd=201,pd=202,md=203,gd=204,_d=205,xd=206,bd=207,yd=208,vd=209,Sd=210,Md=211,wd=212,Td=213,Ad=214,Ed=0,Rd=1,Cd=2,Ql=3,Pd=4,Id=5,Dd=6,Nd=7,Ld=0,Ud=1,Od=2,Si=0,ec=1,tc=2,nc=3,$r=4,ic=5,sc=6,rc=7;var Rs=301,is=302,Zr=303,Kr=304,Fd=1000,pa=1001,Bd=1002,Fn=1003,ma=1004;var oc=1005;var Zn=1006,kd=1007;var fr=1008;var ci=1009,zd=1010,Gd=1011,Jr=1012,ac=1013,ss=1014,Mi=1015,wi=1016,lc=1017,cc=1018,Cs=1020,Vd=35902,Hd=35899,Wd=1021,Xd=1022,Bi=1023,Ps=1026,ki=1027,qd=1028,hc=1029,Is=1030,uc=1031;var dc=1033,ga=33776,_a=33777,xa=33778,ba=33779,fc=35840,pc=35841,mc=35842,gc=35843,_c=36196,xc=37492,bc=37496,yc=37488,vc=37489,ya=37490,Sc=37491,Mc=37808,wc=37809,Tc=37810,Ac=37811,Ec=37812,Rc=37813,Cc=37814,Pc=37815,Ic=37816,Dc=37817,Nc=37818,Lc=37819,Uc=37820,Oc=37821,Fc=36492,Bc=36494,kc=36495,zc=36283,Gc=36284,va=36285,Vc=36286;var Hc=0,Yd=1,Ds="",jr="srgb",Wc="srgb-linear",Xc="linear",Ot="srgb";var $d=512,Zd=513,Kd=514,qc=515,Jd=516,jd=517,Yc=518,$c=519;var Zc="300 es",Kc=2000;function rm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var om={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")om.Float16Array=Float16Array;function am(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ar(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Qd(){let e=ar("canvas");return e.style.display="block",e}var Tu={},lr=null;function Jc(...e){let t="THREE."+e.shift();if(lr)lr("log",t,...e);else console.log(t,...e)}function ef(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function et(...e){e=ef(e);let t="THREE."+e.shift();if(lr)lr("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function tt(...e){e=ef(e);let t="THREE."+e.shift();if(lr)lr("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function yi(...e){let t=e.join(" ");if(t in Tu)return;Tu[t]=!0,et(...e)}function tf(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var nf={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Ti{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Au=1234567,Vr=Math.PI/180,cr=180/Math.PI;function pr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[e&255]+mn[e>>8&255]+mn[e>>16&255]+mn[e>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function ct(e,t,n){return Math.max(t,Math.min(n,e))}function jc(e,t){return(e%t+t)%t}function lm(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function cm(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Hr(e,t,n){return(1-n)*e+n*t}function hm(e,t,n,i){return Hr(e,t,1-Math.exp(-n*i))}function um(e,t=1){return t-Math.abs(jc(e,t*2)-t)}function dm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function fm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function pm(e,t){return e+Math.floor(Math.random()*(t-e+1))}function mm(e,t){return e+Math.random()*(t-e)}function gm(e){return e*(0.5-Math.random())}function _m(e){if(e!==void 0)Au=e;let t=Au+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xm(e){return e*Vr}function bm(e){return e*cr}function ym(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function vm(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Qr(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Sm(e,t,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),g=r((i-t)/2),_=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*f,l*u,a*c);break;case"YZY":e.set(l*u,a*h,l*f,a*c);break;case"ZXZ":e.set(l*f,l*u,a*h,a*c);break;case"XZX":e.set(a*h,l*_,l*g,a*c);break;case"YXY":e.set(l*g,a*h,l*_,a*c);break;case"ZYZ":e.set(l*_,l*g,a*h,a*c);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qc(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sf(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Qc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function rf(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Qc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var eh={DEG2RAD:Vr,RAD2DEG:cr,generateUUID:pr,clamp:ct,euclideanModulo:jc,mapLinear:lm,inverseLerp:cm,lerp:Hr,damp:hm,pingpong:um,smoothstep:dm,smootherstep:fm,randInt:pm,randFloat:mm,randFloatSpread:gm,seededRandom:_m,degToRad:xm,radToDeg:bm,isPowerOfTwo:ym,ceilPowerOfTwo:vm,floorPowerOfTwo:Qr,setQuaternionFromProperEuler:Sm,normalize:rf,denormalize:sf};class Ie{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Tn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],f=s[r+0],u=s[r+1],g=s[r+2],_=s[r+3];if(h!==_||a!==f||l!==u||c!==g){let S=a*f+l*u+c*g+h*_;if(S<0)f=-f,u=-u,g=-g,_=-_,S=-S;let p=1-o;if(S<0.9995){let m=Math.acos(S),M=Math.sin(m);p=Math.sin(p*m)/M,o=Math.sin(o*m)/M,a=a*p+f*o,l=l*p+u*o,c=c*p+g*o,h=h*p+_*o}else{a=a*p+f*o,l=l*p+u*o,c=c*p+g*o,h=h*p+_*o;let m=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=m,l*=m,c*=m,h*=m}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],f=s[r+1],u=s[r+2],g=s[r+3];return e[t]=o*g+c*h+a*u-l*f,e[t+1]=a*g+c*f+l*h-o*u,e[t+2]=l*g+c*u+o*f-a*h,e[t+3]=c*g-o*h-a*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),f=a(n/2),u=a(i/2),g=a(s/2);switch(r){case"XYZ":this._x=f*c*h+l*u*g,this._y=l*u*h-f*c*g,this._z=l*c*g+f*u*h,this._w=l*c*h-f*u*g;break;case"YXZ":this._x=f*c*h+l*u*g,this._y=l*u*h-f*c*g,this._z=l*c*g-f*u*h,this._w=l*c*h+f*u*g;break;case"ZXY":this._x=f*c*h-l*u*g,this._y=l*u*h+f*c*g,this._z=l*c*g+f*u*h,this._w=l*c*h-f*u*g;break;case"ZYX":this._x=f*c*h-l*u*g,this._y=l*u*h+f*c*g,this._z=l*c*g-f*u*h,this._w=l*c*h+f*u*g;break;case"YZX":this._x=f*c*h+l*u*g,this._y=l*u*h+f*c*g,this._z=l*c*g-f*u*h,this._w=l*c*h-f*u*g;break;case"XZY":this._x=f*c*h-l*u*g,this._y=l*u*h-f*c*g,this._z=l*c*g+f*u*h,this._w=l*c*h+f*u*g;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],f=n+o+h;if(f>0){let u=0.5/Math.sqrt(f+1);this._w=0.25/u,this._x=(c-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(c-a)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:a,_z:l,_w:c}=t;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,o=this.dot(e);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-t;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=e,l=2*(r*i-o*n),c=2*(o*t-s*i),h=2*(s*n-r*t);return this.x=t+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:a}=t;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var wl=new N,Eu=new Tn;class st{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],f=n[2],u=n[5],g=n[8],_=i[0],S=i[3],p=i[6],m=i[1],M=i[4],R=i[7],w=i[2],E=i[5],A=i[8];return s[0]=r*_+o*m+a*w,s[3]=r*S+o*M+a*E,s[6]=r*p+o*R+a*A,s[1]=l*_+c*m+h*w,s[4]=l*S+c*M+h*E,s[7]=l*p+c*R+h*A,s[2]=f*_+u*m+g*w,s[5]=f*S+u*M+g*E,s[8]=f*p+u*R+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*r-o*l,f=o*a-c*s,u=l*s-r*a,g=t*h+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(i*l-c*n)*_,e[2]=(o*n-i*r)*_,e[3]=f*_,e[4]=(c*t-i*a)*_,e[5]=(i*s-o*t)*_,e[6]=u*_,e[7]=(n*a-l*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tl.makeScale(e,t)),this}rotate(e){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tl.makeRotation(-e)),this}translate(e,t){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tl.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Tl=new st,Ru=new st().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Cu=new st().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Mm(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=or(s.r),s.g=or(s.g),s.b=or(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var bt=Mm();function Fi(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function or(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Xs;class th{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Xs===void 0)Xs=ar("canvas");Xs.width=e.width,Xs.height=e.height;let i=Xs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Fi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Fi(t[n]/255)*255);else t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var wm=0;class eo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(Al(i[r].image));else s.push(Al(i[r]))}else s=Al(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Al(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return th.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return et("Texture: Unable to serialize Texture."),{}}var Tm=0,El=new N;class rn extends Ti{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=rn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=pr(),this.name="",this.source=new eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=300;rn.DEFAULT_ANISOTROPY=1;class zt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,o=0.1,a=e.elements,l=a[0],c=a[4],h=a[8],f=a[1],u=a[5],g=a[9],_=a[2],S=a[6],p=a[10];if(Math.abs(c-f)<0.01&&Math.abs(h-_)<0.01&&Math.abs(g-S)<0.01){if(Math.abs(c+f)<0.1&&Math.abs(h+_)<0.1&&Math.abs(g+S)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,R=(u+1)/2,w=(p+1)/2,E=(c+f)/4,A=(h+_)/4,d=(g+S)/4;if(M>R&&M>w)if(M<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(M),i=E/n,s=A/n;else if(R>w)if(R<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(R),n=E/i,s=d/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=A/s,i=d/s;return this.set(n,i,s,t),this}let m=Math.sqrt((S-g)*(S-g)+(h-_)*(h-_)+(f-c)*(f-c));if(Math.abs(m)<0.001)m=1;return this.x=(S-g)/m,this.y=(h-_)/m,this.z=(f-c)/m,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nh extends Ti{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new rn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=e,a.height=t,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new eo(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends nh{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Sa extends rn{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ih extends rn{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Dt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,o,a,l,c,h,f,u,g,_,S){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l,c,h,f,u,g,_,S)}set(e,t,n,i,s,r,o,a,l,c,h,f,u,g,_,S){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=c,p[10]=h,p[14]=f,p[3]=u,p[7]=g,p[11]=_,p[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/qs.setFromMatrixColumn(e,0).length(),s=1/qs.setFromMatrixColumn(e,1).length(),r=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=r*c,u=r*h,g=o*c,_=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=u+g*l,t[5]=f-_*l,t[9]=-o*a,t[2]=_-f*l,t[6]=g+u*l,t[10]=r*a}else if(e.order==="YXZ"){let f=a*c,u=a*h,g=l*c,_=l*h;t[0]=f+_*o,t[4]=g*o-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-o,t[2]=u*o-g,t[6]=_+f*o,t[10]=r*a}else if(e.order==="ZXY"){let f=a*c,u=a*h,g=l*c,_=l*h;t[0]=f-_*o,t[4]=-r*h,t[8]=g+u*o,t[1]=u+g*o,t[5]=r*c,t[9]=_-f*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let f=r*c,u=r*h,g=o*c,_=o*h;t[0]=a*c,t[4]=g*l-u,t[8]=f*l+_,t[1]=a*h,t[5]=_*l+f,t[9]=u*l-g,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let f=r*a,u=r*l,g=o*a,_=o*l;t[0]=a*c,t[4]=_-f*h,t[8]=g*h+u,t[1]=h,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=u*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=r*a,u=r*l,g=o*a,_=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=f*h+_,t[5]=r*c,t[9]=u*h-g,t[2]=g*h-u,t[6]=o*c,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Am,e,Em)}lookAt(e,t,n){let i=this.elements;if(Un.subVectors(e,t),Un.lengthSq()===0)Un.z=1;if(Un.normalize(),Ji.crossVectors(n,Un),Ji.lengthSq()===0){if(Math.abs(n.z)===1)Un.x+=0.0001;else Un.z+=0.0001;Un.normalize(),Ji.crossVectors(n,Un)}return Ji.normalize(),ko.crossVectors(Un,Ji),i[0]=Ji.x,i[4]=ko.x,i[8]=Un.x,i[1]=Ji.y,i[5]=ko.y,i[9]=Un.y,i[2]=Ji.z,i[6]=ko.z,i[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],f=n[9],u=n[13],g=n[2],_=n[6],S=n[10],p=n[14],m=n[3],M=n[7],R=n[11],w=n[15],E=i[0],A=i[4],d=i[8],x=i[12],T=i[1],D=i[5],P=i[9],k=i[13],F=i[2],z=i[6],V=i[10],Q=i[14],G=i[3],K=i[7],W=i[11],ee=i[15];return s[0]=r*E+o*T+a*F+l*G,s[4]=r*A+o*D+a*z+l*K,s[8]=r*d+o*P+a*V+l*W,s[12]=r*x+o*k+a*Q+l*ee,s[1]=c*E+h*T+f*F+u*G,s[5]=c*A+h*D+f*z+u*K,s[9]=c*d+h*P+f*V+u*W,s[13]=c*x+h*k+f*Q+u*ee,s[2]=g*E+_*T+S*F+p*G,s[6]=g*A+_*D+S*z+p*K,s[10]=g*d+_*P+S*V+p*W,s[14]=g*x+_*k+S*Q+p*ee,s[3]=m*E+M*T+R*F+w*G,s[7]=m*A+M*D+R*z+w*K,s[11]=m*d+M*P+R*V+w*W,s[15]=m*x+M*k+R*Q+w*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],f=e[10],u=e[14],g=e[3],_=e[7],S=e[11],p=e[15],m=a*u-l*f,M=o*u-l*h,R=o*f-a*h,w=r*u-l*c,E=r*f-a*c,A=r*h-o*c;return t*(_*m-S*M+p*R)-n*(g*m-S*w+p*E)+i*(g*M-_*w+p*A)-s*(g*R-_*E+S*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],a=e[2],l=e[6],c=e[10];return t*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],f=e[10],u=e[11],g=e[12],_=e[13],S=e[14],p=e[15],m=t*o-n*r,M=t*a-i*r,R=t*l-s*r,w=n*a-i*o,E=n*l-s*o,A=i*l-s*a,d=c*_-h*g,x=c*S-f*g,T=c*p-u*g,D=h*S-f*_,P=h*p-u*_,k=f*p-u*S,F=m*k-M*P+R*D+w*T-E*x+A*d;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/F;return e[0]=(o*k-a*P+l*D)*z,e[1]=(i*P-n*k-s*D)*z,e[2]=(_*A-S*E+p*w)*z,e[3]=(f*E-h*A-u*w)*z,e[4]=(a*T-r*k-l*x)*z,e[5]=(t*k-i*T+s*x)*z,e[6]=(S*R-g*A-p*M)*z,e[7]=(c*A-f*R+u*M)*z,e[8]=(r*P-o*T+l*d)*z,e[9]=(n*T-t*P-s*d)*z,e[10]=(g*E-_*R+p*m)*z,e[11]=(h*R-c*E-u*m)*z,e[12]=(o*x-r*D-a*d)*z,e[13]=(t*D-n*x+i*d)*z,e[14]=(_*M-g*w-S*m)*z,e[15]=(c*w-h*M+f*m)*z,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:a}=e,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=t,l=s+s,c=r+r,h=o+o,f=s*l,u=s*c,g=s*h,_=r*c,S=r*h,p=o*h,m=a*l,M=a*c,R=a*h,{x:w,y:E,z:A}=n;return i[0]=(1-(_+p))*w,i[1]=(u+R)*w,i[2]=(g-M)*w,i[3]=0,i[4]=(u-R)*E,i[5]=(1-(f+p))*E,i[6]=(S+m)*E,i[7]=0,i[8]=(g+M)*A,i[9]=(S-m)*A,i[10]=(1-(f+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=qs.set(i[0],i[1],i[2]).length(),o=qs.set(i[4],i[5],i[6]).length(),a=qs.set(i[8],i[9],i[10]).length();if(s<0)r=-r;si.copy(this);let l=1/r,c=1/o,h=1/a;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=c,si.elements[5]*=c,si.elements[6]*=c,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,t.setFromRotationMatrix(si),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i),g,_;if(a)g=s/(r-s),_=r*s/(r-s);else if(o===2000)g=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===2001)g=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),u=-(n+i)/(n-i),g,_;if(a)g=1/(r-s),_=r/(r-s);else if(o===2000)g=-2/(r-s),_=-(r+s)/(r-s);else if(o===2001)g=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var qs=new N,si=new Dt,Am=new N(0,0,0),Em=new N(1,1,1),Ji=new N,ko=new N,Un=new N,Pu=new Dt,Iu=new Tn;class $n{constructor(e=0,t=0,n=0,i=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],f=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ct(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,u),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(f,u),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ct(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,u);break;case"XZY":if(this._z=Math.asin(-ct(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class Ma{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Rm=0,Du=new N,Ys=new Tn,Ii=new Dt,zo=new N,Or=new N,Cm=new N,Pm=new Tn,Nu=new N(1,0,0),Lu=new N(0,1,0),Uu=new N(0,0,1),Ou={type:"added"},Im={type:"removed"},$s={type:"childadded",child:null},Rl={type:"childremoved",child:null},Cl=!0,Pl=!0;class wn extends Ti{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();let e=new N,t=new $n,n=new Tn,i=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Dt},normalMatrix:{value:new st}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=Cl,this.matrixWorldAutoUpdate=Pl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(Nu,e)}rotateY(e){return this.rotateOnAxis(Lu,e)}rotateZ(e){return this.rotateOnAxis(Uu,e)}translateOnAxis(e,t){return Du.copy(e).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nu,e)}translateY(e){return this.translateOnAxis(Lu,e)}translateZ(e){return this.translateOnAxis(Uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)zo.copy(e);else zo.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ii.lookAt(Or,zo,this.up);else Ii.lookAt(zo,Or,this.up);if(this.quaternion.setFromRotationMatrix(Ii),i)Ii.extractRotation(i.matrixWorld),Ys.setFromRotationMatrix(Ii),this.quaternion.premultiply(Ys.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return tt("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ou),$s.child=e,this.dispatchEvent($s),$s.child=null;else tt("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Im),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld);return e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ou),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,Cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),f=r(e.skeletons),u=r(e.animations),g=r(e.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(f.length>0)n.skeletons=f;if(u.length>0)n.animations=u;if(g.length>0)n.nodes=g}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pl=e}}wn.DEFAULT_UP=new N(0,1,0);class Je extends wn{constructor(){super();this.isGroup=!0,this.type="Group"}}var Dm={type:"move"};class to{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let _ of e.hand.values()){let S=t.getJointPose(_,n),p=this._getHandJoint(l,_);if(S!==null)p.matrix.fromArray(S.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=S.radius;p.visible=S!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=c.position.distanceTo(h.position),u=0.02,g=0.005;if(l.inputState.pinching&&f>u+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&f<=u-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Dm)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},vs={h:0,s:0,l:0};function Il(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class ut{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=bt.workingColorSpace){if(e=jc(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Il(r,s,e+0.3333333333333333),this.g=Il(r,s,e),this.b=Il(r,s,e-0.3333333333333333)}return bt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)et("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=of[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else et("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return bt.workingToColorSpace(gn.copy(this),e),Math.round(ct(gn.r*255,0,255))*65536+Math.round(ct(gn.g*255,0,255))*256+Math.round(ct(gn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(gn.copy(this),t);let{r:n,g:i,b:s}=gn,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=0.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e="srgb"){bt.workingToColorSpace(gn.copy(this),e);let{r:t,g:n,b:i}=gn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(ri),e.getHSL(vs),ri.s===0)ri.h=vs.h;if(vs.s===0)vs.h=ri.h;let n=Hr(ri.h,vs.h,t),i=Hr(ri.s,vs.s,t),s=Hr(ri.l,vs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var gn=new ut;ut.NAMES=of;class mr extends wn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var oi=new N,Di=new N,Dl=new N,Ni=new N,Zs=new N,Ks=new N,Fu=new N,Nl=new N,Ll=new N,Ul=new N,Ol=new zt,Fl=new zt,Bl=new zt;class Oi{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),oi.subVectors(e,t),i.cross(oi);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){oi.subVectors(i,t),Di.subVectors(n,t),Dl.subVectors(e,t);let r=oi.dot(oi),o=oi.dot(Di),a=oi.dot(Dl),l=Di.dot(Di),c=Di.dot(Dl),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,u=(l*a-o*c)*f,g=(r*c-o*a)*f;return s.set(1-u-g,g,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Ni)===null)return!1;return Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,i,s,r,o,a){if(this.getBarycoord(e,t,n,i,Ni)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Ni.x),a.addScaledVector(r,Ni.y),a.addScaledVector(o,Ni.z),a}static getInterpolatedAttribute(e,t,n,i,s,r){return Ol.setScalar(0),Fl.setScalar(0),Bl.setScalar(0),Ol.fromBufferAttribute(e,t),Fl.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Ol,s.x),r.addScaledVector(Fl,s.y),r.addScaledVector(Bl,s.z),r}static isFrontFacing(e,t,n,i){return oi.subVectors(n,t),Di.subVectors(e,t),oi.cross(Di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),oi.cross(Di).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Oi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Oi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;Zs.subVectors(i,n),Ks.subVectors(s,n),Nl.subVectors(e,n);let a=Zs.dot(Nl),l=Ks.dot(Nl);if(a<=0&&l<=0)return t.copy(n);Ll.subVectors(e,i);let c=Zs.dot(Ll),h=Ks.dot(Ll);if(c>=0&&h<=c)return t.copy(i);let f=a*h-c*l;if(f<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),t.copy(n).addScaledVector(Zs,r);Ul.subVectors(e,s);let u=Zs.dot(Ul),g=Ks.dot(Ul);if(g>=0&&u<=g)return t.copy(s);let _=u*l-a*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ks,o);let S=c*g-u*h;if(S<=0&&h-c>=0&&u-g>=0)return Fu.subVectors(s,i),o=(h-c)/(h-c+(u-g)),t.copy(i).addScaledVector(Fu,o);let p=1/(S+_+f);return r=_*p,o=f*p,t.copy(n).addScaledVector(Zs,r).addScaledVector(Ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class zi{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,ai);else ai.fromBufferAttribute(s,r);ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Go.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Go.copy(n.boundingBox)}Go.applyMatrix4(e.matrixWorld),this.union(Go)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Fr),Vo.subVectors(this.max,Fr),Js.subVectors(e.a,Fr),js.subVectors(e.b,Fr),Qs.subVectors(e.c,Fr),!kl(Nm,Js,js,Qs,Vo))return!1;ji.subVectors(js,Js),Qi.subVectors(Qs,js),Ss.subVectors(Js,Qs);let t=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Ss.z,Ss.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Ss.z,0,-Ss.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Ss.y,Ss.x,0];if(!kl(t,Js,js,Qs,Vo))return!1;return Ho.crossVectors(ji,Qi),t=[Ho.x,Ho.y,Ho.z],kl(t,Js,js,Qs,Vo)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(ai).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Li=[new N,new N,new N,new N,new N,new N,new N,new N],ai=new N,Go=new zi,Js=new N,js=new N,Qs=new N,ji=new N,Qi=new N,Ss=new N,Fr=new N,Vo=new N,Ho=new N,Ms=new N,Nm=[1,0,0,0,1,0,0,0,1];function kl(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Ms.fromArray(e,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=n.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $t=new N,Wo=new Ie,Lm=0;class vi extends Ti{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Qc(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wo.fromBufferAttribute(this,t),Wo.applyMatrix3(e),this.setXY(t,Wo.x,Wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rf(e,this.array)}}class wa extends vi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ta extends vi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Bt extends vi{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Um=new zi,Br=new N,zl=new N;class Ns{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Um.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Br,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(zl)),this.expandByPoint(Br.copy(e.center).sub(zl));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Om=0,qn=new Dt,Gl=new wn,er=new N,On=new zi,kr=new zi,xi=new N,Xo=new N,qo=new N;class Cn extends Ti{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((rm(e))?Ta:wa)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Gl.lookAt(e),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new zi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(On.setFromBufferAttribute(s),this.morphTargetsRelative)Xo.addVectors(this.boundingBox.min,On.min),qo.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Xo),this.boundingBox.expandByPoint(qo);else this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ns;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(kr.setFromBufferAttribute(o),this.morphTargetsRelative)Xo.addVectors(On.min,kr.min),qo.addVectors(On.max,kr.max),On.expandByPoint(Xo),On.expandByPoint(qo);else On.expandByPoint(kr.min),On.expandByPoint(kr.max)}On.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)xi.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(xi));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(xi.fromBufferAttribute(o,l),a)er.fromBufferAttribute(e,l),xi.add(er);i=Math.max(i,n.distanceToSquared(xi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new vi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let x=0;x<n.count;x++)o[x]=new N,a[x]=new N;let c=new N,h=new N,f=new N,u=new Ie,g=new Ie,_=new Ie,S=new N,p=new N;function m(x,T,D){l[x]=l[T]=l[D]=1,c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,D),u.fromBufferAttribute(s,x),g.fromBufferAttribute(s,T),_.fromBufferAttribute(s,D),h.sub(c),f.sub(c),g.sub(u),_.sub(u);let P=1/(g.x*_.y-_.x*g.y);if(!isFinite(P))return;S.copy(h).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(P),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(P),o[x].add(S),o[T].add(S),o[D].add(S),a[x].add(p),a[T].add(p),a[D].add(p)}let M=this.groups;if(M.length===0)M=[{start:0,count:e.count}];for(let x=0,T=M.length;x<T;++x){let D=M[x],{start:P,count:k}=D;for(let F=P,z=Math.min(e.count,P+k);F<z;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let R=new N,w=new N,E=new N,A=new N;function d(x){E.fromBufferAttribute(i,x),A.copy(E);let T=o[x];if(R.copy(T),R.sub(E.multiplyScalar(E.dot(T))).normalize(),R.lengthSq()===0){if(Math.abs(A.x)<0.9)R.set(1,0,0);else R.set(0,1,0);R.crossVectors(A,R).normalize()}w.crossVectors(A,T);let P=w.dot(a[x])<0?-1:1;r.setXYZW(x,R.x,R.y,R.z,P)}for(let x=0,T=n.count;x<T;++x)if(l[x])d(x);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new N,s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),_=e.getX(f+1),S=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,g),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),o.add(c),a.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xi.fromBufferAttribute(e,t),xi.normalize(),e.setXYZ(t,xi.x,xi.y,xi.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:c,normalized:h}=o,f=new l.constructor(a.length*c),u=0,g=0;for(let _=0,S=a.length;_<S;_++){if(o.isInterleavedBufferAttribute)u=a[_]*o.data.stride+o.offset;else u=a[_]*c;for(let p=0;p<c;p++)f[g++]=l[u++]}return new vi(f,c,h)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Cn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let f=l[c],u=e(f,n);a.push(u)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,f=l.length;h<f;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[a]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let f=0,u=h.length;f<u;f++)c.push(h[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Vl=new N,Fm=new N,Bm=new st;class Yn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Vl.subVectors(n,t).cross(Fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Vl),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bm.getNormalMatrix(e),i=this.coplanarPoint(Vl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var km=0;class rs extends Ti{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new ut().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Yn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ie().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Ui=new N,Hl=new N,Yo=new N,$o=new N;class no{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Hl.copy(e).add(t).multiplyScalar(0.5),Yo.copy(t).sub(e).normalize(),$o.copy(this.origin).sub(Hl);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Yo),o=$o.dot(this.direction),a=-$o.dot(Yo),l=$o.lengthSq(),c=Math.abs(1-r*r),h,f,u,g;if(c>0)if(h=r*a-o,f=r*o-a,g=s*c,h>=0)if(f>=-g)if(f<=g){let _=1/c;h*=_,f*=_,u=h*(h+r*f+2*o)+f*(r*h+f+2*a)+l}else f=s,h=Math.max(0,-(r*f+o)),u=-h*h+f*(f+2*a)+l;else f=-s,h=Math.max(0,-(r*f+o)),u=-h*h+f*(f+2*a)+l;else if(f<=-g)h=Math.max(0,-(-r*s+o)),f=h>0?-s:Math.min(Math.max(-s,-a),s),u=-h*h+f*(f+2*a)+l;else if(f<=g)h=0,f=Math.min(Math.max(-s,-a),s),u=f*(f+2*a)+l;else h=Math.max(0,-(r*s+o)),f=h>0?s:Math.min(Math.max(-s,-a),s),u=-h*h+f*(f+2*a)+l;else f=r>0?-s:s,h=Math.max(0,-(r*f+o)),u=-h*h+f*(f+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Hl).addScaledVector(Yo,f);return u}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),i=Ui.dot(Ui)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,t);return this.at(o,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;if(l>=0)n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l;else n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l;if(c>=0)s=(e.min.y-f.y)*c,r=(e.max.y-f.y)*c;else s=(e.max.y-f.y)*c,r=(e.min.y-f.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(e.min.z-f.z)*h,a=(e.max.z-f.z)*h;else o=(e.max.z-f.z)*h,a=(e.min.z-f.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=e.x-r.x,f=e.y-r.y,u=e.z-r.z,g=t.x-r.x,_=t.y-r.y,S=t.z-r.z,p=n.x-r.x,m=n.y-r.y,M=n.z-r.z,R=Math.abs(a),w=Math.abs(l),E=Math.abs(c),A,d,x,T,D,P,k,F,z,V,Q,G;if(R>=w&&R>=E)if(x=a,P=h,z=g,G=p,a>=0)A=l,d=c,T=f,D=u,k=_,F=S,V=m,Q=M;else A=c,d=l,T=u,D=f,k=S,F=_,V=M,Q=m;else if(w>=E)if(x=l,P=f,z=_,G=m,l>=0)A=c,d=a,T=u,D=h,k=S,F=g,V=M,Q=p;else A=a,d=c,T=h,D=u,k=g,F=S,V=p,Q=M;else if(x=c,P=u,z=S,G=M,c>=0)A=a,d=l,T=h,D=f,k=g,F=_,V=p,Q=m;else A=l,d=a,T=f,D=h,k=_,F=g,V=m,Q=p;if(x===0)return null;let K=A/x,W=d/x,ee=1/x,ye=T-K*P,B=D-W*P,L=k-K*z,J=F-W*z,O=V-K*G,H=Q-W*G,j=O*J-H*L,se=ye*H-B*O,ue=L*B-J*ye;if(i){if(j<0||se<0||ue<0)return null}else if((j<0||se<0||ue<0)&&(j>0||se>0||ue>0))return null;let pe=j+se+ue;if(pe===0)return null;let de=ee*(j*P+se*z+ue*G);if(pe>0?de<0:de>0)return null;return this.at(de/pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hi extends rs{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Bu=new Dt,ws=new no,Zo=new Ns,ku=new N,Ko=new N,Jo=new N,jo=new N,zu=new N,Gu=new N,Vu=new N,Qo=new Ie,ea=new Ie,ta=new Ie,Wl=new zt,na=new zt,Hu=new N,ia=new N;class Vt extends wn{constructor(e=new Cn,t=new hi){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){na.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(Wl.fromBufferAttribute(r[l],t),o)na.addScaledVector(Wl,h);else na.addScaledVector(Wl.sub(n),h)}n.add(na)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),ws.copy(e.ray).recast(e.near),Zo.containsPoint(ws.origin)===!1){if(ws.intersectSphere(Zo,ku)===null)return;if(ws.origin.distanceToSquared(ku)>(e.far-e.near)**2)return}if(Bu.copy(s).invert(),ws.copy(e.ray).applyMatrix4(Bu),n.boundingBox!==null){if(ws.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,ws)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:f,drawRange:u}=s;if(o!==null)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){let S=f[g],p=r[S.materialIndex],m=Math.max(S.start,u.start),M=Math.min(o.count,Math.min(S.start+S.count,u.start+u.count));for(let R=m,w=M;R<w;R+=3){let E=o.getX(R),A=o.getX(R+1),d=o.getX(R+2);if(i=sa(this,p,e,n,l,c,h,E,A,d),i)i.faceIndex=Math.floor(R/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let S=g,p=_;S<p;S+=3){let m=o.getX(S),M=o.getX(S+1),R=o.getX(S+2);if(i=sa(this,r,e,n,l,c,h,m,M,R),i)i.faceIndex=Math.floor(S/3),t.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){let S=f[g],p=r[S.materialIndex],m=Math.max(S.start,u.start),M=Math.min(a.count,Math.min(S.start+S.count,u.start+u.count));for(let R=m,w=M;R<w;R+=3){let E=R,A=R+1,d=R+2;if(i=sa(this,p,e,n,l,c,h,E,A,d),i)i.faceIndex=Math.floor(R/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let S=g,p=_;S<p;S+=3){let m=S,M=S+1,R=S+2;if(i=sa(this,r,e,n,l,c,h,m,M,R),i)i.faceIndex=Math.floor(S/3),t.push(i)}}}}function zm(e,t,n,i,s,r,o,a){let l;if(t.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,t.side===0,a);if(l===null)return null;ia.copy(a),ia.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ia);if(c<n.near||c>n.far)return null;return{distance:c,point:ia.clone(),object:e}}function sa(e,t,n,i,s,r,o,a,l,c){e.getVertexAttribute("position",a,Ko),e.getVertexAttribute("position",l,Jo),e.getVertexAttribute("position",c,jo);let h=zm(e,t,n,i,Ko,Jo,jo,Hu);if(h){let f=new N;if(Oi.getBarycoord(Hu,Ko,Jo,jo,f),s)e.getVertexAttribute("uv",a,Qo),e.getVertexAttribute("uv",l,ea),e.getVertexAttribute("uv",c,ta),h.uv=new Ie().addScaledVector(Qo,f.x).addScaledVector(ea,f.y).addScaledVector(ta,f.z);if(r)e.getVertexAttribute("uv1",a,Qo),e.getVertexAttribute("uv1",l,ea),e.getVertexAttribute("uv1",c,ta),h.uv1=new Ie().addScaledVector(Qo,f.x).addScaledVector(ea,f.y).addScaledVector(ta,f.z);if(o){if(e.getVertexAttribute("normal",a,zu),e.getVertexAttribute("normal",l,Gu),e.getVertexAttribute("normal",c,Vu),h.normal=new N().addScaledVector(zu,f.x).addScaledVector(Gu,f.y).addScaledVector(Vu,f.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a,b:l,c,normal:new N,materialIndex:0};Oi.getNormal(Ko,Jo,jo,u.normal),h.face=u,h.barycoord=f}return h}class Aa extends rn{constructor(e=null,t=1,n=1,i,s,r,o,a,l=1003,c=1003,h,f){super(null,r,o,a,l,c,i,s,h,f);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class da extends vi{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var tr=new Dt,Wu=new Dt,ra=[],Xu=new zi,Gm=new Dt,zr=new Vt,Gr=new Ns;class Ea extends Vt{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new da(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Gm)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new zi;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Xu.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(Xu)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ns;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Gr.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),e.ray.intersectsSphere(Gr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,tr),Wu.multiplyMatrices(n,tr),zr.matrixWorld=Wu,zr.raycast(e,ra);for(let r=0,o=ra.length;r<o;r++){let a=ra[r];a.instanceId=s,a.object=this,t.push(a)}ra.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new da(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Aa(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Ts=new Ns,Vm=new Ie(0.5,0.5),oa=new N;class As{constructor(e=new Yn,t=new Yn,n=new Yn,i=new Yn,s=new Yn,r=new Yn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],g=s[8],_=s[9],S=s[10],p=s[11],m=s[12],M=s[13],R=s[14],w=s[15];if(i[0].setComponents(l-r,u-c,p-g,w-m).normalize(),i[1].setComponents(l+r,u+c,p+g,w+m).normalize(),i[2].setComponents(l+o,u+h,p+_,w+M).normalize(),i[3].setComponents(l-o,u-h,p-_,w-M).normalize(),n)i[4].setComponents(a,f,S,R).normalize(),i[5].setComponents(l-a,u-f,p-S,w-R).normalize();else if(i[4].setComponents(l-a,u-f,p-S,w-R).normalize(),t===2000)i[5].setComponents(l+a,u+f,p+S,w+R).normalize();else if(t===2001)i[5].setComponents(a,f,S,R).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=Vm.distanceTo(e.center);return Ts.radius=0.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(oa.x=i.normal.x>0?e.max.x:e.min.x,oa.y=i.normal.y>0?e.max.y:e.min.y,oa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var qu=new Dt;class Ra{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(qu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new As;n[i].setFromProjectionMatrix(qu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new As;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Ra().copy(this)}}class Ca extends rn{constructor(e=[],t=301,n,i,s,r,o,a,l,c){super(e,t,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pa extends rn{constructor(e,t,n,i,s,r,o,a,l){super(e,t,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class os extends rn{constructor(e,t,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ia extends os{constructor(e,t=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,o,a,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Da extends rn{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Jn extends Cn{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],f=0,u=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2));function g(_,S,p,m,M,R,w,E,A,d,x){let T=R/A,D=w/d,P=R/2,k=w/2,F=E/2,z=A+1,V=d+1,Q=0,G=0,K=new N;for(let W=0;W<V;W++){let ee=W*D-k;for(let ye=0;ye<z;ye++){let B=ye*T-P;K[_]=B*m,K[S]=ee*M,K[p]=F,l.push(K.x,K.y,K.z),K[_]=0,K[S]=0,K[p]=E>0?1:-1,c.push(K.x,K.y,K.z),h.push(ye/A),h.push(1-W/d),Q+=1}}for(let W=0;W<d;W++)for(let ee=0;ee<A;ee++){let ye=f+ee+z*W,B=f+ee+z*(W+1),L=f+(ee+1)+z*(W+1),J=f+(ee+1)+z*W;a.push(ye,B,J),a.push(B,L,J),G+=6}o.addGroup(u,G,x),u+=G,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Na extends Cn{constructor(e=1,t=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],o=[],a=[],l=[],c=t/2,h=Math.PI/2*e,f=t,u=2*h+f,g=n*2+s,_=i+1,S=new N,p=new N;for(let m=0;m<=g;m++){let M=0,R=0,w=0,E=0;if(m<=n){let x=m/n,T=x*Math.PI/2;R=-c-e*Math.cos(T),w=e*Math.sin(T),E=-e*Math.cos(T),M=x*h}else if(m<=n+s){let x=(m-n)/s;R=-c+x*t,w=e,E=0,M=h+x*f}else{let x=(m-n-s)/n,T=x*Math.PI/2;R=c+e*Math.sin(T),w=e*Math.cos(T),E=e*Math.sin(T),M=h+f+x*h}let A=Math.max(0,Math.min(1,M/u)),d=0;if(m===0)d=-0.5/i;else if(m===g)d=0.5/i;for(let x=0;x<=i;x++){let T=x/i,D=T*Math.PI*2,P=Math.sin(D),k=Math.cos(D);p.x=-w*k,p.y=R,p.z=w*P,o.push(p.x,p.y,p.z),S.set(-w*k,E,w*P),S.normalize(),a.push(S.x,S.y,S.z),l.push(T+d,A)}if(m>0){let x=(m-1)*_;for(let T=0;T<i;T++){let D=x+T,P=x+T+1,k=m*_+T,F=m*_+T+1;r.push(D,P,k),r.push(P,F,k)}}}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Na(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class as extends Cn{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],f=[],u=[],g=0,_=[],S=n/2,p=0;if(m(),r===!1){if(e>0)M(!0);if(t>0)M(!1)}this.setIndex(c),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(u,2));function m(){let R=new N,w=new N,E=0,A=(t-e)/n;for(let d=0;d<=s;d++){let x=[],T=d/s,D=T*(t-e)+e;for(let P=0;P<=i;P++){let k=P/i,F=k*a+o,z=Math.sin(F),V=Math.cos(F);w.x=D*z,w.y=-T*n+S,w.z=D*V,h.push(w.x,w.y,w.z),R.set(z,A,V).normalize(),f.push(R.x,R.y,R.z),u.push(k,1-T),x.push(g++)}_.push(x)}for(let d=0;d<i;d++)for(let x=0;x<s;x++){let T=_[x][d],D=_[x+1][d],P=_[x+1][d+1],k=_[x][d+1];if(e>0||x!==0)c.push(T,D,k),E+=3;if(t>0||x!==s-1)c.push(D,P,k),E+=3}l.addGroup(p,E,0),p+=E}function M(R){let w=g,E=new Ie,A=new N,d=0,x=R===!0?e:t,T=R===!0?1:-1;for(let P=1;P<=i;P++)h.push(0,S*T,0),f.push(0,T,0),u.push(0.5,0.5),g++;let D=g;for(let P=0;P<=i;P++){let F=P/i*a+o,z=Math.cos(F),V=Math.sin(F);A.x=x*V,A.y=S*T,A.z=x*z,h.push(A.x,A.y,A.z),f.push(0,T,0),E.x=z*0.5+0.5,E.y=V*0.5*T+0.5,u.push(E.x,E.y),g++}for(let P=0;P<i;P++){let k=w+P,F=D+P;if(R===!0)c.push(F,F+1,k);else c.push(F+1,F,k);d+=3}l.addGroup(p,d,R===!0?1:2),p+=d}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],f=n[i+1]-c,u=(r-c)/f;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new Ie:new N);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],s=[],r=[],o=new N,a=new Dt;for(let u=0;u<=e;u++){let g=u/e;i[u]=this.getTangentAt(g,new N)}s[0]=new N,r[0]=new N;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(f<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ct(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,g))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(ct(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0)u=-u;for(let g=1;g<=e;g++)s[g].applyMatrix4(a.makeRotationAxis(i[g],u*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class La extends ui{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new Ie){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=a-this.aX,u=l-this.aY;a=f*c-u*h+this.aX,l=f*h+u*c+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class sh extends La{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function rh(){let e=0,t=0,n=0,i=0;function s(r,o,a,l){e=r,t=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,g=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,g*=h,s(o,a,u,g)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var Yu=new N,$u=new N,Xl=new rh,ql=new rh,Yl=new rh;class ls extends ui{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else $u.subVectors(i[0],i[1]).add(i[0]),l=$u;let h=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else Yu.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Yu;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,g=Math.pow(l.distanceToSquared(h),u),_=Math.pow(h.distanceToSquared(f),u),S=Math.pow(f.distanceToSquared(c),u);if(_<0.0001)_=1;if(g<0.0001)g=_;if(S<0.0001)S=_;Xl.initNonuniformCatmullRom(l.x,h.x,f.x,c.x,g,_,S),ql.initNonuniformCatmullRom(l.y,h.y,f.y,c.y,g,_,S),Yl.initNonuniformCatmullRom(l.z,h.z,f.z,c.z,g,_,S)}else if(this.curveType==="catmullrom")Xl.initCatmullRom(l.x,h.x,f.x,c.x,this.tension),ql.initCatmullRom(l.y,h.y,f.y,c.y,this.tension),Yl.initCatmullRom(l.z,h.z,f.z,c.z,this.tension);return n.set(Xl.calc(a),ql.calc(a),Yl.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zu(e,t,n,i,s){let r=(i-t)*0.5,o=(s-n)*0.5,a=e*e,l=e*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*e+n}function Hm(e,t){let n=1-e;return n*n*t}function Wm(e,t){return 2*(1-e)*e*t}function Xm(e,t){return e*e*t}function Wr(e,t,n,i){return Hm(e,t)+Wm(e,n)+Xm(e,i)}function qm(e,t){let n=1-e;return n*n*n*t}function Ym(e,t){let n=1-e;return 3*n*n*e*t}function $m(e,t){return 3*(1-e)*e*e*t}function Zm(e,t){return e*e*e*t}function Xr(e,t,n,i,s){return qm(e,t)+Ym(e,n)+$m(e,i)+Zm(e,s)}class oh extends ui{constructor(e=new Ie,t=new Ie,n=new Ie,i=new Ie){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ie){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Xr(e,i.x,s.x,r.x,o.x),Xr(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ah extends ui{constructor(e=new N,t=new N,n=new N,i=new N){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Xr(e,i.x,s.x,r.x,o.x),Xr(e,i.y,s.y,r.y,o.y),Xr(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lh extends ui{constructor(e=new Ie,t=new Ie){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ch extends ui{constructor(e=new N,t=new N){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hh extends ui{constructor(e=new Ie,t=new Ie,n=new Ie){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Wr(e,i.x,s.x,r.x),Wr(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ua extends ui{constructor(e=new N,t=new N,n=new N){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Wr(e,i.x,s.x,r.x),Wr(e,i.y,s.y,r.y),Wr(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uh extends ui{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Zu(o,a.x,l.x,c.x,h.x),Zu(o,a.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ie().fromArray(i))}return this}}var Km=Object.freeze({__proto__:null,ArcCurve:sh,CatmullRomCurve3:ls,CubicBezierCurve:oh,CubicBezierCurve3:ah,EllipseCurve:La,LineCurve:lh,LineCurve3:ch,QuadraticBezierCurve:hh,QuadraticBezierCurve3:Ua,SplineCurve:uh});class Bn extends Cn{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=e/o,f=t/a,u=[],g=[],_=[],S=[];for(let p=0;p<c;p++){let m=p*f-r;for(let M=0;M<l;M++){let R=M*h-s;g.push(R,-m,0),_.push(0,0,1),S.push(M/o),S.push(1-p/a)}}for(let p=0;p<a;p++)for(let m=0;m<o;m++){let M=m+l*p,R=m+l*(p+1),w=m+1+l*(p+1),E=m+1+l*p;u.push(M,R,E),u.push(R,w,E)}this.setIndex(u),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class kn extends Cn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new N,f=new N,u=[],g=[],_=[],S=[];for(let p=0;p<=n;p++){let m=[],M=p/n,R=r+M*o,w=e*Math.cos(R),E=Math.sqrt(e*e-w*w),A=0;if(p===0&&r===0)A=0.5/t;else if(p===n&&a===Math.PI)A=-0.5/t;for(let d=0;d<=t;d++){let x=d/t,T=i+x*s;h.x=-E*Math.cos(T),h.y=w,h.z=E*Math.sin(T),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),S.push(x+A,1-M),m.push(l++)}c.push(m)}for(let p=0;p<n;p++)for(let m=0;m<t;m++){let M=c[p][m+1],R=c[p][m],w=c[p+1][m],E=c[p+1][m+1];if(p!==0||r>0)u.push(M,R,E);if(p!==n-1||a<Math.PI)u.push(R,w,E)}this.setIndex(u),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class di extends Cn{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],f=new N,u=new N,g=new N;for(let _=0;_<=n;_++){let S=r+_/n*o;for(let p=0;p<=i;p++){let m=p/i*s;u.x=(e+t*Math.cos(S))*Math.cos(m),u.y=(e+t*Math.cos(S))*Math.sin(m),u.z=t*Math.sin(S),l.push(u.x,u.y,u.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),g.subVectors(u,f).normalize(),c.push(g.x,g.y,g.z),h.push(p/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let S=1;S<=i;S++){let p=(i+1)*_+S-1,m=(i+1)*(_-1)+S-1,M=(i+1)*(_-1)+S,R=(i+1)*_+S;a.push(p,m,R),a.push(m,M,R)}this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class cs extends Cn{constructor(e=new Ua(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new N,a=new N,l=new Ie,c=new N,h=[],f=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(u,2));function _(){for(let M=0;M<t;M++)S(M);S(s===!1?t:0),m(),p()}function S(M){c=e.getPointAt(M/t,c);let R=r.normals[M],w=r.binormals[M];for(let E=0;E<=i;E++){let A=E/i*Math.PI*2,d=Math.sin(A),x=-Math.cos(A);a.x=x*R.x+d*w.x,a.y=x*R.y+d*w.y,a.z=x*R.z+d*w.z,a.normalize(),f.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let R=1;R<=i;R++){let w=(i+1)*(M-1)+(R-1),E=(i+1)*M+(R-1),A=(i+1)*M+R,d=(i+1)*(M-1)+R;g.push(w,E,d),g.push(E,A,d)}}function m(){for(let M=0;M<=t;M++)for(let R=0;R<=i;R++)l.x=M/t,l.y=R/i,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new cs(new Km[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ls(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Ku(s))if(s.isRenderTargetTexture)et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Ku(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function bn(e){let t={};for(let n=0;n<e.length;n++){let i=Ls(e[n]);for(let s in i)t[s]=i[s]}return t}function Ku(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Jm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function dh(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return bt.workingColorSpace}var af={clone:Ls,merge:bn},jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gi extends rs{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=Jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ut().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new zt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new st().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Dt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class fh extends Gi{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Us extends rs{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Oa extends rs{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ph extends rs{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mh extends rs{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function nr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function aa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Os{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class gh extends Os{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*n-t;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(i-t),_=g*g,S=_*g,p=-f*S+2*f*_-f*g,m=(1+f)*S+(-1.5-2*f)*_+(-0.5+f)*g+1,M=(-1-u)*S+(1.5+u)*_+0.5*g,R=u*S-u*_;for(let w=0;w!==o;++w)s[w]=p*r[c+w]+m*r[l+w]+M*r[a+w]+R*r[h+w];return s}}class _h extends Os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),h=1-c;for(let f=0;f!==o;++f)s[f]=r[l+f]*h+r[a+f]*c;return s}}class xh extends Os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class bh extends Os{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let g=(n-t)/(i-t),_=1-g;for(let S=0;S!==o;++S)s[S]=r[l+S]*_+r[a+S]*g;return s}let f=o*2,u=e-1;for(let g=0;g!==o;++g){let _=r[l+g],S=r[a+g],p=u*f+g*2,m=h[p],M=h[p+1],R=e*f+g*2,w=c[R],E=c[R+1],A=tg(n,t,m,w,i);s[g]=lf(A,_,M,E,S)}return s}}function lf(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function eg(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function tg(e,t,n,i,s){let r=(e-t)/(s-t);for(let o=0;o<8;o++){let a=lf(r,t,n,i,s)-e;if(Math.abs(a)<0.0000000001)break;let l=eg(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class jn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nr(t,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nr(e.times,Array),values:nr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(aa(e.settings))n.settings={inTangents:nr(e.settings.inTangents,Array),outTangents:nr(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bh(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(aa(this.settings))Ju(this.settings.inTangents,e),Ju(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(aa(this.settings))ju(this.settings.inTangents,e),ju(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)tt("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)tt("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){tt("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){tt("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0){if(am(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){tt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(!i){let h=o*n,f=h-n,u=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[u+g]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let h=o*n,f=r*n;for(let u=0;u!==n;++u)t[f+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,aa(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Ju(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function ju(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=2301;class Fs extends jn{constructor(e,t,n){super(e,t,n)}}Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=2300;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;class yh extends jn{constructor(e,t,n,i){super(e,t,n,i)}}yh.prototype.ValueTypeName="color";class vh extends jn{constructor(e,t,n,i){super(e,t,n,i)}}vh.prototype.ValueTypeName="number";class Sh extends Os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)Tn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Fa extends jn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Sh(this.times,this.values,this.getValueSize(),e)}}Fa.prototype.ValueTypeName="quaternion";Fa.prototype.InterpolantFactoryMethodSmooth=void 0;class Bs extends jn{constructor(e,t,n){super(e,t,n)}}Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=2300;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;class Mh extends jn{constructor(e,t,n,i){super(e,t,n,i)}}Mh.prototype.ValueTypeName="vector";var ua={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;if(Qu(e))return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;if(Qu(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Qu(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}class wh{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,f=l.length;h<f;h+=2){let u=l[h],g=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var cf=new wh;class io{constructor(e){if(this.manager=e!==void 0?e:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}io.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=new WeakMap;class Th extends io{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=ua.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let h=ir.get(r);if(h===void 0)h=[],ir.set(r,h);h.push({onLoad:t,onError:i})}return r}let o=ar("img");function a(){if(c(),t)t(this);let h=ir.get(this)||[];for(let f=0;f<h.length;f++){let u=h[f];if(u.onLoad)u.onLoad(this)}ir.delete(this),s.manager.itemEnd(e)}function l(h){if(c(),i)i(h);ua.remove(`image:${e}`);let f=ir.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];if(g.onError)g.onError(h)}ir.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){o.removeEventListener("load",a,!1),o.removeEventListener("error",l,!1)}if(o.addEventListener("load",a,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)o.crossOrigin=this.crossOrigin}return ua.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Ah extends io{constructor(e){super(e)}load(e,t,n,i){let s=new rn,r=new Th(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){if(s.image=o,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Ba extends wn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var $l=new Dt,ed=new N,td=new N;class ka{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(ed),td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(td),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){$l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($l,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);t.multiply($l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var la=new N,ca=new Tn,bi=new N;class za extends wn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(la,ca,bi),bi.x===1&&bi.y===1&&bi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(la,ca,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(la,ca,bi),bi.x===1&&bi.y===1&&bi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(la,ca,bi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var es=new N,nd=new Ie,id=new Ie;class _n extends za{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vr*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(Vr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,nd,id),t.subVectors(id,nd)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vr*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class hf extends ka{constructor(){super(new _n(90,1,0.5,500));this.isPointLightShadow=!0}}class Ga extends Ba{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new hf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Va extends za{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class uf extends ka{constructor(){super(new Va(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ha extends Ba{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new uf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var sr=-90,rr=1;class so extends wn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _n(sr,rr,e,t);i.layers=this.layers,this.add(i);let s=new _n(sr,rr,e,t);s.layers=this.layers,this.add(s);let r=new _n(sr,rr,e,t);r.layers=this.layers,this.add(r);let o=new _n(sr,rr,e,t);o.layers=this.layers,this.add(o);let a=new _n(sr,rr,e,t);a.layers=this.layers,this.add(a);let l=new _n(sr,rr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;if(e.isWebGLRenderer===!0)S=e.state.buffers.depth.getReversed();else S=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,3,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,4,i),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),S&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Eh extends _n{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Rh="\\[\\]\\.:\\/",ng=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",ig="[^"+Rh.replace("\\.","")+"]",sg=/((?:WC+[\/:])*)/.source.replace("WC",Ch),rg=/(WCOD+)?/.source.replace("WCOD",ig),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),lg=new RegExp("^"+sg+rg+og+ag+"$"),cg=["material","materials","bones","map"],ha=["__proto__","constructor","prototype"];class df{constructor(e,t,n){let i=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class It{constructor(e,t,n){this.path=t,this.parsedPath=n||It.parseTrackName(t),this.node=It.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new It(e,t,n);else return new It.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ng,"")}static parseTrackName(e){let t=lg.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(cg.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=It.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(ha.includes(n)||ha.includes(t.objectIndex)||ha.includes(i)||ha.includes(s)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}It.Composite=df;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lv=new Float32Array(1);class ro{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ct(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(ct(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class ff{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}class Wa extends Ti{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function Ph(e,t,n,i){let s=hg(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function hg(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)et("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Uf(){let e=null,t=!1,n=null,i=null;function s(r,o){i=e.requestAnimationFrame(s),n(r,o)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function ug(e){let t=new WeakMap;function n(l,c){let{array:h,usage:f}=l,u=h.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=e.HALF_FLOAT;else if(h instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=e.SHORT;else if(h instanceof Uint32Array)_=e.UNSIGNED_INT;else if(h instanceof Int32Array)_=e.INT;else if(h instanceof Int8Array)_=e.BYTE;else if(h instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:f,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,f);else{u.sort(s);let g=0;for(let _=1;_<u.length;_++){let S=u[g],p=u[_];if(p.start<=S.start+S.count+1)S.count=Math.max(S.count,p.start+p.count-S.start);else++g,u[g]=p}u.length=g+1;for(let _=0,S=u.length;_<S;_++){let p=u[_];e.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let f=t.get(l);if(!f||f.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fg=`#ifdef USE_ALPHAHASH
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
#endif`,pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_g=`#ifdef USE_ALPHATEST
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
#endif`,bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yg=`#ifdef USE_BATCHING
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
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ag=`#ifdef USE_BUMPMAP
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ug=`#define PI 3.141592653589793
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
} // validated`,Og=`vec3 transformedNormal = objectNormal;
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
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jg=`#ifdef USE_GRADIENTMAP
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
}`,Qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i0=`#ifdef USE_ANISOTROPY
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
#endif`,s0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,c0=`uniform sampler2D dfgLUT;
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
}`,h0=`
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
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
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,t_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d_=`uniform sampler2D t2D;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform float backgroundBlurriness;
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`#include <common>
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
}`,b_=`#define DISTANCE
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
}`,y_=`#define DISTANCE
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`uniform float scale;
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 diffuse;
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
}`,E_=`#define LAMBERT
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
}`,R_=`#define LAMBERT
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
}`,C_=`#define MATCAP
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
}`,P_=`#define MATCAP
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
}`,I_=`#define NORMAL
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
}`,D_=`#define NORMAL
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
}`,N_=`#define PHONG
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
}`,L_=`#define PHONG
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
}`,U_=`#define STANDARD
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
}`,O_=`#define STANDARD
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
}`,F_=`#define TOON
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
}`,B_=`#define TOON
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
}`,k_=`uniform float size;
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
}`,z_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,V_=`uniform vec3 color;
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
}`,H_=`uniform float rotation;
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
}`,W_=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:dg,alphahash_pars_fragment:fg,alphamap_fragment:pg,alphamap_pars_fragment:mg,alphatest_fragment:gg,alphatest_pars_fragment:_g,aomap_fragment:xg,aomap_pars_fragment:bg,batching_pars_vertex:yg,batching_vertex:vg,begin_vertex:Sg,beginnormal_vertex:Mg,bsdfs:wg,iridescence_fragment:Tg,bumpmap_pars_fragment:Ag,clipping_planes_fragment:Eg,clipping_planes_pars_fragment:Rg,clipping_planes_pars_vertex:Cg,clipping_planes_vertex:Pg,color_fragment:Ig,color_pars_fragment:Dg,color_pars_vertex:Ng,color_vertex:Lg,common:Ug,defaultnormal_vertex:Og,displacementmap_pars_vertex:Fg,displacementmap_vertex:Bg,emissivemap_fragment:kg,emissivemap_pars_fragment:zg,colorspace_fragment:Gg,colorspace_pars_fragment:Vg,envmap_fragment:Hg,envmap_common_pars_fragment:Wg,envmap_pars_fragment:Xg,envmap_pars_vertex:qg,envmap_physical_pars_fragment:i0,envmap_vertex:Yg,fog_vertex:$g,fog_pars_vertex:Zg,fog_fragment:Kg,fog_pars_fragment:Jg,gradientmap_pars_fragment:jg,lightmap_pars_fragment:Qg,lights_lambert_fragment:e0,lights_lambert_pars_fragment:t0,lights_pars_begin:n0,lights_toon_fragment:s0,lights_toon_pars_fragment:r0,lights_phong_fragment:o0,lights_phong_pars_fragment:a0,lights_physical_fragment:l0,lights_physical_pars_fragment:c0,lights_fragment_begin:h0,lights_fragment_maps:u0,lights_fragment_end:d0,lightprobes_pars_fragment:f0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:_0,map_fragment:x0,map_pars_fragment:b0,map_particle_fragment:y0,map_particle_pars_fragment:v0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:M0,morphinstance_vertex:w0,morphcolor_vertex:T0,morphnormal_vertex:A0,morphtarget_pars_vertex:E0,morphtarget_vertex:R0,normal_fragment_begin:C0,normal_fragment_maps:P0,normal_pars_fragment:I0,normal_pars_vertex:D0,normal_vertex:N0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:B0,opaque_fragment:k0,packing:z0,premultiplied_alpha_fragment:G0,project_vertex:V0,dithering_fragment:H0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:$0,shadowmap_vertex:Z0,shadowmask_pars_fragment:K0,skinbase_vertex:J0,skinning_pars_vertex:j0,skinning_vertex:Q0,skinnormal_vertex:e_,specularmap_fragment:t_,specularmap_pars_fragment:n_,tonemapping_fragment:i_,tonemapping_pars_fragment:s_,transmission_fragment:r_,transmission_pars_fragment:o_,uv_pars_fragment:a_,uv_pars_vertex:l_,uv_vertex:c_,worldpos_vertex:h_,background_vert:u_,background_frag:d_,backgroundCube_vert:f_,backgroundCube_frag:p_,cube_vert:m_,cube_frag:g_,depth_vert:__,depth_frag:x_,distance_vert:b_,distance_frag:y_,equirect_vert:v_,equirect_frag:S_,linedashed_vert:M_,linedashed_frag:w_,meshbasic_vert:T_,meshbasic_frag:A_,meshlambert_vert:E_,meshlambert_frag:R_,meshmatcap_vert:C_,meshmatcap_frag:P_,meshnormal_vert:I_,meshnormal_frag:D_,meshphong_vert:N_,meshphong_frag:L_,meshphysical_vert:U_,meshphysical_frag:O_,meshtoon_vert:F_,meshtoon_frag:B_,points_vert:k_,points_frag:z_,shadow_vert:G_,shadow_frag:V_,sprite_vert:H_,sprite_frag:W_};class $a extends Kn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ca(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Jn(5,5,5),s=new Gi({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Es});s.uniforms.tEquirect.value=t;let r=new Vt(i,s),o=t.minFilter;if(t.minFilter===fr)t.minFilter=Zn;return new so(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Lh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new so(1,10,null),this._boxMesh=new Vt(new Jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Rs||e.mapping===is){if(this._cubemapMaterial===null)this._cubemapMaterial=mf(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=pf(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=mf(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=pf(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ya(e,t,n){return new $a(e,{minFilter:fr,generateMipmaps:t,type:wi,colorSpace:Wc,depthBuffer:n})}function _r(e,t,n){return new Gi({name:e,uniforms:t,vertexShader:dt.cube_vert,fragmentShader:n,side:xn,blending:Es,depthTest:!1,depthWrite:!1})}function pf(e){return _r(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mf(e){return _r(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var X_=256,gf=256,q_=512;class Of{constructor(e){this._cubeMapGenerator=new Lh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Qr(6/s),16),X_),o=Math.min(2*r,gf),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Ya(r,!1,!1),n.texture.minFilter=Zn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=Y_();let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-0.5/(c*c),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Rs||e.mapping===is?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Qr(i),gf),q_);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Ya(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Y_(){return _r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Ie(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ei={basic:{uniforms:bn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:bn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:bn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:bn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:bn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new ut(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:bn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:bn([Ae.points,Ae.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:bn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:bn([Ae.common,Ae.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:bn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:bn([Ae.sprite,Ae.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:bn([Ae.common,Ae.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:bn([Ae.lights,Ae.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Ei.physical={uniforms:bn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Xa={r:0,b:0,g:0},$_=new Dt,Ff=new st;Ff.set(-1,0,0,0,1,0,0,0,1);function Z_(e,t,n,i,s,r){let o=new ut(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,g=new WeakMap,_=null;function S(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let d=A.mapping;if((d===Rs||d===is||d===Zr||d===Kr)&&E.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=p(E);else A=t.get(A)}return A}function p(E){let A=E.background,d=g.get(E);if(d===void 0)d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(E,d);let x=E.backgroundBlurriness;if(d.texture!==A||d.version!==A.pmremVersion||d.blurriness!==x){let T=A.image;if(!(T&&(A.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;if(_===null)_=new Of(e);if(d.renderTarget=_.fromTexture(A,x,d.renderTarget),d.texture!==A){if(d.texture!==null)d.texture.removeEventListener("dispose",d.onTextureDispose);A.addEventListener("dispose",d.onTextureDispose),d.texture=A}d.version=A.pmremVersion,d.blurriness=x}return d.renderTarget.texture}function m(E){let A=!1,d=S(E);if(d===null)R(o,a);else if(d&&d.isColor)R(d,1),A=!0;let x=e.xr.getEnvironmentBlendMode();if(x==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(x==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||A)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function M(E,A){let d=S(A);if(d&&d.isCubeTexture){if(c===void 0)c=new Vt(new Jn(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:Ls(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,T,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($_.makeRotationFromEuler(A.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Ff);if(c.material.toneMapped=bt.getTransfer(d.colorSpace)!==Ot,h!==d||f!==d.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=d,f=d.version,u=e.toneMapping;c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)}else if(d&&d.isTexture){if(l===void 0)l=new Vt(new Bn(2,2),new Gi({name:"BackgroundMaterial",uniforms:Ls(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=bt.getTransfer(d.colorSpace)!==Ot,d.matrixAutoUpdate===!0)d.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(d.matrix),h!==d||f!==d.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=d,f=d.version,u=e.toneMapping;l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)}}function R(E,A){E.getRGB(Xa,dh(e)),n.buffers.color.setClear(Xa.r,Xa.g,Xa.b,A,r)}function w(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return o},setClearColor:function(E,A=1){o.set(E),a=A,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,R(o,a)},render:m,addToRenderList:M,dispose:w}}function K_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(P,k,F,z,V){let Q=!1,G=f(P,z,F,k);if(r!==G)r=G,c(r.object);if(Q=g(P,z,F,V),Q)_(P,z,F,V);if(V!==null)t.update(V,e.ELEMENT_ARRAY_BUFFER);if(Q||o){if(o=!1,w(P,k,F,z),V!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer)}}function l(){return e.createVertexArray()}function c(P){return e.bindVertexArray(P)}function h(P){return e.deleteVertexArray(P)}function f(P,k,F,z){let V=z.wireframe===!0,Q=i[k.id];if(Q===void 0)Q={},i[k.id]=Q;let G=P.isInstancedMesh===!0?P.id:0,K=Q[G];if(K===void 0)K={},Q[G]=K;let W=K[F.id];if(W===void 0)W={},K[F.id]=W;let ee=W[V];if(ee===void 0)ee=u(l()),W[V]=ee;return ee}function u(P){let k=[],F=[],z=[];for(let V=0;V<n;V++)k[V]=0,F[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:z,object:P,attributes:{},index:null}}function g(P,k,F,z){let V=r.attributes,Q=k.attributes,G=0,K=F.getAttributes();for(let W in K)if(K[W].location>=0){let ye=V[W],B=Q[W];if(B===void 0){if(W==="instanceMatrix"&&P.instanceMatrix)B=P.instanceMatrix;if(W==="instanceColor"&&P.instanceColor)B=P.instanceColor}if(ye===void 0)return!0;if(ye.attribute!==B)return!0;if(B&&ye.data!==B.data)return!0;G++}if(r.attributesNum!==G)return!0;if(r.index!==z)return!0;return!1}function _(P,k,F,z){let V={},Q=k.attributes,G=0,K=F.getAttributes();for(let W in K)if(K[W].location>=0){let ye=Q[W];if(ye===void 0){if(W==="instanceMatrix"&&P.instanceMatrix)ye=P.instanceMatrix;if(W==="instanceColor"&&P.instanceColor)ye=P.instanceColor}let B={};if(B.attribute=ye,ye&&ye.data)B.data=ye.data;V[W]=B,G++}r.attributes=V,r.attributesNum=G,r.index=z}function S(){let P=r.newAttributes;for(let k=0,F=P.length;k<F;k++)P[k]=0}function p(P){m(P,0)}function m(P,k){let F=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;if(F[P]=1,z[P]===0)e.enableVertexAttribArray(P),z[P]=1;if(V[P]!==k)e.vertexAttribDivisor(P,k),V[P]=k}function M(){let P=r.newAttributes,k=r.enabledAttributes;for(let F=0,z=k.length;F<z;F++)if(k[F]!==P[F])e.disableVertexAttribArray(F),k[F]=0}function R(P,k,F,z,V,Q,G){if(G===!0)e.vertexAttribIPointer(P,k,F,V,Q);else e.vertexAttribPointer(P,k,F,z,V,Q)}function w(P,k,F,z){S();let V=z.attributes,Q=F.getAttributes(),G=k.defaultAttributeValues;for(let K in Q){let W=Q[K];if(W.location>=0){let ee=V[K];if(ee===void 0){if(K==="instanceMatrix"&&P.instanceMatrix)ee=P.instanceMatrix;if(K==="instanceColor"&&P.instanceColor)ee=P.instanceColor}if(ee!==void 0){let ye=ee.normalized,B=ee.itemSize,L=t.get(ee);if(L===void 0)continue;let{buffer:J,type:O,bytesPerElement:H}=L,j=O===e.INT||O===e.UNSIGNED_INT||ee.gpuType===ac;if(ee.isInterleavedBufferAttribute){let se=ee.data,ue=se.isInterleavedBuffer===!0?se.stride:se.itemSize,pe=ee.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let de=0;de<W.locationSize;de++)m(W.location+de,se.meshPerAttribute);if(P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=se.meshPerAttribute*se.count}else for(let de=0;de<W.locationSize;de++)p(W.location+de);e.bindBuffer(e.ARRAY_BUFFER,J);for(let de=0;de<W.locationSize;de++)R(W.location+de,B/W.locationSize,O,ye,ue*H,(pe+B/W.locationSize*de)*H,j)}else{if(ee.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)m(W.location+se,ee.meshPerAttribute);if(P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=ee.meshPerAttribute*ee.count}else for(let se=0;se<W.locationSize;se++)p(W.location+se);e.bindBuffer(e.ARRAY_BUFFER,J);for(let se=0;se<W.locationSize;se++)R(W.location+se,B/W.locationSize,O,ye,B*H,B/W.locationSize*se*H,j)}}else if(G!==void 0){let ye=G[K];if(ye!==void 0)switch(ye.length){case 2:e.vertexAttrib2fv(W.location,ye);break;case 3:e.vertexAttrib3fv(W.location,ye);break;case 4:e.vertexAttrib4fv(W.location,ye);break;default:e.vertexAttrib1fv(W.location,ye)}}}}M()}function E(){T();for(let P in i){let k=i[P];for(let F in k){let z=k[F];for(let V in z){let Q=z[V];for(let G in Q)h(Q[G].object),delete Q[G];delete z[V]}}delete i[P]}}function A(P){if(i[P.id]===void 0)return;let k=i[P.id];for(let F in k){let z=k[F];for(let V in z){let Q=z[V];for(let G in Q)h(Q[G].object),delete Q[G];delete z[V]}}delete i[P.id]}function d(P){for(let k in i){let F=i[k];for(let z in F){let V=F[z];if(V[P.id]===void 0)continue;let Q=V[P.id];for(let G in Q)h(Q[G].object),delete Q[G];delete V[P.id]}}}function x(P){for(let k in i){let F=i[k],z=P.isInstancedMesh===!0?P.id:0,V=F[z];if(V===void 0)continue;for(let Q in V){let G=V[Q];for(let K in G)h(G[K].object),delete G[K];delete V[Q]}if(delete F[z],Object.keys(F).length===0)delete i[k]}}function T(){if(D(),o=!0,r===s)return;r=s,c(r.object)}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:D,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:d,initAttributes:S,enableAttribute:p,disableUnusedAttributes:M}}function J_(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function j_(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){if(d!==Bi&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(d){let x=d===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(d!==ci&&d!==Mi&&!x&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(d){if(d==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";d="mediump"}if(d==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)et("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&f===!1;if(n.reversedDepthBuffer===!0&&f===!1)et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&f===!0)et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),R=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:w,maxSamples:E,samples:A}}function Q_(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Yn,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let g=f.length!==0||u||i!==0||s;return s=u,i=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=h(f,u,0)},this.setState=function(f,u,g){let{clippingPlanes:_,clipIntersection:S,clipShadows:p}=f,m=e.get(f);if(!s||_===null||_.length===0||r&&!p)if(r)h(null);else c();else{let M=r?0:i,R=M*4,w=m.clippingState||null;l.value=w,w=h(_,u,R,g);for(let E=0;E!==R;++E)w[E]=n[E];m.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(f,u,g,_){let S=f!==null?f.length:0,p=null;if(S!==0){if(p=l.value,_!==!0||p===null){let m=g+S*4,M=u.matrixWorldInverse;if(a.getNormalMatrix(M),p===null||p.length<m)p=new Float32Array(m);for(let R=0,w=g;R!==S;++R,w+=4)o.copy(f[R]).applyMatrix4(M,a),o.normal.toArray(p,w),p[w+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,p}}var _f=256,ex=3,tx=20,Bf=256,kf=16,nx=3,ix=new N,sx=new ut;class gr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:o=ix}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:f,autoClearDepth:u,autoClearStencil:g}=a,_=e.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null)e.background=a.getClearColor(sx);let S=new so(n,i,c);if(S.position.copy(o),S.update(a,e),a.autoClear=h,a.autoClearColor=f,a.autoClearDepth=u,a.autoClearStencil=g,e.background=_,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_f,Qr(e))}_fromTexture(e,t){if(e.mapping===Rs||e.mapping===is)this._setSize(e.image.length===0?_f:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ya(e,!1,!1),n=Math.log2(e)-ex;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Ya(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=rx(),this._integrationMaterial=ox();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/kf);for(let r=0;r<=n;r++){let o=gr.lodToRoughness(r,n);if(r>n-nx)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let a=o>0?Math.log2(t)+0.5*Math.log2(6/(Bf*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=ax();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function rx(){return _r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bf}u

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
	`)}function ox(){return _r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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
	`)}function ax(){return _r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tx}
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
	`)}function lx(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,g=!1){if(u===null||u===void 0)return null;if(g)return o(u);return r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Zr||g===Kr)if(t.has(u)){let _=t.get(u).texture;return a(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let S=new $a(_.height);return S.fromEquirectangularTexture(e,u),t.set(u,S),u.addEventListener("dispose",c),a(S.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,_=g===Zr||g===Kr,S=g===Rs||g===is;if(_||S){let p=n.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m){if(i===null)i=new gr(e);return p=_?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture}else if(p!==void 0)return p.texture;else{let M=u.image;if(_&&M&&M.height>0||S&&M&&l(M)){if(i===null)i=new gr(e);return p=_?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",h),p.texture}else return null}}}return u}function a(u,g){if(g===Zr)u.mapping=Rs;else if(g===Kr)u.mapping=is;return u}function l(u){let g=0,_=6;for(let S=0;S<_;S++)if(u[S]!==void 0)g++;return g===_}function c(u){let g=u.target;g.removeEventListener("dispose",c);let _=t.get(g);if(_!==void 0)t.delete(g),_.dispose()}function h(u){let g=u.target;g.removeEventListener("dispose",h);let _=n.get(g);if(_!==void 0)n.delete(g),_.dispose()}function f(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:f}}function cx(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)yi("WebGLRenderer: "+i+" extension not supported.");return s}}}function hx(e,t,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((_)=>delete s[_]);function a(_){l(_.target)}function l(_){if(_.index!==null)t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let S=r.get(_);if(S)t.remove(S),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,S){if(s[S.id]!==void 0)return S;return S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),n.memory.geometries++,S}function h(_){let S=_.attributes;for(let p in S)t.update(S[p],e.ARRAY_BUFFER)}function f(_){let S=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let M=S!==null?S.count:p.count-1,w=new(p.count>=65535?Ta:wa)(Math.ceil(M/3)*6,1),E=w.array;if(S!==null){let d=S.array;m=S.version;for(let x=0,T=0;x<M;x+=3){let D=d[x+0],P=d[x+1],k=d[x+2];E[T++]=D,E[T++]=P,E[T++]=P,E[T++]=k,E[T++]=k,E[T++]=D}}else{m=p.version;for(let d=0,x=0;d<M;d+=3){let T=d+0,D=d+1,P=d+2;E[x++]=T,E[x++]=D,E[x++]=D,E[x++]=P,E[x++]=P,E[x++]=T}}w.version=m;let A=r.get(_);if(A)t.remove(A);r.set(_,w)}function u(_){let S=r.get(_);if(S){let p=_.index;if(p!==null){if(S.version<p.version)f(_)}}else f(_);return r.get(_)}function g(){for(let _ in s){let S=s[_].deref();if(S!==void 0)l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function ux(e,t,n){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){e.drawElements(i,u,r,f*o),n.update(u,i,1)}function c(f,u,g){if(g===0)return;e.drawElementsInstanced(i,u,r,f*o,g),n.update(u,i,g)}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,g);let S=0;for(let p=0;p<g;p++)S+=u[p];n.update(S,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function dx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function fx(e,t,n){let i=new WeakMap,s=new zt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let T=function(){d.dispose(),i.delete(a),a.removeEventListener("dispose",T)};if(u!==void 0)u.texture.dispose();let g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],R=0;if(g===!0)R=1;if(_===!0)R=2;if(S===!0)R=3;let w=a.attributes.position.count*R,E=1;if(w>t.maxTextureSize)E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize;let A=new Float32Array(w*E*4*f),d=new Sa(A,w,E,f);d.type=Mi,d.needsUpdate=!0;let x=R*4;for(let D=0;D<f;D++){let P=p[D],k=m[D],F=M[D],z=w*E*4*D;for(let V=0;V<P.count;V++){let Q=V*x;if(g===!0)s.fromBufferAttribute(P,V),A[z+Q+0]=s.x,A[z+Q+1]=s.y,A[z+Q+2]=s.z,A[z+Q+3]=0;if(_===!0)s.fromBufferAttribute(k,V),A[z+Q+4]=s.x,A[z+Q+5]=s.y,A[z+Q+6]=s.z,A[z+Q+7]=0;if(S===!0)s.fromBufferAttribute(F,V),A[z+Q+8]=s.x,A[z+Q+9]=s.y,A[z+Q+10]=s.z,A[z+Q+11]=F.itemSize===4?s.w:1}}u={count:f,texture:d,size:new Ie(w,E)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let g=0;for(let S=0;S<c.length;S++)g+=c[S];let _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function px(e,t,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let g=c.skeleton;if(r.get(g)!==h)g.update(),r.set(g,h)}return u}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var mx={[ec]:"LINEAR_TONE_MAPPING",[tc]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[$r]:"ACES_FILMIC_TONE_MAPPING",[sc]:"AGX_TONE_MAPPING",[rc]:"NEUTRAL_TONE_MAPPING",[ic]:"CUSTOM_TONE_MAPPING"};function gx(e,t,n,i,s,r){let o=new Kn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Cn;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let f=new fh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Vt(h,f),g=new Va(-1,1,1,-1,0,1),_=null,S=null,p=!1,m,M=null,R=[],w=!1,E=performance.now();this.setSize=function(A,d){if(o.setSize(A,d),a!==null)a.setSize(A,d);if(l!==null)l.setSize(A,d);for(let x=0;x<R.length;x++){let T=R[x];if(T.setSize)T.setSize(A,d)}},this.setEffects=function(A){R=A,w=R.length>0&&R[0].isRenderPass===!0;let{width:d,height:x}=o;if(R.length>0&&a===null)a=new Kn(d,x,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new Kn(d,x,{type:wi,depthBuffer:!1,stencilBuffer:!1});let T=s===!0&&R.some((D)=>D.needsDepthTexture===!0);if(T!==(o.depthTexture!==null)){if(T===!0&&c===null){if(c=new os(d,x),r===!0)c.format=ki,c.type=Cs}o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T}for(let D=0;D<R.length;D++){let P=R[D];if(P.setSize)P.setSize(d,x);if(T&&P.needsDepthTexture===!0&&P.setDepthTexture)P.setDepthTexture(c)}},this.begin=function(A,d){if(p)return!1;if(A.toneMapping===Si&&R.length===0)return!1;if(M=d,d!==null){let{width:x,height:T}=d;if(o.width!==x||o.height!==T)this.setSize(x,T)}if(w===!1)A.setRenderTarget(o);return m=A.toneMapping,A.toneMapping=Si,!0},this.hasRenderPass=function(){return w},this.end=function(A){A.toneMapping=m,p=!0;let d=performance.now(),x=(d-E)/1000;E=d;let T=o,D=a;for(let P=0;P<R.length;P++){let k=R[P];if(k.enabled===!1)continue;if(k.render(A,D,T,x),k.needsSwap!==!1)T=D,D=D===a?l:a}if(_!==A.outputColorSpace||S!==A.toneMapping){if(_=A.outputColorSpace,S=A.toneMapping,f.defines={},bt.getTransfer(_)===Ot)f.defines.SRGB_TRANSFER="";let P=mx[S];if(P)f.defines[P]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,A.setRenderTarget(M),A.render(u,g),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),f.dispose()}}var zf=new rn,Gf=new os(1,1),Vf=new Ia(1),Hf=new Sa,Wf=new ih,Xf=new Ca,xf=[],bf=[],yf=new Float32Array(16),vf=new Float32Array(9),Sf=new Float32Array(4);function xr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=xf[s];if(r===void 0)r=new Float32Array(s),xf[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Qt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function en(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Za(e,t){let n=bf[t];if(n===void 0)n=new Int32Array(t),bf[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function _x(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function xx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Qt(n,t))return;e.uniform2fv(this.addr,t),en(n,t)}}function bx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Qt(n,t))return;e.uniform3fv(this.addr,t),en(n,t)}}function yx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Qt(n,t))return;e.uniform4fv(this.addr,t),en(n,t)}}function vx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Qt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),en(n,t)}else{if(Qt(n,i))return;Sf.set(i),e.uniformMatrix2fv(this.addr,!1,Sf),en(n,i)}}function Sx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Qt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),en(n,t)}else{if(Qt(n,i))return;vf.set(i),e.uniformMatrix3fv(this.addr,!1,vf),en(n,i)}}function Mx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Qt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),en(n,t)}else{if(Qt(n,i))return;yf.set(i),e.uniformMatrix4fv(this.addr,!1,yf),en(n,i)}}function wx(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Tx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Qt(n,t))return;e.uniform2iv(this.addr,t),en(n,t)}}function Ax(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Qt(n,t))return;e.uniform3iv(this.addr,t),en(n,t)}}function Ex(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Qt(n,t))return;e.uniform4iv(this.addr,t),en(n,t)}}function Rx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Cx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Qt(n,t))return;e.uniform2uiv(this.addr,t),en(n,t)}}function Px(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Qt(n,t))return;e.uniform3uiv(this.addr,t),en(n,t)}}function Ix(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Qt(n,t))return;e.uniform4uiv(this.addr,t),en(n,t)}}function Ka(e){if(e.version===0)e.compareFunction=$c,e.needsUpdate=!0;return e}function Dx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Ka(Gf);else r=zf;n.setTexture2D(t||r,s)}function Nx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Wf,s)}function Lx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Ka(Vf);else r=Xf;n.setTextureCube(t||r,s)}function Ux(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Hf,s)}function Ox(e){switch(e){case 5126:return _x;case 35664:return xx;case 35665:return bx;case 35666:return yx;case 35674:return vx;case 35675:return Sx;case 35676:return Mx;case 5124:case 35670:return wx;case 35667:case 35671:return Tx;case 35668:case 35672:return Ax;case 35669:case 35673:return Ex;case 5125:return Rx;case 36294:return Cx;case 36295:return Px;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Ux}}function Fx(e,t){e.uniform1fv(this.addr,t)}function Bx(e,t){let n=xr(t,this.size,2);e.uniform2fv(this.addr,n)}function kx(e,t){let n=xr(t,this.size,3);e.uniform3fv(this.addr,n)}function zx(e,t){let n=xr(t,this.size,4);e.uniform4fv(this.addr,n)}function Gx(e,t){let n=xr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Vx(e,t){let n=xr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Hx(e,t){let n=xr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Wx(e,t){e.uniform1iv(this.addr,t)}function Xx(e,t){e.uniform2iv(this.addr,t)}function qx(e,t){e.uniform3iv(this.addr,t)}function Yx(e,t){e.uniform4iv(this.addr,t)}function $x(e,t){e.uniform1uiv(this.addr,t)}function Zx(e,t){e.uniform2uiv(this.addr,t)}function Kx(e,t){e.uniform3uiv(this.addr,t)}function Jx(e,t){e.uniform4uiv(this.addr,t)}function jx(e,t,n){let i=this.cache,s=t.length,r=Za(n,s);if(!Qt(i,r))e.uniform1iv(this.addr,r),en(i,r);let o;if(this.type===e.SAMPLER_2D_SHADOW)o=Ka(Gf);else o=zf;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function Qx(e,t,n){let i=this.cache,s=t.length,r=Za(n,s);if(!Qt(i,r))e.uniform1iv(this.addr,r),en(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Wf,r[o])}function eb(e,t,n){let i=this.cache,s=t.length,r=Za(n,s);if(!Qt(i,r))e.uniform1iv(this.addr,r),en(i,r);let o;if(this.type===e.SAMPLER_CUBE_SHADOW)o=Ka(Vf);else o=Xf;for(let a=0;a!==s;++a)n.setTextureCube(t[a]||o,r[a])}function tb(e,t,n){let i=this.cache,s=t.length,r=Za(n,s);if(!Qt(i,r))e.uniform1iv(this.addr,r),en(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||Hf,r[o])}function nb(e){switch(e){case 5126:return Fx;case 35664:return Bx;case 35665:return kx;case 35666:return zx;case 35674:return Gx;case 35675:return Vx;case 35676:return Hx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return qx;case 35669:case 35673:return Yx;case 5125:return $x;case 36294:return Zx;case 36295:return Kx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return eb;case 36289:case 36303:case 36311:case 36292:return tb}}class qf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ox(t.type)}}class Yf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nb(t.type)}}class $f{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var Ih=/(\w+)(\])?(\[|\.)?/g;function Mf(e,t){e.seq.push(t),e.map[t.id]=t}function ib(e,t,n){let i=e.name,s=i.length;Ih.lastIndex=0;while(!0){let r=Ih.exec(i),o=Ih.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){Mf(n,c===void 0?new qf(a,e,t):new Yf(a,e,t));break}else{let f=n.map[a];if(f===void 0)f=new $f(a),Mf(n,f);n=f}}}class lo{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);ib(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function wf(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var sb=37297,rb=0;function ob(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Tf=new st;function ab(e){bt._getMatrix(Tf,bt.workingColorSpace,e);let t=`mat3( ${Tf.elements.map((n)=>n.toFixed(4))} )`;switch(bt.getTransfer(e)){case Xc:return[t,"LinearTransferOETF"];case Ot:return[t,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Af(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+ob(e.getShaderSource(t),a)}else return r}function lb(e,t){let n=ab(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cb={[ec]:"Linear",[tc]:"Reinhard",[nc]:"Cineon",[$r]:"ACESFilmic",[sc]:"AgX",[rc]:"Neutral",[ic]:"Custom"};function hb(e,t){let n=cb[t];if(n===void 0)return et("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var qa=new N;function ub(){bt.getLuminanceCoefficients(qa);let e=qa.x.toFixed(4),t=qa.y.toFixed(4),n=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function db(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function fb(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function pb(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;if(r.type===e.FLOAT_MAT2)a=2;if(r.type===e.FLOAT_MAT3)a=3;if(r.type===e.FLOAT_MAT4)a=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function ao(e){return e!==""}function Ef(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(e){return e.replace(mb,gb)}function gb(e,t){let n=dt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nh(n)}var _b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(e){return e.replace(_b,xb)}function xb(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var bb={[qr]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function yb(e){return bb[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vb={[is]:"ENVMAP_MODE_REFRACTION"};function Sb(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return vb[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mb={[Ld]:"ENVMAP_BLENDING_MULTIPLY",[Ud]:"ENVMAP_BLENDING_MIX",[Od]:"ENVMAP_BLENDING_ADD"};function wb(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Mb[e.combine]||"ENVMAP_BLENDING_NONE"}function Tb(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=yb(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sb(n),f=wb(n),u=db(n),g=fb(r),_=s.createProgram(),S,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ao).join(`
`),S.length>0)S+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ao).join(`
`),p.length>0)p+=`
`}else S=[Pf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),p=[Pf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Si?"#define TONE_MAPPING":"",n.toneMapping!==Si?dt.tonemapping_pars_fragment:"",n.toneMapping!==Si?hb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,lb("linearToOutputTexel",n.outputColorSpace),ub(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ao).join(`
`);if(o=Nh(o),o=Ef(o,n),o=Rf(o,n),a=Nh(a),a=Ef(a,n),a=Rf(a,n),o=Cf(o),a=Cf(a),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",n.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let M=m+S+o,R=m+p+a,w=wf(s,s.VERTEX_SHADER,M),E=wf(s,s.FRAGMENT_SHADER,R);if(s.attachShader(_,w),s.attachShader(_,E),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function A(D){if(e.debug.checkShaderErrors){let P=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(w)||"",F=s.getShaderInfoLog(E)||"",z=P.trim(),V=k.trim(),Q=F.trim(),G=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,w,E);else{let W=Af(s,w,"vertex"),ee=Af(s,E,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+W+`
`+ee)}else if(z!=="")et("WebGLProgram: Program Info Log:",z);else if(V===""||Q==="")K=!1;if(K)D.diagnostics={runnable:G,programLog:z,vertexShader:{log:V,prefix:S},fragmentShader:{log:Q,prefix:p}}}s.deleteShader(w),s.deleteShader(E),d=new lo(s,_),x=pb(s,_)}let d;this.getUniforms=function(){if(d===void 0)A(this);return d};let x;this.getAttributes=function(){if(x===void 0)A(this);return x};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=s.getProgramParameter(_,sb);return T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rb++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=E,this}var Ab=0;class Zf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Kf(e),t.set(e,n);return n}}class Kf{constructor(e){this.id=Ab++,this.code=e,this.usedTimes=0}}function Eb(e){return e===Is||e===ya||e===va}function Rb(e,t,n,i,s,r){let o=new Ma,a=new Zf,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){if(l.add(d),d===0)return"uv";return`uv${d}`}function _(d,x,T,D,P,k){let F=D.fog,z=P.geometry,V=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?D.environment:null,Q=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,G=t.get(d.envMap||V,Q),K=u[d.type],W=i.precision;if(d.precision!==null){if(W=i.getMaxPrecision(d.precision),W!==d.precision)et("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead.")}let ee=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ye=ee!==void 0?ee.length:0,B=0;if(z.morphAttributes.position!==void 0)B=1;if(z.morphAttributes.normal!==void 0)B=2;if(z.morphAttributes.color!==void 0)B=3;let L,J,O,H;if(K){let Te=Ei[K];L=Te.vertexShader,J=Te.fragmentShader}else{L=d.vertexShader,J=d.fragmentShader;let Te=a.getVertexShaderStage(d),pt=a.getFragmentShaderStage(d);a.update(d,Te,pt),O=Te.id,H=pt.id}let j=e.getRenderTarget(),se=e.state.buffers.depth.getReversed(),ue=P.isInstancedMesh===!0,pe=P.isBatchedMesh===!0,de=!!d.map,Pe=!!d.matcap,Ve=!!G,Ke=Ve&&G.isPMREMTexture===!0,_t=!!d.aoMap,Ct=!!d.lightMap,Ue=!!d.bumpMap&&d.wireframe===!1,it=!!d.normalMap,St=!!d.displacementMap,Nt=!!d.emissiveMap,qt=!!d.metalnessMap,un=!!d.roughnessMap,v=d.anisotropy>0,$e=d.clearcoat>0,Ne=d.diffuseRoughness>0,Tt=d.dispersion>0,me=d.retroreflectivity>0,Pt=d.iridescence>0,Ze=d.sheen>0,ot=d.transmission>0,dn=v&&!!d.anisotropyMap,C=$e&&!!d.clearcoatMap,b=$e&&!!d.clearcoatNormalMap,q=$e&&!!d.clearcoatRoughnessMap,he=Ne&&!!d.diffuseRoughnessMap,ae=Pt&&!!d.iridescenceMap,ge=Pt&&!!d.iridescenceThicknessMap,ve=Ze&&!!d.sheenColorMap,ne=Ze&&!!d.sheenRoughnessMap,re=!!d.specularMap,xe=!!d.specularColorMap,qe=!!d.specularIntensityMap,I=ot&&!!d.transmissionMap,ie=ot&&!!d.thicknessMap,le=!!d.gradientMap,fe=!!d.alphaMap,we=d.alphaTest>0,Ee=!!d.alphaHash,Le=!!d.extensions,_e=Si;if(d.toneMapped){if(j===null||j.isXRRenderTarget===!0)_e=e.toneMapping}let lt=Ke?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ze={shaderID:K,shaderType:d.type,shaderName:d.name,vertexShader:L,fragmentShader:J,defines:d.defines,customVertexShaderID:O,customFragmentShaderID:H,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:pe,batchingColor:pe&&P._colorsTexture!==null,instancing:ue,instancingColor:ue&&P.instanceColor!==null,instancingMorph:ue&&P.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:de,matcap:Pe,envMap:Ve,envMapMode:Ve&&G.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?lt.length-1:null,envMapSize:Ke?lt[0].width:null,aoMap:_t,lightMap:Ct,bumpMap:Ue,normalMap:it,displacementMap:St,emissiveMap:Nt,normalMapObjectSpace:it&&d.normalMapType===Yd,normalMapTangentSpace:it&&d.normalMapType===Hc,packedNormalMap:it&&d.normalMapType===Hc&&Eb(d.normalMap.format),metalnessMap:qt,roughnessMap:un,anisotropy:v,anisotropyMap:dn,clearcoat:$e,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:Ne,diffuseRoughnessMap:he,dispersion:Tt,retroreflection:me,iridescence:Pt,iridescenceMap:ae,iridescenceThicknessMap:ge,sheen:Ze,sheenColorMap:ve,sheenRoughnessMap:ne,specularMap:re,specularColorMap:xe,specularIntensityMap:qe,transmission:ot,transmissionMap:I,thicknessMap:ie,gradientMap:le,opaque:d.transparent===!1&&d.blending===Yr&&d.alphaToCoverage===!1,alphaMap:fe,alphaTest:we,alphaHash:Ee,combine:d.combine,mapUv:de&&g(d.map.channel),aoMapUv:_t&&g(d.aoMap.channel),lightMapUv:Ct&&g(d.lightMap.channel),bumpMapUv:Ue&&g(d.bumpMap.channel),normalMapUv:it&&g(d.normalMap.channel),displacementMapUv:St&&g(d.displacementMap.channel),emissiveMapUv:Nt&&g(d.emissiveMap.channel),metalnessMapUv:qt&&g(d.metalnessMap.channel),roughnessMapUv:un&&g(d.roughnessMap.channel),anisotropyMapUv:dn&&g(d.anisotropyMap.channel),clearcoatMapUv:C&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:b&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:ne&&g(d.sheenRoughnessMap.channel),specularMapUv:re&&g(d.specularMap.channel),specularColorMapUv:xe&&g(d.specularColorMap.channel),specularIntensityMapUv:qe&&g(d.specularIntensityMap.channel),transmissionMapUv:I&&g(d.transmissionMap.channel),thicknessMapUv:ie&&g(d.thicknessMap.channel),alphaMapUv:fe&&g(d.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(it||v),vertexNormals:!!z.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(de||fe),fog:!!F,useFog:d.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||z.attributes.normal===void 0&&it===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:B,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter((Te)=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:e.shadowMap.enabled&&T.length>0,shadowMapType:e.shadowMap.type,toneMapping:_e,decodeVideoTexture:de&&d.map.isVideoTexture===!0&&bt.getTransfer(d.map.colorSpace)===Ot,decodeVideoTextureEmissive:Nt&&d.emissiveMap.isVideoTexture===!0&&bt.getTransfer(d.emissiveMap.colorSpace)===Ot,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===li,flipSided:d.side===xn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Le&&d.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&d.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function S(d){let x=[];if(d.shaderID)x.push(d.shaderID);else x.push(d.customVertexShaderID),x.push(d.customFragmentShaderID);if(d.defines!==void 0)for(let T in d.defines)x.push(T),x.push(d.defines[T]);if(d.isRawShaderMaterial===!1)p(x,d),m(x,d);return x.push(d.customProgramCacheKey),x.join()}function p(d,x){d.push(x.precision),d.push(x.outputColorSpace),d.push(x.envMapMode),d.push(x.envMapPMREM),d.push(x.envMapMaxLod),d.push(x.envMapSize),d.push(x.mapUv),d.push(x.alphaMapUv),d.push(x.lightMapUv),d.push(x.aoMapUv),d.push(x.bumpMapUv),d.push(x.normalMapUv),d.push(x.displacementMapUv),d.push(x.emissiveMapUv),d.push(x.metalnessMapUv),d.push(x.roughnessMapUv),d.push(x.anisotropyMapUv),d.push(x.clearcoatMapUv),d.push(x.clearcoatNormalMapUv),d.push(x.clearcoatRoughnessMapUv),d.push(x.diffuseRoughnessMapUv),d.push(x.iridescenceMapUv),d.push(x.iridescenceThicknessMapUv),d.push(x.sheenColorMapUv),d.push(x.sheenRoughnessMapUv),d.push(x.specularMapUv),d.push(x.specularColorMapUv),d.push(x.specularIntensityMapUv),d.push(x.transmissionMapUv),d.push(x.thicknessMapUv),d.push(x.combine),d.push(x.fogExp2),d.push(x.sizeAttenuation),d.push(x.morphTargetsCount),d.push(x.numSunLights),d.push(x.numDirLights),d.push(x.numPointLights),d.push(x.numSpotLights),d.push(x.numSpotLightMaps),d.push(x.numHemiLights),d.push(x.numRectAreaLights),d.push(x.numSunLightShadows),d.push(x.numDirLightShadows),d.push(x.numPointLightShadows),d.push(x.numSpotLightShadows),d.push(x.numSpotLightShadowsWithMaps),d.push(x.numLightProbeGrids),d.push(x.shadowMapType),d.push(x.toneMapping),d.push(x.numClippingPlanes),d.push(x.numClipIntersection),d.push(x.depthPacking)}function m(d,x){if(o.disableAll(),x.instancing)o.enable(0);if(x.instancingColor)o.enable(1);if(x.instancingMorph)o.enable(2);if(x.matcap)o.enable(3);if(x.envMap)o.enable(4);if(x.normalMapObjectSpace)o.enable(5);if(x.normalMapTangentSpace)o.enable(6);if(x.clearcoat)o.enable(7);if(x.iridescence)o.enable(8);if(x.alphaTest)o.enable(9);if(x.vertexColors)o.enable(10);if(x.vertexAlphas)o.enable(11);if(x.vertexUv1s)o.enable(12);if(x.vertexUv2s)o.enable(13);if(x.vertexUv3s)o.enable(14);if(x.vertexTangents)o.enable(15);if(x.anisotropy)o.enable(16);if(x.alphaHash)o.enable(17);if(x.batching)o.enable(18);if(x.dispersion)o.enable(19);if(x.retroreflection)o.enable(24);if(x.diffuseRoughness)o.enable(25);if(x.batchingColor)o.enable(20);if(x.gradientMap)o.enable(21);if(x.packedNormalMap)o.enable(22);if(x.vertexNormals)o.enable(23);if(d.push(o.mask),o.disableAll(),x.fog)o.enable(0);if(x.useFog)o.enable(1);if(x.flatShading)o.enable(2);if(x.logarithmicDepthBuffer)o.enable(3);if(x.reversedDepthBuffer)o.enable(4);if(x.skinning)o.enable(5);if(x.morphTargets)o.enable(6);if(x.morphNormals)o.enable(7);if(x.morphColors)o.enable(8);if(x.premultipliedAlpha)o.enable(9);if(x.shadowMapEnabled)o.enable(10);if(x.doubleSided)o.enable(11);if(x.flipSided)o.enable(12);if(x.useDepthPacking)o.enable(13);if(x.dithering)o.enable(14);if(x.transmission)o.enable(15);if(x.sheen)o.enable(16);if(x.opaque)o.enable(17);if(x.pointsUvs)o.enable(18);if(x.decodeVideoTexture)o.enable(19);if(x.decodeVideoTextureEmissive)o.enable(20);if(x.alphaToCoverage)o.enable(21);if(x.numLightProbeGrids>0)o.enable(22);if(x.hasPositionAttribute)o.enable(23);d.push(o.mask)}function M(d){let x=u[d.type],T;if(x){let D=Ei[x];T=af.clone(D.uniforms)}else T=d.uniforms;return T}function R(d,x){let T=h.get(x);if(T!==void 0)++T.usedTimes;else T=new Tb(e,x,d,s),c.push(T),h.set(x,T);return T}function w(d){if(--d.usedTimes===0){let x=c.indexOf(d);c[x]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function E(d){a.remove(d)}function A(){a.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:M,acquireProgram:R,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:A}}function Cb(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Pb(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function If(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Df(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u){let g=0;if(u.isInstancedMesh)g+=2;if(u.isSkinnedMesh)g+=1;return g}function a(u,g,_,S,p,m){let M=e[t];if(M===void 0)M={id:u.id,object:u,geometry:g,material:_,materialVariant:o(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:m},e[t]=M;else M.id=u.id,M.object=u,M.geometry=g,M.material=_,M.materialVariant=o(u),M.groupOrder=S,M.renderOrder=u.renderOrder,M.z=p,M.group=m;return t++,M}function l(u,g,_,S,p,m,M){if(M.reversedDepth===!0)p=-p;let R=a(u,g,_,S,p,m);if(_.transmission>0)i.push(R);else if(_.transparent===!0)s.push(R);else n.push(R)}function c(u,g,_,S,p,m){let M=a(u,g,_,S,p,m);if(_.transmission>0)i.unshift(M);else if(_.transparent===!0)s.unshift(M);else n.unshift(M)}function h(u,g){if(n.length>1)n.sort(u||Pb);if(i.length>1)i.sort(g||If);if(s.length>1)s.sort(g||If)}function f(){for(let u=t,g=e.length;u<g;u++){let _=e[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Ib(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new Df,e.set(i,[o]);else if(s>=r.length)o=new Df,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Db(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new N,color:new ut};break;case"SpotLight":n={position:new N,direction:new N,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new ut,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":n={color:new ut,position:new N,halfWidth:new N,halfHeight:new N};break}return e[t.id]=n,n}}}function Nb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Lb=0;function Ub(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Ob(e){let t=new Db,n=Nb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Dt,o=new Dt;function a(c){let h=0,f=0,u=0,g=0,_=0,S=0,p=0,m=0,M=0,R=0,w=0,E=0,A=0,d=0,x=0,T=0;c.sort(Ub);for(let P=0,k=c.length;P<k;P++){let F=c[P],{color:z,intensity:V,distance:Q}=F,G=null;if(F.shadow&&F.shadow.map)if(F.shadow.map.texture.format===Is)G=F.shadow.map.texture;else G=F.shadow.map.depthTexture||F.shadow.map.texture;if(F.isAmbientLight)h+=z.r*V,f+=z.g*V,u+=z.b*V;else if(F.isSunLight){let K=t.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let W=F.shadow,ee=n.get(F);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[_]=ee,i.sunShadowMap[_]=G;let ye=W.getViewportCount();for(let B=0;B<ye;B++)i.sunShadowMatrix[S+B]=W.getMatrix(B),i.sunShadowCascade[S+B]=W._cascadeData[B];S+=ye,_++}i.sun[g]=K,g++}else if(F.isDirectionalLight){let K=t.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let W=F.shadow,ee=n.get(F);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,i.directionalShadow[p]=ee,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=F.shadow.matrix,E++}i.directional[p]=K,p++}else if(F.isSpotLight){let K=t.get(F);K.position.setFromMatrixPosition(F.matrixWorld),K.color.copy(z).multiplyScalar(V),K.distance=Q,K.coneCos=Math.cos(F.angle),K.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),K.decay=F.decay,i.spot[M]=K;let W=F.shadow;if(F.map){if(i.spotLightMap[x]=F.map,x++,W.updateMatrices(F),F.castShadow)T++}if(i.spotLightMatrix[M]=W.matrix,F.castShadow){let ee=n.get(F);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,i.spotShadow[M]=ee,i.spotShadowMap[M]=G,d++}M++}else if(F.isRectAreaLight){let K=t.get(F);K.color.copy(z).multiplyScalar(V),K.halfWidth.set(F.width*0.5,0,0),K.halfHeight.set(0,F.height*0.5,0),i.rectArea[R]=K,R++}else if(F.isPointLight){let K=t.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),K.distance=F.distance,K.decay=F.decay,F.castShadow){let W=F.shadow,ee=n.get(F);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,ee.shadowCameraNear=W.camera.near,ee.shadowCameraFar=W.camera.far,i.pointShadow[m]=ee,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=F.shadow.matrix,A++}i.point[m]=K,m++}else if(F.isHemisphereLight){let K=t.get(F);K.skyColor.copy(F.color).multiplyScalar(V),K.groundColor.copy(F.groundColor).multiplyScalar(V),i.hemi[w]=K,w++}}if(R>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2;else i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let D=i.hash;if(D.sunLength!==g||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==M||D.rectAreaLength!==R||D.hemiLength!==w||D.numSunShadows!==_||D.numDirectionalShadows!==E||D.numPointShadows!==A||D.numSpotShadows!==d||D.numSpotMaps!==x)i.sun.length=g,i.directional.length=p,i.spot.length=M,i.rectArea.length=R,i.point.length=m,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+x-T,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=T,D.sunLength=g,D.directionalLength=p,D.pointLength=m,D.spotLength=M,D.rectAreaLength=R,D.hemiLength=w,D.numSunShadows=_,D.numDirectionalShadows=E,D.numPointShadows=A,D.numSpotShadows=d,D.numSpotMaps=x,i.version=Lb++}function l(c,h){let f=0,u=0,g=0,_=0,S=0,p=0,m=h.matrixWorldInverse;for(let M=0,R=c.length;M<R;M++){let w=c[M];if(w.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(m),f++}else if(w.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(w.isSpotLight){let E=i.spot[_];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),_++}else if(w.isRectAreaLight){let E=i.rectArea[S];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(w.width*0.5,0,0),E.halfHeight.set(0,w.height*0.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),S++}else if(w.isPointLight){let E=i.point[g];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),g++}else if(w.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Nf(e){let t=new Ob(e),n=[],i=[],s=[];function r(f){h.camera=f,n.length=0,i.length=0,s.length=0}function o(f){if(f.isLightProbeGrid)s.push(f);else n.push(f)}function a(f){i.push(f)}function l(){t.setup(n),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(n,f)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Fb(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;if(o===void 0)a=new Nf(e),t.set(s,[a]);else if(r>=o.length)a=new Nf(e),o.push(a);else a=o[r];return a}function i(){t=new WeakMap}return{get:n,dispose:i}}var Bb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kb=`uniform sampler2D shadow_pass;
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
}`,zb=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Gb=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Lf=new Dt,oo=new N,Dh=new N;function Vb(e,t,n){let i=new As,s=new Ie,r=new Ie,o=new zt,a=new ph,l=new mh,c={},h=n.maxTextureSize,f={[ur]:xn,[xn]:ur,[li]:li},u=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:Bb,fragmentShader:kb}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new Cn;_.setAttribute("position",new vi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new Vt(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let m=this.type;this.render=function(A,d,x){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(A.length===0)return;if(this.type===fa)et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qr;let T=e.getRenderTarget(),D=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),k=e.state;if(k.setBlending(Es),k.buffers.depth.getReversed()===!0)k.buffers.color.setClear(0,0,0,0);else k.buffers.color.setClear(1,1,1,1);k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=m!==this.type;if(F)d.traverse(function(z){if(z.material)if(Array.isArray(z.material))z.material.forEach((V)=>V.needsUpdate=!0);else z.material.needsUpdate=!0});for(let z=0,V=A.length;z<V;z++){let Q=A[z],G=Q.shadow;if(G===void 0){et("WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let K=G.getFrameExtents();if(s.multiply(K),r.copy(G.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/K.x),s.x=r.x*K.x,G.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/K.y),s.y=r.y*K.y,G.mapSize.y=r.y}let W=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||F===!0){if(G.map!==null){if(G.map.depthTexture!==null)G.map.depthTexture.dispose(),G.map.depthTexture=null;G.map.dispose()}if(this.type===hr){if(Q.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Kn(s.x,s.y,{format:Is,type:wi,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),G.map.texture.name=Q.name+".shadowMap",G.map.depthTexture=new os(s.x,s.y,Mi),G.map.depthTexture.name=Q.name+".shadowMapDepth",G.map.depthTexture.format=Ps,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Fn,G.map.depthTexture.magFilter=Fn}else{if(Q.isPointLight)G.map=new $a(s.x),G.map.depthTexture=new Ia(s.x,ss);else G.map=new Kn(s.x,s.y),G.map.depthTexture=new os(s.x,s.y,ss);if(G.map.depthTexture.name=Q.name+".shadowMap",G.map.depthTexture.format=Ps,this.type===qr)G.map.depthTexture.compareFunction=W?Yc:qc,G.map.depthTexture.minFilter=Zn,G.map.depthTexture.magFilter=Zn;else G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Fn,G.map.depthTexture.magFilter=Fn}G.camera.updateProjectionMatrix()}if(G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y))G.map.setSize(s.x,s.y);let ee=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();if(Q.isPointLight!==!0)G.updateMatrices(Q,x);let ye=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:x.layers;for(let B=0;B<ee;B++){let L=G.getCamera(B);if(Q.isPointLight){let{camera:J,matrix:O}=G,H=Q.distance||J.far;if(H!==J.far)J.far=H,J.updateProjectionMatrix();oo.setFromMatrixPosition(Q.matrixWorld),J.position.copy(oo),Dh.copy(J.position),Dh.add(zb[B]),J.up.copy(Gb[B]),J.lookAt(Dh),J.updateMatrixWorld(),O.makeTranslation(-oo.x,-oo.y,-oo.z),Lf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Lf,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,B),e.clear();else{if(B===0)e.setRenderTarget(G.map),e.clear();let J=G.getViewport(B);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),k.viewport(o)}i=G.getFrustum(B),w(d,x,L,Q,ye,this.type)}if(G.isPointLightShadow!==!0&&this.type===hr)M(G,x);G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,e.setRenderTarget(T,D,P)};function M(A,d){let x=t.update(S);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Kn(s.x,s.y,{format:Is,type:wi});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(d,null,x,u,S,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(d,null,x,g,S,null)}function R(A,d,x,T){let D=null,P=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)D=P;else if(D=x.isPointLight===!0?l:a,e.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let k=D.uuid,F=d.uuid,z=c[k];if(z===void 0)z={},c[k]=z;let V=z[F];if(V===void 0)V=D.clone(),z[F]=V,d.addEventListener("dispose",E);D=V}if(D.visible=d.visible,D.wireframe=d.wireframe,T===hr)D.side=d.shadowSide!==null?d.shadowSide:d.side;else D.side=d.shadowSide!==null?d.shadowSide:f[d.side];if(D.alphaMap=d.alphaMap,D.alphaTest=d.alphaToCoverage===!0?0.5:d.alphaTest,D.map=d.map,D.clipShadows=d.clipShadows,D.clippingPlanes=d.clippingPlanes,D.clipIntersection=d.clipIntersection,D.displacementMap=d.displacementMap,D.displacementScale=d.displacementScale,D.displacementBias=d.displacementBias,D.wireframeLinewidth=d.wireframeLinewidth,D.linewidth=d.linewidth,x.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let k=e.properties.get(D);k.light=x}return D}function w(A,d,x,T,D,P){if(A.visible===!1)return;if(A.layers.test(D)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&P===hr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);let z=t.update(A),V=A.material;if(Array.isArray(V)){let Q=z.groups;for(let G=0,K=Q.length;G<K;G++){let W=Q[G],ee=V[W.materialIndex];if(ee&&ee.visible){let ye=R(A,ee,T,P);A.onBeforeShadow(e,A,d,x,z,ye,W),e.renderBufferDirect(x,null,z,ye,A,W),A.onAfterShadow(e,A,d,x,z,ye,W)}}}else if(V.visible){let Q=R(A,V,T,P);A.onBeforeShadow(e,A,d,x,z,Q,null),e.renderBufferDirect(x,null,z,Q,A,null),A.onAfterShadow(e,A,d,x,z,Q,null)}}}let F=A.children;for(let z=0,V=F.length;z<V;z++)w(F[z],d,x,T,D,P)}function E(A){A.target.removeEventListener("dispose",E);for(let x in c){let T=c[x],D=A.target.uuid;if(D in T)T[D].dispose(),delete T[D]}}}function Hb(e,t){function n(){let I=!1,ie=new zt,le=null,fe=new zt(0,0,0,0);return{setMask:function(we){if(le!==we&&!I)e.colorMask(we,we,we,we),le=we},setLocked:function(we){I=we},setClear:function(we,Ee,Le,_e,lt){if(lt===!0)we*=_e,Ee*=_e,Le*=_e;if(ie.set(we,Ee,Le,_e),fe.equals(ie)===!1)e.clearColor(we,Ee,Le,_e),fe.copy(ie)},reset:function(){I=!1,le=null,fe.set(-1,0,0,0)}}}function i(){let I=!1,ie=!1,le=null,fe=null,we=null;return{setReversed:function(Ee){if(ie!==Ee){let Le=t.get("EXT_clip_control");if(Ee)Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT);else Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);ie=Ee;let _e=we;we=null,this.setClear(_e)}},getReversed:function(){return ie},setTest:function(Ee){if(Ee)se(e.DEPTH_TEST);else ue(e.DEPTH_TEST)},setMask:function(Ee){if(le!==Ee&&!I)e.depthMask(Ee),le=Ee},setFunc:function(Ee){if(ie)Ee=nf[Ee];if(fe!==Ee){switch(Ee){case Ed:e.depthFunc(e.NEVER);break;case Rd:e.depthFunc(e.ALWAYS);break;case Cd:e.depthFunc(e.LESS);break;case Ql:e.depthFunc(e.LEQUAL);break;case Pd:e.depthFunc(e.EQUAL);break;case Id:e.depthFunc(e.GEQUAL);break;case Dd:e.depthFunc(e.GREATER);break;case Nd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=Ee}},setLocked:function(Ee){I=Ee},setClear:function(Ee){if(we!==Ee){if(we=Ee,ie)Ee=1-Ee;e.clearDepth(Ee)}},reset:function(){I=!1,le=null,fe=null,we=null,ie=!1}}}function s(){let I=!1,ie=null,le=null,fe=null,we=null,Ee=null,Le=null,_e=null,lt=null;return{setTest:function(ze){if(!I)if(ze)se(e.STENCIL_TEST);else ue(e.STENCIL_TEST)},setMask:function(ze){if(ie!==ze&&!I)e.stencilMask(ze),ie=ze},setFunc:function(ze,Te,pt){if(le!==ze||fe!==Te||we!==pt)e.stencilFunc(ze,Te,pt),le=ze,fe=Te,we=pt},setOp:function(ze,Te,pt){if(Ee!==ze||Le!==Te||_e!==pt)e.stencilOp(ze,Te,pt),Ee=ze,Le=Te,_e=pt},setLocked:function(ze){I=ze},setClear:function(ze){if(lt!==ze)e.clearStencil(ze),lt=ze},reset:function(){I=!1,ie=null,le=null,fe=null,we=null,Ee=null,Le=null,_e=null,lt=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},g=new WeakMap,_=[],S=null,p=!1,m=null,M=null,R=null,w=null,E=null,A=null,d=null,x=new ut(0,0,0),T=0,D=!1,P=null,k=null,F=null,z=null,V=null,Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,W=e.getParameter(e.VERSION);if(W.indexOf("WebGL")!==-1)K=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=K>=1;else if(W.indexOf("OpenGL ES")!==-1)K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=K>=2;let ee=null,ye={},B=e.getParameter(e.SCISSOR_BOX),L=e.getParameter(e.VIEWPORT),J=new zt().fromArray(B),O=new zt().fromArray(L);function H(I,ie,le,fe){let we=new Uint8Array(4),Ee=e.createTexture();e.bindTexture(I,Ee),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Le=0;Le<le;Le++)if(I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)e.texImage3D(ie,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,we);else e.texImage2D(ie+Le,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,we);return Ee}let j={};j[e.TEXTURE_2D]=H(e.TEXTURE_2D,e.TEXTURE_2D,1),j[e.TEXTURE_CUBE_MAP]=H(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[e.TEXTURE_2D_ARRAY]=H(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),j[e.TEXTURE_3D]=H(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(e.DEPTH_TEST),o.setFunc(Ql),it(!1),St(Zl),se(e.CULL_FACE),Ct(Es);function se(I){if(h[I]!==!0)e.enable(I),h[I]=!0}function ue(I){if(h[I]!==!1)e.disable(I),h[I]=!1}function pe(I,ie){if(I===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===ie&&u[e.READ_FRAMEBUFFER]===ie)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,ie),u[e.DRAW_FRAMEBUFFER]=ie,u[e.READ_FRAMEBUFFER]=ie,!0}if(u[I]===ie)return!1;return e.bindFramebuffer(I,ie),u[I]=ie,!0}function de(I){if(I===e.FRAMEBUFFER)I=e.DRAW_FRAMEBUFFER;return u[I]||null}function Pe(I,ie){let le=_,fe=!1;if(I){if(le=g.get(ie),le===void 0)le=[],g.set(ie,le);let we=I.textures;if(le.length!==we.length||le[0]!==e.COLOR_ATTACHMENT0){for(let Ee=0,Le=we.length;Ee<Le;Ee++)le[Ee]=e.COLOR_ATTACHMENT0+Ee;le.length=we.length,fe=!0}}else if(le[0]!==e.BACK)le[0]=e.BACK,fe=!0;if(fe)e.drawBuffers(le)}function Ve(I){if(S!==I)return e.useProgram(I),S=I,!0;return!1}let Ke={[dr]:e.FUNC_ADD,[ld]:e.FUNC_SUBTRACT,[cd]:e.FUNC_REVERSE_SUBTRACT};Ke[hd]=e.MIN,Ke[ud]=e.MAX;let _t={[dd]:e.ZERO,[fd]:e.ONE,[pd]:e.SRC_COLOR,[gd]:e.SRC_ALPHA,[Sd]:e.SRC_ALPHA_SATURATE,[yd]:e.DST_COLOR,[xd]:e.DST_ALPHA,[md]:e.ONE_MINUS_SRC_COLOR,[_d]:e.ONE_MINUS_SRC_ALPHA,[vd]:e.ONE_MINUS_DST_COLOR,[bd]:e.ONE_MINUS_DST_ALPHA,[Md]:e.CONSTANT_COLOR,[wd]:e.ONE_MINUS_CONSTANT_COLOR,[Td]:e.CONSTANT_ALPHA,[Ad]:e.ONE_MINUS_CONSTANT_ALPHA};function Ct(I,ie,le,fe,we,Ee,Le,_e,lt,ze){if(I===Es){if(p===!0)ue(e.BLEND),p=!1;return}if(p===!1)se(e.BLEND),p=!0;if(I!==ad){if(I!==m||ze!==D){if(M!==dr||E!==dr)e.blendEquation(e.FUNC_ADD),M=dr,E=dr;if(ze)switch(I){case Yr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Kl:e.blendFunc(e.ONE,e.ONE);break;case Jl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case jl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:tt("WebGLState: Invalid blending: ",I);break}else switch(I){case Yr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Kl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Jl:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",I);break}R=null,w=null,A=null,d=null,x.set(0,0,0),T=0,m=I,D=ze}return}if(we=we||ie,Ee=Ee||le,Le=Le||fe,ie!==M||we!==E)e.blendEquationSeparate(Ke[ie],Ke[we]),M=ie,E=we;if(le!==R||fe!==w||Ee!==A||Le!==d)e.blendFuncSeparate(_t[le],_t[fe],_t[Ee],_t[Le]),R=le,w=fe,A=Ee,d=Le;if(_e.equals(x)===!1||lt!==T)e.blendColor(_e.r,_e.g,_e.b,lt),x.copy(_e),T=lt;m=I,D=!1}function Ue(I,ie){I.side===li?ue(e.CULL_FACE):se(e.CULL_FACE);let le=I.side===xn;if(ie)le=!le;it(le),I.blending===Yr&&I.transparent===!1?Ct(Es):Ct(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let fe=I.stencilWrite;if(a.setTest(fe),fe)a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass);qt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function it(I){if(P!==I){if(I)e.frontFace(e.CW);else e.frontFace(e.CCW);P=I}}function St(I){if(I!==rd){if(se(e.CULL_FACE),I!==k)if(I===Zl)e.cullFace(e.BACK);else if(I===od)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ue(e.CULL_FACE);k=I}function Nt(I){if(I!==F){if(G)e.lineWidth(I);F=I}}function qt(I,ie,le){if(I){if(se(e.POLYGON_OFFSET_FILL),z!==ie||V!==le){if(z=ie,V=le,o.getReversed())ie=-ie,le=-le;e.polygonOffset(ie,le)}}else ue(e.POLYGON_OFFSET_FILL)}function un(I){if(I)se(e.SCISSOR_TEST);else ue(e.SCISSOR_TEST)}function v(I){if(I===void 0)I=e.TEXTURE0+Q-1;if(ee!==I)e.activeTexture(I),ee=I}function $e(I,ie,le){if(le===void 0)if(ee===null)le=e.TEXTURE0+Q-1;else le=ee;let fe=ye[le];if(fe===void 0)fe={type:void 0,texture:void 0},ye[le]=fe;if(fe.type!==I||fe.texture!==ie){if(ee!==le)e.activeTexture(le),ee=le;e.bindTexture(I,ie||j[I]),fe.type=I,fe.texture=ie}}function Ne(){let I=ye[ee];if(I!==void 0&&I.type!==void 0)e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0}function Tt(){try{e.compressedTexImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function me(){try{e.compressedTexImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function Pt(){try{e.texSubImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function Ze(){try{e.texSubImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function ot(){try{e.compressedTexSubImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function dn(){try{e.compressedTexSubImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function C(){try{e.texStorage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function b(){try{e.texStorage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function q(){try{e.texImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function he(){try{e.texImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function ae(I){if(f[I]!==void 0)return f[I];else return e.getParameter(I)}function ge(I,ie){if(f[I]!==ie)e.pixelStorei(I,ie),f[I]=ie}function ve(I){if(J.equals(I)===!1)e.scissor(I.x,I.y,I.z,I.w),J.copy(I)}function ne(I){if(O.equals(I)===!1)e.viewport(I.x,I.y,I.z,I.w),O.copy(I)}function re(I,ie){let le=c.get(ie);if(le===void 0)le=new WeakMap,c.set(ie,le);let fe=le.get(I);if(fe===void 0)fe=e.getUniformBlockIndex(ie,I.name),e.uniformBlockBinding(ie,fe,fe),le.set(I,fe)}function xe(I,ie,le){let we=c.get(ie).get(I);if(l[we]!==le)e.bindBufferBase(e.UNIFORM_BUFFER,we,le),l[we]=le}function qe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},f={},ee=null,ye={},u={},l={},g=new WeakMap,_=[],S=null,p=!1,m=null,M=null,R=null,w=null,E=null,A=null,d=null,x=new ut(0,0,0),T=0,D=!1,P=null,k=null,F=null,z=null,V=null,J.set(0,0,e.canvas.width,e.canvas.height),O.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:ue,bindFramebuffer:pe,getBoundFramebuffer:de,drawBuffers:Pe,useProgram:Ve,setBlending:Ct,setMaterial:Ue,setFlipSided:it,setCullFace:St,setLineWidth:Nt,setPolygonOffset:qt,setScissorTest:un,activeTexture:v,bindTexture:$e,unbindTexture:Ne,compressedTexImage2D:Tt,compressedTexImage3D:me,texImage2D:q,texImage3D:he,pixelStorei:ge,getParameter:ae,updateUBOMapping:re,uniformBlockBinding:xe,texStorage2D:C,texStorage3D:b,texSubImage2D:Pt,texSubImage3D:Ze,compressedTexSubImage2D:ot,compressedTexSubImage3D:dn,scissor:ve,viewport:ne,reset:qe}}function Wb(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,h=new WeakMap,f=new Set,u,g=new WeakMap,_=new Set,S=new FinalizationRegistry((C)=>_.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function m(C,b){return p?new OffscreenCanvas(C,b):ar("canvas")}function M(C,b,q){let he=1,ae=dn(C);if(ae.width>q||ae.height>q)he=q/Math.max(ae.width,ae.height);if(he<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ge=Math.floor(he*ae.width),ve=Math.floor(he*ae.height);if(u===void 0)u=m(ge,ve);let ne=b?m(ge,ve):u;return ne.width=ge,ne.height=ve,ne.getContext("2d").drawImage(C,0,0,ge,ve),et("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ge+"x"+ve+")."),ne}else{if("data"in C)et("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+").");return C}return C}function R(C){if(C.type===Mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return C.generateMipmaps}function w(C){e.generateMipmap(C)}function E(C){if(C.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function A(C,b,q,he,ae,ge=!1){if(C!==null){if(e[C]!==void 0)return e[C];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ve;if(he){if(ve=t.get("EXT_texture_norm16"),!ve)et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let ne=b;if(b===e.RED){if(q===e.FLOAT)ne=e.R32F;if(q===e.HALF_FLOAT)ne=e.R16F;if(q===e.UNSIGNED_BYTE)ne=e.R8;if(q===e.UNSIGNED_SHORT&&ve)ne=ve.R16_EXT;if(q===e.SHORT&&ve)ne=ve.R16_SNORM_EXT}if(b===e.RED_INTEGER){if(q===e.UNSIGNED_BYTE)ne=e.R8UI;if(q===e.UNSIGNED_SHORT)ne=e.R16UI;if(q===e.UNSIGNED_INT)ne=e.R32UI;if(q===e.BYTE)ne=e.R8I;if(q===e.SHORT)ne=e.R16I;if(q===e.INT)ne=e.R32I}if(b===e.RG){if(q===e.FLOAT)ne=e.RG32F;if(q===e.HALF_FLOAT)ne=e.RG16F;if(q===e.UNSIGNED_BYTE)ne=e.RG8;if(q===e.UNSIGNED_SHORT&&ve)ne=ve.RG16_EXT;if(q===e.SHORT&&ve)ne=ve.RG16_SNORM_EXT}if(b===e.RG_INTEGER){if(q===e.UNSIGNED_BYTE)ne=e.RG8UI;if(q===e.UNSIGNED_SHORT)ne=e.RG16UI;if(q===e.UNSIGNED_INT)ne=e.RG32UI;if(q===e.BYTE)ne=e.RG8I;if(q===e.SHORT)ne=e.RG16I;if(q===e.INT)ne=e.RG32I}if(b===e.RGB_INTEGER){if(q===e.UNSIGNED_BYTE)ne=e.RGB8UI;if(q===e.UNSIGNED_SHORT)ne=e.RGB16UI;if(q===e.UNSIGNED_INT)ne=e.RGB32UI;if(q===e.BYTE)ne=e.RGB8I;if(q===e.SHORT)ne=e.RGB16I;if(q===e.INT)ne=e.RGB32I}if(b===e.RGBA_INTEGER){if(q===e.UNSIGNED_BYTE)ne=e.RGBA8UI;if(q===e.UNSIGNED_SHORT)ne=e.RGBA16UI;if(q===e.UNSIGNED_INT)ne=e.RGBA32UI;if(q===e.BYTE)ne=e.RGBA8I;if(q===e.SHORT)ne=e.RGBA16I;if(q===e.INT)ne=e.RGBA32I}if(b===e.RGB){if(q===e.UNSIGNED_SHORT&&ve)ne=ve.RGB16_EXT;if(q===e.SHORT&&ve)ne=ve.RGB16_SNORM_EXT;if(q===e.UNSIGNED_INT_5_9_9_9_REV)ne=e.RGB9_E5;if(q===e.UNSIGNED_INT_10F_11F_11F_REV)ne=e.R11F_G11F_B10F}if(b===e.RGBA){let re=ge?Xc:bt.getTransfer(ae);if(q===e.FLOAT)ne=e.RGBA32F;if(q===e.HALF_FLOAT)ne=e.RGBA16F;if(q===e.UNSIGNED_BYTE)ne=re===Ot?e.SRGB8_ALPHA8:e.RGBA8;if(q===e.UNSIGNED_SHORT&&ve)ne=ve.RGBA16_EXT;if(q===e.SHORT&&ve)ne=ve.RGBA16_SNORM_EXT;if(q===e.UNSIGNED_SHORT_4_4_4_4)ne=e.RGBA4;if(q===e.UNSIGNED_SHORT_5_5_5_1)ne=e.RGB5_A1}if(ne===e.R16F||ne===e.R32F||ne===e.RG16F||ne===e.RG32F||ne===e.RGBA16F||ne===e.RGBA32F)t.get("EXT_color_buffer_float");return ne}function d(C,b){let q;if(C){if(b===null||b===ss||b===Cs)q=e.DEPTH24_STENCIL8;else if(b===Mi)q=e.DEPTH32F_STENCIL8;else if(b===Jr)q=e.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===ss||b===Cs)q=e.DEPTH_COMPONENT24;else if(b===Mi)q=e.DEPTH_COMPONENT32F;else if(b===Jr)q=e.DEPTH_COMPONENT16;return q}function x(C,b){if(R(C)===!0||C.isFramebufferTexture&&C.minFilter!==Fn&&C.minFilter!==Zn)return Math.log2(Math.max(b.width,b.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return b.mipmaps.length;else return 1}function T(C){let b=new WeakRef(C);i.get(C).__ref=b,_.add(b),S.register(C,b,b)}function D(C){let b=i.get(C).__ref;if(b===void 0)return;_.delete(b),S.unregister(b)}function P(C){F(C.target)}function k(C){z(C.target)}function F(C){if(C.removeEventListener("dispose",P),D(C),Q(C),C.isVideoTexture)h.delete(C);if(C.isHTMLTexture)f.delete(C)}function z(C){C.removeEventListener("dispose",k),D(C),K(C)}function V(){for(let C of _){let b=C.deref();if(b===void 0)continue;if(b.isRenderTarget===!0)z(b);else F(b)}_.clear(),f.clear()}function Q(C){let b=i.get(C);if(b.__webglInit===void 0)return;let q=C.source,he=g.get(q);if(he){let ae=he[b.__cacheKey];if(ae.usedTimes--,ae.usedTimes===0)G(C);if(Object.keys(he).length===0)g.delete(q)}i.remove(C)}function G(C){let b=i.get(C);e.deleteTexture(b.__webglTexture);let q=C.source,he=g.get(q);delete he[b.__cacheKey],o.memory.textures--}function K(C){let b=i.get(C);if(b.__depthDisposeCallback)b.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C)F(q);if(C.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(b.__webglFramebuffer[ae]))for(let ge=0;ge<b.__webglFramebuffer[ae].length;ge++)e.deleteFramebuffer(b.__webglFramebuffer[ae][ge]);else e.deleteFramebuffer(b.__webglFramebuffer[ae]);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer[ae])}else{if(Array.isArray(b.__webglFramebuffer))for(let ae=0;ae<b.__webglFramebuffer.length;ae++)e.deleteFramebuffer(b.__webglFramebuffer[ae]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)e.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let ae=0;ae<b.__webglColorRenderbuffer.length;ae++)if(b.__webglColorRenderbuffer[ae])e.deleteRenderbuffer(b.__webglColorRenderbuffer[ae])}if(b.__webglDepthRenderbuffer)e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let he=C.textures;for(let ae=0,ge=he.length;ae<ge;ae++){let ve=i.get(he[ae]);if(ve.__webglTexture)e.deleteTexture(ve.__webglTexture),o.memory.textures--;i.remove(he[ae])}i.remove(C)}let W=0;function ee(){W=0}function ye(){return W}function B(C){W=C}function L(){let C=W;if(C>=s.maxTextures)et("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures);return W+=1,C}function J(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function O(C,b){let q=i.get(C);if(C.isVideoTexture)Ze(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let he=C.image;if(he===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(q,C,b);return}}else if(C.isExternalTexture)q.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,q.__webglTexture,e.TEXTURE0+b)}function H(C,b){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){Ct(q,C,b);return}else if(C.isExternalTexture)q.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,q.__webglTexture,e.TEXTURE0+b)}function j(C,b){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){Ct(q,C,b);return}n.bindTexture(e.TEXTURE_3D,q.__webglTexture,e.TEXTURE0+b)}function se(C,b){let q=i.get(C);if(C.version>0&&q.__version!==C.version){Ue(q,C,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture,e.TEXTURE0+b)}let ue={[Fd]:e.REPEAT,[pa]:e.CLAMP_TO_EDGE,[Bd]:e.MIRRORED_REPEAT},pe={[Fn]:e.NEAREST,[ma]:e.NEAREST_MIPMAP_NEAREST,[oc]:e.NEAREST_MIPMAP_LINEAR,[Zn]:e.LINEAR,[kd]:e.LINEAR_MIPMAP_NEAREST,[fr]:e.LINEAR_MIPMAP_LINEAR},de={[$d]:e.NEVER,[$c]:e.ALWAYS,[Zd]:e.LESS,[qc]:e.LEQUAL,[Kd]:e.EQUAL,[Yc]:e.GEQUAL,[Jd]:e.GREATER,[jd]:e.NOTEQUAL};function Pe(C,b){let{magFilter:q,minFilter:he}=b;if(b.type===Mi&&b.format!==Ps&&b.format!==ki&&t.has("OES_texture_float_linear")===!1){if(q!==Fn||he!==Fn&&he!==ma)yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");q=Fn,he=he!==Fn&&he!==Zn&&b.mipmaps.length>0?ma:Fn}if(e.texParameteri(C,e.TEXTURE_WRAP_S,ue[b.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,ue[b.wrapT]),C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texParameteri(C,e.TEXTURE_WRAP_R,ue[b.wrapR]);if(e.texParameteri(C,e.TEXTURE_MAG_FILTER,pe[q]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,pe[he]),b.compareFunction)e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,de[b.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Fn)return;if(b.minFilter!==oc&&b.minFilter!==fr)return;if(b.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let ae=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ve(C,b){let q=!1;if(C.__webglInit===void 0)C.__webglInit=!0,b.addEventListener("dispose",P),T(b);let he=b.source,ae=g.get(he);if(ae===void 0)ae={},g.set(he,ae);let ge=J(b);if(ge!==C.__cacheKey){if(ae[ge]===void 0)ae[ge]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,q=!0;ae[ge].usedTimes++;let ve=ae[C.__cacheKey];if(ve!==void 0){if(ae[C.__cacheKey].usedTimes--,ve.usedTimes===0)G(b)}C.__cacheKey=ge,C.__webglTexture=ae[ge].texture}return q}function Ke(C,b,q){return Math.floor(Math.floor(C/q)/b)}function _t(C,b,q,he){let ge=C.updateRanges;if(ge.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,q,he,b.data);else{ge.sort((qe,I)=>qe.start-I.start);let ve=0;for(let qe=1;qe<ge.length;qe++){let I=ge[ve],ie=ge[qe],le=I.start+I.count,fe=Ke(ie.start,b.width,4),we=Ke(I.start,b.width,4);if(ie.start<=le+1&&fe===we&&Ke(ie.start+ie.count-1,b.width,4)===fe)I.count=Math.max(I.count,ie.start+ie.count-I.start);else++ve,ge[ve]=ie}ge.length=ve+1;let ne=n.getParameter(e.UNPACK_ROW_LENGTH),re=n.getParameter(e.UNPACK_SKIP_PIXELS),xe=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let qe=0,I=ge.length;qe<I;qe++){let ie=ge[qe],le=Math.floor(ie.start/4),fe=Math.ceil(ie.count/4),we=le%b.width,Ee=Math.floor(le/b.width),Le=fe,_e=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,we),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ee),n.texSubImage2D(e.TEXTURE_2D,0,we,Ee,Le,1,q,he,b.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,ne),n.pixelStorei(e.UNPACK_SKIP_PIXELS,re),n.pixelStorei(e.UNPACK_SKIP_ROWS,xe)}}function Ct(C,b,q){let he=e.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)he=e.TEXTURE_2D_ARRAY;if(b.isData3DTexture)he=e.TEXTURE_3D;let ae=Ve(C,b),ge=b.source;n.bindTexture(he,C.__webglTexture,e.TEXTURE0+q);let ve=i.get(ge);if(ge.version!==ve.__version||ae===!0){if(n.activeTexture(e.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let _e=bt.getPrimaries(bt.workingColorSpace),lt=b.colorSpace===Ds?null:bt.getPrimaries(b.colorSpace),ze=b.colorSpace===Ds||_e===lt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let re=M(b.image,!1,s.maxTextureSize);re=ot(b,re);let xe=r.convert(b.format,b.colorSpace),qe=r.convert(b.type),I=A(b.internalFormat,xe,qe,b.normalized,b.colorSpace,b.isVideoTexture);Pe(he,b);let ie,le=b.mipmaps,fe=b.isVideoTexture!==!0,we=ve.__version===void 0||ae===!0,Ee=ge.dataReady,Le=x(b,re);if(b.isDepthTexture){if(I=d(b.format===ki,b.type),we)if(fe)n.texStorage2D(e.TEXTURE_2D,1,I,re.width,re.height);else n.texImage2D(e.TEXTURE_2D,0,I,re.width,re.height,0,xe,qe,null)}else if(b.isDataTexture)if(le.length>0){if(fe&&we)n.texStorage2D(e.TEXTURE_2D,Le,I,le[0].width,le[0].height);for(let _e=0,lt=le.length;_e<lt;_e++)if(ie=le[_e],fe){if(Ee)n.texSubImage2D(e.TEXTURE_2D,_e,0,0,ie.width,ie.height,xe,qe,ie.data)}else n.texImage2D(e.TEXTURE_2D,_e,I,ie.width,ie.height,0,xe,qe,ie.data);b.generateMipmaps=!1}else if(fe){if(we)n.texStorage2D(e.TEXTURE_2D,Le,I,re.width,re.height);if(Ee)_t(b,re,xe,qe)}else n.texImage2D(e.TEXTURE_2D,0,I,re.width,re.height,0,xe,qe,re.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(fe&&we)n.texStorage3D(e.TEXTURE_2D_ARRAY,Le,I,le[0].width,le[0].height,re.depth);for(let _e=0,lt=le.length;_e<lt;_e++)if(ie=le[_e],b.format!==Bi)if(xe!==null)if(fe){if(Ee)if(b.layerUpdates.size>0){let ze=Ph(ie.width,ie.height,b.format,b.type);for(let Te of b.layerUpdates){let pt=ie.data.subarray(Te*ze/ie.data.BYTES_PER_ELEMENT,(Te+1)*ze/ie.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,_e,0,0,Te,ie.width,ie.height,1,xe,pt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,_e,0,0,0,ie.width,ie.height,re.depth,xe,ie.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,_e,I,ie.width,ie.height,re.depth,0,ie.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(fe){if(Ee)n.texSubImage3D(e.TEXTURE_2D_ARRAY,_e,0,0,0,ie.width,ie.height,re.depth,xe,qe,ie.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,_e,I,ie.width,ie.height,re.depth,0,xe,qe,ie.data);if(b.layerUpdates.size>0)b.clearLayerUpdates()}else{if(fe&&we)n.texStorage2D(e.TEXTURE_2D,Le,I,le[0].width,le[0].height);for(let _e=0,lt=le.length;_e<lt;_e++)if(ie=le[_e],b.format!==Bi)if(xe!==null)if(fe){if(Ee)n.compressedTexSubImage2D(e.TEXTURE_2D,_e,0,0,ie.width,ie.height,xe,ie.data)}else n.compressedTexImage2D(e.TEXTURE_2D,_e,I,ie.width,ie.height,0,ie.data);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(fe){if(Ee)n.texSubImage2D(e.TEXTURE_2D,_e,0,0,ie.width,ie.height,xe,qe,ie.data)}else n.texImage2D(e.TEXTURE_2D,_e,I,ie.width,ie.height,0,xe,qe,ie.data)}else if(b.isDataArrayTexture)if(fe){if(we)n.texStorage3D(e.TEXTURE_2D_ARRAY,Le,I,re.width,re.height,re.depth);if(Ee)if(b.layerUpdates.size>0){let _e=Ph(re.width,re.height,b.format,b.type);for(let lt of b.layerUpdates){let ze=re.data.subarray(lt*_e/re.data.BYTES_PER_ELEMENT,(lt+1)*_e/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,lt,re.width,re.height,1,xe,qe,ze)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,xe,qe,re.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,I,re.width,re.height,re.depth,0,xe,qe,re.data);else if(b.isData3DTexture)if(fe){if(we)n.texStorage3D(e.TEXTURE_3D,Le,I,re.width,re.height,re.depth);if(Ee)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,xe,qe,re.data)}else n.texImage3D(e.TEXTURE_3D,0,I,re.width,re.height,re.depth,0,xe,qe,re.data);else if(b.isFramebufferTexture){if(we)if(fe)n.texStorage2D(e.TEXTURE_2D,Le,I,re.width,re.height);else{let _e=re.width,lt=re.height;for(let ze=0;ze<Le;ze++)n.texImage2D(e.TEXTURE_2D,ze,I,_e,lt,0,xe,qe,null),_e>>=1,lt>>=1}}else if(b.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let _e=e.canvas;if(_e.getAttribute("content")!=="drawable")_e.setAttribute("content","drawable");if(!re.hasAttribute("drawable"))re.setAttribute("drawable","");if(re.parentNode!==_e){_e.appendChild(re),f.add(b),_e.onpaint=(pt)=>{let Yt=pt.changedElements;for(let Xn of f)if(Yt.includes(Xn.image))Xn.needsUpdate=!0},_e.requestPaint();return}let lt;try{lt=_e.getElementImageDefaultSize(re)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;_e.requestPaint();return}let ze=Math.ceil(lt.width),Te=Math.ceil(lt.height);if(ze===0||Te===0)return;if(we||C.__width!==ze||C.__height!==Te)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ze,Te,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=ze,C.__height=Te;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,re,{width:ze,height:Te}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(le.length>0){if(fe&&we){let _e=dn(le[0]);n.texStorage2D(e.TEXTURE_2D,Le,I,_e.width,_e.height)}for(let _e=0,lt=le.length;_e<lt;_e++)if(ie=le[_e],fe){if(Ee)n.texSubImage2D(e.TEXTURE_2D,_e,0,0,xe,qe,ie)}else n.texImage2D(e.TEXTURE_2D,_e,I,xe,qe,ie);b.generateMipmaps=!1}else if(fe){if(we){let _e=dn(re);n.texStorage2D(e.TEXTURE_2D,Le,I,_e.width,_e.height)}if(Ee)n.texSubImage2D(e.TEXTURE_2D,0,0,0,xe,qe,re)}else n.texImage2D(e.TEXTURE_2D,0,I,xe,qe,re);if(R(b)&&b.mipmapsAutoUpdate===!0)w(he);if(ve.__version=ge.version,b.onUpdate)b.onUpdate(b)}C.__version=b.version}function Ue(C,b,q){if(b.image.length!==6)return;let he=Ve(C,b),ae=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+q);let ge=i.get(ae);if(ae.version!==ge.__version||he===!0){n.activeTexture(e.TEXTURE0+q);let ve=bt.getPrimaries(bt.workingColorSpace),ne=b.colorSpace===Ds?null:bt.getPrimaries(b.colorSpace),re=b.colorSpace===Ds||ve===ne?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let xe=b.isCompressedTexture||b.image[0].isCompressedTexture,qe=b.image[0]&&b.image[0].isDataTexture,I=[];for(let Te=0;Te<6;Te++){if(!xe&&!qe)I[Te]=M(b.image[Te],!0,s.maxCubemapSize);else I[Te]=qe?b.image[Te].image:b.image[Te];I[Te]=ot(b,I[Te])}let ie=I[0],le=r.convert(b.format,b.colorSpace),fe=r.convert(b.type),we=A(b.internalFormat,le,fe,b.normalized,b.colorSpace),Ee=b.isVideoTexture!==!0,Le=ge.__version===void 0||he===!0,_e=ae.dataReady,lt=x(b,ie);Pe(e.TEXTURE_CUBE_MAP,b);let ze;if(b.isDepthTexture){if(we=d(b.format===ki,b.type),Le)if(Ee)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,we,ie.width,ie.height);else for(let Te=0;Te<6;Te++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,ie.width,ie.height,0,le,fe,null)}else if(xe){if(Ee&&Le)n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,we,ie.width,ie.height);for(let Te=0;Te<6;Te++){ze=I[Te].mipmaps;for(let pt=0;pt<ze.length;pt++){let Yt=ze[pt];if(b.format!==Bi)if(le!==null)if(Ee){if(_e)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt,0,0,Yt.width,Yt.height,le,Yt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt,we,Yt.width,Yt.height,0,Yt.data);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ee){if(_e)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt,0,0,Yt.width,Yt.height,le,fe,Yt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt,we,Yt.width,Yt.height,0,le,fe,Yt.data)}}}else{if(ze=b.mipmaps,Ee&&Le){if(ze.length>0)lt++;let Te=dn(I[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,we,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(qe){if(Ee){if(_e)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,I[Te].width,I[Te].height,le,fe,I[Te].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,I[Te].width,I[Te].height,0,le,fe,I[Te].data);for(let pt=0;pt<ze.length;pt++){let Xn=ze[pt].image[Te].image;if(Ee){if(_e)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt+1,0,0,Xn.width,Xn.height,le,fe,Xn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt+1,we,Xn.width,Xn.height,0,le,fe,Xn.data)}}else{if(Ee){if(_e)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,le,fe,I[Te])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,le,fe,I[Te]);for(let pt=0;pt<ze.length;pt++){let Yt=ze[pt];if(Ee){if(_e)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt+1,0,0,le,fe,Yt.image[Te])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,pt+1,we,le,fe,Yt.image[Te])}}}if(R(b)&&b.mipmapsAutoUpdate===!0)w(e.TEXTURE_CUBE_MAP);if(ge.__version=ae.version,b.onUpdate)b.onUpdate(b)}C.__version=b.version}function it(C,b,q,he,ae,ge){let ve=r.convert(q.format,q.colorSpace),ne=r.convert(q.type),re=A(q.internalFormat,ve,ne,q.normalized,q.colorSpace),xe=i.get(b),qe=i.get(q);if(qe.__renderTarget=b,!xe.__hasExternalTextures){let I=Math.max(1,b.width>>ge),ie=Math.max(1,b.height>>ge);if(ae===e.TEXTURE_3D||ae===e.TEXTURE_2D_ARRAY)n.texImage3D(ae,ge,re,I,ie,b.depth,0,ve,ne,null);else n.texImage2D(ae,ge,re,I,ie,0,ve,ne,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,C),Pt(b))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,he,ae,qe.__webglTexture,0,me(b));else if(ae===e.TEXTURE_2D||ae>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,he,ae,qe.__webglTexture,ge);n.bindFramebuffer(e.FRAMEBUFFER,null)}function St(C,b,q){if(e.bindRenderbuffer(e.RENDERBUFFER,C),b.depthBuffer){let he=b.depthTexture,ae=he&&he.isDepthTexture?he.type:null,ge=d(b.stencilBuffer,ae),ve=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(Pt(b))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(b),ge,b.width,b.height);else if(q)e.renderbufferStorageMultisample(e.RENDERBUFFER,me(b),ge,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,ge,b.width,b.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ve,e.RENDERBUFFER,C)}else{let he=b.textures;for(let ae=0;ae<he.length;ae++){let ge=he[ae],ve=r.convert(ge.format,ge.colorSpace),ne=r.convert(ge.type),re=A(ge.internalFormat,ve,ne,ge.normalized,ge.colorSpace);if(Pt(b))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(b),re,b.width,b.height);else if(q)e.renderbufferStorageMultisample(e.RENDERBUFFER,me(b),re,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,re,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Nt(C,b,q){let he=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(b.depthTexture);ae.__renderTarget=b;let ge=he?b.depthTexture.image[0]:b.depthTexture.image;if(!ae.__webglTexture||ge.width!==b.width||ge.height!==b.height)ge.width=b.width,ge.height=b.height,b.depthTexture.needsUpdate=!0;if(he)se(b.depthTexture,0);else O(b.depthTexture,0);let ve=ae.__webglTexture,ne=me(b),re=he?e.TEXTURE_CUBE_MAP_POSITIVE_X+q:e.TEXTURE_2D,xe=b.depthTexture.format===ki?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ps)if(Pt(b))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,re,ve,0,ne);else e.framebufferTexture2D(e.FRAMEBUFFER,xe,re,ve,0);else if(b.depthTexture.format===ki)if(Pt(b))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,re,ve,0,ne);else e.framebufferTexture2D(e.FRAMEBUFFER,xe,re,ve,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(C){let b=i.get(C),q=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let he=C.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(he){let ae=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,he.removeEventListener("dispose",ae)};he.addEventListener("dispose",ae),b.__depthDisposeCallback=ae}b.__boundDepthTexture=he}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let he=0;he<6;he++)Nt(b.__webglFramebuffer[he],C,he);else if(C.texture.mipmaps.length>0)Nt(b.__webglFramebuffer[0],C,0);else Nt(b.__webglFramebuffer,C,0);else if(q){b.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[he]),b.__webglDepthbuffer[he]===void 0)b.__webglDepthbuffer[he]=e.createRenderbuffer(),St(b.__webglDepthbuffer[he],C,!1);else{let ae=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer[he];e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,ge)}}else{if(C.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer);if(b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),St(b.__webglDepthbuffer,C,!1);else{let ae=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,ge)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function un(C,b,q){let he=i.get(C);if(b!==void 0)it(he.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(q!==void 0)qt(C)}function v(C){let b=C.texture,q=i.get(C),he=i.get(b);C.addEventListener("dispose",k),T(C);let ae=C.textures,ge=C.isWebGLCubeRenderTarget===!0,ve=ae.length>1;if(!ve){if(he.__webglTexture===void 0)he.__webglTexture=e.createTexture();he.__version=b.version,o.memory.textures++}if(ge){q.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0){q.__webglFramebuffer[ne]=[];for(let re=0;re<b.mipmaps.length;re++)q.__webglFramebuffer[ne][re]=e.createFramebuffer()}else q.__webglFramebuffer[ne]=e.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let ne=0;ne<b.mipmaps.length;ne++)q.__webglFramebuffer[ne]=e.createFramebuffer()}else q.__webglFramebuffer=e.createFramebuffer();if(ve)for(let ne=0,re=ae.length;ne<re;ne++){let xe=i.get(ae[ne]);if(xe.__webglTexture===void 0)xe.__webglTexture=e.createTexture(),o.memory.textures++}if(C.samples>0&&Pt(C)===!1){q.__webglMultisampledFramebuffer=e.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){let re=ae[ne];q.__webglColorRenderbuffer[ne]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,q.__webglColorRenderbuffer[ne]);let xe=r.convert(re.format,re.colorSpace),qe=r.convert(re.type),I=A(re.internalFormat,xe,qe,re.normalized,re.colorSpace,C.isXRRenderTarget===!0),ie=me(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,I,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,q.__webglColorRenderbuffer[ne])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer)q.__webglDepthRenderbuffer=e.createRenderbuffer(),St(q.__webglDepthRenderbuffer,C,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ge){n.bindTexture(e.TEXTURE_CUBE_MAP,he.__webglTexture),Pe(e.TEXTURE_CUBE_MAP,b);for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)it(q.__webglFramebuffer[ne][re],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,re);else it(q.__webglFramebuffer[ne],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);if(R(b))w(e.TEXTURE_CUBE_MAP);else if(b.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}else if(ve){for(let ne=0,re=ae.length;ne<re;ne++){let xe=ae[ne],qe=i.get(xe),I=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)I=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(I,qe.__webglTexture),Pe(I,xe),it(q.__webglFramebuffer,C,xe,e.COLOR_ATTACHMENT0+ne,I,0),R(xe))w(I)}n.unbindTexture()}else{let ne=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)ne=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ne,he.__webglTexture),Pe(ne,b),b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)it(q.__webglFramebuffer[re],C,b,e.COLOR_ATTACHMENT0,ne,re);else it(q.__webglFramebuffer,C,b,e.COLOR_ATTACHMENT0,ne,0);if(R(b))w(ne);else if(b.mipmaps.length>0)e.texParameteri(ne,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}if(C.depthBuffer)qt(C)}function $e(C){let b=C.textures;for(let q=0,he=b.length;q<he;q++){let ae=b[q];if(R(ae)&&ae.mipmapsAutoUpdate===!0){let ge=E(C),ve=i.get(ae).__webglTexture;n.bindTexture(ge,ve),w(ge),n.unbindTexture()}}}let Ne=[];function Tt(C){if(C.samples>0){if(Pt(C)===!1){let{textures:b,width:q,height:he}=C,ae=e.COLOR_BUFFER_BIT,ge=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=i.get(C),ne=b.length>1;if(ne)for(let xe=0;xe<b.length;xe++)n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let xe=0;xe<b.length;xe++){if(C.resolveDepthBuffer){if(C.depthBuffer)ae|=e.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)ae|=e.STENCIL_BUFFER_BIT}if(ne){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let qe=i.get(b[xe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,qe,0)}if(e.blitFramebuffer(0,0,q,he,0,0,q,he,ae,e.NEAREST),l===!0){if(Ne.length=0,Ne.push(e.COLOR_ATTACHMENT0+xe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)Ne.push(ge);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ne)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ne)for(let xe=0;xe<b.length;xe++){n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let qe=i.get(b[xe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,qe,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function me(C){return Math.min(s.maxSamples,C.samples)}function Pt(C){let b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ze(C){let b=o.render.frame;if(h.get(C)!==b)h.set(C,b),C.update()}function ot(C,b){let{colorSpace:q,format:he,type:ae}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return b;if(q!==Wc&&q!==Ds)if(bt.getTransfer(q)===Ot){if(he!==Bi||ae!==ci)et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else tt("WebGLTextures: Unsupported texture color space:",q);return b}function dn(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)c.width=C.displayWidth,c.height=C.displayHeight;else c.width=C.width,c.height=C.height;return c}this.allocateTextureUnit=L,this.resetTextureUnits=ee,this.getTextureUnits=ye,this.setTextureUnits=B,this.setTexture2D=O,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=se,this.rebindTextures=un,this.setupRenderTarget=v,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Pt,this.dispose=V}function Xb(e,t){function n(i,s=Ds){let r,o=bt.getTransfer(s);if(i===ci)return e.UNSIGNED_BYTE;if(i===lc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===cc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Vd)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Hd)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===zd)return e.BYTE;if(i===Gd)return e.SHORT;if(i===Jr)return e.UNSIGNED_SHORT;if(i===ac)return e.INT;if(i===ss)return e.UNSIGNED_INT;if(i===Mi)return e.FLOAT;if(i===wi)return e.HALF_FLOAT;if(i===Wd)return e.ALPHA;if(i===Xd)return e.RGB;if(i===Bi)return e.RGBA;if(i===Ps)return e.DEPTH_COMPONENT;if(i===ki)return e.DEPTH_STENCIL;if(i===qd)return e.RED;if(i===hc)return e.RED_INTEGER;if(i===Is)return e.RG;if(i===uc)return e.RG_INTEGER;if(i===dc)return e.RGBA_INTEGER;if(i===ga||i===_a||i===xa||i===ba)if(o===Ot)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fc||i===pc||i===mc||i===gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_c||i===xc||i===bc||i===yc||i===vc||i===ya||i===Sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_c||i===xc)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yc)return r.COMPRESSED_R11_EAC;if(i===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ya)return r.COMPRESSED_RG11_EAC;if(i===Sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Mc||i===wc||i===Tc||i===Ac||i===Ec||i===Rc||i===Cc||i===Pc||i===Ic||i===Dc||i===Nc||i===Lc||i===Uc||i===Oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ac)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ec)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ic)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fc||i===Bc||i===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Fc)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zc||i===Gc||i===va||i===Vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Cs)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var qb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yb=`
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

}`;class Jf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Da(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Gi({vertexShader:qb,fragmentShader:Yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new Bn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jf extends Ti{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,f=null,u=null,g=null,_=typeof XRWebGLBinding<"u",S=new Jf,p={},m=t.getContextAttributes(),M=null,R=null,w=[],E=[],A=new Ie,d=null,x=null,T=new _n;T.viewport=new zt;let D=new _n;D.viewport=new zt;let P=[T,D],k=new Eh,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let J=w[L];if(J===void 0)J=new to,w[L]=J;return J.getTargetRaySpace()},this.getControllerGrip=function(L){let J=w[L];if(J===void 0)J=new to,w[L]=J;return J.getGripSpace()},this.getHand=function(L){let J=w[L];if(J===void 0)J=new to,w[L]=J;return J.getHandSpace()};function V(L){let J=E.indexOf(L.inputSource);if(J===-1)return;let O=w[J];if(O!==void 0)O.update(L.inputSource,L.frame,l||r),O.dispatchEvent({type:L.type,data:L.inputSource})}function Q(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",G);for(let L=0;L<w.length;L++){let J=E[L];if(J===null)continue;E[L]=null,w[L].disconnect(J)}F=null,z=null,S.reset();for(let L in p)delete p[L];if(e.setRenderTarget(M),u=null,f=null,h=null,i=null,R=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(d),e.setSize(A.width,A.height,!1),x!==null){let L=x.camera;L.fov=x.fov,L.zoom=x.zoom,L.updateProjectionMatrix(),x=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){if(s=L,n.isPresenting===!0)et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){if(o=L,n.isPresenting===!0)et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){if(h===null&&_)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(L){if(i=L,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",G),m.xrCompatible!==!0)await t.makeXRCompatible();if(d=e.getPixelRatio(),e.getSize(A),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let O={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,O),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),R=new Kn(u.framebufferWidth,u.framebufferHeight,{format:Bi,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let O=null,H=null,j=null;if(m.depth)j=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,O=m.stencil?ki:Ps,H=m.stencil?Cs:ss;let se={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(se),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),R=new Kn(f.textureWidth,f.textureHeight,{format:Bi,type:ci,depthTexture:new os(f.textureWidth,f.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),B.setContext(i),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function G(L){for(let J=0;J<L.removed.length;J++){let O=L.removed[J],H=E.indexOf(O);if(H>=0)E[H]=null,w[H].disconnect(O)}for(let J=0;J<L.added.length;J++){let O=L.added[J],H=E.indexOf(O);if(H===-1){for(let se=0;se<w.length;se++)if(se>=E.length){E.push(O),H=se;break}else if(E[se]===null){E[se]=O,H=se;break}if(H===-1)break}let j=w[H];if(j)j.connect(O)}}function K(L,J){if(J===null)L.matrixWorld.copy(L.matrix);else L.matrixWorld.multiplyMatrices(J.matrixWorld,L.matrix);L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(i===null)return;let{near:J,far:O}=L;if(S.texture!==null){if(S.depthNear>0)J=S.depthNear;if(S.depthFar>0)O=S.depthFar}if(k.near=D.near=T.near=J,k.far=D.far=T.far=O,F!==k.near||z!==k.far)i.updateRenderState({depthNear:k.near,depthFar:k.far}),F=k.near,z=k.far;k.layers.mask=L.layers.mask|6,T.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let H=L.parent,j=k.cameras;K(k,H);for(let se=0;se<j.length;se++)K(j[se],H);if(k.projectionMatrix.copy(T.projectionMatrix),k.projectionMatrixInverse.copy(T.projectionMatrixInverse),x===null&&L.isPerspectiveCamera)x={camera:L,fov:L.fov,zoom:L.zoom};W(L,k,H)};function W(L,J,O){if(O===null)L.matrix.copy(J.matrixWorld);else L.matrix.copy(O.matrixWorld),L.matrix.invert(),L.matrix.multiply(J.matrixWorld);if(L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(J.projectionMatrix),L.projectionMatrixInverse.copy(J.projectionMatrixInverse),L.isPerspectiveCamera)L.fov=cr*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1}this.getCamera=function(){return k},this.getFoveation=function(){if(f===null&&u===null)return;return a},this.setFoveation=function(L){if(a=L,f!==null)f.fixedFoveation=L;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=L},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(k)},this.getCameraTexture=function(L){return p[L]};let ee=null;function ye(L,J){if(c=J.getViewerPose(l||r),g=J,c!==null){let O=c.views;if(u!==null)e.setRenderTargetFramebuffer(R,u.framebuffer),e.setRenderTarget(R);let H=!1;if(O.length!==k.cameras.length)k.cameras.length=0,H=!0;for(let pe=0;pe<O.length;pe++){let de=O[pe],Pe=null;if(u!==null)Pe=u.getViewport(de);else{let Ke=h.getViewSubImage(f,de);if(Pe=Ke.viewport,pe===0)e.setRenderTargetTextures(R,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(R)}let Ve=P[pe];if(Ve===void 0)Ve=new _n,Ve.layers.enable(pe),Ve.viewport=new zt,P[pe]=Ve;if(Ve.matrix.fromArray(de.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(de.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),pe===0)k.matrix.copy(Ve.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);if(H===!0)k.cameras.push(Ve)}let j=i.enabledFeatures;if(j&&j.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let pe=h.getDepthInformation(O[0]);if(pe&&pe.isValid&&pe.texture)S.init(pe,i.renderState)}if(j&&j.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let pe=0;pe<O.length;pe++){let de=O[pe].camera;if(de){let Pe=p[de];if(!Pe)Pe=new Da,p[de]=Pe;let Ve=h.getCameraImage(de);Pe.sourceTexture=Ve}}}}for(let O=0;O<w.length;O++){let H=E[O],j=w[O];if(H!==null&&j!==void 0)j.update(H,J,l||r)}if(ee)ee(L,J);if(J.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:J});g=null}let B=new Uf;B.setAnimationLoop(ye),this.setAnimationLoop=function(L){ee=L},this.dispose=function(){}}}var $b=new Dt,Qf=new st;Qf.set(-1,0,0,0,1,0,0,0,1);function Zb(e,t){function n(p,m){if(p.matrixAutoUpdate===!0)p.updateMatrix();m.value.copy(p.matrix)}function i(p,m){if(m.color.getRGB(p.fogColor.value,dh(e)),m.isFog)p.fogNear.value=m.near,p.fogFar.value=m.far;else if(m.isFogExp2)p.fogDensity.value=m.density}function s(p,m,M,R,w){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(p,m);else if(m.isMeshLambertMaterial){if(r(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(p,m),f(p,m);else if(m.isMeshPhongMaterial){if(r(p,m),h(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(p,m),u(p,m),m.isMeshPhysicalMaterial)g(p,m,w)}else if(m.isMeshMatcapMaterial)r(p,m),_(p,m);else if(m.isMeshDepthMaterial)r(p,m);else if(m.isMeshDistanceMaterial)r(p,m),S(p,m);else if(m.isMeshNormalMaterial)r(p,m);else if(m.isLineBasicMaterial){if(o(p,m),m.isLineDashedMaterial)a(p,m)}else if(m.isPointsMaterial)l(p,m,M,R);else if(m.isSpriteMaterial)c(p,m);else if(m.isShadowMaterial)p.color.value.copy(m.color),p.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(p,m){if(p.opacity.value=m.opacity,m.color)p.diffuse.value.copy(m.color);if(m.emissive)p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.bumpMap){if(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===xn)p.bumpScale.value*=-1}if(m.normalMap){if(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===xn)p.normalScale.value.negate()}if(m.displacementMap)p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias;if(m.emissiveMap)p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform);if(m.specularMap)p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest;let M=t.get(m),{envMap:R,envMapRotation:w}=M;if(R){if(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4($b.makeRotationFromEuler(w)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(Qf);p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio}if(m.lightMap)p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform);if(m.aoMap)p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform)}function o(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map)p.map.value=m.map,n(m.map,p.mapTransform)}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,R){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=R*0.5,m.map)p.map.value=m.map,n(m.map,p.uvTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function c(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,0.0001)}function f(p,m){if(m.gradientMap)p.gradientMap.value=m.gradientMap}function u(p,m){if(p.metalness.value=m.metalness,m.metalnessMap)p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=m.roughness,m.roughnessMap)p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform);if(m.envMap)p.envMapIntensity.value=m.envMapIntensity}function g(p,m,M){if(p.ior.value=m.ior,m.diffuseRoughness>0){if(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(m.sheen>0){if(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform);if(m.sheenRoughnessMap)p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform);if(m.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn)p.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)p.dispersion.value=m.dispersion;if(m.retroreflectivity>0)p.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform);if(m.iridescenceThicknessMap)p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(m.transmission>0){if(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap)p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=m.thickness,m.thicknessMap)p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap)p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform);if(m.specularIntensityMap)p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform)}function _(p,m){if(m.matcap)p.matcap.value=m.matcap}function S(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Kb(e,t,n,i){let s={},r={};function o(M,R){let w=R.program;i.uniformBlockBinding(M,w,s[M.id])}function a(M,R){let w=s[M.id];if(w===void 0)_(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",p);let E=R.program;i.updateUBOMapping(M,E);let A=t.render.frame;if(r[M.id]!==A)c(M),r[M.id]=A}function l(M){let R=e.createBuffer(),{__size:w,usage:E}=M;return e.bindBuffer(e.UNIFORM_BUFFER,R),e.bufferData(e.UNIFORM_BUFFER,w,E),e.bindBuffer(e.UNIFORM_BUFFER,null),R}function c(M){let R=s[M.id],{uniforms:w,__cache:E}=M;e.bindBuffer(e.UNIFORM_BUFFER,R);for(let A=0,d=w.length;A<d;A++){let x=w[A];if(Array.isArray(x))for(let T=0,D=x.length;T<D;T++)h(x[T],A,T,E);else h(x,A,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(M,R,w,E){if(u(M,R,w,E)===!0){let{__offset:A,value:d}=M;if(Array.isArray(d)){let x=0;for(let T=0;T<d.length;T++){let D=d[T],P=S(D,!0);f(D,M.__data,x),x+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,M.__data)}}function f(M,R,w){if(typeof M==="number"||typeof M==="boolean")R[w]=M;else if(M.isMatrix3)R[w]=M.elements[0],R[w+1]=M.elements[1],R[w+2]=M.elements[2],R[w+3]=0,R[w+4]=M.elements[3],R[w+5]=M.elements[4],R[w+6]=M.elements[5],R[w+7]=0,R[w+8]=M.elements[6],R[w+9]=M.elements[7],R[w+10]=M.elements[8],R[w+11]=0;else if(ArrayBuffer.isView(M))R.set(M.subarray(0,R.length-w),w);else M.toArray(R,w)}function u(M,R,w,E){let A=M.value,d=R+"_"+w;if(Array.isArray(A)){if(E[d]===void 0)E[d]=[];let x=E[d],T=!1;for(let D=0;D<A.length;D++)if(g(A[D],x,D)===!0)T=!0;return T}return g(A,E,d)}function g(M,R,w){if(R[w]===void 0){if(typeof M==="number"||typeof M==="boolean")R[w]=M;else if(ArrayBuffer.isView(M))R[w]=M.slice();else R[w]=M.clone();return!0}else{let E=R[w];if(typeof M==="number"||typeof M==="boolean"){if(E!==M)return R[w]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function _(M){let R=M.uniforms,w=0,E=16;for(let d=0,x=R.length;d<x;d++){let T=Array.isArray(R[d])?R[d]:[R[d]];for(let D=0,P=T.length;D<P;D++){let k=T[D],F=Array.isArray(k.value)?k.value:[k.value],z=Array.isArray(R[d])||Array.isArray(k.value),V=w;for(let G=0,K=F.length;G<K;G++){let W=F[G],ee=S(W,z),ye=w%E,B=ye%ee.boundary,L=ye+B;if(w+=B,L!==0&&E-L<ee.storage)w+=E-L;if(G===0)V=w;w+=ee.storage}let Q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Q((w-V)/Float32Array.BYTES_PER_ELEMENT),k.__offset=V}}let A=w%E;if(A>0)w+=E-A;return M.__size=w,M.__cache={},this}function S(M,R){let w={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")w.boundary=4,w.storage=4;else if(M.isVector2)w.boundary=8,w.storage=8;else if(M.isVector3||M.isColor)w.boundary=16,w.storage=12;else if(M.isVector4)w.boundary=16,w.storage=16;else if(M.isMatrix3)w.boundary=16,w.storage=48;else if(M.isMatrix4)w.boundary=16,w.storage=64;else if(M.isTexture)et("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))w.boundary=16,w.storage=M.byteLength;else et("WebGLRenderer: Unsupported uniform value type.",M);if(R===!0)w.boundary=16,w.storage=Math.ceil(w.storage/16)*16;return w}function p(M){let R=M.target;R.removeEventListener("dispose",p),e.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let M in s)e.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var Jb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function jb(){if(Ai===null)Ai=new Aa(Jb,16,16,Is,wi),Ai.name="DFG_LUT",Ai.minFilter=Zn,Ai.magFilter=Zn,Ai.wrapS=pa,Ai.wrapT=pa,Ai.generateMipmaps=!1,Ai.needsUpdate=!0;return Ai}class Uh{constructor(e={}){let{canvas:t=Qd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:u=ci}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let _=u,S=new Set([dc,uc,hc]),p=new Set([ci,ss,Jr,Cs,lc,cc]),m=new Uint32Array(4),M=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,E=null,A=[],d=[],x=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,P=null,k=null,F=null,z=null;this._outputColorSpace=jr;let V=0,Q=0,G=null,K=-1,W=null,ee=new zt,ye=new zt,B=null,L=new ut(0),J=0,{width:O,height:H}=t,j=1,se=null,ue=null,pe=new zt(0,0,O,H),de=new zt(0,0,O,H),Pe=!1,Ve=new As,Ke=new Ra,_t=!1,Ct=!1,Ue=new Dt,it=new N,St=new zt,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function un(){return G===null?j:1}let v=n;function $e(y,U){return t.getContext(y,U)}let Ne,Tt,me,Pt,Ze,ot,dn,C,b,q,he,ae,ge,ve,ne,re,xe,qe,I,ie,le,fe,we;try{let y={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${sd}`);if(t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",ze,!1),v===null){if(v=$e("webgl2",y),v===null)if($e("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ee()}catch(y){throw t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),tt("WebGLRenderer: "+y.message),y}function Ee(){if(Ne=new cx(v),Ne.init(),le=new Xb(v,Ne),Tt=new j_(v,Ne,e,le),me=new Hb(v,Ne),Tt.reversedDepthBuffer&&f)me.buffers.depth.setReversed(!0);k=v.createFramebuffer(),F=v.createFramebuffer(),z=v.createFramebuffer(),Pt=new dx(v),Ze=new Cb,ot=new Wb(v,Ne,me,Ze,Tt,le,Pt),dn=new lx(T),C=new ug(v),fe=new K_(v,C),b=new hx(v,C,Pt,fe),q=new px(v,b,C,fe,Pt),qe=new fx(v,Tt,ot),ne=new Q_(Ze),he=new Rb(T,dn,Ne,Tt,fe,ne),ae=new Zb(T,Ze),ge=new Ib,ve=new Fb(Ne),xe=new Z_(T,dn,me,q,g,a),re=new Vb(T,q,Tt),we=new Kb(v,Pt,Tt,me),I=new J_(v,Ne,Pt),ie=new ux(v,Ne,Pt),Pt.programs=he.programs,T.capabilities=Tt,T.extensions=Ne,T.properties=Ze,T.renderLists=ge,T.shadowMap=re,T.state=me,T.info=Pt}if(_!==ci)x=new gx(_,t.width,t.height,o,i,s);let Le=new jf(T,v);this.xr=Le,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let y=Ne.get("WEBGL_lose_context");if(y)y.loseContext()},this.forceContextRestore=function(){let y=Ne.get("WEBGL_lose_context");if(y)y.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(y){if(y===void 0||y===j)return;j=y,this.setSize(O,H,!1)},this.getSize=function(y){return y.set(O,H)},this.setSize=function(y,U,te=!0){if(Le.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}if(O=y,H=U,t.width=Math.floor(y*j),t.height=Math.floor(U*j),te===!0)t.style.width=y+"px",t.style.height=U+"px";if(x!==null)x.setSize(t.width,t.height);this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(O*j,H*j).floor()},this.setDrawingBufferSize=function(y,U,te){if(O=y,H=U,j=te,t.width=Math.floor(y*te),t.height=Math.floor(U*te),x!==null)x.setSize(t.width,t.height);this.setViewport(0,0,y,U)},this.setEffects=function(y){if(_===ci){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ee)},this.getViewport=function(y){return y.copy(pe)},this.setViewport=function(y,U,te,Y){if(y.isVector4)pe.set(y.x,y.y,y.z,y.w);else pe.set(y,U,te,Y);me.viewport(ee.copy(pe).multiplyScalar(un()).round())},this.getScissor=function(y){return y.copy(de)},this.setScissor=function(y,U,te,Y){if(y.isVector4)de.set(y.x,y.y,y.z,y.w);else de.set(y,U,te,Y);me.scissor(ye.copy(de).multiplyScalar(un()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(y){me.setScissorTest(Pe=y)},this.setOpaqueSort=function(y){se=y},this.setTransparentSort=function(y){ue=y},this.getClearColor=function(y){return y.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,te=!0){let Y=0;if(y){let Z=!1;if(G!==null){let Se=G.texture.format;Z=S.has(Se)}if(Z){let Se=G.texture.type,Fe=p.has(Se),Me=xe.getClearColor(),Re=xe.getClearAlpha(),{r:Ye,g:nt,b:xt}=Me;if(Fe)m[0]=Ye,m[1]=nt,m[2]=xt,m[3]=Re,v.clearBufferuiv(v.COLOR,0,m);else M[0]=Ye,M[1]=nt,M[2]=xt,M[3]=Re,v.clearBufferiv(v.COLOR,0,M)}else Y|=v.COLOR_BUFFER_BIT}if(U)Y|=v.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(te)Y|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(Y!==0)v.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),P=y},this.dispose=function(){if(t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),x!==null)x.dispose();xe.dispose(),ge.dispose(),ve.dispose(),ot.dispose(),Ze.dispose(),dn.dispose(),q.dispose(),b.dispose(),fe.dispose(),we.dispose(),he.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",mu),Le.removeEventListener("sessionend",gu),xs.stop()};function _e(y){y.preventDefault(),Jc("WebGLRenderer: Context Lost."),D=!0}function lt(){Jc("WebGLRenderer: Context Restored."),D=!1;let y=Pt.autoReset,U=re.enabled,te=re.autoUpdate,Y=re.needsUpdate,Z=re.type;Ee(),Pt.autoReset=y,re.enabled=U,re.autoUpdate=te,re.needsUpdate=Y,re.type=Z}function ze(y){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Te(y){let U=y.target;U.removeEventListener("dispose",Te),pt(U)}function pt(y){Yt(y),Ze.remove(y)}function Yt(y){let U=Ze.get(y).programs;if(U!==void 0){if(U.forEach(function(te){he.releaseProgram(te)}),y.isShaderMaterial||y.isNodeMaterial)he.releaseShaderCache(y)}}this.renderBufferDirect=function(y,U,te,Y,Z,Se){if(U===null)U=Nt;let Fe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Me=nm(y,U,te,Y,Z);me.setMaterial(Y,Fe);let Re=te.index,Ye=1;if(Y.wireframe===!0){if(Re=b.getWireframeAttribute(te),Re===void 0)return;Ye=2}let nt=te.drawRange,xt=te.attributes.position,ke=nt.start*Ye,mt=(nt.start+nt.count)*Ye;if(Se!==null)ke=Math.max(ke,Se.start*Ye),mt=Math.min(mt,(Se.start+Se.count)*Ye);if(Re!==null)ke=Math.max(ke,0),mt=Math.min(mt,Re.count);else if(xt!==void 0&&xt!==null)ke=Math.max(ke,0),mt=Math.min(mt,xt.count);let Gt=mt-ke;if(Gt<0||Gt===1/0)return;fe.setup(Z,Y,Me,te,Re);let Ft,Ut=I;if(Re!==null)Ft=C.get(Re),Ut=ie,Ut.setIndex(Ft);if(Z.isMesh)if(Y.wireframe===!0)me.setLineWidth(Y.wireframeLinewidth*un()),Ut.setMode(v.LINES);else Ut.setMode(v.TRIANGLES);else if(Z.isLine){let fn=Y.linewidth;if(fn===void 0)fn=1;if(me.setLineWidth(fn*un()),Z.isLineSegments)Ut.setMode(v.LINES);else if(Z.isLineLoop)Ut.setMode(v.LINE_LOOP);else Ut.setMode(v.LINE_STRIP)}else if(Z.isPoints)Ut.setMode(v.POINTS);else if(Z.isSprite)Ut.setMode(v.TRIANGLES);if(Z.isBatchedMesh)if(!Ne.get("WEBGL_multi_draw")){let{_multiDrawStarts:fn,_multiDrawCounts:Be,_multiDrawCount:Mn}=Z,At=Re?C.get(Re).bytesPerElement:1,bs=Ze.get(Y).currentProgram.getUniforms();for(let pn=0;pn<Mn;pn++)bs.setValue(v,"_gl_DrawID",pn),Ut.render(fn[pn]/At,Be[pn])}else Ut.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else if(Z.isInstancedMesh)Ut.renderInstances(ke,Gt,Z.count);else if(te.isInstancedBufferGeometry){let fn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Be=Math.min(te.instanceCount,fn);Ut.renderInstances(ke,Gt,Be)}else Ut.render(ke,Gt)};function Xn(y,U,te,Y){if(P!==null&&y.isNodeMaterial)P.setObject(Y,y);if(_t===!0)ne.setState(y,te,!1);if(y.transparent===!0&&y.side===li&&y.forceSinglePass===!1)y.side=xn,y.needsUpdate=!0,Ur(y,U,Y),y.side=ur,y.needsUpdate=!0,Ur(y,U,Y),y.side=li;else Ur(y,U,Y)}this.compile=function(y,U,te=null){if(te===null)te=y;if(P!==null)P.renderStart(y,U,te);if(E=ve.get(te),E.init(U),d.push(E),te.traverseVisible(function(Z){if(Z.isLight&&Z.layers.test(U.layers)){if(E.pushLight(Z),Z.castShadow)E.pushShadow(Z)}}),y!==te)y.traverseVisible(function(Z){if(Z.isLight&&Z.layers.test(U.layers)){if(E.pushLight(Z),Z.castShadow)E.pushShadow(Z)}});if(E.setupLights(),P!==null)P.updateLights(E.state.lightsArray);if(Ct=this.localClippingEnabled,_t=ne.init(this.clippingPlanes,Ct),_t===!0)ne.setGlobalState(this.clippingPlanes,U);if(P!==null)re.render(E.state.shadowsArray,te,U);let Y=new Set;if(y.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Se=Z.material;if(Se)if(Array.isArray(Se))for(let Fe=0;Fe<Se.length;Fe++){let Me=Se[Fe];Xn(Me,te,U,Z),Y.add(Me)}else Xn(Se,te,U,Z),Y.add(Se)}),E=d.pop(),P!==null)P.renderEnd();return Y},this.compileAsync=function(y,U,te=null){let Y=this.compile(y,U,te);return new Promise((Z)=>{function Se(){if(Y.forEach(function(Fe){let Re=Ze.get(Fe).currentProgram;if(Re===void 0||Re.isReady())Y.delete(Fe)}),Y.size===0){Z(y);return}setTimeout(Se,10)}if(Ne.get("KHR_parallel_shader_compile")!==null)Se();else setTimeout(Se,10)})};let Sl=null;function em(y){if(Sl)Sl(y)}function mu(){xs.stop()}function gu(){xs.start()}let xs=new Uf;if(xs.setAnimationLoop(em),typeof self<"u")xs.setContext(self);this.setAnimationLoop=function(y){Sl=y,Le.setAnimationLoop(y),y===null?xs.stop():xs.start()},Le.addEventListener("sessionstart",mu),Le.addEventListener("sessionend",gu),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(P!==null)P.renderStart(y,U);let te=Le.enabled===!0&&Le.isPresenting===!0,Y=x!==null&&(G===null||te)&&x.begin(T,G);if(y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(U.parent===null&&U.matrixWorldAutoUpdate===!0)U.updateMatrixWorld();if(Le.enabled===!0&&Le.isPresenting===!0&&(x===null||x.isCompositing()===!1)){if(Le.cameraAutoUpdate===!0)Le.updateCamera(U);U=Le.getCamera()}if(y.isScene===!0)y.onBeforeRender(T,y,U,G);if(E=ve.get(y,d.length),E.init(U),E.state.textureUnits=ot.getTextureUnits(),d.push(E),Ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera)Ke.setFromArrayCamera(U);else Ve.setFromProjectionMatrix(Ue,Kc,U.reversedDepth);if(Ct=this.localClippingEnabled,_t=ne.init(this.clippingPlanes,Ct),w=ge.get(y,A.length),w.init(),A.push(w),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Fe=T.xr.getDepthSensingMesh();if(Fe!==null)Ml(Fe,U,-1/0,T.sortObjects)}if(Ml(y,U,0,T.sortObjects),w.finish(),P!==null)P.updateLights(E.state.lightsArray);if(T.sortObjects===!0)w.sort(se,ue);if(qt=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,qt)xe.addToRenderList(w,y);if(this.info.autoReset===!0)this.info.reset();if(_t===!0)ne.beginShadows();let Z=E.state.shadowsArray;if(re.render(Z,y,U),_t===!0)ne.endShadows();if((Y&&x.hasRenderPass())===!1){let Fe=w.opaque,Me=w.transmissive;if(E.setupLights(),U.isArrayCamera){let Re=U.cameras;if(Me.length>0)for(let Ye=0,nt=Re.length;Ye<nt;Ye++){let xt=Re[Ye];xu(Fe,Me,y,xt)}if(qt)xe.render(y);for(let Ye=0,nt=Re.length;Ye<nt;Ye++){let xt=Re[Ye];_u(w,y,xt,xt.viewport)}}else{if(Me.length>0)xu(Fe,Me,y,U);if(qt)xe.render(y);_u(w,y,U)}}if(G!==null&&Q===0)ot.updateMultisampleRenderTarget(G),ot.updateRenderTargetMipmap(G);if(Y)x.end(T);if(y.isScene===!0)y.onAfterRender(T,y,U);if(fe.resetDefaultState(),K=-1,W=null,d.pop(),d.length>0){if(E=d[d.length-1],ot.setTextureUnits(E.state.textureUnits),_t===!0)ne.setGlobalState(T.clippingPlanes,E.state.camera)}else E=null;if(A.pop(),A.length>0)w=A[A.length-1];else w=null;if(P!==null)P.renderEnd()};function Ml(y,U,te,Y){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)te=y.renderOrder;else if(y.isLOD){if(y.autoUpdate===!0)y.update(U)}else if(y.isLight){if(E.pushLight(y),y.castShadow)E.pushShadow(y)}else if(y.isSprite){let Fe=U.isArrayCamera?Ke:Ve;if(!y.frustumCulled||y.intersectsFrustum(Fe)){if(Y)St.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ue);let Me=q.update(y),Re=y.material;if(Re.visible)w.push(y,Me,Re,te,St.z,null,U)}}else if(y.isMesh||y.isLine||y.isPoints){let Fe=U.isArrayCamera?Ke:Ve;if(!y.frustumCulled||y.intersectsFrustum(Fe)){let Me=q.update(y),Re=y.material;if(Y){if(y.boundingSphere!==void 0){if(y.boundingSphere===null)y.computeBoundingSphere();St.copy(y.boundingSphere.center)}else{if(Me.boundingSphere===null)Me.computeBoundingSphere();St.copy(Me.boundingSphere.center)}St.applyMatrix4(y.matrixWorld).applyMatrix4(Ue)}if(Array.isArray(Re)){let Ye=Me.groups;for(let nt=0,xt=Ye.length;nt<xt;nt++){let ke=Ye[nt],mt=Re[ke.materialIndex];if(mt&&mt.visible)w.push(y,Me,mt,te,St.z,ke,U)}}else if(Re.visible)w.push(y,Me,Re,te,St.z,null,U)}}}let Se=y.children;for(let Fe=0,Me=Se.length;Fe<Me;Fe++)Ml(Se[Fe],U,te,Y)}function _u(y,U,te,Y){let{opaque:Z,transmissive:Se,transparent:Fe}=y;if(E.setupLightsView(te),_t===!0)ne.setGlobalState(T.clippingPlanes,te);if(Y)me.viewport(ee.copy(Y));if(Z.length>0)Fo(Z,U,te);if(Se.length>0)Fo(Se,U,te);if(Fe.length>0)Fo(Fe,U,te);me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function xu(y,U,te,Y){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){let ke=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new Kn(1,1,{generateMipmaps:!0,type:ke?wi:ci,minFilter:fr,samples:Math.max(4,Tt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Se=E.state.transmissionRenderTarget[Y.id],Fe=Y.viewport||ee;Se.setSize(Fe.z*T.transmissionResolutionScale,Fe.w*T.transmissionResolutionScale);let Me=T.getRenderTarget(),Re=T.getActiveCubeFace(),Ye=T.getActiveMipmapLevel();if(T.setRenderTarget(Se),T.getClearColor(L),J=T.getClearAlpha(),J<1)T.setClearColor(16777215,0.5);if(T.clear(),qt)xe.render(te);let nt=T.toneMapping;T.toneMapping=Si;let xt=Y.viewport;if(Y.viewport!==void 0)Y.viewport=void 0;if(E.setupLightsView(Y),_t===!0)ne.setGlobalState(T.clippingPlanes,Y);if(Fo(y,te,Y),ot.updateMultisampleRenderTarget(Se),ot.updateRenderTargetMipmap(Se),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let mt=0,Gt=U.length;mt<Gt;mt++){let Ft=U[mt],{object:Ut,geometry:fn,material:Be,group:Mn}=Ft;if(Be.side===li&&Ut.layers.test(Y.layers)){let At=Be.side;Be.side=xn,Be.needsUpdate=!0,bu(Ut,te,Y,fn,Be,Mn),Be.side=At,Be.needsUpdate=!0,ke=!0}}if(ke===!0)ot.updateMultisampleRenderTarget(Se),ot.updateRenderTargetMipmap(Se)}if(T.setRenderTarget(Me,Re,Ye),T.setClearColor(L,J),xt!==void 0)Y.viewport=xt;T.toneMapping=nt}function Fo(y,U,te){let Y=U.isScene===!0?U.overrideMaterial:null;for(let Z=0,Se=y.length;Z<Se;Z++){let Fe=y[Z],{object:Me,geometry:Re,group:Ye}=Fe,nt=Fe.material;if(nt.allowOverride===!0&&Y!==null)nt=Y;if(Me.layers.test(te.layers))bu(Me,U,te,Re,nt,Ye)}}function bu(y,U,te,Y,Z,Se){if(P!==null&&Z.isNodeMaterial)P.setObject(y,Z);if(y.onBeforeRender(T,U,te,Y,Z,Se),y.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Z.onBeforeRender(T,U,te,Y,y,Se),Z.transparent===!0&&Z.side===li&&Z.forceSinglePass===!1)Z.side=xn,Z.needsUpdate=!0,T.renderBufferDirect(te,U,Y,Z,y,Se),Z.side=ur,Z.needsUpdate=!0,T.renderBufferDirect(te,U,Y,Z,y,Se),Z.side=li;else T.renderBufferDirect(te,U,Y,Z,y,Se);y.onAfterRender(T,U,te,Y,Z,Se)}function yu(y){let U=0;for(let te of y)if(te.texture!==null)U++;return U}function Ur(y,U,te){if(U.isScene!==!0)U=Nt;let Y=Ze.get(y),Z=E.state.lights,Se=E.state.shadowsArray,Fe=Z.state.version,Me=he.getParameters(y,Z.state,Se,U,te,E.state.lightProbeGridArray),Re=he.getProgramCacheKey(Me),Ye=Y.programs;Y.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,Y.fog=U.fog;let nt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;if(Y.envMap=dn.get(y.envMap||Y.environment,nt),Y.envMapRotation=Y.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Ye===void 0)y.addEventListener("dispose",Te),Ye=new Map,Y.programs=Ye,Y.programVariants=new Map;let xt=Ye.get(Re);if(xt!==void 0){if(Y.currentProgram===xt&&Y.lightsStateVersion===Fe)return Su(y,Me),xt}else{if(Me.uniforms=he.getUniforms(y),P!==null&&y.isNodeMaterial)P.build(y,te,Me);y.onBeforeCompile(Me,T),xt=he.acquireProgram(Me,Re),Ye.set(Re,xt),Y.uniforms=Me.uniforms}let ke=Y.uniforms;if(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)ke.clippingPlanes=ne.uniform;if(Su(y,Me),Y.needsLights=sm(y),Y.lightsStateVersion=Fe,Y.needsLights)ke.ambientLightColor.value=Z.state.ambient,ke.sunLights.value=Z.state.sun,ke.sunLightShadows.value=Z.state.sunShadow,ke.directionalLights.value=Z.state.directional,ke.directionalLightShadows.value=Z.state.directionalShadow,ke.spotLights.value=Z.state.spot,ke.spotLightShadows.value=Z.state.spotShadow,ke.rectAreaLights.value=Z.state.rectArea,ke.ltc_1.value=Z.state.rectAreaLTC1,ke.ltc_2.value=Z.state.rectAreaLTC2,ke.pointLights.value=Z.state.point,ke.pointLightShadows.value=Z.state.pointShadow,ke.hemisphereLights.value=Z.state.hemi,ke.sunShadowMatrix.value=Z.state.sunShadowMatrix,ke.sunShadowCascade.value=Z.state.sunShadowCascade,ke.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,ke.spotLightMatrix.value=Z.state.spotLightMatrix,ke.spotLightMap.value=Z.state.spotLightMap,ke.pointShadowMatrix.value=Z.state.pointShadowMatrix;return Y.numLightProbeGrids=yu(E.state.lightProbeGridArray),Y.currentProgram=xt,Y.uniformsList=null,xt}function tm(y,U,te,Y,Z){let Se=Ze.get(y),Fe=Se.currentProgram.id+","+Y+","+Z,Me=Se.programVariants.get(Fe);if(Me===void 0)Me=Ur(y,U,te),Se.programVariants.set(Fe,Me);else Se.currentProgram=Me,Se.uniformsList=null,Se.outputColorSpace=Y,Se.toneMapping=Z;return Me}function vu(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=lo.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function Su(y,U){let te=Ze.get(y);te.outputColorSpace=U.outputColorSpace,te.batching=U.batching,te.batchingColor=U.batchingColor,te.instancing=U.instancing,te.instancingColor=U.instancingColor,te.instancingMorph=U.instancingMorph,te.skinning=U.skinning,te.morphTargets=U.morphTargets,te.morphNormals=U.morphNormals,te.morphColors=U.morphColors,te.morphTargetsCount=U.morphTargetsCount,te.numClippingPlanes=U.numClippingPlanes,te.numIntersection=U.numClipIntersection,te.vertexAlphas=U.vertexAlphas,te.vertexTangents=U.vertexTangents,te.toneMapping=U.toneMapping}function nm(y,U,te,Y,Z){if(U.isScene!==!0)U=Nt;ot.resetTextureUnits();let Se=U.fog,Fe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?U.environment:null,Me=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:bt.workingColorSpace,Re=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ye=dn.get(Y.envMap||Fe,Re),nt=Y.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,xt=!!te.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ke=!!te.morphAttributes.position,mt=!!te.morphAttributes.normal,Gt=!!te.morphAttributes.color,Ft=Si;if(Y.toneMapped){if(G===null||G.isXRRenderTarget===!0)Ft=T.toneMapping}let Ut=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,fn=Ut!==void 0?Ut.length:0,Be=Ze.get(Y),Mn=E.state.lights;if(_t===!0){if(Ct===!0||y!==W){let kt=y===W&&Y.id===K;ne.setState(Y,y,kt)}}let At=!1,bs=!1;if(Y.version===Be.__version){if(Be.needsLights&&Be.lightsStateVersion!==Mn.state.version)At=!0;else if(Z.isBatchedMesh&&Be.batching===!1)At=!0;else if(!Z.isBatchedMesh&&Be.batching===!0)At=!0;else if(Z.isBatchedMesh&&Be.batchingColor===!0&&Z._colorsTexture===null)At=!0;else if(Z.isBatchedMesh&&Be.batchingColor===!1&&Z._colorsTexture!==null)At=!0;else if(Z.isInstancedMesh&&Be.instancing===!1)At=!0;else if(!Z.isInstancedMesh&&Be.instancing===!0)At=!0;else if(Z.isSkinnedMesh&&Be.skinning===!1)At=!0;else if(!Z.isSkinnedMesh&&Be.skinning===!0)At=!0;else if(Z.isInstancedMesh&&Be.instancingColor===!0&&Z.instanceColor===null)At=!0;else if(Z.isInstancedMesh&&Be.instancingColor===!1&&Z.instanceColor!==null)At=!0;else if(Z.isInstancedMesh&&Be.instancingMorph===!0&&Z.morphTexture===null)At=!0;else if(Z.isInstancedMesh&&Be.instancingMorph===!1&&Z.morphTexture!==null)At=!0;else if(Be.envMap!==Ye)At=!0;else if(Y.fog===!0&&Be.fog!==Se)At=!0;else if(Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ne.numPlanes||Be.numIntersection!==ne.numIntersection))At=!0;else if(Be.vertexAlphas!==nt)At=!0;else if(Be.vertexTangents!==xt)At=!0;else if(Be.morphTargets!==ke)At=!0;else if(Be.morphNormals!==mt)At=!0;else if(Be.morphColors!==Gt)At=!0;else if(Be.morphTargetsCount!==fn)At=!0;else if(Be.numLightProbeGrids!==yu(E.state.lightProbeGridArray))At=!0;else if(Be.outputColorSpace!==Me||Be.toneMapping!==Ft)bs=!0}else At=!0,Be.__version=Y.version;let pn=Be.currentProgram;if(At===!0||bs===!0){if(pn=bs===!0?tm(Y,U,Z,Me,Ft):Ur(Y,U,Z),P&&Y.isNodeMaterial)P.onUpdateProgram(Y,pn,Be)}let Bo=!1,Ki=!1,ys=!1,yt=pn.getUniforms(),sn=Be.uniforms;if(me.useProgram(pn.program))Bo=!0,Ki=!0,ys=!0;if(Y.id!==K)K=Y.id,Ki=!0;if(Bo||W!==y){if(me.buffers.depth.getReversed()&&y.reversedDepth!==!0)y._reversedDepth=!0,y.updateProjectionMatrix();yt.setValue(v,"projectionMatrix",y.projectionMatrix),yt.setValue(v,"viewMatrix",y.matrixWorldInverse);let jt=yt.map.cameraPosition;if(jt!==void 0)jt.setValue(v,it.setFromMatrixPosition(y.matrixWorld));if(Tt.logarithmicDepthBuffer)yt.setValue(v,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2));if(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)yt.setValue(v,"isOrthographic",y.isOrthographicCamera===!0);if(W!==y)W=y,Ki=!0,ys=!0}if(Be.needsLights){if(Mn.state.sunShadowMap.length>0)yt.setValue(v,"sunShadowMap",Mn.state.sunShadowMap,ot);if(Mn.state.directionalShadowMap.length>0)yt.setValue(v,"directionalShadowMap",Mn.state.directionalShadowMap,ot);if(Mn.state.spotShadowMap.length>0)yt.setValue(v,"spotShadowMap",Mn.state.spotShadowMap,ot);if(Mn.state.pointShadowMap.length>0)yt.setValue(v,"pointShadowMap",Mn.state.pointShadowMap,ot)}if(Z.isSkinnedMesh){yt.setOptional(v,Z,"bindMatrix"),yt.setOptional(v,Z,"bindMatrixInverse");let kt=Z.skeleton;if(kt){if(kt.boneTexture===null)kt.computeBoneTexture();yt.setValue(v,"boneTexture",kt.boneTexture,ot)}}if(Z.isBatchedMesh){if(yt.setOptional(v,Z,"batchingTexture"),yt.setValue(v,"batchingTexture",Z._matricesTexture,ot),yt.setOptional(v,Z,"batchingIdTexture"),yt.setValue(v,"batchingIdTexture",Z._indirectTexture,ot),yt.setOptional(v,Z,"batchingColorTexture"),Z._colorsTexture!==null)yt.setValue(v,"batchingColorTexture",Z._colorsTexture,ot)}let ii=te.morphAttributes;if(ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)qe.update(Z,te,pn);if(Ki||Be.receiveShadow!==Z.receiveShadow)Be.receiveShadow=Z.receiveShadow,yt.setValue(v,"receiveShadow",Z.receiveShadow);if((Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&U.environment!==null)sn.envMapIntensity.value=U.environmentIntensity;if(sn.dfgLUT!==void 0)sn.dfgLUT.value=jb();if(Ki){if(yt.setValue(v,"toneMappingExposure",T.toneMappingExposure),Be.needsLights)im(sn,ys);if(Se&&Y.fog===!0)ae.refreshFogUniforms(sn,Se);if(ae.refreshMaterialUniforms(sn,Y,j,H,E.state.transmissionRenderTarget[y.id]),Be.needsLights&&Be.numLightProbeGrids>0){let kt=R,jt=0;for(let _i of E.state.lightProbeGridArray){if(_i.texture===null)continue;kt.textures[jt]=_i.texture,kt.min[jt]=_i.boundingBox.min,kt.max[jt]=_i.boundingBox.max,kt.resolution[jt]=_i.resolution,kt.intensity[jt]=_i.intensity,jt++}for(let _i in kt)kt[_i].length=jt;sn.probesSH.value=kt.textures,sn.probesMin.value=kt.min,sn.probesMax.value=kt.max,sn.probesResolution.value=kt.resolution,sn.probesIntensity.value=kt.intensity}lo.upload(v,vu(Be),sn,ot)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0)lo.upload(v,vu(Be),sn,ot),Y.uniformsNeedUpdate=!1;if(Y.isSpriteMaterial)yt.setValue(v,"center",Z.center);if(yt.setValue(v,"modelViewMatrix",Z.modelViewMatrix),yt.setValue(v,"normalMatrix",Z.normalMatrix),yt.setValue(v,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let kt=Y.uniformsGroups;for(let jt=0,_i=kt.length;jt<_i;jt++){let wu=kt[jt];we.update(wu,pn),we.bind(wu,pn)}}return pn}function im(y,U){y.ambientLightColor.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function sm(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(y,U,te){let Y=Ze.get(y);if(Y.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1)Y.__useRenderToTexture=!1;Ze.get(y.texture).__webglTexture=U,Ze.get(y.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:te,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let te=Ze.get(y);te.__webglFramebuffer=U,te.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,te=0){G=y,V=U,Q=te;let Y=null,Z=!1,Se=!1;if(y){let Me=Ze.get(y);if(Me.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(v.FRAMEBUFFER,Me.__webglFramebuffer),ee.copy(y.viewport),ye.copy(y.scissor),B=y.scissorTest,me.viewport(ee),me.scissor(ye),me.setScissorTest(B),K=-1;return}else if(Me.__webglFramebuffer===void 0)ot.setupRenderTarget(y);else if(Me.__hasExternalTextures)ot.rebindTextures(y,Ze.get(y.texture).__webglTexture,Ze.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let nt=y.depthTexture;if(Me.__boundDepthTexture!==nt){if(nt!==null&&Ze.has(nt)&&(y.width!==nt.image.width||y.height!==nt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(y)}}let Re=y.texture;if(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)Se=!0;let Ye=Ze.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget){if(Array.isArray(Ye[U]))Y=Ye[U][te];else Y=Ye[U];Z=!0}else if(y.samples>0&&ot.useMultisampledRTT(y)===!1)Y=Ze.get(y).__webglMultisampledFramebuffer;else if(Array.isArray(Ye))Y=Ye[te];else Y=Ye;ee.copy(y.viewport),ye.copy(y.scissor),B=y.scissorTest}else ee.copy(pe).multiplyScalar(j).round(),ye.copy(de).multiplyScalar(j).round(),B=Pe;if(te!==0)Y=k;if(me.bindFramebuffer(v.FRAMEBUFFER,Y))me.drawBuffers(y,Y);if(me.viewport(ee),me.scissor(ye),me.setScissorTest(B),Z){let Me=Ze.get(y.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,te)}else if(Se){let Me=U;for(let Re=0;Re<y.textures.length;Re++){let Ye=Ze.get(y.textures[Re]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+Re,Ye.__webglTexture,te,Me)}}else if(y!==null&&te!==0){let Me=Ze.get(y.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Me.__webglTexture,te)}K=-1};function Mu(y){let U=Ze.get(y);if(U.__readFormat!==y.format||U.__readType!==y.type)U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=Tt.textureFormatReadable(y.format),U.__typeReadable=Tt.textureTypeReadable(y.type);return U}if(this.readRenderTargetPixels=function(y,U,te,Y,Z,Se,Fe,Me=0){if(!(y&&y.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ze.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Fe!==void 0)Re=Re[Fe];if(Array.isArray(Re))Re=Re[0];if(Re){let Ye=me.getBoundFramebuffer(v.READ_FRAMEBUFFER);me.bindFramebuffer(v.READ_FRAMEBUFFER,Re);try{let nt=y.textures[Me],{format:xt,type:ke}=nt;if(y.textures.length>1)v.readBuffer(v.COLOR_ATTACHMENT0+Me);let mt=Mu(nt);if(mt.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(U>=0&&U<=y.width-Y&&(te>=0&&te<=y.height-Z))v.readPixels(U,te,Y,Z,le.convert(xt),le.convert(ke),Se)}finally{me.bindFramebuffer(v.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(y,U,te,Y,Z,Se,Fe,Me=0){if(!(y&&y.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ze.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Fe!==void 0)Re=Re[Fe];if(Array.isArray(Re))Re=Re[0];if(Re)if(U>=0&&U<=y.width-Y&&(te>=0&&te<=y.height-Z)){let Ye=me.getBoundFramebuffer(v.READ_FRAMEBUFFER);me.bindFramebuffer(v.READ_FRAMEBUFFER,Re);let nt=y.textures[Me],{format:xt,type:ke}=nt;if(y.textures.length>1)v.readBuffer(v.COLOR_ATTACHMENT0+Me);let mt=Mu(nt);if(mt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,Gt),v.bufferData(v.PIXEL_PACK_BUFFER,Se.byteLength,v.STREAM_READ),v.readPixels(U,te,Y,Z,le.convert(xt),le.convert(ke),0),v.bindBuffer(v.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(v.READ_FRAMEBUFFER,Ye);let Ft=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await tf(v,Ft,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,Gt),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,Se),v.bindBuffer(v.PIXEL_PACK_BUFFER,null),v.deleteBuffer(Gt),v.deleteSync(Ft),Se}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,te=0){let Y=Math.pow(2,-te),Z=Math.floor(y.image.width*Y),Se=Math.floor(y.image.height*Y),Fe=U!==null?U.x:0,Me=U!==null?U.y:0;ot.setTexture2D(y,0),me.activeTexture(v.TEXTURE0),v.copyTexSubImage2D(v.TEXTURE_2D,te,0,0,Fe,Me,Z,Se),me.unbindTexture()},this.copyTextureToTexture=function(y,U,te=null,Y=null,Z=0,Se=0){let Fe,Me,Re,Ye,nt,xt,ke,mt,Gt,Ft=y.isCompressedTexture?y.mipmaps[Se]:y.image;if(te!==null)Fe=te.max.x-te.min.x,Me=te.max.y-te.min.y,Re=te.isBox3?te.max.z-te.min.z:1,Ye=te.min.x,nt=te.min.y,xt=te.isBox3?te.min.z:0;else{let yt=Math.pow(2,-Z);if(Fe=Math.floor(y.width*yt),Me=Math.floor(y.height*yt),y.isDataArrayTexture)Re=Ft.depth;else if(y.isData3DTexture)Re=Math.floor(Ft.depth*yt);else Re=1;Ye=0,nt=0,xt=0}if(Y!==null)ke=Y.x,mt=Y.y,Gt=Y.z;else ke=0,mt=0,Gt=0;let Ut=le.convert(U.format),fn=le.convert(U.type),Be;if(U.isData3DTexture)ot.setTexture3D(U,0),Be=v.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)ot.setTexture2DArray(U,0),Be=v.TEXTURE_2D_ARRAY;else ot.setTexture2D(U,0),Be=v.TEXTURE_2D;me.activeTexture(v.TEXTURE0),me.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,U.flipY),me.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),me.pixelStorei(v.UNPACK_ALIGNMENT,U.unpackAlignment);let Mn=me.getParameter(v.UNPACK_ROW_LENGTH),At=me.getParameter(v.UNPACK_IMAGE_HEIGHT),bs=me.getParameter(v.UNPACK_SKIP_PIXELS),pn=me.getParameter(v.UNPACK_SKIP_ROWS),Bo=me.getParameter(v.UNPACK_SKIP_IMAGES);me.pixelStorei(v.UNPACK_ROW_LENGTH,Ft.width),me.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Ft.height),me.pixelStorei(v.UNPACK_SKIP_PIXELS,Ye),me.pixelStorei(v.UNPACK_SKIP_ROWS,nt),me.pixelStorei(v.UNPACK_SKIP_IMAGES,xt);let Ki=y.isDataArrayTexture||y.isData3DTexture,ys=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let yt=Ze.get(y),sn=Ze.get(U),ii=Ze.get(yt.__renderTarget),kt=Ze.get(sn.__renderTarget);me.bindFramebuffer(v.READ_FRAMEBUFFER,ii.__webglFramebuffer),me.bindFramebuffer(v.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let jt=0;jt<Re;jt++){if(Ki)v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Ze.get(y).__webglTexture,Z,xt+jt),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Ze.get(U).__webglTexture,Se,Gt+jt);v.blitFramebuffer(Ye,nt,Ye+Fe,nt+Me,ke,mt,ke+Fe,mt+Me,v.DEPTH_BUFFER_BIT,v.NEAREST)}me.bindFramebuffer(v.READ_FRAMEBUFFER,null),me.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(Z!==0||y.isRenderTargetTexture||Ze.has(y)){let yt=Ze.get(y),sn=Ze.get(U);me.bindFramebuffer(v.READ_FRAMEBUFFER,F),me.bindFramebuffer(v.DRAW_FRAMEBUFFER,z);for(let ii=0;ii<Re;ii++){if(Ki)v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,yt.__webglTexture,Z,xt+ii);else v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,yt.__webglTexture,Z);if(ys)v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,sn.__webglTexture,Se,Gt+ii);else v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,sn.__webglTexture,Se);if(Z!==0)v.blitFramebuffer(Ye,nt,Ye+Fe,nt+Me,ke,mt,ke+Fe,mt+Me,v.COLOR_BUFFER_BIT,v.NEAREST);else if(ys)v.copyTexSubImage3D(Be,Se,ke,mt,Gt+ii,Ye,nt,Fe,Me);else v.copyTexSubImage2D(Be,Se,ke,mt,Ye,nt,Fe,Me)}me.bindFramebuffer(v.READ_FRAMEBUFFER,null),me.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(ys)if(y.isDataTexture||y.isData3DTexture)v.texSubImage3D(Be,Se,ke,mt,Gt,Fe,Me,Re,Ut,fn,Ft.data);else if(U.isCompressedArrayTexture)v.compressedTexSubImage3D(Be,Se,ke,mt,Gt,Ft.width,Ft.height,Re,Ut,Ft.data);else v.texSubImage3D(Be,Se,ke,mt,Gt,Fe,Me,Re,Ut,fn,Ft);else if(y.isDataTexture)v.texSubImage2D(v.TEXTURE_2D,Se,ke,mt,Fe,Me,Ut,fn,Ft.data);else if(y.isCompressedTexture)v.compressedTexSubImage2D(v.TEXTURE_2D,Se,ke,mt,Ft.width,Ft.height,Ut,Ft.data);else v.texSubImage2D(v.TEXTURE_2D,Se,ke,mt,Fe,Me,Ut,fn,Ft);if(me.pixelStorei(v.UNPACK_ROW_LENGTH,Mn),me.pixelStorei(v.UNPACK_IMAGE_HEIGHT,At),me.pixelStorei(v.UNPACK_SKIP_PIXELS,bs),me.pixelStorei(v.UNPACK_SKIP_ROWS,pn),me.pixelStorei(v.UNPACK_SKIP_IMAGES,Bo),Se===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0)v.generateMipmap(Be);me.unbindTexture()},this.initRenderTarget=function(y){if(Ze.get(y).__webglFramebuffer===void 0)ot.setupRenderTarget(y)},this.initTexture=function(y){if(y.isCubeTexture)ot.setTextureCube(y,0);else if(y.isData3DTexture)ot.setTexture3D(y,0);else if(y.isDataArrayTexture||y.isCompressedArrayTexture)ot.setTexture2DArray(y,0);else ot.setTexture2D(y,0);me.unbindTexture()},this.resetState=function(){V=0,Q=0,G=null,me.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}var ep={type:"change"},Fh={type:"start"},np={type:"end"},Ja=new no,tp=new Yn,Qb=Math.cos(70*eh.DEG2RAD),tn=new N,Pn=2*Math.PI,Et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oh=0.000001;class Bh extends Wa{constructor(e,t=null){super(e,t);if(this.state=Et.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Tn,this._lastTargetPosition=new N,this._quat=new Tn().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ro,this._sphericalDelta=new ro,this._scale=1,this._panOffset=new N,this._rotateStart=new Ie,this._rotateEnd=new Ie,this._rotateDelta=new Ie,this._panStart=new Ie,this._panEnd=new Ie,this._panDelta=new Ie,this._dollyStart=new Ie,this._dollyEnd=new Ie,this._dollyDelta=new Ie,this._dollyDirection=new N,this._mouse=new Ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ty.bind(this),this._onPointerDown=ey.bind(this),this._onPointerUp=ny.bind(this),this._onContextMenu=cy.bind(this),this._onMouseWheel=ry.bind(this),this._onKeyDown=oy.bind(this),this._onTouchStart=ay.bind(this),this._onTouchMove=ly.bind(this),this._onMouseDown=iy.bind(this),this._onMouseMove=sy.bind(this),this._interceptControlDown=hy.bind(this),this._interceptControlUp=uy.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(e){if(this._cursorStyle=e,e==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=Et.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(ep),this.update(),this.state=Et.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;if(tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===Et.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Pn;else if(n>Math.PI)n-=Pn;if(i<-Math.PI)i+=Pn;else if(i>Math.PI)i-=Pn;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=tn.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new N(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(Ja.origin.copy(this.object.position),Ja.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ja.direction))<Qb)this.object.lookAt(this.target);else tp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ja.intersectPlane(tp,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Oh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oh||this._lastTargetPosition.distanceToSquared(this.target)>Oh)return this.dispatchEvent(ep),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return Pn/60*this.autoRotateSpeed*e;else return Pn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){if(this.screenSpacePanning===!0)tn.setFromMatrixColumn(t,1);else tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn);tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;tn.copy(i).sub(this.target);let s=tn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(Pn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-Pn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(Pn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-Pn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,o=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Ie,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function ey(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function ty(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function ny(e){switch(this._removePointer(e),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(np),this.state=Et.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function iy(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Et.DOLLY;break;case ts.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Et.ROTATE}break;case ts.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Et.PAN}break;default:this.state=Et.NONE}if(this.state!==Et.NONE)this.dispatchEvent(Fh)}function sy(e){switch(this.state){case Et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function ry(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==Et.NONE)return;e.preventDefault(),this.dispatchEvent(Fh),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(np)}function oy(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function ay(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1){this.state=Et.NONE;break}this._handleTouchStartRotate(e),this.state=Et.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1){this.state=Et.NONE;break}this._handleTouchStartPan(e),this.state=Et.TOUCH_PAN;break;default:this.state=Et.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Et.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Et.TOUCH_DOLLY_ROTATE;break;default:this.state=Et.NONE}break;default:this.state=Et.NONE}if(this.state!==Et.NONE)this.dispatchEvent(Fh)}function ly(e){switch(this._trackPointer(e),this.state){case Et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Et.NONE}}function cy(e){if(this.enabled===!1)return;e.preventDefault()}function hy(e){if(e.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function uy(e){if(e.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class kh extends mr{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let e=new Jn;e.deleteAttribute("uv");let t=new Us({side:xn}),n=new Us,i=new Ga(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new Vt(e,t);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new Ea(e,n,6),o=new wn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new Vt(e,br(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new Vt(e,br(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new Vt(e,br(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let h=new Vt(e,br(43));h.position.set(-0.462,8.89,14.52),h.scale.set(4.38,5.441,0.088),this.add(h);let f=new Vt(e,br(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,0.1),this.add(f);let u=new Vt(e,br(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){super.dispose();let e=new Set;this.traverse((t)=>{if(t.isMesh)e.add(t.geometry),e.add(t.material)});for(let t of e)t.dispose()}}function br(e){return new Oa({color:0,emissive:16777215,emissiveIntensity:e})}var co=new N;function Qn(e,t,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;co.copy(t),co[i]=0,co.normalize();let c=0.5*o/(o+a),h=1-co.angleTo(e)/l;if(Math.sign(co[n])===1)return h*c;else return a/(o+a)+c+c*(1-h)}class ja extends Jn{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new N,l=new N,c=new N(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,_=new N,S=0.5/r;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*S,l.y-=Math.sign(l.y)*S,l.z-=Math.sign(l.z)*S,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*s,h[p+1]=c.y*Math.sign(a.y)+l.y*s,h[p+2]=c.z*Math.sign(a.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),u[m+0]=Qn(_,l,"z","y",s,n),u[m+1]=1-Qn(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),u[m+0]=1-Qn(_,l,"z","y",s,n),u[m+1]=1-Qn(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),u[m+0]=1-Qn(_,l,"x","z",s,e),u[m+1]=Qn(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),u[m+0]=1-Qn(_,l,"x","z",s,e),u[m+1]=1-Qn(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),u[m+0]=1-Qn(_,l,"x","y",s,e),u[m+1]=1-Qn(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),u[m+0]=Qn(_,l,"x","y",s,e),u[m+1]=1-Qn(_,l,"y","x",s,t);break}}static fromJSON(e){return new ja(e.width,e.height,e.depth,e.segments,e.radius)}}var Oe=Math.PI,ce=(e,t=0.6,n=0,i={})=>new Us({color:e,roughness:t,metalness:n,...i}),Ht=ce(1513243,0.55),ho=ce(2368554,0.7),Rt=ce(11843775,0.3,0.95),fi=ce(14725194,0.3,0.95),In=ce(1118484,0.4),zn=ce(11580603,0.35,0.9),Ri=ce(15921902,0.5),be=(e,t,n,i=0)=>i?new ja(e,t,n,3,i):new Jn(e,t,n),Xe=(e,t,n=32,i=e)=>new as(e,i,t,n),X=(e,t,n,i=0,s=0,r=0)=>{let o=new Vt(t,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,e.add(o),o},dy=24,nn=(e,t,n,i=dy)=>{let s=document.createElement("canvas");s.width=e*i,s.height=t*i;let r=s.getContext("2d"),o=new Pa(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,e,t),r.textBaseline="middle",n(r,e,t),o.needsUpdate=!0},o.userData.go(),o.colorSpace=jr,o.anisotropy=8,o},rt=(e,t,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{e.save(),e.translate(n,i),e.rotate(a),e.fillStyle=r,e.font=`700 ${s}px Cove,Menlo,monospace`,e.textAlign=o,e.fillText(t,0,0),e.restore()},Hi=(e,t,n,i,s,r=1.6,o)=>{let a=ce(i,0.5),l=(c)=>ce(16777215,0.45,0.05,{map:nn(t,n,(h)=>{h.fillStyle="#"+new ut(i).getHexString(),h.fillRect(0,0,t,n),c(h,t,n)})});return X(e,be(t,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},yr=(e,t,n,i=0.85,s="#d8b25a")=>{e.fillStyle=s,e.beginPath(),e.arc(t,n,i,0,7),e.fill(),e.fillStyle="#1a1a1a",e.beginPath(),e.arc(t,n,i*0.5,0,7),e.fill()},Qa=(e,t,n,i=1.6,s=0.8,r=In)=>{X(e,be(i,0.6,s),r,t,0.3,n),X(e,be(i*0.22,0.64,s),zn,t-i*0.4,0.32,n),X(e,be(i*0.22,0.64,s),zn,t+i*0.4,0.32,n)},ip=(e)=>e.traverse((t)=>{for(let n of[].concat(t.material||[]))n.map?.userData.go?.()});function sp(e=470,t=330){return X(new Je,be(e,3,t,1.4),[0,0,1,0,0,0].map((n)=>n?ce(16777215,0.85,0,{map:nn(e/10,t/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):ce(1906744,0.9)),0,-1.5,8)}function rp(e,t){let n=new Uh({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=fa,n.toneMapping=$r,n.toneMappingExposure=0.82,e.prepend(n.domElement);let i=new mr;i.background=new ut(1380395),i.environment=new gr(n).fromScene(new kh,0.04).texture,i.environmentIntensity=0.55;let s=new _n(30,1,5,4000),r=new Bh(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new Ha(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-t,right:t,top:t*0.8,bottom:-t*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var Sr="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),Mr="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),He=(e)=>(e-12.5)*2.54,gt=(e)=>(e-9.5)*2.54,el=(e)=>23-e,at={pinBack:1,sockBack:3,sockFront:13,pinFront:15,extra:16,power:18},Dn={"5V":[1,6],"3V3":[8,11],GND:[13,24]},zh=[{k:"mic",n:"Microphone",c:16762967,p:{WS:"4",SCK:"5",SD:"6"}},{k:"amp",n:"Amplifier",c:15763770,p:{DIN:"7",BCLK:"15",LRC:"16"}},{k:"blue",n:"Blue button",c:3516392,p:{A:"17"}},{k:"led",n:"Light bar",c:15329774,p:{DIN:"18"}},{k:"knob",n:"Knob press",c:4177762,p:{SW:"8"}},{k:"touch",n:"Touch",c:10124266,p:{T_IRQ:"12",T_DO:"13",T_CS:"14"}},{k:"turn",n:"Knob",c:4177762,p:{CLK:"1",DT:"2"}},{k:"screen",n:"Screen",c:15229108,p:{LED:"42",CS:"41",DC:"40",RESET:"39"}},{k:"red",n:"Red button",c:14826318,p:{A:"38"}},{k:"bus",n:"Screen and touch",c:15229108,p:{SCK:"21",SDI:"47",T_CLK:"21b",T_DIN:"47b"}}],fy=[...new Set(zh.flatMap((e)=>Object.values(e.p)).map((e)=>e.replace("b","")))],py=["21","47"],vr=(e)=>{let t=Sr.indexOf(e);return t>=0?{c:el(t),r:at.pinBack,s:at.sockBack}:{c:el(Mr.indexOf(e)),r:at.pinFront,s:at.sockFront}},nl=fy.map((e)=>({v:e,...vr(e),e:py.includes(e)?at.extra:vr(e).r})).sort((e,t)=>e.r-t.r||t.c-e.c),Gh=[[9,12,at.pinBack],[3,4,at.pinBack],[7,14,at.pinFront],[2,6,at.pinFront],[2,6,at.extra],...Object.values(Dn).map(([e,t])=>[t-e+1,e,at.power])],Vh=[at.sockBack,at.sockFront].flatMap((e)=>[...new Set([2,23,...e==at.sockBack?[3]:[],...nl.filter((t)=>t.s==e).map((t)=>t.c)])].sort((t,n)=>t-n).map((t)=>[t,e])),Hh=[["w_5v","5V",[3,at.sockBack],[1,at.power],55],["w_3v3","3V3",[23,at.sockBack],[11,at.power],65],["w_gnd","GND",[23,at.sockFront],[23,at.power],20]],Ci=(e,t)=>String.fromCharCode(83-t)+e,fo=(e)=>[+e.slice(1),83-e.charCodeAt(0)],tl=(e,t)=>(t==at.sockBack?Sr:Mr)[23-e],uo=(e,t)=>[Ci(e,t),"ESP32 socket, "+(/^\d/.test(tl(e,t))?"pin ":"")+tl(e,t)],hs=(e,t)=>[Ci(t,at.power),e+" row"],my=(e,t)=>e==t,op=(e)=>{let t=(i)=>Vh.some((s)=>s[0]==i&&s[1]==e),n=[];for(let i=22;i>=2;i--)if((t(i)||t(i+1))&&!my(tl(i,e),tl(i+1,e)))n.push([...uo(i+1,e),...uo(i,e),[]]);return n},ap=(e)=>nl.flatMap((t,n)=>t.s!=e?[]:[[...uo(t.c,e),Ci(t.c,t.r),"wire pin "+t.v,["links:"+n]],...t.e!=t.r?[[...uo(t.c,e),Ci(t.c,t.e),"second wire pin "+t.v,["links:"+n]]]:[]]),VM=[{k:"jback",n:"Back row: pin wires",ok:1,step:8,p:ap(at.sockBack)},{k:"jfront",n:"Front row: pin wires",ok:1,step:8,p:ap(at.sockFront)},{k:"nback",n:"Back row: neighbours",step:8,p:op(at.sockBack)},{k:"nfront",n:"Front row: neighbours",step:8,p:op(at.sockFront)},{k:"rails",n:"The 3 power rows, end to end",ok:1,step:11,p:Object.entries(Dn).map(([e,[t,n]],i)=>[Ci(t,at.power),e+" row, first pin",Ci(n,at.power),e+" row, last pin",["rails:"+i]])},{k:"feeds",n:"ESP32 sockets to the power rows",ok:1,step:11,p:Hh.map(([e,t,[n,i]])=>[...uo(n,i),...hs(t,t=="GND"?13:t=="3V3"?8:6),[e]])},{k:"apart",n:"Power rows apart",step:11,p:[[...hs("5V",5),...hs("GND",16),[]],[...hs("3V3",10),...hs("GND",14),[]],[...hs("5V",6),...hs("3V3",8),[]],[Ci(6,at.extra),"second wire pin 21",...hs("5V",6),[]]]}];var lp=(e)=>String.fromCharCode(64+e),cp=Math.PI,hp=(e,t,n,i,s,r,o)=>{e.fillStyle=r,e.beginPath(),e.arc(t,n,i,0,7),e.fill(),e.fillStyle=o,e.beginPath(),e.arc(t,n,s,0,7),e.fill()},gy=(e,t,n,i,s)=>{for(let r=1;r<=24;r++)for(let o=1;o<=18;o++)hp(e,35+He(r),t(gt(o)),0.92,s,"#e9ecea","#0b2018");e.fillStyle=n;for(let r of[i,70-i])for(let o=2;o<=17;o++)e.beginPath(),e.roundRect(r-1.5,t(gt(o))-0.85,3,1.7,0.85),e.fill();for(let r of[2.7,67.3])for(let o of[2.7,47.3])hp(e,r,o,1.45,1.1,"#cfe3d8","#0b2018")};var Wh={color:675125,col:(e)=>String(e),row:(e)=>lp(19-e),face(e,t){if(gy(e,(n)=>25+(t?-n:n),"#c9cfcb",2.2,0.58),t)return;for(let n=1;n<=24;n++)rt(e,String(n),35+He(n),48.5,1.25,"#a9d3bd","center",-cp/2);for(let n=1;n<=18;n++)rt(e,lp(19-n),4.45,25+gt(n),1.15,"#a9d3bd","center",-cp/2);rt(e,"50X70MM",42.3,1.45,1.6,"#e2f2ea")}};var up=(e,t,n)=>X(e,Xe(0.35,1.5,14,0.95),zn,He(t),-2.3,gt(n)).rotation.x=Oe,dp=(e,t,n,i,s)=>{for(let r=0;r<n;r++){let o=He(t+r),a=gt(i);if(s)X(e,be(2.44,8.5,2.5),Ht,o,4.25,a),X(e,be(1.1,0.2,1.1),ce(328966,0.9),o,8.5,a),X(e,be(0.6,3.4,0.3),fi,o,-1.5,a);else X(e,be(2.44,2.5,2.5),Ht,o,1.25,a),X(e,be(0.64,8.5,0.64),fi,o,4.25,a),X(e,be(0.64,3.2,0.64),fi,o,-1.5,a)}},fp=ce(13666894,0.35,0.85),_y={"5V":"#ff5d73","3V3":"#ff9f5a",GND:"#b9aef0"},xy=(e)=>"#"+e.toString(16).padStart(6,"0"),by={w_5v:14826318,w_3v3:15911244,w_gnd:2894390},yy={w_5v:[[1,5],[1,15]],w_3v3:[[11,8.4],[11,15]],w_gnd:[[23.35,14.5],[23.35,16.5]]},wr=(e,t,n,i=-2.5,s=1.05)=>{let r=X(e,new kn(s,16,12),zn,He(t),i,gt(n));return r.scale.y=0.8,r},po=()=>{let e=new Je,t=(s)=>He(el(s)),n=(s,r,o,a)=>r.forEach((l,c)=>{yr(s,31.5+t(c),o),rt(s,l,31.5+t(c),o+a*2.9,l.length>2?1.12:1.45,"#fff","center",-Oe/2)});Hi(e,63,28,1381658,(s)=>{n(s,Sr,1.3,1),n(s,Mr,26.7,-1),rt(s,"USB",4.6,14,1.2,"#fff","center",-Oe/2)},1.4),X(e,be(18,3.1,17.4,0.5),Rt,17.4,1.55,0),X(e,be(6.4,0.8,18),ce(1908002,0.6),29.6,0.4,0);let i=X(e,new Bn(16,15),ce(16777215,0.4,0.5,{map:nn(16,15,(s)=>{s.fillStyle="#c9ccd1",s.fillRect(0,0,16,15),rt(s,"ESP32-S3-WROOM-1",8,5,1.35,"#333"),rt(s,"MCN16R8",8,8,1.6,"#333"),rt(s,"FCC ID",8,11,1,"#555")})}),17.4,3.13,0);i.rotation.x=-Oe/2;for(let s of[-6.2,6.2])X(e,be(7.6,3.2,9,1.3),Rt,-29.4,1.7,s),X(e,be(0.3,1.7,6.6,0.1),In,-33.25,1.7,s);for(let s of[-3.7,3.7])X(e,be(3.6,1.6,3.6,0.3),Rt,-7,0.8,s),X(e,Xe(0.95,0.7),In,-7,1.9,s);X(e,be(5,1.6,5,0.3),Ri,-15,0.8,-5),X(e,be(5,1,5),In,-20.5,0.5,-1.5),X(e,be(4,0.9,4),In,-14,0.45,4);for(let[s,r]of[[-22,6],[-19,6],[-9,7],[-2,1],[1,6],[1,-6],[-22,-7],[2,2]])Qa(e,s,r);for(let s of[-12.7,12.7])for(let r=0;r<22;r++)X(e,Xe(0.75,0.9,10),zn,t(r),0.4,s),X(e,be(0.6,6,0.6),fi,t(r),-3.6,s),X(e,be(2.44,2.5,2.5),ce(15254058,0.5),t(r),-2.65,s);return e};function pp(e){e("marks",(t)=>{let n=X(t,new Bn(70,50),ce(16777215,0.5,0,{transparent:!0,map:nn(70,50,(i)=>{let s=(r,o,a,l,c)=>{i.strokeStyle=c,i.lineWidth=0.55,i.strokeRect(35+He(r)-1.55,25+gt(a)-1.6,He(o)-He(r)+3.1,gt(l)-gt(a)+3.2)};for(let r of zh){let o=Object.values(r.p).map((l)=>vr(l.replace("b",""))),a=o.map((l)=>l.c);s(Math.min(...a)+0.12,Math.max(...a)-0.12,o[0].r,r.k=="bus"?at.extra:o[0].r,xy(r.c))}for(let r in Dn)s(...Dn[r],at.power,at.power,_y[r])})}),0,0.06,0);n.rotation.x=-Oe/2,n.castShadow=!1}),e("sockets",(t)=>{for(let n of[at.sockBack,at.sockFront]){let i=new Je;dp(i,2,22,n,1),t.add(i)}}),e("sockJoints",(t)=>{for(let[n,i]of Vh)up(t,n,i)}),e("pins",(t)=>{for(let[n,i,s]of Gh){let r=new Je;dp(r,i,n,s),t.add(r)}}),e("pinJoints",(t)=>{for(let[n,i,s]of Gh)for(let r=0;r<n;r++)up(t,i+r,s)}),e("links",(t)=>{for(let n of nl){let i=new Je,s=Math.min(gt(n.s),gt(n.e)),r=Math.max(gt(n.s),gt(n.e));if(X(i,Xe(0.38,r-s+1.4,12),fp,He(n.c),-2.75,(s+r)/2).rotation.x=Oe/2,wr(i,n.c,n.s),wr(i,n.c,n.r),n.e!=n.r)wr(i,n.c,n.e);t.add(i)}}),e("rails",(t)=>{for(let n in Dn){let[i,s]=Dn[n],r=new Je;X(r,Xe(0.45,He(s)-He(i)+1.6,12),fp,(He(i)+He(s))/2,-2.75,gt(at.power)).rotation.z=Oe/2,t.add(r)}}),e("railDots",(t)=>{for(let n in Dn)for(let i=Dn[n][0];i<=Dn[n][1];i++)wr(t,i,at.power)});for(let[t,,n,i]of Hh)e(t,(s)=>{let r=([a,l],c)=>new N(He(a),c,gt(l)),o=new ls([r(n,-2.6),...yy[t].map((a)=>r(a,-4.5)),r(i,-2.9)],!1,"centripetal");X(s,new cs(o,72,0.85,12),ce(by[t],0.45)),wr(s,...n,-2.7,1.15),wr(s,...i,-3,1.15)})}var Ce=(e,t,n)=>{let i=Math.max(0,Math.min(1,(e-t)/(n-t)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function mp({G:e,P:t,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:h,sc:f,cam:u,ctl:g}=rp(l,o),_=sp(...a);_.position.z=6,f.add(_,e);for(let H in n)f.add(n[H]);let S=ce(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),p=new Map,m=new N;e.traverse((H)=>H.isMesh&&p.set(H,H.material));let M=0,R=0,w=0,E=0,A=!1,d=0,x=!1,T=0,D=()=>s[M],P=()=>D().play?.d||0,k=()=>{let H=D();for(let j in t)t[j].visible=H.on.includes(j);for(let j in n)n[j].visible=H.loose==j;e.traverse((j)=>{if(j.isMesh)j.material=p.get(j)});for(let j of H.hot||[])t[j].traverse((se)=>{if(se.isMesh)se.material=S})},F=()=>{e.rotation.x=R*Oe,e.position.set(0,9+R*13+Math.sin(R*Oe)*22,D().z||0),e.updateMatrixWorld(!0)},z=()=>{let{clientWidth:H,clientHeight:j}=l,se=[...D().lab||[],...D().say?.(d)||[]].map(([ue,pe,de,Pe,Ve])=>[ue,e.localToWorld(new N(pe,de,Pe)),Ve]);for(let[ue,pe,de,Pe]of i)if(n[Pe].visible)pe.updateWorldMatrix(!0,!1),se.push([ue,pe.localToWorld(de.clone())]);c.innerHTML=se.map(([ue,pe,de])=>{m.copy(pe).project(u);let Pe=ue.length*4.4+12;return`<span class="${de||""}" style="left:${Math.max(Pe,Math.min(H-Pe,(m.x+1)/2*H)).toFixed(1)}px;top:${((1-m.y)/2*j).toFixed(1)}px">${ue}</span>`}).join("")},V=new _n(24,1,5,500),Q=()=>{let H=D().zoom?.(d);if(!H?.length)return;let{clientWidth:j,clientHeight:se}=l,ue=Math.round(Math.min(190,j*0.27,se*0.34)),pe=Math.round(ue*0.86),de="";h.setScissorTest(!0),H.forEach((Pe,Ve)=>{let Ke=H.length>1?ue:ue*2+10,_t=Pe.right?j-10-Ke:10+Ve*(Ke+10),Ct=Pe.low?se-pe-98:10,Ue=e.localToWorld(new N(...Pe.p));V.aspect=Ke/pe,V.position.copy(Ue).add(new N(0,0.95,0.3).normalize().multiplyScalar(Pe.w/V.aspect/2/Math.tan(V.fov*Oe/360))),V.lookAt(Ue),V.updateProjectionMatrix(),V.updateMatrixWorld(),h.setViewport(_t,se-Ct-pe,Ke,pe),h.setScissor(_t,se-Ct-pe,Ke,pe),h.render(f,V),de+=`<div class="cu ${Pe.c||""}" style="left:${_t}px;top:${Ct}px;width:${Ke}px;height:${pe}px"><b>${Pe.q}</b></div>`+(Pe.marks||[]).map(([it,St,...Nt])=>(m.copy(e.localToWorld(new N(...Nt))).project(V),`<span class="mk" style="left:${(_t+(m.x+1)/2*Ke+St*Ke*0.2).toFixed(1)}px;top:${(Ct+(1-m.y)/2*pe).toFixed(1)}px">${it}</span>`)).join("")}),h.setScissorTest(!1),h.setViewport(0,0,j,se),c.insertAdjacentHTML("beforeend",de)},G=()=>{E||=requestAnimationFrame(()=>{E=0,h.render(f,u),z(),Q()})};g.addEventListener("change",G),g.addEventListener("start",()=>A=!0);let K=()=>{},W=()=>{},ee=(H)=>{K(D().on),d=Math.max(0,Math.min(P(),H)),D().play?.f(d),W(),e.updateMatrixWorld(!0),r(P()?d/P():1,x),G()},ye=(H)=>{if(!x)return;let j=Math.min(0.25,(H-T)/1000);if(T=H,d+j>=P())x=!1;if(ee(d+j),x)requestAnimationFrame(ye)},B=()=>{if(!P())return;if(d>=P())ee(0);x=!0,T=performance.now(),r(d/P(),x),requestAnimationFrame(ye)},L=()=>{x=!1,r(P()?d/P():1,x)},J=()=>{let H=D(),j=l.clientWidth/l.clientHeight,[se,ue,pe,de=0,Pe=6]=H.view||[94,84,2],Ve=new N(de,Pe,pe),Ke=Math.max(ue,se/j)/2/Math.tan(u.fov*Oe/360)*1.06;return[Ve.clone().addScaledVector((H.dir?new N(...H.dir):new N(0,1,R>0.5?0.34:H.tilt??0.8)).normalize(),Ke),Ve]};function O(H=850,j){cancelAnimationFrame(w);let se=R,ue=D().flip?1:0;R=ue,F();let[pe,de]=J(),Pe=u.position.clone(),Ve=g.target.clone(),Ke=(Ue)=>{R=se+(ue-se)*Ue,F(),u.position.lerpVectors(Pe,pe,Ue),g.target.lerpVectors(Ve,de,Ue),g.update(),G()};if(!H)return Ke(1),j?.();Ke(0);let _t=performance.now(),Ct=(Ue)=>{let it=Math.max(0,Math.min(1,(Ue-_t)/H));if(Ke(Ce(it,0,1)),it<1)w=requestAnimationFrame(Ct);else j?.()};w=requestAnimationFrame(Ct)}return new ResizeObserver(()=>{let{clientWidth:H,clientHeight:j}=l;if(!H||!j)return;if(h.setSize(H,j,!1),u.aspect=H/j,u.updateProjectionMatrix(),!A)O(0);G()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{ip(f),G()}),k(),F(),{STEPS:s,onPose(H,j){K=H,W=j},repose(){ee(d)},info:()=>{let H=performance.now();return h.render(f,u),h.getContext().finish(),[+(performance.now()-H).toFixed(1),h.info.render.calls]},at:ee,play:B,pause:L,get f(){return R},get t(){return d},get d(){return P()},get on(){return x},toggle(){x?L():B()},home(){A=!1,O(600)},step(H,j=!0){let se=!!D().loose!=!!s[H].loose||!!D().far!=!!s[H].far;L(),D().play?.f(P()),M=H,A=!1,d=0,k(),ee(j?0:P()),O(se?0:850,()=>{if(j&&M==H)B()})}}}var Xh=new Je,oe={};var vt=(e,t)=>{let n=new Je;t(n),Xh.add(n),oe[e]=n},gp=(e)=>{vt("board",(t)=>Hi(t,70,50,e.color,(n)=>e.face(n),1.6,(n)=>e.face(n,!0))),vt("ruler",(t)=>{for(let n of[1,-1]){let i=X(t,new Bn(84,62),ce(16777215,0.6,0,{transparent:!0,map:nn(84,62,(s)=>{for(let r=1;r<=24;r++)for(let o of[2.6,59.4]){let a=e.col(r,n<0);rt(s,a,42+He(r),o,a.length>1?1.75:2.1,"#ffc857")}for(let r=1;r<=18;r++)for(let o of[3.4,80.6])rt(s,e.row(r),o,31+n*gt(r),1.8,"#7cf29a")})}),0,n>0?-0.2:-1.4,0);i.rotation.x=-n*Oe/2,i.castShadow=!1}})},iw=ce(13666894,0.35,0.85),vy=ce(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8});var ks=new N(0,-1,0),us=(e,t,n,i)=>e.quaternion.setFromUnitVectors(ks,new N(t,n,i).normalize());vt("iron",(e)=>{let t=new Je;X(t,Xe(1.3,7,20,0.25),ce(13209434,0.35,0.8),0,3.5,0),X(t,Xe(2,16),Rt,0,15,0),X(t,Xe(3.4,3),ce(2763312,0.6),0,24,0),X(t,Xe(3,34),ce(4156415,0.5),0,42,0),us(t,0.55,1,0.5),e.add(t);let n=new Je;X(n,Xe(0.4,40,10),ce(14672874,0.3,0.9),0,20,0),us(n,-0.9,1,0.35),e.add(n)});var il=(e,t)=>{let n=new Je;return X(n,Xe(0.7,9,14,0.12),Rt,0,4.5,0),X(n,Xe(2.1,26,20,1.6),ce(t,0.5),0,22,0),X(n,Xe(2.8,1.6),ce(t,0.5),0,10,0),n.scale.setScalar(0.75),e.add(n),n};vt("probes",(e)=>{us(il(e,14826318),0.45,-1,-0.25),us(il(e,2434348),-0.45,-1,-0.25)});var _p=(e,t)=>e.position.y=t;var mo=oe.iron.children,xp=(e,t,n,i=-1.9)=>{mo[0].position.set(e,i-n,t),mo[1].position.set(e-0.3,i-0.2-n*1.6,t)};for(let e of mo)e.scale.setScalar(0.6);mo[0].quaternion.setFromUnitVectors(ks,new N(-0.5,1,0.45).normalize());mo[1].quaternion.setFromUnitVectors(ks,new N(0.8,1,0.3).normalize());var sw=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((e)=>new Tn().setFromUnitVectors(ks,new N(...e).normalize())),rw=[[0.45,1,0.3],[-0.45,1,0.3]].map((e)=>new Tn().setFromUnitVectors(ks,new N(...e).normalize()));var Sy=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],My=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],Gn=10,on=17,wy=0,$h=2,_o=(e)=>e*Oe/10,sl=(e,t)=>[Math.sin(_o(e))*t,$h-Math.cos(_o(e))*t],Tr=(e)=>new N(...e),Zh={red:[23,38],black:[23,52]},go="",Nn,zs,vp,rl;vt("dmm",(e)=>{Nn=new Je,e.add(Nn),X(Nn,be(70,24,126,5),ce(1710623,0.6),0,12,0);let t=X(Nn,new Bn(66,122),ce(16777215,0.6,0,{map:nn(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of My)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,$h,30,_o(s)-Oe/2-0.11,_o(r)-Oe/2+0.11),i.stroke();Sy.forEach((s,r)=>{let[o,a]=sl(r,24.6);rt(i,s,o,a,r==Gn||r==on?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=sl(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=sl(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}rt(i,"DCV",-27,-25,3.4,"#fff"),rt(i,"ACV",27,-25,3.4,"#fff"),rt(i,"Ω",-14,32,4.4,"#4fc06a"),rt(i,"DT-830B",-18,42,4,"#fff"),rt(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),rt(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),rt(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),rt(i,"COM",12.5,52,3.4,"#fff"),rt(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);t.rotation.x=-Oe/2,t.castShadow=!1;for(let[i,s]of[[29,32],...Object.values(Zh)])X(Nn,Xe(3.4,0.8),Ht,i==29?29:i,24.3,s);let n=X(Nn,new Bn(50,21),ce(16777215,0.35,0,{map:nn(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!go)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle";let s=/^-?1$/.test(go);i.textAlign=s?"left":"right",i.fillText(go,s?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Oe/2,n.castShadow=!1,vp=n.material.map,zs=new Je,zs.position.set(0,24,$h),Nn.add(zs),X(zs,Xe(17,4,48),ce(986899,0.5),0,2,0),X(zs,be(8,5,32,1.5),ce(2105382,0.5),0,5.5,0),X(zs,be(1.6,0.5,9),ce(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),rl=X(Nn,new di(4.3,0.55,10,32),ce(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),rl.rotation.x=Oe/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=Zh[i];X(Nn,Xe(3,9),ce(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=il(e,i);s.name="tip"}for(let i of[14164783,2434348])X(e,new Cn,ce(i,0.5)).name="lead";for(let i of[0,1]){let s=X(e,new di(2.6,0.45,8,32),new hi({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Oe/2}});var Jh=(e)=>oe.dmm.children.filter((t)=>t.name==e),qh=Jh("tip"),Ty=Jh("lead"),Ay=Jh("halo"),Sp=(e)=>{if(e!=go)go=e,vp.userData.go()},Ey=(e)=>{let t=Math.floor(e);return _o(t)+(e-t)*Oe/10},Mp=(e)=>{zs.rotation.y=-Ey(e);let[t,n]=sl(Math.round(e),24.6);rl.position.set(t,24.6,n),rl.visible=Math.round(e)!=0},jh=(e,t)=>{Mp(e),Sp(t)},Gs=(e,t,n)=>new Tn().setFromUnitVectors(ks,Tr([e,t,n]).normalize()),Ry={1:[Gs(0.4,-1,-0.75),Gs(-0.4,-1,-0.75)],"-1":[Gs(0.4,1,0.75),Gs(-0.4,1,0.75)]},Mt=2.8,Wt=1.5;function al(e,{to:t=Gn,from:n=t,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:h,lean:f,halo:u=1,lead:g=Wt,good:_=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let S=g+e.length*Mt+0.2,p=t==on?"0.00":"1",m=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],M=(E)=>{let A=Math.floor((E-g)/Mt);return E<g?[-1,0]:[Math.min(A,e.length-1),E-g-Math.min(A,e.length-1)*Mt]};return{play:{d:S,f:(E)=>{c?.(E),Nn.position.set(...i),Nn.scale.setScalar(s),Nn.rotation.x=o>0?0:Oe;let A=Ce(E,0.2,1.1),[d,x]=M(E),T=(K)=>e[K]?.[8]??t,D=T(Math.max(d,0)),P=D==on+1?"00.0":D>=Gn&&D<=Gn+4?"1":"0.00";Mp(d<1?n+(D-n)*A:T(d-1)+(D-T(d-1))*Ce(x,0.1,0.75));let k=d<1?m:e[d-1],F=d<0?m:e[d],z=Ce(x,0,0.85),V=d>=0&&x>0.85&&!e[d][7],Q=d<0?"":e[d][2];Sp(Kh&&V?Q=="1"?"00.3":P:n==wy&&E<0.5?"":!V?P:x<1.05&&Q!="1"&&D==on?(+Q*0.93).toFixed(2):Q),qh.forEach((K,W)=>{if(K.scale.setScalar(r*0.75),K.quaternion.copy((f||Ry[o])[W]),K.position.set(...[0,1,2].map((ee)=>k[W][ee]+(F[W][ee]-k[W][ee])*z)),k[W].some((ee,ye)=>Math.abs(ee-F[W][ye])>0.1))K.position.y+=o*Math.sin(z*Oe)*14;if(V&&!W&&e[d][9])K.position.x+=e[d][9]*Ce(x,1.1,2.6);K.updateMatrix()}),Ay.forEach((K,W)=>{if(K.visible=V,V){if(K.position.set(...F[W]),K.position.y+=o*0.3,!W&&e[d][9])K.position.x+=e[d][9]*Ce(x,1.1,2.6);K.scale.setScalar(u*r*(0.75+0.3*Math.abs(Math.sin((x-0.85)*4)))),K.material.color.set(Kh?16727536:F[3]===!1?16762967:8188570)}}),Nn.updateMatrix(),Ty.forEach((K,W)=>{let[ee,ye]=Zh[W?"black":"red"],B=Tr([ee,32,ye]).applyMatrix4(Nn.matrix),L=Tr([0,36,0]).applyMatrix4(qh[W].matrix),J=Tr([0,1,0]).applyQuaternion(qh[W].quaternion),O=i[1]+o*3,H=new ls([B,B.clone().add(Tr([5,o*5,0])),Tr([B.x+(L.x-B.x)*0.5,O+o*(10+W*3),Math[o>0?"max":"min"](B.z,L.z)+o*(4+W*5)]),L.clone().addScaledVector(J,11),L],!1,"centripetal");K.geometry.dispose(),K.geometry=new cs(H,48,0.95*r/1.5,8)});let G=new Set(d>=0&&(V||e[d][7]&&x>1.3)?e[d][4]||[]:[]);for(let K of Yh)if(!G.has(K))bp(K).material=yp[K],Yh.delete(K);for(let K of G){let W=bp(K);if(W.material!=ol)yp[K]=W.material,W.material=ol,Yh.add(K)}},lead:g,list:e},say:(E)=>{let[A,d]=M(E);if(A<0)return[];if(e[A][7])return[[e[A][5],...a]];if(e[A][6]==="")return[[e[A][5],...a]];let x=e[A][6]||(e[A][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(h?"":`${A+1} of ${e.length}: `)+e[A][5],...a],[`Good: ${x}`,..._,"good"]]}}}var bp=(e)=>{let[t,n]=e.split(":"),i=oe[t];return n?i.children[n].children[0]:i.children[0]},ol=ce(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),Yh=new Set,yp={};var Kh=!1;var wp=(e)=>{Kh=!!e,ol.color.set(e?16727536:8188570),ol.emissive.set(e?14684368:4186218)};var Lt=(e,t,n,i,s,r,o)=>({id:e,side:"under",a:t,an:n,b:i,bn:s,col:r,thick:o}),cl={drvPower:[Lt("v1","K4","BAT row","X11","Driver 1, VM","red",1),Lt("g1","P2","GND row","X13","Driver 1, GND","black",1),Lt("v2","L4","BAT row","X2","Driver 2, VM","red",1),Lt("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[Lt("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),Lt("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),Lt("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),Lt("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),Lt("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),Lt("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[Lt("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),Lt("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[Lt("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),Lt("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),Lt("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),Lt("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[Lt("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),Lt("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),Lt("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),Lt("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[Lt("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[Lt("wl","E4","5V row","whiteL","white lights, resistors","red"),Lt("ws","I6","ESP32 pin 18","whiteS","white lights, short legs","white"),Lt("rs","J6","ESP32 pin 19","redL","red lights, resistors","yellow"),Lt("rg","K2","GND row","redS","red lights, short legs","black"),Lt("ol","C16","ESP32 pin 13","leftL","left yellow light, resistor","orange"),Lt("or","O6","ESP32 pin 23","rightL","right yellow light, resistor","blue"),Lt("og","M2","GND row","turnS","yellow lights, short legs","black")]},xo=(e)=>cl[e].map((t)=>[t.a,t.an,t.b,t.bn,["w_"+t.id]]),Tp=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],Ap=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],ll=(e,t,n,i)=>i.slice(1).map((s,r)=>[n+(t-r),`Driver ${e}, ${i[r]}`,n+(t-r-1),`Driver ${e}, ${s}`,[]]),Ar={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},Cy=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:xo("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:xo("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:xo("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:xo("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:xo("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([e,t])=>Ar[e][0]<Ar[t][0]?[...Ar[e],...Ar[t],[]]:[...Ar[t],...Ar[e],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:ll(1,18,"R",Tp)},{k:"d1r",n:"Driver 1, motor side",p:ll(1,18,"X",Ap)},{k:"d2l",n:"Driver 2, ESP32 side",p:ll(2,9,"R",Tp)},{k:"d2r",n:"Driver 2, motor side",p:ll(2,9,"X",Ap)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([e,t,n,i])=>[e,"ESP32 pin "+t,n,"ESP32 pin "+i,[]])}],Py="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),Iy="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),Ep=(e)=>String.fromCharCode(65+e),Rp=(e,t)=>e.map((n,i)=>[Ep(i)+t,"ESP32 pin "+n,Ep(i+1)+t,i<14?"ESP32 pin "+e[i+1]:"empty leg",[]]),Er=(e)=>Cy.find((t)=>t.k==e),uw=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},Er("rows"),Er("apart"),{k:"e16",n:"ESP32 legs, row 16",p:Rp(Py,16)},{k:"e6",n:"ESP32 legs, row 6",p:Rp(Iy,6)},Er("d1l"),Er("d1r"),Er("d2l"),Er("d2r")],dw={k:"motor",n:"The 4 motors",ok:1,p:cl.motors.map(([e,t,n,i,s],r)=>[t,`${e}, ${n}`,i,`${e}, ${s}`,[]])},fw={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((e)=>[...e,[]])};var ei=(e,t,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",e,t],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",t]],yn=(e)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",e]];var Wi="Must be connected",bo="Must not touch",ds="Measure volts";vt("blob",(e)=>{X(e,new kn(1,18,12),ce(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var Sw=[Gs(0.95,1,0.12),Gs(-0.95,1,0.12)];var Dy=[["A16","A4"],["B6","B2"],["A6","B10"]],Mw=[...Dy,...["drvPower","drv3v3","standby","front","rear"].flatMap((e)=>cl[e].map((t)=>[t.a,t.b]))];function Cp(e){let t=[];for(let a in oe)if(a.startsWith("w_")){let[,l,c]=oe[a].children;t.push({id:a,o:[oe[a]],e:[l.position,c.position]})}for(let a of["mbred","mbblk"])if(oe[a])t.push({id:a,o:[oe[a]],e:[]});if(oe.links?.children.forEach((a,l)=>t.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),oe.mstub)for(let a=0;a<oe.mstub.children.length;a+=2){let[l,c]=oe.mstub.children.slice(a,a+2);t.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>oe[a]?a=="dmm"?oe[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):oe[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(oe).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return e.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of t)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((h)=>o(c,h)))))l.o.forEach(a)}),e.show=(a)=>{Object.assign(i,a),e.repose()},e.shown=()=>t.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||oe.links.visible)&&(a.id!="mstub"||oe.mstub.visible)).map((a)=>a.id),e}var yo={base:"",ready:()=>{}},Ny=[0,1,0],Rr=[0,-1,0],fs={mic:["Microphone","mic",(e,t)=>{X(e,Xe(7,1.6,48),[ce(1118484,0.5),ce(16777215,0.45,0.05,{map:nn(14,14,(n)=>{n.fillStyle="#121216",n.fillRect(0,0,14,14),n.strokeStyle="#d8b25a",n.lineWidth=0.9;for(let i of[0.3,3.45])n.beginPath(),n.arc(7,7,6.2,i,i+2.5),n.stroke();yr(n,7,7,1,"#d8b25a"),["L/R","WS","SCK"].forEach((i,s)=>rt(n,i,7+(s-1)*2.54,5,0.95)),["GND","VDD","SD"].forEach((i,s)=>rt(n,i,7+(s-1)*2.54,9.1,0.95))})}),ce(1118484,0.5)],0,-0.8,0),[["L/R","WS","SCK"],["GND","VDD","SD"]].forEach((n,i)=>n.forEach((s,r)=>{let o=(r-1)*2.54,a=i?3.8:-3.8;X(e,Xe(0.8,0.8,12),zn,o,0.3,a),X(e,be(2.5,2.5,2.5),ce(15254058,0.5),o,-2.9,a),X(e,be(0.64,8,0.64),fi,o,-3.5,a),t[s]=[o,-4.6,a,Rr]}))}],amp:["Amplifier MAX98357",2724,(e,t)=>{Hi(e,18,19,4857734,(i)=>{["LRC","BCLK","DIN","GAIN","SD","GND","VIN"].forEach((s,r)=>{yr(i,16.2,9.5+(r-3)*2.54),rt(i,s,14.7,9.5+(r-3)*2.54,1.2,"#fff","right")}),rt(i,"MAX98357A",8.2,1.4,1.1),rt(i,"+",5.4,7,1.8),rt(i,"-",5.4,12,1.8)});let n=ce(3124810,0.45);X(e,be(7.4,8.4,10.2,0.3),n,-6.6,4.2,0);for(let i of[-2.5,2.5])X(e,Xe(1.7,0.4),Rt,-6.2,8.4,i),X(e,be(2.6,0.5,0.4),In,-6.2,8.5,i),X(e,be(0.4,2.6,2.8),In,-10.35,2.6,i);X(e,be(3,0.8,3),In,1.4,0.4,0.4);for(let[i,s]of[[0,-4],[2.6,-4.2],[0,5],[2.4,5.4]])Qa(e,i,s);["LRC","BCLK","DIN","GAIN","SD","GND","VIN"].forEach((i,s)=>{let r=(s-3)*2.54;X(e,Xe(0.8,0.8,12),zn,7.2,0.3,r),X(e,be(2.5,2.5,2.5),ce(15254058,0.5),7.2,-2.9,r),X(e,be(0.64,8,0.64),fi,7.2,-3.5,r),t[i]=[7.2,-4.6,r,Rr]}),t["SPK+"]=[-10.6,2.6,-2.5,[-1,0,0]],t["SPK-"]=[-10.6,2.6,2.5,[-1,0,0]]}],speaker:["Speaker, 3070","spk",(e,t)=>{X(e,be(31,15,70,1),ho,0,8,0),X(e,be(31,2,70,0.8),ho,0,16,0);let n=X(e,Xe(12.5,1.4,48),ce(986898,0.5),0,17.2,0);n.scale.z=1.7;let i=X(e,new di(10,1.7,14,48),ce(1842208,0.4),0,17.6,0);i.rotation.x=Oe/2,i.scale.y=1.7,X(e,new kn(6,32,16,0,7,0,1.2),ce(2763312,0.35),0,14.7,0).scale.set(1,0.8,1.5);for(let r of[-13,13])for(let o of[-32,32])X(e,Xe(2,0.3),In,r,17,o);t["+"]=[15.5,8,24,[1,0,0]],t["-"]=[15.5,8,27,[1,0,0]]}],knob:["Knob module",1103,(e,t)=>{Hi(e,27,19,1118486,(n)=>{["CLK","DT","SW","+","GND"].forEach((i,s)=>{yr(n,25,9.5+(s-2)*2.54),rt(n,i,23.4,9.5+(s-2)*2.54,1.4,"#fff","right")}),rt(n,"KY-040",4,17.4,1.4)}),X(e,be(12,6.6,12.4,0.3),ce(2072210,0.45),-5.2,3.3,0),X(e,be(12.2,1.4,12.6,0.3),Rt,-5.2,6.4,0),X(e,Xe(3.5,6),Rt,-5.2,9.4,0),X(e,Xe(3,13,40),Rt,-5.2,18,0),X(e,be(1.4,9,6.4),ce(1380395,0.9),-3,20.4,0).visible=!1,["CLK","DT","SW","+","GND"].forEach((n,i)=>{let s=(i-2)*2.54;X(e,be(2.5,2.5,2.5),Ht,11.6,1.25,s),X(e,be(7.6,0.64,0.64),fi,15.6,1.4,s),t[n]=[14,1.4,s,[1,0,0]]})}],screen:["Touch screen, back side up","pen",(e,t)=>{let n=new Ah,i=(r)=>{let o=n.load(yo.base+r,()=>yo.ready());return o.colorSpace=jr,o.anisotropy=16,o},s=ce(11740718,0.5);X(e,be(86,1.6,50),[s,s,ce(16777215,0.42,0.05,{map:i("screen-back.jpg")}),ce(16777215,0.3,0,{map:i("screen-front.jpg")}),s,s],0,-0.8,0),X(e,be(69,4,49.6,0.4),Ri,1,-3.6,0),X(e,be(26,2.8,27,0.3),Rt,-3.4,1.4,11.3).material=ce(13619926,0.32,0.9);for(let r of[-38,38])for(let o of[-21,21])X(e,Xe(2,3.4),Ri,r*1.02,-7.3,o);["T_IRQ","T_DO","T_DIN","T_CS","T_CLK","SDO","LED","SCK","SDI","DC","RESET","CS","GND","VCC"].forEach((r,o)=>{let a=(o-6.5)*2.54;X(e,be(2.5,2.5,2.5),Ht,-41.4,1.25,a),X(e,be(0.64,8.5,0.64),fi,-41.4,4.25,a),t[r]=[-41.4,5.5,a,Ny]})}],led:["Light bar",1818,(e,t)=>{Hi(e,54.2,10.2,1118484,(n)=>{[["GND",1.6],["DIN",4],["5V",6.3],["GND",8.6]].forEach(([i,s])=>{n.fillStyle="#d3d6da",n.fillRect(51.6,s-0.85,2.6,1.7),rt(n,i,51,s,1.25,"#fff","right")})},1.2);for(let n=0;n<8;n++){let i=-22.4+n*5.75;X(e,be(5,1.5,5,0.2),Ri,i,0.75,0);let s=X(e,Xe(1.9,0.2,32),ce(16773568,0.2,0,{emissive:16762967,emissiveIntensity:0.35}),i,1.55,0);X(e,be(0.7,0.2,0.7),In,i,1.6,0)}t.GND=[25.8,0.5,-3.5,[1,0,0]],t.DIN=[25.8,0.5,-1.1,[1,0,0]],t["4-7VDC"]=[25.8,0.5,1.2,[1,0,0]]}],usb:["USB-C socket",3393,(e,t)=>{X(e,be(11,9,15,3),Ht,0,5,0),X(e,be(3,11,17,3),Ht,-5.6,5.4,0);let n=X(e,be(1,3.4,9.2,0.5),Rt,-7,5.4,0);X(e,be(1.1,1,6.4),In,-7.1,5.4,0),t.red=[5.5,5,-2,[1,0,0]],t.black=[5.5,5,2,[1,0,0]]}],sw:["Power switch",1864,(e,t)=>{X(e,be(15,2,10.5,0.5),ho,0,13,0),X(e,be(12.6,9,8.4),ho,0,8,0);let n=X(e,be(11,4,7,0.6),Ht,0,14.4,0);n.rotation.z=-0.2,n.name="rock";let i=X(e,new Bn(9,5),ce(16777215,0.5,0,{transparent:!0,map:nn(9,5,(s)=>{rt(s,"I",2,2.5,3),rt(s,"O",7,2.5,3)})}),0,2.05,0);i.rotation.x=-Oe/2,n.add(i);for(let s of[-3,3])X(e,be(0.8,4.4,4),Rt,s,2.4,0);t.in=[-3,0.4,0,Rr],t.out=[3,0.4,0,Rr]}]},Pp=(e)=>(t,n)=>{X(t,Xe(8,3.6,48,9),Ht,0,0,0);let i=X(t,new kn(6,40,20,0,7,0,1.35),ce(e,0.3),0,0,0);i.scale.y=0.72;let s=X(t,new di(6.4,1.4,14,48),Ht,0,1.8,0);s.rotation.x=Oe/2,X(t,Xe(5.8,11,40),Ht,0,-7,0);let r=X(t,Xe(8.2,2.4,6),Rt,0,-6,0);for(let o of[-2.5,2.5])X(t,be(0.6,7,2.2),Rt,o,-15.6,0);X(t,Xe(9,1.2,40),ce(16777215,0.3,0,{transparent:!0,opacity:0.25}),0,-21.4,0).name="stand",n.A=[-2.5,-18.4,0,Rr],n.B=[2.5,-18.4,0,Rr]};fs.red=["Red button",2561,Pp(13117470)];fs.blue=["Blue button",2559,Pp(2064342)];var Ly=(e,t)=>{let n=new Je;X(n,Xe(5,17,48),[ce(1381916,0.35,0.1),Rt,Ht]);let i=X(n,new as(5.06,5.06,16.6,16,1,!0,-0.85,1.7),ce(16777215,0.4,0.1,{map:nn(9,17,(r)=>{r.fillStyle="#c3cad6",r.fillRect(0,0,9,17);for(let o=0;o<4;o++)r.fillStyle="#15161c",r.fillRect(3,2+o*4,3,0.9)},12)}));i.rotation.y=Oe/2;let s=X(n,new as(5.06,5.06,16.6,24,1,!0,-0.9,1.8),ce(16777215,0.4,0.1,{transparent:!0,map:nn(18,17,(r)=>{r.fillStyle="#e9ecf2",rt(r,"1000uF",9,6,3.6,"#e9ecf2"),rt(r,"16V",9,11,3.6,"#e9ecf2")},12)}));return s.rotation.y=-0.55,n.rotation.x=-Oe/2,n.position.set(0,t,0),e.add(n),n},Uy=(e,t)=>X(e,new cs(new ls(t.map((n)=>new N(...n)),!1,"centripetal"),24,0.32,8),Rt);fs.caps=["2 capacitors, 1000uF",515,(e,t)=>{[5.2,15.4].forEach((i,s)=>{let r=new Je;r.name="cap"+s,Ly(r,i);for(let o of[-1,1])Uy(r,[[o*2.5,i,-8.4],[o*2.7,i,-11],[o*4,(i+10.3)/2,-16],[o*4,10.3+(s?0.35:-0.35),-20],[o*4,10.3+(s?0.3:-0.3),-24.4]]);e.add(r)});let n=X(e,be(10.8,20.8,6,4.6),ce(15324554,0.8,0,{transparent:!0,opacity:0.55}),0,10.3,1);n.name="band",t["+"]=[-4,10.3,-23,[0,0,-1]],t["-"]=[4,10.3,-23,[0,0,-1]]}];fs.ledb=["Light bar, back side",1818,(e,t)=>{let n=[["GND",1.4],["4-7VDC",3.8],["DIN",6.3],["GND",8.8]];Hi(e,54.2,10.2,1118484,(i)=>{for(let[s,r]of n)i.fillStyle="#d3d6da",i.fillRect(51.2,r-0.8,3,1.6),i.fillRect(0,r-0.8,3,1.6),rt(i,s,50.6,r,1.4,"#fff","right"),rt(i,s=="DIN"?"DOUT":s,3.6,r,1.4,"#fff","left");for(let s of[16,38])i.fillStyle="#d9dade",i.beginPath(),i.arc(s,5.1,1.3,0,7),i.fill()},1.2);for(let i=0;i<8;i++)X(e,be(5,1.5,5,0.2),Ri,-22.4+i*5.75,-1.95,0);n.forEach(([i,s],r)=>t[r==3?"GND2":i]=[25.6,0.4,s-5.1,[1,0,0]])}];var hl={r:14826318,o:15763770,k:4604495,n:9067060,y:15909424,g:4177762,b:3516392,v:10117848,e:10132646,w:15856110},Vn={r:"red",o:"orange",k:"black",n:"brown",y:"yellow",g:"green",b:"blue",v:"purple",e:"grey",w:"white"},ul=[[2,"usb","red","sw:in","r","thick"],[2,"sw","out","B4","r","thick"],[2,"caps","+","B3","r","thick"],[2,"caps","-","B13","k","thick"],[2,"usb","black","B14","k","thick"],[3,"screen","VCC","A10","o",""],[3,"screen","GND","A20","k",""],[3,"screen","CS","41","b",""],[3,"screen","RESET","39","e",""],[3,"screen","DC","40","v",""],[3,"screen","SDI","47","g",""],[3,"screen","SCK","21","y",""],[3,"screen","LED","42","w",""],[3,"screen","T_CLK","21b","y",""],[3,"screen","T_CS","14","b",""],[3,"screen","T_DIN","47b","g",""],[3,"screen","T_DO","13","v",""],[3,"screen","T_IRQ","12","e",""],[4,"mic","VDD","A9","o",""],[4,"mic","GND","A15","k",""],[4,"mic","L/R","A16","n",""],[4,"mic","WS","4","y",""],[4,"mic","SCK","5","g",""],[4,"mic","SD","6","b",""],[4,"amp","VIN","A5","r",""],[4,"amp","GND","A17","k",""],[4,"amp","DIN","7","v",""],[4,"amp","BCLK","15","e",""],[4,"amp","LRC","16","w",""],[4,"speaker","+","amp:SPK+","r","own"],[4,"speaker","-","amp:SPK-","k","own"],[5,"red","A","38","w","half"],[5,"red","B","A21","n","half"],[5,"blue","A","17","w","half"],[5,"blue","B","A22","n","half"],[5,"knob","+","A8","o",""],[5,"knob","GND","A18","k",""],[5,"knob","CLK","1","y",""],[5,"knob","DT","2","g",""],[5,"knob","SW","8","b",""],[5,"led","4-7VDC","A2","r","half"],[5,"led","GND","A19","n","half"],[5,"led","DIN","18","v","half"]];var vo=(e)=>/^[A-R]\d+$/.test(e);var ti=(e)=>{if(vo(e))return e;let t=/b$/.test(e),n=vr(e.replace("b",""));return Ci(n.c,t?at.extra:n.r)},Oy=(e)=>{let[t,n]=fo(e);if(n!=at.power&&n!=at.power-1)return"";return Object.keys(Dn).find((i)=>t>=Dn[i][0]&&t<=Dn[i][1])||""},Cr=(e)=>vo(e)?Oy(e)+" row":"pin "+e.replace("b",", second wire pin"),So=(e,t)=>`w_${e}_${t}`;var De=-9,Kt=(e)=>new N(...e),ln=+document.body.dataset.part.slice(1);yo.base="../../arcade-3d/";yo.ready=()=>dispatchEvent(new Event("resize"));gp(Wh);pp(vt);var vn={},Zt=(e,t,n,i,s,r=[0,0,0])=>vt(e,(o)=>{let a=new Je,l={};fs[t][2](a,l),a.position.set(n,De+i,s),a.rotation.set(...r),a.updateMatrix();for(let c in l){let[h,f,u,g]=l[c];vn[e+":"+c]={p:Kt([h,f,u]).applyMatrix4(a.matrix),d:Kt(g).transformDirection(a.matrix)}}a.traverse((c)=>{if(c.name=="stand")c.visible=!1}),o.add(a)}),eu=(e,t,n,i)=>vt(e,(s)=>{let r=new Je;r.position.set(t,De,n),i(r),s.add(r)}),tu=(e,t,n,i,s,r)=>{let o=X(e,new Bn(t,n),ce(16777215,0.6,0,{transparent:!0,map:nn(t,n,s,r)}),0,i,0);return o.rotation.x=-Oe/2,o.castShadow=!1,o},To=(e,t,n,i,s=90)=>X(e,new cs(t,s,n,10),i),Dr=(e)=>new ls(e.map((t)=>Array.isArray(t)?Kt(t):t),!1,"centripetal");Zt("usb","usb",-88,0,66);Zt("sw","sw",-40,5.3,46,[Oe/2,0,0]);Zt("caps","caps",40,0,74);if(ln==3)Zt("screen","screen",104,9,-4);if(ln==4)Zt("mic","mic",-66,15,-44,[1.05,0,0]),Zt("amp","amp",-72,20,8,[1.05,Oe/2,0]),Zt("speaker","speaker",-136,0,12);if(ln==5)Zt("red","red",76,5,56,[Oe,0,0]),Zt("blue","blue",106,5,56,[Oe,0,0]),Zt("knob","knob",100,6,-2,[0,Oe,0]),Zt("led","ledb",-104,3.6,-8);if(ln==7)Zt("screen","screen",104,9,-4),Zt("mic","mic",-66,15,-44,[1.05,0,0]),Zt("amp","amp",-72,20,8,[1.05,Oe/2,0]),Zt("speaker","speaker",-136,0,12),Zt("red","red",76,5,56,[Oe,0,0]),Zt("blue","blue",106,5,56,[Oe,0,0]),Zt("knob","knob",-12,6,-84,[0,-Oe/2,0]),Zt("led","ledb",62,3.6,-84);vt("esp",(e)=>{let t=po(),n=X(t,new kn(0.9,14,10),new hi({color:16728128}),-24.5,1.2,9.2),i=X(t,new kn(2.6,16,12),new hi({color:16724016,transparent:!0,opacity:0.35,depthWrite:!1}),-24.5,1.2,9.2);n.name=i.name="pled",e.add(t)});var An=[0,12.6,gt(8)],Dp=(e,t)=>{X(e,be(8.4,2.6,8.6,1.2),Rt,t-0.6,0,0),X(e,be(20,6.6,11.4,2.6),ce(2763313,0.5),t-14.6,0,0)},Fy=ce(3487037,0.55);eu("chg",0,0,(e)=>{let t=new Je;Dp(t,0),To(t,Dr([[-24,0,0],[-33,-1,-1],[-40,-2.6,-10],[-42,-2.8,-30],[-42,-2.8,-46]]),1.7,Fy),t.position.set(-95.5,5.4,66);let n=new Je;X(n,be(34,24,30,4),ce(15856116,0.4),0,12,0),tu(n,30,12,24.1,(i)=>{rt(i,"5V 2A",15,6,6,"#50505a")}),n.position.set(-42,-5.4,-60),t.add(n),e.add(t)});vt("mac",(e)=>{let t=new Je;Dp(t,0),To(t,Dr([[-24,0,0],[-34,-1,0],[-52,-10,6],[-74,-22,10],[-120,-22,6]]),1.7,ce(15329774,0.5)),e.add(t)});vt("press",(e)=>{let t=ce(16762967,0.35,0,{emissive:16753183,emissiveIntensity:0.5}),n=new Je;X(n,Xe(2.6,7,24,0.1),t,0,3.5,0),X(n,Xe(1.1,11),t,0,12,0),n.rotation.x=Oe/2,e.add(n)});var By=[-95.5,De+5.4,66],wo=[-40,De+5.3,60],ky=()=>{let e;return oe.sw.traverse((t)=>{if(t.name=="rock")e=t}),e},zy=ky(),ms={sw:null,cable:null,mac:null},Ln=(e)=>{ms.sw=!!e,zy.rotation.z=e?0.2:-0.2},pi=(e)=>{ms.cable=e>0.98,oe.chg.children[0].children[0].position.x=By[0]-34*(1-e)},Nr=(e,t=[-33.3,An[1]+1.7,An[2]+6.2])=>{ms.mac=e>0.98,oe.mac.children[0].position.set(t[0]-34*(1-e),t[1],t[2])},Ao=(e,t,n)=>{let i=e>t-0.9&&e<t+0.5,s=wo[0]+(n?-3:3);oe.press.visible=i,oe.press.position.set(s,wo[1],wo[2]+1.5+13*(1-Ce(e,t-0.7,t))+16*Ce(e,t+0.1,t+0.5))},Np=(e,t)=>{oe.press.visible=!1,pi(Ce(e,t,t+1)),Ao(e,t+2,1),Ln(e>t+2),qi(e>t+2.1)},qi=(e)=>oe.esp.traverse((t)=>{if(t.name=="pled")t.visible=!!e});vt("ironT",(e)=>{let t=new Je;X(t,Xe(1.3,7,20,0.25),ce(13209434,0.35,0.8),0,3.5,0),X(t,Xe(2,16),Rt,0,15,0),X(t,Xe(3.4,3),ce(2763312,0.6),0,24,0),X(t,Xe(3,34),ce(4156415,0.5),0,42,0),us(t,0.5,-1,-0.45),t.scale.setScalar(0.7),e.add(t);let n=new Je;X(n,Xe(0.4,40,10),ce(14672874,0.3,0.9),0,20,0),us(n,-0.85,-1,-0.3),n.scale.setScalar(0.7),e.add(n)});var Hs=(e,t,n=1.3)=>{let i=0,s=null;for(let[r,o]of t){if(e>r+n*0.55)i++;if(e>r-0.35&&e<r+n+0.3)s=[r,o]}if(oe.ironT.visible=!!s,s){let[r,o]=s,a=26*(1-Ce(e,r-0.35,r))+26*Ce(e,r+n-0.1,r+n+0.3),l=Array.isArray(o)?o:o.toArray();oe.ironT.children[0].position.set(l[0],l[1]+0.5+a,l[2]),oe.ironT.children[1].position.set(l[0]+0.4,l[1]+0.5+a*1.5+(e>r+n*0.7?5:0),l[2])}return i};vt("cutter",(e)=>{for(let t of[-1,1]){let n=new Je;X(n,be(1.6,1.8,13,0.5),Rt,0,0,6),X(n,be(4.4,4,40,1.8),ce(14826318,0.5),t*1.6,0,32),n.rotation.y=t*0.22,e.add(n)}});var Lp=(e,t,n,i,s)=>{oe.cutter.visible=e>t-0.7&&e<t+0.7,oe.cutter.position.set(n,i,s+34*(1-Ce(e,t-0.7,t-0.1))+34*Ce(e,t+0.25,t+0.7));let r=0.22*(1-Ce(e,t-0.08,t+0.1));oe.cutter.children.forEach((o,a)=>o.rotation.y=(a?1:-1)*r)};vt("finger",(e)=>{let t=new Je,n=ce(14262396,0.6);X(t,new Na(5,30,10,24),n,0,20,0),X(t,new kn(3.4,20,14),ce(15780272,0.35),0,6.5,-3.6).scale.set(1,1.25,0.5),us(t,-0.25,-1,-0.55),e.add(t)});vt("eyes",(e)=>{for(let t=0;t<2;t++){let n=X(e,new di(2.9,0.5,8,32),new hi({color:16762967,depthTest:!1}));n.renderOrder=9,n.castShadow=!1,n.rotation.x=Oe/2}});var fl={},an={};var Up=(e,t)=>{let n=X(e,be(2.45,14,2.45,0.15),Ht);n.position.copy(t).multiplyScalar(5.5),n.quaternion.setFromUnitVectors(Kt([0,1,0]),t)},Op=(e,t=1.05)=>X(e,new kn(t,14,10),zn),Fp=(e,t,n,i,s,r,o,a,l,c)=>{fl[e]=t,an[e]={A:s,B:r,da:o,db:a},vt(e,(h)=>{To(h,t,n,ce(i,0.45));for(let[f,u,g]of[[s,o,l],[r,a,c]]){let _=new Je;if(_.position.copy(f),g=="plug")Up(_,u);else if(g=="ball")Op(_,n>0.8?1.25:1);h.add(_)}})},dl=Kt([0,1,0]),Hn=gt(17),ps=He(7),Vs=He(12),Pr=(e)=>vn[e].p.toArray(),Qh={w_usb_red:["r",[Pr("usb:red"),[-76,-5,62],[-60,-7,46],[-48,-6,40],[-43.2,-4,42.5],Pr("sw:in")]],w_sw_out:["r",[Pr("sw:out"),[-36.6,-4,42],[-30,-3,36],[-20,1,31],[ps-0.3,2.6,28],[ps,1.2,24],[ps,1.1,21.6],[ps-0.8,1.1,19.4],[He(5.6),1.1,Hn],[He(4)+1.1,1.3,Hn],[He(4),0.5,Hn]]],"w_caps_+":["r",[Pr("caps:+"),[35,1,45],[28,3.5,41],[8,6.5,34],[-8,6.3,30.5],[ps+0.3,4.4,27.6],[ps,2.9,24],[ps,2.8,21.6],[ps-0.8,2.8,19.4],[He(4.6),2.8,Hn],[He(3)+1.1,2.3,Hn],[He(3),0.5,Hn]]],"w_caps_-":["k",[Pr("caps:-"),[44,-1,44],[42,-5,36],[26,-5.5,31.5],[8,-1,31],[1.5,2.4,29],[Vs,1.4,25.4],[Vs,1.1,21.6],[Vs+0.5,1.1,19.5],[He(13),0.5,Hn]]],w_usb_black:["k",[Pr("usb:black"),[-72,-7.8,75],[-42,-7.8,71],[-12,-7.6,58],[-2,-3,40],[Vs-0.2,4,29],[Vs,2.9,24],[Vs,2.8,21.6],[Vs+0.8,2.8,19.5],[He(13),2.8,Hn],[He(14)-0.5,2,Hn],[He(14),0.5,Hn]]]};for(let e in Qh){let[t,n]=Qh[e];Fp(e,Dr(n),0.82,hl[t],Kt(n[0]),Kt(n.at(-1)),dl,dl,e.startsWith("w_usb")?"":"ball",e=="w_usb_red"?"ball":"")}var nu=Object.keys(Qh),Gy=nu.slice(1),Vy=[4,3,13,14];vt("bends",(e)=>Vy.forEach((t)=>{let n=new Je;To(n,Dr([[He(t),0.4,Hn],[He(t),-2.2,Hn],[He(t),-3,Hn+0.7],[He(t),-3.3,gt(18)-0.4],[He(t),-3.4,gt(18)+1]]),0.42,ce(13666894,0.35,0.85),24);let i=X(n,new kn(1.25,16,12),zn,He(t),-3,gt(18));i.scale.y=0.8,e.add(n)}));var Eo=[16108573,8077252,7027222,13214266],Ir=13.5;if(ln==5||ln==7)vt("res",(e)=>{let t=vn["led:DIN"].p,n=new Je;n.position.copy(t);let i=ce(14205588,0.55),s=(r,o,a,l)=>{X(n,Xe(r,o,20),a,l,0.5,0).rotation.z=Oe/2};s(0.32,Ir+0.6,Rt,Ir/2),s(1.05,4.4,i,Ir/2);for(let r of[-1,1])s(1.3,1.5,i,Ir/2+r*2.4);[1.9,0.8,-0.4,-2.4].map((r,o)=>[Eo[o],r]).forEach(([r,o])=>s(1.33,0.55,ce(r,0.5),Ir/2-o)),Op(n,0.9),e.add(n)});var Bp=(e)=>{let[t,n]=fo(ti(e));return Kt([He(t),n==at.power-1?0.5:5.5,gt(n)])},kp=(e)=>(ln==7?e[0]>2:e[0]==ln)&&e[5]!="thick",Hy=ul.filter(kp);Hy.forEach(([,e,t,n,i,s],r)=>{let o=So(e,t),a=vn[e+":"+t],l=e=="led"&&t=="DIN",c=a.p.clone(),h=s=="own";if(l)c.x+=Ir;let f=h?vn[n].p:Bp(n),u=h?vn[n].d:dl,g=s?1:12.5,_=c.clone().addScaledVector(a.d,g),S=f.clone().addScaledVector(u,h?0.6:12.5),p=_.distanceTo(S),m=Math.min(26,6+p*0.14),M=Math.max(_.y,S.y)+Math.min(30,5+p*0.12)+r%6*1.7,R=_.clone().addScaledVector(a.d,m*(s=="half"?0.5:1)),w=S.clone().addScaledVector(u,h?9:m*0.8),E=R.clone().lerp(w,0.5);E.y=h?De+2+r%2:Math.max(M,9),E.z+=h?12:(r%5-2)*1.6,R.y=Math.max(R.y,De+2),w.y=Math.max(w.y,De+2),Fp(o,Dr([_,_.clone().addScaledVector(a.d,2.5),R,E,w,S.clone().addScaledVector(u,2.5),S]),h?0.8:0.72,hl[i],c,f,a.d,u,h?"":s?"ball":"plug",h?"":"plug")});var zp=(e,t)=>vt(e,(n)=>{for(let[i,s,,r,o,a]of ul)if(i>2&&a!="own"&&t(i,s)){let l=new Je,c=Bp(r),h=c.z<0?-1:1;l.position.copy(c),Up(l,dl),To(l,Dr([[0,12.4,0],[0,16,0],[0,19,h*3],[0,20,h*8]]),0.72,ce(hl[o],0.45),16),n.add(l)}});zp("stubs",(e)=>e<ln&&ln<7);if(ln==7)for(let e of["screen","mic","amp","red","blue","knob","led"])zp("stub_"+e,(t,n)=>n==e);var mi=(e,t)=>{let n=oe[e].children[0].geometry,i=n.index.count;n.setDrawRange(0,Math.floor(i/60*t)*60)},Wy=(e)=>{let[t,n,i]=oe[e].children,s=an[e];t.visible=n.visible=i.visible=!0,n.position.copy(s.A),i.position.copy(s.B),mi(e,1)},Mo=2.5,iu=(e,t)=>{let[n,i,s]=oe[e].children,{A:r,B:o,da:a,db:l}=an[e];oe[e].visible=t>0,i.position.copy(r).addScaledVector(a,22*(1-Ce(t,0,0.7))),n.visible=t>0.6,mi(e,0.02+0.98*Ce(t,0.6,1.4)),s.visible=t>1.3,s.position.copy(o).addScaledVector(l,22*(1-Ce(t,1.35,2)))},su=(e)=>{let t=oe.caps.children[0];t.rotation.z=e,t.position.set(40+10.3*Math.sin(e),De+10.3-10.3*Math.cos(e),74)},ru=(e,t)=>{let[n,i]=oe[e].children,s=n.geometry.index.count,r=Math.floor(s/60*0.07*t)*60;n.geometry.setDrawRange(r,s-r),i.visible=t<0.02},Gp=()=>{for(let e in an)Wy(e);su(0),oe.esp.children[0].position.set(...An),oe.esp.children[0].rotation.set(0,0,0),qi(!1),Ln(!1),ms.sw=ms.cable=ms.mac=null,oe.bends.children.forEach((e)=>{e.visible=!0,e.children[1].visible=!0});for(let e of["red","blue","knob"])if(oe[e])oe[e].position.y=0},je={},Xi=(e)=>{if(je[e])return je[e];let[t,n]=fo(e);return[He(t),8.7,gt(n)]},Ip=(e,t)=>t.length>7||t.startsWith("ESP ")?t:`${e} tip: ${t}`,Xt=(e,t={})=>{let n=al(e.map((s)=>[Xi(s.a),Xi(s.b),s.r,!0,s.w||[],s.n||`${s.a} and ${s.b}`,s.good,!!s.free,s.d]),{plain:1,spot:[92,De,-14],scale:0.62,size:1,halo:0.6,cap:[2,20,-46],good:[2,20,-34],rest:[[60,De+3,34],[60,De+3,44]],...t}),i=t.lead??Wt;return{...n,zoom:(s)=>{let r=Math.max(0,Math.min(e.length-1,Math.floor((s-i)/Mt))),o=e[r];return o.free?[]:[{p:Xi(o.a),w:t.zw||17,q:Ip("Red",o.a),c:"rd"},{p:Xi(o.b),w:t.zw||17,q:Ip("Black",o.b)}]}}};var Ro=(e,t)=>({"usb:red":"Red wire","usb:black":"Black wire","sw:in":"Tab 1","sw:out":"Tab 2","red:A":"Leg 1","red:B":"Leg 2","blue:A":"Leg 1","blue:B":"Leg 2","caps:+":"Long legs","caps:-":"Stripe legs"})[e+":"+t]||t,Xy={screen:"screen",mic:"microphone",amp:"amplifier",speaker:"speaker",knob:"knob",red:"red button",blue:"blue button",led:"light bar"},En=(...e)=>ul.filter((t)=>kp(t)&&e.some((n)=>n==t[1]||n==t[1]+":"+t[2])),Vp=(e)=>{let t=So(e[1],e[2]),n=an[t],i=e[5]=="own";return[{p:n.A.toArray(),w:24,q:`${Ro(e[1],e[2])}, ${Xy[e[1]]}`},{p:n.B.toArray(),w:24,q:i?e[3].slice(-1)+" screw":`${ti(e[3])}, board`}]},Co=(e,t,n={})=>{let i=e.map((o)=>So(o[1],o[2])),s=n.cap||[2,26,-46],r=(o)=>Math.min(e.length-1,Math.floor(o/Mo));return{on:[...t,...i],far:1,lab:[],view:n.view,zoom:(o)=>o>e.length*Mo?[]:Vp(e[r(o)]),say:(o)=>{let a=e[r(o)];return[[o>e.length*Mo?`${e.length} wires done`:`${r(o)+1} of ${e.length}: ${Vn[a[4]]} wire, ${Ro(a[1],a[2])} to ${ti(a[3])}`,...s]]},play:{d:e.length*Mo+0.7,f:(o)=>i.forEach((a,l)=>iu(a,o-l*Mo))}}},Hp=(e,t,n={})=>{let i=e.map((r)=>So(r[1],r[2])),s=al(e.map((r,o)=>[an[i[o]].A.toArray(),an[i[o]].B.toArray(),"",!0,[i[o]],`${Vn[r[4]]} wire: ${Ro(r[1],r[2])} to ${r[5]=="own"?r[3].slice(-1)+" screw":ti(r[3])}`,""]),{plain:1,cap:n.cap||[2,26,-46],before:(r)=>{let o=Math.max(0,Math.min(e.length-1,Math.floor((r-Wt)/Mt))),a=an[i[o]];oe.eyes.children.forEach((l,c)=>{l.position.copy(c?a.B:a.A),l.scale.setScalar(1+0.18*Math.sin(r*5))})}});return{on:[...t,...i,"eyes"],far:1,lab:[],view:n.view,...s,zoom:(r)=>Vp(e[Math.max(0,Math.min(e.length-1,Math.floor((r-Wt)/Mt)))]),wires:e}};var We=(e)=>`<ol class="do">${e.map((t)=>`<li>${t}</li>`).join("")}</ol>`,ft=(e)=>`<div class="box ok"><b>Check</b>${e}</div>`,wt=(e)=>`<div class="box no"><b>Careful</b>${e}</div>`,qp=(e)=>`<div class="box"><b>Easy trick</b>${e}</div>`,Jt=(e,t)=>`<table class="bk"><tr>${e.map((n)=>`<th>${n}</th>`).join("")}</tr>${t.map((n)=>`<tr>${n.map((i)=>`<td>${i}</td>`).join("")}</tr>`).join("")}</table>`,Sn='<b class="pon">I (ON)</b>',ht='<b class="pof">O (OFF)</b>',Pi="Dial on <b>20</b> in the white <b>DCV</b> part.",Wn="Dial on <b>200 Ω</b>.",Yp="Look at every wire",cn="Press O and pull out the cable first. ",Io=[],ou=[],$p=[],Qe=(e,t,n,i=[])=>{let s=Io.length;Io.push({h:e,t,...n});for(let r of i){let o=()=>s;if(r.scene!==n){let a=ou.length;ou.push({hide:1,h:"",t:"",...r.scene}),o=()=>Io.length+a}$p.push([r,s,o])}},Ge=(e,t,n,i,s,r={})=>({a:[e,t],b:[n,i],q:s,...r}),Yi=(e,...t)=>[[e+" V","g","ok"],...t.map(([n,i])=>[n,"r","bad",i])],Zi=(e,t,n)=>[[e,"g","ok"],[t,"r","bad",n]],qy=(e)=>e.map((t)=>{let[,n,i,s,r,o]=t,a=o=="own",l=a?"Screw "+s.slice(-1):ti(s),c=n=="red"||n=="blue",h=c?Vn[r][0].toUpperCase()+Vn[r].slice(1)+" wire":Ro(n,i);return{nm:c?`${n=="red"?"Red":"Blue"} button, ${Vn[r]}, to ${l}`:`${h} to ${l}`,lab:["On the part",a?"Amplifier":"Solder board"],a:[h,{screen:"Screen",mic:"Microphone",amp:"Amplifier",speaker:"Speaker",knob:"Knob",red:"Red button",blue:"Blue button",led:"Light bar, back side"}[n]],b:[l,a?"green connector":Cr(s)],ask:`Follow the ${Vn[r]} wire with your finger. Are both ends right?`,more:e.indexOf(t)?"":"Your wire can have another colour. Only the 2 names count.",q:Zi("Yes, both ends are right","No, one end is wrong",a?`Loosen the screw, move the wire to <b>${l}</b>, and turn the screw tight again.`:`Pull that plug out and put it on <b>${l}</b>. Count from the end of the row: letter first, then number.`)}}),lu=(e,t,n,i)=>{let s=Hp(e,t,{view:n,cap:i});return[s,{k:"look",n:"Every wire on the right name",g:Yp,set:"Everything is off: switch on O, no cable in. Hold the board like in the picture: <b>1 on the left, A close to you</b>.",items:qy(e),scene:s}]},hn=["board","ruler","sockets","sockJoints","marks","pins","pinJoints","links","rails","railDots","w_5v","w_3v3","w_gnd"],Rn=["usb","sw","caps",...nu,"bends"];var $i=[...hn,...Rn,"esp",...ln>3?["stubs"]:[]],Uo=["chg","press","dmm"],Ws=[246,150,16,-10],ni={cap:[2,22,-48],good:[2,22,-34]};je["Tab 1"]=vn["sw:in"].p.toArray();je["Tab 2"]=vn["sw:out"].p.toArray();je["Long legs"]=vn["caps:+"].p.toArray();je["Stripe legs"]=vn["caps:-"].p.toArray();var Yy=()=>Xt([{a:"A11",b:"A24",r:"1",good:"only a 1, or above 50"},{a:"A1",b:"A24",r:"1",good:"only a 1, or above 50"},{a:"A1",b:"A11",r:"1",good:"only a 1, or above 50"}],{...ni,before:()=>Ln(!1)}),_s="The number can climb first, because the capacitors fill up. Wait until it stops.",Do="Pull off the wires you added in this part, one by one, and test again after each one. The wire that makes it good is on a wrong pin, or its part is broken.",cu=()=>({k:"rows",n:"Power rows apart",g:bo,set:`Switch on ${ht}, <b>no cable</b> in. ${Wn} Use the free pins, there is no plug on them.`,scene:{on:[...$i,"dmm"],far:1,view:Ws,lab:[],...Yy()},items:[Ge("A11","3V3 row","A24","GND row",yn(`3V3 and GND are joined. Do <b>not</b> switch on. ${Do}`),{more:_s}),Ge("A1","5V row","A24","GND row",yn(`5V and GND are joined. Do <b>not</b> switch on. ${Do}`),{more:_s}),Ge("A1","5V row","A11","3V3 row",yn(`5V and 3V3 are joined. This breaks the ESP32-S3. Do <b>not</b> switch on. ${Do}`),{more:_s})]}),Wp=4.2,No=[He(16.6),14,gt(8)],$y=(e,t)=>{let n=e-t;oe.finger.visible=n>0,oe.finger.position.set(No[0],No[1]+2.2+26*(1-Ce(n,0.1,0.9)),No[2]+14*(1-Ce(n,0.1,0.9)))};je.finger=No;var Zy=(e="4.75")=>Xt([{a:"A1",b:"A24",r:"5.03",good:e+" to 5.25 V"},{a:"A11",b:"A24",r:"3.30",good:"3.20 to 3.40 V"},{a:"finger",b:"A24",r:"",good:"",n:"Feel the metal box: cool, or a little warm",free:1}],{...ni,to:on,from:Gn,lead:Wp,before:(t)=>{Np(t,0.4),$y(t,Wp+2*Mt)}}),ml=(e)=>Yi(e+" to 5.25",["0, or below 0.5",cn+"Is the charger in the wall, and is the switch on I? Then test the switch and the red wires again in Part 2, step 7."],[`Between 0.5 and ${e}`,"The charger is too weak, or the cable is thin. Try another charger with <b>5V 2A</b> and another cable. Still low? "+cn+"Something uses too much power."],["Above 5.3",cn+"Do not use this charger. It must say <b>5V</b>."],["A minus sign","The 2 tips are swapped. Red goes on A1, black on A24. Read again."]),Zp=Yi("3.20 to 3.40",["0, or below 1",cn+"Is 5V good on A1? Then the ESP32-S3 gives no 3.3 volts, or 3V3 is pulled down by a wrong wire. "+Do],["Between 1 and 3.2",cn+"Something on the 3V3 row uses too much power. "+Do],["Above 3.5",cn+"<b>5V reaches the 3V3 row.</b> Pull out the ESP32-S3 and all plugs. Look for solder between A6 and A8, and for an orange wire on the 5V row. Send me a photo."]),gl=Zi("Cool, or a little warm","Too hot to keep my finger on it",cn+"Do not switch it on again. A part sits the wrong way round, or a wire is on a wrong pin. Send me a photo from above."),xl=(e)=>({k:"volts",n:"5V and 3.3V are right",g:ds,set:`The ESP32-S3 has <b>no</b> cable of its own. ${Pi} Put the charger cable in the USB-C socket, then press ${Sn}. Hold the tips far from other pins.`,scene:{on:[...$i,...Uo,"finger"],far:1,view:Ws,lab:[],...Zy(e)},items:[Ge("A1","5V row","A24","GND row",ml(e)),Ge("A11","3V3 row","A24","GND row",Zp),Ge("ESP32-S3","the metal box on top","Finger","2 seconds",gl,{lab:["Touch","With"],nm:"ESP32-S3 stays cool",ask:"How does the metal box feel after 1 minute?"})]}),Po={k:"off",t:0,i:0},au;if(ln>2){let e=ln==3?104:96,t=ln==3?-4:-30;eu("scrF",e,t,(n)=>{n.position.y=De+5,X(n,be(86,1.6,50),ce(11740718,0.5),0,-0.8,0),X(n,be(69,4,49.6,0.4),Ri,-1,2,0),au=nn(57.6,43.2,(s,r,o)=>Ky(s,r,o),12);let i=X(n,new Bn(57.6,43.2),new hi({map:au,toneMapped:!1}),0,4.06,0);i.rotation.x=-Oe/2;for(let s=0;s<14;s++)X(n,be(2.5,2.5,2.5),Ht,-41.4,-2.9,(s-6.5)*2.54)}),je.scr=[e,De+9,t]}var Kp=(e,t=0,n=0)=>{if(Po.k==e&&Math.abs(Po.t-t)<0.06&&Po.i==n)return;Object.assign(Po,{k:e,t,i:n}),au.userData.go()},Jp=[[8,7],[49.6,7],[8,36.2],[49.6,36.2]];function Ky(e,t,n){let{k:i,t:s,i:r}=Po,o=(l,c,h,f,u)=>{e.fillStyle=l,e.fillRect(c,h,f,u)},a=(l,c,h,f="#f4efff",u=t/2)=>rt(e,l,u,c,h,f);if(o(i=="off"?"#08080b":"#130c2b",0,0,t,n),i=="off")return;if(i=="rgb"){[["#e0202c","RED"],["#18a047","GREEN"],["#2057e0","BLUE"]].forEach(([l,c],h)=>{o(l,h*t/3,0,t/3+0.2,n),a(c,n/2,3.6,"#fff",(h+0.5)*t/3)});return}if(i=="text"){a("Hello!",11,9,"#ffc857");for(let l=0;l<5;l++)a("straight and sharp",21+l*4.4,3.4);return}if(i=="dot"){Jp.forEach(([l,c],h)=>{if(e.strokeStyle="#6b4fd8",e.lineWidth=0.5,e.beginPath(),e.arc(l,c,4,0,7),e.stroke(),h==r&&s>0.9)e.fillStyle="#7cf29a",e.beginPath(),e.arc(l,c,2.6,0,7),e.fill()}),a("Touch the ring",n/2,4);return}if(i=="voice"){a("Speak",8,5,"#ffc857");for(let l=0;l<11;l++){let c=4+17*Math.abs(Math.sin(s*5+l*1.7)*Math.sin(s*2.3+l));o(l%2?"#ff7ac6":"#b9a6ff",5.6+l*4.3,27-c/2,2.8,c)}return}if(i=="tone"){a("Test sound",8,5,"#ffc857");for(let l=0;l<4;l++)e.strokeStyle=l<s*3%5?"#7cf29a":"#3a2f66",e.lineWidth=1.3,e.beginPath(),e.arc(22,27,5+l*4,-0.8,0.8),e.stroke();o("#f4efff",13,23.5,5,7);return}if(i=="rec"){let l=3-Math.floor(s*1.5);if(a(l>0?"Recording":"Playing",9,5,l>0?"#ff5d73":"#7cf29a"),l>0)a(String(l),27,18);else e.fillStyle="#7cf29a",e.beginPath(),e.moveTo(23,18),e.lineTo(38,27),e.lineTo(23,36),e.fill();return}if(i=="red"||i=="blue"){let l=i=="red"?"#e0202c":"#2f8fe8";e.fillStyle=s>0.9?l:"#2a2150",e.beginPath(),e.arc(t/2,24,11,0,7),e.fill(),a(i=="red"?"Red button":"Blue button",6.5,4.4);return}if(i=="knob"){let l=5+Math.round(4*Math.sin(s*2));a("Knob",7,5),a(String(l),23,15,"#ffc857");for(let c=0;c<10;c++)o(c<l?"#ffc857":"#3a2f66",5+c*4.8,35,3.6,4);return}if(i=="press"){a("Knob",7,5),a(s>0.9?"pressed":"press it",24,8,s>0.9?"#7cf29a":"#f4efff");return}if(i=="light")a("Light bar",7,5),["#e0202c","#18a047","#2057e0","#f1f1ee"].forEach((l,c)=>{if(o(l,5+c*12.2,18,10,14),c==Math.floor(s*1.2)%4)e.strokeStyle="#ffc857",e.lineWidth=1,e.strokeRect(5+c*12.2,18,10,14)})}var Jy=[-33.3,An[1]+1.7,An[2]+6.2],hu=(e,t,n,i={})=>{let s=(r)=>Math.max(0,Math.min(e.length-1,Math.floor((r-Wt)/Mt)));return{on:t,far:1,view:n,lab:[],zoom:(r)=>[{p:je.scr,w:76,q:"The screen"}],say:(r)=>[[`${s(r)+1} of ${e.length}: ${e[s(r)][0]}`,...i.cap||[2,26,-46]]],play:{lead:Wt,d:Wt+e.length*Mt+0.1,list:e.map(()=>[[0,0,0],[0,0,0]]),f:(r)=>{let o=s(r),a=r-Wt-o*Mt;i.before?.(r),Kp(r<0.4&&!i.live?"off":e[o][1],Math.max(0,Math.round(a*16)/16),e[o][2]||0),i.during?.(e[o],a,r)}}}},uu=(e)=>e.map((t)=>({nm:t[0],a:[t[6]?.[0]||"Do",t[6]?.[1]||""],b:[t[6]?.[2]||"See",t[6]?.[3]||""],lab:["You","The robot"],ask:t[3],q:t[4],more:t[5]||""})),du='Tell me: <b>"send the test program"</b>. I send it through this cable.',bl=`The charger cable must be <b>out</b> and the switch on ${ht} before this cable goes in. Never both at the same time.`,fu=(e,t,n,i)=>({on:[...e,"mac","scrF"],far:1,view:t,lab:i,zoom:(s)=>s<2.6?[{p:Jy,w:40,q:"Port on the ESP32-S3"}]:[{p:je.scr,w:76,q:"The screen"}],say:(s)=>[[s<1.6?"Cable from the Mac into the ESP32-S3":s<3?"The red light turns on":"I send the test program",2,30,-46]],play:{d:6,f:(s)=>{Nr(Ce(s,0.5,1.6)),qi(s>1.7),Kp(s>3.6?n:"off",s>3.6?Math.round((s-3.6)*8)/8:0)}}}),Lo={};if(ln==2)for(let[e,t,n]of[["s1","w_usb_red",0.97],["s2","w_sw_out",0.035],["s3","w_caps_+",0.02],["s4","w_caps_-",0.025]]){vt(e,(r)=>{let o=X(r,new as(2.4,2.4,11,24,1,!0),ce(1579037,0.6,0,{side:li}));o.castShadow=!1});let i=oe[e].children[0],s=Kt([0,1,0]);Lo[e]=(r,o=1)=>{let a=fl[t],l=Math.max(0.001,Math.min(0.999,n+(n>0.5?-1:1)*(1-r)*(n>0.5?0.34:0.2)));i.position.copy(a.getPointAt(l)),i.quaternion.setFromUnitVectors(s,a.getTangentAt(l)),i.scale.set(o,1,o)}}var gs=["s1","s2","s3","s4"],Lr=()=>gs.forEach((e)=>Lo[e](0));var pl={w_sw_out:0.4,"w_caps_+":0.34,"w_caps_-":0.42,w_usb_black:0.5},jy=(...e)=>e.forEach((t)=>{mi(t,pl[t]),oe[t].children[2].visible=!1}),yl={},jp=[],Oo=(e,t)=>{let n=new Je;t(n,(i,s,r,o,a)=>jp.push([i,s,Kt([r,o,a]),e])),yl[e]=n},gi=(e,t,n,i,s,r=[0,0,0],o=1)=>{let a=new Je;return fs[t][2](a,{}),a.position.set(n,i,s),a.rotation.set(...r),a.scale.setScalar(o),a.traverse((l)=>{if(l.name=="stand")l.visible=!1}),e.add(a),a},Xp=(e,t,n,i,s=11,r=6,o=1)=>{let a=new Je;a.position.set(t,0,n);for(let l=0;l<r;l++)X(a,new di(s-l%2*2*o,o,10,60),ce(i,0.45),0,o+(l>>1)*1.9*o,0).rotation.x=Oe/2;return e.add(a),a},_l=(e,t,n,i=0.8)=>X(e,new cs(new ls(t.map(Kt),!1,"centripetal"),60,i,10),ce(n,0.45)),pu=(e,t,n,i,s=70)=>{let r=new Je;return r.position.set(t,0,n),i.forEach((o,a)=>{let l=new Je;l.position.z=a*5,_l(l,[[-s/2+13,1.3,0],[0,1.3,0.6],[s/2-13,1.3,0]],o,0.72);for(let c of[-1,1])X(l,be(14,2.45,2.45,0.15),Ht,c*(s/2-7),1.3,0);r.add(l)}),e.add(r),r},vl=(e)=>(t)=>yl[e].children.forEach((n,i)=>{n.userData.y??=n.position.y,_p(n,n.userData.y+(1-Ce(t,i*0.22,i*0.22+0.7))*45)}),Qy=()=>{Oo("table",(B,L)=>{L("USB-C socket with 2 wires",gi(B,"usb",-92,0,-30),6,0,-16),L("Small switch",gi(B,"sw",-46,0,-30),0,14,-14),L("2 capacitors, 1000uF",gi(B,"caps",0,0,-26),0,20,-22);let J=Xp(B,48,-28,14826318);Xp(B,76,-28,2894390),L("Red and black wire",J,14,6,-18);let O=new Je;O.position.set(-84,0,34);for(let ue=0;ue<3;ue++)X(O,Xe(2.5,34,20),ce(1579037,0.6),0,2.5,ue*7).rotation.z=Oe/2;B.add(O),L("Heat shrink, 5 mm",O,0,5,-8);let H=new Je;H.position.set(-20,0,40),X(H,be(34,24,30,4),ce(15856116,0.4),0,12,0),tu(H,30,12,24.1,(ue)=>rt(ue,"5V 2A",15,6,6,"#50505a")),B.add(H),L("Charger and cable",H,0,24,-22);let j=new Je;j.position.set(62,8,40);let se=po();se.scale.setScalar(0.94),j.add(se),X(j,be(82,13,46,5),ce(13220095,0.15,0.1,{transparent:!0,opacity:0.34,depthWrite:!1}),0,0.5,0),B.add(j),L("ESP32-S3 stays in its bag until step 10",j,0,8,-28)}),Qe("Put these on the table",We(["The <b>USB-C socket</b> with one red and one black wire.","The <b>small switch</b>, with I and O on it.","2 <b>capacitors</b> that say <b>1000uF 16V</b>.","Red and black wire, 22AWG. Heat shrink tube of 5 mm.","A <b>5V 2A charger</b> with a wide USB port, and its cable to USB-C.","Your solder board from Part 1, soldering iron, wire stripper and multimeter."])+ft("The 60 tests of Part 1 are all good.")+wt("The ESP32-S3 <b>stays in its bag</b> until step 10. First we prove that the power is right."),{on:[],loose:"table",view:[250,140,8],play:{d:2.8,f:vl("table")}}),vt("usbl",(B)=>{for(let[L,J,O,H]of[[14826318,0,46,"red"],[2894390,0,88,"black"]]){let j=vn["usb:"+H].p;_l(B,[j.toArray(),[-74,-5,j.z+(O<60?-4:5)],[-56,-7.6,O],[-40,-7.6,O]],L,0.82);let se=X(B,Xe(0.42,6,10),Rt,-37,-7.6,O);se.rotation.z=Oe/2}}),je["Red wire"]=[-36,-7,46],je["Black wire"]=[-36,-7,88];let e={on:["usb","usbl","chg","dmm"],far:1,view:[210,130,40,-30],lab:[],...Xt([{a:"Red wire",b:"Black wire",r:"5.06",good:"4.75 to 5.25 V"}],{to:on,from:0,lead:3,spot:[36,De,40],rest:[[4,De+3,88],[4,De+3,98]],cap:[-40,14,10],good:[-40,14,21],before:(B)=>{pi(Ce(B,1.2,2.2))}})};Qe("Test the USB-C socket alone",We(["Take off <b>5 mm</b> of plastic at the end of both wires.","Tape the 2 wires to the table, <b>5 cm apart</b>. The bare ends must never touch each other.",Pi,"Now put the charger cable in the socket.","Red tip on the red wire, black tip on the black wire.","<b>Pull the cable out again.</b>"])+ft("<b>4.75 to 5.25 V</b>, without a minus sign.")+wt("Use the wide USB port of the charger. A cable with USB-C at both ends often gives no power to a simple socket like this."),e,[{k:"usb",n:"The socket gives 5 volts",g:ds,set:"The 2 bare ends are far apart. "+Pi+" Charger cable <b>in</b>.",scene:e,items:[Ge("Red wire","bare end","Black wire","bare end",Yi("4.75 to 5.25",["0","Pull the cable out. Try the cable the other way round, then another cable from a <b>wide</b> USB port. Still 0? The socket is broken."],["About -5","In your socket the 2 colours are <b>swapped</b>. Stop here and tell me. Do not solder it yet."],["Another number","Use another charger. It must say <b>5V</b>."]),{nm:"Red wire and black wire"})]}]);let t=je["Tab 1"],n=je["Tab 2"],i=[150,88,30,-44];Qe("Solder the switch",We(["Cut <b>15 cm of red wire</b>. Take off 5 mm at both ends.","Slide a <b>15 mm piece of heat shrink</b> on each red wire, and push it far back.","Solder the red wire of the <b>USB-C socket</b> to one tab.","Solder your new red wire to the <b>other</b> tab.","Leave the black wire of the socket alone."])+ft("One red wire on each tab. Both tabs are the same, so left or right does not matter.")+qp("Push the bare wire through the small hole of the tab and bend it. Then it stays still while you solder.")+wt("Do not shrink the tubes yet. First we test. For the case we open these 2 joints one more time."),{on:["usb","sw","w_usb_red","w_sw_out","w_usb_black","s1","s2","ironT"],far:1,view:i,lab:[["USB-C socket",-88,4,52]],say:(B)=>[[B<1.4?"Red wire of the socket":B<3.4?"Solder it to one tab":B<5?"Your new red wire, 15 cm":B<7?"Solder it to the other tab":"One red wire on each tab",-40,4,22]],zoom:(B)=>[{p:[-40,t[1],t[2]-1],w:24,q:"The 2 tabs of the switch"}],play:{d:7.8,f:(B)=>{Lr(),jy("w_usb_black"),mi("w_usb_red",0.45+0.55*Ce(B,0.2,1.4)),oe.w_usb_red.children[2].visible=!1,oe.w_sw_out.visible=oe.s2.visible=B>3.5,mi("w_sw_out",0.02+0.38*Ce(B,3.6,4.8)),oe.w_sw_out.children[2].visible=!1,oe.w_sw_out.children[1].visible=!1;let L=Hs(B,[[1.7,t],[5.2,n]]);oe.w_usb_red.children[2].visible=L>0,oe.w_sw_out.children[1].visible=L>1}}});let s=je["Long legs"],r=je["Stripe legs"];Qe("Join the 2 capacitors",We(["Put one capacitor <b>on top of the other</b>, with both <b>stripes on the same side</b>. Tape them.","Twist the 2 <b>long</b> legs together. Twist the 2 legs at the <b>stripe</b> together.","Cut 10 cm of red and 10 cm of black wire. Slide a heat shrink piece on each.","<b>Red</b> wire to the long legs. <b>Black</b> wire to the stripe legs.","Cut off the leg ends that stick out."])+ft("Red is on the side <b>without</b> a stripe. Black is on the side <b>with</b> the stripe.")+wt("A capacitor the wrong way round gets hot and can burst. Look at the stripes twice."),{on:["caps","w_caps_+","w_caps_-","s3","s4","ironT"],far:1,view:[110,78,58,36],lab:[],say:(B)=>[[B<1.6?"Stripes on the same side":B<2.6?"Tape them, then twist the legs":B<5?"Red wire to the long legs":B<7.4?"Black wire to the stripe legs":"Red: no stripe. Black: stripe",40,24,98]],zoom:(B)=>B<2.6?[{p:[40,4,72],w:34,q:"Both stripes on the right"}]:[{p:[40,s[1],s[2]],w:26,q:"The 2 joints",marks:[["long legs",-1.2,...s],["stripe",1.2,...r]]}],play:{d:8,f:(B)=>{oe.caps.traverse((J)=>{if(J.name=="cap1")J.position.y=26*(1-Ce(B,0.3,1.4));if(J.name=="band")J.visible=B>1.8}),Lo.s3(0),Lo.s4(0);for(let[J,O,H]of[["w_caps_+","s3",2.7],["w_caps_-","s4",5.1]])oe[J].visible=oe[O].visible=B>H,mi(J,0.02+(pl[J]-0.02)*Ce(B,H,H+0.9)),oe[J].children[2].visible=!1;let L=Hs(B,[[3.4,s],[5.8,r]]);oe["w_caps_+"].children[1].visible=L>0,oe["w_caps_-"].children[1].visible=L>1}}});let o=[["w_sw_out","B4","red, from the switch"],["w_caps_+","B3","red, from the capacitors"],["w_caps_-","B13","black, from the capacitors"],["w_usb_black","B14","black, from the USB-C socket"]],a=(B)=>{let[L,,J]=Xi(B);return[L,1,J]};Qe("Put 4 wires in row B",We(["Lay the board with <b>1 on the left, A close to you</b>.","Take off <b>8 mm</b> of plastic at the end of the 4 wires. Twist each one, and melt a little solder on it.","Push each bare end down through its hole, until the plastic touches the board.","Red wires come in through the gap at <b>A7</b>, black ones through the gap at <b>A12</b>."])+Jt(["Wire","Hole"],[["Red, from the switch","B4"],["Red, from the capacitors","B3"],["Black, from the capacitors","B13"],["Black, from the USB-C socket","B14"]])+ft("Reds behind the <b>5V</b> pins, blacks behind the <b>GND</b> pins. Row B is the empty row behind row A.")+wt("Never in B6 or B7. C6 and C7 beside them belong to the ESP32-S3."),{on:[...hn,...Rn.filter((B)=>B!="bends"),...gs],far:1,view:[130,88,26,-8],lab:[],say:(B)=>{let L=Math.min(3,Math.floor(B/2));return[[B>8?"4 wires are in":`${L+1} of 4: ${o[L][2]}, in ${o[L][1]}`,0,16,-36]]},zoom:(B)=>{let L=Math.min(3,Math.floor(B/2));return[{p:a(o[L][1]),w:24,q:o[L][1]}]},play:{d:8.5,f:(B)=>{Lr(),o.forEach(([L],J)=>mi(L,pl[L]+(1-pl[L])*Ce(B,J*2+0.2,J*2+1.6)))}}});let l=[4,3,13,14];Qe("Solder them under the board",We(["Turn the board over, front to back. <b>1 stays on the left</b>, row A is now at the back.","Bend each bare end towards row A, flat on the <b>bare row wire</b>.","Solder it there: heat both, then add solder until it flows on both.","Cut off what sticks out.","Pull each wire gently. It must not move."])+Jt(["End","Solder it on"],[["B3 and B4","5V row, at A3 and A4"],["B13 and B14","GND row, at A13 and A14"]])+ft("B3 and B4 may touch each other, both are 5V. B13 and B14 too, both are GND.")+wt("No solder on <b>A7 and A12</b>. They keep 5V, 3V3 and GND apart."),{on:[...hn,"bends","iron"],flip:1,lab:[],say:(B)=>{let L=Math.min(3,Math.floor(B/2.2));return[[B>8.8?"4 joints done":`B${l[L]}: bend it to A${l[L]} and solder`,0,-9,gt(8)]]},zoom:(B)=>{let L=Math.min(3,Math.floor(B/2.2));return[{p:[He(l[L]),-2.9,gt(17.5)],w:20,q:`B${l[L]} to A${l[L]}`}]},play:{d:9.3,f:(B)=>{let L=null;if(oe.bends.children.forEach((J,O)=>{let H=B-O*2.2;if(J.children[0].geometry.setDrawRange(0,Math.floor(24*(0.25+0.75*Ce(H,0.2,0.9)))*60),J.children[1].visible=H>1.5,H>1&&H<2)L=l[O]}),oe.iron.visible=!!L,L)xp(He(L),gt(18),0,-3)}}}),je.restA=[60,De+3,34],je.restB=[60,De+3,44];let c=(B)=>Wt+B*Mt,h=["w_caps_+","w_caps_-"],f={a:"restA",b:"restB",r:"",good:"",free:1},u=Xt([{...f,n:"Cable out. Resistor on the 2 joints, 5 seconds"},{...f,n:"Heat both joints and pull the wires off"},{...f,n:"Turn both over: stripe to the black wire"},{a:"Long legs",b:"A1",r:"00.5",good:"00.0 to 03.0",w:["w_caps_+"]},{a:"Stripe legs",b:"A24",r:"00.5",good:"00.0 to 03.0",w:["w_caps_-"]}],{...ni,before:(B)=>{Lr(),Ln(!1),pi(1-Ce(B,0.2,1.1)),oe.press.visible=!1;let L=B-c(1),J=B-c(2);if(oe.r470.visible=B>c(0)-0.6&&L<0,oe.r470.position.y=16*(1-Ce(B,c(0)-0.6,c(0)+0.2)),su(Oe*(1-Ce(J,0.1,1))),oe.ironT.visible=!1,L>0&&J<=0)Hs(L,[[0.35,je["Long legs"]],[1.55,je["Stripe legs"]]],0.9),h.forEach((O,H)=>ru(O,Ce(L,0.85+H*1.2,1.25+H*1.2)));if(J>0&&J<Mt){let O=Hs(J,[[1.15,je["Long legs"]],[1.95,je["Stripe legs"]]],0.65);h.forEach((H,j)=>{ru(H,1-Ce(J,0.85+j*0.8,1.15+j*0.8)),oe[H].children[1].visible=O>j})}}});{let B=u.zoom,L=je["Long legs"],J=(O)=>[["stripe",O<40?-1:1,O,L[1]+2,63]];u.zoom=(O)=>O<c(1)?[{p:[40,L[1]+4,L[2]],w:28,q:"470 ohm on the 2 joints"}]:O<c(3)?[{p:[40,L[1],L[2]+11],w:50,q:O<c(2)+0.1?"Wrong: red at the stripe":"Right: black at the stripe",marks:O>c(2)+0.1&&O<c(2)+1?[]:J(O<c(2)+0.1?34:46)}]:B(O)}let g=(B,L,J)=>[[B,"g","ok"],[L,"r","bad",J]],_={k:"capfix",n:"Turn the capacitors around",g:Wi,fix:1,fin:"The capacitors are right",end:'<p>Now prove plus and minus before you press I. The next list does that in the safe order.</p><a class="big" style="text-decoration:none;box-sizing:border-box;line-height:38px" href="#check-five-1">Go on with the 5V test</a>',set:`Charger cable <b>out</b>, switch on ${ht}.`,scene:{on:[...hn,...Rn,...gs,"chg","press","dmm","r470","ironT"],far:1,view:[206,128,28,10],lab:[],...u},items:[{nm:"Empty them first",a:["470 ohm","one resistor"],b:["5 seconds","on the 2 bare joints"],lab:["Hold","Time"],ask:"Is the cable out, and did you hold the resistor on both joints?",q:g("Yes, done","They already had 5V the wrong way","Then use <b>2 new capacitors</b>, 1000uF 16V. A capacitor that had power the wrong way can fail later, even when it looks good. KHMERES ZA010, 0.04 dollars each.")},{nm:"Open the 2 joints",a:["Red wire","heat it, pull it off"],b:["Black wire","heat it, pull it off"],lab:["First","Then"],ask:"Are both wires off the capacitors?",more:"Heat a joint for 2 seconds, then pull the wire off. Leave the other ends in the board.",q:g("Yes, both are off","A leg broke off","Use a new capacitor, 1000uF 16V. A short leg does not hold well.")},{nm:"Turn them and solder",a:["Long legs","red wire"],b:["Stripe legs","black wire"],lab:["No stripe","Stripe"],ask:"Are both stripes on the side of the black wire?",more:"Turn the 2 taped capacitors over <b>together</b>. Then solder the wires again.",q:g("Yes, both stripes","Only one stripe","Then one capacitor is still the wrong way round. Open the joints and the tape, turn only that one, and check again: <b>both stripes on the same side</b>.")},Ge("Long legs","capacitors, red wire","A1","5V row",ei("The red wire has no contact at the capacitors or at <b>B3</b>. Heat that joint again."),{more:`${Wn} The cable stays out.`}),Ge("Stripe legs","capacitors, black wire","A24","GND row",ei("The black wire has no contact at the capacitors or at <b>B13</b>. Heat that joint again."))]},S=[...hn,...Rn,...gs,"press","dmm"],p=(B)=>(L)=>{Lr();let J=Math.max(0,Math.floor((L-Wt)/Mt));Ln(B[Math.min(J,B.length-1)]),oe.press.visible=!1},m=Xt([{a:"Tab 1",b:"Tab 2",r:"00.4",good:"00.0 to 03.0",n:"Switch on I: Tab 1 to Tab 2"},{a:"Tab 2",b:"A1",r:"00.5",good:"00.0 to 03.0",w:["w_sw_out"]},{a:"Long legs",b:"A1",r:"00.5",good:"00.0 to 03.0",w:["w_caps_+"]},{a:"Stripe legs",b:"A24",r:"00.5",good:"00.0 to 03.0",w:["w_caps_-"]}],{...ni,before:p([1,1,1,1])}),M=Xt([{a:"Tab 1",b:"Tab 2",r:"1",good:"only a 1",n:"Switch on O: Tab 1 and Tab 2"},{a:"A1",b:"A24",r:"1",good:"only a 1, or above 50"},{a:"A1",b:"A8",r:"1",good:"only a 1"},{a:"A8",b:"A24",r:"1",good:"only a 1"}],{...ni,before:p([0,0,0,0])}),R={on:S,far:1,view:Ws,lab:[],...m},w=`<b>No cable</b> in the socket, ESP32-S3 not in. The heat shrink is pushed back, so you can touch the joints. ${Wn} First touch the tips together: about 00.4.`;Qe("Test without power",We(["<b>No cable</b> in the USB-C socket. The ESP32-S3 is not in the board.","Board with 1 on the left, A close to you.",Wn,"Press the button and follow the picture."])+ft("Joined: <b>00.0 to 03.0</b>. Apart: <b>only a 1</b>.")+wt("5V and GND: the number can climb for a few seconds. That is the capacitors. It must end at a 1.")+'<a class="fx" href="#check-capfix-1">My capacitors are the wrong way round</a>',R,[_,{k:"join",n:"The power path",g:Wi,set:w,scene:R,items:[Ge("Tab 1","switch, wire from the USB-C socket","Tab 2","switch, wire to the board",ei("Press the <b>I</b> side of the switch and test again. Still a 1? Press the tips harder on the bare tabs. If it stays a 1 on both sides, the switch is broken."),{nm:"Tab 1 to Tab 2, switch I",more:`Press ${Sn}.`}),Ge("Tab 2","switch","A1","5V row",ei("The red wire has no contact. Pull gently at <b>B4</b> and at <b>Tab 2</b>. Solder the loose end again.")),Ge("Long legs","capacitors, red wire","A1","5V row",ei('Is the red wire really on the <b>long</b> legs, without a stripe? If red and black are swapped, turn the capacitors around first.<a class="fx" href="#check-capfix-1">Show me how</a><br>Not swapped? Then the wire has no contact at the capacitors or at <b>B3</b>. Solder the loose end again.')),Ge("Stripe legs","capacitors, black wire","A24","GND row",ei('Is the black wire really on the legs at the <b>stripe</b>? If red and black are swapped, turn the capacitors around first.<a class="fx" href="#check-capfix-1">Show me how</a><br>Not swapped? Then the wire has no contact at the capacitors or at <b>B13</b>. Solder the loose end again.'))]},{k:"gap",n:"What must stay apart",g:bo,set:w,scene:{on:S,far:1,view:Ws,lab:[],...M},items:[Ge("Tab 1","switch","Tab 2","switch",[["Only a 1","g","ok"],["A number","r","bad","Press the <b>O</b> side and test again. Still a number? The 2 red wires touch each other at the tabs."]],{nm:"Tab 1 and Tab 2, switch O",more:`Press ${ht}.`}),Ge("A1","5V row","A24","GND row",yn("5V and GND are joined. Do <b>not</b> put a cable in. Look under the board between A6 and A13, and at the 2 joints of the capacitors."),{more:_s}),Ge("A1","5V row","A8","3V3 row",yn("5V and 3V3 are joined. This would break the ESP32-S3. Look for solder across <b>A7</b> under the board.")),Ge("A8","3V3 row","A24","GND row",yn("3V3 and GND are joined. Look for solder across <b>A12</b> under the board, and at the black joints B13 and B14."))]}]);let E=3.4,A={on:[...hn,...Rn,...gs,...Uo],far:1,view:Ws,lab:[],...Xt([{a:"A1",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Switch O: 5V row and GND"},{a:"Tab 1",b:"A24",r:"5.06",good:"4.75 to 5.25 V",n:"Switch O: plus and minus are right"},{a:"A1",b:"A24",r:"5.05",good:"4.75 to 5.25 V",n:"Switch I: 5V row and GND"},{a:"A8",b:"A24",r:"0.00",good:"0.00 to 0.10 V"},{a:"R4",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Pin 14, R4 and GND"},{a:"D6",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Pin 21, D6 and GND"},{a:"D7",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Pin 47, D7 and GND"}],{...ni,to:on,from:Gn,lead:E,before:(B)=>{Lr(),oe.press.visible=!1,pi(Ce(B,0.6,1.8)),Ao(B,E+2*Mt+0.8,1),Ln(B>E+2*Mt+0.8)}})},d=(B)=>Yi("0.00 to 0.10",["More than 0.5",cn+`Power reaches <b>${B}</b>, where it must not be. Do not put in the ESP32-S3. Look under the board for solder that touches the 5V row or the red wire P3 to A1.`]),x=Yi("4.75 to 5.25",["About -5","<b>Pull the cable out. Do not press I.</b> Plus and minus are swapped, and the capacitors would get power the wrong way round. Look at the USB-C socket: its <b>red</b> wire must go to the switch, its <b>black</b> wire to B14. Send me a photo from above."],["0","Is the cable in, and the charger in the wall? Then move the red tip to the <b>other</b> tab. About 5 there? Good, that one is Tab 1."]);vt("r470",(B)=>{let L=je["Long legs"],J=je["Stripe legs"],O=L[1]+9,H=(L[0]+J[0])/2,j=L[2];for(let pe of[L,J])_l(B,[[pe[0],pe[1]+0.6,j],[pe[0],O-2,j],[H+(pe[0]-H)*0.75,O,j]],11843775,0.32);let se=ce(14205588,0.55),ue=(pe,de,Pe,Ve)=>{X(B,Xe(pe,de,20),Pe,H+Ve,O,j).rotation.z=Oe/2};ue(1.05,4.4,se,0);for(let pe of[-1,1])ue(1.3,1.5,se,pe*2.4);[-1.9,-0.8,0.4,2.4].map((pe,de)=>[Eo[de],pe]).forEach(([pe,de])=>ue(1.34,0.5,ce(pe,0.5),de))});let T=(B)=>Wt+B*Mt,D=Xt([{a:"A1",b:"A24",r:"-1",good:"",d:on-1,n:"Only -1? Then the dial is not on 20"},{a:"A1",b:"A24",r:"0.00",good:"",n:"Red plug in VΩmA, black plug in COM"},{a:"A1",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Resistor on the 2 joints for 5 seconds"},{a:"Tab 1",b:"A24",r:"5.06",good:"4.75 to 5.25 V",n:"Cable in, switch O: Tab 1 and A24"},{a:"A1",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Cable in, switch O: A1 and A24"}],{...ni,to:on,from:on-1,before:(B)=>{Lr(),oe.press.visible=!1,Ln(!1),pi(B<T(2.9)?1-Ce(B,0.2,1.1):Ce(B,T(3),T(3)+0.7)),oe.r470.visible=B>T(2)+0.2&&B<T(3),oe.r470.position.y=16*(1-Ce(B,T(2)+0.2,T(2)+0.8))}});{let B=D.play.f,L=D.zoom;D.play.f=(J)=>{B(J);let O=J-T(0),H=J-T(2);if(O>0.85&&O<Mt){let j=Ce(O,1.6,2.1);jh(on-1+j,j<0.9?"-1":"0.00")}if(H>0.85&&H<Mt)jh(on,H<1.4?"-1.02":H<1.8?"-0.31":"0.00")},D.zoom=(J)=>J<T(1)?[{p:[92,De+16,-14],w:46,q:"Dial on 20, white part"}]:J<T(2)?[{p:[106.26,De+19,13.899999999999999],w:34,q:"The 2 plugs"}]:J<T(3)?[{p:[40,je["Long legs"][1]+4,je["Long legs"][2]],w:26,q:"470 ohm on the 2 joints"}]:L(J)}let P={k:"minus",n:"Find the reason for -1",g:ds,fix:1,fin:"Now it is safe to go on",end:'<p>Plus and minus are right, and the switch works. Go back to the list. Now you may press I when it asks you.</p><a class="big" style="text-decoration:none;box-sizing:border-box;line-height:38px" href="#check-five-1">Go on with the 5V test</a>',set:`First <b>pull the charger cable out</b>. Switch on ${ht}.`,scene:{on:[...hn,...Rn,...gs,...Uo,"r470"],far:1,view:Ws,lab:[],...D},items:[Ge("20","white part, DCV","-1","alone means: wrong place",[["Yes, on 20 in the white part","g","ok"],["It was on another number","r","bad","That was the reason. <b>-1 with nothing behind it</b> only means: too much for this place of the dial. <b>20m</b> and <b>2000m</b> are not 20. Turn the dial to <b>20</b> in the white DCV part."]],{nm:"The dial",lab:["Dial on","Display"],ask:"Does the dial point to 20 in the white DCV part?"}),Ge("VΩmA","the middle hole","COM","the lowest hole",[["Yes","g","ok"],["No, they were swapped","r","bad","That gives a <b>minus sign</b> in front of every number. Put the red plug in <b>VΩmA</b> and the black plug in <b>COM</b>."]],{nm:"The 2 plugs of the meter",lab:["Red plug","Black plug"],ask:"Is the red plug in VΩmA, and the black plug in COM?"}),Ge("A1","5V row","A24","GND row",[["0.00 to 0.10, also with a minus","g","ok"],["Still about 1 or -1","r","bad","Hold the resistor on longer: 10 seconds, on bare metal at both joints. Is it still there after that? Then leave the cable out and send me a photo of the display and the board."]],{nm:"Empty the capacitors",more:"Hold the 2 legs of a <b>470 ohm</b> resistor on the 2 bare joints of the capacitors for <b>5 seconds</b>. The 200 Ω test can leave a little power in them. Then measure."}),Ge("Tab 1","switch, wire from the USB-C socket","A24","GND row",x,{nm:"Plus and minus are right",more:`Now the charger cable <b>in</b>. The switch stays on ${ht}.`}),Ge("A1","5V row","A24","GND row",[["0.00 to 0.10 V","g","ok"],["About 5","r","bad",`The switch is on I. Press ${ht}. Still 5? The 2 red wires touch at the switch.`],["A minus number","r","bad","Pull the cable out. Send me a photo of the display and of the board from above."]],{nm:"A1, switch O",more:`The cable is in, the switch is still on ${ht}.`})]};Qe("Measure 5V, without the ESP32-S3",We(["The ESP32-S3 is <b>still in its bag</b>.",`Switch on ${ht}. ${Pi}`,"Put the charger cable in the USB-C socket.",`Press ${Sn} when the picture tells you.`,"At the end press O, and <b>pull the cable out</b>."])+Jt(["Place","Good"],[["A1, switch O","0.00"],["Tab 1, switch O","4.75 to 5.25"],["A1, switch I","4.75 to 5.25"],["A8 and all other pins","0.00"]])+wt("Hold the 2 tips far apart. If they touch each other or 2 pins at once, there is a short.")+'<a class="fx" href="#check-minus-1">My multimeter shows -1 or a minus sign</a>',A,[{k:"five",n:"5V only where it belongs",g:ds,set:`ESP32-S3 <b>not</b> in the board. ${Pi} Switch on ${ht}, then the charger cable in.`,scene:A,items:[Ge("A1","5V row","A24","GND row",Yi("0.00 to 0.10",["About 5",`The switch is on I. Press ${ht} and read again. Still 5? The 2 red wires touch at the switch.`],["-1, or a minus sign",'<b>Pull the cable out, and do not press I.</b> A number like -0.01 is fine, that is 0. For every other minus number, follow this short test.<a class="fx" href="#check-minus-1">Show me how, 5 places</a>']),{nm:"A1, switch O",more:`The switch is on ${ht}.`}),Ge("Tab 1","switch, wire from the USB-C socket","A24","GND row",x,{nm:"Tab 1, switch O",more:"This proves that plus and minus are right, <b>before</b> power reaches the capacitors."}),Ge("A1","5V row","A24","GND row",ml("4.75"),{nm:"A1, switch I",more:`Now press ${Sn}.`}),Ge("A8","3V3 row","A24","GND row",d("A8"),{more:"Leave the switch on I."}),Ge("R4","pin 14, beside 5V","A24","GND row",d("R4")),Ge("D6","pin 21","A24","GND row",d("D6")),Ge("D7","pin 47","A24","GND row",d("D7"),{more:`After this one: press ${ht} and pull the cable out.`})]},P]);let k=["Tab 1","Tab 2","Long legs","Stripe legs"];Qe("Cover the 4 joints",We(["Cable <b>out</b>, switch on O.","Slide each heat shrink tube over its joint. No bare metal may show.","Hold a lighter <b>below</b> it for 2 seconds, or roll the hot iron along it. The tube gets tight.","Put a drop of hot glue where the 4 wires enter row B, so they cannot bend and break."])+ft("You see no bare metal at the switch and the capacitors.")+wt("Keep the flame moving. If the plastic of the wire gets soft, stop."),{on:[...hn,...Rn,...gs,"ironT"],far:1,view:[150,100,34,-6],lab:[],say:(B)=>{let L=Math.min(3,Math.floor(B/1.9));return[[B>7.6?"All 4 joints are covered":`${L+1} of 4: ${k[L]}`,0,24,8]]},zoom:(B)=>{let L=Math.min(3,Math.floor(B/1.9));return[{p:Xi(k[L]),w:30,q:k[L]}]},play:{d:8.2,f:(B)=>{let L=null;if(gs.forEach((J,O)=>{let H=B-O*1.9;if(Lo[J](Ce(H,0.1,0.9),1-0.38*Ce(H,1.1,1.6)),H>1&&H<1.7)L=[O,H]}),oe.ironT.visible=!!L,L){let J=Xi(k[L[0]]);oe.ironT.children[0].position.set(J[0],J[1]+1.8,J[2]-8+14*(L[1]-1)),oe.ironT.children[1].visible=!1}else oe.ironT.children[1].visible=!0}}}),vt("espU",(B)=>{let L=po();L.rotation.x=Oe,L.position.set(0,De+4.6,0),B.add(L);let J=X(B,be(96,1.2,52,0.4),ce(12160346,0.9),0,De+0.6,0);J.receiveShadow=!0;let O=X(L,new kn(4,16,12),new hi({color:16724016,transparent:!0,opacity:0.4,depthWrite:!1}),-24.5,0,14.5);O.name="uled"});let F=(B,L)=>[He(B),De+4.6+6.4,L*12.7];je["3V3 pin"]=F(23,1),je["GND pin"]=F(23,-1),je["5V pin"]=F(3,1),je["GND pin 2"]=F(2,-1);let z=[["5V",He(3),4,22],["3V3",He(23),4,22],["GND",He(23),4,-22],["GND",He(2),4,-22]],V=[190,100,2,22],Q={spot:[80,De,0],cap:[0,20,-36],good:[0,20,-26],rest:[[50,De+3,34],[50,De+3,44]]},G=(B)=>oe.espU.traverse((L)=>{if(L.name=="uled")L.visible=B}),K={on:["espU","dmm"],far:1,view:V,lab:z,...Xt([{a:"3V3 pin",b:"GND pin",r:"1",good:"only a 1, or above 50"},{a:"5V pin",b:"GND pin 2",r:"1",good:"only a 1, or above 50"}],{...Q,before:()=>G(!1)})},W=[-33.3,De+2.9,-6.2],ee={on:["espU","mac","dmm"],far:1,view:V,lab:z,...Xt([{a:"3V3 pin",b:"GND pin",r:"3.30",good:"3.20 to 3.40 V"},{a:"5V pin",b:"GND pin 2",r:"",free:1,good:"",n:"After 1 minute: cool, or a little warm"}],{...Q,to:on,from:Gn,lead:3,before:(B)=>{Nr(Ce(B,0.6,1.8),W),G(B>1.9)}})};Qe("Test the ESP32-S3 alone",We(["Take the ESP32-S3 out of its bag. Hold it at the edges.","Lay it <b>on its back</b> on dry cardboard, pins up, USB ports on the <b>left</b>.","First 2 tests without a cable, on <b>200 Ω</b>.","Then put a cable from your <b>Mac</b> in one of its USB ports. Both ports are fine.","Measure 3V3, wait 1 minute, feel it, and pull the cable out."])+ft("3V3 to GND: <b>only a 1, or above 50</b>. With the cable: <b>3.20 to 3.40 V</b>, and it stays cool.")+wt("Use only the <b>corner pins</b>. In the middle a tip can touch 2 pins at once.")+'<div class="box"><b>Is it bad?</b>Then it came broken from the shop, because it was never in your board. Send me the number, and take it back.</div>',K,[{k:"esp0",n:"ESP32-S3 without a cable",g:bo,set:`No cable. The ESP32-S3 lies on its back, USB on the left. ${Wn}`,scene:K,items:[Ge("3V3 pin","front row, last pin on the right","GND pin","back row, last pin on the right",yn("3V3 and GND are joined <b>inside</b> this ESP32-S3. Do not use it. It was never in your board, so the shop should change it.")),Ge("5V pin","front row, second pin from the left","GND pin 2","back row, first pin on the left",yn("5V and GND are joined <b>inside</b> this ESP32-S3. Do not use it. The shop should change it."),{nm:"5V pin and GND pin"})]},{k:"esp1",n:"ESP32-S3 with the Mac cable",g:ds,set:`Cable from the Mac in the ESP32-S3. A small light turns on. ${Pi}`,scene:ee,items:[Ge("3V3 pin","front row, last pin on the right","GND pin","back row, last pin on the right",Yi("3.20 to 3.40",["0","Is the small light on? If not, use another cable: some cables only charge. Then press the tips on bare metal."],["Another number","Pull the cable out. Do not use this ESP32-S3. Send me the number."])),Ge("ESP32-S3","the metal box","Finger","2 seconds",gl,{lab:["Touch","With"],nm:"It stays cool",ask:"How does it feel after 1 minute?",more:"After this one: pull the cable out."})]}]),Qe("Push in the ESP32-S3",We([`Switch on ${ht}, charger cable <b>out</b>, Mac cable <b>out</b>.`,"Board with 1 on the left, A close to you.","USB ports of the ESP32-S3 to the <b>left</b>, names up.","Put all 44 pins on their holes. Look from the front and from the back: no pin stands beside a hole.","Push slowly and straight, first left, then right."])+ft("Back row: <b>5V is at P3</b>, 3V3 at P23. Front row: GND is at F23.")+wt("One hole to the left or right breaks it. Holes 2 and 23 are both filled, 1 and 24 are empty."),{on:[...hn,...Rn,"esp"],far:1,view:[140,100,8,-4],tilt:0.55,lab:[["USB ports left",-46,18,gt(8)-4]],say:(B)=>[[B<2.6?"Names up, USB to the left":"All 44 pins are in",0,34,-30]],zoom:(B)=>[{p:[He(3),6,gt(3)],w:22,q:"5V at P3"},{p:[He(23),6,gt(13)],w:22,q:"GND at F23"}],play:{d:3.4,f:(B)=>{ev(),oe.esp.children[0].position.set(0,An[1]+38*(1-Ce(B,0.3,2.2)),An[2])}}});let ye=xl("4.75");Qe("First time together",We(["The ESP32-S3 has <b>no</b> cable of its own.",`${Pi} Charger cable in, then press ${Sn}.`,"The small light on the ESP32-S3 turns on.","Measure 5V, then 3.3V. Then feel the metal box.",`Press ${ht} and pull the cable out.`])+Jt(["Place","Good"],[["A1 and A24","4.75 to 5.25"],["A11 and A24","3.20 to 3.40"],["Metal box after 1 minute","not hot"]])+wt("Smell something, or is it hot? Press O at once and pull the cable out."),ye.scene,[ye])},ev=()=>{},tv=()=>{let e=En("screen"),t=(...V)=>e.filter((Q)=>V.includes(Q[2])),n=[...$i,"screen"],i=[212,112,0,46],s=[40,28,-48],r={view:i,cap:s};Oo("table",(V,Q)=>{Q("Screen, back side up",gi(V,"screen",-30,9,-20),0,6,-34),Q("13 jumper wires",pu(V,78,-44,[15763770,2894390,3516392,10132646,10117848,4177762,15909424,15856110,15909424,3516392,4177762,10117848,10132646]),0,6,-9)}),Qe("Get the screen ready",We([`Switch on ${ht}. Pull out the charger cable <b>and</b> the Mac cable.`,"Lay the screen on its face, on a soft cloth. The 14 pins point up, on the <b>left</b>.","Read the pin names on the back.","Take 13 whole jumper wires, with a plug at both ends."])+'<img src="../../assets/u1.jpg" alt="The place U1 on the back of the screen" loading="lazy">'+ft("On the back, <b>U1 has a black chip</b>. Without it the picture works, but touch does not.")+wt("Never plug a wire in or out while the power is on."),{on:[],loose:"table",view:[240,130,-8],play:{d:1.6,f:vl("table")}});let o=(V,Q,G,K="",W=[])=>Qe(V,G+Jt(["Screen","Board","Colour"],Q.map((ee)=>[ee[2],ti(ee[3])+", "+Cr(ee[3]).replace("pin ","").replace(", second wire pin",", 2nd"),Vn[ee[4]]]))+K,Co(Q,[...n,...a],r),W),a=[],l=t("VCC","GND"),c=t("CS","RESET","DC","SDI","SCK","LED"),h=t("T_CLK","T_CS","T_DIN","T_DO","T_IRQ"),f=(V)=>V.map((Q)=>`w_${Q[1]}_${Q[2]}`);o("Screen: 2 power wires",l,We(["First put the plug on the screen, then on the board.","Read the name, then count the hole: letter, number."]),wt("VCC goes to the <b>3V3 row</b>, never to 5V.")),a.push(...f(l)),je.restA=[60,De+3,34],je.restB=[60,De+3,44],je["CS pin"]=an.w_screen_CS.A.toArray();let u=Xi("D17"),g=new hi({color:16762967}),_=(V)=>Wt+V*Mt,S=u[1]+1.2,p=-33.2,m=24;vt("find",(V)=>{let Q=(K,W)=>{let ee=new Je,ye=X(ee,be(K,0.5,W,0.1),g,K>W?K/2:0,0,K>W?0:-W/2);return ye.castShadow=!1,V.add(ee),ee};Q(u[0]-p,0.8).position.set(p,S,u[2]),Q(0.8,m-u[2]).position.set(u[0],S,m);let G=X(V,new di(1.9,0.42,10,36),g);G.rotation.x=Oe/2,G.castShadow=!1});let M={a:"restA",b:"restB",r:"",good:"",free:1},R=Xt([{...M,n:"1. Row D: follow the letter D"},{...M,n:"2. Number 17: the middle one of 7 pins"},{...M,a:"CS pin",b:"D17",n:"3. Blue wire: CS on the screen, then D17"}],{cap:s,before:(V)=>{let Q=V-_(0),G=V-_(1),K=V-_(2),[W,ee,ye]=oe.find.children;oe.find.visible=Q>0&&K<1.2,W.scale.x=Math.max(0.01,Ce(Q,0.1,1.3)),ee.visible=G>0,ee.scale.z=Math.max(0.01,Ce(G,0.1,1)),ye.visible=G>0.1;let B=14+Math.min(3,Math.max(0,Math.floor((G-0.1)/0.5)));ye.position.set(He(B),S+0.2,u[2]),iu("w_screen_CS",K)}}),w=(V,Q)=>[{p:[u[0],5,u[2]+1.5],w:25,q:Q,marks:V}],E=(V)=>[`D${V}`,0,He(V),1,u[2]+4.6];R.zoom=(V)=>V<_(1)?w([],"7 metal pins in row D"):V<_(2)?w([14,17,20].map(E),"D17, the middle pin"):[{p:an.w_screen_CS.A.toArray(),w:24,q:"CS, screen"},{p:an.w_screen_CS.B.toArray(),w:24,q:"D17, board"}];let A={k:"find",n:"Find D17",g:"Screen: 6 picture wires",fix:1,all:1,fin:"You can find every pin now",end:"<p>All names work the same way: <b>first the letter, then the number</b>. D15 is 2 pins to the left of D17.</p>",set:`Switch on ${ht}, both cables <b>out</b>. Board with 1 on the left, A close to you.`,scene:{on:[...n,...f(l),"w_screen_CS","find"],far:1,view:[158,100,2,22],lab:[],...R},items:[{nm:"Find row D",a:["D","letter on the left edge"],b:["7 metal pins","in front of the ESP32-S3"],lab:["Look for","You see"],ask:"Do you see the 7 pins in row D?",more:"The letters go from A, close to you, to R at the back.",q:Zi("Yes, I see them","No","A is the row close to you. Count A, B, C, D. The board must lie with <b>1 on the left</b>.")},{nm:"Find number 17",a:["17","number on the front edge"],b:["Middle pin","of the 7 pins"],lab:["Look for","You see"],ask:"Did you find the middle pin?",more:"The 7 pins are D14, D15, D16, <b>D17</b>, D18, D19 and D20.",q:Zi("Yes, that is D17","I count fewer than 7 pins","Then do not plug in yet. Send me a photo of the board from above.")},{nm:"Plug in the blue wire",a:["CS","pin on the screen"],b:["D17","metal pin on the board"],lab:["One plug","Other plug"],ask:"Is one plug on CS and the other on D17?",more:"The black plug of the wire has a small hole. Push it down over the metal pin until it stops.",q:Zi("Yes, both ends are in","It is on another pin","Pull the plug straight up and put it on the middle pin of the 7. Power stays off.")}]};o("Screen: 6 picture wires",c,We(["All 6 go to <b>row D</b>, in front of the ESP32-S3.","One wire at a time. Push until you feel it stop."]),ft("D15 to D18 are side by side, and D6 and D7 are side by side.")+'<a class="fx" href="#check-find-1">What is D17? Show me</a>',[A]),a.push(...f(c)),o("Touch: 5 wires",h,We(["T_CLK and T_DIN go to <b>row C</b>, right in front of D6 and D7.","The other 3 go to <b>row R</b>, behind the ESP32-S3."]),ft("One pin of the screen stays <b>empty: SDO</b>."));let[d,x]=lu(e,n,i,s);Qe("Look at every wire",We(["Do not switch on yet.","Press the button. You see only one wire each time.","Follow it with your finger, and read both names."])+ft("13 wires, and SDO is empty."),d,[x]);let T=cu(),D=xl("4.75");Qe("Test without power",We([`Switch on ${ht}, both cables <b>out</b>.`,Wn,"Use the free pins A1, A11 and A24."])+ft("<b>Only a 1, or above 50</b>, when the number stops.")+wt("A small number means a wire is on a wrong pin. Do not switch on."),T.scene,[T]),Qe("Switch on and measure",We([`Charger cable in, then press ${Sn}.`,"Measure 5V and 3.3V, and feel the ESP32-S3.",`Press ${ht} and pull the cable out.`])+ft("The screen can stay <b>dark or white</b>. That is normal, there is no program yet."),D.scene,[D]),Qe("Send the test program",We([`Press ${ht} and pull the charger cable out.`,"Put the cable from your <b>Mac</b> in the ESP32-S3.",du,"Leave the cable in for the next step."])+ft("After about 1 minute you see 3 colours.")+wt(bl),fu([...hn,...Rn,"esp"],i,"rgb",[]));let P="Press a little harder, or use your nail. Still nothing? Check T_CS, T_DIN, T_DO, T_CLK and T_IRQ again. No chip on U1? Then this screen has no touch.",F=[["3 colours","rgb",0,"Do you see red, green and blue, in this order?",[["Yes, just like the picture","g","ok"],["Other colours, or another order","","bad","Your wires are good. I only change one line in the program. Tell me which colours you see."],["White or dark","r","bad","Check CS, DC, RESET, SDI, SCK and LED again, one by one. Dark means LED, white means one of the others."]],"",["Look","at the screen","3 colours","red, green, blue"]],["Text","text",0,"Is the text straight and sharp?",[["Yes","g","ok"],["Turned or mirrored","","bad","Your wires are good. I turn it in the program. Tell me how it looks, or send a photo."],["Lines or snow","r","bad","SCK or SDI has a bad contact. Push both plugs in again at both ends."]],"",["Look","at the screen","Hello!","straight and sharp"]],...["top left","top right","bottom left","bottom right"].map((V,Q)=>["Touch "+V,"dot",Q,"Is the green dot under your finger?",[["Yes","g","ok"],["The dot is somewhere else","","bad","Touch works. I set the corners in the program. Tell me where the dot is."],["No dot","r","bad",P]],"",["Touch","the ring "+V,"Green dot","under your finger"]])],z=hu(F,[...hn,"esp","mac","scrF","finger"],i,{cap:s,live:1,before:()=>{Nr(1),qi(!0)},during:(V,Q)=>{let G=V[1]=="dot";if(oe.finger.visible=G,G){let[K,W]=Jp[V[2]],ee=je.scr;oe.finger.position.set(ee[0]-28.8+K,ee[1]+24*(1-Ce(Q,0.2,0.9)),ee[2]-21.6+W)}}});Qe("Try the screen",We(["The Mac cable is in, the charger cable is out.","Press the button and compare with the picture.","Touch the 4 rings with your finger."])+ft("Colours, text and touch are all good. Then the screen is finished."),z,[{k:"see",n:"Picture and touch",g:"Try it",set:"The Mac cable is in the ESP32-S3, the test program is running.",scene:z,items:uu(F)}])},nv=()=>{let e=[232,118,2,-52],t=[-14,30,-56],n={view:e,cap:t},i=En("mic"),s=En("amp"),r=En("speaker"),o=(T,...D)=>T.filter((P)=>D.includes(P[2])),a=(T)=>T.map((D)=>`w_${D[1]}_${D[2]}`),l=[...$i],c=[];Oo("table",(T,D)=>{D("Microphone",gi(T,"mic",-96,14,-24,[1.05,0,0]),0,10,-8),D("Amplifier",gi(T,"amp",-46,16,-24,[1.05,Oe/2,0]),0,8,-14),D("Speaker",gi(T,"speaker",6,0,-14),0,18,-40),D("11 jumper wires",pu(T,76,-40,[15763770,2894390,9067060,15909424,4177762,3516392,14826318,2894390,10117848,10132646,15856110]),0,6,-9)}),Qe("Get the sound parts ready",We([`Switch on ${ht}, both cables <b>out</b>. The screen stays connected.`,"The round <b>microphone</b>, the purple <b>amplifier</b> with the green connector, and the <b>speaker</b>.","11 whole jumper wires and a small screwdriver."])+ft("The microphone and the amplifier have their <b>metal pins already soldered</b>. Loose pins in the bag? Tell me first, then I add a soldering step.")+wt("Do not touch or blow into the small hole of the microphone."),{on:[],loose:"table",view:[250,130,-4],play:{d:1.8,f:vl("table")}});let h=(T)=>[T[2],ti(T[3])+", "+Cr(T[3]).replace("pin ",""),Vn[T[4]]],f=(T,D,P,k,F="")=>{Qe(T,P+Jt([k,"Board","Colour"],D.map(h))+F,Co(D,[...l,D[0][1],...c],n)),c.push(...a(D),D[0][1])};f("Microphone: 3 power wires",o(i,"VDD","GND","L/R"),We(["Hold the microphone with its names towards you. The pins are on the back.","VDD to the <b>3V3 row</b>.","GND and L/R both to the <b>GND row</b>."]),"Microphone",wt("Never VDD on the 5V row. 5V breaks this microphone.")),f("Microphone: 3 sound wires",o(i,"WS","SCK","SD"),We(["These 3 go to <b>row R</b>, behind the ESP32-S3, side by side."]),"Microphone",ft("All 6 pins of the microphone have a wire.")),f("Amplifier: 2 power wires",o(s,"VIN","GND"),We(["Read the names on the purple board.","VIN to the <b>5V row</b>. This is the only red jumper wire here.","GND to the GND row."]),"Amplifier",wt("Do not swap VIN and GND.")),f("Amplifier: 3 sound wires",o(s,"DIN","BCLK","LRC"),We(["These 3 go to <b>row R</b>, right beside the microphone wires."]),"Amplifier",ft("<b>GAIN and SD stay empty.</b> The amplifier also has a pin with the name SD. It is not the SD of the microphone.")),vt("driver",(T)=>{let D=new Je;X(D,Xe(1,30,16,0.7),Rt,0,15,0),X(D,Xe(4,26,20),ce(15910962,0.5),0,43,0),T.add(D)});let u=Kt([0,1,0]).applyEuler(new $n(1.05,Oe/2,0)),g=new Dt().makeRotationFromEuler(new $n(1.05,Oe/2,0)).setPosition(-72,De+20,8),_=[-2.5,2.5].map((T)=>Kt([-6.2,8.6,T]).applyMatrix4(g)),S=fl["w_speaker_+"].getPointAt(0.55);vt("jst",(T)=>{X(T,be(7,5,7,0.6),ce(15987694,0.4),0,0,0);for(let D of[-1.5,1.5]){let P=X(T,Xe(0.8,10,12),ce(D<0?14826318:2894390,0.45),-7,0,D);P.rotation.z=Oe/2}}),Qe("Connect the speaker",We(["Cut off the small <b>white plug</b> of the speaker.","Take off <b>5 mm</b> of plastic and twist each end.","Open the 2 green screws. Red goes in at <b>+</b>, black at <b>-</b>.","Turn the screws tight. Pull gently: the wires must stay in."])+ft("No thin loose wire sticks out of the green connector.")+wt("Never connect a speaker wire to <b>GND</b>. Both wires go only to the amplifier."),{on:[...l,"mic","amp","speaker",...a(i),...a(s),...a(r),"cutter","jst","driver"],far:1,view:[170,100,10,-86],lab:[],say:(T)=>[[T<1.8?"Cut off the white plug":T<4?"Red in +, black in -":T<7.4?"Turn both screws tight":"The speaker is connected",-84,30,-36]],zoom:(T)=>T<1.8?[{p:S.toArray(),w:36,q:"White plug"}]:[{p:_[0].clone().lerp(_[1],0.5).toArray(),w:26,q:"Green connector",marks:[["+",-1.2,...an["w_speaker_+"].B.toArray()],["-",1.2,...an["w_speaker_-"].B.toArray()]]}],play:{d:8,f:(T)=>{a(r).forEach((V,Q)=>{mi(V,0.54+0.46*Ce(T,2.1+Q*0.7,3.1+Q*0.7))}),Lp(T,1.1,S.x-4,S.y,S.z+1),oe.jst.visible=T<2.6,oe.jst.position.set(S.x+9+16*Ce(T,1.3,2.4),S.y,S.z+1+8*Ce(T,1.3,2.4));let D=T<5.8?0:1,P=D?5.9:4.1,k=T-P,F=k>0&&k<1.7;oe.driver.visible=F;let z=oe.driver.children[0];z.position.copy(_[D]).addScaledVector(u,16*(1-Ce(k,0,0.4))+16*Ce(k,1.4,1.7)),z.quaternion.setFromUnitVectors(Kt([0,1,0]),u),z.rotateY(-k*5)}}});let p=[...i,...s,...r],m=["mic","amp","speaker"],[M,R]=lu(p,[...l,...m],e,t);Qe("Look at every wire",We(["Do not switch on yet.","Press the button. You see only one wire each time.","Follow it with your finger, and read both names."])+ft("11 jumper wires and 2 speaker wires. GAIN and SD on the amplifier are empty."),M,[R]),je["Screw +"]=_[0].clone().addScaledVector(u,0.6).toArray(),je["Screw -"]=_[1].clone().addScaledVector(u,0.6).toArray();let w=cu(),E=xl("4.75"),A={on:[...l,...m,...a(p),"dmm"],far:1,view:[250,140,8,-22],lab:[],...Xt([{a:"Screw +",b:"Screw -",r:"04.3",good:"03.0 to 10.0",n:"Through the speaker: + to -"},{a:"Screw -",b:"A24",r:"1",good:"only a 1, or above 50"}],{...ni,zw:24})};Qe("Test without power",We([`Switch on ${ht}, both cables <b>out</b>.`,Wn,"First the speaker on the 2 green screws, then the power rows."])+Jt(["Test","Good"],[["Screw + to screw -","03.0 to 10.0"],["Screw - to GND","only a 1, or above 50"],["5V, 3V3 and GND","only a 1, or above 50"]]),A,[{k:"spk",n:"The speaker",g:Wi,set:`Switch on ${ht}, no cable in. ${Wn}`,scene:A,items:[Ge("Screw +","green connector","Screw -","green connector",[["03.0 to 10.0","g","ok"],["Only a 1","r","bad","A speaker wire has no contact. Open the screw, push the bare wire in deeper, and turn it tight. The metal must hold the bare wire, not the plastic."],["Below 02.0","r","bad","The 2 speaker wires touch each other at the green connector. Take them out, twist them again and put them back."]],{nm:"Speaker, + to -",more:"You hear a very soft click. That is normal."}),Ge("Screw -","green connector","A24","GND row",yn("A speaker wire touches GND. Take it off GND. It may go only to the green connector."),{more:_s})]},w]),Qe("Switch on and measure",We([`Charger cable in, then press ${Sn}.`,"Measure 5V and 3.3V, and feel the ESP32-S3.","Feel the purple amplifier too. It must stay cool.",`Press ${ht} and pull the cable out.`])+ft("A soft click or hiss from the speaker is normal.")+wt("A loud noise, or a hot amplifier? Press O at once and pull the cable out."),E.scene,[E]),Qe("Send the sound program",We([`Press ${ht} and pull the charger cable out.`,"Put the cable from your <b>Mac</b> in the ESP32-S3.",du,"When I say it is done: <b>pull the Mac cable out</b>."])+wt(bl),fu([...hn,...Rn,"esp","stubs"],[250,130,-2,10],"voice",[]));let d=[["Speak","voice",0,"Speak at 30 cm. Do the bars move with your voice?",[["Yes, they jump when I speak","g","ok"],["They stay flat","r","bad",cn+"Check WS, SCK and SD of the microphone, and that L/R is on GND. Push all 6 plugs in again."],["They are always full","","bad",cn+"SD of the microphone has a bad contact, or SCK and WS are swapped."]],`Mac cable out. Charger cable in, then ${Sn}.`,["Speak","at 30 cm","Bars","jump with your voice"]],["Test sound","tone",0,"Do you hear a clear sound?",[["Yes, clear","g","ok"],["Nothing","r","bad",cn+"Check VIN on the 5V row, then DIN, BCLK and LRC. Test the speaker at the 2 screws again: 03.0 to 10.0."],["Only noise","r","bad",cn+"BCLK and LRC are swapped, or a plug is loose."]],"",["Listen","to the speaker","Test sound","clear, not loud"]],["Record 3 seconds","rec",0,"Do you understand your own voice?",[["Yes","g","ok"],["Very quiet or very loud","","bad","Your wires are good. I change the loudness in the program. Tell me which one it is."],["Broken or fast","","bad","Your wires are good. I change the speed of the sound in the program. Tell me how it sounds."]],"",["Speak","3 seconds","Your voice","comes back"]]],x=hu(d,[...hn,...Rn,"esp","stubs","chg","scrF"],[250,130,-2,4],{cap:[2,30,-52],live:1,before:()=>{pi(1),Ln(!0),qi(!0)}});Qe("Hear and speak",We(["Mac cable <b>out</b> first.",`Then the charger cable in the USB-C socket, and press ${Sn}. The amplifier needs this 5V.`,"Press the button and follow the 3 tests."])+ft("You understand your own voice. Then the sound is finished."),x,[{k:"hear",n:"Microphone and speaker",g:"Try it",set:"The test program runs from the charger. The Mac cable is out.",scene:x,items:uu(d)}])},iv=()=>{let e=[262,124,10,0],t=[2,30,-52],n={view:e,cap:t},i=En("knob"),s=[...En("red"),...En("blue")],r=En("led"),o=(O)=>O.map((H)=>`w_${H[1]}_${H[2]}`);Oo("table",(O,H)=>{H("Red and blue button",gi(O,"red",-104,24,-24,[0,0,0]),14,6,-12),gi(O,"blue",-76,24,-24),H("Knob",gi(O,"knob",-34,6,-24),0,26,-14),H("Light bar",gi(O,"ledb",24,3,-30),0,2,-12),H("10 jumper wires",pu(O,88,-44,[15763770,2894390,15909424,4177762,3516392,15856110,9067060,9067060,14826318,10117848]),0,6,-9);let j=new Je;j.position.set(-30,0,40),X(j,Xe(0.32,30),Rt,0,1.4,0).rotation.z=Oe/2,X(j,Xe(1.2,6,20),ce(14205588,0.55),0,1.4,0).rotation.z=Oe/2,[-2,-0.9,0.3,2].map((se,ue)=>[Eo[ue],se]).forEach(([se,ue])=>X(j,Xe(1.28,0.5,20),ce(se,0.5),ue,1.4,0).rotation.z=Oe/2),O.add(j),H("1 resistor, 470 ohm",j,0,4,-8)});let c=[-20,De+1.6,22];je["One leg"]=[c[0]-13,c[1]+0.4,c[2]],je["Other leg"]=[c[0]+13,c[1]+0.4,c[2]],vt("rtest",(O)=>{let H=new Je;H.position.set(...c);let j=(ue,pe,de,Pe)=>{X(H,Xe(ue,pe,22),de,Pe,0,0).rotation.z=Oe/2},se=ce(14205588,0.55);j(0.32,32,Rt,0),j(1.05,4.4,se,0);for(let ue of[-1,1])j(1.3,1.5,se,ue*2.4);[-1.9,-0.8,0.4,2.4].forEach((ue,pe)=>j(1.34,0.5,ce(Eo[pe],0.5),ue)),O.add(H)});let h=Xt([{a:"One leg",b:"Other leg",r:"470",good:"440 to 500",d:Gn+1,n:"Dial 2000: one tip on each leg"}],{spot:[60,De,20],cap:[-20,18,-14],good:[-20,18,-4],rest:[[24,De+3,40],[24,De+3,50]],zw:16,lead:3.4}),{zoom:f,say:u}=h;Object.assign(h,{on:["rtest","dmm"],far:1,view:[150,92,25,8],lab:[],zoom:(O)=>O<3?[{p:c,w:15,q:"Yellow, violet, brown"}]:f(O),say:(O)=>O<3?[["Rings: yellow, violet, brown = 470 ohm",-20,18,-14]]:u(O)}),Qe("Get the controls ready",We([`Switch on ${ht}, both cables <b>out</b>.`,"The <b>red</b> and the <b>blue button</b>, the <b>knob</b> and the <b>light bar</b>.","10 jumper wires, 1 resistor of <b>470 ohm</b>, and heat shrink of 2.5 mm.","Soldering iron and wire stripper. You solder 8 joints."])+ft("The resistor has the rings <b>yellow, violet, brown</b>. A blue one has <b>yellow, violet, black, black, brown</b>. You have 330 ohm? That is good too."),{on:[],loose:"table",view:[260,140,0],play:{d:2,f:vl("table")}},[{k:"ohm",n:"The resistor",g:"Get the controls ready",set:"The resistor lies on the table, not soldered. Dial on <b>2000</b> in the Ω part.",scene:h,items:[Ge("One leg","resistor","Other leg","same resistor",[["440 to 500","g","ok"],["300 to 360","g","ok"],["Only a 1","r","bad","The tips do not touch bare metal, or the dial is on the wrong number. Press harder and check the dial. Still a 1? Take another resistor."],["Another number","r","bad","This is not a 470 ohm resistor. Do not use it. Look at the rings again and measure another one."]],{nm:"Is it 470 ohm?",more:"300 to 360 means it is a 330 ohm resistor. You can use that one too."})]}]);let g=[[15856110,"white, for the buttons"],[9067060,"brown, for the buttons"],[9067060,"brown, for the light bar"],[14826318,"red, for the light bar"],[10117848,"purple, for the light bar"]];Oo("cutj",(O,H)=>{g.forEach(([se,ue],pe)=>{for(let de of[-1,1]){let Pe=new Je;if(Pe.position.z=-24+pe*14,_l(Pe,[[de*0.3,1.3,0],[de*20,1.3,0.4],[de*40,1.3,0]],se,0.72),X(Pe,be(14,2.45,2.45,0.15),Ht,de*46,1.3,0),O.add(Pe),de<0)H(ue,Pe,-46,3,-5)}});let j=sv();O.add(j)}),Qe("Cut 5 jumper wires in half",We(["Take <b>1 white, 2 brown, 1 red and 1 purple</b> jumper wire.","Cut each one in the middle. Now one end is bare wire, the other end is a plug.","Take off <b>5 mm</b> of plastic at the bare ends. Twist them, and melt a little solder on them."])+Jt(["Part","Halves"],[["Red button","1 white, 1 brown"],["Blue button","1 white, 1 brown"],["Light bar","1 red, 1 brown, 1 purple"]])+ft("You use 7 halves. 3 halves are left over."),{on:[],loose:"cutj",view:[150,100,6,-4],play:{d:6,f:(O)=>{let H=yl.cutj.children,j=H.at(-1);for(let de=0;de<5;de++)for(let Pe of[0,1])H[de*2+Pe].position.x=(Pe?1:-1)*6*Ce(O,de+0.75,de+1.1);let se=Math.min(4,Math.floor(O-0.1)),ue=O-0.1-se;j.visible=O<5.3,j.position.set(0,1.6,-24+se*14+3+9*(1-Ce(ue,0,0.45))+9*Ce(ue,0.75,1));let pe=0.22*(1-Ce(ue,0.45,0.65));j.children.forEach((de,Pe)=>de.rotation.y=(Pe?1:-1)*pe)}}});let _=[["w_red_A","red","Leg 1"],["w_red_B","red","Leg 2"],["w_blue_A","blue","Leg 1"],["w_blue_B","blue","Leg 2"]],S=(O)=>an[O].A.toArray(),p=(O)=>{mi(O,0.3),oe[O].children[2].visible=!1};Qe("Solder the 2 buttons",We(["Lay each button <b>on its head</b>. The 2 metal legs point up.","Slide a piece of heat shrink on each half wire.","Solder <b>1 white and 1 brown</b> half to the 2 legs. Left or right does not matter.","Test them in the next step, then shrink the tubes over the legs."])+ft("Each button has one white and one brown wire, with a plug at the end.")+wt("Be quick: 2 seconds for each leg. Too much heat melts the plastic inside."),{on:["red","blue",..._.map((O)=>O[0]),"ironT"],far:1,view:[96,70,50,90],lab:[],say:(O)=>{let H=Math.min(3,Math.floor(O/2));return[[O>8?"4 legs done":`${H+1} of 4: ${H%2?"brown":"white"} wire on the ${_[H][1]} button`,90,30,30]]},zoom:(O)=>{let H=Math.min(3,Math.floor(O/2));return[{p:S(_[H][0]),w:22,q:`${_[H][1]} button, legs up`}]},play:{d:8.4,f:(O)=>{let H=Hs(O,_.map((j,se)=>[se*2+0.5,S(j[0])]),1.1);_.forEach(([j],se)=>{oe[j].visible=O>se*2,p(j),oe[j].children[1].visible=H>se})}}});for(let[O,H]of[["red","Red"],["blue","Blue"]])for(let j of"AB")je[`${H} leg ${j=="A"?1:2}`]=S(`w_${O}_${j}`).map((se,ue)=>ue==1?se+0.6:ue==0?se+(j=="A"?-0.4:0.4):se);let m=(O)=>{_.forEach(([se])=>p(se));let H=Math.max(0,Math.min(3,Math.floor((O-Wt)/Mt))),j=O-Wt-H*Mt;for(let[se,ue]of[["red",1],["blue",3]])oe[se].position.y=H==ue?-1.6*Ce(j,0.2,0.7):0},M={on:["red","blue",..._.map((O)=>O[0]),"dmm"],far:1,view:[170,92,44,66],lab:[],...Xt([{a:"Red leg 1",b:"Red leg 2",r:"1",good:"only a 1",n:"Red button, not pressed"},{a:"Red leg 1",b:"Red leg 2",r:"00.4",good:"00.0 to 03.0",n:"Red button, pressed down"},{a:"Blue leg 1",b:"Blue leg 2",r:"1",good:"only a 1",n:"Blue button, not pressed"},{a:"Blue leg 1",b:"Blue leg 2",r:"00.4",good:"00.0 to 03.0",n:"Blue button, pressed down"}],{spot:[14,De,50],cap:[66,30,16],good:[66,30,25],rest:[[46,De+3,84],[46,De+3,92]],before:m})},R=(O,H)=>Ge(`${O} leg 1`,"bare metal",`${O} leg 2`,"bare metal",H?ei("Press the button down harder on the table and test again. Still a 1? A leg has no contact. Heat both legs again. The same? The button is broken."):[["Only a 1","g","ok"],["A number","r","bad","The 2 legs or the 2 wires touch each other. Look for solder between the legs. Nothing there? Then the button is stuck."]],{nm:`${O} button, ${H?"pressed":"not pressed"}`,more:H?"Push the button down on the table and hold it.":"Do not press the button."});Qe("Test the 2 buttons",We(["The buttons are <b>not</b> on the board yet.",Wn,"Tips on the 2 legs. Then push the button down on the table.","When all is good, shrink the tubes over the 4 legs."])+ft("Not pressed: <b>only a 1</b>. Pressed: <b>00.0 to 03.0</b>."),M,[{k:"btn",n:"Buttons",g:"Test the button",set:`The buttons lie on their heads, their plugs are free. ${Wn}`,scene:M,items:[R("Red",0),R("Red",1),R("Blue",0),R("Blue",1)]}]);let w=(O)=>[`${O[1]=="red"?"Red button, ":O[1]=="blue"?"Blue button, ":""}${O[1]=="red"||O[1]=="blue"?Vn[O[4]]:O[2]}`,ti(O[3])+", "+Cr(O[3]).replace("pin ",""),Vn[O[4]]],E=["red","blue"],A=(O,H,j)=>{let se=Co(O,H,j),ue=se.play.f;return se.play.f=(pe)=>{ue(pe),O.forEach((de,Pe)=>{if(de[5]=="half"){let Ve=`w_${de[1]}_${de[2]}`,Ke=oe[Ve],_t=pe-Pe*2.5;Ke.visible=!0,Ke.children[0].visible=!0,Ke.children[1].position.copy(an[Ve].A),mi(Ve,0.3+0.7*Ce(_t,0.3,1.3))}})},se},d=new hi({color:16762967}),x=24;vt("who",(O)=>{let H=X(O,new di(2.3,0.38,10,40),d);H.rotation.x=Oe/2;let j=X(O,be(0.7,0.4,1,0.1),d),se=X(O,be(2.62,14.1,2.62,0.15),ce(16762967,0.4,0,{emissive:12091152,emissiveIntensity:0.7}));for(let ue of[H,j,se])ue.castShadow=!1});let T=(O,H,j,se,ue,pe)=>{let de=(Ue)=>(He(Ue[0])+He(Ue[1]))/2,Pe=gt(18),Ve=(Ue)=>Ue[0]==Ue[1]?"A"+Ue[0]:`A${Ue[0]} and A${Ue[1]}`,Ke=(Ue)=>Math.max(0,Math.min(ue.length-1,Math.floor((Ue-Wt)/Mt))),_t=Xt(ue.map((Ue)=>({a:"A"+Ue[0],b:"A"+Ue[1],r:"",good:"",free:1,n:`${Ve(Ue)}: ${Ue[2]?Ue[2]+" wire, ":""}${Ue[5]}`})),{cap:t,before:(Ue)=>{let it=ue[Ke(Ue)],[St,Nt,qt]=oe.who.children,un=it[1]>it[0]?1.7:1;St.visible=!it[2],qt.visible=!!it[2],qt.position.set(de(it),11,Pe),St.position.set(de(it),10,Pe),St.scale.set(un*(1+0.07*Math.sin(Ue*7)),1+0.07*Math.sin(Ue*7),1),Nt.position.set(de(it),1.4,(Pe+2+x+3)/2),Nt.scale.set(un,1,x+1-Pe)}}),Ct=_t.say;return _t.say=(Ue)=>{let it=Ke(Ue);return[...Ct(Ue),...innerWidth<900?[]:ue.map((St,Nt)=>St[2]&&Nt!=it?[St[5],de(St),25+Nt%3*5,Pe,"dim"]:0).filter(Boolean),...ue[it][2]?[[ue[it][5],de(ue[it]),25+it%3*5,Pe]]:[]]},_t.zoom=(Ue)=>{let it=ue[Ke(Ue)];return[{p:[de(it),9,Pe],w:22,q:`${Ve(it)}${it[2]?", "+it[2]:", empty"}`}]},{k:O,n:H,g:"Plug in the 2 buttons",fix:1,all:1,fin:"Now you know every wire here",end:pe,set:j,scene:{on:[...$i,"red","blue",...o(s),"who"],far:1,view:[88,64,0,se],lab:[],..._t},items:ue.map((Ue)=>({nm:`${Ve(Ue)}: ${Ue[5]}`,a:[Ve(Ue),Ue[2]?Ue[2]+" wire":"empty pin"+(Ue[0]==Ue[1]?"":"s")],b:[Ue[3],Ue[4]],lab:["On the board",Ue[2]?"Other end":"For"],ask:Ue[2]?"Is it the same on your board?":"Is it empty on your board too?",more:Ue[6]||"",q:Zi("Yes, the same","No, it is different",Ue[2]?`Follow the wire to its other end and read the name there. It must be <b>${Ue[4]}</b> on the <b>${Ue[3].toLowerCase()}</b>. Another name? Then this plug is on a wrong pin. Only another colour is fine.`:"Follow that wire to its other end, read the name there, and send me a photo.")}))}},D=T("gnd","Row A, the GND pins","A13 to A24 are all joined. They are <b>GND, the minus</b> of the power. Every part needs one wire here.",14,[[13,14,"","2 thick black wires","soldered behind these pins, at B13 and B14","power in","They come from the USB-C socket and the capacitors. They bring the minus to this row."],[15,15,"black","Microphone","GND","microphone GND"],[16,16,"brown","Microphone","L/R","microphone L/R","L/R on GND tells the microphone to use the left side."],[17,17,"black","Amplifier","GND","amplifier GND","This is the minus of the amplifier. The speaker needs it. <b>D17 is another pin</b>, 3 rows behind."],[18,19,"","Knob and light bar","their GND wires come in steps 6 and 9","for later"],[20,20,"black","Screen","GND","screen GND"],[21,21,"brown","Red button","Leg 2","red button"],[22,22,"brown","Blue button","Leg 2","blue button"],[23,24,"","Your multimeter","the black tip goes on A24","for testing"]],'<p>All these wires are GND, so nothing breaks if 2 of them are swapped. But never move one to A1 to A11.</p><a class="fx" href="#check-plus-1">Show me A1 to A11 too</a>'),P=T("plus","Row A, the 5V and 3V3 pins","A1 to A6 are <b>5V</b>, always red. A8 to A11 are <b>3V3</b>, always orange. Never join them.",-14,[[1,1,"","Your multimeter","the red tip, to measure 5V","for testing"],[2,2,"","Light bar","its red wire comes in step 9","for later"],[3,4,"","2 thick red wires","soldered behind these pins, at B3 and B4","power in","They come from the switch and the capacitors. They bring 5V to this row."],[5,5,"red","Amplifier","VIN","amplifier VIN","The only jumper wire on 5V until the light bar comes."],[6,6,"","Nothing","this pin stays empty","stays empty"],[8,8,"","Knob","its orange wire comes in step 6","for later"],[9,9,"orange","Microphone","VDD","microphone VDD"],[10,10,"orange","Screen","VCC","screen VCC"],[11,11,"","Your multimeter","the red tip, to measure 3.3V","for testing"]],"<p>Red is 5V, orange is 3.3V, black and brown are GND.</p>");Qe("Plug in the 2 buttons",We(["Plug the white wires on their pins, and the brown ones on the GND row."])+Jt(["Wire","Board"],s.map((O)=>w(O).slice(0,2)))+ft("D14 is in front of the ESP32-S3, R14 is behind it.")+'<a class="fx" href="#check-gnd-1">What are the other wires in row A?</a>',A(s,[...$i,...E],n),[D,P]),E.push(...o(s)),Qe("Plug in the knob",We(["5 whole jumper wires.","The <b>+</b> goes to the <b>3V3 row</b>."])+Jt(["Knob","Board","Colour"],i.map(w))+wt("Never + on 5V. Then 5V reaches the ESP32-S3 through the knob."),Co(i,[...$i,...E,"knob"],n)),E.push("knob",...o(i));let k=[vn["led:DIN"].p.toArray(),an.w_led_DIN.A.toArray()],F=[120,74,-4,-74],z=[["w_led_4-7VDC",1.9],["w_led_GND",3.7]];Qe("Solder the light bar",We(["Lay the light bar with the <b>names up</b> and the lights down.","Find the end with <b>DIN</b>. The other end says DOUT, leave that end empty.","Cut the legs of the resistor to 5 mm. Solder it to <b>DIN</b>.","Red half on <b>4-7VDC</b>, brown half on <b>GND</b> beside DIN.","Purple half on the free end of the resistor. Slide the heat shrink on first."])+ft("A resistor can go either way round.")+wt("The 4 pads are small. Look with your phone camera: no solder may join 2 pads."),{on:["led","res",...o(r),"ironT"],far:1,view:F,lab:[],say:(O)=>[[O<1.8?"Resistor on DIN":O<3.6?"Red wire on 4-7VDC":O<5.4?"Brown wire on GND":O<7.2?"Purple wire on the resistor":"The light bar is ready",-74,14,-34]],zoom:(O)=>[{p:[k[0][0]+3,k[0][1],k[0][2]-0.6],w:26,q:"The end with DIN"}],play:{d:7.8,f:(O)=>{oe.res.visible=O>0.1,oe.res.position.y=14*(1-Ce(O,0.1,0.5));let H=Hs(O,[[0.6,k[0]],[2.3,S(z[0][0])],[4.1,S(z[1][0])],[5.9,k[1]]],1.1);[[z[0][0],1.8,2],[z[1][0],3.6,3],["w_led_DIN",5.4,4]].forEach(([j,se,ue])=>{oe[j].visible=O>se,p(j),oe[j].children[1].visible=H>=ue})}}}),je["DIN pad"]=[k[0][0]-0.4,k[0][1]+0.6,k[0][2]],je["Purple wire"]=[k[1][0]+0.3,k[1][1]+0.8,k[1][2]];for(let O of["4-7VDC","GND"])je[O+" pad"]=vn["led:"+O].p.clone().add(Kt([-0.4,0.6,0])).toArray();let V={spot:[-14,De,-8],cap:[-66,20,-44],good:[-66,20,-36],rest:[[-44,De+3,30],[-44,De+3,40]],zw:16,before:()=>o(r).forEach(p)},Q={on:["led","res",...o(r),"dmm"],far:1,view:[190,96,0,-50],lab:[],...Xt([{a:"DIN pad",b:"Purple wire",r:"470",good:"440 to 500",d:Gn+1,n:"Dial 2000: through the resistor"},{a:"4-7VDC pad",b:"GND pad",r:"1",good:"only a 1, or above 50",n:"Dial 200: 4-7VDC and GND"},{a:"DIN pad",b:"4-7VDC pad",r:"1",good:"only a 1, or above 50",n:"Dial 200: DIN and 4-7VDC"}],V)};Qe("Test the light bar",We(["The light bar is <b>not</b> on the board yet.","First dial on <b>2000 Ω</b> for the resistor.","Then back to <b>200 Ω</b> for the pads.","When all is good, shrink the tube over the resistor."])+Jt(["Test","Good"],[["Through the resistor, 2000 Ω","440 to 500"],["Between the pads, 200 Ω","only a 1, or above 50"]]),Q,[{k:"bar",n:"Light bar",g:"Test the light bar",set:"The plugs of the light bar are free.",scene:Q,items:[Ge("DIN pad","light bar","Purple wire","at the resistor",[["440 to 500","g","ok"],["300 to 360, with a 330 ohm one","g","ok"],["Only a 1","r","bad","One end of the resistor has no contact. Heat both ends again. Is the dial on <b>2000 Ω</b>?"],["Below 100","r","bad","Solder or a leg jumps over the resistor. Or it is the wrong resistor: the rings must be yellow, violet, brown."]],{nm:"The resistor",more:"Dial on <b>2000 Ω</b>."}),Ge("4-7VDC pad","light bar","GND pad","beside DIN",yn("Solder joins 2 pads. Clean the iron tip, add flux, and pull the tip through the gap."),{more:"Dial back to <b>200 Ω</b>. The number can climb first."}),Ge("DIN pad","light bar","4-7VDC pad","light bar",yn("Solder joins these 2 pads. That would send 5V to the ESP32-S3. Clean it before you go on."))]}]),Qe("Plug in the light bar",We(["Red to the <b>5V row</b>. This is the only red half.","Brown to the GND row, purple to R13."])+Jt(["Light bar","Board","Colour"],r.map(w)),A(r,[...$i,...E,"led","res"],n));let G=[...s,...i,...r],K=["red","blue","knob","led","res"],[W,ee]=lu(G,[...$i,...K],e,t);Qe("Look at every wire",We(["Do not switch on yet.","Press the button. You see only one wire each time.","Follow it with your finger, and read both names."])+ft("12 wires in this part."),W,[ee]);let ye=cu(),B=xl("4.70");Qe("Test without power",We([`Switch on ${ht}, both cables <b>out</b>.`,Wn,"Use the free pins A1, A11 and A24."])+ft("<b>Only a 1, or above 50</b>, when the number stops."),ye.scene,[ye]),Qe("Switch on and measure",We([`Charger cable in, then press ${Sn}.`,"Measure 5V and 3.3V, and feel the ESP32-S3.",`Press ${ht} and pull the cable out.`])+ft("Now everything is connected, so 5V can be a little lower: <b>4.70</b> is still good."),B.scene,[B]),Qe("Send the last test program",We([`Press ${ht} and pull the charger cable out.`,"Put the cable from your <b>Mac</b> in the ESP32-S3.",du,"When I say it is done: <b>pull the Mac cable out</b>."])+wt(bl),fu([...hn,...Rn,"esp","stubs"],[250,130,-2,10],"knob",[]));let L=[["Red button","red",0,"Press the red button. Does the circle turn red?",Zi("Yes","No",cn+"The white wire of the red button goes to <b>D14</b>, the brown one to <b>A21</b>. Test the button again in step 4."),`Mac cable out. Charger cable in, then ${Sn}.`,["Press","the red button","Red circle","on the screen"]],["Blue button","blue",0,"Press the blue button. Does the circle turn blue?",Zi("Yes","No",cn+"The white wire of the blue button goes to <b>R14</b>, the brown one to <b>A22</b>. Test the button again in step 4."),"",["Press","the blue button","Blue circle","on the screen"]],["Turn the knob","knob",0,"Turn right. Does the number go up?",[["Yes","g","ok"],["It goes down","","bad","Your wires are good. I turn the direction around in the program. Tell me."],["Nothing","r","bad",cn+"Check CLK on D20, DT on D19, + on A8 and GND on A18."]],"",["Turn","left and right","The number","goes up and down"]],["Press the knob","press",0,'Push the knob down. Does it say "pressed"?',Zi("Yes","No",cn+"Check SW on <b>R12</b>."),"",["Push","the knob down","pressed","on the screen"]],["Light bar","light",0,"Do all 8 lights show red, green, blue and white?",[["Yes, all 8","g","ok"],["Some are dark, or wrong colours","","bad","Tell me which ones. If the first lights work and the rest not, one light on the bar is broken."],["All dark","r","bad",cn+"Is the wire on <b>DIN</b>, not on DOUT? Then check purple on R13 and red on A2."]],"",["Look","at the light bar","8 lights","red, green, blue, white"]]],J=hu(L,[...hn,...Rn,"esp","stubs","chg","scrF"],[250,130,-2,4],{cap:[2,30,-52],live:1,before:()=>{pi(1),Ln(!0),qi(!0)}});Qe("Try every control",We(["Mac cable <b>out</b> first.",`Then the charger cable in the USB-C socket, and press ${Sn}.`,"Press the button and follow the 5 tests."])+ft("Everything reacts. Now all electronics are finished."),J,[{k:"ctl",n:"Buttons, knob and light",g:"Try it",set:"The test program runs from the charger. The Mac cable is out.",scene:J,items:uu(L)}])},sv=()=>{let e=new Je;for(let t of[-1,1]){let n=new Je;X(n,be(1.6,1.8,13,0.5),Rt,0,0,6),X(n,be(4.4,4,40,1.8),ce(14826318,0.5),t*1.6,0,32),e.add(n)}return e},rv=()=>{let e={screen:"Screen",mic:"Mic",amp:"Amp",speaker:"Speaker",knob:"Knob",led:"Light bar",red:"Red button",blue:"Blue button"},t={...e,mic:"Microphone",amp:"Amplifier"},n=[...hn,...Rn,"esp"],i=Object.keys(e),s=(v)=>`w_${v[1]}_${v[2]}`,r=(v,$e=En(...v))=>[...n,...v,...v.includes("led")?["res"]:[],...En(...v).map(s),...i.filter((Ne)=>!v.includes(Ne)&&oe["stub_"+Ne]).map((Ne)=>"stub_"+Ne)];for(let v of["screen","mic","amp","knob"])for(let $e of En(v)){let Ne=an[s($e)];je[`${e[v]} ${$e[2]}`]=Ne.A.clone().addScaledVector(Ne.da,12.2).toArray()}for(let v of["DIN","GND","4-7VDC"])je[v+" pad"]=vn["led:"+v].p.clone().add(Kt([-0.6,0.5,0])).toArray();for(let[v,$e]of[[Sr,3],[Mr,13]])v.forEach((Ne,Tt)=>{if(/^\d/.test(Ne))je["ESP "+Ne]=[He(23-Tt),An[1]+1.2,gt($e)]});let o=["SPK+","SPK-"].map((v)=>vn["amp:"+v].p);je["Screw +"]=o[0].clone().add(Kt([0,3,0])).toArray(),je["Screw -"]=o[1].clone().add(Kt([0,3,0])).toArray(),je.t1=[0,4,40],je.t2=[1.2,4,40.4];let a=`Switch on ${ht}, <b>both cables out</b>. ${Wn}`,l="Red tip: push it into the <b>back of the black plug</b>, beside the wire, until it touches metal.",c="Black tip: on the <b>silver dot</b> beside that number on the ESP32-S3.",h="Push both plugs in again. The same? Take a new jumper wire.",f=(v)=>v[3].replace("b",""),u={view:[224,150,22,44],spot:[104,De,78],rest:[[60,De+3,96],[60,De+3,104]]},g={view:[236,140,4,4],spot:[94,De,34],rest:[[52,De+3,70],[52,De+3,80]]},_={view:[256,152,-26,24],spot:[104,De,36],rest:[[62,De+3,60],[62,De+3,70]]},S=(v,$e,Ne,Tt={})=>({on:[...r(v),"dmm"],far:1,view:Ne.view,lab:[],...Xt($e,{...ni,zw:15,spot:Ne.spot,rest:Ne.rest,...Tt})}),p=(v)=>({a:`${e[v[1]]} ${v[2]}`,b:"ESP "+f(v),r:"00.5",good:"00.0 to 03.0",w:[s(v)],n:`${t[v[1]]} ${v[2]} to ESP32-S3 pin ${f(v)}`}),m=(v,$e)=>Ge(v[2],`${t[v[1]].toLowerCase()}, back of the plug`,f(v),"silver dot on the ESP32-S3",ei(`Press both tips harder first. Still a 1? The plug must be on <b>${ti(v[3])}</b> on the board and on <b>${v[2]}</b> on the ${t[v[1]].toLowerCase()}. Both right? Take a new jumper wire.`,0,h),{nm:`${v[2]} to pin ${f(v)}`,more:$e?"":"Tip too thick for the plug? Put a needle or a cut-off resistor leg in, and touch that."}),M=(v,$e,Ne)=>({a:v[1]=="led"?v[2]+" pad":`${e[v[1]]} ${v[2]}`,b:$e,r:"00.5",good:"00.0 to 03.0",w:[s(v)],n:`${t[v[1]]} ${v[2]} to ${$e}, the ${Ne} row`}),R=(v,$e,Ne)=>Ge(v[2],v[1]=="led"?"light bar, bare pad":`${t[v[1]].toLowerCase()}, back of the plug`,$e,Ne+" row, free pin",ei(`Press both tips harder first. Still a 1? The plug must be on <b>${ti(v[3])}</b>. Right pin? Take a new jumper wire.`+(v[1]=="led"?" This wire is soldered on the light bar: heat that joint again.":""),0,v[1]=="led"?"Heat the joint on the light bar again.":h),{nm:`${t[v[1]]}, ${v[2]}`}),w=(...v)=>v.map(($e)=>{let[Ne,Tt]=$e.split(":");return En(Ne).find((me)=>me[2]==Tt)}),E=[...n,...i,"res",...En(...i).map(s)],A=[["Screen",104,16,-40],["Microphone",-66,26,-58],["Amplifier",-72,34,4],["Speaker",-136,22,12],["2 buttons",92,14,78],["Knob",-12,32,-88],["Light bar",58,10,-98]],d=Xt([{a:"t1",b:"t2",r:"00.4",good:"00.0 to 01.5",n:"Tips together: the meter works"}],{...ni,spot:[70,De,30],rest:[[20,De+3,70],[20,De+3,80]],zw:20});Qe("Switch everything off",We([`Press ${ht} on the switch.`,"Pull out the <b>charger cable</b>.","Pull out the <b>Mac cable</b> from the ESP32-S3.","Leave the ESP32-S3 and all plugs in. Board with <b>1 on the left, A close to you</b>.",Wn,"Touch the 2 tips together. This shows that the meter works."])+ft("Tips together: <b>00.0 to 01.5</b>.")+wt("Nothing gets power until step 8. I tell you when."),{on:[...E,"chg","mac"],far:1,view:[286,176,-6,-14],lab:A,say:(v)=>[[v<1.4?"Press O":v<3?"Charger cable out":v<4.6?"Mac cable out":"Everything is off",0,40,60]],play:{d:5.4,f:(v)=>{Ln(v<0.8),pi(1-Ce(v,1.6,2.6)),Nr(1-Ce(v,3.2,4.2))}}},[{k:"tip",n:"The multimeter works",g:"Before you start",set:a,scene:{on:[...n,...i.filter((v)=>oe["stub_"+v]).map((v)=>"stub_"+v),"dmm"],far:1,view:[180,116,12,30],lab:[],...d},items:[Ge("Red tip","metal point","Black tip","metal point",[["00.0 to 01.5","g","ok"],["Only a 1","r","bad","Red plug in <b>VΩmA</b>, black plug in <b>COM</b>, dial on <b>200</b> in the Ω part. Push both plugs in fully. Still a 1? A lead is broken, use other leads."],["Nothing on the display","r","bad","The battery of the multimeter is empty. Put in a new 9V battery."]],{nm:"Tips together"})]}]);let x="Solder joins these 2 pads. That would send 5V to the ESP32-S3. Clean it with flux and a clean iron tip.",T="Do <b>not</b> put a cable in. Pull off the plugs in row A one by one, and test again after each one. The plug that makes it good is on a wrong pin, or its part is broken.",D=S(["led"],[{a:"A1",b:"A24",r:"1",good:"only a 1, or above 50",n:"5V and GND must stay apart"},{a:"A11",b:"A24",r:"1",good:"only a 1, or above 50",n:"3V3 and GND must stay apart"},{a:"A1",b:"A11",r:"1",good:"only a 1, or above 50",n:"5V and 3V3 must stay apart"},{a:"DIN pad",b:"4-7VDC pad",r:"1",good:"only a 1, or above 50",n:"Light bar: DIN and 5V must stay apart"}],_);Qe("Is anything joined?",We([a,"These 4 tests protect the ESP32-S3. <b>Never skip them.</b>","Use the free pins A1, A11 and A24. Then the 2 pads on the light bar.","The number can climb first. Wait until it stops."])+Jt(["Red tip","Black tip","Good"],[["A1, 5V","A24, GND","1, or above 50"],["A11, 3V3","A24, GND","1, or above 50"],["A1, 5V","A11, 3V3","1, or above 50"],["DIN pad","4-7VDC pad","1, or above 50"]])+wt("A number near 0 means 2 power lines are joined. Then no cable goes in."),D,[{k:"apart",n:"Power lines stay apart",g:bo,all:1,set:a,scene:D,items:[Ge("A1","5V row, free pin","A24","GND row, free pin",yn("5V and GND are joined. "+T),{more:_s}),Ge("A11","3V3 row, free pin","A24","GND row, free pin",yn("3V3 and GND are joined. "+T),{more:_s}),Ge("A1","5V row, free pin","A11","3V3 row, free pin",yn("5V and 3V3 are joined. This breaks the ESP32-S3. "+T),{more:_s}),Ge("DIN","light bar, bare pad","4-7VDC","light bar, pad beside it",yn(x))]}]);let P=w("screen:GND","mic:GND","mic:L/R","amp:GND","knob:GND","led:GND"),k=[...w("screen:VCC","mic:VDD","knob:+").map((v)=>[v,"A11","3V3"]),...w("amp:VIN","led:4-7VDC").map((v)=>[v,"A1","5V"])],F={view:[286,180,-2,26],spot:[112,De,74],rest:[[70,De+3,92],[70,De+3,100]]},z=["screen","mic","amp","knob","led"],V=S(z,P.map((v)=>M(v,"A24","GND")),F),Q=S(z,k.map(([v,$e,Ne])=>M(v,$e,Ne)),F),G=(v,$e)=>Jt(["Part","Pin","Black tip","Good"],v.map(([Ne,Tt])=>[t[Ne[1]],Ne[2],Tt||$e,"00.0 to 03.0"]));Qe("The minus wires",We([a,l,"Black tip: stays on <b>A24</b> the whole time.","On the light bar, touch the bare pad."])+G(P.map((v)=>[v]),"A24")+ft("<b>00.0 to 03.0</b> means connected.")+qp("Tip too thick for the plug? Put a needle or a cut-off resistor leg in, and touch that."),V,[{k:"minus7",n:"GND wires",g:Wi,all:0,set:a+" Black tip on <b>A24</b>.",scene:V,items:P.map((v)=>R(v,"A24","GND"))}]),Qe("The plus wires",We([a,l,"Screen, microphone and knob: black tip on <b>A11</b>.","Amplifier and light bar: black tip on <b>A1</b>."])+G(k)+wt("Screen, microphone and knob must <b>never</b> be on 5V."),Q,[{k:"plus7",n:"3V3 and 5V wires",g:Wi,all:0,set:a,scene:Q,items:k.map(([v,$e,Ne])=>R(v,$e,Ne))}]);let K=(v)=>Jt(["Pin","ESP32-S3","Colour"],v.map(($e)=>[$e[2],f($e),Vn[$e[4]]])),W=(v)=>En(v).filter(($e)=>!vo($e[3])&&$e[5]!="own"),ee=W("screen"),ye=S(["screen"],ee.map(p),u);Qe("The screen wires",We([a,l,c,"Work from top to bottom, so you forget none."])+K(ee)+ft("<b>00.0 to 03.0</b> on all 11. SCK and T_CLK are both on 21, SDI and T_DIN both on 47."),ye,[{k:"scr7",n:"Screen, 11 wires",g:Wi,all:0,set:a,scene:ye,items:ee.map(m)}]);let B=[...W("mic"),...W("amp")],L=S(["mic","amp","speaker"],[...B.map(p),{a:"Screw +",b:"Screw -",r:"04.3",good:"03.0 to 10.0",w:["w_speaker_+","w_speaker_-"],n:"Through the speaker: + to -"}],g);Qe("The sound wires",We([a,l,c,"Last: one tip on each green screw of the amplifier. You hear a soft click."])+Jt(["Part","Pin","ESP32-S3"],B.map((v)=>[t[v[1]],v[2],f(v)]))+ft("Wires: <b>00.0 to 03.0</b>. Speaker: <b>03.0 to 10.0</b>."),L,[{k:"snd7",n:"Microphone, amplifier, speaker",g:Wi,all:0,set:a,scene:L,items:[...B.map(m),Ge("Screw +","green connector","Screw -","green connector",[["03.0 to 10.0","g","ok"],["Only a 1","r","bad","A speaker wire has no contact. Loosen the screw, push the bare wire in deeper, and turn it tight."],["Below 02.0","r","bad","The 2 bare speaker wires touch each other. Take them out, twist them, and put them back apart."]],{nm:"The speaker"})]}]);let[J,O,H,j]=w("knob:CLK","knob:DT","knob:SW","led:DIN"),se=[0,1,0,1,0,0,1,0],ue=(v,$e,Ne)=>[{a:"ESP "+$e,b:"A24",r:"1",good:"only a 1, or above 50",w:[`w_${v}_A`,`w_${v}_B`],n:`${e[v]}, not pressed`},{a:"ESP "+$e,b:"A24",r:"00.8",good:"00.0 to 03.0",w:[`w_${v}_A`,`w_${v}_B`],n:`${e[v]}, hold it down`}],pe=S(["red","blue","knob","led"],[...ue("red",38),...ue("blue",17),p(J),p(O),{a:"ESP 8",b:"A24",r:"00.8",good:"00.0 to 03.0",w:["w_knob_SW","w_knob_GND"],n:"Push the knob down and hold it"},{a:"DIN pad",b:"ESP 18",r:"470",good:"440 to 500",d:Gn+1,w:[s(j)],n:"Dial 2000: light bar DIN to ESP32-S3 pin 18"}],{view:[280,176,-14,4],spot:[-100,De,10],rest:[[-56,De+3,36],[-56,De+3,46]]},{before:(v)=>{let $e=Math.floor((v-Wt)/Mt),Ne=v-Wt-$e*Mt;for(let[Tt,me]of[["red",1],["blue",3]])oe[Tt].position.y=$e==me?-1.6*Ce(Ne,0.2,0.7):0;oe.knob.position.y=$e==6?-1.2*Ce(Ne,0.2,0.7):0}}),de=(v,$e,Ne)=>[Ge(String($e),"silver dot on the ESP32-S3","A24","GND row",[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",`The 2 wires of the ${v} button touch each other, or the button hangs. Look at the 2 legs.`]],{nm:`${v=="red"?"Red":"Blue"}, not pressed`,more:"Do not touch the button."}),Ge(String($e),"silver dot on the ESP32-S3","A24","GND row",ei(`Hold the ${v} button down fully. Still a 1? White wire on <b>${Ne[0]}</b>, brown wire on <b>${Ne[1]}</b>. Both right? Heat the 2 legs of the button again.`,0,"Press the button harder. The same? Heat the 2 legs again."),{nm:`${v=="red"?"Red":"Blue"}, pressed`,more:`<b>Hold the ${v} button down</b> while you measure.`})];Qe("Buttons, knob and light",We([a,"Buttons: tips on the ESP32-S3 dot and <b>A24</b>. First not pressed, then <b>hold it down</b>.","Knob: CLK and DT at the plug. For SW, push the knob down and hold it.","Light bar: dial on <b>2000 Ω</b>, because the resistor is in this wire."])+Jt(["Test","Tips","Good"],[["Red button","38 and A24","1, pressed 00.0 to 03.0"],["Blue button","17 and A24","1, pressed 00.0 to 03.0"],["Knob CLK","plug and 1","00.0 to 03.0"],["Knob DT","plug and 2","00.0 to 03.0"],["Knob pushed","8 and A24","00.0 to 03.0"],["Light bar, dial 2000","DIN pad and 18","440 to 500"]]),pe,[{k:"ctl7",n:"Buttons, knob, light bar",g:Wi,all:0,set:a,scene:pe,items:[...de("red",38,["D14","A21"]),...de("blue",17,["R14","A22"]),m(J),m(O,1),Ge("8","silver dot on the ESP32-S3","A24","GND row",ei("Push the knob down harder. Still a 1? SW must be on <b>R12</b>, GND on <b>A18</b>.",0,"Push the knob down harder and hold it."),{nm:"Knob, pushed down",more:"<b>Push the knob down</b> and hold it while you measure."}),Ge("DIN","light bar, bare pad","18","silver dot on the ESP32-S3",[["440 to 500","g","ok"],["300 to 360, with a 330 ohm one","g","ok"],["Only a 1","r","bad","Is the dial on <b>2000 Ω</b>? Then the purple wire must be on <b>R13</b>. Right pin? Heat both ends of the resistor again."],["Below 100","r","bad","Solder or a leg jumps over the resistor. Make the resistor free again."]],{nm:"Light bar DIN to pin 18",more:"Dial on <b>2000 Ω</b> for this one."})]}]);let Pe=[...hn,...Rn,...i.filter((v)=>oe["stub_"+v]).map((v)=>"stub_"+v)],Ve=5.6,Ke={on:[...Pe,"esp",...Uo],far:1,view:Ws,lab:[],...Xt([{a:"Tab 1",b:"A24",r:"5.06",good:"4.75 to 5.25 V",n:"Switch O: plus and minus are right"},{a:"A1",b:"A24",r:"5.04",good:"4.70 to 5.25 V",n:"Switch I: 5V row and GND"},{a:"A11",b:"A24",r:"0.00",good:"0.00 to 0.30 V",n:"No 5V on the 3V3 row"}],{...ni,spot:[88,De,28],rest:[[62,De+3,62],[62,De+3,72]],to:on,from:Gn,lead:Ve,before:(v)=>{oe.esp.children[0].position.set(An[0],An[1]+60*Ce(v,0.3,1.8),An[2]),oe.esp.visible=v<1.9,oe.press.visible=!1,pi(Ce(v,2.6,3.8)),Ao(v,Ve+Mt+0.7,1),Ln(v>Ve+Mt+0.7)}})},{zoom:_t,say:Ct}=Ke;Ke.zoom=(v)=>v<Ve?[]:_t(v),Ke.say=(v)=>v<2.2?[["Lift the ESP32-S3 straight up, out of the board",2,22,-48]]:v<Ve?[["Charger cable in, the switch stays on O",2,22,-48]]:Ct(v);let Ue=["A minus sign","<b>Pull the cable out now.</b> Do not press I. Plus and minus are swapped. Send me a photo of the USB-C socket and the switch from above."];Qe("First power, without the ESP32-S3",We([`Switch on ${ht}. <b>Lift the ESP32-S3 out</b>: straight up, a little left, a little right. Put it on something dry.`,Pi,`Charger cable <b>in</b>. The switch stays on ${ht}. Measure Tab 1.`,`Good? Press ${Sn}. Measure A1, then A11.`,`Press ${ht} and <b>pull the cable out</b>.`])+Jt(["Switch","Tips","Good"],[["O","Tab 1 and A24","4.75 to 5.25 V"],["I","A1 and A24","4.70 to 5.25 V"],["I","A11 and A24","0.00 to 0.30 V"]])+wt("With power on, touch <b>only</b> these places. A tip that slips between 2 plugs can break a part."),Ke,[{k:"first7",n:"Power without the ESP32-S3",g:ds,all:1,set:`The ESP32-S3 is <b>out</b> of the board. All other plugs stay in. ${Pi}`,scene:Ke,items:[Ge("Tab 1","switch, wire from the USB-C socket","A24","GND row, free pin",[...Yi("4.75 to 5.25",Ue),["0","r","bad","Is the cable in, and the charger in the wall? Then touch the <b>other</b> tab. About 5 there? Good, that one is Tab 1."],["The black tube covers the tab","","bad","Pull the cable out. Pull the 2 <b>red</b> plugs off <b>A2</b> and <b>A5</b>, so no part gets power. Cable in, press I, and measure A1 and A24. No minus sign, 4.75 to 5.25? Press O, cable out, put both red plugs back, and choose the first answer here."]],{nm:"Tab 1, switch O",more:`Cable in, switch still on ${ht}.`}),Ge("A1","5V row, free pin","A24","GND row, free pin",ml("4.70"),{nm:"A1, switch I",more:`Now press ${Sn}.`}),Ge("A11","3V3 row, free pin","A24","GND row, free pin",Yi("0.00 to 0.30",["More than 0.5",cn+"<b>5V reaches the 3V3 row.</b> Do not put in the ESP32-S3. Look for an orange wire on A1 to A6, and for solder across A7 under the board."]),{nm:"A11, still switch I",more:`Without the ESP32-S3 there is no 3.3V, so this must be 0. Good? Press ${ht} and pull the cable out.`})]}]);let it=(()=>{let v=oe.amp.children[0];return v.updateMatrix(),Kt([1.4,0.8,0.4]).applyMatrix4(v.matrix)})(),St=7.2,Nt={on:[...r(["amp"]),...Uo,"finger"],far:1,view:[262,160,14,-14],lab:[],...Xt([{a:"A1",b:"A24",r:"4.98",good:"4.70 to 5.25 V"},{a:"A11",b:"A24",r:"3.30",good:"3.20 to 3.40 V"},{a:"finger",b:"A24",r:"",good:"",n:"Metal box: cool, or a little warm",free:1},{a:"finger",b:"A24",r:"",good:"",n:"Amplifier: cool, or a little warm",free:1}],{...ni,spot:[88,De,28],rest:[[62,De+3,62],[62,De+3,72]],to:on,from:on,lead:St,before:(v)=>{oe.esp.children[0].position.set(An[0],An[1]+50*(1-Ce(v,0.3,1.8)),An[2]),oe.press.visible=!1,pi(Ce(v,3,4.2)),Ao(v,5.6,1),Ln(v>5.6),qi(v>5.7);let Ne=v-St-2*Mt,Tt=Ne-Mt,me=Tt>0,Pt=me?Tt:Ne,Ze=me?it.toArray():No;oe.finger.visible=Ne>0,oe.finger.position.set(Ze[0],Ze[1]+2.2+26*(1-Ce(Pt,0.1,0.9)),Ze[2]+14*(1-Ce(Pt,0.1,0.9)))}})},{zoom:qt,say:un}=Nt;Nt.zoom=(v)=>v<St?[]:qt(v),Nt.say=(v)=>v<2.6?[["ESP32-S3 in: USB ports on the left, all 44 pins in",2,22,-48]]:v<4.6?[["Charger cable in, switch on O",2,22,-48]]:v<St?[["Now press I",2,22,-48]]:un(v),Qe("Power with everything",We([`Switch on ${ht}, cable <b>out</b>. Put the <b>ESP32-S3 back</b>: USB ports on the left, all 44 pins in the holes, push it down evenly.`,`Charger cable <b>in</b>, then press ${Sn}. A small red light turns on.`,"Measure A1 and A11.","Wait 1 minute. Then feel the metal box and the amplifier.",`Press ${ht} and <b>pull the cable out</b>.`])+Jt(["Tips","Good"],[["A1 and A24","4.70 to 5.25 V"],["A11 and A24","3.20 to 3.40 V"],["Finger on 2 chips","cool, or a little warm"]])+ft("The screen can stay <b>dark or white</b>. There is no program yet.")+wt(`Too hot to touch, or a smell? Press ${ht} and pull the cable out at once.`),Nt,[{k:"last7",n:"Power with the ESP32-S3",g:ds,all:1,set:`The ESP32-S3 is in, the Mac cable is <b>out</b>. ${Pi}`,scene:Nt,items:[Ge("A1","5V row, free pin","A24","GND row, free pin",ml("4.70"),{more:`Charger cable in, then press ${Sn}.`}),Ge("A11","3V3 row, free pin","A24","GND row, free pin",Zp),Ge("ESP32-S3","the metal box on top","Finger","2 seconds",gl,{lab:["Touch","With"],nm:"ESP32-S3 stays cool",ask:"How does the metal box feel after 1 minute?"}),Ge("Amplifier","the small black chip","Finger","2 seconds",gl,{lab:["Touch","With"],nm:"Amplifier stays cool",ask:"How does the amplifier feel?",more:`Good? Press ${ht} and pull the cable out.`})]}]),Qe("Ready for the program",We([`Switch on ${ht}, charger cable <b>out</b>.`,"Put the cable from your <b>Mac</b> in the ESP32-S3.",'Tell me: <b>"all tests are good"</b>. Then I send the test program.'])+Jt(["The multimeter showed","The program shows next"],[["Every wire is on the right pin","Picture and touch"],["Nothing is joined","The microphone hears you"],["5V and 3.3V are right","The speaker plays"],["Buttons and knob make contact","The 8 lights work"]])+wt(bl),{on:[...E,"mac"],far:1,view:[286,176,-6,-14],lab:A,say:(v)=>[[v<1.8?"Mac cable into the ESP32-S3":"Ready for the program",0,40,60]],play:{d:3.4,f:(v)=>{Ln(!1),Nr(Ce(v,0.5,1.6)),qi(v>1.7)}}})};({2:Qy,3:tv,4:nv,5:iv,7:rv})[ln]();var Qp=[...Io,...ou];for(let e of Qp){if(!e.play||e.loose)continue;let t=e.play.f,n=e.say,i={};e.play.f=(s)=>{Gp(),t(s),i={...ms}},e.say=(s)=>{let r=(n?.(s)||[]).map((o,a)=>a||o[4]?o:[...o.slice(0,4),"cpt"]);if(e.on.includes("sw")&&i.sw!=null&&e.on.some((o)=>o=="dmm"||o=="chg"))r.push([i.sw?"Switch: I (ON)":"Switch: O (OFF)",wo[0],De+2,80,i.sw?"swn":"swf"]);if(e.on.includes("chg")&&i.cable!=null)r.push([i.cable?"Cable in":"Cable out",-104,De+2,84,i.cable?"swn":"swf"]);if(e.on.includes("mac")&&i.mac!=null)r.push([i.mac?"Mac cable in":"Mac cable",-64,De+6,e.on.includes("espU")?14:22,i.mac?"swn":"swf"]);return r}}var ov=mp({G:Xh,P:oe,loose:yl,tags:jp,STEPS:Qp,area:210,matSize:[460,280],onPlay:(e,t)=>dispatchEvent(new CustomEvent("guide",{detail:[e,t]}))}),av=$p.map(([e,t,n])=>({k:e.k,n:e.n,g:e.g,step:t,s:n(),set:e.set,items:e.items,all:e.all??e.g!=Yp,fix:e.fix,fin:e.fin,end:e.end}));window.B1=Object.assign(Cp(ov),{X:Io.map((e)=>[e.h,e.t]),fault:wp,LEAD:Wt,DM:Mt,SCENE:{},CHECKS:av,SIDE:["Top: 1 on the left, A in front","Underside: 1 on the left, A at the back"]});})();
