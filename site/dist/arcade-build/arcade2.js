(()=>{var ed="188",Wi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},td=0,Vl=1,nd=2;var zr=1,ra=2,rr=3,or=0,on=1,ei=2,ys=0,Gr=1,Wl=2,Xl=3,ql=4,id=5;var ar=100,sd=101,rd=102,od=103,ad=104,ld=200,cd=201,hd=202,ud=203,dd=204,fd=205,pd=206,md=207,gd=208,_d=209,xd=210,bd=211,yd=212,vd=213,Sd=214,Md=0,wd=1,Td=2,Yl=3,Ad=4,Ed=5,Rd=6,Cd=7,Pd=0,Id=1,Dd=2,di=0,$l=1,Zl=2,Jl=3,Hr=4,Kl=5,jl=6,Ql=7;var vs=301,qi=302,Vr=303,Wr=304,Ld=1000,oa=1001,Nd=1002,En=1003,aa=1004;var ec=1005;var On=1006,Ud=1007;var lr=1008;var ti=1009,Fd=1010,Od=1011,Xr=1012,tc=1013,Yi=1014,fi=1015,pi=1016,nc=1017,ic=1018,Ss=1020,Bd=35902,kd=35899,zd=1021,Gd=1022,Pi=1023,Ms=1026,Ii=1027,Hd=1028,sc=1029,ws=1030,rc=1031;var oc=1033,la=33776,ca=33777,ha=33778,ua=33779,ac=35840,lc=35841,cc=35842,hc=35843,uc=36196,dc=37492,fc=37496,pc=37488,mc=37489,da=37490,gc=37491,_c=37808,xc=37809,bc=37810,yc=37811,vc=37812,Sc=37813,Mc=37814,wc=37815,Tc=37816,Ac=37817,Ec=37818,Rc=37819,Cc=37820,Pc=37821,Ic=36492,Dc=36494,Lc=36495,Nc=36283,Uc=36284,fa=36285,Fc=36286;var Oc=0,Vd=1,Ts="",qr="srgb",Bc="srgb-linear",kc="linear",At="srgb";var Wd=512,Xd=513,qd=514,zc=515,Yd=516,$d=517,Gc=518,Hc=519;var Vc="300 es",Wc=2000;function em(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var tm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")tm.Float16Array=Float16Array;function nm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function nr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Zd(){let e=nr("canvas");return e.style.display="block",e}var vu={},ir=null;function Xc(...e){let t="THREE."+e.shift();if(ir)ir("log",t,...e);else console.log(t,...e)}function Jd(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ge(...e){e=Jd(e);let t="THREE."+e.shift();if(ir)ir("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function He(...e){e=Jd(e);let t="THREE."+e.shift();if(ir)ir("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function hi(...e){let t=e.join(" ");if(t in vu)return;vu[t]=!0,Ge(...e)}function Kd(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var jd={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class mi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Su=1234567,Fr=Math.PI/180,sr=180/Math.PI;function cr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[n&63|128]+nn[n>>8&255]+"-"+nn[n>>16&255]+nn[n>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function et(e,t,n){return Math.max(t,Math.min(n,e))}function qc(e,t){return(e%t+t)%t}function im(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function sm(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Or(e,t,n){return(1-n)*e+n*t}function rm(e,t,n,i){return Or(e,t,1-Math.exp(-n*i))}function om(e,t=1){return t-Math.abs(qc(e,t*2)-t)}function am(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function lm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function cm(e,t){return e+Math.floor(Math.random()*(t-e+1))}function hm(e,t){return e+Math.random()*(t-e)}function um(e){return e*(0.5-Math.random())}function dm(e){if(e!==void 0)Su=e;let t=Su+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fm(e){return e*Fr}function pm(e){return e*sr}function mm(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function gm(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Yr(e){return Math.pow(2,Math.floor(Math.log2(e)))}function _m(e,t,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),g=r((i-t)/2),_=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*f,l*u,a*c);break;case"YZY":e.set(l*u,a*h,l*f,a*c);break;case"ZXZ":e.set(l*f,l*u,a*h,a*c);break;case"XZX":e.set(a*h,l*_,l*g,a*c);break;case"YXY":e.set(l*g,a*h,l*_,a*c);break;case"ZYZ":e.set(l*_,l*g,a*h,a*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yc(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Yc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function ef(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Yc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var $c={DEG2RAD:Fr,RAD2DEG:sr,generateUUID:cr,clamp:et,euclideanModulo:qc,mapLinear:im,inverseLerp:sm,lerp:Or,damp:rm,pingpong:om,smoothstep:am,smootherstep:lm,randInt:cm,randFloat:hm,randFloatSpread:um,seededRandom:dm,degToRad:fm,radToDeg:pm,isPowerOfTwo:mm,ceilPowerOfTwo:gm,floorPowerOfTwo:Yr,setQuaternionFromProperEuler:_m,normalize:ef,denormalize:Qd};class Ee{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],f=s[r+0],u=s[r+1],g=s[r+2],_=s[r+3];if(h!==_||a!==f||l!==u||c!==g){let v=a*f+l*u+c*g+h*_;if(v<0)f=-f,u=-u,g=-g,_=-_,v=-v;let p=1-o;if(v<0.9995){let m=Math.acos(v),M=Math.sin(m);p=Math.sin(p*m)/M,o=Math.sin(o*m)/M,a=a*p+f*o,l=l*p+u*o,c=c*p+g*o,h=h*p+_*o}else{a=a*p+f*o,l=l*p+u*o,c=c*p+g*o,h=h*p+_*o;let m=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=m,l*=m,c*=m,h*=m}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],f=s[r+1],u=s[r+2],g=s[r+3];return e[t]=o*g+c*h+a*u-l*f,e[t+1]=a*g+c*f+l*h-o*u,e[t+2]=l*g+c*u+o*f-a*h,e[t+3]=c*g-o*h-a*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),f=a(n/2),u=a(i/2),g=a(s/2);switch(r){case"XYZ":this._x=f*c*h+l*u*g,this._y=l*u*h-f*c*g,this._z=l*c*g+f*u*h,this._w=l*c*h-f*u*g;break;case"YXZ":this._x=f*c*h+l*u*g,this._y=l*u*h-f*c*g,this._z=l*c*g-f*u*h,this._w=l*c*h+f*u*g;break;case"ZXY":this._x=f*c*h-l*u*g,this._y=l*u*h+f*c*g,this._z=l*c*g+f*u*h,this._w=l*c*h-f*u*g;break;case"ZYX":this._x=f*c*h-l*u*g,this._y=l*u*h+f*c*g,this._z=l*c*g-f*u*h,this._w=l*c*h+f*u*g;break;case"YZX":this._x=f*c*h+l*u*g,this._y=l*u*h+f*c*g,this._z=l*c*g-f*u*h,this._w=l*c*h-f*u*g;break;case"XZY":this._x=f*c*h-l*u*g,this._y=l*u*h-f*c*g,this._z=l*c*g+f*u*h,this._w=l*c*h+f*u*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],f=n+o+h;if(f>0){let u=0.5/Math.sqrt(f+1);this._w=0.25/u,this._x=(c-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(c-a)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:a,_z:l,_w:c}=t;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,o=this.dot(e);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-t;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=e,l=2*(r*i-o*n),c=2*(o*t-s*i),h=2*(s*n-r*t);return this.x=t+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:a}=t;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var xl=new D,Mu=new fn;class $e{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],f=n[2],u=n[5],g=n[8],_=i[0],v=i[3],p=i[6],m=i[1],M=i[4],T=i[7],S=i[2],w=i[5],A=i[8];return s[0]=r*_+o*m+a*S,s[3]=r*v+o*M+a*w,s[6]=r*p+o*T+a*A,s[1]=l*_+c*m+h*S,s[4]=l*v+c*M+h*w,s[7]=l*p+c*T+h*A,s[2]=f*_+u*m+g*S,s[5]=f*v+u*M+g*w,s[8]=f*p+u*T+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*r-o*l,f=o*a-c*s,u=l*s-r*a,g=t*h+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(i*l-c*n)*_,e[2]=(o*n-i*r)*_,e[3]=f*_,e[4]=(c*t-i*a)*_,e[5]=(i*s-o*t)*_,e[6]=u*_,e[7]=(n*a-l*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bl.makeScale(e,t)),this}rotate(e){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var bl=new $e,wu=new $e().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Tu=new $e().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function xm(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ut=xm();function Ci(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function tr(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var zs;class Zc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(zs===void 0)zs=nr("canvas");zs.width=e.width,zs.height=e.height;let i=zs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ci(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Ci(t[n]/255)*255);else t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var bm=0;class $r{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(yl(i[r].image));else s.push(yl(i[r]))}else s=yl(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function yl(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Zc.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Ge("Texture: Unable to serialize Texture."),{}}var ym=0,vl=new D;class Jt extends mi{constructor(e=Jt.DEFAULT_IMAGE,t=Jt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=Jt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=cr(),this.name="",this.source=new $r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=300;Jt.DEFAULT_ANISOTROPY=1;class Nt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,o=0.1,a=e.elements,l=a[0],c=a[4],h=a[8],f=a[1],u=a[5],g=a[9],_=a[2],v=a[6],p=a[10];if(Math.abs(c-f)<0.01&&Math.abs(h-_)<0.01&&Math.abs(g-v)<0.01){if(Math.abs(c+f)<0.1&&Math.abs(h+_)<0.1&&Math.abs(g+v)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,T=(u+1)/2,S=(p+1)/2,w=(c+f)/4,A=(h+_)/4,d=(g+v)/4;if(M>T&&M>S)if(M<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(M),i=w/n,s=A/n;else if(T>S)if(T<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(T),n=w/i,s=d/i;else if(S<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(S),n=A/s,i=d/s;return this.set(n,i,s,t),this}let m=Math.sqrt((v-g)*(v-g)+(h-_)*(h-_)+(f-c)*(f-c));if(Math.abs(m)<0.001)m=1;return this.x=(v-g)/m,this.y=(h-_)/m,this.z=(f-c)/m,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jc extends mi{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Jt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=e,a.height=t,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new $r(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends Jc{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class pa extends Jt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kc extends Jt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class yt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,o,a,l,c,h,f,u,g,_,v){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l,c,h,f,u,g,_,v)}set(e,t,n,i,s,r,o,a,l,c,h,f,u,g,_,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=c,p[10]=h,p[14]=f,p[3]=u,p[7]=g,p[11]=_,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Gs.setFromMatrixColumn(e,0).length(),s=1/Gs.setFromMatrixColumn(e,1).length(),r=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=r*c,u=r*h,g=o*c,_=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=u+g*l,t[5]=f-_*l,t[9]=-o*a,t[2]=_-f*l,t[6]=g+u*l,t[10]=r*a}else if(e.order==="YXZ"){let f=a*c,u=a*h,g=l*c,_=l*h;t[0]=f+_*o,t[4]=g*o-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-o,t[2]=u*o-g,t[6]=_+f*o,t[10]=r*a}else if(e.order==="ZXY"){let f=a*c,u=a*h,g=l*c,_=l*h;t[0]=f-_*o,t[4]=-r*h,t[8]=g+u*o,t[1]=u+g*o,t[5]=r*c,t[9]=_-f*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let f=r*c,u=r*h,g=o*c,_=o*h;t[0]=a*c,t[4]=g*l-u,t[8]=f*l+_,t[1]=a*h,t[5]=_*l+f,t[9]=u*l-g,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let f=r*a,u=r*l,g=o*a,_=o*l;t[0]=a*c,t[4]=_-f*h,t[8]=g*h+u,t[1]=h,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=u*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=r*a,u=r*l,g=o*a,_=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=f*h+_,t[5]=r*c,t[9]=u*h-g,t[2]=g*h-u,t[6]=o*c,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vm,e,Sm)}lookAt(e,t,n){let i=this.elements;if(Tn.subVectors(e,t),Tn.lengthSq()===0)Tn.z=1;if(Tn.normalize(),zi.crossVectors(n,Tn),zi.lengthSq()===0){if(Math.abs(n.z)===1)Tn.x+=0.0001;else Tn.z+=0.0001;Tn.normalize(),zi.crossVectors(n,Tn)}return zi.normalize(),Io.crossVectors(Tn,zi),i[0]=zi.x,i[4]=Io.x,i[8]=Tn.x,i[1]=zi.y,i[5]=Io.y,i[9]=Tn.y,i[2]=zi.z,i[6]=Io.z,i[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],f=n[9],u=n[13],g=n[2],_=n[6],v=n[10],p=n[14],m=n[3],M=n[7],T=n[11],S=n[15],w=i[0],A=i[4],d=i[8],x=i[12],E=i[1],I=i[5],P=i[9],H=i[13],O=i[2],z=i[6],Z=i[10],B=i[14],N=i[3],V=i[7],G=i[11],j=i[15];return s[0]=r*w+o*E+a*O+l*N,s[4]=r*A+o*I+a*z+l*V,s[8]=r*d+o*P+a*Z+l*G,s[12]=r*x+o*H+a*B+l*j,s[1]=c*w+h*E+f*O+u*N,s[5]=c*A+h*I+f*z+u*V,s[9]=c*d+h*P+f*Z+u*G,s[13]=c*x+h*H+f*B+u*j,s[2]=g*w+_*E+v*O+p*N,s[6]=g*A+_*I+v*z+p*V,s[10]=g*d+_*P+v*Z+p*G,s[14]=g*x+_*H+v*B+p*j,s[3]=m*w+M*E+T*O+S*N,s[7]=m*A+M*I+T*z+S*V,s[11]=m*d+M*P+T*Z+S*G,s[15]=m*x+M*H+T*B+S*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],f=e[10],u=e[14],g=e[3],_=e[7],v=e[11],p=e[15],m=a*u-l*f,M=o*u-l*h,T=o*f-a*h,S=r*u-l*c,w=r*f-a*c,A=r*h-o*c;return t*(_*m-v*M+p*T)-n*(g*m-v*S+p*w)+i*(g*M-_*S+p*A)-s*(g*T-_*w+v*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],a=e[2],l=e[6],c=e[10];return t*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],f=e[10],u=e[11],g=e[12],_=e[13],v=e[14],p=e[15],m=t*o-n*r,M=t*a-i*r,T=t*l-s*r,S=n*a-i*o,w=n*l-s*o,A=i*l-s*a,d=c*_-h*g,x=c*v-f*g,E=c*p-u*g,I=h*v-f*_,P=h*p-u*_,H=f*p-u*v,O=m*H-M*P+T*I+S*E-w*x+A*d;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return e[0]=(o*H-a*P+l*I)*z,e[1]=(i*P-n*H-s*I)*z,e[2]=(_*A-v*w+p*S)*z,e[3]=(f*w-h*A-u*S)*z,e[4]=(a*E-r*H-l*x)*z,e[5]=(t*H-i*E+s*x)*z,e[6]=(v*T-g*A-p*M)*z,e[7]=(c*A-f*T+u*M)*z,e[8]=(r*P-o*E+l*d)*z,e[9]=(n*E-t*P-s*d)*z,e[10]=(g*w-_*T+p*m)*z,e[11]=(h*T-c*w-u*m)*z,e[12]=(o*x-r*I-a*d)*z,e[13]=(t*I-n*x+i*d)*z,e[14]=(_*M-g*S-v*m)*z,e[15]=(c*S-h*M+f*m)*z,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:a}=e,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=t,l=s+s,c=r+r,h=o+o,f=s*l,u=s*c,g=s*h,_=r*c,v=r*h,p=o*h,m=a*l,M=a*c,T=a*h,{x:S,y:w,z:A}=n;return i[0]=(1-(_+p))*S,i[1]=(u+T)*S,i[2]=(g-M)*S,i[3]=0,i[4]=(u-T)*w,i[5]=(1-(f+p))*w,i[6]=(v+m)*w,i[7]=0,i[8]=(g+M)*A,i[9]=(v-m)*A,i[10]=(1-(f+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Gs.set(i[0],i[1],i[2]).length(),o=Gs.set(i[4],i[5],i[6]).length(),a=Gs.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Jn.copy(this);let l=1/r,c=1/o,h=1/a;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=c,Jn.elements[5]*=c,Jn.elements[6]*=c,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,t.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i),g,_;if(a)g=s/(r-s),_=r*s/(r-s);else if(o===2000)g=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===2001)g=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),u=-(n+i)/(n-i),g,_;if(a)g=1/(r-s),_=r/(r-s);else if(o===2000)g=-2/(r-s),_=-(r+s)/(r-s);else if(o===2001)g=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Gs=new D,Jn=new yt,vm=new D(0,0,0),Sm=new D(1,1,1),zi=new D,Io=new D,Tn=new D,Au=new yt,Eu=new fn;class Fn{constructor(e=0,t=0,n=0,i=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],f=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(et(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-et(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,u),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(et(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(f,u),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(et(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,u);break;case"XZY":if(this._z=Math.asin(-et(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class ma{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Mm=0,Ru=new D,Hs=new fn,Mi=new yt,Do=new D,Pr=new D,wm=new D,Tm=new fn,Cu=new D(1,0,0),Pu=new D(0,1,0),Iu=new D(0,0,1),Du={type:"added"},Am={type:"removed"},Vs={type:"childadded",child:null},Sl={type:"childremoved",child:null},Ml=!0,wl=!0;class dn extends mi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();let e=new D,t=new Fn,n=new fn,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yt},normalMatrix:{value:new $e}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Ml,this.matrixWorldAutoUpdate=wl,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Iu,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Do.copy(e);else Do.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Mi.lookAt(Pr,Do,this.up);else Mi.lookAt(Do,Pr,this.up);if(this.quaternion.setFromRotationMatrix(Mi),i)Mi.extractRotation(i.matrixWorld),Hs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Hs.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return He("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Du),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null;else He("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Am),Sl.child=e,this.dispatchEvent(Sl),Sl.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld);return e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Du),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),f=r(e.skeletons),u=r(e.animations),g=r(e.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(f.length>0)n.skeletons=f;if(u.length>0)n.animations=u;if(g.length>0)n.nodes=g}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ml}static set DEFAULT_MATRIX_AUTO_UPDATE(e){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ml=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wl=e}}dn.DEFAULT_UP=new D(0,1,0);class Ve extends dn{constructor(){super();this.isGroup=!0,this.type="Group"}}var Em={type:"move"};class Zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let _ of e.hand.values()){let v=t.getJointPose(_,n),p=this._getHandJoint(l,_);if(v!==null)p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius;p.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=c.position.distanceTo(h.position),u=0.02,g=0.005;if(l.inputState.pinching&&f>u+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&f<=u-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Em)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Tl(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=qc(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Tl(r,s,e+0.3333333333333333),this.g=Tl(r,s,e),this.b=Tl(r,s,e-0.3333333333333333)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Ge("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=tf[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Ge("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ut.workingToColorSpace(sn.copy(this),e),Math.round(et(sn.r*255,0,255))*65536+Math.round(et(sn.g*255,0,255))*256+Math.round(et(sn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(sn.copy(this),t);let{r:n,g:i,b:s}=sn,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=0.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e="srgb"){ut.workingToColorSpace(sn.copy(this),e);let{r:t,g:n,b:i}=sn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Kn),e.getHSL(ps),Kn.s===0)Kn.h=ps.h;if(ps.s===0)ps.h=Kn.h;let n=Or(Kn.h,ps.h,t),i=Or(Kn.s,ps.s,t),s=Or(Kn.l,ps.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var sn=new nt;nt.NAMES=tf;class hr extends dn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var jn=new D,wi=new D,Al=new D,Ti=new D,Ws=new D,Xs=new D,Lu=new D,El=new D,Rl=new D,Cl=new D,Pl=new Nt,Il=new Nt,Dl=new Nt;class Ri{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),jn.subVectors(e,t),i.cross(jn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){jn.subVectors(i,t),wi.subVectors(n,t),Al.subVectors(e,t);let r=jn.dot(jn),o=jn.dot(wi),a=jn.dot(Al),l=wi.dot(wi),c=wi.dot(Al),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,u=(l*a-o*c)*f,g=(r*c-o*a)*f;return s.set(1-u-g,g,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Ti)===null)return!1;return Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,i,s,r,o,a){if(this.getBarycoord(e,t,n,i,Ti)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Ti.x),a.addScaledVector(r,Ti.y),a.addScaledVector(o,Ti.z),a}static getInterpolatedAttribute(e,t,n,i,s,r){return Pl.setScalar(0),Il.setScalar(0),Dl.setScalar(0),Pl.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,n),Dl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Pl,s.x),r.addScaledVector(Il,s.y),r.addScaledVector(Dl,s.z),r}static isFrontFacing(e,t,n,i){return jn.subVectors(n,t),wi.subVectors(e,t),jn.cross(wi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),jn.cross(wi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Ri.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;Ws.subVectors(i,n),Xs.subVectors(s,n),El.subVectors(e,n);let a=Ws.dot(El),l=Xs.dot(El);if(a<=0&&l<=0)return t.copy(n);Rl.subVectors(e,i);let c=Ws.dot(Rl),h=Xs.dot(Rl);if(c>=0&&h<=c)return t.copy(i);let f=a*h-c*l;if(f<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),t.copy(n).addScaledVector(Ws,r);Cl.subVectors(e,s);let u=Ws.dot(Cl),g=Xs.dot(Cl);if(g>=0&&u<=g)return t.copy(s);let _=u*l-a*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Xs,o);let v=c*g-u*h;if(v<=0&&h-c>=0&&u-g>=0)return Lu.subVectors(s,i),o=(h-c)/(h-c+(u-g)),t.copy(i).addScaledVector(Lu,o);let p=1/(v+_+f);return r=_*p,o=f*p,t.copy(n).addScaledVector(Ws,r).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Di{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,Qn);else Qn.fromBufferAttribute(s,r);Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Lo.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Lo.copy(n.boundingBox)}Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Ir),No.subVectors(this.max,Ir),qs.subVectors(e.a,Ir),Ys.subVectors(e.b,Ir),$s.subVectors(e.c,Ir),!Ll(Rm,qs,Ys,$s,No))return!1;Gi.subVectors(Ys,qs),Hi.subVectors($s,Ys),ms.subVectors(qs,$s);let t=[0,-Gi.z,Gi.y,0,-Hi.z,Hi.y,0,-ms.z,ms.y,Gi.z,0,-Gi.x,Hi.z,0,-Hi.x,ms.z,0,-ms.x,-Gi.y,Gi.x,0,-Hi.y,Hi.x,0,-ms.y,ms.x,0];if(!Ll(t,qs,Ys,$s,No))return!1;return Uo.crossVectors(Gi,Hi),t=[Uo.x,Uo.y,Uo.z],Ll(t,qs,Ys,$s,No)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Qn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Ai=[new D,new D,new D,new D,new D,new D,new D,new D],Qn=new D,Lo=new Di,qs=new D,Ys=new D,$s=new D,Gi=new D,Hi=new D,ms=new D,Ir=new D,No=new D,Uo=new D,gs=new D,Rm=[1,0,0,0,1,0,0,0,1];function Ll(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){gs.fromArray(e,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=n.dot(gs),h=i.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gt=new D,Fo=new Ee,Cm=0;class ui extends mi{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Yc(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fo.fromBufferAttribute(this,t),Fo.applyMatrix3(e),this.setXY(t,Fo.x,Fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ef(e,this.array)}}class ga extends ui{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class _a extends ui{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Pt extends ui{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Pm=new Di,Dr=new D,Nl=new D;class As{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Pm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Dr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Nl)),this.expandByPoint(Dr.copy(e.center).sub(Nl));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Im=0,Nn=new yt,Ul=new dn,Zs=new D,An=new Di,Lr=new Di,li=new D,Oo=new D,Bo=new D;class gn extends mi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((em(e))?_a:ga)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Di;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(An.setFromBufferAttribute(s),this.morphTargetsRelative)Oo.addVectors(this.boundingBox.min,An.min),Bo.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Oo),this.boundingBox.expandByPoint(Bo);else this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new As;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(Lr.setFromBufferAttribute(o),this.morphTargetsRelative)Oo.addVectors(An.min,Lr.min),Bo.addVectors(An.max,Lr.max),An.expandByPoint(Oo),An.expandByPoint(Bo);else An.expandByPoint(Lr.min),An.expandByPoint(Lr.max)}An.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)li.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(li));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(li.fromBufferAttribute(o,l),a)Zs.fromBufferAttribute(e,l),li.add(Zs);i=Math.max(i,n.distanceToSquared(li))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new ui(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let x=0;x<n.count;x++)o[x]=new D,a[x]=new D;let c=new D,h=new D,f=new D,u=new Ee,g=new Ee,_=new Ee,v=new D,p=new D;function m(x,E,I){l[x]=l[E]=l[I]=1,c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,I),u.fromBufferAttribute(s,x),g.fromBufferAttribute(s,E),_.fromBufferAttribute(s,I),h.sub(c),f.sub(c),g.sub(u),_.sub(u);let P=1/(g.x*_.y-_.x*g.y);if(!isFinite(P))return;v.copy(h).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(P),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(P),o[x].add(v),o[E].add(v),o[I].add(v),a[x].add(p),a[E].add(p),a[I].add(p)}let M=this.groups;if(M.length===0)M=[{start:0,count:e.count}];for(let x=0,E=M.length;x<E;++x){let I=M[x],{start:P,count:H}=I;for(let O=P,z=Math.min(e.count,P+H);O<z;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let T=new D,S=new D,w=new D,A=new D;function d(x){w.fromBufferAttribute(i,x),A.copy(w);let E=o[x];if(T.copy(E),T.sub(w.multiplyScalar(w.dot(E))).normalize(),T.lengthSq()===0){if(Math.abs(A.x)<0.9)T.set(1,0,0);else T.set(0,1,0);T.crossVectors(A,T).normalize()}S.crossVectors(A,E);let P=S.dot(a[x])<0?-1:1;r.setXYZW(x,T.x,T.y,T.z,P)}for(let x=0,E=n.count;x<E;++x)if(l[x])d(x);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ui(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new D,s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),_=e.getX(f+1),v=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,g),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),o.add(c),a.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)li.fromBufferAttribute(e,t),li.normalize(),e.setXYZ(t,li.x,li.y,li.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:c,normalized:h}=o,f=new l.constructor(a.length*c),u=0,g=0;for(let _=0,v=a.length;_<v;_++){if(o.isInterleavedBufferAttribute)u=a[_]*o.data.stride+o.offset;else u=a[_]*c;for(let p=0;p<c;p++)f[g++]=l[u++]}return new ui(f,c,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new gn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let f=l[c],u=e(f,n);a.push(u)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,f=l.length;h<f;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[a]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let f=0,u=h.length;f<u;f++)c.push(h[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Fl=new D,Dm=new D,Lm=new $e;class Un{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Fl.subVectors(n,t).cross(Dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Fl),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lm.getNormalMatrix(e),i=this.coplanarPoint(Fl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Nm=0;class $i extends mi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new nt().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Un().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ee().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Ei=new D,Ol=new D,ko=new D,zo=new D;class Jr{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Ol.copy(e).add(t).multiplyScalar(0.5),ko.copy(t).sub(e).normalize(),zo.copy(this.origin).sub(Ol);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(ko),o=zo.dot(this.direction),a=-zo.dot(ko),l=zo.lengthSq(),c=Math.abs(1-r*r),h,f,u,g;if(c>0)if(h=r*a-o,f=r*o-a,g=s*c,h>=0)if(f>=-g)if(f<=g){let _=1/c;h*=_,f*=_,u=h*(h+r*f+2*o)+f*(r*h+f+2*a)+l}else f=s,h=Math.max(0,-(r*f+o)),u=-h*h+f*(f+2*a)+l;else f=-s,h=Math.max(0,-(r*f+o)),u=-h*h+f*(f+2*a)+l;else if(f<=-g)h=Math.max(0,-(-r*s+o)),f=h>0?-s:Math.min(Math.max(-s,-a),s),u=-h*h+f*(f+2*a)+l;else if(f<=g)h=0,f=Math.min(Math.max(-s,-a),s),u=f*(f+2*a)+l;else h=Math.max(0,-(r*s+o)),f=h>0?s:Math.min(Math.max(-s,-a),s),u=-h*h+f*(f+2*a)+l;else f=r>0?-s:s,h=Math.max(0,-(r*f+o)),u=-h*h+f*(f+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Ol).addScaledVector(ko,f);return u}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),i=Ei.dot(Ei)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,t);return this.at(o,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;if(l>=0)n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l;else n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l;if(c>=0)s=(e.min.y-f.y)*c,r=(e.max.y-f.y)*c;else s=(e.max.y-f.y)*c,r=(e.min.y-f.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(e.min.z-f.z)*h,a=(e.max.z-f.z)*h;else o=(e.max.z-f.z)*h,a=(e.min.z-f.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=e.x-r.x,f=e.y-r.y,u=e.z-r.z,g=t.x-r.x,_=t.y-r.y,v=t.z-r.z,p=n.x-r.x,m=n.y-r.y,M=n.z-r.z,T=Math.abs(a),S=Math.abs(l),w=Math.abs(c),A,d,x,E,I,P,H,O,z,Z,B,N;if(T>=S&&T>=w)if(x=a,P=h,z=g,N=p,a>=0)A=l,d=c,E=f,I=u,H=_,O=v,Z=m,B=M;else A=c,d=l,E=u,I=f,H=v,O=_,Z=M,B=m;else if(S>=w)if(x=l,P=f,z=_,N=m,l>=0)A=c,d=a,E=u,I=h,H=v,O=g,Z=M,B=p;else A=a,d=c,E=h,I=u,H=g,O=v,Z=p,B=M;else if(x=c,P=u,z=v,N=M,c>=0)A=a,d=l,E=h,I=f,H=g,O=_,Z=p,B=m;else A=l,d=a,E=f,I=h,H=_,O=g,Z=m,B=p;if(x===0)return null;let V=A/x,G=d/x,j=1/x,be=E-V*P,U=I-G*P,L=H-V*z,J=O-G*z,ie=Z-V*N,ee=B-G*N,oe=ie*J-ee*L,he=be*ee-U*ie,Fe=L*U-J*be;if(i){if(oe<0||he<0||Fe<0)return null}else if((oe<0||he<0||Fe<0)&&(oe>0||he>0||Fe>0))return null;let Ae=oe+he+Fe;if(Ae===0)return null;let Ne=j*(oe*P+he*z+Fe*N);if(Ae>0?Ne<0:Ne>0)return null;return this.at(Ne/Ae,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Li extends $i{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Nu=new yt,_s=new Jr,Go=new As,Uu=new D,Ho=new D,Vo=new D,Wo=new D,Fu=new D,Ou=new D,Bu=new D,Xo=new Ee,qo=new Ee,Yo=new Ee,Bl=new Nt,$o=new Nt,ku=new D,Zo=new D;class Ot extends dn{constructor(e=new gn,t=new Li){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){$o.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(Bl.fromBufferAttribute(r[l],t),o)$o.addScaledVector(Bl,h);else $o.addScaledVector(Bl.sub(n),h)}n.add($o)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Go.copy(n.boundingSphere),Go.applyMatrix4(s),_s.copy(e.ray).recast(e.near),Go.containsPoint(_s.origin)===!1){if(_s.intersectSphere(Go,Uu)===null)return;if(_s.origin.distanceToSquared(Uu)>(e.far-e.near)**2)return}if(Nu.copy(s).invert(),_s.copy(e.ray).applyMatrix4(Nu),n.boundingBox!==null){if(_s.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,_s)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:f,drawRange:u}=s;if(o!==null)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){let v=f[g],p=r[v.materialIndex],m=Math.max(v.start,u.start),M=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let T=m,S=M;T<S;T+=3){let w=o.getX(T),A=o.getX(T+1),d=o.getX(T+2);if(i=Jo(this,p,e,n,l,c,h,w,A,d),i)i.faceIndex=Math.floor(T/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let v=g,p=_;v<p;v+=3){let m=o.getX(v),M=o.getX(v+1),T=o.getX(v+2);if(i=Jo(this,r,e,n,l,c,h,m,M,T),i)i.faceIndex=Math.floor(v/3),t.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){let v=f[g],p=r[v.materialIndex],m=Math.max(v.start,u.start),M=Math.min(a.count,Math.min(v.start+v.count,u.start+u.count));for(let T=m,S=M;T<S;T+=3){let w=T,A=T+1,d=T+2;if(i=Jo(this,p,e,n,l,c,h,w,A,d),i)i.faceIndex=Math.floor(T/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let v=g,p=_;v<p;v+=3){let m=v,M=v+1,T=v+2;if(i=Jo(this,r,e,n,l,c,h,m,M,T),i)i.faceIndex=Math.floor(v/3),t.push(i)}}}}function Um(e,t,n,i,s,r,o,a){let l;if(t.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,t.side===0,a);if(l===null)return null;Zo.copy(a),Zo.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Zo);if(c<n.near||c>n.far)return null;return{distance:c,point:Zo.clone(),object:e}}function Jo(e,t,n,i,s,r,o,a,l,c){e.getVertexAttribute("position",a,Ho),e.getVertexAttribute("position",l,Vo),e.getVertexAttribute("position",c,Wo);let h=Um(e,t,n,i,Ho,Vo,Wo,ku);if(h){let f=new D;if(Ri.getBarycoord(ku,Ho,Vo,Wo,f),s)e.getVertexAttribute("uv",a,Xo),e.getVertexAttribute("uv",l,qo),e.getVertexAttribute("uv",c,Yo),h.uv=new Ee().addScaledVector(Xo,f.x).addScaledVector(qo,f.y).addScaledVector(Yo,f.z);if(r)e.getVertexAttribute("uv1",a,Xo),e.getVertexAttribute("uv1",l,qo),e.getVertexAttribute("uv1",c,Yo),h.uv1=new Ee().addScaledVector(Xo,f.x).addScaledVector(qo,f.y).addScaledVector(Yo,f.z);if(o){if(e.getVertexAttribute("normal",a,Fu),e.getVertexAttribute("normal",l,Ou),e.getVertexAttribute("normal",c,Bu),h.normal=new D().addScaledVector(Fu,f.x).addScaledVector(Ou,f.y).addScaledVector(Bu,f.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a,b:l,c,normal:new D,materialIndex:0};Ri.getNormal(Ho,Vo,Wo,u.normal),h.face=u,h.barycoord=f}return h}class xa extends Jt{constructor(e=null,t=1,n=1,i,s,r,o,a,l=1003,c=1003,h,f){super(null,r,o,a,l,c,i,s,h,f);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sa extends ui{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Js=new yt,zu=new yt,Ko=[],Gu=new Di,Fm=new yt,Nr=new Ot,Ur=new As;class ba extends Ot{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new sa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fm)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Di;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Gu.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(Gu)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new As;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Ur.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),e.ray.intersectsSphere(Ur)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Js),zu.multiplyMatrices(n,Js),Nr.matrixWorld=zu,Nr.raycast(e,Ko);for(let r=0,o=Ko.length;r<o;r++){let a=Ko[r];a.instanceId=s,a.object=this,t.push(a)}Ko.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new xa(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var xs=new As,Om=new Ee(0.5,0.5),jo=new D;class bs{constructor(e=new Un,t=new Un,n=new Un,i=new Un,s=new Un,r=new Un){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],g=s[8],_=s[9],v=s[10],p=s[11],m=s[12],M=s[13],T=s[14],S=s[15];if(i[0].setComponents(l-r,u-c,p-g,S-m).normalize(),i[1].setComponents(l+r,u+c,p+g,S+m).normalize(),i[2].setComponents(l+o,u+h,p+_,S+M).normalize(),i[3].setComponents(l-o,u-h,p-_,S-M).normalize(),n)i[4].setComponents(a,f,v,T).normalize(),i[5].setComponents(l-a,u-f,p-v,S-T).normalize();else if(i[4].setComponents(l-a,u-f,p-v,S-T).normalize(),t===2000)i[5].setComponents(l+a,u+f,p+v,S+T).normalize();else if(t===2001)i[5].setComponents(a,f,v,T).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=Om.distanceTo(e.center);return xs.radius=0.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(jo.x=i.normal.x>0?e.max.x:e.min.x,jo.y=i.normal.y>0?e.max.y:e.min.y,jo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Hu=new yt;class ya{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Hu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new bs;n[i].setFromProjectionMatrix(Hu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new bs;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new ya().copy(this)}}class va extends Jt{constructor(e=[],t=301,n,i,s,r,o,a,l,c){super(e,t,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Sa extends Jt{constructor(e,t,n,i,s,r,o,a,l){super(e,t,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zi extends Jt{constructor(e,t,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ma extends Zi{constructor(e,t=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,o,a,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class wa extends Jt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class kn extends gn{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],f=0,u=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(h,2));function g(_,v,p,m,M,T,S,w,A,d,x){let E=T/A,I=S/d,P=T/2,H=S/2,O=w/2,z=A+1,Z=d+1,B=0,N=0,V=new D;for(let G=0;G<Z;G++){let j=G*I-H;for(let be=0;be<z;be++){let U=be*E-P;V[_]=U*m,V[v]=j*M,V[p]=O,l.push(V.x,V.y,V.z),V[_]=0,V[v]=0,V[p]=w>0?1:-1,c.push(V.x,V.y,V.z),h.push(be/A),h.push(1-G/d),B+=1}}for(let G=0;G<d;G++)for(let j=0;j<A;j++){let be=f+j+z*G,U=f+j+z*(G+1),L=f+(j+1)+z*(G+1),J=f+(j+1)+z*G;a.push(be,U,J),a.push(U,L,J),N+=6}o.addGroup(u,N,x),u+=N,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ta extends gn{constructor(e=1,t=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],o=[],a=[],l=[],c=t/2,h=Math.PI/2*e,f=t,u=2*h+f,g=n*2+s,_=i+1,v=new D,p=new D;for(let m=0;m<=g;m++){let M=0,T=0,S=0,w=0;if(m<=n){let x=m/n,E=x*Math.PI/2;T=-c-e*Math.cos(E),S=e*Math.sin(E),w=-e*Math.cos(E),M=x*h}else if(m<=n+s){let x=(m-n)/s;T=-c+x*t,S=e,w=0,M=h+x*f}else{let x=(m-n-s)/n,E=x*Math.PI/2;T=c+e*Math.sin(E),S=e*Math.cos(E),w=e*Math.sin(E),M=h+f+x*h}let A=Math.max(0,Math.min(1,M/u)),d=0;if(m===0)d=-0.5/i;else if(m===g)d=0.5/i;for(let x=0;x<=i;x++){let E=x/i,I=E*Math.PI*2,P=Math.sin(I),H=Math.cos(I);p.x=-S*H,p.y=T,p.z=S*P,o.push(p.x,p.y,p.z),v.set(-S*H,w,S*P),v.normalize(),a.push(v.x,v.y,v.z),l.push(E+d,A)}if(m>0){let x=(m-1)*_;for(let E=0;E<i;E++){let I=x+E,P=x+E+1,H=m*_+E,O=m*_+E+1;r.push(I,P,H),r.push(P,O,H)}}}this.setIndex(r),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(a,3)),this.setAttribute("uv",new Pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ta(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ji extends gn{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],f=[],u=[],g=0,_=[],v=n/2,p=0;if(m(),r===!1){if(e>0)M(!0);if(t>0)M(!1)}this.setIndex(c),this.setAttribute("position",new Pt(h,3)),this.setAttribute("normal",new Pt(f,3)),this.setAttribute("uv",new Pt(u,2));function m(){let T=new D,S=new D,w=0,A=(t-e)/n;for(let d=0;d<=s;d++){let x=[],E=d/s,I=E*(t-e)+e;for(let P=0;P<=i;P++){let H=P/i,O=H*a+o,z=Math.sin(O),Z=Math.cos(O);S.x=I*z,S.y=-E*n+v,S.z=I*Z,h.push(S.x,S.y,S.z),T.set(z,A,Z).normalize(),f.push(T.x,T.y,T.z),u.push(H,1-E),x.push(g++)}_.push(x)}for(let d=0;d<i;d++)for(let x=0;x<s;x++){let E=_[x][d],I=_[x+1][d],P=_[x+1][d+1],H=_[x][d+1];if(e>0||x!==0)c.push(E,I,H),w+=3;if(t>0||x!==s-1)c.push(I,P,H),w+=3}l.addGroup(p,w,0),p+=w}function M(T){let S=g,w=new Ee,A=new D,d=0,x=T===!0?e:t,E=T===!0?1:-1;for(let P=1;P<=i;P++)h.push(0,v*E,0),f.push(0,E,0),u.push(0.5,0.5),g++;let I=g;for(let P=0;P<=i;P++){let O=P/i*a+o,z=Math.cos(O),Z=Math.sin(O);A.x=x*Z,A.y=v*E,A.z=x*z,h.push(A.x,A.y,A.z),f.push(0,E,0),w.x=z*0.5+0.5,w.y=Z*0.5*E+0.5,u.push(w.x,w.y),g++}for(let P=0;P<i;P++){let H=S+P,O=I+P;if(T===!0)c.push(O,O+1,H);else c.push(O+1,O,H);d+=3}l.addGroup(p,d,T===!0?1:2),p+=d}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],f=n[i+1]-c,u=(r-c)/f;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new Ee:new D);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],s=[],r=[],o=new D,a=new yt;for(let u=0;u<=e;u++){let g=u/e;i[u]=this.getTangentAt(g,new D)}s[0]=new D,r[0]=new D;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(f<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(et(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,g))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(et(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0)u=-u;for(let g=1;g<=e;g++)s[g].applyMatrix4(a.makeRotationAxis(i[g],u*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Aa extends ni{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new Ee){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=a-this.aX,u=l-this.aY;a=f*c-u*h+this.aX,l=f*h+u*c+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class jc extends Aa{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Qc(){let e=0,t=0,n=0,i=0;function s(r,o,a,l){e=r,t=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,g=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,g*=h,s(o,a,u,g)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var Vu=new D,Wu=new D,kl=new Qc,zl=new Qc,Gl=new Qc;class Ki extends ni{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else Wu.subVectors(i[0],i[1]).add(i[0]),l=Wu;let h=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else Vu.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Vu;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,g=Math.pow(l.distanceToSquared(h),u),_=Math.pow(h.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(c),u);if(_<0.0001)_=1;if(g<0.0001)g=_;if(v<0.0001)v=_;kl.initNonuniformCatmullRom(l.x,h.x,f.x,c.x,g,_,v),zl.initNonuniformCatmullRom(l.y,h.y,f.y,c.y,g,_,v),Gl.initNonuniformCatmullRom(l.z,h.z,f.z,c.z,g,_,v)}else if(this.curveType==="catmullrom")kl.initCatmullRom(l.x,h.x,f.x,c.x,this.tension),zl.initCatmullRom(l.y,h.y,f.y,c.y,this.tension),Gl.initCatmullRom(l.z,h.z,f.z,c.z,this.tension);return n.set(kl.calc(a),zl.calc(a),Gl.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Xu(e,t,n,i,s){let r=(i-t)*0.5,o=(s-n)*0.5,a=e*e,l=e*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*e+n}function Bm(e,t){let n=1-e;return n*n*t}function km(e,t){return 2*(1-e)*e*t}function zm(e,t){return e*e*t}function Br(e,t,n,i){return Bm(e,t)+km(e,n)+zm(e,i)}function Gm(e,t){let n=1-e;return n*n*n*t}function Hm(e,t){let n=1-e;return 3*n*n*e*t}function Vm(e,t){return 3*(1-e)*e*e*t}function Wm(e,t){return e*e*e*t}function kr(e,t,n,i,s){return Gm(e,t)+Hm(e,n)+Vm(e,i)+Wm(e,s)}class eh extends ni{constructor(e=new Ee,t=new Ee,n=new Ee,i=new Ee){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ee){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(kr(e,i.x,s.x,r.x,o.x),kr(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class th extends ni{constructor(e=new D,t=new D,n=new D,i=new D){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(kr(e,i.x,s.x,r.x,o.x),kr(e,i.y,s.y,r.y,o.y),kr(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nh extends ni{constructor(e=new Ee,t=new Ee){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ih extends ni{constructor(e=new D,t=new D){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sh extends ni{constructor(e=new Ee,t=new Ee,n=new Ee){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Br(e,i.x,s.x,r.x),Br(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ea extends ni{constructor(e=new D,t=new D,n=new D){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Br(e,i.x,s.x,r.x),Br(e,i.y,s.y,r.y),Br(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rh extends ni{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Xu(o,a.x,l.x,c.x,h.x),Xu(o,a.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ee().fromArray(i))}return this}}var Xm=Object.freeze({__proto__:null,ArcCurve:jc,CatmullRomCurve3:Ki,CubicBezierCurve:eh,CubicBezierCurve3:th,EllipseCurve:Aa,LineCurve:nh,LineCurve3:ih,QuadraticBezierCurve:sh,QuadraticBezierCurve3:Ea,SplineCurve:rh});class Rn extends gn{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=e/o,f=t/a,u=[],g=[],_=[],v=[];for(let p=0;p<c;p++){let m=p*f-r;for(let M=0;M<l;M++){let T=M*h-s;g.push(T,-m,0),_.push(0,0,1),v.push(M/o),v.push(1-p/a)}}for(let p=0;p<a;p++)for(let m=0;m<o;m++){let M=m+l*p,T=m+l*(p+1),S=m+1+l*(p+1),w=m+1+l*p;u.push(M,T,w),u.push(T,S,w)}this.setIndex(u),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(_,3)),this.setAttribute("uv",new Pt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Cn extends gn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new D,f=new D,u=[],g=[],_=[],v=[];for(let p=0;p<=n;p++){let m=[],M=p/n,T=r+M*o,S=e*Math.cos(T),w=Math.sqrt(e*e-S*S),A=0;if(p===0&&r===0)A=0.5/t;else if(p===n&&a===Math.PI)A=-0.5/t;for(let d=0;d<=t;d++){let x=d/t,E=i+x*s;h.x=-w*Math.cos(E),h.y=S,h.z=w*Math.sin(E),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),v.push(x+A,1-M),m.push(l++)}c.push(m)}for(let p=0;p<n;p++)for(let m=0;m<t;m++){let M=c[p][m+1],T=c[p][m],S=c[p+1][m],w=c[p+1][m+1];if(p!==0||r>0)u.push(M,T,w);if(p!==n-1||a<Math.PI)u.push(T,S,w)}this.setIndex(u),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(_,3)),this.setAttribute("uv",new Pt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ni extends gn{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],f=new D,u=new D,g=new D;for(let _=0;_<=n;_++){let v=r+_/n*o;for(let p=0;p<=i;p++){let m=p/i*s;u.x=(e+t*Math.cos(v))*Math.cos(m),u.y=(e+t*Math.cos(v))*Math.sin(m),u.z=t*Math.sin(v),l.push(u.x,u.y,u.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),g.subVectors(u,f).normalize(),c.push(g.x,g.y,g.z),h.push(p/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let v=1;v<=i;v++){let p=(i+1)*_+v-1,m=(i+1)*(_-1)+v-1,M=(i+1)*(_-1)+v,T=(i+1)*_+v;a.push(p,m,T),a.push(m,M,T)}this.setIndex(a),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ji extends gn{constructor(e=new Ea(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new D,a=new D,l=new Ee,c=new D,h=[],f=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Pt(h,3)),this.setAttribute("normal",new Pt(f,3)),this.setAttribute("uv",new Pt(u,2));function _(){for(let M=0;M<t;M++)v(M);v(s===!1?t:0),m(),p()}function v(M){c=e.getPointAt(M/t,c);let T=r.normals[M],S=r.binormals[M];for(let w=0;w<=i;w++){let A=w/i*Math.PI*2,d=Math.sin(A),x=-Math.cos(A);a.x=x*T.x+d*S.x,a.y=x*T.y+d*S.y,a.z=x*T.z+d*S.z,a.normalize(),f.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let T=1;T<=i;T++){let S=(i+1)*(M-1)+(T-1),w=(i+1)*M+(T-1),A=(i+1)*M+T,d=(i+1)*(M-1)+T;g.push(S,w,d),g.push(w,A,d)}}function m(){for(let M=0;M<=t;M++)for(let T=0;T<=i;T++)l.x=M/t,l.y=T/i,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ji(new Xm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Es(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(qu(s))if(s.isRenderTargetTexture)Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(qu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function an(e){let t={};for(let n=0;n<e.length;n++){let i=Es(e[n]);for(let s in i)t[s]=i[s]}return t}function qu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function qm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function oh(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ut.workingColorSpace}var nf={clone:Es,merge:an},Ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ui extends $i{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ym,this.fragmentShader=$m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=qm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(i.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class ah extends Ui{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Rs extends $i{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ra extends $i{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lh extends $i{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ch extends $i{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ks(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Qo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Cs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class hh extends Cs{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*n-t;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(i-t),_=g*g,v=_*g,p=-f*v+2*f*_-f*g,m=(1+f)*v+(-1.5-2*f)*_+(-0.5+f)*g+1,M=(-1-u)*v+(1.5+u)*_+0.5*g,T=u*v-u*_;for(let S=0;S!==o;++S)s[S]=p*r[c+S]+m*r[l+S]+M*r[a+S]+T*r[h+S];return s}}class uh extends Cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),h=1-c;for(let f=0;f!==o;++f)s[f]=r[l+f]*h+r[a+f]*c;return s}}class dh extends Cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class fh extends Cs{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let g=(n-t)/(i-t),_=1-g;for(let v=0;v!==o;++v)s[v]=r[l+v]*_+r[a+v]*g;return s}let f=o*2,u=e-1;for(let g=0;g!==o;++g){let _=r[l+g],v=r[a+g],p=u*f+g*2,m=h[p],M=h[p+1],T=e*f+g*2,S=c[T],w=c[T+1],A=Jm(n,t,m,S,i);s[g]=sf(A,_,M,w,v)}return s}}function sf(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Zm(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Jm(e,t,n,i,s){let r=(e-t)/(s-t);for(let o=0;o<8;o++){let a=sf(r,t,n,i,s)-e;if(Math.abs(a)<0.0000000001)break;let l=Zm(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class zn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ks(t,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ks(e.times,Array),values:Ks(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Qo(e.settings))n.settings={inTangents:Ks(e.settings.inTangents,Array),outTangents:Ks(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fh(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Qo(this.settings))Yu(this.settings.inTangents,e),Yu(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Qo(this.settings))$u(this.settings.inTangents,e),$u(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)He("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)He("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){He("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){He("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0){if(nm(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){He("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(!i){let h=o*n,f=h-n,u=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[u+g]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let h=o*n,f=r*n;for(let u=0;u!==n;++u)t[f+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Qo(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Yu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function $u(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=2301;class Ps extends zn{constructor(e,t,n){super(e,t,n)}}Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=2300;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;class ph extends zn{constructor(e,t,n,i){super(e,t,n,i)}}ph.prototype.ValueTypeName="color";class mh extends zn{constructor(e,t,n,i){super(e,t,n,i)}}mh.prototype.ValueTypeName="number";class gh extends Cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)fn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Ca extends zn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new gh(this.times,this.values,this.getValueSize(),e)}}Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;class Is extends zn{constructor(e,t,n){super(e,t,n)}}Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=2300;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;class _h extends zn{constructor(e,t,n,i){super(e,t,n,i)}}_h.prototype.ValueTypeName="vector";var ia={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;if(Zu(e))return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;if(Zu(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Zu(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}class xh{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,f=l.length;h<f;h+=2){let u=l[h],g=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var rf=new xh;class Kr{constructor(e){if(this.manager=e!==void 0?e:rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=new WeakMap;class bh extends Kr{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=ia.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let h=js.get(r);if(h===void 0)h=[],js.set(r,h);h.push({onLoad:t,onError:i})}return r}let o=nr("img");function a(){if(c(),t)t(this);let h=js.get(this)||[];for(let f=0;f<h.length;f++){let u=h[f];if(u.onLoad)u.onLoad(this)}js.delete(this),s.manager.itemEnd(e)}function l(h){if(c(),i)i(h);ia.remove(`image:${e}`);let f=js.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];if(g.onError)g.onError(h)}js.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){o.removeEventListener("load",a,!1),o.removeEventListener("error",l,!1)}if(o.addEventListener("load",a,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)o.crossOrigin=this.crossOrigin}return ia.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class yh extends Kr{constructor(e){super(e)}load(e,t,n,i){let s=new Jt,r=new bh(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){if(s.image=o,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Pa extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var Hl=new yt,Ju=new D,Ku=new D;class Ia{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ju),Ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ku),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Hl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var ea=new D,ta=new fn,ci=new D;class Da extends dn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(ea,ta,ci),ci.x===1&&ci.y===1&&ci.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ea,ta,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(ea,ta,ci),ci.x===1&&ci.y===1&&ci.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ea,ta,ci.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Vi=new D,ju=new Ee,Qu=new Ee;class rn extends Da{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fr*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Fr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Qu),t.subVectors(Qu,ju)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fr*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class of extends Ia{constructor(){super(new rn(90,1,0.5,500));this.isPointLightShadow=!0}}class La extends Pa{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new of}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Na extends Da{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class af extends Ia{constructor(){super(new Na(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ua extends Pa{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new af}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var Qs=-90,er=1;class jr extends dn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new rn(Qs,er,e,t);i.layers=this.layers,this.add(i);let s=new rn(Qs,er,e,t);s.layers=this.layers,this.add(s);let r=new rn(Qs,er,e,t);r.layers=this.layers,this.add(r);let o=new rn(Qs,er,e,t);o.layers=this.layers,this.add(o);let a=new rn(Qs,er,e,t);a.layers=this.layers,this.add(a);let l=new rn(Qs,er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;if(e.isWebGLRenderer===!0)v=e.state.buffers.depth.getReversed();else v=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,3,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,4,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),v&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class vh extends rn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Sh="\\[\\]\\.:\\/",Km=new RegExp("["+Sh+"]","g"),Mh="[^"+Sh+"]",jm="[^"+Sh.replace("\\.","")+"]",Qm=/((?:WC+[\/:])*)/.source.replace("WC",Mh),eg=/(WCOD+)?/.source.replace("WCOD",jm),tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),ig=new RegExp("^"+Qm+eg+tg+ng+"$"),sg=["material","materials","bones","map"],na=["__proto__","constructor","prototype"];class lf{constructor(e,t,n){let i=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class bt{constructor(e,t,n){this.path=t,this.parsedPath=n||bt.parseTrackName(t),this.node=bt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new bt(e,t,n);else return new bt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Km,"")}static parseTrackName(e){let t=ig.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(sg.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=bt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(na.includes(n)||na.includes(t.objectIndex)||na.includes(i)||na.includes(s)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;He("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}bt.Composite=lf;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=new Float32Array(1);class Qr{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=et(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(et(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class cf{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}class Fa extends mi{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function wh(e,t,n,i){let s=rg(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function rg(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Ge("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function If(){let e=null,t=!1,n=null,i=null;function s(r,o){i=e.requestAnimationFrame(s),n(r,o)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function og(e){let t=new WeakMap;function n(l,c){let{array:h,usage:f}=l,u=h.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=e.HALF_FLOAT;else if(h instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=e.SHORT;else if(h instanceof Uint32Array)_=e.UNSIGNED_INT;else if(h instanceof Int32Array)_=e.INT;else if(h instanceof Int8Array)_=e.BYTE;else if(h instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:f,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,f);else{u.sort(s);let g=0;for(let _=1;_<u.length;_++){let v=u[g],p=u[_];if(p.start<=v.start+v.count+1)v.count=Math.max(v.count,p.start+p.count-v.start);else++g,u[g]=p}u.length=g+1;for(let _=0,v=u.length;_<v;_++){let p=u[_];e.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let f=t.get(l);if(!f||f.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yg=`#ifdef USE_IRIDESCENCE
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
#endif`,vg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jg=`#ifdef USE_ANISOTROPY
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,s0=`uniform sampler2D dfgLUT;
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
}`,r0=`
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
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
#endif`,v0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X0=`float getShadowMask() {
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
}`,q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,J0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform float backgroundBlurriness;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`#include <common>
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
}`,f_=`#if DEPTH_PACKING == 3200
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
}`,p_=`#define DISTANCE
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
}`,m_=`#define DISTANCE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,__=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`uniform float scale;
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
}`,b_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,v_=`uniform vec3 diffuse;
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
}`,S_=`#define LAMBERT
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
}`,M_=`#define LAMBERT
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
}`,w_=`#define MATCAP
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
}`,T_=`#define MATCAP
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
}`,A_=`#define NORMAL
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
}`,E_=`#define NORMAL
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
}`,R_=`#define PHONG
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
}`,C_=`#define PHONG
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
}`,P_=`#define STANDARD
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
}`,I_=`#define STANDARD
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
}`,D_=`#define TOON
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
}`,L_=`#define TOON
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
}`,N_=`uniform float size;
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
}`,U_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,O_=`uniform vec3 color;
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
}`,B_=`uniform float rotation;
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
}`,k_=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:ag,alphahash_pars_fragment:lg,alphamap_fragment:cg,alphamap_pars_fragment:hg,alphatest_fragment:ug,alphatest_pars_fragment:dg,aomap_fragment:fg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:_g,beginnormal_vertex:xg,bsdfs:bg,iridescence_fragment:yg,bumpmap_pars_fragment:vg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:Mg,clipping_planes_pars_vertex:wg,clipping_planes_vertex:Tg,color_fragment:Ag,color_pars_fragment:Eg,color_pars_vertex:Rg,color_vertex:Cg,common:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Dg,displacementmap_vertex:Lg,emissivemap_fragment:Ng,emissivemap_pars_fragment:Ug,colorspace_fragment:Fg,colorspace_pars_fragment:Og,envmap_fragment:Bg,envmap_common_pars_fragment:kg,envmap_pars_fragment:zg,envmap_pars_vertex:Gg,envmap_physical_pars_fragment:jg,envmap_vertex:Hg,fog_vertex:Vg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:qg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:$g,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Kg,lights_toon_fragment:Qg,lights_toon_pars_fragment:e0,lights_phong_fragment:t0,lights_phong_pars_fragment:n0,lights_physical_fragment:i0,lights_physical_pars_fragment:s0,lights_fragment_begin:r0,lights_fragment_maps:o0,lights_fragment_end:a0,lightprobes_pars_fragment:l0,logdepthbuf_fragment:c0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:d0,map_fragment:f0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:x0,morphinstance_vertex:b0,morphcolor_vertex:y0,morphnormal_vertex:v0,morphtarget_pars_vertex:S0,morphtarget_vertex:M0,normal_fragment_begin:w0,normal_fragment_maps:T0,normal_pars_fragment:A0,normal_pars_vertex:E0,normal_vertex:R0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:I0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:L0,opaque_fragment:N0,packing:U0,premultiplied_alpha_fragment:F0,project_vertex:O0,dithering_fragment:B0,dithering_pars_fragment:k0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:G0,shadowmap_pars_fragment:H0,shadowmap_pars_vertex:V0,shadowmap_vertex:W0,shadowmask_pars_fragment:X0,skinbase_vertex:q0,skinning_pars_vertex:Y0,skinning_vertex:$0,skinnormal_vertex:Z0,specularmap_fragment:J0,specularmap_pars_fragment:K0,tonemapping_fragment:j0,tonemapping_pars_fragment:Q0,transmission_fragment:e_,transmission_pars_fragment:t_,uv_pars_fragment:n_,uv_pars_vertex:i_,uv_vertex:s_,worldpos_vertex:r_,background_vert:o_,background_frag:a_,backgroundCube_vert:l_,backgroundCube_frag:c_,cube_vert:h_,cube_frag:u_,depth_vert:d_,depth_frag:f_,distance_vert:p_,distance_frag:m_,equirect_vert:g_,equirect_frag:__,linedashed_vert:x_,linedashed_frag:b_,meshbasic_vert:y_,meshbasic_frag:v_,meshlambert_vert:S_,meshlambert_frag:M_,meshmatcap_vert:w_,meshmatcap_frag:T_,meshnormal_vert:A_,meshnormal_frag:E_,meshphong_vert:R_,meshphong_frag:C_,meshphysical_vert:P_,meshphysical_frag:I_,meshtoon_vert:D_,meshtoon_frag:L_,points_vert:N_,points_frag:U_,shadow_vert:F_,shadow_frag:O_,sprite_vert:B_,sprite_frag:k_};class za extends Bn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new va(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new kn(5,5,5),s=new Ui({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:ys});s.uniforms.tEquirect.value=t;let r=new Ot(i,s),o=t.minFilter;if(t.minFilter===lr)t.minFilter=On;return new jr(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Rh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new jr(1,10,null),this._boxMesh=new Ot(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===vs||e.mapping===qi){if(this._cubemapMaterial===null)this._cubemapMaterial=uf(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=hf(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=uf(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=hf(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ka(e,t,n){return new za(e,{minFilter:lr,generateMipmaps:t,type:pi,colorSpace:Bc,depthBuffer:n})}function dr(e,t,n){return new Ui({name:e,uniforms:t,vertexShader:it.cube_vert,fragmentShader:n,side:on,blending:ys,depthTest:!1,depthWrite:!1})}function hf(e){return dr(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uf(e){return dr(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var z_=256,df=256,G_=512;class Df{constructor(e){this._cubeMapGenerator=new Rh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Yr(6/s),16),z_),o=Math.min(2*r,df),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=ka(r,!1,!1),n.texture.minFilter=On;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=H_();let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-0.5/(c*c),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===vs||e.mapping===qi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Yr(i),df),G_);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=ka(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function H_(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Ee(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},_i={basic:{uniforms:an([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:an([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:an([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:an([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:an([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new nt(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:an([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:an([Me.points,Me.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:an([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:an([Me.common,Me.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:an([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:an([Me.sprite,Me.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:an([Me.common,Me.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:an([Me.lights,Me.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};_i.physical={uniforms:an([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Oa={r:0,b:0,g:0},V_=new yt,Lf=new $e;Lf.set(-1,0,0,0,1,0,0,0,1);function W_(e,t,n,i,s,r){let o=new nt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,g=new WeakMap,_=null;function v(w){let A=w.isScene===!0?w.background:null;if(A&&A.isTexture){let d=A.mapping;if((d===vs||d===qi||d===Vr||d===Wr)&&w.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=p(w);else A=t.get(A)}return A}function p(w){let A=w.background,d=g.get(w);if(d===void 0)d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(w,d);let x=w.backgroundBlurriness;if(d.texture!==A||d.version!==A.pmremVersion||d.blurriness!==x){let E=A.image;if(!(E&&(A.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;if(_===null)_=new Df(e);if(d.renderTarget=_.fromTexture(A,x,d.renderTarget),d.texture!==A){if(d.texture!==null)d.texture.removeEventListener("dispose",d.onTextureDispose);A.addEventListener("dispose",d.onTextureDispose),d.texture=A}d.version=A.pmremVersion,d.blurriness=x}return d.renderTarget.texture}function m(w){let A=!1,d=v(w);if(d===null)T(o,a);else if(d&&d.isColor)T(d,1),A=!0;let x=e.xr.getEnvironmentBlendMode();if(x==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(x==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||A)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function M(w,A){let d=v(A);if(d&&d.isCubeTexture){if(c===void 0)c=new Ot(new kn(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:Es(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V_.makeRotationFromEuler(A.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Lf);if(c.material.toneMapped=ut.getTransfer(d.colorSpace)!==At,h!==d||f!==d.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=d,f=d.version,u=e.toneMapping;c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)}else if(d&&d.isTexture){if(l===void 0)l=new Ot(new Rn(2,2),new Ui({name:"BackgroundMaterial",uniforms:Es(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ut.getTransfer(d.colorSpace)!==At,d.matrixAutoUpdate===!0)d.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(d.matrix),h!==d||f!==d.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=d,f=d.version,u=e.toneMapping;l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)}}function T(w,A){w.getRGB(Oa,oh(e)),n.buffers.color.setClear(Oa.r,Oa.g,Oa.b,A,r)}function S(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return o},setClearColor:function(w,A=1){o.set(w),a=A,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,T(o,a)},render:m,addToRenderList:M,dispose:S}}function X_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(P,H,O,z,Z){let B=!1,N=f(P,z,O,H);if(r!==N)r=N,c(r.object);if(B=g(P,z,O,Z),B)_(P,z,O,Z);if(Z!==null)t.update(Z,e.ELEMENT_ARRAY_BUFFER);if(B||o){if(o=!1,S(P,H,O,z),Z!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer)}}function l(){return e.createVertexArray()}function c(P){return e.bindVertexArray(P)}function h(P){return e.deleteVertexArray(P)}function f(P,H,O,z){let Z=z.wireframe===!0,B=i[H.id];if(B===void 0)B={},i[H.id]=B;let N=P.isInstancedMesh===!0?P.id:0,V=B[N];if(V===void 0)V={},B[N]=V;let G=V[O.id];if(G===void 0)G={},V[O.id]=G;let j=G[Z];if(j===void 0)j=u(l()),G[Z]=j;return j}function u(P){let H=[],O=[],z=[];for(let Z=0;Z<n;Z++)H[Z]=0,O[Z]=0,z[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:O,attributeDivisors:z,object:P,attributes:{},index:null}}function g(P,H,O,z){let Z=r.attributes,B=H.attributes,N=0,V=O.getAttributes();for(let G in V)if(V[G].location>=0){let be=Z[G],U=B[G];if(U===void 0){if(G==="instanceMatrix"&&P.instanceMatrix)U=P.instanceMatrix;if(G==="instanceColor"&&P.instanceColor)U=P.instanceColor}if(be===void 0)return!0;if(be.attribute!==U)return!0;if(U&&be.data!==U.data)return!0;N++}if(r.attributesNum!==N)return!0;if(r.index!==z)return!0;return!1}function _(P,H,O,z){let Z={},B=H.attributes,N=0,V=O.getAttributes();for(let G in V)if(V[G].location>=0){let be=B[G];if(be===void 0){if(G==="instanceMatrix"&&P.instanceMatrix)be=P.instanceMatrix;if(G==="instanceColor"&&P.instanceColor)be=P.instanceColor}let U={};if(U.attribute=be,be&&be.data)U.data=be.data;Z[G]=U,N++}r.attributes=Z,r.attributesNum=N,r.index=z}function v(){let P=r.newAttributes;for(let H=0,O=P.length;H<O;H++)P[H]=0}function p(P){m(P,0)}function m(P,H){let O=r.newAttributes,z=r.enabledAttributes,Z=r.attributeDivisors;if(O[P]=1,z[P]===0)e.enableVertexAttribArray(P),z[P]=1;if(Z[P]!==H)e.vertexAttribDivisor(P,H),Z[P]=H}function M(){let P=r.newAttributes,H=r.enabledAttributes;for(let O=0,z=H.length;O<z;O++)if(H[O]!==P[O])e.disableVertexAttribArray(O),H[O]=0}function T(P,H,O,z,Z,B,N){if(N===!0)e.vertexAttribIPointer(P,H,O,Z,B);else e.vertexAttribPointer(P,H,O,z,Z,B)}function S(P,H,O,z){v();let Z=z.attributes,B=O.getAttributes(),N=H.defaultAttributeValues;for(let V in B){let G=B[V];if(G.location>=0){let j=Z[V];if(j===void 0){if(V==="instanceMatrix"&&P.instanceMatrix)j=P.instanceMatrix;if(V==="instanceColor"&&P.instanceColor)j=P.instanceColor}if(j!==void 0){let be=j.normalized,U=j.itemSize,L=t.get(j);if(L===void 0)continue;let{buffer:J,type:ie,bytesPerElement:ee}=L,oe=ie===e.INT||ie===e.UNSIGNED_INT||j.gpuType===tc;if(j.isInterleavedBufferAttribute){let he=j.data,Fe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Ae=j.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ne=0;Ne<G.locationSize;Ne++)m(G.location+Ne,he.meshPerAttribute);if(P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=he.meshPerAttribute*he.count}else for(let Ne=0;Ne<G.locationSize;Ne++)p(G.location+Ne);e.bindBuffer(e.ARRAY_BUFFER,J);for(let Ne=0;Ne<G.locationSize;Ne++)T(G.location+Ne,U/G.locationSize,ie,be,Fe*ee,(Ae+U/G.locationSize*Ne)*ee,oe)}else{if(j.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)m(G.location+he,j.meshPerAttribute);if(P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=j.meshPerAttribute*j.count}else for(let he=0;he<G.locationSize;he++)p(G.location+he);e.bindBuffer(e.ARRAY_BUFFER,J);for(let he=0;he<G.locationSize;he++)T(G.location+he,U/G.locationSize,ie,be,U*ee,U/G.locationSize*he*ee,oe)}}else if(N!==void 0){let be=N[V];if(be!==void 0)switch(be.length){case 2:e.vertexAttrib2fv(G.location,be);break;case 3:e.vertexAttrib3fv(G.location,be);break;case 4:e.vertexAttrib4fv(G.location,be);break;default:e.vertexAttrib1fv(G.location,be)}}}}M()}function w(){E();for(let P in i){let H=i[P];for(let O in H){let z=H[O];for(let Z in z){let B=z[Z];for(let N in B)h(B[N].object),delete B[N];delete z[Z]}}delete i[P]}}function A(P){if(i[P.id]===void 0)return;let H=i[P.id];for(let O in H){let z=H[O];for(let Z in z){let B=z[Z];for(let N in B)h(B[N].object),delete B[N];delete z[Z]}}delete i[P.id]}function d(P){for(let H in i){let O=i[H];for(let z in O){let Z=O[z];if(Z[P.id]===void 0)continue;let B=Z[P.id];for(let N in B)h(B[N].object),delete B[N];delete Z[P.id]}}}function x(P){for(let H in i){let O=i[H],z=P.isInstancedMesh===!0?P.id:0,Z=O[z];if(Z===void 0)continue;for(let B in Z){let N=Z[B];for(let V in N)h(N[V].object),delete N[V];delete Z[B]}if(delete O[z],Object.keys(O).length===0)delete i[H]}}function E(){if(I(),o=!0,r===s)return;r=s,c(r.object)}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:d,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function q_(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Y_(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){if(d!==Pi&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(d){let x=d===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(d!==ti&&d!==fi&&!x&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(d){if(d==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";d="mediump"}if(d==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&f===!1;if(n.reversedDepthBuffer===!0&&f===!1)Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&f===!0)Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:S,maxSamples:w,samples:A}}function $_(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Un,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let g=f.length!==0||u||i!==0||s;return s=u,i=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=h(f,u,0)},this.setState=function(f,u,g){let{clippingPlanes:_,clipIntersection:v,clipShadows:p}=f,m=e.get(f);if(!s||_===null||_.length===0||r&&!p)if(r)h(null);else c();else{let M=r?0:i,T=M*4,S=m.clippingState||null;l.value=S,S=h(_,u,T,g);for(let w=0;w!==T;++w)S[w]=n[w];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(f,u,g,_){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,_!==!0||p===null){let m=g+v*4,M=u.matrixWorldInverse;if(a.getNormalMatrix(M),p===null||p.length<m)p=new Float32Array(m);for(let T=0,S=g;T!==v;++T,S+=4)o.copy(f[T]).applyMatrix4(M,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var ff=256,Z_=3,J_=20,Nf=256,Uf=16,K_=3,j_=new D,Q_=new nt;class ur{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:o=j_}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:f,autoClearDepth:u,autoClearStencil:g}=a,_=e.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null)e.background=a.getClearColor(Q_);let v=new jr(n,i,c);if(v.position.copy(o),v.update(a,e),a.autoClear=h,a.autoClearColor=f,a.autoClearDepth=u,a.autoClearStencil=g,e.background=_,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ff,Yr(e))}_fromTexture(e,t){if(e.mapping===vs||e.mapping===qi)this._setSize(e.image.length===0?ff:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ka(e,!1,!1),n=Math.log2(e)-Z_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=ka(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=ex(),this._integrationMaterial=tx();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Uf);for(let r=0;r<=n;r++){let o=ur.lodToRoughness(r,n);if(r>n-K_)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let a=o>0?Math.log2(t)+0.5*Math.log2(6/(Nf*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=nx();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function ex(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nf}u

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
	`)}function tx(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uf}},`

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
	`)}function nx(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J_}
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
	`)}function ix(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,g=!1){if(u===null||u===void 0)return null;if(g)return o(u);return r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Vr||g===Wr)if(t.has(u)){let _=t.get(u).texture;return a(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let v=new za(_.height);return v.fromEquirectangularTexture(e,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,_=g===Vr||g===Wr,v=g===vs||g===qi;if(_||v){let p=n.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m){if(i===null)i=new ur(e);return p=_?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture}else if(p!==void 0)return p.texture;else{let M=u.image;if(_&&M&&M.height>0||v&&M&&l(M)){if(i===null)i=new ur(e);return p=_?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",h),p.texture}else return null}}}return u}function a(u,g){if(g===Vr)u.mapping=vs;else if(g===Wr)u.mapping=qi;return u}function l(u){let g=0,_=6;for(let v=0;v<_;v++)if(u[v]!==void 0)g++;return g===_}function c(u){let g=u.target;g.removeEventListener("dispose",c);let _=t.get(g);if(_!==void 0)t.delete(g),_.dispose()}function h(u){let g=u.target;g.removeEventListener("dispose",h);let _=n.get(g);if(_!==void 0)n.delete(g),_.dispose()}function f(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:f}}function sx(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)hi("WebGLRenderer: "+i+" extension not supported.");return s}}}function rx(e,t,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((_)=>delete s[_]);function a(_){l(_.target)}function l(_){if(_.index!==null)t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let v=r.get(_);if(v)t.remove(v),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,v){if(s[v.id]!==void 0)return v;return v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),n.memory.geometries++,v}function h(_){let v=_.attributes;for(let p in v)t.update(v[p],e.ARRAY_BUFFER)}function f(_){let v=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let M=v!==null?v.count:p.count-1,S=new(p.count>=65535?_a:ga)(Math.ceil(M/3)*6,1),w=S.array;if(v!==null){let d=v.array;m=v.version;for(let x=0,E=0;x<M;x+=3){let I=d[x+0],P=d[x+1],H=d[x+2];w[E++]=I,w[E++]=P,w[E++]=P,w[E++]=H,w[E++]=H,w[E++]=I}}else{m=p.version;for(let d=0,x=0;d<M;d+=3){let E=d+0,I=d+1,P=d+2;w[x++]=E,w[x++]=I,w[x++]=I,w[x++]=P,w[x++]=P,w[x++]=E}}S.version=m;let A=r.get(_);if(A)t.remove(A);r.set(_,S)}function u(_){let v=r.get(_);if(v){let p=_.index;if(p!==null){if(v.version<p.version)f(_)}}else f(_);return r.get(_)}function g(){for(let _ in s){let v=s[_].deref();if(v!==void 0)l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function ox(e,t,n){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){e.drawElements(i,u,r,f*o),n.update(u,i,1)}function c(f,u,g){if(g===0)return;e.drawElementsInstanced(i,u,r,f*o,g),n.update(u,i,g)}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,g);let v=0;for(let p=0;p<g;p++)v+=u[p];n.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ax(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:He("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function lx(e,t,n){let i=new WeakMap,s=new Nt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let E=function(){d.dispose(),i.delete(a),a.removeEventListener("dispose",E)};if(u!==void 0)u.texture.dispose();let g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;if(g===!0)T=1;if(_===!0)T=2;if(v===!0)T=3;let S=a.attributes.position.count*T,w=1;if(S>t.maxTextureSize)w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize;let A=new Float32Array(S*w*4*f),d=new pa(A,S,w,f);d.type=fi,d.needsUpdate=!0;let x=T*4;for(let I=0;I<f;I++){let P=p[I],H=m[I],O=M[I],z=S*w*4*I;for(let Z=0;Z<P.count;Z++){let B=Z*x;if(g===!0)s.fromBufferAttribute(P,Z),A[z+B+0]=s.x,A[z+B+1]=s.y,A[z+B+2]=s.z,A[z+B+3]=0;if(_===!0)s.fromBufferAttribute(H,Z),A[z+B+4]=s.x,A[z+B+5]=s.y,A[z+B+6]=s.z,A[z+B+7]=0;if(v===!0)s.fromBufferAttribute(O,Z),A[z+B+8]=s.x,A[z+B+9]=s.y,A[z+B+10]=s.z,A[z+B+11]=O.itemSize===4?s.w:1}}u={count:f,texture:d,size:new Ee(S,w)},i.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];let _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function cx(e,t,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let g=c.skeleton;if(r.get(g)!==h)g.update(),r.set(g,h)}return u}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var hx={[$l]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[Jl]:"CINEON_TONE_MAPPING",[Hr]:"ACES_FILMIC_TONE_MAPPING",[jl]:"AGX_TONE_MAPPING",[Ql]:"NEUTRAL_TONE_MAPPING",[Kl]:"CUSTOM_TONE_MAPPING"};function ux(e,t,n,i,s,r){let o=new Bn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new gn;h.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let f=new ah({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ot(h,f),g=new Na(-1,1,1,-1,0,1),_=null,v=null,p=!1,m,M=null,T=[],S=!1,w=performance.now();this.setSize=function(A,d){if(o.setSize(A,d),a!==null)a.setSize(A,d);if(l!==null)l.setSize(A,d);for(let x=0;x<T.length;x++){let E=T[x];if(E.setSize)E.setSize(A,d)}},this.setEffects=function(A){T=A,S=T.length>0&&T[0].isRenderPass===!0;let{width:d,height:x}=o;if(T.length>0&&a===null)a=new Bn(d,x,{type:pi,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(d,x,{type:pi,depthBuffer:!1,stencilBuffer:!1});let E=s===!0&&T.some((I)=>I.needsDepthTexture===!0);if(E!==(o.depthTexture!==null)){if(E===!0&&c===null){if(c=new Zi(d,x),r===!0)c.format=Ii,c.type=Ss}o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E}for(let I=0;I<T.length;I++){let P=T[I];if(P.setSize)P.setSize(d,x);if(E&&P.needsDepthTexture===!0&&P.setDepthTexture)P.setDepthTexture(c)}},this.begin=function(A,d){if(p)return!1;if(A.toneMapping===di&&T.length===0)return!1;if(M=d,d!==null){let{width:x,height:E}=d;if(o.width!==x||o.height!==E)this.setSize(x,E)}if(S===!1)A.setRenderTarget(o);return m=A.toneMapping,A.toneMapping=di,!0},this.hasRenderPass=function(){return S},this.end=function(A){A.toneMapping=m,p=!0;let d=performance.now(),x=(d-w)/1000;w=d;let E=o,I=a;for(let P=0;P<T.length;P++){let H=T[P];if(H.enabled===!1)continue;if(H.render(A,I,E,x),H.needsSwap!==!1)E=I,I=I===a?l:a}if(_!==A.outputColorSpace||v!==A.toneMapping){if(_=A.outputColorSpace,v=A.toneMapping,f.defines={},ut.getTransfer(_)===At)f.defines.SRGB_TRANSFER="";let P=hx[v];if(P)f.defines[P]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,A.setRenderTarget(M),A.render(u,g),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),f.dispose()}}var Ff=new Jt,Of=new Zi(1,1),Bf=new Ma(1),kf=new pa,zf=new Kc,Gf=new va,pf=[],mf=[],gf=new Float32Array(16),_f=new Float32Array(9),xf=new Float32Array(4);function fr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=pf[s];if(r===void 0)r=new Float32Array(s),pf[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Wt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Xt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Ga(e,t){let n=mf[t];if(n===void 0)n=new Int32Array(t),mf[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function dx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function fx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Wt(n,t))return;e.uniform2fv(this.addr,t),Xt(n,t)}}function px(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Wt(n,t))return;e.uniform3fv(this.addr,t),Xt(n,t)}}function mx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Wt(n,t))return;e.uniform4fv(this.addr,t),Xt(n,t)}}function gx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Wt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Xt(n,t)}else{if(Wt(n,i))return;xf.set(i),e.uniformMatrix2fv(this.addr,!1,xf),Xt(n,i)}}function _x(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Wt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Xt(n,t)}else{if(Wt(n,i))return;_f.set(i),e.uniformMatrix3fv(this.addr,!1,_f),Xt(n,i)}}function xx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Wt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Xt(n,t)}else{if(Wt(n,i))return;gf.set(i),e.uniformMatrix4fv(this.addr,!1,gf),Xt(n,i)}}function bx(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function yx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Wt(n,t))return;e.uniform2iv(this.addr,t),Xt(n,t)}}function vx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Wt(n,t))return;e.uniform3iv(this.addr,t),Xt(n,t)}}function Sx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Wt(n,t))return;e.uniform4iv(this.addr,t),Xt(n,t)}}function Mx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function wx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Wt(n,t))return;e.uniform2uiv(this.addr,t),Xt(n,t)}}function Tx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Wt(n,t))return;e.uniform3uiv(this.addr,t),Xt(n,t)}}function Ax(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Wt(n,t))return;e.uniform4uiv(this.addr,t),Xt(n,t)}}function Ha(e){if(e.version===0)e.compareFunction=Hc,e.needsUpdate=!0;return e}function Ex(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Ha(Of);else r=Ff;n.setTexture2D(t||r,s)}function Rx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||zf,s)}function Cx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Ha(Bf);else r=Gf;n.setTextureCube(t||r,s)}function Px(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||kf,s)}function Ix(e){switch(e){case 5126:return dx;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return _x;case 35676:return xx;case 5124:case 35670:return bx;case 35667:case 35671:return yx;case 35668:case 35672:return vx;case 35669:case 35673:return Sx;case 5125:return Mx;case 36294:return wx;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Px}}function Dx(e,t){e.uniform1fv(this.addr,t)}function Lx(e,t){let n=fr(t,this.size,2);e.uniform2fv(this.addr,n)}function Nx(e,t){let n=fr(t,this.size,3);e.uniform3fv(this.addr,n)}function Ux(e,t){let n=fr(t,this.size,4);e.uniform4fv(this.addr,n)}function Fx(e,t){let n=fr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ox(e,t){let n=fr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Bx(e,t){let n=fr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function kx(e,t){e.uniform1iv(this.addr,t)}function zx(e,t){e.uniform2iv(this.addr,t)}function Gx(e,t){e.uniform3iv(this.addr,t)}function Hx(e,t){e.uniform4iv(this.addr,t)}function Vx(e,t){e.uniform1uiv(this.addr,t)}function Wx(e,t){e.uniform2uiv(this.addr,t)}function Xx(e,t){e.uniform3uiv(this.addr,t)}function qx(e,t){e.uniform4uiv(this.addr,t)}function Yx(e,t,n){let i=this.cache,s=t.length,r=Ga(n,s);if(!Wt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);let o;if(this.type===e.SAMPLER_2D_SHADOW)o=Ha(Of);else o=Ff;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function $x(e,t,n){let i=this.cache,s=t.length,r=Ga(n,s);if(!Wt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||zf,r[o])}function Zx(e,t,n){let i=this.cache,s=t.length,r=Ga(n,s);if(!Wt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);let o;if(this.type===e.SAMPLER_CUBE_SHADOW)o=Ha(Bf);else o=Gf;for(let a=0;a!==s;++a)n.setTextureCube(t[a]||o,r[a])}function Jx(e,t,n){let i=this.cache,s=t.length,r=Ga(n,s);if(!Wt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||kf,r[o])}function Kx(e){switch(e){case 5126:return Dx;case 35664:return Lx;case 35665:return Nx;case 35666:return Ux;case 35674:return Fx;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return kx;case 35667:case 35671:return zx;case 35668:case 35672:return Gx;case 35669:case 35673:return Hx;case 5125:return Vx;case 36294:return Wx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}class Hf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ix(t.type)}}class Vf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kx(t.type)}}class Wf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var Th=/(\w+)(\])?(\[|\.)?/g;function bf(e,t){e.seq.push(t),e.map[t.id]=t}function jx(e,t,n){let i=e.name,s=i.length;Th.lastIndex=0;while(!0){let r=Th.exec(i),o=Th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){bf(n,c===void 0?new Hf(a,e,t):new Vf(a,e,t));break}else{let f=n.map[a];if(f===void 0)f=new Wf(a),bf(n,f);n=f}}}class no{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);jx(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function yf(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Qx=37297,eb=0;function tb(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var vf=new $e;function nb(e){ut._getMatrix(vf,ut.workingColorSpace,e);let t=`mat3( ${vf.elements.map((n)=>n.toFixed(4))} )`;switch(ut.getTransfer(e)){case kc:return[t,"LinearTransferOETF"];case At:return[t,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Sf(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+tb(e.getShaderSource(t),a)}else return r}function ib(e,t){let n=nb(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sb={[$l]:"Linear",[Zl]:"Reinhard",[Jl]:"Cineon",[Hr]:"ACESFilmic",[jl]:"AgX",[Ql]:"Neutral",[Kl]:"Custom"};function rb(e,t){let n=sb[t];if(n===void 0)return Ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ba=new D;function ob(){ut.getLuminanceCoefficients(Ba);let e=Ba.x.toFixed(4),t=Ba.y.toFixed(4),n=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function ab(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function lb(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function cb(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;if(r.type===e.FLOAT_MAT2)a=2;if(r.type===e.FLOAT_MAT3)a=3;if(r.type===e.FLOAT_MAT4)a=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function to(e){return e!==""}function Mf(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(e){return e.replace(hb,ub)}function ub(e,t){let n=it[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eh(n)}var db=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(e){return e.replace(db,fb)}function fb(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var pb={[zr]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function mb(e){return pb[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gb={[qi]:"ENVMAP_MODE_REFRACTION"};function _b(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return gb[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xb={[Pd]:"ENVMAP_BLENDING_MULTIPLY",[Id]:"ENVMAP_BLENDING_MIX",[Dd]:"ENVMAP_BLENDING_ADD"};function bb(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return xb[e.combine]||"ENVMAP_BLENDING_NONE"}function yb(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=mb(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_b(n),f=bb(n),u=ab(n),g=lb(r),_=s.createProgram(),v,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(to).join(`
`),v.length>0)v+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(to).join(`
`),p.length>0)p+=`
`}else v=[Af(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),p=[Af(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==di?"#define TONE_MAPPING":"",n.toneMapping!==di?it.tonemapping_pars_fragment:"",n.toneMapping!==di?rb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,ib("linearToOutputTexel",n.outputColorSpace),ob(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(to).join(`
`);if(o=Eh(o),o=Mf(o,n),o=wf(o,n),a=Eh(a),a=Mf(a,n),a=wf(a,n),o=Tf(o),a=Tf(a),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",n.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let M=m+v+o,T=m+p+a,S=yf(s,s.VERTEX_SHADER,M),w=yf(s,s.FRAGMENT_SHADER,T);if(s.attachShader(_,S),s.attachShader(_,w),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function A(I){if(e.debug.checkShaderErrors){let P=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(S)||"",O=s.getShaderInfoLog(w)||"",z=P.trim(),Z=H.trim(),B=O.trim(),N=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(N=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,S,w);else{let G=Sf(s,S,"vertex"),j=Sf(s,w,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+G+`
`+j)}else if(z!=="")Ge("WebGLProgram: Program Info Log:",z);else if(Z===""||B==="")V=!1;if(V)I.diagnostics={runnable:N,programLog:z,vertexShader:{log:Z,prefix:v},fragmentShader:{log:B,prefix:p}}}s.deleteShader(S),s.deleteShader(w),d=new no(s,_),x=cb(s,_)}let d;this.getUniforms=function(){if(d===void 0)A(this);return d};let x;this.getAttributes=function(){if(x===void 0)A(this);return x};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(E===!1)E=s.getProgramParameter(_,Qx);return E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=eb++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=w,this}var vb=0;class Xf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new qf(e),t.set(e,n);return n}}class qf{constructor(e){this.id=vb++,this.code=e,this.usedTimes=0}}function Sb(e){return e===ws||e===da||e===fa}function Mb(e,t,n,i,s,r){let o=new ma,a=new Xf,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){if(l.add(d),d===0)return"uv";return`uv${d}`}function _(d,x,E,I,P,H){let O=I.fog,z=P.geometry,Z=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?I.environment:null,B=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,N=t.get(d.envMap||Z,B),V=u[d.type],G=i.precision;if(d.precision!==null){if(G=i.getMaxPrecision(d.precision),G!==d.precision)Ge("WebGLProgram.getParameters:",d.precision,"not supported, using",G,"instead.")}let j=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,be=j!==void 0?j.length:0,U=0;if(z.morphAttributes.position!==void 0)U=1;if(z.morphAttributes.normal!==void 0)U=2;if(z.morphAttributes.color!==void 0)U=3;let L,J,ie,ee;if(V){let Se=_i[V];L=Se.vertexShader,J=Se.fragmentShader}else{L=d.vertexShader,J=d.fragmentShader;let Se=a.getVertexShaderStage(d),st=a.getFragmentShaderStage(d);a.update(d,Se,st),ie=Se.id,ee=st.id}let oe=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),Fe=P.isInstancedMesh===!0,Ae=P.isBatchedMesh===!0,Ne=!!d.map,qe=!!d.matcap,je=!!N,ct=je&&N.isPMREMTexture===!0,wt=!!d.aoMap,Dt=!!d.lightMap,kt=!!d.bumpMap&&d.wireframe===!1,Et=!!d.normalMap,Ht=!!d.displacementMap,cn=!!d.emissiveMap,hn=!!d.metalnessMap,Yn=!!d.roughnessMap,k=d.anisotropy>0,$n=d.clearcoat>0,vt=d.diffuseRoughness>0,$t=d.dispersion>0,ye=d.retroreflectivity>0,Rt=d.iridescence>0,We=d.sheen>0,Je=d.transmission>0,Qt=k&&!!d.anisotropyMap,R=$n&&!!d.clearcoatMap,b=$n&&!!d.clearcoatNormalMap,W=$n&&!!d.clearcoatRoughnessMap,ae=vt&&!!d.diffuseRoughnessMap,se=Rt&&!!d.iridescenceMap,de=Rt&&!!d.iridescenceThicknessMap,me=We&&!!d.sheenColorMap,Q=We&&!!d.sheenRoughnessMap,ne=!!d.specularMap,pe=!!d.specularColorMap,Oe=!!d.specularIntensityMap,C=Je&&!!d.transmissionMap,te=Je&&!!d.thicknessMap,re=!!d.gradientMap,ue=!!d.alphaMap,ve=d.alphaTest>0,we=!!d.alphaHash,Re=!!d.extensions,fe=di;if(d.toneMapped){if(oe===null||oe.isXRRenderTarget===!0)fe=e.toneMapping}let Qe=ct?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,De={shaderID:V,shaderType:d.type,shaderName:d.name,vertexShader:L,fragmentShader:J,defines:d.defines,customVertexShaderID:ie,customFragmentShaderID:ee,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:G,batching:Ae,batchingColor:Ae&&P._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&P.instanceColor!==null,instancingMorph:Fe&&P.morphTexture!==null,outputColorSpace:oe===null?e.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ne,matcap:qe,envMap:je,envMapMode:je&&N.mapping,envMapPMREM:ct,envMapMaxLod:ct?Qe.length-1:null,envMapSize:ct?Qe[0].width:null,aoMap:wt,lightMap:Dt,bumpMap:kt,normalMap:Et,displacementMap:Ht,emissiveMap:cn,normalMapObjectSpace:Et&&d.normalMapType===Vd,normalMapTangentSpace:Et&&d.normalMapType===Oc,packedNormalMap:Et&&d.normalMapType===Oc&&Sb(d.normalMap.format),metalnessMap:hn,roughnessMap:Yn,anisotropy:k,anisotropyMap:Qt,clearcoat:$n,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:vt,diffuseRoughnessMap:ae,dispersion:$t,retroreflection:ye,iridescence:Rt,iridescenceMap:se,iridescenceThicknessMap:de,sheen:We,sheenColorMap:me,sheenRoughnessMap:Q,specularMap:ne,specularColorMap:pe,specularIntensityMap:Oe,transmission:Je,transmissionMap:C,thicknessMap:te,gradientMap:re,opaque:d.transparent===!1&&d.blending===Gr&&d.alphaToCoverage===!1,alphaMap:ue,alphaTest:ve,alphaHash:we,combine:d.combine,mapUv:Ne&&g(d.map.channel),aoMapUv:wt&&g(d.aoMap.channel),lightMapUv:Dt&&g(d.lightMap.channel),bumpMapUv:kt&&g(d.bumpMap.channel),normalMapUv:Et&&g(d.normalMap.channel),displacementMapUv:Ht&&g(d.displacementMap.channel),emissiveMapUv:cn&&g(d.emissiveMap.channel),metalnessMapUv:hn&&g(d.metalnessMap.channel),roughnessMapUv:Yn&&g(d.roughnessMap.channel),anisotropyMapUv:Qt&&g(d.anisotropyMap.channel),clearcoatMapUv:R&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:b&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:se&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:de&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:me&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:Q&&g(d.sheenRoughnessMap.channel),specularMapUv:ne&&g(d.specularMap.channel),specularColorMapUv:pe&&g(d.specularColorMap.channel),specularIntensityMapUv:Oe&&g(d.specularIntensityMap.channel),transmissionMapUv:C&&g(d.transmissionMap.channel),thicknessMapUv:te&&g(d.thicknessMap.channel),alphaMapUv:ue&&g(d.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Et||k),vertexNormals:!!z.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(Ne||ue),fog:!!O,useFog:d.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||z.attributes.normal===void 0&&Et===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:he,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:U,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter((Se)=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ne&&d.map.isVideoTexture===!0&&ut.getTransfer(d.map.colorSpace)===At,decodeVideoTextureEmissive:cn&&d.emissiveMap.isVideoTexture===!0&&ut.getTransfer(d.emissiveMap.colorSpace)===At,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===ei,flipSided:d.side===on,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Re&&d.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&d.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function v(d){let x=[];if(d.shaderID)x.push(d.shaderID);else x.push(d.customVertexShaderID),x.push(d.customFragmentShaderID);if(d.defines!==void 0)for(let E in d.defines)x.push(E),x.push(d.defines[E]);if(d.isRawShaderMaterial===!1)p(x,d),m(x,d);return x.push(d.customProgramCacheKey),x.join()}function p(d,x){d.push(x.precision),d.push(x.outputColorSpace),d.push(x.envMapMode),d.push(x.envMapPMREM),d.push(x.envMapMaxLod),d.push(x.envMapSize),d.push(x.mapUv),d.push(x.alphaMapUv),d.push(x.lightMapUv),d.push(x.aoMapUv),d.push(x.bumpMapUv),d.push(x.normalMapUv),d.push(x.displacementMapUv),d.push(x.emissiveMapUv),d.push(x.metalnessMapUv),d.push(x.roughnessMapUv),d.push(x.anisotropyMapUv),d.push(x.clearcoatMapUv),d.push(x.clearcoatNormalMapUv),d.push(x.clearcoatRoughnessMapUv),d.push(x.diffuseRoughnessMapUv),d.push(x.iridescenceMapUv),d.push(x.iridescenceThicknessMapUv),d.push(x.sheenColorMapUv),d.push(x.sheenRoughnessMapUv),d.push(x.specularMapUv),d.push(x.specularColorMapUv),d.push(x.specularIntensityMapUv),d.push(x.transmissionMapUv),d.push(x.thicknessMapUv),d.push(x.combine),d.push(x.fogExp2),d.push(x.sizeAttenuation),d.push(x.morphTargetsCount),d.push(x.numSunLights),d.push(x.numDirLights),d.push(x.numPointLights),d.push(x.numSpotLights),d.push(x.numSpotLightMaps),d.push(x.numHemiLights),d.push(x.numRectAreaLights),d.push(x.numSunLightShadows),d.push(x.numDirLightShadows),d.push(x.numPointLightShadows),d.push(x.numSpotLightShadows),d.push(x.numSpotLightShadowsWithMaps),d.push(x.numLightProbeGrids),d.push(x.shadowMapType),d.push(x.toneMapping),d.push(x.numClippingPlanes),d.push(x.numClipIntersection),d.push(x.depthPacking)}function m(d,x){if(o.disableAll(),x.instancing)o.enable(0);if(x.instancingColor)o.enable(1);if(x.instancingMorph)o.enable(2);if(x.matcap)o.enable(3);if(x.envMap)o.enable(4);if(x.normalMapObjectSpace)o.enable(5);if(x.normalMapTangentSpace)o.enable(6);if(x.clearcoat)o.enable(7);if(x.iridescence)o.enable(8);if(x.alphaTest)o.enable(9);if(x.vertexColors)o.enable(10);if(x.vertexAlphas)o.enable(11);if(x.vertexUv1s)o.enable(12);if(x.vertexUv2s)o.enable(13);if(x.vertexUv3s)o.enable(14);if(x.vertexTangents)o.enable(15);if(x.anisotropy)o.enable(16);if(x.alphaHash)o.enable(17);if(x.batching)o.enable(18);if(x.dispersion)o.enable(19);if(x.retroreflection)o.enable(24);if(x.diffuseRoughness)o.enable(25);if(x.batchingColor)o.enable(20);if(x.gradientMap)o.enable(21);if(x.packedNormalMap)o.enable(22);if(x.vertexNormals)o.enable(23);if(d.push(o.mask),o.disableAll(),x.fog)o.enable(0);if(x.useFog)o.enable(1);if(x.flatShading)o.enable(2);if(x.logarithmicDepthBuffer)o.enable(3);if(x.reversedDepthBuffer)o.enable(4);if(x.skinning)o.enable(5);if(x.morphTargets)o.enable(6);if(x.morphNormals)o.enable(7);if(x.morphColors)o.enable(8);if(x.premultipliedAlpha)o.enable(9);if(x.shadowMapEnabled)o.enable(10);if(x.doubleSided)o.enable(11);if(x.flipSided)o.enable(12);if(x.useDepthPacking)o.enable(13);if(x.dithering)o.enable(14);if(x.transmission)o.enable(15);if(x.sheen)o.enable(16);if(x.opaque)o.enable(17);if(x.pointsUvs)o.enable(18);if(x.decodeVideoTexture)o.enable(19);if(x.decodeVideoTextureEmissive)o.enable(20);if(x.alphaToCoverage)o.enable(21);if(x.numLightProbeGrids>0)o.enable(22);if(x.hasPositionAttribute)o.enable(23);d.push(o.mask)}function M(d){let x=u[d.type],E;if(x){let I=_i[x];E=nf.clone(I.uniforms)}else E=d.uniforms;return E}function T(d,x){let E=h.get(x);if(E!==void 0)++E.usedTimes;else E=new yb(e,x,d,s),c.push(E),h.set(x,E);return E}function S(d){if(--d.usedTimes===0){let x=c.indexOf(d);c[x]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function w(d){a.remove(d)}function A(){a.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:M,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:A}}function wb(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Tb(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Ef(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Rf(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u){let g=0;if(u.isInstancedMesh)g+=2;if(u.isSkinnedMesh)g+=1;return g}function a(u,g,_,v,p,m){let M=e[t];if(M===void 0)M={id:u.id,object:u,geometry:g,material:_,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:m},e[t]=M;else M.id=u.id,M.object=u,M.geometry=g,M.material=_,M.materialVariant=o(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=p,M.group=m;return t++,M}function l(u,g,_,v,p,m,M){if(M.reversedDepth===!0)p=-p;let T=a(u,g,_,v,p,m);if(_.transmission>0)i.push(T);else if(_.transparent===!0)s.push(T);else n.push(T)}function c(u,g,_,v,p,m){let M=a(u,g,_,v,p,m);if(_.transmission>0)i.unshift(M);else if(_.transparent===!0)s.unshift(M);else n.unshift(M)}function h(u,g){if(n.length>1)n.sort(u||Tb);if(i.length>1)i.sort(g||Ef);if(s.length>1)s.sort(g||Ef)}function f(){for(let u=t,g=e.length;u<g;u++){let _=e[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Ab(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new Rf,e.set(i,[o]);else if(s>=r.length)o=new Rf,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Eb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new D,color:new nt};break;case"SpotLight":n={position:new D,direction:new D,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new nt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":n={color:new nt,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=n,n}}}function Rb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Cb=0;function Pb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Ib(e){let t=new Eb,n=Rb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new yt,o=new yt;function a(c){let h=0,f=0,u=0,g=0,_=0,v=0,p=0,m=0,M=0,T=0,S=0,w=0,A=0,d=0,x=0,E=0;c.sort(Pb);for(let P=0,H=c.length;P<H;P++){let O=c[P],{color:z,intensity:Z,distance:B}=O,N=null;if(O.shadow&&O.shadow.map)if(O.shadow.map.texture.format===ws)N=O.shadow.map.texture;else N=O.shadow.map.depthTexture||O.shadow.map.texture;if(O.isAmbientLight)h+=z.r*Z,f+=z.g*Z,u+=z.b*Z;else if(O.isSunLight){let V=t.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,j=n.get(O);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[_]=j,i.sunShadowMap[_]=N;let be=G.getViewportCount();for(let U=0;U<be;U++)i.sunShadowMatrix[v+U]=G.getMatrix(U),i.sunShadowCascade[v+U]=G._cascadeData[U];v+=be,_++}i.sun[g]=V,g++}else if(O.isDirectionalLight){let V=t.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,j=n.get(O);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=O.shadow.matrix,w++}i.directional[p]=V,p++}else if(O.isSpotLight){let V=t.get(O);V.position.setFromMatrixPosition(O.matrixWorld),V.color.copy(z).multiplyScalar(Z),V.distance=B,V.coneCos=Math.cos(O.angle),V.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),V.decay=O.decay,i.spot[M]=V;let G=O.shadow;if(O.map){if(i.spotLightMap[x]=O.map,x++,G.updateMatrices(O),O.castShadow)E++}if(i.spotLightMatrix[M]=G.matrix,O.castShadow){let j=n.get(O);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,i.spotShadow[M]=j,i.spotShadowMap[M]=N,d++}M++}else if(O.isRectAreaLight){let V=t.get(O);V.color.copy(z).multiplyScalar(Z),V.halfWidth.set(O.width*0.5,0,0),V.halfHeight.set(0,O.height*0.5,0),i.rectArea[T]=V,T++}else if(O.isPointLight){let V=t.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),V.distance=O.distance,V.decay=O.decay,O.castShadow){let G=O.shadow,j=n.get(O);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,j.shadowCameraNear=G.camera.near,j.shadowCameraFar=G.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=N,i.pointShadowMatrix[m]=O.shadow.matrix,A++}i.point[m]=V,m++}else if(O.isHemisphereLight){let V=t.get(O);V.skyColor.copy(O.color).multiplyScalar(Z),V.groundColor.copy(O.groundColor).multiplyScalar(Z),i.hemi[S]=V,S++}}if(T>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2;else i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;if(I.sunLength!==g||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==M||I.rectAreaLength!==T||I.hemiLength!==S||I.numSunShadows!==_||I.numDirectionalShadows!==w||I.numPointShadows!==A||I.numSpotShadows!==d||I.numSpotMaps!==x)i.sun.length=g,i.directional.length=p,i.spot.length=M,i.rectArea.length=T,i.point.length=m,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+x-E,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=E,I.sunLength=g,I.directionalLength=p,I.pointLength=m,I.spotLength=M,I.rectAreaLength=T,I.hemiLength=S,I.numSunShadows=_,I.numDirectionalShadows=w,I.numPointShadows=A,I.numSpotShadows=d,I.numSpotMaps=x,i.version=Cb++}function l(c,h){let f=0,u=0,g=0,_=0,v=0,p=0,m=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let S=c[M];if(S.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(S.isSpotLight){let w=i.spot[_];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),_++}else if(S.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(S.width*0.5,0,0),w.halfHeight.set(0,S.height*0.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let w=i.point[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),g++}else if(S.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Cf(e){let t=new Ib(e),n=[],i=[],s=[];function r(f){h.camera=f,n.length=0,i.length=0,s.length=0}function o(f){if(f.isLightProbeGrid)s.push(f);else n.push(f)}function a(f){i.push(f)}function l(){t.setup(n),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(n,f)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Db(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;if(o===void 0)a=new Cf(e),t.set(s,[a]);else if(r>=o.length)a=new Cf(e),o.push(a);else a=o[r];return a}function i(){t=new WeakMap}return{get:n,dispose:i}}var Lb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nb=`uniform sampler2D shadow_pass;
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
}`,Ub=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Fb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Pf=new yt,eo=new D,Ah=new D;function Ob(e,t,n){let i=new bs,s=new Ee,r=new Ee,o=new Nt,a=new lh,l=new ch,c={},h=n.maxTextureSize,f={[or]:on,[on]:or,[ei]:ei},u=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:Lb,fragmentShader:Nb}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new gn;_.setAttribute("position",new ui(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let v=new Ot(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let m=this.type;this.render=function(A,d,x){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(A.length===0)return;if(this.type===ra)Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr;let E=e.getRenderTarget(),I=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),H=e.state;if(H.setBlending(ys),H.buffers.depth.getReversed()===!0)H.buffers.color.setClear(0,0,0,0);else H.buffers.color.setClear(1,1,1,1);H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=m!==this.type;if(O)d.traverse(function(z){if(z.material)if(Array.isArray(z.material))z.material.forEach((Z)=>Z.needsUpdate=!0);else z.material.needsUpdate=!0});for(let z=0,Z=A.length;z<Z;z++){let B=A[z],N=B.shadow;if(N===void 0){Ge("WebGLShadowMap:",B,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let V=N.getFrameExtents();if(s.multiply(V),r.copy(N.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/V.x),s.x=r.x*V.x,N.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/V.y),s.y=r.y*V.y,N.mapSize.y=r.y}let G=e.state.buffers.depth.getReversed();if(N.camera._reversedDepth=G,N.map===null||O===!0){if(N.map!==null){if(N.map.depthTexture!==null)N.map.depthTexture.dispose(),N.map.depthTexture=null;N.map.dispose()}if(this.type===rr){if(B.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Bn(s.x,s.y,{format:ws,type:pi,minFilter:On,magFilter:On,generateMipmaps:!1}),N.map.texture.name=B.name+".shadowMap",N.map.depthTexture=new Zi(s.x,s.y,fi),N.map.depthTexture.name=B.name+".shadowMapDepth",N.map.depthTexture.format=Ms,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=En,N.map.depthTexture.magFilter=En}else{if(B.isPointLight)N.map=new za(s.x),N.map.depthTexture=new Ma(s.x,Yi);else N.map=new Bn(s.x,s.y),N.map.depthTexture=new Zi(s.x,s.y,Yi);if(N.map.depthTexture.name=B.name+".shadowMap",N.map.depthTexture.format=Ms,this.type===zr)N.map.depthTexture.compareFunction=G?Gc:zc,N.map.depthTexture.minFilter=On,N.map.depthTexture.magFilter=On;else N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=En,N.map.depthTexture.magFilter=En}N.camera.updateProjectionMatrix()}if(N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y))N.map.setSize(s.x,s.y);let j=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();if(B.isPointLight!==!0)N.updateMatrices(B,x);let be=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:x.layers;for(let U=0;U<j;U++){let L=N.getCamera(U);if(B.isPointLight){let{camera:J,matrix:ie}=N,ee=B.distance||J.far;if(ee!==J.far)J.far=ee,J.updateProjectionMatrix();eo.setFromMatrixPosition(B.matrixWorld),J.position.copy(eo),Ah.copy(J.position),Ah.add(Ub[U]),J.up.copy(Fb[U]),J.lookAt(Ah),J.updateMatrixWorld(),ie.makeTranslation(-eo.x,-eo.y,-eo.z),Pf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Pf,J.coordinateSystem,J.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)e.setRenderTarget(N.map,U),e.clear();else{if(U===0)e.setRenderTarget(N.map),e.clear();let J=N.getViewport(U);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),H.viewport(o)}i=N.getFrustum(U),S(d,x,L,B,be,this.type)}if(N.isPointLightShadow!==!0&&this.type===rr)M(N,x);N.needsUpdate=!1}m=this.type,p.needsUpdate=!1,e.setRenderTarget(E,I,P)};function M(A,d){let x=t.update(v);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Bn(s.x,s.y,{format:ws,type:pi});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(d,null,x,u,v,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(d,null,x,g,v,null)}function T(A,d,x,E){let I=null,P=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)I=P;else if(I=x.isPointLight===!0?l:a,e.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let H=I.uuid,O=d.uuid,z=c[H];if(z===void 0)z={},c[H]=z;let Z=z[O];if(Z===void 0)Z=I.clone(),z[O]=Z,d.addEventListener("dispose",w);I=Z}if(I.visible=d.visible,I.wireframe=d.wireframe,E===rr)I.side=d.shadowSide!==null?d.shadowSide:d.side;else I.side=d.shadowSide!==null?d.shadowSide:f[d.side];if(I.alphaMap=d.alphaMap,I.alphaTest=d.alphaToCoverage===!0?0.5:d.alphaTest,I.map=d.map,I.clipShadows=d.clipShadows,I.clippingPlanes=d.clippingPlanes,I.clipIntersection=d.clipIntersection,I.displacementMap=d.displacementMap,I.displacementScale=d.displacementScale,I.displacementBias=d.displacementBias,I.wireframeLinewidth=d.wireframeLinewidth,I.linewidth=d.linewidth,x.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let H=e.properties.get(I);H.light=x}return I}function S(A,d,x,E,I,P){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&P===rr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);let z=t.update(A),Z=A.material;if(Array.isArray(Z)){let B=z.groups;for(let N=0,V=B.length;N<V;N++){let G=B[N],j=Z[G.materialIndex];if(j&&j.visible){let be=T(A,j,E,P);A.onBeforeShadow(e,A,d,x,z,be,G),e.renderBufferDirect(x,null,z,be,A,G),A.onAfterShadow(e,A,d,x,z,be,G)}}}else if(Z.visible){let B=T(A,Z,E,P);A.onBeforeShadow(e,A,d,x,z,B,null),e.renderBufferDirect(x,null,z,B,A,null),A.onAfterShadow(e,A,d,x,z,B,null)}}}let O=A.children;for(let z=0,Z=O.length;z<Z;z++)S(O[z],d,x,E,I,P)}function w(A){A.target.removeEventListener("dispose",w);for(let x in c){let E=c[x],I=A.target.uuid;if(I in E)E[I].dispose(),delete E[I]}}}function Bb(e,t){function n(){let C=!1,te=new Nt,re=null,ue=new Nt(0,0,0,0);return{setMask:function(ve){if(re!==ve&&!C)e.colorMask(ve,ve,ve,ve),re=ve},setLocked:function(ve){C=ve},setClear:function(ve,we,Re,fe,Qe){if(Qe===!0)ve*=fe,we*=fe,Re*=fe;if(te.set(ve,we,Re,fe),ue.equals(te)===!1)e.clearColor(ve,we,Re,fe),ue.copy(te)},reset:function(){C=!1,re=null,ue.set(-1,0,0,0)}}}function i(){let C=!1,te=!1,re=null,ue=null,ve=null;return{setReversed:function(we){if(te!==we){let Re=t.get("EXT_clip_control");if(we)Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT);else Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT);te=we;let fe=ve;ve=null,this.setClear(fe)}},getReversed:function(){return te},setTest:function(we){if(we)he(e.DEPTH_TEST);else Fe(e.DEPTH_TEST)},setMask:function(we){if(re!==we&&!C)e.depthMask(we),re=we},setFunc:function(we){if(te)we=jd[we];if(ue!==we){switch(we){case Md:e.depthFunc(e.NEVER);break;case wd:e.depthFunc(e.ALWAYS);break;case Td:e.depthFunc(e.LESS);break;case Yl:e.depthFunc(e.LEQUAL);break;case Ad:e.depthFunc(e.EQUAL);break;case Ed:e.depthFunc(e.GEQUAL);break;case Rd:e.depthFunc(e.GREATER);break;case Cd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=we}},setLocked:function(we){C=we},setClear:function(we){if(ve!==we){if(ve=we,te)we=1-we;e.clearDepth(we)}},reset:function(){C=!1,re=null,ue=null,ve=null,te=!1}}}function s(){let C=!1,te=null,re=null,ue=null,ve=null,we=null,Re=null,fe=null,Qe=null;return{setTest:function(De){if(!C)if(De)he(e.STENCIL_TEST);else Fe(e.STENCIL_TEST)},setMask:function(De){if(te!==De&&!C)e.stencilMask(De),te=De},setFunc:function(De,Se,st){if(re!==De||ue!==Se||ve!==st)e.stencilFunc(De,Se,st),re=De,ue=Se,ve=st},setOp:function(De,Se,st){if(we!==De||Re!==Se||fe!==st)e.stencilOp(De,Se,st),we=De,Re=Se,fe=st},setLocked:function(De){C=De},setClear:function(De){if(Qe!==De)e.clearStencil(De),Qe=De},reset:function(){C=!1,te=null,re=null,ue=null,ve=null,we=null,Re=null,fe=null,Qe=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},g=new WeakMap,_=[],v=null,p=!1,m=null,M=null,T=null,S=null,w=null,A=null,d=null,x=new nt(0,0,0),E=0,I=!1,P=null,H=null,O=null,z=null,Z=null,B=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,G=e.getParameter(e.VERSION);if(G.indexOf("WebGL")!==-1)V=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=V>=1;else if(G.indexOf("OpenGL ES")!==-1)V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=V>=2;let j=null,be={},U=e.getParameter(e.SCISSOR_BOX),L=e.getParameter(e.VIEWPORT),J=new Nt().fromArray(U),ie=new Nt().fromArray(L);function ee(C,te,re,ue){let ve=new Uint8Array(4),we=e.createTexture();e.bindTexture(C,we),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Re=0;Re<re;Re++)if(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texImage3D(te,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,ve);else e.texImage2D(te+Re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ve);return we}let oe={};oe[e.TEXTURE_2D]=ee(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(e.DEPTH_TEST),o.setFunc(Yl),Et(!1),Ht(Vl),he(e.CULL_FACE),Dt(ys);function he(C){if(h[C]!==!0)e.enable(C),h[C]=!0}function Fe(C){if(h[C]!==!1)e.disable(C),h[C]=!1}function Ae(C,te){if(C===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===te&&u[e.READ_FRAMEBUFFER]===te)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,te),u[e.DRAW_FRAMEBUFFER]=te,u[e.READ_FRAMEBUFFER]=te,!0}if(u[C]===te)return!1;return e.bindFramebuffer(C,te),u[C]=te,!0}function Ne(C){if(C===e.FRAMEBUFFER)C=e.DRAW_FRAMEBUFFER;return u[C]||null}function qe(C,te){let re=_,ue=!1;if(C){if(re=g.get(te),re===void 0)re=[],g.set(te,re);let ve=C.textures;if(re.length!==ve.length||re[0]!==e.COLOR_ATTACHMENT0){for(let we=0,Re=ve.length;we<Re;we++)re[we]=e.COLOR_ATTACHMENT0+we;re.length=ve.length,ue=!0}}else if(re[0]!==e.BACK)re[0]=e.BACK,ue=!0;if(ue)e.drawBuffers(re)}function je(C){if(v!==C)return e.useProgram(C),v=C,!0;return!1}let ct={[ar]:e.FUNC_ADD,[sd]:e.FUNC_SUBTRACT,[rd]:e.FUNC_REVERSE_SUBTRACT};ct[od]=e.MIN,ct[ad]=e.MAX;let wt={[ld]:e.ZERO,[cd]:e.ONE,[hd]:e.SRC_COLOR,[dd]:e.SRC_ALPHA,[xd]:e.SRC_ALPHA_SATURATE,[gd]:e.DST_COLOR,[pd]:e.DST_ALPHA,[ud]:e.ONE_MINUS_SRC_COLOR,[fd]:e.ONE_MINUS_SRC_ALPHA,[_d]:e.ONE_MINUS_DST_COLOR,[md]:e.ONE_MINUS_DST_ALPHA,[bd]:e.CONSTANT_COLOR,[yd]:e.ONE_MINUS_CONSTANT_COLOR,[vd]:e.CONSTANT_ALPHA,[Sd]:e.ONE_MINUS_CONSTANT_ALPHA};function Dt(C,te,re,ue,ve,we,Re,fe,Qe,De){if(C===ys){if(p===!0)Fe(e.BLEND),p=!1;return}if(p===!1)he(e.BLEND),p=!0;if(C!==id){if(C!==m||De!==I){if(M!==ar||w!==ar)e.blendEquation(e.FUNC_ADD),M=ar,w=ar;if(De)switch(C){case Gr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wl:e.blendFunc(e.ONE,e.ONE);break;case Xl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ql:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:He("WebGLState: Invalid blending: ",C);break}else switch(C){case Gr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Xl:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",C);break}T=null,S=null,A=null,d=null,x.set(0,0,0),E=0,m=C,I=De}return}if(ve=ve||te,we=we||re,Re=Re||ue,te!==M||ve!==w)e.blendEquationSeparate(ct[te],ct[ve]),M=te,w=ve;if(re!==T||ue!==S||we!==A||Re!==d)e.blendFuncSeparate(wt[re],wt[ue],wt[we],wt[Re]),T=re,S=ue,A=we,d=Re;if(fe.equals(x)===!1||Qe!==E)e.blendColor(fe.r,fe.g,fe.b,Qe),x.copy(fe),E=Qe;m=C,I=!1}function kt(C,te){C.side===ei?Fe(e.CULL_FACE):he(e.CULL_FACE);let re=C.side===on;if(te)re=!re;Et(re),C.blending===Gr&&C.transparent===!1?Dt(ys):Dt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let ue=C.stencilWrite;if(a.setTest(ue),ue)a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass);hn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):Fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Et(C){if(P!==C){if(C)e.frontFace(e.CW);else e.frontFace(e.CCW);P=C}}function Ht(C){if(C!==td){if(he(e.CULL_FACE),C!==H)if(C===Vl)e.cullFace(e.BACK);else if(C===nd)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Fe(e.CULL_FACE);H=C}function cn(C){if(C!==O){if(N)e.lineWidth(C);O=C}}function hn(C,te,re){if(C){if(he(e.POLYGON_OFFSET_FILL),z!==te||Z!==re){if(z=te,Z=re,o.getReversed())te=-te,re=-re;e.polygonOffset(te,re)}}else Fe(e.POLYGON_OFFSET_FILL)}function Yn(C){if(C)he(e.SCISSOR_TEST);else Fe(e.SCISSOR_TEST)}function k(C){if(C===void 0)C=e.TEXTURE0+B-1;if(j!==C)e.activeTexture(C),j=C}function $n(C,te,re){if(re===void 0)if(j===null)re=e.TEXTURE0+B-1;else re=j;let ue=be[re];if(ue===void 0)ue={type:void 0,texture:void 0},be[re]=ue;if(ue.type!==C||ue.texture!==te){if(j!==re)e.activeTexture(re),j=re;e.bindTexture(C,te||oe[C]),ue.type=C,ue.texture=te}}function vt(){let C=be[j];if(C!==void 0&&C.type!==void 0)e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0}function $t(){try{e.compressedTexImage2D(...arguments)}catch(C){He("WebGLState:",C)}}function ye(){try{e.compressedTexImage3D(...arguments)}catch(C){He("WebGLState:",C)}}function Rt(){try{e.texSubImage2D(...arguments)}catch(C){He("WebGLState:",C)}}function We(){try{e.texSubImage3D(...arguments)}catch(C){He("WebGLState:",C)}}function Je(){try{e.compressedTexSubImage2D(...arguments)}catch(C){He("WebGLState:",C)}}function Qt(){try{e.compressedTexSubImage3D(...arguments)}catch(C){He("WebGLState:",C)}}function R(){try{e.texStorage2D(...arguments)}catch(C){He("WebGLState:",C)}}function b(){try{e.texStorage3D(...arguments)}catch(C){He("WebGLState:",C)}}function W(){try{e.texImage2D(...arguments)}catch(C){He("WebGLState:",C)}}function ae(){try{e.texImage3D(...arguments)}catch(C){He("WebGLState:",C)}}function se(C){if(f[C]!==void 0)return f[C];else return e.getParameter(C)}function de(C,te){if(f[C]!==te)e.pixelStorei(C,te),f[C]=te}function me(C){if(J.equals(C)===!1)e.scissor(C.x,C.y,C.z,C.w),J.copy(C)}function Q(C){if(ie.equals(C)===!1)e.viewport(C.x,C.y,C.z,C.w),ie.copy(C)}function ne(C,te){let re=c.get(te);if(re===void 0)re=new WeakMap,c.set(te,re);let ue=re.get(C);if(ue===void 0)ue=e.getUniformBlockIndex(te,C.name),e.uniformBlockBinding(te,ue,ue),re.set(C,ue)}function pe(C,te,re){let ve=c.get(te).get(C);if(l[ve]!==re)e.bindBufferBase(e.UNIFORM_BUFFER,ve,re),l[ve]=re}function Oe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,be={},u={},l={},g=new WeakMap,_=[],v=null,p=!1,m=null,M=null,T=null,S=null,w=null,A=null,d=null,x=new nt(0,0,0),E=0,I=!1,P=null,H=null,O=null,z=null,Z=null,J.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:Fe,bindFramebuffer:Ae,getBoundFramebuffer:Ne,drawBuffers:qe,useProgram:je,setBlending:Dt,setMaterial:kt,setFlipSided:Et,setCullFace:Ht,setLineWidth:cn,setPolygonOffset:hn,setScissorTest:Yn,activeTexture:k,bindTexture:$n,unbindTexture:vt,compressedTexImage2D:$t,compressedTexImage3D:ye,texImage2D:W,texImage3D:ae,pixelStorei:de,getParameter:se,updateUBOMapping:ne,uniformBlockBinding:pe,texStorage2D:R,texStorage3D:b,texSubImage2D:Rt,texSubImage3D:We,compressedTexSubImage2D:Je,compressedTexSubImage3D:Qt,scissor:me,viewport:Q,reset:Oe}}function kb(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,f=new Set,u,g=new WeakMap,_=new Set,v=new FinalizationRegistry((R)=>_.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function m(R,b){return p?new OffscreenCanvas(R,b):nr("canvas")}function M(R,b,W){let ae=1,se=Qt(R);if(se.width>W||se.height>W)ae=W/Math.max(se.width,se.height);if(ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let de=Math.floor(ae*se.width),me=Math.floor(ae*se.height);if(u===void 0)u=m(de,me);let Q=b?m(de,me):u;return Q.width=de,Q.height=me,Q.getContext("2d").drawImage(R,0,0,de,me),Ge("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+de+"x"+me+")."),Q}else{if("data"in R)Ge("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+").");return R}return R}function T(R){if(R.type===fi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return R.generateMipmaps}function S(R){e.generateMipmap(R)}function w(R){if(R.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function A(R,b,W,ae,se,de=!1){if(R!==null){if(e[R]!==void 0)return e[R];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me;if(ae){if(me=t.get("EXT_texture_norm16"),!me)Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Q=b;if(b===e.RED){if(W===e.FLOAT)Q=e.R32F;if(W===e.HALF_FLOAT)Q=e.R16F;if(W===e.UNSIGNED_BYTE)Q=e.R8;if(W===e.UNSIGNED_SHORT&&me)Q=me.R16_EXT;if(W===e.SHORT&&me)Q=me.R16_SNORM_EXT}if(b===e.RED_INTEGER){if(W===e.UNSIGNED_BYTE)Q=e.R8UI;if(W===e.UNSIGNED_SHORT)Q=e.R16UI;if(W===e.UNSIGNED_INT)Q=e.R32UI;if(W===e.BYTE)Q=e.R8I;if(W===e.SHORT)Q=e.R16I;if(W===e.INT)Q=e.R32I}if(b===e.RG){if(W===e.FLOAT)Q=e.RG32F;if(W===e.HALF_FLOAT)Q=e.RG16F;if(W===e.UNSIGNED_BYTE)Q=e.RG8;if(W===e.UNSIGNED_SHORT&&me)Q=me.RG16_EXT;if(W===e.SHORT&&me)Q=me.RG16_SNORM_EXT}if(b===e.RG_INTEGER){if(W===e.UNSIGNED_BYTE)Q=e.RG8UI;if(W===e.UNSIGNED_SHORT)Q=e.RG16UI;if(W===e.UNSIGNED_INT)Q=e.RG32UI;if(W===e.BYTE)Q=e.RG8I;if(W===e.SHORT)Q=e.RG16I;if(W===e.INT)Q=e.RG32I}if(b===e.RGB_INTEGER){if(W===e.UNSIGNED_BYTE)Q=e.RGB8UI;if(W===e.UNSIGNED_SHORT)Q=e.RGB16UI;if(W===e.UNSIGNED_INT)Q=e.RGB32UI;if(W===e.BYTE)Q=e.RGB8I;if(W===e.SHORT)Q=e.RGB16I;if(W===e.INT)Q=e.RGB32I}if(b===e.RGBA_INTEGER){if(W===e.UNSIGNED_BYTE)Q=e.RGBA8UI;if(W===e.UNSIGNED_SHORT)Q=e.RGBA16UI;if(W===e.UNSIGNED_INT)Q=e.RGBA32UI;if(W===e.BYTE)Q=e.RGBA8I;if(W===e.SHORT)Q=e.RGBA16I;if(W===e.INT)Q=e.RGBA32I}if(b===e.RGB){if(W===e.UNSIGNED_SHORT&&me)Q=me.RGB16_EXT;if(W===e.SHORT&&me)Q=me.RGB16_SNORM_EXT;if(W===e.UNSIGNED_INT_5_9_9_9_REV)Q=e.RGB9_E5;if(W===e.UNSIGNED_INT_10F_11F_11F_REV)Q=e.R11F_G11F_B10F}if(b===e.RGBA){let ne=de?kc:ut.getTransfer(se);if(W===e.FLOAT)Q=e.RGBA32F;if(W===e.HALF_FLOAT)Q=e.RGBA16F;if(W===e.UNSIGNED_BYTE)Q=ne===At?e.SRGB8_ALPHA8:e.RGBA8;if(W===e.UNSIGNED_SHORT&&me)Q=me.RGBA16_EXT;if(W===e.SHORT&&me)Q=me.RGBA16_SNORM_EXT;if(W===e.UNSIGNED_SHORT_4_4_4_4)Q=e.RGBA4;if(W===e.UNSIGNED_SHORT_5_5_5_1)Q=e.RGB5_A1}if(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)t.get("EXT_color_buffer_float");return Q}function d(R,b){let W;if(R){if(b===null||b===Yi||b===Ss)W=e.DEPTH24_STENCIL8;else if(b===fi)W=e.DEPTH32F_STENCIL8;else if(b===Xr)W=e.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===Yi||b===Ss)W=e.DEPTH_COMPONENT24;else if(b===fi)W=e.DEPTH_COMPONENT32F;else if(b===Xr)W=e.DEPTH_COMPONENT16;return W}function x(R,b){if(T(R)===!0||R.isFramebufferTexture&&R.minFilter!==En&&R.minFilter!==On)return Math.log2(Math.max(b.width,b.height))+1;else if(R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return b.mipmaps.length;else return 1}function E(R){let b=new WeakRef(R);i.get(R).__ref=b,_.add(b),v.register(R,b,b)}function I(R){let b=i.get(R).__ref;if(b===void 0)return;_.delete(b),v.unregister(b)}function P(R){O(R.target)}function H(R){z(R.target)}function O(R){if(R.removeEventListener("dispose",P),I(R),B(R),R.isVideoTexture)h.delete(R);if(R.isHTMLTexture)f.delete(R)}function z(R){R.removeEventListener("dispose",H),I(R),V(R)}function Z(){for(let R of _){let b=R.deref();if(b===void 0)continue;if(b.isRenderTarget===!0)z(b);else O(b)}_.clear(),f.clear()}function B(R){let b=i.get(R);if(b.__webglInit===void 0)return;let W=R.source,ae=g.get(W);if(ae){let se=ae[b.__cacheKey];if(se.usedTimes--,se.usedTimes===0)N(R);if(Object.keys(ae).length===0)g.delete(W)}i.remove(R)}function N(R){let b=i.get(R);e.deleteTexture(b.__webglTexture);let W=R.source,ae=g.get(W);delete ae[b.__cacheKey],o.memory.textures--}function V(R){let b=i.get(R);if(b.__depthDisposeCallback)b.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R)O(W);if(R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(b.__webglFramebuffer[se]))for(let de=0;de<b.__webglFramebuffer[se].length;de++)e.deleteFramebuffer(b.__webglFramebuffer[se][de]);else e.deleteFramebuffer(b.__webglFramebuffer[se]);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer[se])}else{if(Array.isArray(b.__webglFramebuffer))for(let se=0;se<b.__webglFramebuffer.length;se++)e.deleteFramebuffer(b.__webglFramebuffer[se]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)e.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let se=0;se<b.__webglColorRenderbuffer.length;se++)if(b.__webglColorRenderbuffer[se])e.deleteRenderbuffer(b.__webglColorRenderbuffer[se])}if(b.__webglDepthRenderbuffer)e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ae=R.textures;for(let se=0,de=ae.length;se<de;se++){let me=i.get(ae[se]);if(me.__webglTexture)e.deleteTexture(me.__webglTexture),o.memory.textures--;i.remove(ae[se])}i.remove(R)}let G=0;function j(){G=0}function be(){return G}function U(R){G=R}function L(){let R=G;if(R>=s.maxTextures)Ge("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures);return G+=1,R}function J(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ie(R,b){let W=i.get(R);if(R.isVideoTexture)We(R);if(R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ae=R.image;if(ae===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(W,R,b);return}}else if(R.isExternalTexture)W.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+b)}function ee(R,b){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Dt(W,R,b);return}else if(R.isExternalTexture)W.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+b)}function oe(R,b){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Dt(W,R,b);return}n.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+b)}function he(R,b){let W=i.get(R);if(R.version>0&&W.__version!==R.version){kt(W,R,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+b)}let Fe={[Ld]:e.REPEAT,[oa]:e.CLAMP_TO_EDGE,[Nd]:e.MIRRORED_REPEAT},Ae={[En]:e.NEAREST,[aa]:e.NEAREST_MIPMAP_NEAREST,[ec]:e.NEAREST_MIPMAP_LINEAR,[On]:e.LINEAR,[Ud]:e.LINEAR_MIPMAP_NEAREST,[lr]:e.LINEAR_MIPMAP_LINEAR},Ne={[Wd]:e.NEVER,[Hc]:e.ALWAYS,[Xd]:e.LESS,[zc]:e.LEQUAL,[qd]:e.EQUAL,[Gc]:e.GEQUAL,[Yd]:e.GREATER,[$d]:e.NOTEQUAL};function qe(R,b){let{magFilter:W,minFilter:ae}=b;if(b.type===fi&&b.format!==Ms&&b.format!==Ii&&t.has("OES_texture_float_linear")===!1){if(W!==En||ae!==En&&ae!==aa)hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");W=En,ae=ae!==En&&ae!==On&&b.mipmaps.length>0?aa:En}if(e.texParameteri(R,e.TEXTURE_WRAP_S,Fe[b.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,Fe[b.wrapT]),R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texParameteri(R,e.TEXTURE_WRAP_R,Fe[b.wrapR]);if(e.texParameteri(R,e.TEXTURE_MAG_FILTER,Ae[W]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,Ae[ae]),b.compareFunction)e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Ne[b.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===En)return;if(b.minFilter!==ec&&b.minFilter!==lr)return;if(b.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let se=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function je(R,b){let W=!1;if(R.__webglInit===void 0)R.__webglInit=!0,b.addEventListener("dispose",P),E(b);let ae=b.source,se=g.get(ae);if(se===void 0)se={},g.set(ae,se);let de=J(b);if(de!==R.__cacheKey){if(se[de]===void 0)se[de]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,W=!0;se[de].usedTimes++;let me=se[R.__cacheKey];if(me!==void 0){if(se[R.__cacheKey].usedTimes--,me.usedTimes===0)N(b)}R.__cacheKey=de,R.__webglTexture=se[de].texture}return W}function ct(R,b,W){return Math.floor(Math.floor(R/W)/b)}function wt(R,b,W,ae){let de=R.updateRanges;if(de.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,W,ae,b.data);else{de.sort((Oe,C)=>Oe.start-C.start);let me=0;for(let Oe=1;Oe<de.length;Oe++){let C=de[me],te=de[Oe],re=C.start+C.count,ue=ct(te.start,b.width,4),ve=ct(C.start,b.width,4);if(te.start<=re+1&&ue===ve&&ct(te.start+te.count-1,b.width,4)===ue)C.count=Math.max(C.count,te.start+te.count-C.start);else++me,de[me]=te}de.length=me+1;let Q=n.getParameter(e.UNPACK_ROW_LENGTH),ne=n.getParameter(e.UNPACK_SKIP_PIXELS),pe=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let Oe=0,C=de.length;Oe<C;Oe++){let te=de[Oe],re=Math.floor(te.start/4),ue=Math.ceil(te.count/4),ve=re%b.width,we=Math.floor(re/b.width),Re=ue,fe=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(e.UNPACK_SKIP_ROWS,we),n.texSubImage2D(e.TEXTURE_2D,0,ve,we,Re,1,W,ae,b.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Q),n.pixelStorei(e.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(e.UNPACK_SKIP_ROWS,pe)}}function Dt(R,b,W){let ae=e.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)ae=e.TEXTURE_2D_ARRAY;if(b.isData3DTexture)ae=e.TEXTURE_3D;let se=je(R,b),de=b.source;n.bindTexture(ae,R.__webglTexture,e.TEXTURE0+W);let me=i.get(de);if(de.version!==me.__version||se===!0){if(n.activeTexture(e.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let fe=ut.getPrimaries(ut.workingColorSpace),Qe=b.colorSpace===Ts?null:ut.getPrimaries(b.colorSpace),De=b.colorSpace===Ts||fe===Qe?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let ne=M(b.image,!1,s.maxTextureSize);ne=Je(b,ne);let pe=r.convert(b.format,b.colorSpace),Oe=r.convert(b.type),C=A(b.internalFormat,pe,Oe,b.normalized,b.colorSpace,b.isVideoTexture);qe(ae,b);let te,re=b.mipmaps,ue=b.isVideoTexture!==!0,ve=me.__version===void 0||se===!0,we=de.dataReady,Re=x(b,ne);if(b.isDepthTexture){if(C=d(b.format===Ii,b.type),ve)if(ue)n.texStorage2D(e.TEXTURE_2D,1,C,ne.width,ne.height);else n.texImage2D(e.TEXTURE_2D,0,C,ne.width,ne.height,0,pe,Oe,null)}else if(b.isDataTexture)if(re.length>0){if(ue&&ve)n.texStorage2D(e.TEXTURE_2D,Re,C,re[0].width,re[0].height);for(let fe=0,Qe=re.length;fe<Qe;fe++)if(te=re[fe],ue){if(we)n.texSubImage2D(e.TEXTURE_2D,fe,0,0,te.width,te.height,pe,Oe,te.data)}else n.texImage2D(e.TEXTURE_2D,fe,C,te.width,te.height,0,pe,Oe,te.data);b.generateMipmaps=!1}else if(ue){if(ve)n.texStorage2D(e.TEXTURE_2D,Re,C,ne.width,ne.height);if(we)wt(b,ne,pe,Oe)}else n.texImage2D(e.TEXTURE_2D,0,C,ne.width,ne.height,0,pe,Oe,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(ue&&ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Re,C,re[0].width,re[0].height,ne.depth);for(let fe=0,Qe=re.length;fe<Qe;fe++)if(te=re[fe],b.format!==Pi)if(pe!==null)if(ue){if(we)if(b.layerUpdates.size>0){let De=wh(te.width,te.height,b.format,b.type);for(let Se of b.layerUpdates){let st=te.data.subarray(Se*De/te.data.BYTES_PER_ELEMENT,(Se+1)*De/te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,Se,te.width,te.height,1,pe,st)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,te.width,te.height,ne.depth,pe,te.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,fe,C,te.width,te.height,ne.depth,0,te.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ue){if(we)n.texSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,te.width,te.height,ne.depth,pe,Oe,te.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,fe,C,te.width,te.height,ne.depth,0,pe,Oe,te.data);if(b.layerUpdates.size>0)b.clearLayerUpdates()}else{if(ue&&ve)n.texStorage2D(e.TEXTURE_2D,Re,C,re[0].width,re[0].height);for(let fe=0,Qe=re.length;fe<Qe;fe++)if(te=re[fe],b.format!==Pi)if(pe!==null)if(ue){if(we)n.compressedTexSubImage2D(e.TEXTURE_2D,fe,0,0,te.width,te.height,pe,te.data)}else n.compressedTexImage2D(e.TEXTURE_2D,fe,C,te.width,te.height,0,te.data);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ue){if(we)n.texSubImage2D(e.TEXTURE_2D,fe,0,0,te.width,te.height,pe,Oe,te.data)}else n.texImage2D(e.TEXTURE_2D,fe,C,te.width,te.height,0,pe,Oe,te.data)}else if(b.isDataArrayTexture)if(ue){if(ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Re,C,ne.width,ne.height,ne.depth);if(we)if(b.layerUpdates.size>0){let fe=wh(ne.width,ne.height,b.format,b.type);for(let Qe of b.layerUpdates){let De=ne.data.subarray(Qe*fe/ne.data.BYTES_PER_ELEMENT,(Qe+1)*fe/ne.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Qe,ne.width,ne.height,1,pe,Oe,De)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,pe,Oe,ne.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,C,ne.width,ne.height,ne.depth,0,pe,Oe,ne.data);else if(b.isData3DTexture)if(ue){if(ve)n.texStorage3D(e.TEXTURE_3D,Re,C,ne.width,ne.height,ne.depth);if(we)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,pe,Oe,ne.data)}else n.texImage3D(e.TEXTURE_3D,0,C,ne.width,ne.height,ne.depth,0,pe,Oe,ne.data);else if(b.isFramebufferTexture){if(ve)if(ue)n.texStorage2D(e.TEXTURE_2D,Re,C,ne.width,ne.height);else{let fe=ne.width,Qe=ne.height;for(let De=0;De<Re;De++)n.texImage2D(e.TEXTURE_2D,De,C,fe,Qe,0,pe,Oe,null),fe>>=1,Qe>>=1}}else if(b.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let fe=e.canvas;if(fe.getAttribute("content")!=="drawable")fe.setAttribute("content","drawable");if(!ne.hasAttribute("drawable"))ne.setAttribute("drawable","");if(ne.parentNode!==fe){fe.appendChild(ne),f.add(b),fe.onpaint=(st)=>{let zt=st.changedElements;for(let Ln of f)if(zt.includes(Ln.image))Ln.needsUpdate=!0},fe.requestPaint();return}let Qe;try{Qe=fe.getElementImageDefaultSize(ne)}catch(st){if(st.name!=="InvalidStateError")throw st;fe.requestPaint();return}let De=Math.ceil(Qe.width),Se=Math.ceil(Qe.height);if(De===0||Se===0)return;if(ve||R.__width!==De||R.__height!==Se)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,De,Se,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=De,R.__height=Se;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ne,{width:De,height:Se}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(re.length>0){if(ue&&ve){let fe=Qt(re[0]);n.texStorage2D(e.TEXTURE_2D,Re,C,fe.width,fe.height)}for(let fe=0,Qe=re.length;fe<Qe;fe++)if(te=re[fe],ue){if(we)n.texSubImage2D(e.TEXTURE_2D,fe,0,0,pe,Oe,te)}else n.texImage2D(e.TEXTURE_2D,fe,C,pe,Oe,te);b.generateMipmaps=!1}else if(ue){if(ve){let fe=Qt(ne);n.texStorage2D(e.TEXTURE_2D,Re,C,fe.width,fe.height)}if(we)n.texSubImage2D(e.TEXTURE_2D,0,0,0,pe,Oe,ne)}else n.texImage2D(e.TEXTURE_2D,0,C,pe,Oe,ne);if(T(b)&&b.mipmapsAutoUpdate===!0)S(ae);if(me.__version=de.version,b.onUpdate)b.onUpdate(b)}R.__version=b.version}function kt(R,b,W){if(b.image.length!==6)return;let ae=je(R,b),se=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+W);let de=i.get(se);if(se.version!==de.__version||ae===!0){n.activeTexture(e.TEXTURE0+W);let me=ut.getPrimaries(ut.workingColorSpace),Q=b.colorSpace===Ts?null:ut.getPrimaries(b.colorSpace),ne=b.colorSpace===Ts||me===Q?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let pe=b.isCompressedTexture||b.image[0].isCompressedTexture,Oe=b.image[0]&&b.image[0].isDataTexture,C=[];for(let Se=0;Se<6;Se++){if(!pe&&!Oe)C[Se]=M(b.image[Se],!0,s.maxCubemapSize);else C[Se]=Oe?b.image[Se].image:b.image[Se];C[Se]=Je(b,C[Se])}let te=C[0],re=r.convert(b.format,b.colorSpace),ue=r.convert(b.type),ve=A(b.internalFormat,re,ue,b.normalized,b.colorSpace),we=b.isVideoTexture!==!0,Re=de.__version===void 0||ae===!0,fe=se.dataReady,Qe=x(b,te);qe(e.TEXTURE_CUBE_MAP,b);let De;if(b.isDepthTexture){if(ve=d(b.format===Ii,b.type),Re)if(we)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ve,te.width,te.height);else for(let Se=0;Se<6;Se++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,te.width,te.height,0,re,ue,null)}else if(pe){if(we&&Re)n.texStorage2D(e.TEXTURE_CUBE_MAP,Qe,ve,te.width,te.height);for(let Se=0;Se<6;Se++){De=C[Se].mipmaps;for(let st=0;st<De.length;st++){let zt=De[st];if(b.format!==Pi)if(re!==null)if(we){if(fe)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st,0,0,zt.width,zt.height,re,zt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st,ve,zt.width,zt.height,0,zt.data);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(we){if(fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st,0,0,zt.width,zt.height,re,ue,zt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st,ve,zt.width,zt.height,0,re,ue,zt.data)}}}else{if(De=b.mipmaps,we&&Re){if(De.length>0)Qe++;let Se=Qt(C[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Qe,ve,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Oe){if(we){if(fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,C[Se].width,C[Se].height,re,ue,C[Se].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,C[Se].width,C[Se].height,0,re,ue,C[Se].data);for(let st=0;st<De.length;st++){let Ln=De[st].image[Se].image;if(we){if(fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st+1,0,0,Ln.width,Ln.height,re,ue,Ln.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st+1,ve,Ln.width,Ln.height,0,re,ue,Ln.data)}}else{if(we){if(fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,re,ue,C[Se])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,re,ue,C[Se]);for(let st=0;st<De.length;st++){let zt=De[st];if(we){if(fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st+1,0,0,re,ue,zt.image[Se])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,st+1,ve,re,ue,zt.image[Se])}}}if(T(b)&&b.mipmapsAutoUpdate===!0)S(e.TEXTURE_CUBE_MAP);if(de.__version=se.version,b.onUpdate)b.onUpdate(b)}R.__version=b.version}function Et(R,b,W,ae,se,de){let me=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),ne=A(W.internalFormat,me,Q,W.normalized,W.colorSpace),pe=i.get(b),Oe=i.get(W);if(Oe.__renderTarget=b,!pe.__hasExternalTextures){let C=Math.max(1,b.width>>de),te=Math.max(1,b.height>>de);if(se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY)n.texImage3D(se,de,ne,C,te,b.depth,0,me,Q,null);else n.texImage2D(se,de,ne,C,te,0,me,Q,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,R),Rt(b))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,se,Oe.__webglTexture,0,ye(b));else if(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ae,se,Oe.__webglTexture,de);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ht(R,b,W){if(e.bindRenderbuffer(e.RENDERBUFFER,R),b.depthBuffer){let ae=b.depthTexture,se=ae&&ae.isDepthTexture?ae.type:null,de=d(b.stencilBuffer,se),me=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(Rt(b))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(b),de,b.width,b.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(b),de,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,de,b.width,b.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,me,e.RENDERBUFFER,R)}else{let ae=b.textures;for(let se=0;se<ae.length;se++){let de=ae[se],me=r.convert(de.format,de.colorSpace),Q=r.convert(de.type),ne=A(de.internalFormat,me,Q,de.normalized,de.colorSpace);if(Rt(b))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(b),ne,b.width,b.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(b),ne,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,ne,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function cn(R,b,W){let ae=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(b.depthTexture);se.__renderTarget=b;let de=ae?b.depthTexture.image[0]:b.depthTexture.image;if(!se.__webglTexture||de.width!==b.width||de.height!==b.height)de.width=b.width,de.height=b.height,b.depthTexture.needsUpdate=!0;if(ae)he(b.depthTexture,0);else ie(b.depthTexture,0);let me=se.__webglTexture,Q=ye(b),ne=ae?e.TEXTURE_CUBE_MAP_POSITIVE_X+W:e.TEXTURE_2D,pe=b.depthTexture.format===Ii?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ms)if(Rt(b))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,pe,ne,me,0,Q);else e.framebufferTexture2D(e.FRAMEBUFFER,pe,ne,me,0);else if(b.depthTexture.format===Ii)if(Rt(b))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,pe,ne,me,0,Q);else e.framebufferTexture2D(e.FRAMEBUFFER,pe,ne,me,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(R){let b=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let ae=R.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(ae){let se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ae.removeEventListener("dispose",se)};ae.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=ae}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let ae=0;ae<6;ae++)cn(b.__webglFramebuffer[ae],R,ae);else if(R.texture.mipmaps.length>0)cn(b.__webglFramebuffer[0],R,0);else cn(b.__webglFramebuffer,R,0);else if(W){b.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[ae]),b.__webglDepthbuffer[ae]===void 0)b.__webglDepthbuffer[ae]=e.createRenderbuffer(),Ht(b.__webglDepthbuffer[ae],R,!1);else{let se=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=b.__webglDepthbuffer[ae];e.bindRenderbuffer(e.RENDERBUFFER,de),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,de)}}else{if(R.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer);if(b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),Ht(b.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,de),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,de)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Yn(R,b,W){let ae=i.get(R);if(b!==void 0)Et(ae.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(W!==void 0)hn(R)}function k(R){let b=R.texture,W=i.get(R),ae=i.get(b);R.addEventListener("dispose",H),E(R);let se=R.textures,de=R.isWebGLCubeRenderTarget===!0,me=se.length>1;if(!me){if(ae.__webglTexture===void 0)ae.__webglTexture=e.createTexture();ae.__version=b.version,o.memory.textures++}if(de){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let ne=0;ne<b.mipmaps.length;ne++)W.__webglFramebuffer[Q][ne]=e.createFramebuffer()}else W.__webglFramebuffer[Q]=e.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)W.__webglFramebuffer[Q]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(me)for(let Q=0,ne=se.length;Q<ne;Q++){let pe=i.get(se[Q]);if(pe.__webglTexture===void 0)pe.__webglTexture=e.createTexture(),o.memory.textures++}if(R.samples>0&&Rt(R)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<se.length;Q++){let ne=se[Q];W.__webglColorRenderbuffer[Q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let pe=r.convert(ne.format,ne.colorSpace),Oe=r.convert(ne.type),C=A(ne.internalFormat,pe,Oe,ne.normalized,ne.colorSpace,R.isXRRenderTarget===!0),te=ye(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,te,C,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer)W.__webglDepthRenderbuffer=e.createRenderbuffer(),Ht(W.__webglDepthRenderbuffer,R,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(de){n.bindTexture(e.TEXTURE_CUBE_MAP,ae.__webglTexture),qe(e.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)Et(W.__webglFramebuffer[Q][ne],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ne);else Et(W.__webglFramebuffer[Q],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);if(T(b))S(e.TEXTURE_CUBE_MAP);else if(b.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}else if(me){for(let Q=0,ne=se.length;Q<ne;Q++){let pe=se[Q],Oe=i.get(pe),C=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)C=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(C,Oe.__webglTexture),qe(C,pe),Et(W.__webglFramebuffer,R,pe,e.COLOR_ATTACHMENT0+Q,C,0),T(pe))S(C)}n.unbindTexture()}else{let Q=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)Q=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Q,ae.__webglTexture),qe(Q,b),b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)Et(W.__webglFramebuffer[ne],R,b,e.COLOR_ATTACHMENT0,Q,ne);else Et(W.__webglFramebuffer,R,b,e.COLOR_ATTACHMENT0,Q,0);if(T(b))S(Q);else if(b.mipmaps.length>0)e.texParameteri(Q,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}if(R.depthBuffer)hn(R)}function $n(R){let b=R.textures;for(let W=0,ae=b.length;W<ae;W++){let se=b[W];if(T(se)&&se.mipmapsAutoUpdate===!0){let de=w(R),me=i.get(se).__webglTexture;n.bindTexture(de,me),S(de),n.unbindTexture()}}}let vt=[];function $t(R){if(R.samples>0){if(Rt(R)===!1){let{textures:b,width:W,height:ae}=R,se=e.COLOR_BUFFER_BIT,de=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=i.get(R),Q=b.length>1;if(Q)for(let pe=0;pe<b.length;pe++)n.bindFramebuffer(e.FRAMEBUFFER,me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let pe=0;pe<b.length;pe++){if(R.resolveDepthBuffer){if(R.depthBuffer)se|=e.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)se|=e.STENCIL_BUFFER_BIT}if(Q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,me.__webglColorRenderbuffer[pe]);let Oe=i.get(b[pe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Oe,0)}if(e.blitFramebuffer(0,0,W,ae,0,0,W,ae,se,e.NEAREST),l===!0){if(vt.length=0,vt.push(e.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1)vt.push(de);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,vt)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Q)for(let pe=0;pe<b.length;pe++){n.bindFramebuffer(e.FRAMEBUFFER,me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.RENDERBUFFER,me.__webglColorRenderbuffer[pe]);let Oe=i.get(b[pe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.TEXTURE_2D,Oe,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function ye(R){return Math.min(s.maxSamples,R.samples)}function Rt(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function We(R){let b=o.render.frame;if(h.get(R)!==b)h.set(R,b),R.update()}function Je(R,b){let{colorSpace:W,format:ae,type:se}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return b;if(W!==Bc&&W!==Ts)if(ut.getTransfer(W)===At){if(ae!==Pi||se!==ti)Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else He("WebGLTextures: Unsupported texture color space:",W);return b}function Qt(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)c.width=R.displayWidth,c.height=R.displayHeight;else c.width=R.width,c.height=R.height;return c}this.allocateTextureUnit=L,this.resetTextureUnits=j,this.getTextureUnits=be,this.setTextureUnits=U,this.setTexture2D=ie,this.setTexture2DArray=ee,this.setTexture3D=oe,this.setTextureCube=he,this.rebindTextures=Yn,this.setupRenderTarget=k,this.updateRenderTargetMipmap=$n,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Rt,this.dispose=Z}function zb(e,t){function n(i,s=Ts){let r,o=ut.getTransfer(s);if(i===ti)return e.UNSIGNED_BYTE;if(i===nc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ic)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Bd)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===kd)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fd)return e.BYTE;if(i===Od)return e.SHORT;if(i===Xr)return e.UNSIGNED_SHORT;if(i===tc)return e.INT;if(i===Yi)return e.UNSIGNED_INT;if(i===fi)return e.FLOAT;if(i===pi)return e.HALF_FLOAT;if(i===zd)return e.ALPHA;if(i===Gd)return e.RGB;if(i===Pi)return e.RGBA;if(i===Ms)return e.DEPTH_COMPONENT;if(i===Ii)return e.DEPTH_STENCIL;if(i===Hd)return e.RED;if(i===sc)return e.RED_INTEGER;if(i===ws)return e.RG;if(i===rc)return e.RG_INTEGER;if(i===oc)return e.RGBA_INTEGER;if(i===la||i===ca||i===ha||i===ua)if(o===At)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ac||i===lc||i===cc||i===hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uc||i===dc||i===fc||i===pc||i===mc||i===da||i===gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uc||i===dc)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===pc)return r.COMPRESSED_R11_EAC;if(i===mc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===da)return r.COMPRESSED_RG11_EAC;if(i===gc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_c||i===xc||i===bc||i===yc||i===vc||i===Sc||i===Mc||i===wc||i===Tc||i===Ac||i===Ec||i===Rc||i===Cc||i===Pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_c)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ac)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ic||i===Dc||i===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ic)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nc||i===Uc||i===fa||i===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ss)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Gb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hb=`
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

}`;class Yf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wa(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Ui({vertexShader:Gb,fragmentShader:Hb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Rn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $f extends mi{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,f=null,u=null,g=null,_=typeof XRWebGLBinding<"u",v=new Yf,p={},m=t.getContextAttributes(),M=null,T=null,S=[],w=[],A=new Ee,d=null,x=null,E=new rn;E.viewport=new Nt;let I=new rn;I.viewport=new Nt;let P=[E,I],H=new vh,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let J=S[L];if(J===void 0)J=new Zr,S[L]=J;return J.getTargetRaySpace()},this.getControllerGrip=function(L){let J=S[L];if(J===void 0)J=new Zr,S[L]=J;return J.getGripSpace()},this.getHand=function(L){let J=S[L];if(J===void 0)J=new Zr,S[L]=J;return J.getHandSpace()};function Z(L){let J=w.indexOf(L.inputSource);if(J===-1)return;let ie=S[J];if(ie!==void 0)ie.update(L.inputSource,L.frame,l||r),ie.dispatchEvent({type:L.type,data:L.inputSource})}function B(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",N);for(let L=0;L<S.length;L++){let J=w[L];if(J===null)continue;w[L]=null,S[L].disconnect(J)}O=null,z=null,v.reset();for(let L in p)delete p[L];if(e.setRenderTarget(M),u=null,f=null,h=null,i=null,T=null,U.stop(),n.isPresenting=!1,e.setPixelRatio(d),e.setSize(A.width,A.height,!1),x!==null){let L=x.camera;L.fov=x.fov,L.zoom=x.zoom,L.updateProjectionMatrix(),x=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){if(s=L,n.isPresenting===!0)Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){if(o=L,n.isPresenting===!0)Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){if(h===null&&_)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(L){if(i=L,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",B),i.addEventListener("inputsourceschange",N),m.xrCompatible!==!0)await t.makeXRCompatible();if(d=e.getPixelRatio(),e.getSize(A),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new Bn(u.framebufferWidth,u.framebufferHeight,{format:Pi,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ie=null,ee=null,oe=null;if(m.depth)oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?Ii:Ms,ee=m.stencil?Ss:Yi;let he={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(he),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new Bn(f.textureWidth,f.textureHeight,{format:Pi,type:ti,depthTexture:new Zi(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),U.setContext(i),U.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(L){for(let J=0;J<L.removed.length;J++){let ie=L.removed[J],ee=w.indexOf(ie);if(ee>=0)w[ee]=null,S[ee].disconnect(ie)}for(let J=0;J<L.added.length;J++){let ie=L.added[J],ee=w.indexOf(ie);if(ee===-1){for(let he=0;he<S.length;he++)if(he>=w.length){w.push(ie),ee=he;break}else if(w[he]===null){w[he]=ie,ee=he;break}if(ee===-1)break}let oe=S[ee];if(oe)oe.connect(ie)}}function V(L,J){if(J===null)L.matrixWorld.copy(L.matrix);else L.matrixWorld.multiplyMatrices(J.matrixWorld,L.matrix);L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(i===null)return;let{near:J,far:ie}=L;if(v.texture!==null){if(v.depthNear>0)J=v.depthNear;if(v.depthFar>0)ie=v.depthFar}if(H.near=I.near=E.near=J,H.far=I.far=E.far=ie,O!==H.near||z!==H.far)i.updateRenderState({depthNear:H.near,depthFar:H.far}),O=H.near,z=H.far;H.layers.mask=L.layers.mask|6,E.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;let ee=L.parent,oe=H.cameras;V(H,ee);for(let he=0;he<oe.length;he++)V(oe[he],ee);if(H.projectionMatrix.copy(E.projectionMatrix),H.projectionMatrixInverse.copy(E.projectionMatrixInverse),x===null&&L.isPerspectiveCamera)x={camera:L,fov:L.fov,zoom:L.zoom};G(L,H,ee)};function G(L,J,ie){if(ie===null)L.matrix.copy(J.matrixWorld);else L.matrix.copy(ie.matrixWorld),L.matrix.invert(),L.matrix.multiply(J.matrixWorld);if(L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(J.projectionMatrix),L.projectionMatrixInverse.copy(J.projectionMatrixInverse),L.isPerspectiveCamera)L.fov=sr*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1}this.getCamera=function(){return H},this.getFoveation=function(){if(f===null&&u===null)return;return a},this.setFoveation=function(L){if(a=L,f!==null)f.fixedFoveation=L;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=L},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(H)},this.getCameraTexture=function(L){return p[L]};let j=null;function be(L,J){if(c=J.getViewerPose(l||r),g=J,c!==null){let ie=c.views;if(u!==null)e.setRenderTargetFramebuffer(T,u.framebuffer),e.setRenderTarget(T);let ee=!1;if(ie.length!==H.cameras.length)H.cameras.length=0,ee=!0;for(let Ae=0;Ae<ie.length;Ae++){let Ne=ie[Ae],qe=null;if(u!==null)qe=u.getViewport(Ne);else{let ct=h.getViewSubImage(f,Ne);if(qe=ct.viewport,Ae===0)e.setRenderTargetTextures(T,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(T)}let je=P[Ae];if(je===void 0)je=new rn,je.layers.enable(Ae),je.viewport=new Nt,P[Ae]=je;if(je.matrix.fromArray(Ne.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Ne.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(qe.x,qe.y,qe.width,qe.height),Ae===0)H.matrix.copy(je.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale);if(ee===!0)H.cameras.push(je)}let oe=i.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Ae=h.getDepthInformation(ie[0]);if(Ae&&Ae.isValid&&Ae.texture)v.init(Ae,i.renderState)}if(oe&&oe.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Ae=0;Ae<ie.length;Ae++){let Ne=ie[Ae].camera;if(Ne){let qe=p[Ne];if(!qe)qe=new wa,p[Ne]=qe;let je=h.getCameraImage(Ne);qe.sourceTexture=je}}}}for(let ie=0;ie<S.length;ie++){let ee=w[ie],oe=S[ie];if(ee!==null&&oe!==void 0)oe.update(ee,J,l||r)}if(j)j(L,J);if(J.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:J});g=null}let U=new If;U.setAnimationLoop(be),this.setAnimationLoop=function(L){j=L},this.dispose=function(){}}}var Vb=new yt,Zf=new $e;Zf.set(-1,0,0,0,1,0,0,0,1);function Wb(e,t){function n(p,m){if(p.matrixAutoUpdate===!0)p.updateMatrix();m.value.copy(p.matrix)}function i(p,m){if(m.color.getRGB(p.fogColor.value,oh(e)),m.isFog)p.fogNear.value=m.near,p.fogFar.value=m.far;else if(m.isFogExp2)p.fogDensity.value=m.density}function s(p,m,M,T,S){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(p,m);else if(m.isMeshLambertMaterial){if(r(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(p,m),f(p,m);else if(m.isMeshPhongMaterial){if(r(p,m),h(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(p,m),u(p,m),m.isMeshPhysicalMaterial)g(p,m,S)}else if(m.isMeshMatcapMaterial)r(p,m),_(p,m);else if(m.isMeshDepthMaterial)r(p,m);else if(m.isMeshDistanceMaterial)r(p,m),v(p,m);else if(m.isMeshNormalMaterial)r(p,m);else if(m.isLineBasicMaterial){if(o(p,m),m.isLineDashedMaterial)a(p,m)}else if(m.isPointsMaterial)l(p,m,M,T);else if(m.isSpriteMaterial)c(p,m);else if(m.isShadowMaterial)p.color.value.copy(m.color),p.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(p,m){if(p.opacity.value=m.opacity,m.color)p.diffuse.value.copy(m.color);if(m.emissive)p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.bumpMap){if(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===on)p.bumpScale.value*=-1}if(m.normalMap){if(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===on)p.normalScale.value.negate()}if(m.displacementMap)p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias;if(m.emissiveMap)p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform);if(m.specularMap)p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest;let M=t.get(m),{envMap:T,envMapRotation:S}=M;if(T){if(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Vb.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(Zf);p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio}if(m.lightMap)p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform);if(m.aoMap)p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform)}function o(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map)p.map.value=m.map,n(m.map,p.mapTransform)}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,T){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=T*0.5,m.map)p.map.value=m.map,n(m.map,p.uvTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function c(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,0.0001)}function f(p,m){if(m.gradientMap)p.gradientMap.value=m.gradientMap}function u(p,m){if(p.metalness.value=m.metalness,m.metalnessMap)p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=m.roughness,m.roughnessMap)p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform);if(m.envMap)p.envMapIntensity.value=m.envMapIntensity}function g(p,m,M){if(p.ior.value=m.ior,m.diffuseRoughness>0){if(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(m.sheen>0){if(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform);if(m.sheenRoughnessMap)p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform);if(m.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on)p.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)p.dispersion.value=m.dispersion;if(m.retroreflectivity>0)p.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform);if(m.iridescenceThicknessMap)p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(m.transmission>0){if(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap)p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=m.thickness,m.thicknessMap)p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap)p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform);if(m.specularIntensityMap)p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform)}function _(p,m){if(m.matcap)p.matcap.value=m.matcap}function v(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xb(e,t,n,i){let s={},r={};function o(M,T){let S=T.program;i.uniformBlockBinding(M,S,s[M.id])}function a(M,T){let S=s[M.id];if(S===void 0)_(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",p);let w=T.program;i.updateUBOMapping(M,w);let A=t.render.frame;if(r[M.id]!==A)c(M),r[M.id]=A}function l(M){let T=e.createBuffer(),{__size:S,usage:w}=M;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,S,w),e.bindBuffer(e.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],{uniforms:S,__cache:w}=M;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let A=0,d=S.length;A<d;A++){let x=S[A];if(Array.isArray(x))for(let E=0,I=x.length;E<I;E++)h(x[E],A,E,w);else h(x,A,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(M,T,S,w){if(u(M,T,S,w)===!0){let{__offset:A,value:d}=M;if(Array.isArray(d)){let x=0;for(let E=0;E<d.length;E++){let I=d[E],P=v(I,!0);f(I,M.__data,x),x+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,M.__data)}}function f(M,T,S){if(typeof M==="number"||typeof M==="boolean")T[S]=M;else if(M.isMatrix3)T[S]=M.elements[0],T[S+1]=M.elements[1],T[S+2]=M.elements[2],T[S+3]=0,T[S+4]=M.elements[3],T[S+5]=M.elements[4],T[S+6]=M.elements[5],T[S+7]=0,T[S+8]=M.elements[6],T[S+9]=M.elements[7],T[S+10]=M.elements[8],T[S+11]=0;else if(ArrayBuffer.isView(M))T.set(M.subarray(0,T.length-S),S);else M.toArray(T,S)}function u(M,T,S,w){let A=M.value,d=T+"_"+S;if(Array.isArray(A)){if(w[d]===void 0)w[d]=[];let x=w[d],E=!1;for(let I=0;I<A.length;I++)if(g(A[I],x,I)===!0)E=!0;return E}return g(A,w,d)}function g(M,T,S){if(T[S]===void 0){if(typeof M==="number"||typeof M==="boolean")T[S]=M;else if(ArrayBuffer.isView(M))T[S]=M.slice();else T[S]=M.clone();return!0}else{let w=T[S];if(typeof M==="number"||typeof M==="boolean"){if(w!==M)return T[S]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(w.equals(M)===!1)return w.copy(M),!0}return!1}function _(M){let T=M.uniforms,S=0,w=16;for(let d=0,x=T.length;d<x;d++){let E=Array.isArray(T[d])?T[d]:[T[d]];for(let I=0,P=E.length;I<P;I++){let H=E[I],O=Array.isArray(H.value)?H.value:[H.value],z=Array.isArray(T[d])||Array.isArray(H.value),Z=S;for(let N=0,V=O.length;N<V;N++){let G=O[N],j=v(G,z),be=S%w,U=be%j.boundary,L=be+U;if(S+=U,L!==0&&w-L<j.storage)S+=w-L;if(N===0)Z=S;S+=j.storage}let B=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new B((S-Z)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Z}}let A=S%w;if(A>0)S+=w-A;return M.__size=S,M.__cache={},this}function v(M,T){let S={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")S.boundary=4,S.storage=4;else if(M.isVector2)S.boundary=8,S.storage=8;else if(M.isVector3||M.isColor)S.boundary=16,S.storage=12;else if(M.isVector4)S.boundary=16,S.storage=16;else if(M.isMatrix3)S.boundary=16,S.storage=48;else if(M.isMatrix4)S.boundary=16,S.storage=64;else if(M.isTexture)Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))S.boundary=16,S.storage=M.byteLength;else Ge("WebGLRenderer: Unsupported uniform value type.",M);if(T===!0)S.boundary=16,S.storage=Math.ceil(S.storage/16)*16;return S}function p(M){let T=M.target;T.removeEventListener("dispose",p),e.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let M in s)e.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var qb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function Yb(){if(gi===null)gi=new xa(qb,16,16,ws,pi),gi.name="DFG_LUT",gi.minFilter=On,gi.magFilter=On,gi.wrapS=oa,gi.wrapT=oa,gi.generateMipmaps=!1,gi.needsUpdate=!0;return gi}class Ch{constructor(e={}){let{canvas:t=Zd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:u=ti}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let _=u,v=new Set([oc,rc,sc]),p=new Set([ti,Yi,Xr,Ss,nc,ic]),m=new Uint32Array(4),M=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,A=[],d=[],x=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,P=null,H=null,O=null,z=null;this._outputColorSpace=qr;let Z=0,B=0,N=null,V=-1,G=null,j=new Nt,be=new Nt,U=null,L=new nt(0),J=0,{width:ie,height:ee}=t,oe=1,he=null,Fe=null,Ae=new Nt(0,0,ie,ee),Ne=new Nt(0,0,ie,ee),qe=!1,je=new bs,ct=new ya,wt=!1,Dt=!1,kt=new yt,Et=new D,Ht=new Nt,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},hn=!1;function Yn(){return N===null?oe:1}let k=n;function $n(y,F){return t.getContext(y,F)}let vt,$t,ye,Rt,We,Je,Qt,R,b,W,ae,se,de,me,Q,ne,pe,Oe,C,te,re,ue,ve;try{let y={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${ed}`);if(t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",De,!1),k===null){if(k=$n("webgl2",y),k===null)if($n("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(y){throw t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",De,!1),He("WebGLRenderer: "+y.message),y}function we(){if(vt=new sx(k),vt.init(),re=new zb(k,vt),$t=new Y_(k,vt,e,re),ye=new Bb(k,vt),$t.reversedDepthBuffer&&f)ye.buffers.depth.setReversed(!0);H=k.createFramebuffer(),O=k.createFramebuffer(),z=k.createFramebuffer(),Rt=new ax(k),We=new wb,Je=new kb(k,vt,ye,We,$t,re,Rt),Qt=new ix(E),R=new og(k),ue=new X_(k,R),b=new rx(k,R,Rt,ue),W=new cx(k,b,R,ue,Rt),Oe=new lx(k,$t,Je),Q=new $_(We),ae=new Mb(E,Qt,vt,$t,ue,Q),se=new Wb(E,We),de=new Ab,me=new Db(vt),pe=new W_(E,Qt,ye,W,g,a),ne=new Ob(E,W,$t),ve=new Xb(k,Rt,$t,ye),C=new q_(k,vt,Rt),te=new ox(k,vt,Rt),Rt.programs=ae.programs,E.capabilities=$t,E.extensions=vt,E.properties=We,E.renderLists=de,E.shadowMap=ne,E.state=ye,E.info=Rt}if(_!==ti)x=new ux(_,t.width,t.height,o,i,s);let Re=new $f(E,k);this.xr=Re,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let y=vt.get("WEBGL_lose_context");if(y)y.loseContext()},this.forceContextRestore=function(){let y=vt.get("WEBGL_lose_context");if(y)y.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(y){if(y===void 0||y===oe)return;oe=y,this.setSize(ie,ee,!1)},this.getSize=function(y){return y.set(ie,ee)},this.setSize=function(y,F,K=!0){if(Re.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ie=y,ee=F,t.width=Math.floor(y*oe),t.height=Math.floor(F*oe),K===!0)t.style.width=y+"px",t.style.height=F+"px";if(x!==null)x.setSize(t.width,t.height);this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(ie*oe,ee*oe).floor()},this.setDrawingBufferSize=function(y,F,K){if(ie=y,ee=F,oe=K,t.width=Math.floor(y*K),t.height=Math.floor(F*K),x!==null)x.setSize(t.width,t.height);this.setViewport(0,0,y,F)},this.setEffects=function(y){if(_===ti){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(j)},this.getViewport=function(y){return y.copy(Ae)},this.setViewport=function(y,F,K,X){if(y.isVector4)Ae.set(y.x,y.y,y.z,y.w);else Ae.set(y,F,K,X);ye.viewport(j.copy(Ae).multiplyScalar(Yn()).round())},this.getScissor=function(y){return y.copy(Ne)},this.setScissor=function(y,F,K,X){if(y.isVector4)Ne.set(y.x,y.y,y.z,y.w);else Ne.set(y,F,K,X);ye.scissor(be.copy(Ne).multiplyScalar(Yn()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(y){ye.setScissorTest(qe=y)},this.setOpaqueSort=function(y){he=y},this.setTransparentSort=function(y){Fe=y},this.getClearColor=function(y){return y.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,K=!0){let X=0;if(y){let Y=!1;if(N!==null){let ge=N.texture.format;Y=v.has(ge)}if(Y){let ge=N.texture.type,Ce=p.has(ge),_e=pe.getClearColor(),Te=pe.getClearAlpha(),{r:Be,g:Xe,b:ht}=_e;if(Ce)m[0]=Be,m[1]=Xe,m[2]=ht,m[3]=Te,k.clearBufferuiv(k.COLOR,0,m);else M[0]=Be,M[1]=Xe,M[2]=ht,M[3]=Te,k.clearBufferiv(k.COLOR,0,M)}else X|=k.COLOR_BUFFER_BIT}if(F)X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(K)X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(X!==0)k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),P=y},this.dispose=function(){if(t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",De,!1),x!==null)x.dispose();pe.dispose(),de.dispose(),me.dispose(),Je.dispose(),We.dispose(),Qt.dispose(),W.dispose(),b.dispose(),ue.dispose(),ve.dispose(),ae.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",uu),Re.removeEventListener("sessionend",du),us.stop()};function fe(y){y.preventDefault(),Xc("WebGLRenderer: Context Lost."),I=!0}function Qe(){Xc("WebGLRenderer: Context Restored."),I=!1;let y=Rt.autoReset,F=ne.enabled,K=ne.autoUpdate,X=ne.needsUpdate,Y=ne.type;we(),Rt.autoReset=y,ne.enabled=F,ne.autoUpdate=K,ne.needsUpdate=X,ne.type=Y}function De(y){He("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Se(y){let F=y.target;F.removeEventListener("dispose",Se),st(F)}function st(y){zt(y),We.remove(y)}function zt(y){let F=We.get(y).programs;if(F!==void 0){if(F.forEach(function(K){ae.releaseProgram(K)}),y.isShaderMaterial||y.isNodeMaterial)ae.releaseShaderCache(y)}}this.renderBufferDirect=function(y,F,K,X,Y,ge){if(F===null)F=cn;let Ce=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,_e=Kp(y,F,K,X,Y);ye.setMaterial(X,Ce);let Te=K.index,Be=1;if(X.wireframe===!0){if(Te=b.getWireframeAttribute(K),Te===void 0)return;Be=2}let Xe=K.drawRange,ht=K.attributes.position,Ie=Xe.start*Be,at=(Xe.start+Xe.count)*Be;if(ge!==null)Ie=Math.max(Ie,ge.start*Be),at=Math.min(at,(ge.start+ge.count)*Be);if(Te!==null)Ie=Math.max(Ie,0),at=Math.min(at,Te.count);else if(ht!==void 0&&ht!==null)Ie=Math.max(Ie,0),at=Math.min(at,ht.count);let Ft=at-Ie;if(Ft<0||Ft===1/0)return;ue.setup(Y,X,_e,K,Te);let Ct,Tt=C;if(Te!==null)Ct=R.get(Te),Tt=te,Tt.setIndex(Ct);if(Y.isMesh)if(X.wireframe===!0)ye.setLineWidth(X.wireframeLinewidth*Yn()),Tt.setMode(k.LINES);else Tt.setMode(k.TRIANGLES);else if(Y.isLine){let en=X.linewidth;if(en===void 0)en=1;if(ye.setLineWidth(en*Yn()),Y.isLineSegments)Tt.setMode(k.LINES);else if(Y.isLineLoop)Tt.setMode(k.LINE_LOOP);else Tt.setMode(k.LINE_STRIP)}else if(Y.isPoints)Tt.setMode(k.POINTS);else if(Y.isSprite)Tt.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(!vt.get("WEBGL_multi_draw")){let{_multiDrawStarts:en,_multiDrawCounts:Pe,_multiDrawCount:un}=Y,mt=Te?R.get(Te).bytesPerElement:1,ds=We.get(X).currentProgram.getUniforms();for(let tn=0;tn<un;tn++)ds.setValue(k,"_gl_DrawID",tn),Tt.render(en[tn]/mt,Pe[tn])}else Tt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)Tt.renderInstances(Ie,Ft,Y.count);else if(K.isInstancedBufferGeometry){let en=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Pe=Math.min(K.instanceCount,en);Tt.renderInstances(Ie,Ft,Pe)}else Tt.render(Ie,Ft)};function Ln(y,F,K,X){if(P!==null&&y.isNodeMaterial)P.setObject(X,y);if(wt===!0)Q.setState(y,K,!1);if(y.transparent===!0&&y.side===ei&&y.forceSinglePass===!1)y.side=on,y.needsUpdate=!0,Cr(y,F,X),y.side=or,y.needsUpdate=!0,Cr(y,F,X),y.side=ei;else Cr(y,F,X)}this.compile=function(y,F,K=null){if(K===null)K=y;if(P!==null)P.renderStart(y,F,K);if(w=me.get(K),w.init(F),d.push(w),K.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(F.layers)){if(w.pushLight(Y),Y.castShadow)w.pushShadow(Y)}}),y!==K)y.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(F.layers)){if(w.pushLight(Y),Y.castShadow)w.pushShadow(Y)}});if(w.setupLights(),P!==null)P.updateLights(w.state.lightsArray);if(Dt=this.localClippingEnabled,wt=Q.init(this.clippingPlanes,Dt),wt===!0)Q.setGlobalState(this.clippingPlanes,F);if(P!==null)ne.render(w.state.shadowsArray,K,F);let X=new Set;if(y.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ge=Y.material;if(ge)if(Array.isArray(ge))for(let Ce=0;Ce<ge.length;Ce++){let _e=ge[Ce];Ln(_e,K,F,Y),X.add(_e)}else Ln(ge,K,F,Y),X.add(ge)}),w=d.pop(),P!==null)P.renderEnd();return X},this.compileAsync=function(y,F,K=null){let X=this.compile(y,F,K);return new Promise((Y)=>{function ge(){if(X.forEach(function(Ce){let Te=We.get(Ce).currentProgram;if(Te===void 0||Te.isReady())X.delete(Ce)}),X.size===0){Y(y);return}setTimeout(ge,10)}if(vt.get("KHR_parallel_shader_compile")!==null)ge();else setTimeout(ge,10)})};let gl=null;function Zp(y){if(gl)gl(y)}function uu(){us.stop()}function du(){us.start()}let us=new If;if(us.setAnimationLoop(Zp),typeof self<"u")us.setContext(self);this.setAnimationLoop=function(y){gl=y,Re.setAnimationLoop(y),y===null?us.stop():us.start()},Re.addEventListener("sessionstart",uu),Re.addEventListener("sessionend",du),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(P!==null)P.renderStart(y,F);let K=Re.enabled===!0&&Re.isPresenting===!0,X=x!==null&&(N===null||K)&&x.begin(E,N);if(y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(F.parent===null&&F.matrixWorldAutoUpdate===!0)F.updateMatrixWorld();if(Re.enabled===!0&&Re.isPresenting===!0&&(x===null||x.isCompositing()===!1)){if(Re.cameraAutoUpdate===!0)Re.updateCamera(F);F=Re.getCamera()}if(y.isScene===!0)y.onBeforeRender(E,y,F,N);if(w=me.get(y,d.length),w.init(F),w.state.textureUnits=Je.getTextureUnits(),d.push(w),kt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera)ct.setFromArrayCamera(F);else je.setFromProjectionMatrix(kt,Wc,F.reversedDepth);if(Dt=this.localClippingEnabled,wt=Q.init(this.clippingPlanes,Dt),S=de.get(y,A.length),S.init(),A.push(S),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let Ce=E.xr.getDepthSensingMesh();if(Ce!==null)_l(Ce,F,-1/0,E.sortObjects)}if(_l(y,F,0,E.sortObjects),S.finish(),P!==null)P.updateLights(w.state.lightsArray);if(E.sortObjects===!0)S.sort(he,Fe);if(hn=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,hn)pe.addToRenderList(S,y);if(this.info.autoReset===!0)this.info.reset();if(wt===!0)Q.beginShadows();let Y=w.state.shadowsArray;if(ne.render(Y,y,F),wt===!0)Q.endShadows();if((X&&x.hasRenderPass())===!1){let Ce=S.opaque,_e=S.transmissive;if(w.setupLights(),F.isArrayCamera){let Te=F.cameras;if(_e.length>0)for(let Be=0,Xe=Te.length;Be<Xe;Be++){let ht=Te[Be];pu(Ce,_e,y,ht)}if(hn)pe.render(y);for(let Be=0,Xe=Te.length;Be<Xe;Be++){let ht=Te[Be];fu(S,y,ht,ht.viewport)}}else{if(_e.length>0)pu(Ce,_e,y,F);if(hn)pe.render(y);fu(S,y,F)}}if(N!==null&&B===0)Je.updateMultisampleRenderTarget(N),Je.updateRenderTargetMipmap(N);if(X)x.end(E);if(y.isScene===!0)y.onAfterRender(E,y,F);if(ue.resetDefaultState(),V=-1,G=null,d.pop(),d.length>0){if(w=d[d.length-1],Je.setTextureUnits(w.state.textureUnits),wt===!0)Q.setGlobalState(E.clippingPlanes,w.state.camera)}else w=null;if(A.pop(),A.length>0)S=A[A.length-1];else S=null;if(P!==null)P.renderEnd()};function _l(y,F,K,X){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)K=y.renderOrder;else if(y.isLOD){if(y.autoUpdate===!0)y.update(F)}else if(y.isLight){if(w.pushLight(y),y.castShadow)w.pushShadow(y)}else if(y.isSprite){let Ce=F.isArrayCamera?ct:je;if(!y.frustumCulled||y.intersectsFrustum(Ce)){if(X)Ht.setFromMatrixPosition(y.matrixWorld).applyMatrix4(kt);let _e=W.update(y),Te=y.material;if(Te.visible)S.push(y,_e,Te,K,Ht.z,null,F)}}else if(y.isMesh||y.isLine||y.isPoints){let Ce=F.isArrayCamera?ct:je;if(!y.frustumCulled||y.intersectsFrustum(Ce)){let _e=W.update(y),Te=y.material;if(X){if(y.boundingSphere!==void 0){if(y.boundingSphere===null)y.computeBoundingSphere();Ht.copy(y.boundingSphere.center)}else{if(_e.boundingSphere===null)_e.computeBoundingSphere();Ht.copy(_e.boundingSphere.center)}Ht.applyMatrix4(y.matrixWorld).applyMatrix4(kt)}if(Array.isArray(Te)){let Be=_e.groups;for(let Xe=0,ht=Be.length;Xe<ht;Xe++){let Ie=Be[Xe],at=Te[Ie.materialIndex];if(at&&at.visible)S.push(y,_e,at,K,Ht.z,Ie,F)}}else if(Te.visible)S.push(y,_e,Te,K,Ht.z,null,F)}}}let ge=y.children;for(let Ce=0,_e=ge.length;Ce<_e;Ce++)_l(ge[Ce],F,K,X)}function fu(y,F,K,X){let{opaque:Y,transmissive:ge,transparent:Ce}=y;if(w.setupLightsView(K),wt===!0)Q.setGlobalState(E.clippingPlanes,K);if(X)ye.viewport(j.copy(X));if(Y.length>0)Co(Y,F,K);if(ge.length>0)Co(ge,F,K);if(Ce.length>0)Co(Ce,F,K);ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function pu(y,F,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let Ie=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new Bn(1,1,{generateMipmaps:!0,type:Ie?pi:ti,minFilter:lr,samples:Math.max(4,$t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let ge=w.state.transmissionRenderTarget[X.id],Ce=X.viewport||j;ge.setSize(Ce.z*E.transmissionResolutionScale,Ce.w*E.transmissionResolutionScale);let _e=E.getRenderTarget(),Te=E.getActiveCubeFace(),Be=E.getActiveMipmapLevel();if(E.setRenderTarget(ge),E.getClearColor(L),J=E.getClearAlpha(),J<1)E.setClearColor(16777215,0.5);if(E.clear(),hn)pe.render(K);let Xe=E.toneMapping;E.toneMapping=di;let ht=X.viewport;if(X.viewport!==void 0)X.viewport=void 0;if(w.setupLightsView(X),wt===!0)Q.setGlobalState(E.clippingPlanes,X);if(Co(y,K,X),Je.updateMultisampleRenderTarget(ge),Je.updateRenderTargetMipmap(ge),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let at=0,Ft=F.length;at<Ft;at++){let Ct=F[at],{object:Tt,geometry:en,material:Pe,group:un}=Ct;if(Pe.side===ei&&Tt.layers.test(X.layers)){let mt=Pe.side;Pe.side=on,Pe.needsUpdate=!0,mu(Tt,K,X,en,Pe,un),Pe.side=mt,Pe.needsUpdate=!0,Ie=!0}}if(Ie===!0)Je.updateMultisampleRenderTarget(ge),Je.updateRenderTargetMipmap(ge)}if(E.setRenderTarget(_e,Te,Be),E.setClearColor(L,J),ht!==void 0)X.viewport=ht;E.toneMapping=Xe}function Co(y,F,K){let X=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,ge=y.length;Y<ge;Y++){let Ce=y[Y],{object:_e,geometry:Te,group:Be}=Ce,Xe=Ce.material;if(Xe.allowOverride===!0&&X!==null)Xe=X;if(_e.layers.test(K.layers))mu(_e,F,K,Te,Xe,Be)}}function mu(y,F,K,X,Y,ge){if(P!==null&&Y.isNodeMaterial)P.setObject(y,Y);if(y.onBeforeRender(E,F,K,X,Y,ge),y.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Y.onBeforeRender(E,F,K,X,y,ge),Y.transparent===!0&&Y.side===ei&&Y.forceSinglePass===!1)Y.side=on,Y.needsUpdate=!0,E.renderBufferDirect(K,F,X,Y,y,ge),Y.side=or,Y.needsUpdate=!0,E.renderBufferDirect(K,F,X,Y,y,ge),Y.side=ei;else E.renderBufferDirect(K,F,X,Y,y,ge);y.onAfterRender(E,F,K,X,Y,ge)}function gu(y){let F=0;for(let K of y)if(K.texture!==null)F++;return F}function Cr(y,F,K){if(F.isScene!==!0)F=cn;let X=We.get(y),Y=w.state.lights,ge=w.state.shadowsArray,Ce=Y.state.version,_e=ae.getParameters(y,Y.state,ge,F,K,w.state.lightProbeGridArray),Te=ae.getProgramCacheKey(_e),Be=X.programs;X.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let Xe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;if(X.envMap=Qt.get(y.envMap||X.environment,Xe),X.envMapRotation=X.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Be===void 0)y.addEventListener("dispose",Se),Be=new Map,X.programs=Be,X.programVariants=new Map;let ht=Be.get(Te);if(ht!==void 0){if(X.currentProgram===ht&&X.lightsStateVersion===Ce)return xu(y,_e),ht}else{if(_e.uniforms=ae.getUniforms(y),P!==null&&y.isNodeMaterial)P.build(y,K,_e);y.onBeforeCompile(_e,E),ht=ae.acquireProgram(_e,Te),Be.set(Te,ht),X.uniforms=_e.uniforms}let Ie=X.uniforms;if(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)Ie.clippingPlanes=Q.uniform;if(xu(y,_e),X.needsLights=Qp(y),X.lightsStateVersion=Ce,X.needsLights)Ie.ambientLightColor.value=Y.state.ambient,Ie.sunLights.value=Y.state.sun,Ie.sunLightShadows.value=Y.state.sunShadow,Ie.directionalLights.value=Y.state.directional,Ie.directionalLightShadows.value=Y.state.directionalShadow,Ie.spotLights.value=Y.state.spot,Ie.spotLightShadows.value=Y.state.spotShadow,Ie.rectAreaLights.value=Y.state.rectArea,Ie.ltc_1.value=Y.state.rectAreaLTC1,Ie.ltc_2.value=Y.state.rectAreaLTC2,Ie.pointLights.value=Y.state.point,Ie.pointLightShadows.value=Y.state.pointShadow,Ie.hemisphereLights.value=Y.state.hemi,Ie.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ie.sunShadowCascade.value=Y.state.sunShadowCascade,Ie.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ie.spotLightMatrix.value=Y.state.spotLightMatrix,Ie.spotLightMap.value=Y.state.spotLightMap,Ie.pointShadowMatrix.value=Y.state.pointShadowMatrix;return X.numLightProbeGrids=gu(w.state.lightProbeGridArray),X.currentProgram=ht,X.uniformsList=null,ht}function Jp(y,F,K,X,Y){let ge=We.get(y),Ce=ge.currentProgram.id+","+X+","+Y,_e=ge.programVariants.get(Ce);if(_e===void 0)_e=Cr(y,F,K),ge.programVariants.set(Ce,_e);else ge.currentProgram=_e,ge.uniformsList=null,ge.outputColorSpace=X,ge.toneMapping=Y;return _e}function _u(y){if(y.uniformsList===null){let F=y.currentProgram.getUniforms();y.uniformsList=no.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function xu(y,F){let K=We.get(y);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function Kp(y,F,K,X,Y){if(F.isScene!==!0)F=cn;Je.resetTextureUnits();let ge=F.fog,Ce=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,_e=N===null?E.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ut.workingColorSpace,Te=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Be=Qt.get(X.envMap||Ce,Te),Xe=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ht=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ie=!!K.morphAttributes.position,at=!!K.morphAttributes.normal,Ft=!!K.morphAttributes.color,Ct=di;if(X.toneMapped){if(N===null||N.isXRRenderTarget===!0)Ct=E.toneMapping}let Tt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,en=Tt!==void 0?Tt.length:0,Pe=We.get(X),un=w.state.lights;if(wt===!0){if(Dt===!0||y!==G){let Lt=y===G&&X.id===V;Q.setState(X,y,Lt)}}let mt=!1,ds=!1;if(X.version===Pe.__version){if(Pe.needsLights&&Pe.lightsStateVersion!==un.state.version)mt=!0;else if(Y.isBatchedMesh&&Pe.batching===!1)mt=!0;else if(!Y.isBatchedMesh&&Pe.batching===!0)mt=!0;else if(Y.isBatchedMesh&&Pe.batchingColor===!0&&Y._colorsTexture===null)mt=!0;else if(Y.isBatchedMesh&&Pe.batchingColor===!1&&Y._colorsTexture!==null)mt=!0;else if(Y.isInstancedMesh&&Pe.instancing===!1)mt=!0;else if(!Y.isInstancedMesh&&Pe.instancing===!0)mt=!0;else if(Y.isSkinnedMesh&&Pe.skinning===!1)mt=!0;else if(!Y.isSkinnedMesh&&Pe.skinning===!0)mt=!0;else if(Y.isInstancedMesh&&Pe.instancingColor===!0&&Y.instanceColor===null)mt=!0;else if(Y.isInstancedMesh&&Pe.instancingColor===!1&&Y.instanceColor!==null)mt=!0;else if(Y.isInstancedMesh&&Pe.instancingMorph===!0&&Y.morphTexture===null)mt=!0;else if(Y.isInstancedMesh&&Pe.instancingMorph===!1&&Y.morphTexture!==null)mt=!0;else if(Pe.envMap!==Be)mt=!0;else if(X.fog===!0&&Pe.fog!==ge)mt=!0;else if(Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Q.numPlanes||Pe.numIntersection!==Q.numIntersection))mt=!0;else if(Pe.vertexAlphas!==Xe)mt=!0;else if(Pe.vertexTangents!==ht)mt=!0;else if(Pe.morphTargets!==Ie)mt=!0;else if(Pe.morphNormals!==at)mt=!0;else if(Pe.morphColors!==Ft)mt=!0;else if(Pe.morphTargetsCount!==en)mt=!0;else if(Pe.numLightProbeGrids!==gu(w.state.lightProbeGridArray))mt=!0;else if(Pe.outputColorSpace!==_e||Pe.toneMapping!==Ct)ds=!0}else mt=!0,Pe.__version=X.version;let tn=Pe.currentProgram;if(mt===!0||ds===!0){if(tn=ds===!0?Jp(X,F,Y,_e,Ct):Cr(X,F,Y),P&&X.isNodeMaterial)P.onUpdateProgram(X,tn,Pe)}let Po=!1,ki=!1,fs=!1,pt=tn.getUniforms(),Zt=Pe.uniforms;if(ye.useProgram(tn.program))Po=!0,ki=!0,fs=!0;if(X.id!==V)V=X.id,ki=!0;if(Po||G!==y){if(ye.buffers.depth.getReversed()&&y.reversedDepth!==!0)y._reversedDepth=!0,y.updateProjectionMatrix();pt.setValue(k,"projectionMatrix",y.projectionMatrix),pt.setValue(k,"viewMatrix",y.matrixWorldInverse);let Vt=pt.map.cameraPosition;if(Vt!==void 0)Vt.setValue(k,Et.setFromMatrixPosition(y.matrixWorld));if($t.logarithmicDepthBuffer)pt.setValue(k,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2));if(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)pt.setValue(k,"isOrthographic",y.isOrthographicCamera===!0);if(G!==y)G=y,ki=!0,fs=!0}if(Pe.needsLights){if(un.state.sunShadowMap.length>0)pt.setValue(k,"sunShadowMap",un.state.sunShadowMap,Je);if(un.state.directionalShadowMap.length>0)pt.setValue(k,"directionalShadowMap",un.state.directionalShadowMap,Je);if(un.state.spotShadowMap.length>0)pt.setValue(k,"spotShadowMap",un.state.spotShadowMap,Je);if(un.state.pointShadowMap.length>0)pt.setValue(k,"pointShadowMap",un.state.pointShadowMap,Je)}if(Y.isSkinnedMesh){pt.setOptional(k,Y,"bindMatrix"),pt.setOptional(k,Y,"bindMatrixInverse");let Lt=Y.skeleton;if(Lt){if(Lt.boneTexture===null)Lt.computeBoneTexture();pt.setValue(k,"boneTexture",Lt.boneTexture,Je)}}if(Y.isBatchedMesh){if(pt.setOptional(k,Y,"batchingTexture"),pt.setValue(k,"batchingTexture",Y._matricesTexture,Je),pt.setOptional(k,Y,"batchingIdTexture"),pt.setValue(k,"batchingIdTexture",Y._indirectTexture,Je),pt.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null)pt.setValue(k,"batchingColorTexture",Y._colorsTexture,Je)}let Zn=K.morphAttributes;if(Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)Oe.update(Y,K,tn);if(ki||Pe.receiveShadow!==Y.receiveShadow)Pe.receiveShadow=Y.receiveShadow,pt.setValue(k,"receiveShadow",Y.receiveShadow);if((X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null)Zt.envMapIntensity.value=F.environmentIntensity;if(Zt.dfgLUT!==void 0)Zt.dfgLUT.value=Yb();if(ki){if(pt.setValue(k,"toneMappingExposure",E.toneMappingExposure),Pe.needsLights)jp(Zt,fs);if(ge&&X.fog===!0)se.refreshFogUniforms(Zt,ge);if(se.refreshMaterialUniforms(Zt,X,oe,ee,w.state.transmissionRenderTarget[y.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Lt=T,Vt=0;for(let ai of w.state.lightProbeGridArray){if(ai.texture===null)continue;Lt.textures[Vt]=ai.texture,Lt.min[Vt]=ai.boundingBox.min,Lt.max[Vt]=ai.boundingBox.max,Lt.resolution[Vt]=ai.resolution,Lt.intensity[Vt]=ai.intensity,Vt++}for(let ai in Lt)Lt[ai].length=Vt;Zt.probesSH.value=Lt.textures,Zt.probesMin.value=Lt.min,Zt.probesMax.value=Lt.max,Zt.probesResolution.value=Lt.resolution,Zt.probesIntensity.value=Lt.intensity}no.upload(k,_u(Pe),Zt,Je)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0)no.upload(k,_u(Pe),Zt,Je),X.uniformsNeedUpdate=!1;if(X.isSpriteMaterial)pt.setValue(k,"center",Y.center);if(pt.setValue(k,"modelViewMatrix",Y.modelViewMatrix),pt.setValue(k,"normalMatrix",Y.normalMatrix),pt.setValue(k,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Lt=X.uniformsGroups;for(let Vt=0,ai=Lt.length;Vt<ai;Vt++){let yu=Lt[Vt];ve.update(yu,tn),ve.bind(yu,tn)}}return tn}function jp(y,F){y.ambientLightColor.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function Qp(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(y,F,K){let X=We.get(y);if(X.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1)X.__useRenderToTexture=!1;We.get(y.texture).__webglTexture=F,We.get(y.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){let K=We.get(y);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,K=0){N=y,Z=F,B=K;let X=null,Y=!1,ge=!1;if(y){let _e=We.get(y);if(_e.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(k.FRAMEBUFFER,_e.__webglFramebuffer),j.copy(y.viewport),be.copy(y.scissor),U=y.scissorTest,ye.viewport(j),ye.scissor(be),ye.setScissorTest(U),V=-1;return}else if(_e.__webglFramebuffer===void 0)Je.setupRenderTarget(y);else if(_e.__hasExternalTextures)Je.rebindTextures(y,We.get(y.texture).__webglTexture,We.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Xe=y.depthTexture;if(_e.__boundDepthTexture!==Xe){if(Xe!==null&&We.has(Xe)&&(y.width!==Xe.image.width||y.height!==Xe.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(y)}}let Te=y.texture;if(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)ge=!0;let Be=We.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget){if(Array.isArray(Be[F]))X=Be[F][K];else X=Be[F];Y=!0}else if(y.samples>0&&Je.useMultisampledRTT(y)===!1)X=We.get(y).__webglMultisampledFramebuffer;else if(Array.isArray(Be))X=Be[K];else X=Be;j.copy(y.viewport),be.copy(y.scissor),U=y.scissorTest}else j.copy(Ae).multiplyScalar(oe).round(),be.copy(Ne).multiplyScalar(oe).round(),U=qe;if(K!==0)X=H;if(ye.bindFramebuffer(k.FRAMEBUFFER,X))ye.drawBuffers(y,X);if(ye.viewport(j),ye.scissor(be),ye.setScissorTest(U),Y){let _e=We.get(y.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,_e.__webglTexture,K)}else if(ge){let _e=F;for(let Te=0;Te<y.textures.length;Te++){let Be=We.get(y.textures[Te]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Te,Be.__webglTexture,K,_e)}}else if(y!==null&&K!==0){let _e=We.get(y.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_e.__webglTexture,K)}V=-1};function bu(y){let F=We.get(y);if(F.__readFormat!==y.format||F.__readType!==y.type)F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=$t.textureFormatReadable(y.format),F.__typeReadable=$t.textureTypeReadable(y.type);return F}if(this.readRenderTargetPixels=function(y,F,K,X,Y,ge,Ce,_e=0){if(!(y&&y.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=We.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0)Te=Te[Ce];if(Array.isArray(Te))Te=Te[0];if(Te){let Be=ye.getBoundFramebuffer(k.READ_FRAMEBUFFER);ye.bindFramebuffer(k.READ_FRAMEBUFFER,Te);try{let Xe=y.textures[_e],{format:ht,type:Ie}=Xe;if(y.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+_e);let at=bu(Xe);if(at.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(F>=0&&F<=y.width-X&&(K>=0&&K<=y.height-Y))k.readPixels(F,K,X,Y,re.convert(ht),re.convert(Ie),ge)}finally{ye.bindFramebuffer(k.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(y,F,K,X,Y,ge,Ce,_e=0){if(!(y&&y.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=We.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0)Te=Te[Ce];if(Array.isArray(Te))Te=Te[0];if(Te)if(F>=0&&F<=y.width-X&&(K>=0&&K<=y.height-Y)){let Be=ye.getBoundFramebuffer(k.READ_FRAMEBUFFER);ye.bindFramebuffer(k.READ_FRAMEBUFFER,Te);let Xe=y.textures[_e],{format:ht,type:Ie}=Xe;if(y.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+_e);let at=bu(Xe);if(at.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ft),k.bufferData(k.PIXEL_PACK_BUFFER,ge.byteLength,k.STREAM_READ),k.readPixels(F,K,X,Y,re.convert(ht),re.convert(Ie),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(k.READ_FRAMEBUFFER,Be);let Ct=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Kd(k,Ct,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ft),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ge),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ft),k.deleteSync(Ct),ge}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,K=0){let X=Math.pow(2,-K),Y=Math.floor(y.image.width*X),ge=Math.floor(y.image.height*X),Ce=F!==null?F.x:0,_e=F!==null?F.y:0;Je.setTexture2D(y,0),ye.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,Ce,_e,Y,ge),ye.unbindTexture()},this.copyTextureToTexture=function(y,F,K=null,X=null,Y=0,ge=0){let Ce,_e,Te,Be,Xe,ht,Ie,at,Ft,Ct=y.isCompressedTexture?y.mipmaps[ge]:y.image;if(K!==null)Ce=K.max.x-K.min.x,_e=K.max.y-K.min.y,Te=K.isBox3?K.max.z-K.min.z:1,Be=K.min.x,Xe=K.min.y,ht=K.isBox3?K.min.z:0;else{let pt=Math.pow(2,-Y);if(Ce=Math.floor(y.width*pt),_e=Math.floor(y.height*pt),y.isDataArrayTexture)Te=Ct.depth;else if(y.isData3DTexture)Te=Math.floor(Ct.depth*pt);else Te=1;Be=0,Xe=0,ht=0}if(X!==null)Ie=X.x,at=X.y,Ft=X.z;else Ie=0,at=0,Ft=0;let Tt=re.convert(F.format),en=re.convert(F.type),Pe;if(F.isData3DTexture)Je.setTexture3D(F,0),Pe=k.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)Je.setTexture2DArray(F,0),Pe=k.TEXTURE_2D_ARRAY;else Je.setTexture2D(F,0),Pe=k.TEXTURE_2D;ye.activeTexture(k.TEXTURE0),ye.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),ye.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ye.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let un=ye.getParameter(k.UNPACK_ROW_LENGTH),mt=ye.getParameter(k.UNPACK_IMAGE_HEIGHT),ds=ye.getParameter(k.UNPACK_SKIP_PIXELS),tn=ye.getParameter(k.UNPACK_SKIP_ROWS),Po=ye.getParameter(k.UNPACK_SKIP_IMAGES);ye.pixelStorei(k.UNPACK_ROW_LENGTH,Ct.width),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ct.height),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,Be),ye.pixelStorei(k.UNPACK_SKIP_ROWS,Xe),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,ht);let ki=y.isDataArrayTexture||y.isData3DTexture,fs=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){let pt=We.get(y),Zt=We.get(F),Zn=We.get(pt.__renderTarget),Lt=We.get(Zt.__renderTarget);ye.bindFramebuffer(k.READ_FRAMEBUFFER,Zn.__webglFramebuffer),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Vt=0;Vt<Te;Vt++){if(ki)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.get(y).__webglTexture,Y,ht+Vt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.get(F).__webglTexture,ge,Ft+Vt);k.blitFramebuffer(Be,Xe,Be+Ce,Xe+_e,Ie,at,Ie+Ce,at+_e,k.DEPTH_BUFFER_BIT,k.NEAREST)}ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||y.isRenderTargetTexture||We.has(y)){let pt=We.get(y),Zt=We.get(F);ye.bindFramebuffer(k.READ_FRAMEBUFFER,O),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let Zn=0;Zn<Te;Zn++){if(ki)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pt.__webglTexture,Y,ht+Zn);else k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pt.__webglTexture,Y);if(fs)k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Zt.__webglTexture,ge,Ft+Zn);else k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Zt.__webglTexture,ge);if(Y!==0)k.blitFramebuffer(Be,Xe,Be+Ce,Xe+_e,Ie,at,Ie+Ce,at+_e,k.COLOR_BUFFER_BIT,k.NEAREST);else if(fs)k.copyTexSubImage3D(Pe,ge,Ie,at,Ft+Zn,Be,Xe,Ce,_e);else k.copyTexSubImage2D(Pe,ge,Ie,at,Be,Xe,Ce,_e)}ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(fs)if(y.isDataTexture||y.isData3DTexture)k.texSubImage3D(Pe,ge,Ie,at,Ft,Ce,_e,Te,Tt,en,Ct.data);else if(F.isCompressedArrayTexture)k.compressedTexSubImage3D(Pe,ge,Ie,at,Ft,Ct.width,Ct.height,Te,Tt,Ct.data);else k.texSubImage3D(Pe,ge,Ie,at,Ft,Ce,_e,Te,Tt,en,Ct);else if(y.isDataTexture)k.texSubImage2D(k.TEXTURE_2D,ge,Ie,at,Ce,_e,Tt,en,Ct.data);else if(y.isCompressedTexture)k.compressedTexSubImage2D(k.TEXTURE_2D,ge,Ie,at,Ct.width,Ct.height,Tt,Ct.data);else k.texSubImage2D(k.TEXTURE_2D,ge,Ie,at,Ce,_e,Tt,en,Ct);if(ye.pixelStorei(k.UNPACK_ROW_LENGTH,un),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,mt),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,ds),ye.pixelStorei(k.UNPACK_SKIP_ROWS,tn),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,Po),ge===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0)k.generateMipmap(Pe);ye.unbindTexture()},this.initRenderTarget=function(y){if(We.get(y).__webglFramebuffer===void 0)Je.setupRenderTarget(y)},this.initTexture=function(y){if(y.isCubeTexture)Je.setTextureCube(y,0);else if(y.isData3DTexture)Je.setTexture3D(y,0);else if(y.isDataArrayTexture||y.isCompressedArrayTexture)Je.setTexture2DArray(y,0);else Je.setTexture2D(y,0);ye.unbindTexture()},this.resetState=function(){Z=0,B=0,N=null,ye.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}var Jf={type:"change"},Ih={type:"start"},jf={type:"end"},Va=new Jr,Kf=new Un,$b=Math.cos(70*$c.DEG2RAD),qt=new D,_n=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ph=0.000001;class Dh extends Fa{constructor(e,t=null){super(e,t);if(this.state=gt.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Wi.ROTATE,MIDDLE:Wi.DOLLY,RIGHT:Wi.PAN},this.touches={ONE:Xi.ROTATE,TWO:Xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new fn,this._lastTargetPosition=new D,this._quat=new fn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qr,this._sphericalDelta=new Qr,this._scale=1,this._panOffset=new D,this._rotateStart=new Ee,this._rotateEnd=new Ee,this._rotateDelta=new Ee,this._panStart=new Ee,this._panEnd=new Ee,this._panDelta=new Ee,this._dollyStart=new Ee,this._dollyEnd=new Ee,this._dollyDelta=new Ee,this._dollyDirection=new D,this._mouse=new Ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jb.bind(this),this._onPointerDown=Zb.bind(this),this._onPointerUp=Kb.bind(this),this._onContextMenu=sy.bind(this),this._onMouseWheel=ey.bind(this),this._onKeyDown=ty.bind(this),this._onTouchStart=ny.bind(this),this._onTouchMove=iy.bind(this),this._onMouseDown=jb.bind(this),this._onMouseMove=Qb.bind(this),this._interceptControlDown=ry.bind(this),this._interceptControlUp=oy.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(e){if(this._cursorStyle=e,e==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=gt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Jf),this.update(),this.state=gt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;if(qt.copy(t).sub(this.target),qt.applyQuaternion(this._quat),this._spherical.setFromVector3(qt),this.autoRotate&&this.state===gt.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=_n;else if(n>Math.PI)n-=_n;if(i<-Math.PI)i+=_n;else if(i>Math.PI)i-=_n;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(qt.setFromSpherical(this._spherical),qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(qt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=qt.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(Va.origin.copy(this.object.position),Va.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Va.direction))<$b)this.object.lookAt(this.target);else Kf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Va.intersectPlane(Kf,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ph||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ph||this._lastTargetPosition.distanceToSquared(this.target)>Ph)return this.dispatchEvent(Jf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return _n/60*this.autoRotateSpeed*e;else return _n/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){qt.setFromMatrixColumn(t,0),qt.multiplyScalar(-e),this._panOffset.add(qt)}_panUp(e,t){if(this.screenSpacePanning===!0)qt.setFromMatrixColumn(t,1);else qt.setFromMatrixColumn(t,0),qt.crossVectors(this.object.up,qt);qt.multiplyScalar(e),this._panOffset.add(qt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;qt.copy(i).sub(this.target);let s=qt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(_n*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-_n*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(_n*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-_n*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,o=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Ee,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function Zb(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function Jb(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function Kb(e){switch(this._removePointer(e),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(jf),this.state=gt.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function jb(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Wi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=gt.DOLLY;break;case Wi.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=gt.ROTATE}break;case Wi.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=gt.PAN}break;default:this.state=gt.NONE}if(this.state!==gt.NONE)this.dispatchEvent(Ih)}function Qb(e){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function ey(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE)return;e.preventDefault(),this.dispatchEvent(Ih),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(jf)}function ty(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function ny(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Xi.ROTATE:if(this.enableRotate===!1){this.state=gt.NONE;break}this._handleTouchStartRotate(e),this.state=gt.TOUCH_ROTATE;break;case Xi.PAN:if(this.enablePan===!1){this.state=gt.NONE;break}this._handleTouchStartPan(e),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case Xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=gt.TOUCH_DOLLY_PAN;break;case Xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}if(this.state!==gt.NONE)this.dispatchEvent(Ih)}function iy(e){switch(this._trackPointer(e),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=gt.NONE}}function sy(e){if(this.enabled===!1)return;e.preventDefault()}function ry(e){if(e.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function oy(e){if(e.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class Lh extends hr{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let e=new kn;e.deleteAttribute("uv");let t=new Rs({side:on}),n=new Rs,i=new La(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new Ot(e,t);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new ba(e,n,6),o=new dn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new Ot(e,pr(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new Ot(e,pr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new Ot(e,pr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let h=new Ot(e,pr(43));h.position.set(-0.462,8.89,14.52),h.scale.set(4.38,5.441,0.088),this.add(h);let f=new Ot(e,pr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,0.1),this.add(f);let u=new Ot(e,pr(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){super.dispose();let e=new Set;this.traverse((t)=>{if(t.isMesh)e.add(t.geometry),e.add(t.material)});for(let t of e)t.dispose()}}function pr(e){return new Ra({color:0,emissive:16777215,emissiveIntensity:e})}var io=new D;function Gn(e,t,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;io.copy(t),io[i]=0,io.normalize();let c=0.5*o/(o+a),h=1-io.angleTo(e)/l;if(Math.sign(io[n])===1)return h*c;else return a/(o+a)+c+c*(1-h)}class Wa extends kn{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new D,l=new D,c=new D(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,_=new D,v=0.5/r;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*s,h[p+1]=c.y*Math.sign(a.y)+l.y*s,h[p+2]=c.z*Math.sign(a.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),u[m+0]=Gn(_,l,"z","y",s,n),u[m+1]=1-Gn(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),u[m+0]=1-Gn(_,l,"z","y",s,n),u[m+1]=1-Gn(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),u[m+0]=1-Gn(_,l,"x","z",s,e),u[m+1]=Gn(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),u[m+0]=1-Gn(_,l,"x","z",s,e),u[m+1]=1-Gn(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),u[m+0]=1-Gn(_,l,"x","y",s,e),u[m+1]=1-Gn(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),u[m+0]=Gn(_,l,"x","y",s,e),u[m+1]=1-Gn(_,l,"y","x",s,t);break}}static fromJSON(e){return new Wa(e.width,e.height,e.depth,e.segments,e.radius)}}var Ue=Math.PI,le=(e,t=0.6,n=0,i={})=>new Rs({color:e,roughness:t,metalness:n,...i}),Bt=le(1513243,0.55),so=le(2368554,0.7),_t=le(11843775,0.3,0.95),ii=le(14725194,0.3,0.95),xn=le(1118484,0.4),Pn=le(11580603,0.35,0.9),xi=le(15921902,0.5),xe=(e,t,n,i=0)=>i?new Wa(e,t,n,3,i):new kn(e,t,n),ke=(e,t,n=32,i=e)=>new Ji(e,i,t,n),q=(e,t,n,i=0,s=0,r=0)=>{let o=new Ot(t,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,e.add(o),o},ay=24,Yt=(e,t,n,i=ay)=>{let s=document.createElement("canvas");s.width=e*i,s.height=t*i;let r=s.getContext("2d"),o=new Sa(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,e,t),r.textBaseline="middle",n(r,e,t),o.needsUpdate=!0},o.userData.go(),o.colorSpace=qr,o.anisotropy=8,o},Ze=(e,t,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{e.save(),e.translate(n,i),e.rotate(a),e.fillStyle=r,e.font=`700 ${s}px Cove,Menlo,monospace`,e.textAlign=o,e.fillText(t,0,0),e.restore()},Oi=(e,t,n,i,s,r=1.6,o)=>{let a=le(i,0.5),l=(c)=>le(16777215,0.45,0.05,{map:Yt(t,n,(h)=>{h.fillStyle="#"+new nt(i).getHexString(),h.fillRect(0,0,t,n),c(h,t,n)})});return q(e,xe(t,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},mr=(e,t,n,i=0.85,s="#d8b25a")=>{e.fillStyle=s,e.beginPath(),e.arc(t,n,i,0,7),e.fill(),e.fillStyle="#1a1a1a",e.beginPath(),e.arc(t,n,i*0.5,0,7),e.fill()},Xa=(e,t,n,i=1.6,s=0.8,r=xn)=>{q(e,xe(i,0.6,s),r,t,0.3,n),q(e,xe(i*0.22,0.64,s),Pn,t-i*0.4,0.32,n),q(e,xe(i*0.22,0.64,s),Pn,t+i*0.4,0.32,n)},Qf=(e)=>e.traverse((t)=>{for(let n of[].concat(t.material||[]))n.map?.userData.go?.()});function ep(e=470,t=330){return q(new Ve,xe(e,3,t,1.4),[0,0,1,0,0,0].map((n)=>n?le(16777215,0.85,0,{map:Yt(e/10,t/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):le(1906744,0.9)),0,-1.5,8)}function tp(e,t){let n=new Ch({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=ra,n.toneMapping=Hr,n.toneMappingExposure=0.82,e.prepend(n.domElement);let i=new hr;i.background=new nt(1380395),i.environment=new ur(n).fromScene(new Lh,0.04).texture,i.environmentIntensity=0.55;let s=new rn(30,1,5,4000),r=new Dh(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new Ua(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-t,right:t,top:t*0.8,bottom:-t*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var oo="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),ao="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),ze=(e)=>(e-12.5)*2.54,dt=(e)=>(e-9.5)*2.54,qa=(e)=>23-e,Ke={pinBack:1,sockBack:3,sockFront:13,pinFront:15,extra:16,power:18},bn={"5V":[1,6],"3V3":[8,11],GND:[13,24]},Nh=[{k:"mic",n:"Microphone",c:16762967,p:{WS:"4",SCK:"5",SD:"6"}},{k:"amp",n:"Amplifier",c:15763770,p:{DIN:"7",BCLK:"15",LRC:"16"}},{k:"blue",n:"Blue button",c:3516392,p:{A:"17"}},{k:"led",n:"Light bar",c:15329774,p:{DIN:"18"}},{k:"knob",n:"Knob press",c:4177762,p:{SW:"8"}},{k:"touch",n:"Touch",c:10124266,p:{T_IRQ:"12",T_DO:"13",T_CS:"14"}},{k:"turn",n:"Knob",c:4177762,p:{CLK:"1",DT:"2"}},{k:"screen",n:"Screen",c:15229108,p:{LED:"42",CS:"41",DC:"40",RESET:"39"}},{k:"red",n:"Red button",c:14826318,p:{A:"38"}},{k:"bus",n:"Screen and touch",c:15229108,p:{SCK:"21",SDI:"47",T_CLK:"21b",T_DIN:"47b"}}],ly=[...new Set(Nh.flatMap((e)=>Object.values(e.p)).map((e)=>e.replace("b","")))],cy=["21","47"],gr=(e)=>{let t=oo.indexOf(e);return t>=0?{c:qa(t),r:Ke.pinBack,s:Ke.sockBack}:{c:qa(ao.indexOf(e)),r:Ke.pinFront,s:Ke.sockFront}},$a=ly.map((e)=>({v:e,...gr(e),e:cy.includes(e)?Ke.extra:gr(e).r})).sort((e,t)=>e.r-t.r||t.c-e.c),Uh=[[9,12,Ke.pinBack],[3,4,Ke.pinBack],[7,14,Ke.pinFront],[2,6,Ke.pinFront],[2,6,Ke.extra],...Object.values(bn).map(([e,t])=>[t-e+1,e,Ke.power])],Fh=[Ke.sockBack,Ke.sockFront].flatMap((e)=>[...new Set([2,23,...e==Ke.sockBack?[3]:[],...$a.filter((t)=>t.s==e).map((t)=>t.c)])].sort((t,n)=>t-n).map((t)=>[t,e])),Oh=[["w_5v","5V",[3,Ke.sockBack],[1,Ke.power],55],["w_3v3","3V3",[23,Ke.sockBack],[11,Ke.power],65],["w_gnd","GND",[23,Ke.sockFront],[23,Ke.power],20]],bi=(e,t)=>String.fromCharCode(83-t)+e,lo=(e)=>[+e.slice(1),83-e.charCodeAt(0)],Ya=(e,t)=>(t==Ke.sockBack?oo:ao)[23-e],ro=(e,t)=>[bi(e,t),"ESP32 socket, "+(/^\d/.test(Ya(e,t))?"pin ":"")+Ya(e,t)],Qi=(e,t)=>[bi(t,Ke.power),e+" row"],hy=(e,t)=>e==t,np=(e)=>{let t=(i)=>Fh.some((s)=>s[0]==i&&s[1]==e),n=[];for(let i=22;i>=2;i--)if((t(i)||t(i+1))&&!hy(Ya(i,e),Ya(i+1,e)))n.push([...ro(i+1,e),...ro(i,e),[]]);return n},ip=(e)=>$a.flatMap((t,n)=>t.s!=e?[]:[[...ro(t.c,e),bi(t.c,t.r),"wire pin "+t.v,["links:"+n]],...t.e!=t.r?[[...ro(t.c,e),bi(t.c,t.e),"second wire pin "+t.v,["links:"+n]]]:[]]),BM=[{k:"jback",n:"Back row: pin wires",ok:1,step:8,p:ip(Ke.sockBack)},{k:"jfront",n:"Front row: pin wires",ok:1,step:8,p:ip(Ke.sockFront)},{k:"nback",n:"Back row: neighbours",step:8,p:np(Ke.sockBack)},{k:"nfront",n:"Front row: neighbours",step:8,p:np(Ke.sockFront)},{k:"rails",n:"The 3 power rows, end to end",ok:1,step:11,p:Object.entries(bn).map(([e,[t,n]],i)=>[bi(t,Ke.power),e+" row, first pin",bi(n,Ke.power),e+" row, last pin",["rails:"+i]])},{k:"feeds",n:"ESP32 sockets to the power rows",ok:1,step:11,p:Oh.map(([e,t,[n,i]])=>[...ro(n,i),...Qi(t,t=="GND"?13:t=="3V3"?8:6),[e]])},{k:"apart",n:"Power rows apart",step:11,p:[[...Qi("5V",5),...Qi("GND",16),[]],[...Qi("3V3",10),...Qi("GND",14),[]],[...Qi("5V",6),...Qi("3V3",8),[]],[bi(6,Ke.extra),"second wire pin 21",...Qi("5V",6),[]]]}];var sp=(e)=>String.fromCharCode(64+e),rp=Math.PI,op=(e,t,n,i,s,r,o)=>{e.fillStyle=r,e.beginPath(),e.arc(t,n,i,0,7),e.fill(),e.fillStyle=o,e.beginPath(),e.arc(t,n,s,0,7),e.fill()},uy=(e,t,n,i,s)=>{for(let r=1;r<=24;r++)for(let o=1;o<=18;o++)op(e,35+ze(r),t(dt(o)),0.92,s,"#e9ecea","#0b2018");e.fillStyle=n;for(let r of[i,70-i])for(let o=2;o<=17;o++)e.beginPath(),e.roundRect(r-1.5,t(dt(o))-0.85,3,1.7,0.85),e.fill();for(let r of[2.7,67.3])for(let o of[2.7,47.3])op(e,r,o,1.45,1.1,"#cfe3d8","#0b2018")};var Bh={color:675125,col:(e)=>String(e),row:(e)=>sp(19-e),face(e,t){if(uy(e,(n)=>25+(t?-n:n),"#c9cfcb",2.2,0.58),t)return;for(let n=1;n<=24;n++)Ze(e,String(n),35+ze(n),48.5,1.25,"#a9d3bd","center",-rp/2);for(let n=1;n<=18;n++)Ze(e,sp(19-n),4.45,25+dt(n),1.15,"#a9d3bd","center",-rp/2);Ze(e,"50X70MM",42.3,1.45,1.6,"#e2f2ea")}};var ap=(e,t,n)=>q(e,ke(0.35,1.5,14,0.95),Pn,ze(t),-2.3,dt(n)).rotation.x=Ue,lp=(e,t,n,i,s)=>{for(let r=0;r<n;r++){let o=ze(t+r),a=dt(i);if(s)q(e,xe(2.44,8.5,2.5),Bt,o,4.25,a),q(e,xe(1.1,0.2,1.1),le(328966,0.9),o,8.5,a),q(e,xe(0.6,3.4,0.3),ii,o,-1.5,a);else q(e,xe(2.44,2.5,2.5),Bt,o,1.25,a),q(e,xe(0.64,8.5,0.64),ii,o,4.25,a),q(e,xe(0.64,3.2,0.64),ii,o,-1.5,a)}},cp=le(13666894,0.35,0.85),dy={"5V":"#ff5d73","3V3":"#ff9f5a",GND:"#b9aef0"},fy=(e)=>"#"+e.toString(16).padStart(6,"0"),py={w_5v:14826318,w_3v3:15911244,w_gnd:2894390},my={w_5v:[[1,5],[1,15]],w_3v3:[[11,8.4],[11,15]],w_gnd:[[23.35,14.5],[23.35,16.5]]},_r=(e,t,n,i=-2.5,s=1.05)=>{let r=q(e,new Cn(s,16,12),Pn,ze(t),i,dt(n));return r.scale.y=0.8,r},co=()=>{let e=new Ve,t=(s)=>ze(qa(s)),n=(s,r,o,a)=>r.forEach((l,c)=>{mr(s,31.5+t(c),o),Ze(s,l,31.5+t(c),o+a*2.9,l.length>2?1.12:1.45,"#fff","center",-Ue/2)});Oi(e,63,28,1381658,(s)=>{n(s,oo,1.3,1),n(s,ao,26.7,-1),Ze(s,"USB",4.6,14,1.2,"#fff","center",-Ue/2)},1.4),q(e,xe(18,3.1,17.4,0.5),_t,17.4,1.55,0),q(e,xe(6.4,0.8,18),le(1908002,0.6),29.6,0.4,0);let i=q(e,new Rn(16,15),le(16777215,0.4,0.5,{map:Yt(16,15,(s)=>{s.fillStyle="#c9ccd1",s.fillRect(0,0,16,15),Ze(s,"ESP32-S3-WROOM-1",8,5,1.35,"#333"),Ze(s,"MCN16R8",8,8,1.6,"#333"),Ze(s,"FCC ID",8,11,1,"#555")})}),17.4,3.13,0);i.rotation.x=-Ue/2;for(let s of[-6.2,6.2])q(e,xe(7.6,3.2,9,1.3),_t,-29.4,1.7,s),q(e,xe(0.3,1.7,6.6,0.1),xn,-33.25,1.7,s);for(let s of[-3.7,3.7])q(e,xe(3.6,1.6,3.6,0.3),_t,-7,0.8,s),q(e,ke(0.95,0.7),xn,-7,1.9,s);q(e,xe(5,1.6,5,0.3),xi,-15,0.8,-5),q(e,xe(5,1,5),xn,-20.5,0.5,-1.5),q(e,xe(4,0.9,4),xn,-14,0.45,4);for(let[s,r]of[[-22,6],[-19,6],[-9,7],[-2,1],[1,6],[1,-6],[-22,-7],[2,2]])Xa(e,s,r);for(let s of[-12.7,12.7])for(let r=0;r<22;r++)q(e,ke(0.75,0.9,10),Pn,t(r),0.4,s),q(e,xe(0.6,6,0.6),ii,t(r),-3.6,s),q(e,xe(2.44,2.5,2.5),le(15254058,0.5),t(r),-2.65,s);return e};function hp(e){e("marks",(t)=>{let n=q(t,new Rn(70,50),le(16777215,0.5,0,{transparent:!0,map:Yt(70,50,(i)=>{let s=(r,o,a,l,c)=>{i.strokeStyle=c,i.lineWidth=0.55,i.strokeRect(35+ze(r)-1.55,25+dt(a)-1.6,ze(o)-ze(r)+3.1,dt(l)-dt(a)+3.2)};for(let r of Nh){let o=Object.values(r.p).map((l)=>gr(l.replace("b",""))),a=o.map((l)=>l.c);s(Math.min(...a)+0.12,Math.max(...a)-0.12,o[0].r,r.k=="bus"?Ke.extra:o[0].r,fy(r.c))}for(let r in bn)s(...bn[r],Ke.power,Ke.power,dy[r])})}),0,0.06,0);n.rotation.x=-Ue/2,n.castShadow=!1}),e("sockets",(t)=>{for(let n of[Ke.sockBack,Ke.sockFront]){let i=new Ve;lp(i,2,22,n,1),t.add(i)}}),e("sockJoints",(t)=>{for(let[n,i]of Fh)ap(t,n,i)}),e("pins",(t)=>{for(let[n,i,s]of Uh){let r=new Ve;lp(r,i,n,s),t.add(r)}}),e("pinJoints",(t)=>{for(let[n,i,s]of Uh)for(let r=0;r<n;r++)ap(t,i+r,s)}),e("links",(t)=>{for(let n of $a){let i=new Ve,s=Math.min(dt(n.s),dt(n.e)),r=Math.max(dt(n.s),dt(n.e));if(q(i,ke(0.38,r-s+1.4,12),cp,ze(n.c),-2.75,(s+r)/2).rotation.x=Ue/2,_r(i,n.c,n.s),_r(i,n.c,n.r),n.e!=n.r)_r(i,n.c,n.e);t.add(i)}}),e("rails",(t)=>{for(let n in bn){let[i,s]=bn[n],r=new Ve;q(r,ke(0.45,ze(s)-ze(i)+1.6,12),cp,(ze(i)+ze(s))/2,-2.75,dt(Ke.power)).rotation.z=Ue/2,t.add(r)}}),e("railDots",(t)=>{for(let n in bn)for(let i=bn[n][0];i<=bn[n][1];i++)_r(t,i,Ke.power)});for(let[t,,n,i]of Oh)e(t,(s)=>{let r=([a,l],c)=>new D(ze(a),c,dt(l)),o=new Ki([r(n,-2.6),...my[t].map((a)=>r(a,-4.5)),r(i,-2.9)],!1,"centripetal");q(s,new ji(o,72,0.85,12),le(py[t],0.45)),_r(s,...n,-2.7,1.15),_r(s,...i,-3,1.15)})}var Le=(e,t,n)=>{let i=Math.max(0,Math.min(1,(e-t)/(n-t)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function up({G:e,P:t,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:h,sc:f,cam:u,ctl:g}=tp(l,o),_=ep(...a);_.position.z=6,f.add(_,e);for(let ee in n)f.add(n[ee]);let v=le(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),p=new Map,m=new D;e.traverse((ee)=>ee.isMesh&&p.set(ee,ee.material));let M=0,T=0,S=0,w=0,A=!1,d=0,x=!1,E=0,I=()=>s[M],P=()=>I().play?.d||0,H=()=>{let ee=I();for(let oe in t)t[oe].visible=ee.on.includes(oe);for(let oe in n)n[oe].visible=ee.loose==oe;e.traverse((oe)=>{if(oe.isMesh)oe.material=p.get(oe)});for(let oe of ee.hot||[])t[oe].traverse((he)=>{if(he.isMesh)he.material=v})},O=()=>{e.rotation.x=T*Ue,e.position.set(0,9+T*13+Math.sin(T*Ue)*22,I().z||0),e.updateMatrixWorld(!0)},z=()=>{let{clientWidth:ee,clientHeight:oe}=l,he=[...I().lab||[],...I().say?.(d)||[]].map(([Fe,Ae,Ne,qe,je])=>[Fe,e.localToWorld(new D(Ae,Ne,qe)),je]);for(let[Fe,Ae,Ne,qe]of i)if(n[qe].visible)Ae.updateWorldMatrix(!0,!1),he.push([Fe,Ae.localToWorld(Ne.clone())]);c.innerHTML=he.map(([Fe,Ae,Ne])=>{m.copy(Ae).project(u);let qe=Fe.length*4.4+12;return`<span class="${Ne||""}" style="left:${Math.max(qe,Math.min(ee-qe,(m.x+1)/2*ee)).toFixed(1)}px;top:${((1-m.y)/2*oe).toFixed(1)}px">${Fe}</span>`}).join("")},Z=new rn(24,1,5,500),B=()=>{let ee=I().zoom?.(d);if(!ee?.length)return;let{clientWidth:oe,clientHeight:he}=l,Fe=Math.round(Math.min(190,oe*0.27,he*0.34)),Ae=Math.round(Fe*0.86),Ne="";h.setScissorTest(!0),ee.forEach((qe,je)=>{let ct=ee.length>1?Fe:Fe*2+10,wt=qe.right?oe-10-ct:10+je*(ct+10),Dt=qe.low?he-Ae-98:10,kt=e.localToWorld(new D(...qe.p));Z.aspect=ct/Ae,Z.position.copy(kt).add(new D(0,0.95,0.3).normalize().multiplyScalar(qe.w/Z.aspect/2/Math.tan(Z.fov*Ue/360))),Z.lookAt(kt),Z.updateProjectionMatrix(),Z.updateMatrixWorld(),h.setViewport(wt,he-Dt-Ae,ct,Ae),h.setScissor(wt,he-Dt-Ae,ct,Ae),h.render(f,Z),Ne+=`<div class="cu ${qe.c||""}" style="left:${wt}px;top:${Dt}px;width:${ct}px;height:${Ae}px"><b>${qe.q}</b></div>`+(qe.marks||[]).map(([Et,Ht,...cn])=>(m.copy(e.localToWorld(new D(...cn))).project(Z),`<span class="mk" style="left:${(wt+(m.x+1)/2*ct+Ht*ct*0.2).toFixed(1)}px;top:${(Dt+(1-m.y)/2*Ae).toFixed(1)}px">${Et}</span>`)).join("")}),h.setScissorTest(!1),h.setViewport(0,0,oe,he),c.insertAdjacentHTML("beforeend",Ne)},N=()=>{w||=requestAnimationFrame(()=>{w=0,h.render(f,u),z(),B()})};g.addEventListener("change",N),g.addEventListener("start",()=>A=!0);let V=()=>{},G=()=>{},j=(ee)=>{V(I().on),d=Math.max(0,Math.min(P(),ee)),I().play?.f(d),G(),e.updateMatrixWorld(!0),r(P()?d/P():1,x),N()},be=(ee)=>{if(!x)return;let oe=Math.min(0.25,(ee-E)/1000);if(E=ee,d+oe>=P())x=!1;if(j(d+oe),x)requestAnimationFrame(be)},U=()=>{if(!P())return;if(d>=P())j(0);x=!0,E=performance.now(),r(d/P(),x),requestAnimationFrame(be)},L=()=>{x=!1,r(P()?d/P():1,x)},J=()=>{let ee=I(),oe=l.clientWidth/l.clientHeight,[he,Fe,Ae,Ne=0,qe=6]=ee.view||[94,84,2],je=new D(Ne,qe,Ae),ct=Math.max(Fe,he/oe)/2/Math.tan(u.fov*Ue/360)*1.06;return[je.clone().addScaledVector((ee.dir?new D(...ee.dir):new D(0,1,T>0.5?0.34:ee.tilt??0.8)).normalize(),ct),je]};function ie(ee=850,oe){cancelAnimationFrame(S);let he=T,Fe=I().flip?1:0;T=Fe,O();let[Ae,Ne]=J(),qe=u.position.clone(),je=g.target.clone(),ct=(kt)=>{T=he+(Fe-he)*kt,O(),u.position.lerpVectors(qe,Ae,kt),g.target.lerpVectors(je,Ne,kt),g.update(),N()};if(!ee)return ct(1),oe?.();ct(0);let wt=performance.now(),Dt=(kt)=>{let Et=Math.max(0,Math.min(1,(kt-wt)/ee));if(ct(Le(Et,0,1)),Et<1)S=requestAnimationFrame(Dt);else oe?.()};S=requestAnimationFrame(Dt)}return new ResizeObserver(()=>{let{clientWidth:ee,clientHeight:oe}=l;if(!ee||!oe)return;if(h.setSize(ee,oe,!1),u.aspect=ee/oe,u.updateProjectionMatrix(),!A)ie(0);N()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{Qf(f),N()}),H(),O(),{STEPS:s,onPose(ee,oe){V=ee,G=oe},repose(){j(d)},info:()=>{let ee=performance.now();return h.render(f,u),h.getContext().finish(),[+(performance.now()-ee).toFixed(1),h.info.render.calls]},at:j,play:U,pause:L,get f(){return T},get t(){return d},get d(){return P()},get on(){return x},toggle(){x?L():U()},home(){A=!1,ie(600)},step(ee,oe=!0){let he=!!I().loose!=!!s[ee].loose||!!I().far!=!!s[ee].far;L(),I().play?.f(P()),M=ee,A=!1,d=0,H(),j(oe?0:P()),ie(he?0:850,()=>{if(oe&&M==ee)U()})}}}var kh=new Ve,ce={};var xt=(e,t)=>{let n=new Ve;t(n),kh.add(n),ce[e]=n},dp=(e)=>{xt("board",(t)=>Oi(t,70,50,e.color,(n)=>e.face(n),1.6,(n)=>e.face(n,!0))),xt("ruler",(t)=>{for(let n of[1,-1]){let i=q(t,new Rn(84,62),le(16777215,0.6,0,{transparent:!0,map:Yt(84,62,(s)=>{for(let r=1;r<=24;r++)for(let o of[2.6,59.4]){let a=e.col(r,n<0);Ze(s,a,42+ze(r),o,a.length>1?1.75:2.1,"#ffc857")}for(let r=1;r<=18;r++)for(let o of[3.4,80.6])Ze(s,e.row(r),o,31+n*dt(r),1.8,"#7cf29a")})}),0,n>0?-0.2:-1.4,0);i.rotation.x=-n*Ue/2,i.castShadow=!1}})},QM=le(13666894,0.35,0.85),gy=le(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8});var Ds=new D(0,-1,0),es=(e,t,n,i)=>e.quaternion.setFromUnitVectors(Ds,new D(t,n,i).normalize());xt("iron",(e)=>{let t=new Ve;q(t,ke(1.3,7,20,0.25),le(13209434,0.35,0.8),0,3.5,0),q(t,ke(2,16),_t,0,15,0),q(t,ke(3.4,3),le(2763312,0.6),0,24,0),q(t,ke(3,34),le(4156415,0.5),0,42,0),es(t,0.55,1,0.5),e.add(t);let n=new Ve;q(n,ke(0.4,40,10),le(14672874,0.3,0.9),0,20,0),es(n,-0.9,1,0.35),e.add(n)});var Za=(e,t)=>{let n=new Ve;return q(n,ke(0.7,9,14,0.12),_t,0,4.5,0),q(n,ke(2.1,26,20,1.6),le(t,0.5),0,22,0),q(n,ke(2.8,1.6),le(t,0.5),0,10,0),n.scale.setScalar(0.75),e.add(n),n};xt("probes",(e)=>{es(Za(e,14826318),0.45,-1,-0.25),es(Za(e,2434348),-0.45,-1,-0.25)});var fp=(e,t)=>e.position.y=t;var ho=ce.iron.children,pp=(e,t,n,i=-1.9)=>{ho[0].position.set(e,i-n,t),ho[1].position.set(e-0.3,i-0.2-n*1.6,t)};for(let e of ho)e.scale.setScalar(0.6);ho[0].quaternion.setFromUnitVectors(Ds,new D(-0.5,1,0.45).normalize());ho[1].quaternion.setFromUnitVectors(Ds,new D(0.8,1,0.3).normalize());var ew=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((e)=>new fn().setFromUnitVectors(Ds,new D(...e).normalize())),tw=[[0.45,1,0.3],[-0.45,1,0.3]].map((e)=>new fn().setFromUnitVectors(Ds,new D(...e).normalize()));var _y=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],xy=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],yi=10,pn=17,by=0,Hh=2,fo=(e)=>e*Ue/10,Ja=(e,t)=>[Math.sin(fo(e))*t,Hh-Math.cos(fo(e))*t],xr=(e)=>new D(...e),Vh={red:[23,38],black:[23,52]},uo="",yn,Ls,_p,Ka;xt("dmm",(e)=>{yn=new Ve,e.add(yn),q(yn,xe(70,24,126,5),le(1710623,0.6),0,12,0);let t=q(yn,new Rn(66,122),le(16777215,0.6,0,{map:Yt(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of xy)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,Hh,30,fo(s)-Ue/2-0.11,fo(r)-Ue/2+0.11),i.stroke();_y.forEach((s,r)=>{let[o,a]=Ja(r,24.6);Ze(i,s,o,a,r==yi||r==pn?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=Ja(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=Ja(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}Ze(i,"DCV",-27,-25,3.4,"#fff"),Ze(i,"ACV",27,-25,3.4,"#fff"),Ze(i,"Ω",-14,32,4.4,"#4fc06a"),Ze(i,"DT-830B",-18,42,4,"#fff"),Ze(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),Ze(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),Ze(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),Ze(i,"COM",12.5,52,3.4,"#fff"),Ze(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);t.rotation.x=-Ue/2,t.castShadow=!1;for(let[i,s]of[[29,32],...Object.values(Vh)])q(yn,ke(3.4,0.8),Bt,i==29?29:i,24.3,s);let n=q(yn,new Rn(50,21),le(16777215,0.35,0,{map:Yt(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!uo)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle";let s=/^-?1$/.test(uo);i.textAlign=s?"left":"right",i.fillText(uo,s?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Ue/2,n.castShadow=!1,_p=n.material.map,Ls=new Ve,Ls.position.set(0,24,Hh),yn.add(Ls),q(Ls,ke(17,4,48),le(986899,0.5),0,2,0),q(Ls,xe(8,5,32,1.5),le(2105382,0.5),0,5.5,0),q(Ls,xe(1.6,0.5,9),le(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),Ka=q(yn,new Ni(4.3,0.55,10,32),le(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),Ka.rotation.x=Ue/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=Vh[i];q(yn,ke(3,9),le(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=Za(e,i);s.name="tip"}for(let i of[14164783,2434348])q(e,new gn,le(i,0.5)).name="lead";for(let i of[0,1]){let s=q(e,new Ni(2.6,0.45,8,32),new Li({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Ue/2}});var Xh=(e)=>ce.dmm.children.filter((t)=>t.name==e),zh=Xh("tip"),yy=Xh("lead"),vy=Xh("halo"),xp=(e)=>{if(e!=uo)uo=e,_p.userData.go()},Sy=(e)=>{let t=Math.floor(e);return fo(t)+(e-t)*Ue/10},bp=(e)=>{Ls.rotation.y=-Sy(e);let[t,n]=Ja(Math.round(e),24.6);Ka.position.set(t,24.6,n),Ka.visible=Math.round(e)!=0},qh=(e,t)=>{bp(e),xp(t)},Ns=(e,t,n)=>new fn().setFromUnitVectors(Ds,xr([e,t,n]).normalize()),My={1:[Ns(0.4,-1,-0.75),Ns(-0.4,-1,-0.75)],"-1":[Ns(0.4,1,0.75),Ns(-0.4,1,0.75)]},Ut=2.8,Kt=1.5;function Qa(e,{to:t=yi,from:n=t,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:h,lean:f,halo:u=1,lead:g=Kt,good:_=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let v=g+e.length*Ut+0.2,p=t==pn?"0.00":"1",m=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],M=(w)=>{let A=Math.floor((w-g)/Ut);return w<g?[-1,0]:[Math.min(A,e.length-1),w-g-Math.min(A,e.length-1)*Ut]};return{play:{d:v,f:(w)=>{c?.(w),yn.position.set(...i),yn.scale.setScalar(s),yn.rotation.x=o>0?0:Ue;let A=Le(w,0.2,1.1),[d,x]=M(w),E=(V)=>e[V]?.[8]??t,I=E(Math.max(d,0)),P=I==pn+1?"00.0":I>=yi&&I<=yi+4?"1":"0.00";bp(d<1?n+(I-n)*A:E(d-1)+(I-E(d-1))*Le(x,0.1,0.75));let H=d<1?m:e[d-1],O=d<0?m:e[d],z=Le(x,0,0.85),Z=d>=0&&x>0.85&&!e[d][7],B=d<0?"":e[d][2];xp(Wh&&Z?B=="1"?"00.3":P:n==by&&w<0.5?"":!Z?P:x<1.05&&B!="1"&&I==pn?(+B*0.93).toFixed(2):B),zh.forEach((V,G)=>{if(V.scale.setScalar(r*0.75),V.quaternion.copy((f||My[o])[G]),V.position.set(...[0,1,2].map((j)=>H[G][j]+(O[G][j]-H[G][j])*z)),H[G].some((j,be)=>Math.abs(j-O[G][be])>0.1))V.position.y+=o*Math.sin(z*Ue)*14;if(Z&&!G&&e[d][9])V.position.x+=e[d][9]*Le(x,1.1,2.6);V.updateMatrix()}),vy.forEach((V,G)=>{if(V.visible=Z,Z){if(V.position.set(...O[G]),V.position.y+=o*0.3,!G&&e[d][9])V.position.x+=e[d][9]*Le(x,1.1,2.6);V.scale.setScalar(u*r*(0.75+0.3*Math.abs(Math.sin((x-0.85)*4)))),V.material.color.set(Wh?16727536:O[3]===!1?16762967:8188570)}}),yn.updateMatrix(),yy.forEach((V,G)=>{let[j,be]=Vh[G?"black":"red"],U=xr([j,32,be]).applyMatrix4(yn.matrix),L=xr([0,36,0]).applyMatrix4(zh[G].matrix),J=xr([0,1,0]).applyQuaternion(zh[G].quaternion),ie=i[1]+o*3,ee=new Ki([U,U.clone().add(xr([5,o*5,0])),xr([U.x+(L.x-U.x)*0.5,ie+o*(10+G*3),Math[o>0?"max":"min"](U.z,L.z)+o*(4+G*5)]),L.clone().addScaledVector(J,11),L],!1,"centripetal");V.geometry.dispose(),V.geometry=new ji(ee,48,0.95*r/1.5,8)});let N=new Set(d>=0&&(Z||e[d][7]&&x>1.3)?e[d][4]||[]:[]);for(let V of Gh)if(!N.has(V))mp(V).material=gp[V],Gh.delete(V);for(let V of N){let G=mp(V);if(G.material!=ja)gp[V]=G.material,G.material=ja,Gh.add(V)}},lead:g,list:e},say:(w)=>{let[A,d]=M(w);if(A<0)return[];if(e[A][7])return[[e[A][5],...a]];if(e[A][6]==="")return[[e[A][5],...a]];let x=e[A][6]||(e[A][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(h?"":`${A+1} of ${e.length}: `)+e[A][5],...a],[`Good: ${x}`,..._,"good"]]}}}var mp=(e)=>{let[t,n]=e.split(":"),i=ce[t];return n?i.children[n].children[0]:i.children[0]},ja=le(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),Gh=new Set,gp={};var Wh=!1;var yp=(e)=>{Wh=!!e,ja.color.set(e?16727536:8188570),ja.emissive.set(e?14684368:4186218)};var St=(e,t,n,i,s,r,o)=>({id:e,side:"under",a:t,an:n,b:i,bn:s,col:r,thick:o}),tl={drvPower:[St("v1","K4","BAT row","X11","Driver 1, VM","red",1),St("g1","P2","GND row","X13","Driver 1, GND","black",1),St("v2","L4","BAT row","X2","Driver 2, VM","red",1),St("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[St("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),St("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),St("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),St("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),St("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),St("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[St("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),St("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[St("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),St("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),St("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),St("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[St("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),St("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),St("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),St("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[St("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[St("wl","E4","5V row","whiteL","white lights, resistors","red"),St("ws","I6","ESP32 pin 18","whiteS","white lights, short legs","white"),St("rs","J6","ESP32 pin 19","redL","red lights, resistors","yellow"),St("rg","K2","GND row","redS","red lights, short legs","black"),St("ol","C16","ESP32 pin 13","leftL","left yellow light, resistor","orange"),St("or","O6","ESP32 pin 23","rightL","right yellow light, resistor","blue"),St("og","M2","GND row","turnS","yellow lights, short legs","black")]},po=(e)=>tl[e].map((t)=>[t.a,t.an,t.b,t.bn,["w_"+t.id]]),vp=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],Sp=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],el=(e,t,n,i)=>i.slice(1).map((s,r)=>[n+(t-r),`Driver ${e}, ${i[r]}`,n+(t-r-1),`Driver ${e}, ${s}`,[]]),br={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},wy=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:po("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:po("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:po("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:po("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:po("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([e,t])=>br[e][0]<br[t][0]?[...br[e],...br[t],[]]:[...br[t],...br[e],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:el(1,18,"R",vp)},{k:"d1r",n:"Driver 1, motor side",p:el(1,18,"X",Sp)},{k:"d2l",n:"Driver 2, ESP32 side",p:el(2,9,"R",vp)},{k:"d2r",n:"Driver 2, motor side",p:el(2,9,"X",Sp)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([e,t,n,i])=>[e,"ESP32 pin "+t,n,"ESP32 pin "+i,[]])}],Ty="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),Ay="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),Mp=(e)=>String.fromCharCode(65+e),wp=(e,t)=>e.map((n,i)=>[Mp(i)+t,"ESP32 pin "+n,Mp(i+1)+t,i<14?"ESP32 pin "+e[i+1]:"empty leg",[]]),yr=(e)=>wy.find((t)=>t.k==e),aw=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},yr("rows"),yr("apart"),{k:"e16",n:"ESP32 legs, row 16",p:wp(Ty,16)},{k:"e6",n:"ESP32 legs, row 6",p:wp(Ay,6)},yr("d1l"),yr("d1r"),yr("d2l"),yr("d2r")],lw={k:"motor",n:"The 4 motors",ok:1,p:tl.motors.map(([e,t,n,i,s],r)=>[t,`${e}, ${n}`,i,`${e}, ${s}`,[]])},cw={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((e)=>[...e,[]])};var ts=(e,t,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",e,t],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",t]],Hn=(e)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",e]];var nl="Must be connected",il="Must not touch",vr="Measure volts";xt("blob",(e)=>{q(e,new Cn(1,18,12),le(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var xw=[Ns(0.95,1,0.12),Ns(-0.95,1,0.12)];var Ey=[["A16","A4"],["B6","B2"],["A6","B10"]],bw=[...Ey,...["drvPower","drv3v3","standby","front","rear"].flatMap((e)=>tl[e].map((t)=>[t.a,t.b]))];function Tp(e){let t=[];for(let a in ce)if(a.startsWith("w_")){let[,l,c]=ce[a].children;t.push({id:a,o:[ce[a]],e:[l.position,c.position]})}for(let a of["mbred","mbblk"])if(ce[a])t.push({id:a,o:[ce[a]],e:[]});if(ce.links?.children.forEach((a,l)=>t.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),ce.mstub)for(let a=0;a<ce.mstub.children.length;a+=2){let[l,c]=ce.mstub.children.slice(a,a+2);t.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>ce[a]?a=="dmm"?ce[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):ce[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(ce).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return e.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of t)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((h)=>o(c,h)))))l.o.forEach(a)}),e.show=(a)=>{Object.assign(i,a),e.repose()},e.shown=()=>t.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||ce.links.visible)&&(a.id!="mstub"||ce.mstub.visible)).map((a)=>a.id),e}var mo={base:"",ready:()=>{}},Ry=[0,1,0],Sr=[0,-1,0],ns={mic:["Microphone","mic",(e,t)=>{q(e,ke(7,1.6,48),[le(1118484,0.5),le(16777215,0.45,0.05,{map:Yt(14,14,(n)=>{n.fillStyle="#121216",n.fillRect(0,0,14,14),n.strokeStyle="#d8b25a",n.lineWidth=0.9;for(let i of[0.3,3.45])n.beginPath(),n.arc(7,7,6.2,i,i+2.5),n.stroke();mr(n,7,7,1,"#d8b25a"),["L/R","WS","SCK"].forEach((i,s)=>Ze(n,i,7+(s-1)*2.54,5,0.95)),["GND","VDD","SD"].forEach((i,s)=>Ze(n,i,7+(s-1)*2.54,9.1,0.95))})}),le(1118484,0.5)],0,-0.8,0),[["L/R","WS","SCK"],["GND","VDD","SD"]].forEach((n,i)=>n.forEach((s,r)=>{let o=(r-1)*2.54,a=i?3.8:-3.8;q(e,ke(0.8,0.8,12),Pn,o,0.3,a),q(e,xe(2.5,2.5,2.5),le(15254058,0.5),o,-2.9,a),q(e,xe(0.64,8,0.64),ii,o,-3.5,a),t[s]=[o,-4.6,a,Sr]}))}],amp:["Amplifier MAX98357",2724,(e,t)=>{Oi(e,18,19,4857734,(i)=>{["LRC","BCLK","DIN","GAIN","SD","GND","VIN"].forEach((s,r)=>{mr(i,16.2,9.5+(r-3)*2.54),Ze(i,s,14.7,9.5+(r-3)*2.54,1.2,"#fff","right")}),Ze(i,"MAX98357A",8.2,1.4,1.1),Ze(i,"+",5.4,7,1.8),Ze(i,"-",5.4,12,1.8)});let n=le(3124810,0.45);q(e,xe(7.4,8.4,10.2,0.3),n,-6.6,4.2,0);for(let i of[-2.5,2.5])q(e,ke(1.7,0.4),_t,-6.2,8.4,i),q(e,xe(2.6,0.5,0.4),xn,-6.2,8.5,i),q(e,xe(0.4,2.6,2.8),xn,-10.35,2.6,i);q(e,xe(3,0.8,3),xn,1.4,0.4,0.4);for(let[i,s]of[[0,-4],[2.6,-4.2],[0,5],[2.4,5.4]])Xa(e,i,s);["LRC","BCLK","DIN","GAIN","SD","GND","VIN"].forEach((i,s)=>{let r=(s-3)*2.54;q(e,ke(0.8,0.8,12),Pn,7.2,0.3,r),q(e,xe(2.5,2.5,2.5),le(15254058,0.5),7.2,-2.9,r),q(e,xe(0.64,8,0.64),ii,7.2,-3.5,r),t[i]=[7.2,-4.6,r,Sr]}),t["SPK+"]=[-10.6,2.6,-2.5,[-1,0,0]],t["SPK-"]=[-10.6,2.6,2.5,[-1,0,0]]}],speaker:["Speaker, 3070","spk",(e,t)=>{q(e,xe(31,15,70,1),so,0,8,0),q(e,xe(31,2,70,0.8),so,0,16,0);let n=q(e,ke(12.5,1.4,48),le(986898,0.5),0,17.2,0);n.scale.z=1.7;let i=q(e,new Ni(10,1.7,14,48),le(1842208,0.4),0,17.6,0);i.rotation.x=Ue/2,i.scale.y=1.7,q(e,new Cn(6,32,16,0,7,0,1.2),le(2763312,0.35),0,14.7,0).scale.set(1,0.8,1.5);for(let r of[-13,13])for(let o of[-32,32])q(e,ke(2,0.3),xn,r,17,o);t["+"]=[15.5,8,24,[1,0,0]],t["-"]=[15.5,8,27,[1,0,0]]}],knob:["Knob module",1103,(e,t)=>{Oi(e,27,19,1118486,(n)=>{["CLK","DT","SW","+","GND"].forEach((i,s)=>{mr(n,25,9.5+(s-2)*2.54),Ze(n,i,23.4,9.5+(s-2)*2.54,1.4,"#fff","right")}),Ze(n,"KY-040",4,17.4,1.4)}),q(e,xe(12,6.6,12.4,0.3),le(2072210,0.45),-5.2,3.3,0),q(e,xe(12.2,1.4,12.6,0.3),_t,-5.2,6.4,0),q(e,ke(3.5,6),_t,-5.2,9.4,0),q(e,ke(3,13,40),_t,-5.2,18,0),q(e,xe(1.4,9,6.4),le(1380395,0.9),-3,20.4,0).visible=!1,["CLK","DT","SW","+","GND"].forEach((n,i)=>{let s=(i-2)*2.54;q(e,xe(2.5,2.5,2.5),Bt,11.6,1.25,s),q(e,xe(7.6,0.64,0.64),ii,15.6,1.4,s),t[n]=[14,1.4,s,[1,0,0]]})}],screen:["Touch screen, back side up","pen",(e,t)=>{let n=new yh,i=(r)=>{let o=n.load(mo.base+r,()=>mo.ready());return o.colorSpace=qr,o.anisotropy=16,o},s=le(11740718,0.5);q(e,xe(86,1.6,50),[s,s,le(16777215,0.42,0.05,{map:i("screen-back.jpg")}),le(16777215,0.3,0,{map:i("screen-front.jpg")}),s,s],0,-0.8,0),q(e,xe(69,4,49.6,0.4),xi,1,-3.6,0),q(e,xe(26,2.8,27,0.3),_t,-3.4,1.4,11.3).material=le(13619926,0.32,0.9);for(let r of[-38,38])for(let o of[-21,21])q(e,ke(2,3.4),xi,r*1.02,-7.3,o);["T_IRQ","T_DO","T_DIN","T_CS","T_CLK","SDO","LED","SCK","SDI","DC","RESET","CS","GND","VCC"].forEach((r,o)=>{let a=(o-6.5)*2.54;q(e,xe(2.5,2.5,2.5),Bt,-41.4,1.25,a),q(e,xe(0.64,8.5,0.64),ii,-41.4,4.25,a),t[r]=[-41.4,5.5,a,Ry]})}],led:["Light bar",1818,(e,t)=>{Oi(e,54.2,10.2,1118484,(n)=>{[["GND",1.6],["DIN",4],["5V",6.3],["GND",8.6]].forEach(([i,s])=>{n.fillStyle="#d3d6da",n.fillRect(51.6,s-0.85,2.6,1.7),Ze(n,i,51,s,1.25,"#fff","right")})},1.2);for(let n=0;n<8;n++){let i=-22.4+n*5.75;q(e,xe(5,1.5,5,0.2),xi,i,0.75,0);let s=q(e,ke(1.9,0.2,32),le(16773568,0.2,0,{emissive:16762967,emissiveIntensity:0.35}),i,1.55,0);q(e,xe(0.7,0.2,0.7),xn,i,1.6,0)}t.GND=[25.8,0.5,-3.5,[1,0,0]],t.DIN=[25.8,0.5,-1.1,[1,0,0]],t["4-7VDC"]=[25.8,0.5,1.2,[1,0,0]]}],usb:["USB-C socket",3393,(e,t)=>{q(e,xe(11,9,15,3),Bt,0,5,0),q(e,xe(3,11,17,3),Bt,-5.6,5.4,0);let n=q(e,xe(1,3.4,9.2,0.5),_t,-7,5.4,0);q(e,xe(1.1,1,6.4),xn,-7.1,5.4,0),t.red=[5.5,5,-2,[1,0,0]],t.black=[5.5,5,2,[1,0,0]]}],sw:["Power switch",1864,(e,t)=>{q(e,xe(15,2,10.5,0.5),so,0,13,0),q(e,xe(12.6,9,8.4),so,0,8,0);let n=q(e,xe(11,4,7,0.6),Bt,0,14.4,0);n.rotation.z=-0.2,n.name="rock";let i=q(e,new Rn(9,5),le(16777215,0.5,0,{transparent:!0,map:Yt(9,5,(s)=>{Ze(s,"I",2,2.5,3),Ze(s,"O",7,2.5,3)})}),0,2.05,0);i.rotation.x=-Ue/2,n.add(i);for(let s of[-3,3])q(e,xe(0.8,4.4,4),_t,s,2.4,0);t.in=[-3,0.4,0,Sr],t.out=[3,0.4,0,Sr]}]},Ap=(e)=>(t,n)=>{q(t,ke(8,3.6,48,9),Bt,0,0,0);let i=q(t,new Cn(6,40,20,0,7,0,1.35),le(e,0.3),0,0,0);i.scale.y=0.72;let s=q(t,new Ni(6.4,1.4,14,48),Bt,0,1.8,0);s.rotation.x=Ue/2,q(t,ke(5.8,11,40),Bt,0,-7,0);let r=q(t,ke(8.2,2.4,6),_t,0,-6,0);for(let o of[-2.5,2.5])q(t,xe(0.6,7,2.2),_t,o,-15.6,0);q(t,ke(9,1.2,40),le(16777215,0.3,0,{transparent:!0,opacity:0.25}),0,-21.4,0).name="stand",n.A=[-2.5,-18.4,0,Sr],n.B=[2.5,-18.4,0,Sr]};ns.red=["Red button",2561,Ap(13117470)];ns.blue=["Blue button",2559,Ap(2064342)];var Cy=(e,t)=>{let n=new Ve;q(n,ke(5,17,48),[le(1381916,0.35,0.1),_t,Bt]);let i=q(n,new Ji(5.06,5.06,16.6,16,1,!0,-0.85,1.7),le(16777215,0.4,0.1,{map:Yt(9,17,(r)=>{r.fillStyle="#c3cad6",r.fillRect(0,0,9,17);for(let o=0;o<4;o++)r.fillStyle="#15161c",r.fillRect(3,2+o*4,3,0.9)},12)}));i.rotation.y=Ue/2;let s=q(n,new Ji(5.06,5.06,16.6,24,1,!0,-0.9,1.8),le(16777215,0.4,0.1,{transparent:!0,map:Yt(18,17,(r)=>{r.fillStyle="#e9ecf2",Ze(r,"1000uF",9,6,3.6,"#e9ecf2"),Ze(r,"16V",9,11,3.6,"#e9ecf2")},12)}));return s.rotation.y=-0.55,n.rotation.x=-Ue/2,n.position.set(0,t,0),e.add(n),n},Py=(e,t)=>q(e,new ji(new Ki(t.map((n)=>new D(...n)),!1,"centripetal"),24,0.32,8),_t);ns.caps=["2 capacitors, 1000uF",515,(e,t)=>{[5.2,15.4].forEach((i,s)=>{let r=new Ve;r.name="cap"+s,Cy(r,i);for(let o of[-1,1])Py(r,[[o*2.5,i,-8.4],[o*2.7,i,-11],[o*4,(i+10.3)/2,-16],[o*4,10.3+(s?0.35:-0.35),-20],[o*4,10.3+(s?0.3:-0.3),-24.4]]);e.add(r)});let n=q(e,xe(10.8,20.8,6,4.6),le(15324554,0.8,0,{transparent:!0,opacity:0.55}),0,10.3,1);n.name="band",t["+"]=[-4,10.3,-23,[0,0,-1]],t["-"]=[4,10.3,-23,[0,0,-1]]}];ns.ledb=["Light bar, back side",1818,(e,t)=>{let n=[["GND",1.4],["4-7VDC",3.8],["DIN",6.3],["GND",8.8]];Oi(e,54.2,10.2,1118484,(i)=>{for(let[s,r]of n)i.fillStyle="#d3d6da",i.fillRect(51.2,r-0.8,3,1.6),i.fillRect(0,r-0.8,3,1.6),Ze(i,s,50.6,r,1.4,"#fff","right"),Ze(i,s=="DIN"?"DOUT":s,3.6,r,1.4,"#fff","left");for(let s of[16,38])i.fillStyle="#d9dade",i.beginPath(),i.arc(s,5.1,1.3,0,7),i.fill()},1.2);for(let i=0;i<8;i++)q(e,xe(5,1.5,5,0.2),xi,-22.4+i*5.75,-1.95,0);n.forEach(([i,s],r)=>t[r==3?"GND2":i]=[25.6,0.4,s-5.1,[1,0,0]])}];var sl={r:14826318,o:15763770,k:4604495,n:9067060,y:15909424,g:4177762,b:3516392,v:10117848,e:10132646,w:15856110},Vn={r:"red",o:"orange",k:"black",n:"brown",y:"yellow",g:"green",b:"blue",v:"purple",e:"grey",w:"white"},rl=[[2,"usb","red","sw:in","r","thick"],[2,"sw","out","B4","r","thick"],[2,"caps","+","B3","r","thick"],[2,"caps","-","B13","k","thick"],[2,"usb","black","B14","k","thick"],[3,"screen","VCC","A10","o",""],[3,"screen","GND","A20","k",""],[3,"screen","CS","41","b",""],[3,"screen","RESET","39","e",""],[3,"screen","DC","40","v",""],[3,"screen","SDI","47","g",""],[3,"screen","SCK","21","y",""],[3,"screen","LED","42","w",""],[3,"screen","T_CLK","21b","y",""],[3,"screen","T_CS","14","b",""],[3,"screen","T_DIN","47b","g",""],[3,"screen","T_DO","13","v",""],[3,"screen","T_IRQ","12","e",""],[4,"mic","VDD","A9","o",""],[4,"mic","GND","A15","k",""],[4,"mic","L/R","A16","n",""],[4,"mic","WS","4","y",""],[4,"mic","SCK","5","g",""],[4,"mic","SD","6","b",""],[4,"amp","VIN","A5","r",""],[4,"amp","GND","A17","k",""],[4,"amp","DIN","7","v",""],[4,"amp","BCLK","15","e",""],[4,"amp","LRC","16","w",""],[4,"speaker","+","amp:SPK+","r","own"],[4,"speaker","-","amp:SPK-","k","own"],[5,"red","A","38","w","half"],[5,"red","B","A21","n","half"],[5,"blue","A","17","w","half"],[5,"blue","B","A22","n","half"],[5,"knob","+","A8","o",""],[5,"knob","GND","A18","k",""],[5,"knob","CLK","1","y",""],[5,"knob","DT","2","g",""],[5,"knob","SW","8","b",""],[5,"led","4-7VDC","A2","r","half"],[5,"led","GND","A19","n","half"],[5,"led","DIN","18","v","half"]];var ol=(e)=>/^[A-R]\d+$/.test(e);var vi=(e)=>{if(ol(e))return e;let t=/b$/.test(e),n=gr(e.replace("b",""));return bi(n.c,t?Ke.extra:n.r)},Iy=(e)=>{let[t,n]=lo(e);if(n!=Ke.power&&n!=Ke.power-1)return"";return Object.keys(bn).find((i)=>t>=bn[i][0]&&t<=bn[i][1])||""},Mr=(e)=>ol(e)?Iy(e)+" row":"pin "+e.replace("b",", second wire pin"),go=(e,t)=>`w_${e}_${t}`;var lt=-9,ln=(e)=>new D(...e),Mn=+document.body.dataset.part.slice(1);mo.base="../../arcade-3d/";mo.ready=()=>dispatchEvent(new Event("resize"));dp(Bh);hp(xt);var vn={},Wn=(e,t,n,i,s,r=[0,0,0])=>xt(e,(o)=>{let a=new Ve,l={};ns[t][2](a,l),a.position.set(n,lt+i,s),a.rotation.set(...r),a.updateMatrix();for(let c in l){let[h,f,u,g]=l[c];vn[e+":"+c]={p:ln([h,f,u]).applyMatrix4(a.matrix),d:ln(g).transformDirection(a.matrix)}}a.traverse((c)=>{if(c.name=="stand")c.visible=!1}),o.add(a)}),$h=(e,t,n,i)=>xt(e,(s)=>{let r=new Ve;r.position.set(t,lt,n),i(r),s.add(r)}),Zh=(e,t,n,i,s,r)=>{let o=q(e,new Rn(t,n),le(16777215,0.6,0,{transparent:!0,map:Yt(t,n,s,r)}),0,i,0);return o.rotation.x=-Ue/2,o.castShadow=!1,o},bo=(e,t,n,i,s=90)=>q(e,new ji(t,s,n,10),i),Ar=(e)=>new Ki(e.map((t)=>Array.isArray(t)?ln(t):t),!1,"centripetal");Wn("usb","usb",-88,0,66);Wn("sw","sw",-40,5.3,46,[Ue/2,0,0]);Wn("caps","caps",40,0,74);if(Mn==3)Wn("screen","screen",104,9,-4);if(Mn==4)Wn("mic","mic",-66,15,-44,[1.05,0,0]),Wn("amp","amp",-72,20,8,[1.05,Ue/2,0]),Wn("speaker","speaker",-136,0,12);if(Mn==5)Wn("red","red",76,5,56,[Ue,0,0]),Wn("blue","blue",106,5,56,[Ue,0,0]),Wn("knob","knob",100,6,-2,[0,Ue,0]),Wn("led","ledb",-104,3.6,-8);xt("esp",(e)=>{let t=co(),n=q(t,new Cn(0.9,14,10),new Li({color:16728128}),-24.5,1.2,9.2),i=q(t,new Cn(2.6,16,12),new Li({color:16724016,transparent:!0,opacity:0.35,depthWrite:!1}),-24.5,1.2,9.2);n.name=i.name="pled",e.add(t)});var os=[0,12.6,dt(8)],Rp=(e,t)=>{q(e,xe(8.4,2.6,8.6,1.2),_t,t-0.6,0,0),q(e,xe(20,6.6,11.4,2.6),le(2763313,0.5),t-14.6,0,0)},Dy=le(3487037,0.55);$h("chg",0,0,(e)=>{let t=new Ve;Rp(t,0),bo(t,Ar([[-24,0,0],[-33,-1,-1],[-40,-2.6,-10],[-42,-2.8,-30],[-42,-2.8,-46]]),1.7,Dy),t.position.set(-95.5,5.4,66);let n=new Ve;q(n,xe(34,24,30,4),le(15856116,0.4),0,12,0),Zh(n,30,12,24.1,(i)=>{Ze(i,"5V 2A",15,6,6,"#50505a")}),n.position.set(-42,-5.4,-60),t.add(n),e.add(t)});xt("mac",(e)=>{let t=new Ve;Rp(t,0),bo(t,Ar([[-24,0,0],[-34,-1,0],[-52,-10,6],[-74,-22,10],[-120,-22,6]]),1.7,le(15329774,0.5)),e.add(t)});xt("press",(e)=>{let t=le(16762967,0.35,0,{emissive:16753183,emissiveIntensity:0.5}),n=new Ve;q(n,ke(2.6,7,24,0.1),t,0,3.5,0),q(n,ke(1.1,11),t,0,12,0),n.rotation.x=Ue/2,e.add(n)});var Ly=[-95.5,lt+5.4,66],xo=[-40,lt+5.3,60],Ny=()=>{let e;return ce.sw.traverse((t)=>{if(t.name=="rock")e=t}),e},Uy=Ny(),rs={sw:null,cable:null,mac:null},Si=(e)=>{rs.sw=!!e,Uy.rotation.z=e?0.2:-0.2},as=(e)=>{rs.cable=e>0.98,ce.chg.children[0].children[0].position.x=Ly[0]-34*(1-e)},ll=(e,t=[-33.3,os[1]+1.7,os[2]+6.2])=>{rs.mac=e>0.98,ce.mac.children[0].position.set(t[0]-34*(1-e),t[1],t[2])},Jh=(e,t,n)=>{let i=e>t-0.9&&e<t+0.5,s=xo[0]+(n?-3:3);ce.press.visible=i,ce.press.position.set(s,xo[1],xo[2]+1.5+13*(1-Le(e,t-0.7,t))+16*Le(e,t+0.1,t+0.5))},Cp=(e,t)=>{ce.press.visible=!1,as(Le(e,t,t+1)),Jh(e,t+2,1),Si(e>t+2),Fs(e>t+2.1)},Fs=(e)=>ce.esp.traverse((t)=>{if(t.name=="pled")t.visible=!!e});xt("ironT",(e)=>{let t=new Ve;q(t,ke(1.3,7,20,0.25),le(13209434,0.35,0.8),0,3.5,0),q(t,ke(2,16),_t,0,15,0),q(t,ke(3.4,3),le(2763312,0.6),0,24,0),q(t,ke(3,34),le(4156415,0.5),0,42,0),es(t,0.5,-1,-0.45),t.scale.setScalar(0.7),e.add(t);let n=new Ve;q(n,ke(0.4,40,10),le(14672874,0.3,0.9),0,20,0),es(n,-0.85,-1,-0.3),n.scale.setScalar(0.7),e.add(n)});var Os=(e,t,n=1.3)=>{let i=0,s=null;for(let[r,o]of t){if(e>r+n*0.55)i++;if(e>r-0.35&&e<r+n+0.3)s=[r,o]}if(ce.ironT.visible=!!s,s){let[r,o]=s,a=26*(1-Le(e,r-0.35,r))+26*Le(e,r+n-0.1,r+n+0.3),l=Array.isArray(o)?o:o.toArray();ce.ironT.children[0].position.set(l[0],l[1]+0.5+a,l[2]),ce.ironT.children[1].position.set(l[0]+0.4,l[1]+0.5+a*1.5+(e>r+n*0.7?5:0),l[2])}return i};xt("cutter",(e)=>{for(let t of[-1,1]){let n=new Ve;q(n,xe(1.6,1.8,13,0.5),_t,0,0,6),q(n,xe(4.4,4,40,1.8),le(14826318,0.5),t*1.6,0,32),n.rotation.y=t*0.22,e.add(n)}});var Pp=(e,t,n,i,s)=>{ce.cutter.visible=e>t-0.7&&e<t+0.7,ce.cutter.position.set(n,i,s+34*(1-Le(e,t-0.7,t-0.1))+34*Le(e,t+0.25,t+0.7));let r=0.22*(1-Le(e,t-0.08,t+0.1));ce.cutter.children.forEach((o,a)=>o.rotation.y=(a?1:-1)*r)};xt("finger",(e)=>{let t=new Ve,n=le(14262396,0.6);q(t,new Ta(5,30,10,24),n,0,20,0),q(t,new Cn(3.4,20,14),le(15780272,0.35),0,6.5,-3.6).scale.set(1,1.25,0.5),es(t,-0.25,-1,-0.55),e.add(t)});xt("eyes",(e)=>{for(let t=0;t<2;t++){let n=q(e,new Ni(2.9,0.5,8,32),new Li({color:16762967,depthTest:!1}));n.renderOrder=9,n.castShadow=!1,n.rotation.x=Ue/2}});var cl={},Sn={};var Ip=(e,t)=>{let n=q(e,xe(2.45,14,2.45,0.15),Bt);n.position.copy(t).multiplyScalar(5.5),n.quaternion.setFromUnitVectors(ln([0,1,0]),t)},Dp=(e,t=1.05)=>q(e,new Cn(t,14,10),Pn),Lp=(e,t,n,i,s,r,o,a,l,c)=>{cl[e]=t,Sn[e]={A:s,B:r,da:o,db:a},xt(e,(h)=>{bo(h,t,n,le(i,0.45));for(let[f,u,g]of[[s,o,l],[r,a,c]]){let _=new Ve;if(_.position.copy(f),g=="plug")Ip(_,u);else if(g=="ball")Dp(_,n>0.8?1.25:1);h.add(_)}})},al=ln([0,1,0]),In=dt(17),is=ze(7),Us=ze(12),wr=(e)=>vn[e].p.toArray(),Yh={w_usb_red:["r",[wr("usb:red"),[-76,-5,62],[-60,-7,46],[-48,-6,40],[-43.2,-4,42.5],wr("sw:in")]],w_sw_out:["r",[wr("sw:out"),[-36.6,-4,42],[-30,-3,36],[-20,1,31],[is-0.3,2.6,28],[is,1.2,24],[is,1.1,21.6],[is-0.8,1.1,19.4],[ze(5.6),1.1,In],[ze(4)+1.1,1.3,In],[ze(4),0.5,In]]],"w_caps_+":["r",[wr("caps:+"),[35,1,45],[28,3.5,41],[8,6.5,34],[-8,6.3,30.5],[is+0.3,4.4,27.6],[is,2.9,24],[is,2.8,21.6],[is-0.8,2.8,19.4],[ze(4.6),2.8,In],[ze(3)+1.1,2.3,In],[ze(3),0.5,In]]],"w_caps_-":["k",[wr("caps:-"),[44,-1,44],[42,-5,36],[26,-5.5,31.5],[8,-1,31],[1.5,2.4,29],[Us,1.4,25.4],[Us,1.1,21.6],[Us+0.5,1.1,19.5],[ze(13),0.5,In]]],w_usb_black:["k",[wr("usb:black"),[-72,-7.8,75],[-42,-7.8,71],[-12,-7.6,58],[-2,-3,40],[Us-0.2,4,29],[Us,2.9,24],[Us,2.8,21.6],[Us+0.8,2.8,19.5],[ze(13),2.8,In],[ze(14)-0.5,2,In],[ze(14),0.5,In]]]};for(let e in Yh){let[t,n]=Yh[e];Lp(e,Ar(n),0.82,sl[t],ln(n[0]),ln(n.at(-1)),al,al,e.startsWith("w_usb")?"":"ball",e=="w_usb_red"?"ball":"")}var Kh=Object.keys(Yh),Fy=Kh.slice(1),Oy=[4,3,13,14];xt("bends",(e)=>Oy.forEach((t)=>{let n=new Ve;bo(n,Ar([[ze(t),0.4,In],[ze(t),-2.2,In],[ze(t),-3,In+0.7],[ze(t),-3.3,dt(18)-0.4],[ze(t),-3.4,dt(18)+1]]),0.42,le(13666894,0.35,0.85),24);let i=q(n,new Cn(1.25,16,12),Pn,ze(t),-3,dt(18));i.scale.y=0.8,e.add(n)}));var Tr=13.5;if(Mn==5)xt("res",(e)=>{let t=vn["led:DIN"].p,n=new Ve;n.position.copy(t);let i=le(14205588,0.55),s=(r,o,a,l)=>{q(n,ke(r,o,20),a,l,0.5,0).rotation.z=Ue/2};s(0.32,Tr+0.6,_t,Tr/2),s(1.05,4.4,i,Tr/2);for(let r of[-1,1])s(1.3,1.5,i,Tr/2+r*2.4);[[15759900,1.9],[15759900,0.8],[7027222,-0.4],[13214266,-2.4]].forEach(([r,o])=>s(1.33,0.55,le(r,0.5),Tr/2-o)),Dp(n,0.9),e.add(n)});var Np=(e)=>{let[t,n]=lo(vi(e));return ln([ze(t),n==Ke.power-1?0.5:5.5,dt(n)])},By=rl.filter((e)=>e[0]==Mn&&e[5]!="thick");By.forEach(([,e,t,n,i,s],r)=>{let o=go(e,t),a=vn[e+":"+t],l=e=="led"&&t=="DIN",c=a.p.clone(),h=s=="own";if(l)c.x+=Tr;let f=h?vn[n].p:Np(n),u=h?vn[n].d:al,g=s?1:12.5,_=c.clone().addScaledVector(a.d,g),v=f.clone().addScaledVector(u,h?0.6:12.5),p=_.distanceTo(v),m=Math.min(26,6+p*0.14),M=Math.max(_.y,v.y)+Math.min(30,5+p*0.12)+r%6*1.7,T=_.clone().addScaledVector(a.d,m*(s=="half"?0.5:1)),S=v.clone().addScaledVector(u,h?9:m*0.8),w=T.clone().lerp(S,0.5);w.y=h?lt+2+r%2:Math.max(M,9),w.z+=h?12:(r%5-2)*1.6,T.y=Math.max(T.y,lt+2),S.y=Math.max(S.y,lt+2),Lp(o,Ar([_,_.clone().addScaledVector(a.d,2.5),T,w,S,v.clone().addScaledVector(u,2.5),v]),h?0.8:0.72,sl[i],c,f,a.d,u,h?"":s?"ball":"plug",h?"":"plug")});xt("stubs",(e)=>{for(let[t,,,n,i,s]of rl)if(t>2&&t<Mn&&s!="own"){let r=new Ve,o=Np(n),a=o.z<0?-1:1;r.position.copy(o),Ip(r,al),bo(r,Ar([[0,12.4,0],[0,16,0],[0,19,a*3],[0,20,a*8]]),0.72,le(sl[i],0.45),16),e.add(r)}});var si=(e,t)=>{let n=ce[e].children[0].geometry,i=n.index.count;n.setDrawRange(0,Math.floor(i/60*t)*60)},ky=(e)=>{let[t,n,i]=ce[e].children,s=Sn[e];t.visible=n.visible=i.visible=!0,n.position.copy(s.A),i.position.copy(s.B),si(e,1)},_o=2.5,Up=(e,t)=>{let[n,i,s]=ce[e].children,{A:r,B:o,da:a,db:l}=Sn[e];ce[e].visible=t>0,i.position.copy(r).addScaledVector(a,22*(1-Le(t,0,0.7))),n.visible=t>0.6,si(e,0.02+0.98*Le(t,0.6,1.4)),s.visible=t>1.3,s.position.copy(o).addScaledVector(l,22*(1-Le(t,1.35,2)))},jh=(e)=>{let t=ce.caps.children[0];t.rotation.z=e,t.position.set(40+10.3*Math.sin(e),lt+10.3-10.3*Math.cos(e),74)},Qh=(e,t)=>{let[n,i]=ce[e].children,s=n.geometry.index.count,r=Math.floor(s/60*0.07*t)*60;n.geometry.setDrawRange(r,s-r),i.visible=t<0.02},Fp=()=>{for(let e in Sn)ky(e);jh(0),ce.esp.children[0].position.set(...os),ce.esp.children[0].rotation.set(0,0,0),Fs(!1),Si(!1),rs.sw=rs.cable=rs.mac=null,ce.bends.children.forEach((e)=>{e.visible=!0,e.children[1].visible=!0});for(let e of["red","blue"])if(ce[e])ce[e].position.y=0},rt={},ss=(e)=>{if(rt[e])return rt[e];let[t,n]=lo(e);return[ze(t),8.7,dt(n)]},Ep=(e,t)=>t.length>7?t:`${e} tip: ${t}`,wn=(e,t={})=>{let n=Qa(e.map((s)=>[ss(s.a),ss(s.b),s.r,!0,s.w||[],s.n||`${s.a} and ${s.b}`,s.good,!!s.free,s.d]),{plain:1,spot:[92,lt,-14],scale:0.62,size:1,halo:0.6,cap:[2,20,-46],good:[2,20,-34],rest:[[60,lt+3,34],[60,lt+3,44]],...t}),i=t.lead??Kt;return{...n,zoom:(s)=>{let r=Math.max(0,Math.min(e.length-1,Math.floor((s-i)/Ut))),o=e[r];return o.free?[]:[{p:ss(o.a),w:t.zw||17,q:Ep("Red",o.a),c:"rd"},{p:ss(o.b),w:t.zw||17,q:Ep("Black",o.b)}]}}};var yo=(e,t)=>({"usb:red":"Red wire","usb:black":"Black wire","sw:in":"Tab 1","sw:out":"Tab 2","red:A":"Leg 1","red:B":"Leg 2","blue:A":"Leg 1","blue:B":"Leg 2","caps:+":"Long legs","caps:-":"Stripe legs"})[e+":"+t]||t,zy={screen:"screen",mic:"microphone",amp:"amplifier",speaker:"speaker",knob:"knob",red:"red button",blue:"blue button",led:"light bar"},Bi=(...e)=>rl.filter((t)=>t[0]==Mn&&t[5]!="thick"&&e.some((n)=>n==t[1]||n==t[1]+":"+t[2])),Op=(e)=>{let t=go(e[1],e[2]),n=Sn[t],i=e[5]=="own";return[{p:n.A.toArray(),w:24,q:`${yo(e[1],e[2])}, ${zy[e[1]]}`},{p:n.B.toArray(),w:24,q:i?e[3].slice(-1)+" screw":`${vi(e[3])}, board`}]},vo=(e,t,n={})=>{let i=e.map((o)=>go(o[1],o[2])),s=n.cap||[2,26,-46],r=(o)=>Math.min(e.length-1,Math.floor(o/_o));return{on:[...t,...i],far:1,lab:[],view:n.view,zoom:(o)=>o>e.length*_o?[]:Op(e[r(o)]),say:(o)=>{let a=e[r(o)];return[[o>e.length*_o?`${e.length} wires done`:`${r(o)+1} of ${e.length}: ${Vn[a[4]]} wire, ${yo(a[1],a[2])} to ${vi(a[3])}`,...s]]},play:{d:e.length*_o+0.7,f:(o)=>i.forEach((a,l)=>Up(a,o-l*_o))}}},Bp=(e,t,n={})=>{let i=e.map((r)=>go(r[1],r[2])),s=Qa(e.map((r,o)=>[Sn[i[o]].A.toArray(),Sn[i[o]].B.toArray(),"",!0,[i[o]],`${Vn[r[4]]} wire: ${yo(r[1],r[2])} to ${r[5]=="own"?r[3].slice(-1)+" screw":vi(r[3])}`,""]),{plain:1,cap:n.cap||[2,26,-46],before:(r)=>{let o=Math.max(0,Math.min(e.length-1,Math.floor((r-Kt)/Ut))),a=Sn[i[o]];ce.eyes.children.forEach((l,c)=>{l.position.copy(c?a.B:a.A),l.scale.setScalar(1+0.18*Math.sin(r*5))})}});return{on:[...t,...i,"eyes"],far:1,lab:[],view:n.view,...s,zoom:(r)=>Op(e[Math.max(0,Math.min(e.length-1,Math.floor((r-Kt)/Ut)))]),wires:e}};var Ye=(e)=>`<ol class="do">${e.map((t)=>`<li>${t}</li>`).join("")}</ol>`,ft=(e)=>`<div class="box ok"><b>Check</b>${e}</div>`,It=(e)=>`<div class="box no"><b>Careful</b>${e}</div>`,Gy=(e)=>`<div class="box"><b>Easy trick</b>${e}</div>`,Xn=(e,t)=>`<table class="bk"><tr>${e.map((n)=>`<th>${n}</th>`).join("")}</tr>${t.map((n)=>`<tr>${n.map((i)=>`<td>${i}</td>`).join("")}</tr>`).join("")}</table>`,qn='<b class="pon">I (ON)</b>',Mt='<b class="pof">O (OFF)</b>',Bs="Dial on <b>20</b> in the white <b>DCV</b> part.",ri="Dial on <b>200 Ω</b>.",Gp="Look at every wire",jt="Press O and pull out the cable first. ",Mo=[],eu=[],Hp=[],tt=(e,t,n,i=[])=>{let s=Mo.length;Mo.push({h:e,t,...n});for(let r of i){let o=()=>s;if(r.scene!==n){let a=eu.length;eu.push({hide:1,h:"",t:"",...r.scene}),o=()=>Mo.length+a}Hp.push([r,s,o])}},ot=(e,t,n,i,s,r={})=>({a:[e,t],b:[n,i],q:s,...r}),ks=(e,...t)=>[[e+" V","g","ok"],...t.map(([n,i])=>[n,"r","bad",i])],wo=(e,t,n)=>[[e,"g","ok"],[t,"r","bad",n]],Hy=(e)=>e.map((t)=>{let[,n,i,s,r,o]=t,a=o=="own",l=a?"Screw "+s.slice(-1):vi(s),c=n=="red"||n=="blue",h=c?Vn[r][0].toUpperCase()+Vn[r].slice(1)+" wire":yo(n,i);return{nm:c?`${n=="red"?"Red":"Blue"} button, ${Vn[r]}, to ${l}`:`${h} to ${l}`,lab:["On the part",a?"Amplifier":"Solder board"],a:[h,{screen:"Screen",mic:"Microphone",amp:"Amplifier",speaker:"Speaker",knob:"Knob",red:"Red button",blue:"Blue button",led:"Light bar, back side"}[n]],b:[l,a?"green connector":Mr(s)],ask:`Follow the ${Vn[r]} wire with your finger. Are both ends right?`,more:e.indexOf(t)?"":"Your wire can have another colour. Only the 2 names count.",q:wo("Yes, both ends are right","No, one end is wrong",a?`Loosen the screw, move the wire to <b>${l}</b>, and turn the screw tight again.`:`Pull that plug out and put it on <b>${l}</b>. Count from the end of the row: letter first, then number.`)}}),iu=(e,t,n,i)=>{let s=Bp(e,t,{view:n,cap:i});return[s,{k:"look",n:"Every wire on the right name",g:Gp,set:"Everything is off: switch on O, no cable in. Hold the board like in the picture: <b>1 on the left, A close to you</b>.",items:Hy(e),scene:s}]},mn=["board","ruler","sockets","sockJoints","marks","pins","pinJoints","links","rails","railDots","w_5v","w_3v3","w_gnd"],Dn=["usb","sw","caps",...Kh,"bends"];var hs=[...mn,...Dn,"esp",...Mn>3?["stubs"]:[]],tu=["chg","press","dmm"],Rr=[246,150,16,-10],cs={cap:[2,22,-48],good:[2,22,-34]};rt["Tab 1"]=vn["sw:in"].p.toArray();rt["Tab 2"]=vn["sw:out"].p.toArray();rt["Long legs"]=vn["caps:+"].p.toArray();rt["Stripe legs"]=vn["caps:-"].p.toArray();var Vy=()=>wn([{a:"A11",b:"A24",r:"1",good:"only a 1, or above 50"},{a:"A1",b:"A24",r:"1",good:"only a 1, or above 50"},{a:"A1",b:"A11",r:"1",good:"only a 1, or above 50"}],{...cs,before:()=>Si(!1)}),To="The number can climb first, because the capacitors fill up. Wait until it stops.",Ao="Pull off the wires you added in this part, one by one, and test again after each one. The wire that makes it good is on a wrong pin, or its part is broken.",su=()=>({k:"rows",n:"Power rows apart",g:il,set:`Switch on ${Mt}, <b>no cable</b> in. ${ri} Use the free pins, there is no plug on them.`,scene:{on:[...hs,"dmm"],far:1,view:Rr,lab:[],...Vy()},items:[ot("A11","3V3 row","A24","GND row",Hn(`3V3 and GND are joined. Do <b>not</b> switch on. ${Ao}`),{more:To}),ot("A1","5V row","A24","GND row",Hn(`5V and GND are joined. Do <b>not</b> switch on. ${Ao}`),{more:To}),ot("A1","5V row","A11","3V3 row",Hn(`5V and 3V3 are joined. This breaks the ESP32-S3. Do <b>not</b> switch on. ${Ao}`),{more:To})]}),kp=4.2,hl=[ze(16.6),14,dt(8)],Wy=(e,t)=>{let n=e-t;ce.finger.visible=n>0,ce.finger.position.set(hl[0],hl[1]+2.2+26*(1-Le(n,0.1,0.9)),hl[2]+14*(1-Le(n,0.1,0.9)))};rt.finger=hl;var Xy=(e="4.75")=>wn([{a:"A1",b:"A24",r:"5.03",good:e+" to 5.25 V"},{a:"A11",b:"A24",r:"3.30",good:"3.20 to 3.40 V"},{a:"finger",b:"A24",r:"",good:"",n:"Feel the metal box: cool, or a little warm",free:1}],{...cs,to:pn,from:yi,lead:kp,before:(t)=>{Cp(t,0.4),Wy(t,kp+2*Ut)}}),Vp=(e)=>ks(e+" to 5.25",["0, or below 0.5",jt+"Is the charger in the wall, and is the switch on I? Then test the switch and the red wires again in Part 2, step 7."],[`Between 0.5 and ${e}`,"The charger is too weak, or the cable is thin. Try another charger with <b>5V 2A</b> and another cable. Still low? "+jt+"Something uses too much power."],["Above 5.3",jt+"Do not use this charger. It must say <b>5V</b>."],["A minus sign","The 2 tips are swapped. Red goes on A1, black on A24. Read again."]),qy=ks("3.20 to 3.40",["0, or below 1",jt+"Is 5V good on A1? Then the ESP32-S3 gives no 3.3 volts, or 3V3 is pulled down by a wrong wire. "+Ao],["Between 1 and 3.2",jt+"Something on the 3V3 row uses too much power. "+Ao],["Above 3.5",jt+"<b>5V reaches the 3V3 row.</b> Pull out the ESP32-S3 and all plugs. Look for solder between A6 and A8, and for an orange wire on the 5V row. Send me a photo."]),Wp=wo("Cool, or a little warm","Too hot to keep my finger on it",jt+"Do not switch it on again. A part sits the wrong way round, or a wire is on a wrong pin. Send me a photo from above."),fl=(e)=>({k:"volts",n:"5V and 3.3V are right",g:vr,set:`The ESP32-S3 has <b>no</b> cable of its own. ${Bs} Put the charger cable in the USB-C socket, then press ${qn}. Hold the tips far from other pins.`,scene:{on:[...hs,...tu,"finger"],far:1,view:Rr,lab:[],...Xy(e)},items:[ot("A1","5V row","A24","GND row",Vp(e)),ot("A11","3V3 row","A24","GND row",qy),ot("ESP32-S3","the metal box on top","Finger","2 seconds",Wp,{lab:["Touch","With"],nm:"ESP32-S3 stays cool",ask:"How does the metal box feel after 1 minute?"})]}),So={k:"off",t:0,i:0},nu;if(Mn>2){let e=Mn==3?104:96,t=Mn==3?-4:-30;$h("scrF",e,t,(n)=>{n.position.y=lt+5,q(n,xe(86,1.6,50),le(11740718,0.5),0,-0.8,0),q(n,xe(69,4,49.6,0.4),xi,-1,2,0),nu=Yt(57.6,43.2,(s,r,o)=>Yy(s,r,o),12);let i=q(n,new Rn(57.6,43.2),new Li({map:nu,toneMapped:!1}),0,4.06,0);i.rotation.x=-Ue/2;for(let s=0;s<14;s++)q(n,xe(2.5,2.5,2.5),Bt,-41.4,-2.9,(s-6.5)*2.54)}),rt.scr=[e,lt+9,t]}var Xp=(e,t=0,n=0)=>{if(So.k==e&&Math.abs(So.t-t)<0.06&&So.i==n)return;Object.assign(So,{k:e,t,i:n}),nu.userData.go()},qp=[[8,7],[49.6,7],[8,36.2],[49.6,36.2]];function Yy(e,t,n){let{k:i,t:s,i:r}=So,o=(l,c,h,f,u)=>{e.fillStyle=l,e.fillRect(c,h,f,u)},a=(l,c,h,f="#f4efff",u=t/2)=>Ze(e,l,u,c,h,f);if(o(i=="off"?"#08080b":"#130c2b",0,0,t,n),i=="off")return;if(i=="rgb"){[["#e0202c","RED"],["#18a047","GREEN"],["#2057e0","BLUE"]].forEach(([l,c],h)=>{o(l,h*t/3,0,t/3+0.2,n),a(c,n/2,3.6,"#fff",(h+0.5)*t/3)});return}if(i=="text"){a("Hello!",11,9,"#ffc857");for(let l=0;l<5;l++)a("straight and sharp",21+l*4.4,3.4);return}if(i=="dot"){qp.forEach(([l,c],h)=>{if(e.strokeStyle="#6b4fd8",e.lineWidth=0.5,e.beginPath(),e.arc(l,c,4,0,7),e.stroke(),h==r&&s>0.9)e.fillStyle="#7cf29a",e.beginPath(),e.arc(l,c,2.6,0,7),e.fill()}),a("Touch the ring",n/2,4);return}if(i=="voice"){a("Speak",8,5,"#ffc857");for(let l=0;l<11;l++){let c=4+17*Math.abs(Math.sin(s*5+l*1.7)*Math.sin(s*2.3+l));o(l%2?"#ff7ac6":"#b9a6ff",5.6+l*4.3,27-c/2,2.8,c)}return}if(i=="tone"){a("Test sound",8,5,"#ffc857");for(let l=0;l<4;l++)e.strokeStyle=l<s*3%5?"#7cf29a":"#3a2f66",e.lineWidth=1.3,e.beginPath(),e.arc(22,27,5+l*4,-0.8,0.8),e.stroke();o("#f4efff",13,23.5,5,7);return}if(i=="rec"){let l=3-Math.floor(s*1.5);if(a(l>0?"Recording":"Playing",9,5,l>0?"#ff5d73":"#7cf29a"),l>0)a(String(l),27,18);else e.fillStyle="#7cf29a",e.beginPath(),e.moveTo(23,18),e.lineTo(38,27),e.lineTo(23,36),e.fill();return}if(i=="red"||i=="blue"){let l=i=="red"?"#e0202c":"#2f8fe8";e.fillStyle=s>0.9?l:"#2a2150",e.beginPath(),e.arc(t/2,24,11,0,7),e.fill(),a(i=="red"?"Red button":"Blue button",6.5,4.4);return}if(i=="knob"){let l=5+Math.round(4*Math.sin(s*2));a("Knob",7,5),a(String(l),23,15,"#ffc857");for(let c=0;c<10;c++)o(c<l?"#ffc857":"#3a2f66",5+c*4.8,35,3.6,4);return}if(i=="press"){a("Knob",7,5),a(s>0.9?"pressed":"press it",24,8,s>0.9?"#7cf29a":"#f4efff");return}if(i=="light")a("Light bar",7,5),["#e0202c","#18a047","#2057e0","#f1f1ee"].forEach((l,c)=>{if(o(l,5+c*12.2,18,10,14),c==Math.floor(s*1.2)%4)e.strokeStyle="#ffc857",e.lineWidth=1,e.strokeRect(5+c*12.2,18,10,14)})}var $y=[-33.3,os[1]+1.7,os[2]+6.2],ru=(e,t,n,i={})=>{let s=(r)=>Math.max(0,Math.min(e.length-1,Math.floor((r-Kt)/Ut)));return{on:t,far:1,view:n,lab:[],zoom:(r)=>[{p:rt.scr,w:76,q:"The screen"}],say:(r)=>[[`${s(r)+1} of ${e.length}: ${e[s(r)][0]}`,...i.cap||[2,26,-46]]],play:{lead:Kt,d:Kt+e.length*Ut+0.1,list:e.map(()=>[[0,0,0],[0,0,0]]),f:(r)=>{let o=s(r),a=r-Kt-o*Ut;i.before?.(r),Xp(r<0.4&&!i.live?"off":e[o][1],Math.max(0,Math.round(a*16)/16),e[o][2]||0),i.during?.(e[o],a,r)}}}},ou=(e)=>e.map((t)=>({nm:t[0],a:[t[6]?.[0]||"Do",t[6]?.[1]||""],b:[t[6]?.[2]||"See",t[6]?.[3]||""],lab:["You","The robot"],ask:t[3],q:t[4],more:t[5]||""})),au='Tell me: <b>"send the test program"</b>. I send it through this cable.',lu=`The charger cable must be <b>out</b> and the switch on ${Mt} before this cable goes in. Never both at the same time.`,cu=(e,t,n,i)=>({on:[...e,"mac","scrF"],far:1,view:t,lab:i,zoom:(s)=>s<2.6?[{p:$y,w:40,q:"Port on the ESP32-S3"}]:[{p:rt.scr,w:76,q:"The screen"}],say:(s)=>[[s<1.6?"Cable from the Mac into the ESP32-S3":s<3?"The red light turns on":"I send the test program",2,30,-46]],play:{d:6,f:(s)=>{ll(Le(s,0.5,1.6)),Fs(s>1.7),Xp(s>3.6?n:"off",s>3.6?Math.round((s-3.6)*8)/8:0)}}}),Eo={};if(Mn==2)for(let[e,t,n]of[["s1","w_usb_red",0.97],["s2","w_sw_out",0.035],["s3","w_caps_+",0.02],["s4","w_caps_-",0.025]]){xt(e,(r)=>{let o=q(r,new Ji(2.4,2.4,11,24,1,!0),le(1579037,0.6,0,{side:ei}));o.castShadow=!1});let i=ce[e].children[0],s=ln([0,1,0]);Eo[e]=(r,o=1)=>{let a=cl[t],l=Math.max(0.001,Math.min(0.999,n+(n>0.5?-1:1)*(1-r)*(n>0.5?0.34:0.2)));i.position.copy(a.getPointAt(l)),i.quaternion.setFromUnitVectors(s,a.getTangentAt(l)),i.scale.set(o,1,o)}}var ls=["s1","s2","s3","s4"],Er=()=>ls.forEach((e)=>Eo[e](0));var ul={w_sw_out:0.4,"w_caps_+":0.34,"w_caps_-":0.42,w_usb_black:0.5},Zy=(...e)=>e.forEach((t)=>{si(t,ul[t]),ce[t].children[2].visible=!1}),pl={},Yp=[],Ro=(e,t)=>{let n=new Ve;t(n,(i,s,r,o,a)=>Yp.push([i,s,ln([r,o,a]),e])),pl[e]=n},oi=(e,t,n,i,s,r=[0,0,0],o=1)=>{let a=new Ve;return ns[t][2](a,{}),a.position.set(n,i,s),a.rotation.set(...r),a.scale.setScalar(o),a.traverse((l)=>{if(l.name=="stand")l.visible=!1}),e.add(a),a},zp=(e,t,n,i,s=11,r=6,o=1)=>{let a=new Ve;a.position.set(t,0,n);for(let l=0;l<r;l++)q(a,new Ni(s-l%2*2*o,o,10,60),le(i,0.45),0,o+(l>>1)*1.9*o,0).rotation.x=Ue/2;return e.add(a),a},dl=(e,t,n,i=0.8)=>q(e,new ji(new Ki(t.map(ln),!1,"centripetal"),60,i,10),le(n,0.45)),hu=(e,t,n,i,s=70)=>{let r=new Ve;return r.position.set(t,0,n),i.forEach((o,a)=>{let l=new Ve;l.position.z=a*5,dl(l,[[-s/2+13,1.3,0],[0,1.3,0.6],[s/2-13,1.3,0]],o,0.72);for(let c of[-1,1])q(l,xe(14,2.45,2.45,0.15),Bt,c*(s/2-7),1.3,0);r.add(l)}),e.add(r),r},ml=(e)=>(t)=>pl[e].children.forEach((n,i)=>{n.userData.y??=n.position.y,fp(n,n.userData.y+(1-Le(t,i*0.22,i*0.22+0.7))*45)}),Jy=()=>{Ro("table",(U,L)=>{L("USB-C socket with 2 wires",oi(U,"usb",-92,0,-30),6,0,-16),L("Small switch",oi(U,"sw",-46,0,-30),0,14,-14),L("2 capacitors, 1000uF",oi(U,"caps",0,0,-26),0,20,-22);let J=zp(U,48,-28,14826318);zp(U,76,-28,2894390),L("Red and black wire",J,14,6,-18);let ie=new Ve;ie.position.set(-84,0,34);for(let Fe=0;Fe<3;Fe++)q(ie,ke(2.5,34,20),le(1579037,0.6),0,2.5,Fe*7).rotation.z=Ue/2;U.add(ie),L("Heat shrink, 5 mm",ie,0,5,-8);let ee=new Ve;ee.position.set(-20,0,40),q(ee,xe(34,24,30,4),le(15856116,0.4),0,12,0),Zh(ee,30,12,24.1,(Fe)=>Ze(Fe,"5V 2A",15,6,6,"#50505a")),U.add(ee),L("Charger and cable",ee,0,24,-22);let oe=new Ve;oe.position.set(62,8,40);let he=co();he.scale.setScalar(0.94),oe.add(he),q(oe,xe(82,13,46,5),le(13220095,0.15,0.1,{transparent:!0,opacity:0.34,depthWrite:!1}),0,0.5,0),U.add(oe),L("ESP32-S3 stays in its bag until step 10",oe,0,8,-28)}),tt("Put these on the table",Ye(["The <b>USB-C socket</b> with one red and one black wire.","The <b>small switch</b>, with I and O on it.","2 <b>capacitors</b> that say <b>1000uF 16V</b>.","Red and black wire, 22AWG. Heat shrink tube of 5 mm.","A <b>5V 2A charger</b> with a wide USB port, and its cable to USB-C.","Your solder board from Part 1, soldering iron, wire stripper and multimeter."])+ft("The 60 tests of Part 1 are all good.")+It("The ESP32-S3 <b>stays in its bag</b> until step 10. First we prove that the power is right."),{on:[],loose:"table",view:[250,140,8],play:{d:2.8,f:ml("table")}}),xt("usbl",(U)=>{for(let[L,J,ie,ee]of[[14826318,0,46,"red"],[2894390,0,88,"black"]]){let oe=vn["usb:"+ee].p;dl(U,[oe.toArray(),[-74,-5,oe.z+(ie<60?-4:5)],[-56,-7.6,ie],[-40,-7.6,ie]],L,0.82);let he=q(U,ke(0.42,6,10),_t,-37,-7.6,ie);he.rotation.z=Ue/2}}),rt["Red wire"]=[-36,-7,46],rt["Black wire"]=[-36,-7,88];let e={on:["usb","usbl","chg","dmm"],far:1,view:[210,130,40,-30],lab:[],...wn([{a:"Red wire",b:"Black wire",r:"5.06",good:"4.75 to 5.25 V"}],{to:pn,from:0,lead:3,spot:[36,lt,40],rest:[[4,lt+3,88],[4,lt+3,98]],cap:[-40,14,10],good:[-40,14,21],before:(U)=>{as(Le(U,1.2,2.2))}})};tt("Test the USB-C socket alone",Ye(["Take off <b>5 mm</b> of plastic at the end of both wires.","Tape the 2 wires to the table, <b>5 cm apart</b>. The bare ends must never touch each other.",Bs,"Now put the charger cable in the socket.","Red tip on the red wire, black tip on the black wire.","<b>Pull the cable out again.</b>"])+ft("<b>4.75 to 5.25 V</b>, without a minus sign.")+It("Use the wide USB port of the charger. A cable with USB-C at both ends often gives no power to a simple socket like this."),e,[{k:"usb",n:"The socket gives 5 volts",g:vr,set:"The 2 bare ends are far apart. "+Bs+" Charger cable <b>in</b>.",scene:e,items:[ot("Red wire","bare end","Black wire","bare end",ks("4.75 to 5.25",["0","Pull the cable out. Try the cable the other way round, then another cable from a <b>wide</b> USB port. Still 0? The socket is broken."],["About -5","In your socket the 2 colours are <b>swapped</b>. Stop here and tell me. Do not solder it yet."],["Another number","Use another charger. It must say <b>5V</b>."]),{nm:"Red wire and black wire"})]}]);let t=rt["Tab 1"],n=rt["Tab 2"],i=[150,88,30,-44];tt("Solder the switch",Ye(["Cut <b>15 cm of red wire</b>. Take off 5 mm at both ends.","Slide a <b>15 mm piece of heat shrink</b> on each red wire, and push it far back.","Solder the red wire of the <b>USB-C socket</b> to one tab.","Solder your new red wire to the <b>other</b> tab.","Leave the black wire of the socket alone."])+ft("One red wire on each tab. Both tabs are the same, so left or right does not matter.")+Gy("Push the bare wire through the small hole of the tab and bend it. Then it stays still while you solder.")+It("Do not shrink the tubes yet. First we test. For the case we open these 2 joints one more time."),{on:["usb","sw","w_usb_red","w_sw_out","w_usb_black","s1","s2","ironT"],far:1,view:i,lab:[["USB-C socket",-88,4,52]],say:(U)=>[[U<1.4?"Red wire of the socket":U<3.4?"Solder it to one tab":U<5?"Your new red wire, 15 cm":U<7?"Solder it to the other tab":"One red wire on each tab",-40,4,22]],zoom:(U)=>[{p:[-40,t[1],t[2]-1],w:24,q:"The 2 tabs of the switch"}],play:{d:7.8,f:(U)=>{Er(),Zy("w_usb_black"),si("w_usb_red",0.45+0.55*Le(U,0.2,1.4)),ce.w_usb_red.children[2].visible=!1,ce.w_sw_out.visible=ce.s2.visible=U>3.5,si("w_sw_out",0.02+0.38*Le(U,3.6,4.8)),ce.w_sw_out.children[2].visible=!1,ce.w_sw_out.children[1].visible=!1;let L=Os(U,[[1.7,t],[5.2,n]]);ce.w_usb_red.children[2].visible=L>0,ce.w_sw_out.children[1].visible=L>1}}});let s=rt["Long legs"],r=rt["Stripe legs"];tt("Join the 2 capacitors",Ye(["Put one capacitor <b>on top of the other</b>, with both <b>stripes on the same side</b>. Tape them.","Twist the 2 <b>long</b> legs together. Twist the 2 legs at the <b>stripe</b> together.","Cut 10 cm of red and 10 cm of black wire. Slide a heat shrink piece on each.","<b>Red</b> wire to the long legs. <b>Black</b> wire to the stripe legs.","Cut off the leg ends that stick out."])+ft("Red is on the side <b>without</b> a stripe. Black is on the side <b>with</b> the stripe.")+It("A capacitor the wrong way round gets hot and can burst. Look at the stripes twice."),{on:["caps","w_caps_+","w_caps_-","s3","s4","ironT"],far:1,view:[110,78,58,36],lab:[],say:(U)=>[[U<1.6?"Stripes on the same side":U<2.6?"Tape them, then twist the legs":U<5?"Red wire to the long legs":U<7.4?"Black wire to the stripe legs":"Red: no stripe. Black: stripe",40,24,98]],zoom:(U)=>U<2.6?[{p:[40,4,72],w:34,q:"Both stripes on the right"}]:[{p:[40,s[1],s[2]],w:26,q:"The 2 joints",marks:[["long legs",-1.2,...s],["stripe",1.2,...r]]}],play:{d:8,f:(U)=>{ce.caps.traverse((J)=>{if(J.name=="cap1")J.position.y=26*(1-Le(U,0.3,1.4));if(J.name=="band")J.visible=U>1.8}),Eo.s3(0),Eo.s4(0);for(let[J,ie,ee]of[["w_caps_+","s3",2.7],["w_caps_-","s4",5.1]])ce[J].visible=ce[ie].visible=U>ee,si(J,0.02+(ul[J]-0.02)*Le(U,ee,ee+0.9)),ce[J].children[2].visible=!1;let L=Os(U,[[3.4,s],[5.8,r]]);ce["w_caps_+"].children[1].visible=L>0,ce["w_caps_-"].children[1].visible=L>1}}});let o=[["w_sw_out","B4","red, from the switch"],["w_caps_+","B3","red, from the capacitors"],["w_caps_-","B13","black, from the capacitors"],["w_usb_black","B14","black, from the USB-C socket"]],a=(U)=>{let[L,,J]=ss(U);return[L,1,J]};tt("Put 4 wires in row B",Ye(["Lay the board with <b>1 on the left, A close to you</b>.","Take off <b>8 mm</b> of plastic at the end of the 4 wires. Twist each one, and melt a little solder on it.","Push each bare end down through its hole, until the plastic touches the board.","Red wires come in through the gap at <b>A7</b>, black ones through the gap at <b>A12</b>."])+Xn(["Wire","Hole"],[["Red, from the switch","B4"],["Red, from the capacitors","B3"],["Black, from the capacitors","B13"],["Black, from the USB-C socket","B14"]])+ft("Reds behind the <b>5V</b> pins, blacks behind the <b>GND</b> pins. Row B is the empty row behind row A.")+It("Never in B6 or B7. C6 and C7 beside them belong to the ESP32-S3."),{on:[...mn,...Dn.filter((U)=>U!="bends"),...ls],far:1,view:[130,88,26,-8],lab:[],say:(U)=>{let L=Math.min(3,Math.floor(U/2));return[[U>8?"4 wires are in":`${L+1} of 4: ${o[L][2]}, in ${o[L][1]}`,0,16,-36]]},zoom:(U)=>{let L=Math.min(3,Math.floor(U/2));return[{p:a(o[L][1]),w:24,q:o[L][1]}]},play:{d:8.5,f:(U)=>{Er(),o.forEach(([L],J)=>si(L,ul[L]+(1-ul[L])*Le(U,J*2+0.2,J*2+1.6)))}}});let l=[4,3,13,14];tt("Solder them under the board",Ye(["Turn the board over, front to back. <b>1 stays on the left</b>, row A is now at the back.","Bend each bare end towards row A, flat on the <b>bare row wire</b>.","Solder it there: heat both, then add solder until it flows on both.","Cut off what sticks out.","Pull each wire gently. It must not move."])+Xn(["End","Solder it on"],[["B3 and B4","5V row, at A3 and A4"],["B13 and B14","GND row, at A13 and A14"]])+ft("B3 and B4 may touch each other, both are 5V. B13 and B14 too, both are GND.")+It("No solder on <b>A7 and A12</b>. They keep 5V, 3V3 and GND apart."),{on:[...mn,"bends","iron"],flip:1,lab:[],say:(U)=>{let L=Math.min(3,Math.floor(U/2.2));return[[U>8.8?"4 joints done":`B${l[L]}: bend it to A${l[L]} and solder`,0,-9,dt(8)]]},zoom:(U)=>{let L=Math.min(3,Math.floor(U/2.2));return[{p:[ze(l[L]),-2.9,dt(17.5)],w:20,q:`B${l[L]} to A${l[L]}`}]},play:{d:9.3,f:(U)=>{let L=null;if(ce.bends.children.forEach((J,ie)=>{let ee=U-ie*2.2;if(J.children[0].geometry.setDrawRange(0,Math.floor(24*(0.25+0.75*Le(ee,0.2,0.9)))*60),J.children[1].visible=ee>1.5,ee>1&&ee<2)L=l[ie]}),ce.iron.visible=!!L,L)pp(ze(L),dt(18),0,-3)}}}),rt.restA=[60,lt+3,34],rt.restB=[60,lt+3,44];let c=(U)=>Kt+U*Ut,h=["w_caps_+","w_caps_-"],f={a:"restA",b:"restB",r:"",good:"",free:1},u=wn([{...f,n:"Cable out. Resistor on the 2 joints, 5 seconds"},{...f,n:"Heat both joints and pull the wires off"},{...f,n:"Turn both over: stripe to the black wire"},{a:"Long legs",b:"A1",r:"00.5",good:"00.0 to 03.0",w:["w_caps_+"]},{a:"Stripe legs",b:"A24",r:"00.5",good:"00.0 to 03.0",w:["w_caps_-"]}],{...cs,before:(U)=>{Er(),Si(!1),as(1-Le(U,0.2,1.1)),ce.press.visible=!1;let L=U-c(1),J=U-c(2);if(ce.r330.visible=U>c(0)-0.6&&L<0,ce.r330.position.y=16*(1-Le(U,c(0)-0.6,c(0)+0.2)),jh(Ue*(1-Le(J,0.1,1))),ce.ironT.visible=!1,L>0&&J<=0)Os(L,[[0.35,rt["Long legs"]],[1.55,rt["Stripe legs"]]],0.9),h.forEach((ie,ee)=>Qh(ie,Le(L,0.85+ee*1.2,1.25+ee*1.2)));if(J>0&&J<Ut){let ie=Os(J,[[1.15,rt["Long legs"]],[1.95,rt["Stripe legs"]]],0.65);h.forEach((ee,oe)=>{Qh(ee,1-Le(J,0.85+oe*0.8,1.15+oe*0.8)),ce[ee].children[1].visible=ie>oe})}}});{let U=u.zoom,L=rt["Long legs"],J=(ie)=>[["stripe",ie<40?-1:1,ie,L[1]+2,63]];u.zoom=(ie)=>ie<c(1)?[{p:[40,L[1]+4,L[2]],w:28,q:"330 ohm on the 2 joints"}]:ie<c(3)?[{p:[40,L[1],L[2]+11],w:50,q:ie<c(2)+0.1?"Wrong: red at the stripe":"Right: black at the stripe",marks:ie>c(2)+0.1&&ie<c(2)+1?[]:J(ie<c(2)+0.1?34:46)}]:U(ie)}let g=(U,L,J)=>[[U,"g","ok"],[L,"r","bad",J]],_={k:"capfix",n:"Turn the capacitors around",g:nl,fix:1,fin:"The capacitors are right",end:'<p>Now prove plus and minus before you press I. The next list does that in the safe order.</p><a class="big" style="text-decoration:none;box-sizing:border-box;line-height:38px" href="#check-five-1">Go on with the 5V test</a>',set:`Charger cable <b>out</b>, switch on ${Mt}.`,scene:{on:[...mn,...Dn,...ls,"chg","press","dmm","r330","ironT"],far:1,view:[206,128,28,10],lab:[],...u},items:[{nm:"Empty them first",a:["330 ohm","one resistor"],b:["5 seconds","on the 2 bare joints"],lab:["Hold","Time"],ask:"Is the cable out, and did you hold the resistor on both joints?",q:g("Yes, done","They already had 5V the wrong way","Then use <b>2 new capacitors</b>, 1000uF 16V. A capacitor that had power the wrong way can fail later, even when it looks good. KHMERES ZA010, 0.04 dollars each.")},{nm:"Open the 2 joints",a:["Red wire","heat it, pull it off"],b:["Black wire","heat it, pull it off"],lab:["First","Then"],ask:"Are both wires off the capacitors?",more:"Heat a joint for 2 seconds, then pull the wire off. Leave the other ends in the board.",q:g("Yes, both are off","A leg broke off","Use a new capacitor, 1000uF 16V. A short leg does not hold well.")},{nm:"Turn them and solder",a:["Long legs","red wire"],b:["Stripe legs","black wire"],lab:["No stripe","Stripe"],ask:"Are both stripes on the side of the black wire?",more:"Turn the 2 taped capacitors over <b>together</b>. Then solder the wires again.",q:g("Yes, both stripes","Only one stripe","Then one capacitor is still the wrong way round. Open the joints and the tape, turn only that one, and check again: <b>both stripes on the same side</b>.")},ot("Long legs","capacitors, red wire","A1","5V row",ts("The red wire has no contact at the capacitors or at <b>B3</b>. Heat that joint again."),{more:`${ri} The cable stays out.`}),ot("Stripe legs","capacitors, black wire","A24","GND row",ts("The black wire has no contact at the capacitors or at <b>B13</b>. Heat that joint again."))]},v=[...mn,...Dn,...ls,"press","dmm"],p=(U)=>(L)=>{Er();let J=Math.max(0,Math.floor((L-Kt)/Ut));Si(U[Math.min(J,U.length-1)]),ce.press.visible=!1},m=wn([{a:"Tab 1",b:"Tab 2",r:"00.4",good:"00.0 to 03.0",n:"Switch on I: Tab 1 to Tab 2"},{a:"Tab 2",b:"A1",r:"00.5",good:"00.0 to 03.0",w:["w_sw_out"]},{a:"Long legs",b:"A1",r:"00.5",good:"00.0 to 03.0",w:["w_caps_+"]},{a:"Stripe legs",b:"A24",r:"00.5",good:"00.0 to 03.0",w:["w_caps_-"]}],{...cs,before:p([1,1,1,1])}),M=wn([{a:"Tab 1",b:"Tab 2",r:"1",good:"only a 1",n:"Switch on O: Tab 1 and Tab 2"},{a:"A1",b:"A24",r:"1",good:"only a 1, or above 50"},{a:"A1",b:"A8",r:"1",good:"only a 1"},{a:"A8",b:"A24",r:"1",good:"only a 1"}],{...cs,before:p([0,0,0,0])}),T={on:v,far:1,view:Rr,lab:[],...m},S=`<b>No cable</b> in the socket, ESP32-S3 not in. The heat shrink is pushed back, so you can touch the joints. ${ri} First touch the tips together: about 00.4.`;tt("Test without power",Ye(["<b>No cable</b> in the USB-C socket. The ESP32-S3 is not in the board.","Board with 1 on the left, A close to you.",ri,"Press the button and follow the picture."])+ft("Joined: <b>00.0 to 03.0</b>. Apart: <b>only a 1</b>.")+It("5V and GND: the number can climb for a few seconds. That is the capacitors. It must end at a 1.")+'<a class="fx" href="#check-capfix-1">My capacitors are the wrong way round</a>',T,[_,{k:"join",n:"The power path",g:nl,set:S,scene:T,items:[ot("Tab 1","switch, wire from the USB-C socket","Tab 2","switch, wire to the board",ts("Press the <b>I</b> side of the switch and test again. Still a 1? Press the tips harder on the bare tabs. If it stays a 1 on both sides, the switch is broken."),{nm:"Tab 1 to Tab 2, switch I",more:`Press ${qn}.`}),ot("Tab 2","switch","A1","5V row",ts("The red wire has no contact. Pull gently at <b>B4</b> and at <b>Tab 2</b>. Solder the loose end again.")),ot("Long legs","capacitors, red wire","A1","5V row",ts('Is the red wire really on the <b>long</b> legs, without a stripe? If red and black are swapped, turn the capacitors around first.<a class="fx" href="#check-capfix-1">Show me how</a><br>Not swapped? Then the wire has no contact at the capacitors or at <b>B3</b>. Solder the loose end again.')),ot("Stripe legs","capacitors, black wire","A24","GND row",ts('Is the black wire really on the legs at the <b>stripe</b>? If red and black are swapped, turn the capacitors around first.<a class="fx" href="#check-capfix-1">Show me how</a><br>Not swapped? Then the wire has no contact at the capacitors or at <b>B13</b>. Solder the loose end again.'))]},{k:"gap",n:"What must stay apart",g:il,set:S,scene:{on:v,far:1,view:Rr,lab:[],...M},items:[ot("Tab 1","switch","Tab 2","switch",[["Only a 1","g","ok"],["A number","r","bad","Press the <b>O</b> side and test again. Still a number? The 2 red wires touch each other at the tabs."]],{nm:"Tab 1 and Tab 2, switch O",more:`Press ${Mt}.`}),ot("A1","5V row","A24","GND row",Hn("5V and GND are joined. Do <b>not</b> put a cable in. Look under the board between A6 and A13, and at the 2 joints of the capacitors."),{more:To}),ot("A1","5V row","A8","3V3 row",Hn("5V and 3V3 are joined. This would break the ESP32-S3. Look for solder across <b>A7</b> under the board.")),ot("A8","3V3 row","A24","GND row",Hn("3V3 and GND are joined. Look for solder across <b>A12</b> under the board, and at the black joints B13 and B14."))]}]);let w=3.4,A={on:[...mn,...Dn,...ls,...tu],far:1,view:Rr,lab:[],...wn([{a:"A1",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Switch O: 5V row and GND"},{a:"Tab 1",b:"A24",r:"5.06",good:"4.75 to 5.25 V",n:"Switch O: plus and minus are right"},{a:"A1",b:"A24",r:"5.05",good:"4.75 to 5.25 V",n:"Switch I: 5V row and GND"},{a:"A8",b:"A24",r:"0.00",good:"0.00 to 0.10 V"},{a:"R4",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Pin 14, R4 and GND"},{a:"D6",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Pin 21, D6 and GND"},{a:"D7",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Pin 47, D7 and GND"}],{...cs,to:pn,from:yi,lead:w,before:(U)=>{Er(),ce.press.visible=!1,as(Le(U,0.6,1.8)),Jh(U,w+2*Ut+0.8,1),Si(U>w+2*Ut+0.8)}})},d=(U)=>ks("0.00 to 0.10",["More than 0.5",jt+`Power reaches <b>${U}</b>, where it must not be. Do not put in the ESP32-S3. Look under the board for solder that touches the 5V row or the red wire P3 to A1.`]),x=ks("4.75 to 5.25",["About -5","<b>Pull the cable out. Do not press I.</b> Plus and minus are swapped, and the capacitors would get power the wrong way round. Look at the USB-C socket: its <b>red</b> wire must go to the switch, its <b>black</b> wire to B14. Send me a photo from above."],["0","Is the cable in, and the charger in the wall? Then move the red tip to the <b>other</b> tab. About 5 there? Good, that one is Tab 1."]);xt("r330",(U)=>{let L=rt["Long legs"],J=rt["Stripe legs"],ie=L[1]+9,ee=(L[0]+J[0])/2,oe=L[2];for(let Ae of[L,J])dl(U,[[Ae[0],Ae[1]+0.6,oe],[Ae[0],ie-2,oe],[ee+(Ae[0]-ee)*0.75,ie,oe]],11843775,0.32);let he=le(14205588,0.55),Fe=(Ae,Ne,qe,je)=>{q(U,ke(Ae,Ne,20),qe,ee+je,ie,oe).rotation.z=Ue/2};Fe(1.05,4.4,he,0);for(let Ae of[-1,1])Fe(1.3,1.5,he,Ae*2.4);[[15759900,-1.9],[15759900,-0.8],[7027222,0.4],[13214266,2.4]].forEach(([Ae,Ne])=>Fe(1.34,0.5,le(Ae,0.5),Ne))});let E=(U)=>Kt+U*Ut,I=wn([{a:"A1",b:"A24",r:"-1",good:"",d:pn-1,n:"Only -1? Then the dial is not on 20"},{a:"A1",b:"A24",r:"0.00",good:"",n:"Red plug in VΩmA, black plug in COM"},{a:"A1",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Resistor on the 2 joints for 5 seconds"},{a:"Tab 1",b:"A24",r:"5.06",good:"4.75 to 5.25 V",n:"Cable in, switch O: Tab 1 and A24"},{a:"A1",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Cable in, switch O: A1 and A24"}],{...cs,to:pn,from:pn-1,before:(U)=>{Er(),ce.press.visible=!1,Si(!1),as(U<E(2.9)?1-Le(U,0.2,1.1):Le(U,E(3),E(3)+0.7)),ce.r330.visible=U>E(2)+0.2&&U<E(3),ce.r330.position.y=16*(1-Le(U,E(2)+0.2,E(2)+0.8))}});{let U=I.play.f,L=I.zoom;I.play.f=(J)=>{U(J);let ie=J-E(0),ee=J-E(2);if(ie>0.85&&ie<Ut){let oe=Le(ie,1.6,2.1);qh(pn-1+oe,oe<0.9?"-1":"0.00")}if(ee>0.85&&ee<Ut)qh(pn,ee<1.4?"-1.02":ee<1.8?"-0.31":"0.00")},I.zoom=(J)=>J<E(1)?[{p:[92,lt+16,-14],w:46,q:"Dial on 20, white part"}]:J<E(2)?[{p:[106.26,lt+19,13.899999999999999],w:34,q:"The 2 plugs"}]:J<E(3)?[{p:[40,rt["Long legs"][1]+4,rt["Long legs"][2]],w:26,q:"330 ohm on the 2 joints"}]:L(J)}let P={k:"minus",n:"Find the reason for -1",g:vr,fix:1,fin:"Now it is safe to go on",end:'<p>Plus and minus are right, and the switch works. Go back to the list. Now you may press I when it asks you.</p><a class="big" style="text-decoration:none;box-sizing:border-box;line-height:38px" href="#check-five-1">Go on with the 5V test</a>',set:`First <b>pull the charger cable out</b>. Switch on ${Mt}.`,scene:{on:[...mn,...Dn,...ls,...tu,"r330"],far:1,view:Rr,lab:[],...I},items:[ot("20","white part, DCV","-1","alone means: wrong place",[["Yes, on 20 in the white part","g","ok"],["It was on another number","r","bad","That was the reason. <b>-1 with nothing behind it</b> only means: too much for this place of the dial. <b>20m</b> and <b>2000m</b> are not 20. Turn the dial to <b>20</b> in the white DCV part."]],{nm:"The dial",lab:["Dial on","Display"],ask:"Does the dial point to 20 in the white DCV part?"}),ot("VΩmA","the middle hole","COM","the lowest hole",[["Yes","g","ok"],["No, they were swapped","r","bad","That gives a <b>minus sign</b> in front of every number. Put the red plug in <b>VΩmA</b> and the black plug in <b>COM</b>."]],{nm:"The 2 plugs of the meter",lab:["Red plug","Black plug"],ask:"Is the red plug in VΩmA, and the black plug in COM?"}),ot("A1","5V row","A24","GND row",[["0.00 to 0.10, also with a minus","g","ok"],["Still about 1 or -1","r","bad","Hold the resistor on longer: 10 seconds, on bare metal at both joints. Is it still there after that? Then leave the cable out and send me a photo of the display and the board."]],{nm:"Empty the capacitors",more:"Hold the 2 legs of a <b>330 ohm</b> resistor on the 2 bare joints of the capacitors for <b>5 seconds</b>. The 200 Ω test can leave a little power in them. Then measure."}),ot("Tab 1","switch, wire from the USB-C socket","A24","GND row",x,{nm:"Plus and minus are right",more:`Now the charger cable <b>in</b>. The switch stays on ${Mt}.`}),ot("A1","5V row","A24","GND row",[["0.00 to 0.10 V","g","ok"],["About 5","r","bad",`The switch is on I. Press ${Mt}. Still 5? The 2 red wires touch at the switch.`],["A minus number","r","bad","Pull the cable out. Send me a photo of the display and of the board from above."]],{nm:"A1, switch O",more:`The cable is in, the switch is still on ${Mt}.`})]};tt("Measure 5V, without the ESP32-S3",Ye(["The ESP32-S3 is <b>still in its bag</b>.",`Switch on ${Mt}. ${Bs}`,"Put the charger cable in the USB-C socket.",`Press ${qn} when the picture tells you.`,"At the end press O, and <b>pull the cable out</b>."])+Xn(["Place","Good"],[["A1, switch O","0.00"],["Tab 1, switch O","4.75 to 5.25"],["A1, switch I","4.75 to 5.25"],["A8 and all other pins","0.00"]])+It("Hold the 2 tips far apart. If they touch each other or 2 pins at once, there is a short.")+'<a class="fx" href="#check-minus-1">My multimeter shows -1 or a minus sign</a>',A,[{k:"five",n:"5V only where it belongs",g:vr,set:`ESP32-S3 <b>not</b> in the board. ${Bs} Switch on ${Mt}, then the charger cable in.`,scene:A,items:[ot("A1","5V row","A24","GND row",ks("0.00 to 0.10",["About 5",`The switch is on I. Press ${Mt} and read again. Still 5? The 2 red wires touch at the switch.`],["-1, or a minus sign",'<b>Pull the cable out, and do not press I.</b> A number like -0.01 is fine, that is 0. For every other minus number, follow this short test.<a class="fx" href="#check-minus-1">Show me how, 5 places</a>']),{nm:"A1, switch O",more:`The switch is on ${Mt}.`}),ot("Tab 1","switch, wire from the USB-C socket","A24","GND row",x,{nm:"Tab 1, switch O",more:"This proves that plus and minus are right, <b>before</b> power reaches the capacitors."}),ot("A1","5V row","A24","GND row",Vp("4.75"),{nm:"A1, switch I",more:`Now press ${qn}.`}),ot("A8","3V3 row","A24","GND row",d("A8"),{more:"Leave the switch on I."}),ot("R4","pin 14, beside 5V","A24","GND row",d("R4")),ot("D6","pin 21","A24","GND row",d("D6")),ot("D7","pin 47","A24","GND row",d("D7"),{more:`After this one: press ${Mt} and pull the cable out.`})]},P]);let H=["Tab 1","Tab 2","Long legs","Stripe legs"];tt("Cover the 4 joints",Ye(["Cable <b>out</b>, switch on O.","Slide each heat shrink tube over its joint. No bare metal may show.","Hold a lighter <b>below</b> it for 2 seconds, or roll the hot iron along it. The tube gets tight.","Put a drop of hot glue where the 4 wires enter row B, so they cannot bend and break."])+ft("You see no bare metal at the switch and the capacitors.")+It("Keep the flame moving. If the plastic of the wire gets soft, stop."),{on:[...mn,...Dn,...ls,"ironT"],far:1,view:[150,100,34,-6],lab:[],say:(U)=>{let L=Math.min(3,Math.floor(U/1.9));return[[U>7.6?"All 4 joints are covered":`${L+1} of 4: ${H[L]}`,0,24,8]]},zoom:(U)=>{let L=Math.min(3,Math.floor(U/1.9));return[{p:ss(H[L]),w:30,q:H[L]}]},play:{d:8.2,f:(U)=>{let L=null;if(ls.forEach((J,ie)=>{let ee=U-ie*1.9;if(Eo[J](Le(ee,0.1,0.9),1-0.38*Le(ee,1.1,1.6)),ee>1&&ee<1.7)L=[ie,ee]}),ce.ironT.visible=!!L,L){let J=ss(H[L[0]]);ce.ironT.children[0].position.set(J[0],J[1]+1.8,J[2]-8+14*(L[1]-1)),ce.ironT.children[1].visible=!1}else ce.ironT.children[1].visible=!0}}}),xt("espU",(U)=>{let L=co();L.rotation.x=Ue,L.position.set(0,lt+4.6,0),U.add(L);let J=q(U,xe(96,1.2,52,0.4),le(12160346,0.9),0,lt+0.6,0);J.receiveShadow=!0;let ie=q(L,new Cn(4,16,12),new Li({color:16724016,transparent:!0,opacity:0.4,depthWrite:!1}),-24.5,0,14.5);ie.name="uled"});let O=(U,L)=>[ze(U),lt+4.6+6.4,L*12.7];rt["3V3 pin"]=O(23,1),rt["GND pin"]=O(23,-1),rt["5V pin"]=O(3,1),rt["GND pin 2"]=O(2,-1);let z=[["5V",ze(3),4,22],["3V3",ze(23),4,22],["GND",ze(23),4,-22],["GND",ze(2),4,-22]],Z=[190,100,2,22],B={spot:[80,lt,0],cap:[0,20,-36],good:[0,20,-26],rest:[[50,lt+3,34],[50,lt+3,44]]},N=(U)=>ce.espU.traverse((L)=>{if(L.name=="uled")L.visible=U}),V={on:["espU","dmm"],far:1,view:Z,lab:z,...wn([{a:"3V3 pin",b:"GND pin",r:"1",good:"only a 1, or above 50"},{a:"5V pin",b:"GND pin 2",r:"1",good:"only a 1, or above 50"}],{...B,before:()=>N(!1)})},G=[-33.3,lt+2.9,-6.2],j={on:["espU","mac","dmm"],far:1,view:Z,lab:z,...wn([{a:"3V3 pin",b:"GND pin",r:"3.30",good:"3.20 to 3.40 V"},{a:"5V pin",b:"GND pin 2",r:"",free:1,good:"",n:"After 1 minute: cool, or a little warm"}],{...B,to:pn,from:yi,lead:3,before:(U)=>{ll(Le(U,0.6,1.8),G),N(U>1.9)}})};tt("Test the ESP32-S3 alone",Ye(["Take the ESP32-S3 out of its bag. Hold it at the edges.","Lay it <b>on its back</b> on dry cardboard, pins up, USB ports on the <b>left</b>.","First 2 tests without a cable, on <b>200 Ω</b>.","Then put a cable from your <b>Mac</b> in one of its USB ports. Both ports are fine.","Measure 3V3, wait 1 minute, feel it, and pull the cable out."])+ft("3V3 to GND: <b>only a 1, or above 50</b>. With the cable: <b>3.20 to 3.40 V</b>, and it stays cool.")+It("Use only the <b>corner pins</b>. In the middle a tip can touch 2 pins at once.")+'<div class="box"><b>Is it bad?</b>Then it came broken from the shop, because it was never in your board. Send me the number, and take it back.</div>',V,[{k:"esp0",n:"ESP32-S3 without a cable",g:il,set:`No cable. The ESP32-S3 lies on its back, USB on the left. ${ri}`,scene:V,items:[ot("3V3 pin","front row, last pin on the right","GND pin","back row, last pin on the right",Hn("3V3 and GND are joined <b>inside</b> this ESP32-S3. Do not use it. It was never in your board, so the shop should change it.")),ot("5V pin","front row, second pin from the left","GND pin 2","back row, first pin on the left",Hn("5V and GND are joined <b>inside</b> this ESP32-S3. Do not use it. The shop should change it."),{nm:"5V pin and GND pin"})]},{k:"esp1",n:"ESP32-S3 with the Mac cable",g:vr,set:`Cable from the Mac in the ESP32-S3. A small light turns on. ${Bs}`,scene:j,items:[ot("3V3 pin","front row, last pin on the right","GND pin","back row, last pin on the right",ks("3.20 to 3.40",["0","Is the small light on? If not, use another cable: some cables only charge. Then press the tips on bare metal."],["Another number","Pull the cable out. Do not use this ESP32-S3. Send me the number."])),ot("ESP32-S3","the metal box","Finger","2 seconds",Wp,{lab:["Touch","With"],nm:"It stays cool",ask:"How does it feel after 1 minute?",more:"After this one: pull the cable out."})]}]),tt("Push in the ESP32-S3",Ye([`Switch on ${Mt}, charger cable <b>out</b>, Mac cable <b>out</b>.`,"Board with 1 on the left, A close to you.","USB ports of the ESP32-S3 to the <b>left</b>, names up.","Put all 44 pins on their holes. Look from the front and from the back: no pin stands beside a hole.","Push slowly and straight, first left, then right."])+ft("Back row: <b>5V is at P3</b>, 3V3 at P23. Front row: GND is at F23.")+It("One hole to the left or right breaks it. Holes 2 and 23 are both filled, 1 and 24 are empty."),{on:[...mn,...Dn,"esp"],far:1,view:[140,100,8,-4],tilt:0.55,lab:[["USB ports left",-46,18,dt(8)-4]],say:(U)=>[[U<2.6?"Names up, USB to the left":"All 44 pins are in",0,34,-30]],zoom:(U)=>[{p:[ze(3),6,dt(3)],w:22,q:"5V at P3"},{p:[ze(23),6,dt(13)],w:22,q:"GND at F23"}],play:{d:3.4,f:(U)=>{Ky(),ce.esp.children[0].position.set(0,os[1]+38*(1-Le(U,0.3,2.2)),os[2])}}});let be=fl("4.75");tt("First time together",Ye(["The ESP32-S3 has <b>no</b> cable of its own.",`${Bs} Charger cable in, then press ${qn}.`,"The small light on the ESP32-S3 turns on.","Measure 5V, then 3.3V. Then feel the metal box.",`Press ${Mt} and pull the cable out.`])+Xn(["Place","Good"],[["A1 and A24","4.75 to 5.25"],["A11 and A24","3.20 to 3.40"],["Metal box after 1 minute","not hot"]])+It("Smell something, or is it hot? Press O at once and pull the cable out."),be.scene,[be])},Ky=()=>{},jy=()=>{let e=Bi("screen"),t=(...S)=>e.filter((w)=>S.includes(w[2])),n=[...hs,"screen"],i=[212,112,0,46],s=[40,28,-48],r={view:i,cap:s};Ro("table",(S,w)=>{w("Screen, back side up",oi(S,"screen",-30,9,-20),0,6,-34),w("13 jumper wires",hu(S,78,-44,[15763770,2894390,3516392,10132646,10117848,4177762,15909424,15856110,15909424,3516392,4177762,10117848,10132646]),0,6,-9)}),tt("Get the screen ready",Ye([`Switch on ${Mt}. Pull out the charger cable <b>and</b> the Mac cable.`,"Lay the screen on its face, on a soft cloth. The 14 pins point up, on the <b>left</b>.","Read the pin names on the back.","Take 13 whole jumper wires, with a plug at both ends."])+'<img src="../../assets/u1.jpg" alt="The place U1 on the back of the screen" loading="lazy">'+ft("On the back, <b>U1 has a black chip</b>. Without it the picture works, but touch does not.")+It("Never plug a wire in or out while the power is on."),{on:[],loose:"table",view:[240,130,-8],play:{d:1.6,f:ml("table")}});let o=(S,w,A,d="")=>tt(S,A+Xn(["Screen","Board","Colour"],w.map((x)=>[x[2],vi(x[3])+", "+Mr(x[3]).replace("pin ","").replace(", second wire pin",", 2nd"),Vn[x[4]]]))+d,vo(w,[...n,...a],r)),a=[],l=t("VCC","GND"),c=t("CS","RESET","DC","SDI","SCK","LED"),h=t("T_CLK","T_CS","T_DIN","T_DO","T_IRQ"),f=(S)=>S.map((w)=>`w_${w[1]}_${w[2]}`);o("Screen: 2 power wires",l,Ye(["First put the plug on the screen, then on the board.","Read the name, then count the hole: letter, number."]),It("VCC goes to the <b>3V3 row</b>, never to 5V.")),a.push(...f(l)),o("Screen: 6 picture wires",c,Ye(["All 6 go to <b>row D</b>, in front of the ESP32-S3.","One wire at a time. Push until you feel it stop."]),ft("D15 to D18 are side by side, and D6 and D7 are side by side.")),a.push(...f(c)),o("Touch: 5 wires",h,Ye(["T_CLK and T_DIN go to <b>row C</b>, right in front of D6 and D7.","The other 3 go to <b>row R</b>, behind the ESP32-S3."]),ft("One pin of the screen stays <b>empty: SDO</b>."));let[u,g]=iu(e,n,i,s);tt("Look at every wire",Ye(["Do not switch on yet.","Press the button. You see only one wire each time.","Follow it with your finger, and read both names."])+ft("13 wires, and SDO is empty."),u,[g]);let _=su(),v=fl("4.75");tt("Test without power",Ye([`Switch on ${Mt}, both cables <b>out</b>.`,ri,"Use the free pins A1, A11 and A24."])+ft("<b>Only a 1, or above 50</b>, when the number stops.")+It("A small number means a wire is on a wrong pin. Do not switch on."),_.scene,[_]),tt("Switch on and measure",Ye([`Charger cable in, then press ${qn}.`,"Measure 5V and 3.3V, and feel the ESP32-S3.",`Press ${Mt} and pull the cable out.`])+ft("The screen can stay <b>dark or white</b>. That is normal, there is no program yet."),v.scene,[v]),tt("Send the test program",Ye([`Press ${Mt} and pull the charger cable out.`,"Put the cable from your <b>Mac</b> in the ESP32-S3.",au,"Leave the cable in for the next step."])+ft("After about 1 minute you see 3 colours.")+It(lu),cu([...mn,...Dn,"esp"],i,"rgb",[]));let p="Press a little harder, or use your nail. Still nothing? Check T_CS, T_DIN, T_DO, T_CLK and T_IRQ again. No chip on U1? Then this screen has no touch.",M=[["3 colours","rgb",0,"Do you see red, green and blue, in this order?",[["Yes, just like the picture","g","ok"],["Other colours, or another order","","bad","Your wires are good. I only change one line in the program. Tell me which colours you see."],["White or dark","r","bad","Check CS, DC, RESET, SDI, SCK and LED again, one by one. Dark means LED, white means one of the others."]],"",["Look","at the screen","3 colours","red, green, blue"]],["Text","text",0,"Is the text straight and sharp?",[["Yes","g","ok"],["Turned or mirrored","","bad","Your wires are good. I turn it in the program. Tell me how it looks, or send a photo."],["Lines or snow","r","bad","SCK or SDI has a bad contact. Push both plugs in again at both ends."]],"",["Look","at the screen","Hello!","straight and sharp"]],...["top left","top right","bottom left","bottom right"].map((S,w)=>["Touch "+S,"dot",w,"Is the green dot under your finger?",[["Yes","g","ok"],["The dot is somewhere else","","bad","Touch works. I set the corners in the program. Tell me where the dot is."],["No dot","r","bad",p]],"",["Touch","the ring "+S,"Green dot","under your finger"]])],T=ru(M,[...mn,"esp","mac","scrF","finger"],i,{cap:s,live:1,before:()=>{ll(1),Fs(!0)},during:(S,w)=>{let A=S[1]=="dot";if(ce.finger.visible=A,A){let[d,x]=qp[S[2]],E=rt.scr;ce.finger.position.set(E[0]-28.8+d,E[1]+24*(1-Le(w,0.2,0.9)),E[2]-21.6+x)}}});tt("Try the screen",Ye(["The Mac cable is in, the charger cable is out.","Press the button and compare with the picture.","Touch the 4 rings with your finger."])+ft("Colours, text and touch are all good. Then the screen is finished."),T,[{k:"see",n:"Picture and touch",g:"Try it",set:"The Mac cable is in the ESP32-S3, the test program is running.",scene:T,items:ou(M)}])},Qy=()=>{let e=[232,118,2,-52],t=[-14,30,-56],n={view:e,cap:t},i=Bi("mic"),s=Bi("amp"),r=Bi("speaker"),o=(E,...I)=>E.filter((P)=>I.includes(P[2])),a=(E)=>E.map((I)=>`w_${I[1]}_${I[2]}`),l=[...hs],c=[];Ro("table",(E,I)=>{I("Microphone",oi(E,"mic",-96,14,-24,[1.05,0,0]),0,10,-8),I("Amplifier",oi(E,"amp",-46,16,-24,[1.05,Ue/2,0]),0,8,-14),I("Speaker",oi(E,"speaker",6,0,-14),0,18,-40),I("11 jumper wires",hu(E,76,-40,[15763770,2894390,9067060,15909424,4177762,3516392,14826318,2894390,10117848,10132646,15856110]),0,6,-9)}),tt("Get the sound parts ready",Ye([`Switch on ${Mt}, both cables <b>out</b>. The screen stays connected.`,"The round <b>microphone</b>, the purple <b>amplifier</b> with the green connector, and the <b>speaker</b>.","11 whole jumper wires and a small screwdriver."])+ft("The microphone and the amplifier have their <b>metal pins already soldered</b>. Loose pins in the bag? Tell me first, then I add a soldering step.")+It("Do not touch or blow into the small hole of the microphone."),{on:[],loose:"table",view:[250,130,-4],play:{d:1.8,f:ml("table")}});let h=(E)=>[E[2],vi(E[3])+", "+Mr(E[3]).replace("pin ",""),Vn[E[4]]],f=(E,I,P,H,O="")=>{tt(E,P+Xn([H,"Board","Colour"],I.map(h))+O,vo(I,[...l,I[0][1],...c],n)),c.push(...a(I),I[0][1])};f("Microphone: 3 power wires",o(i,"VDD","GND","L/R"),Ye(["Hold the microphone with its names towards you. The pins are on the back.","VDD to the <b>3V3 row</b>.","GND and L/R both to the <b>GND row</b>."]),"Microphone",It("Never VDD on the 5V row. 5V breaks this microphone.")),f("Microphone: 3 sound wires",o(i,"WS","SCK","SD"),Ye(["These 3 go to <b>row R</b>, behind the ESP32-S3, side by side."]),"Microphone",ft("All 6 pins of the microphone have a wire.")),f("Amplifier: 2 power wires",o(s,"VIN","GND"),Ye(["Read the names on the purple board.","VIN to the <b>5V row</b>. This is the only red jumper wire here.","GND to the GND row."]),"Amplifier",It("Do not swap VIN and GND.")),f("Amplifier: 3 sound wires",o(s,"DIN","BCLK","LRC"),Ye(["These 3 go to <b>row R</b>, right beside the microphone wires."]),"Amplifier",ft("<b>GAIN and SD stay empty.</b> The amplifier also has a pin with the name SD. It is not the SD of the microphone.")),xt("driver",(E)=>{let I=new Ve;q(I,ke(1,30,16,0.7),_t,0,15,0),q(I,ke(4,26,20),le(15910962,0.5),0,43,0),E.add(I)});let u=ln([0,1,0]).applyEuler(new Fn(1.05,Ue/2,0)),g=new yt().makeRotationFromEuler(new Fn(1.05,Ue/2,0)).setPosition(-72,lt+20,8),_=[-2.5,2.5].map((E)=>ln([-6.2,8.6,E]).applyMatrix4(g)),v=cl["w_speaker_+"].getPointAt(0.55);xt("jst",(E)=>{q(E,xe(7,5,7,0.6),le(15987694,0.4),0,0,0);for(let I of[-1.5,1.5]){let P=q(E,ke(0.8,10,12),le(I<0?14826318:2894390,0.45),-7,0,I);P.rotation.z=Ue/2}}),tt("Connect the speaker",Ye(["Cut off the small <b>white plug</b> of the speaker.","Take off <b>5 mm</b> of plastic and twist each end.","Open the 2 green screws. Red goes in at <b>+</b>, black at <b>-</b>.","Turn the screws tight. Pull gently: the wires must stay in."])+ft("No thin loose wire sticks out of the green connector.")+It("Never connect a speaker wire to <b>GND</b>. Both wires go only to the amplifier."),{on:[...l,"mic","amp","speaker",...a(i),...a(s),...a(r),"cutter","jst","driver"],far:1,view:[170,100,10,-86],lab:[],say:(E)=>[[E<1.8?"Cut off the white plug":E<4?"Red in +, black in -":E<7.4?"Turn both screws tight":"The speaker is connected",-84,30,-36]],zoom:(E)=>E<1.8?[{p:v.toArray(),w:36,q:"White plug"}]:[{p:_[0].clone().lerp(_[1],0.5).toArray(),w:26,q:"Green connector",marks:[["+",-1.2,...Sn["w_speaker_+"].B.toArray()],["-",1.2,...Sn["w_speaker_-"].B.toArray()]]}],play:{d:8,f:(E)=>{a(r).forEach((Z,B)=>{si(Z,0.54+0.46*Le(E,2.1+B*0.7,3.1+B*0.7))}),Pp(E,1.1,v.x-4,v.y,v.z+1),ce.jst.visible=E<2.6,ce.jst.position.set(v.x+9+16*Le(E,1.3,2.4),v.y,v.z+1+8*Le(E,1.3,2.4));let I=E<5.8?0:1,P=I?5.9:4.1,H=E-P,O=H>0&&H<1.7;ce.driver.visible=O;let z=ce.driver.children[0];z.position.copy(_[I]).addScaledVector(u,16*(1-Le(H,0,0.4))+16*Le(H,1.4,1.7)),z.quaternion.setFromUnitVectors(ln([0,1,0]),u),z.rotateY(-H*5)}}});let p=[...i,...s,...r],m=["mic","amp","speaker"],[M,T]=iu(p,[...l,...m],e,t);tt("Look at every wire",Ye(["Do not switch on yet.","Press the button. You see only one wire each time.","Follow it with your finger, and read both names."])+ft("11 jumper wires and 2 speaker wires. GAIN and SD on the amplifier are empty."),M,[T]),rt["Screw +"]=_[0].clone().addScaledVector(u,0.6).toArray(),rt["Screw -"]=_[1].clone().addScaledVector(u,0.6).toArray();let S=su(),w=fl("4.75"),A={on:[...l,...m,...a(p),"dmm"],far:1,view:[250,140,8,-22],lab:[],...wn([{a:"Screw +",b:"Screw -",r:"04.3",good:"03.0 to 10.0",n:"Through the speaker: + to -"},{a:"Screw -",b:"A24",r:"1",good:"only a 1, or above 50"}],{...cs,zw:24})};tt("Test without power",Ye([`Switch on ${Mt}, both cables <b>out</b>.`,ri,"First the speaker on the 2 green screws, then the power rows."])+Xn(["Test","Good"],[["Screw + to screw -","03.0 to 10.0"],["Screw - to GND","only a 1, or above 50"],["5V, 3V3 and GND","only a 1, or above 50"]]),A,[{k:"spk",n:"The speaker",g:nl,set:`Switch on ${Mt}, no cable in. ${ri}`,scene:A,items:[ot("Screw +","green connector","Screw -","green connector",[["03.0 to 10.0","g","ok"],["Only a 1","r","bad","A speaker wire has no contact. Open the screw, push the bare wire in deeper, and turn it tight. The metal must hold the bare wire, not the plastic."],["Below 02.0","r","bad","The 2 speaker wires touch each other at the green connector. Take them out, twist them again and put them back."]],{nm:"Speaker, + to -",more:"You hear a very soft click. That is normal."}),ot("Screw -","green connector","A24","GND row",Hn("A speaker wire touches GND. Take it off GND. It may go only to the green connector."),{more:To})]},S]),tt("Switch on and measure",Ye([`Charger cable in, then press ${qn}.`,"Measure 5V and 3.3V, and feel the ESP32-S3.","Feel the purple amplifier too. It must stay cool.",`Press ${Mt} and pull the cable out.`])+ft("A soft click or hiss from the speaker is normal.")+It("A loud noise, or a hot amplifier? Press O at once and pull the cable out."),w.scene,[w]),tt("Send the sound program",Ye([`Press ${Mt} and pull the charger cable out.`,"Put the cable from your <b>Mac</b> in the ESP32-S3.",au,"When I say it is done: <b>pull the Mac cable out</b>."])+It(lu),cu([...mn,...Dn,"esp","stubs"],[250,130,-2,10],"voice",[]));let d=[["Speak","voice",0,"Speak at 30 cm. Do the bars move with your voice?",[["Yes, they jump when I speak","g","ok"],["They stay flat","r","bad",jt+"Check WS, SCK and SD of the microphone, and that L/R is on GND. Push all 6 plugs in again."],["They are always full","","bad",jt+"SD of the microphone has a bad contact, or SCK and WS are swapped."]],`Mac cable out. Charger cable in, then ${qn}.`,["Speak","at 30 cm","Bars","jump with your voice"]],["Test sound","tone",0,"Do you hear a clear sound?",[["Yes, clear","g","ok"],["Nothing","r","bad",jt+"Check VIN on the 5V row, then DIN, BCLK and LRC. Test the speaker at the 2 screws again: 03.0 to 10.0."],["Only noise","r","bad",jt+"BCLK and LRC are swapped, or a plug is loose."]],"",["Listen","to the speaker","Test sound","clear, not loud"]],["Record 3 seconds","rec",0,"Do you understand your own voice?",[["Yes","g","ok"],["Very quiet or very loud","","bad","Your wires are good. I change the loudness in the program. Tell me which one it is."],["Broken or fast","","bad","Your wires are good. I change the speed of the sound in the program. Tell me how it sounds."]],"",["Speak","3 seconds","Your voice","comes back"]]],x=ru(d,[...mn,...Dn,"esp","stubs","chg","scrF"],[250,130,-2,4],{cap:[2,30,-52],live:1,before:()=>{as(1),Si(!0),Fs(!0)}});tt("Hear and speak",Ye(["Mac cable <b>out</b> first.",`Then the charger cable in the USB-C socket, and press ${qn}. The amplifier needs this 5V.`,"Press the button and follow the 3 tests."])+ft("You understand your own voice. Then the sound is finished."),x,[{k:"hear",n:"Microphone and speaker",g:"Try it",set:"The test program runs from the charger. The Mac cable is out.",scene:x,items:ou(d)}])},ev=()=>{let e=[262,124,10,0],t=[2,30,-52],n={view:e,cap:t},i=Bi("knob"),s=[...Bi("red"),...Bi("blue")],r=Bi("led"),o=(B)=>B.map((N)=>`w_${N[1]}_${N[2]}`);Ro("table",(B,N)=>{N("Red and blue button",oi(B,"red",-104,24,-24,[0,0,0]),14,6,-12),oi(B,"blue",-76,24,-24),N("Knob",oi(B,"knob",-34,6,-24),0,26,-14),N("Light bar",oi(B,"ledb",24,3,-30),0,2,-12),N("10 jumper wires",hu(B,88,-44,[15763770,2894390,15909424,4177762,3516392,15856110,9067060,9067060,14826318,10117848]),0,6,-9);let V=new Ve;V.position.set(-30,0,40),q(V,ke(0.32,30),_t,0,1.4,0).rotation.z=Ue/2,q(V,ke(1.2,6,20),le(14205588,0.55),0,1.4,0).rotation.z=Ue/2,[[15759900,-2],[15759900,-0.9],[7027222,0.3],[13214266,2]].forEach(([G,j])=>q(V,ke(1.28,0.5,20),le(G,0.5),j,1.4,0).rotation.z=Ue/2),B.add(V),N("1 resistor, 330 ohm",V,0,4,-8)}),tt("Get the controls ready",Ye([`Switch on ${Mt}, both cables <b>out</b>.`,"The <b>red</b> and the <b>blue button</b>, the <b>knob</b> and the <b>light bar</b>.","10 jumper wires, 1 resistor of <b>330 ohm</b>, and heat shrink of 2.5 mm.","Soldering iron and wire stripper. You solder 8 joints."])+ft("The resistor has the rings <b>orange, orange, brown</b>, the same as in the car."),{on:[],loose:"table",view:[260,140,0],play:{d:2,f:ml("table")}});let c=[[15856110,"white, for the buttons"],[9067060,"brown, for the buttons"],[9067060,"brown, for the light bar"],[14826318,"red, for the light bar"],[10117848,"purple, for the light bar"]];Ro("cutj",(B,N)=>{c.forEach(([G,j],be)=>{for(let U of[-1,1]){let L=new Ve;if(L.position.z=-24+be*14,dl(L,[[U*0.3,1.3,0],[U*20,1.3,0.4],[U*40,1.3,0]],G,0.72),q(L,xe(14,2.45,2.45,0.15),Bt,U*46,1.3,0),B.add(L),U<0)N(j,L,-46,3,-5)}});let V=tv();B.add(V)}),tt("Cut 5 jumper wires in half",Ye(["Take <b>1 white, 2 brown, 1 red and 1 purple</b> jumper wire.","Cut each one in the middle. Now one end is bare wire, the other end is a plug.","Take off <b>5 mm</b> of plastic at the bare ends. Twist them, and melt a little solder on them."])+Xn(["Part","Halves"],[["Red button","1 white, 1 brown"],["Blue button","1 white, 1 brown"],["Light bar","1 red, 1 brown, 1 purple"]])+ft("You use 7 halves. 3 halves are left over."),{on:[],loose:"cutj",view:[150,100,6,-4],play:{d:6,f:(B)=>{let N=pl.cutj.children,V=N.at(-1);for(let U=0;U<5;U++)for(let L of[0,1])N[U*2+L].position.x=(L?1:-1)*6*Le(B,U+0.75,U+1.1);let G=Math.min(4,Math.floor(B-0.1)),j=B-0.1-G;V.visible=B<5.3,V.position.set(0,1.6,-24+G*14+3+9*(1-Le(j,0,0.45))+9*Le(j,0.75,1));let be=0.22*(1-Le(j,0.45,0.65));V.children.forEach((U,L)=>U.rotation.y=(L?1:-1)*be)}}});let h=[["w_red_A","red","Leg 1"],["w_red_B","red","Leg 2"],["w_blue_A","blue","Leg 1"],["w_blue_B","blue","Leg 2"]],f=(B)=>Sn[B].A.toArray(),u=(B)=>{si(B,0.3),ce[B].children[2].visible=!1};tt("Solder the 2 buttons",Ye(["Lay each button <b>on its head</b>. The 2 metal legs point up.","Slide a piece of heat shrink on each half wire.","Solder <b>1 white and 1 brown</b> half to the 2 legs. Left or right does not matter.","Test them in the next step, then shrink the tubes over the legs."])+ft("Each button has one white and one brown wire, with a plug at the end.")+It("Be quick: 2 seconds for each leg. Too much heat melts the plastic inside."),{on:["red","blue",...h.map((B)=>B[0]),"ironT"],far:1,view:[96,70,50,90],lab:[],say:(B)=>{let N=Math.min(3,Math.floor(B/2));return[[B>8?"4 legs done":`${N+1} of 4: ${N%2?"brown":"white"} wire on the ${h[N][1]} button`,90,30,30]]},zoom:(B)=>{let N=Math.min(3,Math.floor(B/2));return[{p:f(h[N][0]),w:22,q:`${h[N][1]} button, legs up`}]},play:{d:8.4,f:(B)=>{let N=Os(B,h.map((V,G)=>[G*2+0.5,f(V[0])]),1.1);h.forEach(([V],G)=>{ce[V].visible=B>G*2,u(V),ce[V].children[1].visible=N>G})}}});for(let[B,N]of[["red","Red"],["blue","Blue"]])for(let V of"AB")rt[`${N} leg ${V=="A"?1:2}`]=f(`w_${B}_${V}`).map((G,j)=>j==1?G+0.6:j==0?G+(V=="A"?-0.4:0.4):G);let g=(B)=>{h.forEach(([G])=>u(G));let N=Math.max(0,Math.min(3,Math.floor((B-Kt)/Ut))),V=B-Kt-N*Ut;for(let[G,j]of[["red",1],["blue",3]])ce[G].position.y=N==j?-1.6*Le(V,0.2,0.7):0},_={on:["red","blue",...h.map((B)=>B[0]),"dmm"],far:1,view:[170,92,44,66],lab:[],...wn([{a:"Red leg 1",b:"Red leg 2",r:"1",good:"only a 1",n:"Red button, not pressed"},{a:"Red leg 1",b:"Red leg 2",r:"00.4",good:"00.0 to 03.0",n:"Red button, pressed down"},{a:"Blue leg 1",b:"Blue leg 2",r:"1",good:"only a 1",n:"Blue button, not pressed"},{a:"Blue leg 1",b:"Blue leg 2",r:"00.4",good:"00.0 to 03.0",n:"Blue button, pressed down"}],{spot:[14,lt,50],cap:[66,30,16],good:[66,30,25],rest:[[46,lt+3,84],[46,lt+3,92]],before:g})},v=(B,N)=>ot(`${B} leg 1`,"bare metal",`${B} leg 2`,"bare metal",N?ts("Press the button down harder on the table and test again. Still a 1? A leg has no contact. Heat both legs again. The same? The button is broken."):[["Only a 1","g","ok"],["A number","r","bad","The 2 legs or the 2 wires touch each other. Look for solder between the legs. Nothing there? Then the button is stuck."]],{nm:`${B} button, ${N?"pressed":"not pressed"}`,more:N?"Push the button down on the table and hold it.":"Do not press the button."});tt("Test the 2 buttons",Ye(["The buttons are <b>not</b> on the board yet.",ri,"Tips on the 2 legs. Then push the button down on the table.","When all is good, shrink the tubes over the 4 legs."])+ft("Not pressed: <b>only a 1</b>. Pressed: <b>00.0 to 03.0</b>."),_,[{k:"btn",n:"Buttons",g:"Test the button",set:`The buttons lie on their heads, their plugs are free. ${ri}`,scene:_,items:[v("Red",0),v("Red",1),v("Blue",0),v("Blue",1)]}]);let p=(B)=>[`${B[1]=="red"?"Red button, ":B[1]=="blue"?"Blue button, ":""}${B[1]=="red"||B[1]=="blue"?Vn[B[4]]:B[2]}`,vi(B[3])+", "+Mr(B[3]).replace("pin ",""),Vn[B[4]]],m=["red","blue"],M=(B,N,V)=>{let G=vo(B,N,V),j=G.play.f;return G.play.f=(be)=>{j(be),B.forEach((U,L)=>{if(U[5]=="half"){let J=`w_${U[1]}_${U[2]}`,ie=ce[J],ee=be-L*2.5;ie.visible=!0,ie.children[0].visible=!0,ie.children[1].position.copy(Sn[J].A),si(J,0.3+0.7*Le(ee,0.3,1.3))}})},G};tt("Plug in the 2 buttons",Ye(["Plug the white wires on their pins, and the brown ones on the GND row."])+Xn(["Wire","Board"],s.map((B)=>p(B).slice(0,2)))+ft("D14 is in front of the ESP32-S3, R14 is behind it."),M(s,[...hs,...m],n)),m.push(...o(s)),tt("Plug in the knob",Ye(["5 whole jumper wires.","The <b>+</b> goes to the <b>3V3 row</b>."])+Xn(["Knob","Board","Colour"],i.map(p))+It("Never + on 5V. Then 5V reaches the ESP32-S3 through the knob."),vo(i,[...hs,...m,"knob"],n)),m.push("knob",...o(i));let T=[vn["led:DIN"].p.toArray(),Sn.w_led_DIN.A.toArray()],S=[120,74,-4,-74],w=[["w_led_4-7VDC",1.9],["w_led_GND",3.7]];tt("Solder the light bar",Ye(["Lay the light bar with the <b>names up</b> and the lights down.","Find the end with <b>DIN</b>. The other end says DOUT, leave that end empty.","Cut the legs of the resistor to 5 mm. Solder it to <b>DIN</b>.","Red half on <b>4-7VDC</b>, brown half on <b>GND</b> beside DIN.","Purple half on the free end of the resistor. Slide the heat shrink on first."])+ft("A resistor can go either way round.")+It("The 4 pads are small. Look with your phone camera: no solder may join 2 pads."),{on:["led","res",...o(r),"ironT"],far:1,view:S,lab:[],say:(B)=>[[B<1.8?"Resistor on DIN":B<3.6?"Red wire on 4-7VDC":B<5.4?"Brown wire on GND":B<7.2?"Purple wire on the resistor":"The light bar is ready",-74,14,-34]],zoom:(B)=>[{p:[T[0][0]+3,T[0][1],T[0][2]-0.6],w:26,q:"The end with DIN"}],play:{d:7.8,f:(B)=>{ce.res.visible=B>0.1,ce.res.position.y=14*(1-Le(B,0.1,0.5));let N=Os(B,[[0.6,T[0]],[2.3,f(w[0][0])],[4.1,f(w[1][0])],[5.9,T[1]]],1.1);[[w[0][0],1.8,2],[w[1][0],3.6,3],["w_led_DIN",5.4,4]].forEach(([V,G,j])=>{ce[V].visible=B>G,u(V),ce[V].children[1].visible=N>=j})}}}),rt["DIN pad"]=[T[0][0]-0.4,T[0][1]+0.6,T[0][2]],rt["Purple wire"]=[T[1][0]+0.3,T[1][1]+0.8,T[1][2]];for(let B of["4-7VDC","GND"])rt[B+" pad"]=vn["led:"+B].p.clone().add(ln([-0.4,0.6,0])).toArray();let A={spot:[-14,lt,-8],cap:[-66,20,-44],good:[-66,20,-36],rest:[[-44,lt+3,30],[-44,lt+3,40]],zw:16,before:()=>o(r).forEach(u)},d={on:["led","res",...o(r),"dmm"],far:1,view:[190,96,0,-50],lab:[],...wn([{a:"DIN pad",b:"Purple wire",r:"330",good:"300 to 360",d:yi+1,n:"Dial 2000: through the resistor"},{a:"4-7VDC pad",b:"GND pad",r:"1",good:"only a 1, or above 50",n:"Dial 200: 4-7VDC and GND"},{a:"DIN pad",b:"4-7VDC pad",r:"1",good:"only a 1, or above 50",n:"Dial 200: DIN and 4-7VDC"}],A)};tt("Test the light bar",Ye(["The light bar is <b>not</b> on the board yet.","First dial on <b>2000 Ω</b> for the resistor.","Then back to <b>200 Ω</b> for the pads.","When all is good, shrink the tube over the resistor."])+Xn(["Test","Good"],[["Through the resistor, 2000 Ω","300 to 360"],["Between the pads, 200 Ω","only a 1, or above 50"]]),d,[{k:"bar",n:"Light bar",g:"Test the light bar",set:"The plugs of the light bar are free.",scene:d,items:[ot("DIN pad","light bar","Purple wire","at the resistor",[["300 to 360","g","ok"],["Only a 1","r","bad","One end of the resistor has no contact. Heat both ends again. Is the dial on <b>2000 Ω</b>?"],["Below 100","r","bad","Solder or a leg jumps over the resistor. Or it is the wrong resistor: the rings must be orange, orange, brown."]],{nm:"The resistor",more:"Dial on <b>2000 Ω</b>."}),ot("4-7VDC pad","light bar","GND pad","beside DIN",Hn("Solder joins 2 pads. Clean the iron tip, add flux, and pull the tip through the gap."),{more:"Dial back to <b>200 Ω</b>. The number can climb first."}),ot("DIN pad","light bar","4-7VDC pad","light bar",Hn("Solder joins these 2 pads. That would send 5V to the ESP32-S3. Clean it before you go on."))]}]),tt("Plug in the light bar",Ye(["Red to the <b>5V row</b>. This is the only red half.","Brown to the GND row, purple to R13."])+Xn(["Light bar","Board","Colour"],r.map(p)),M(r,[...hs,...m,"led","res"],n));let x=[...s,...i,...r],E=["red","blue","knob","led","res"],[I,P]=iu(x,[...hs,...E],e,t);tt("Look at every wire",Ye(["Do not switch on yet.","Press the button. You see only one wire each time.","Follow it with your finger, and read both names."])+ft("12 wires in this part."),I,[P]);let H=su(),O=fl("4.70");tt("Test without power",Ye([`Switch on ${Mt}, both cables <b>out</b>.`,ri,"Use the free pins A1, A11 and A24."])+ft("<b>Only a 1, or above 50</b>, when the number stops."),H.scene,[H]),tt("Switch on and measure",Ye([`Charger cable in, then press ${qn}.`,"Measure 5V and 3.3V, and feel the ESP32-S3.",`Press ${Mt} and pull the cable out.`])+ft("Now everything is connected, so 5V can be a little lower: <b>4.70</b> is still good."),O.scene,[O]),tt("Send the last test program",Ye([`Press ${Mt} and pull the charger cable out.`,"Put the cable from your <b>Mac</b> in the ESP32-S3.",au,"When I say it is done: <b>pull the Mac cable out</b>."])+It(lu),cu([...mn,...Dn,"esp","stubs"],[250,130,-2,10],"knob",[]));let z=[["Red button","red",0,"Press the red button. Does the circle turn red?",wo("Yes","No",jt+"The white wire of the red button goes to <b>D14</b>, the brown one to <b>A21</b>. Test the button again in step 4."),`Mac cable out. Charger cable in, then ${qn}.`,["Press","the red button","Red circle","on the screen"]],["Blue button","blue",0,"Press the blue button. Does the circle turn blue?",wo("Yes","No",jt+"The white wire of the blue button goes to <b>R14</b>, the brown one to <b>A22</b>. Test the button again in step 4."),"",["Press","the blue button","Blue circle","on the screen"]],["Turn the knob","knob",0,"Turn right. Does the number go up?",[["Yes","g","ok"],["It goes down","","bad","Your wires are good. I turn the direction around in the program. Tell me."],["Nothing","r","bad",jt+"Check CLK on D20, DT on D19, + on A8 and GND on A18."]],"",["Turn","left and right","The number","goes up and down"]],["Press the knob","press",0,'Push the knob down. Does it say "pressed"?',wo("Yes","No",jt+"Check SW on <b>R12</b>."),"",["Push","the knob down","pressed","on the screen"]],["Light bar","light",0,"Do all 8 lights show red, green, blue and white?",[["Yes, all 8","g","ok"],["Some are dark, or wrong colours","","bad","Tell me which ones. If the first lights work and the rest not, one light on the bar is broken."],["All dark","r","bad",jt+"Is the wire on <b>DIN</b>, not on DOUT? Then check purple on R13 and red on A2."]],"",["Look","at the light bar","8 lights","red, green, blue, white"]]],Z=ru(z,[...mn,...Dn,"esp","stubs","chg","scrF"],[250,130,-2,4],{cap:[2,30,-52],live:1,before:()=>{as(1),Si(!0),Fs(!0)}});tt("Try every control",Ye(["Mac cable <b>out</b> first.",`Then the charger cable in the USB-C socket, and press ${qn}.`,"Press the button and follow the 5 tests."])+ft("Everything reacts. Now all electronics are finished."),Z,[{k:"ctl",n:"Buttons, knob and light",g:"Try it",set:"The test program runs from the charger. The Mac cable is out.",scene:Z,items:ou(z)}])},tv=()=>{let e=new Ve;for(let t of[-1,1]){let n=new Ve;q(n,xe(1.6,1.8,13,0.5),_t,0,0,6),q(n,xe(4.4,4,40,1.8),le(14826318,0.5),t*1.6,0,32),e.add(n)}return e};({2:Jy,3:jy,4:Qy,5:ev})[Mn]();var $p=[...Mo,...eu];for(let e of $p){if(!e.play||e.loose)continue;let t=e.play.f,n=e.say,i={};e.play.f=(s)=>{Fp(),t(s),i={...rs}},e.say=(s)=>{let r=(n?.(s)||[]).map((o,a)=>a||o[4]?o:[...o.slice(0,4),"cpt"]);if(e.on.includes("sw")&&i.sw!=null&&e.on.some((o)=>o=="dmm"||o=="chg"))r.push([i.sw?"Switch: I (ON)":"Switch: O (OFF)",xo[0],lt+2,80,i.sw?"swn":"swf"]);if(e.on.includes("chg")&&i.cable!=null)r.push([i.cable?"Cable in":"Cable out",-104,lt+2,84,i.cable?"swn":"swf"]);if(e.on.includes("mac")&&i.mac!=null)r.push([i.mac?"Mac cable in":"Mac cable",-64,lt+6,e.on.includes("espU")?14:22,i.mac?"swn":"swf"]);return r}}var nv=up({G:kh,P:ce,loose:pl,tags:Yp,STEPS:$p,area:210,matSize:[460,280],onPlay:(e,t)=>dispatchEvent(new CustomEvent("guide",{detail:[e,t]}))}),iv=Hp.map(([e,t,n])=>({k:e.k,n:e.n,g:e.g,step:t,s:n(),set:e.set,items:e.items,all:e.g!=Gp,fix:e.fix,fin:e.fin,end:e.end}));window.B1=Object.assign(Tp(nv),{X:Mo.map((e)=>[e.h,e.t]),fault:yp,LEAD:Kt,DM:Ut,SCENE:{},CHECKS:iv,SIDE:["Top: 1 on the left, A in front","Underside: 1 on the left, A at the back"]});})();
