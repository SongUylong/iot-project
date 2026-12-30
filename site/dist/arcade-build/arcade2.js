(()=>{var Ju="188",Vi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ku=0,Gl=1,ju=2;var Or=1,sa=2,Qs=3,er=0,rn=1,jn=2,gs=0,Br=1,Hl=2,Vl=3,Wl=4,Qu=5;var tr=100,ed=101,td=102,nd=103,id=104,sd=200,rd=201,od=202,ad=203,ld=204,cd=205,hd=206,ud=207,dd=208,fd=209,pd=210,md=211,gd=212,_d=213,xd=214,yd=0,vd=1,bd=2,Xl=3,Sd=4,Md=5,wd=6,Td=7,Ad=0,Ed=1,Rd=2,hi=0,ql=1,Yl=2,$l=3,kr=4,Zl=5,Jl=6,Kl=7;var _s=301,Xi=302,zr=303,Gr=304,Cd=1000,ra=1001,Pd=1002,wn=1003,oa=1004;var jl=1005;var Nn=1006,Id=1007;var nr=1008;var Qn=1009,Dd=1010,Ld=1011,Hr=1012,Ql=1013,qi=1014,ui=1015,di=1016,ec=1017,tc=1018,xs=1020,Nd=35902,Ud=35899,Fd=1021,Od=1022,Ci=1023,ys=1026,Pi=1027,Bd=1028,nc=1029,vs=1030,ic=1031;var sc=1033,aa=33776,la=33777,ca=33778,ha=33779,rc=35840,oc=35841,ac=35842,lc=35843,cc=36196,hc=37492,uc=37496,dc=37488,fc=37489,ua=37490,pc=37491,mc=37808,gc=37809,_c=37810,xc=37811,yc=37812,vc=37813,bc=37814,Sc=37815,Mc=37816,wc=37817,Tc=37818,Ac=37819,Ec=37820,Rc=37821,Cc=36492,Pc=36494,Ic=36495,Dc=36283,Lc=36284,da=36285,Nc=36286;var Uc=0,kd=1,bs="",Vr="srgb",Fc="srgb-linear",Oc="linear",Tt="srgb";var zd=512,Gd=513,Hd=514,Bc=515,Vd=516,Wd=517,kc=518,zc=519;var Gc="300 es",Hc=2000;function Zp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Jp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Jp.Float16Array=Float16Array;function Kp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Js(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Xd(){let e=Js("canvas");return e.style.display="block",e}var _u={},Ks=null;function Vc(...e){let t="THREE."+e.shift();if(Ks)Ks("log",t,...e);else console.log(t,...e)}function qd(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ke(...e){e=qd(e);let t="THREE."+e.shift();if(Ks)Ks("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Ge(...e){e=qd(e);let t="THREE."+e.shift();if(Ks)Ks("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function li(...e){let t=e.join(" ");if(t in _u)return;_u[t]=!0,ke(...e)}function Yd(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var $d={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class fi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xu=1234567,Lr=Math.PI/180,js=180/Math.PI;function ir(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[n&63|128]+tn[n>>8&255]+"-"+tn[n>>16&255]+tn[n>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Qe(e,t,n){return Math.max(t,Math.min(n,e))}function Wc(e,t){return(e%t+t)%t}function jp(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Qp(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Nr(e,t,n){return(1-n)*e+n*t}function em(e,t,n,i){return Nr(e,t,1-Math.exp(-n*i))}function tm(e,t=1){return t-Math.abs(Wc(e,t*2)-t)}function nm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function im(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function sm(e,t){return e+Math.floor(Math.random()*(t-e+1))}function rm(e,t){return e+Math.random()*(t-e)}function om(e){return e*(0.5-Math.random())}function am(e){if(e!==void 0)xu=e;let t=xu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lm(e){return e*Lr}function cm(e){return e*js}function hm(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function um(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Wr(e){return Math.pow(2,Math.floor(Math.log2(e)))}function dm(e,t,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),g=r((i-t)/2),_=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*f,l*u,a*c);break;case"YZY":e.set(l*u,a*h,l*f,a*c);break;case"ZXZ":e.set(l*f,l*u,a*h,a*c);break;case"XZX":e.set(a*h,l*_,l*g,a*c);break;case"YXY":e.set(l*g,a*h,l*_,a*c);break;case"ZYZ":e.set(l*_,l*g,a*h,a*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xc(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Xc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Jd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Xc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var qc={DEG2RAD:Lr,RAD2DEG:js,generateUUID:ir,clamp:Qe,euclideanModulo:Wc,mapLinear:jp,inverseLerp:Qp,lerp:Nr,damp:em,pingpong:tm,smoothstep:nm,smootherstep:im,randInt:sm,randFloat:rm,randFloatSpread:om,seededRandom:am,degToRad:lm,radToDeg:cm,isPowerOfTwo:hm,ceilPowerOfTwo:um,floorPowerOfTwo:Wr,setQuaternionFromProperEuler:dm,normalize:Jd,denormalize:Zd};class Ae{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],f=s[r+0],u=s[r+1],g=s[r+2],_=s[r+3];if(h!==_||a!==f||l!==u||c!==g){let b=a*f+l*u+c*g+h*_;if(b<0)f=-f,u=-u,g=-g,_=-_,b=-b;let p=1-o;if(b<0.9995){let m=Math.acos(b),M=Math.sin(m);p=Math.sin(p*m)/M,o=Math.sin(o*m)/M,a=a*p+f*o,l=l*p+u*o,c=c*p+g*o,h=h*p+_*o}else{a=a*p+f*o,l=l*p+u*o,c=c*p+g*o,h=h*p+_*o;let m=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=m,l*=m,c*=m,h*=m}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],f=s[r+1],u=s[r+2],g=s[r+3];return e[t]=o*g+c*h+a*u-l*f,e[t+1]=a*g+c*f+l*h-o*u,e[t+2]=l*g+c*u+o*f-a*h,e[t+3]=c*g-o*h-a*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),f=a(n/2),u=a(i/2),g=a(s/2);switch(r){case"XYZ":this._x=f*c*h+l*u*g,this._y=l*u*h-f*c*g,this._z=l*c*g+f*u*h,this._w=l*c*h-f*u*g;break;case"YXZ":this._x=f*c*h+l*u*g,this._y=l*u*h-f*c*g,this._z=l*c*g-f*u*h,this._w=l*c*h+f*u*g;break;case"ZXY":this._x=f*c*h-l*u*g,this._y=l*u*h+f*c*g,this._z=l*c*g+f*u*h,this._w=l*c*h-f*u*g;break;case"ZYX":this._x=f*c*h-l*u*g,this._y=l*u*h+f*c*g,this._z=l*c*g-f*u*h,this._w=l*c*h+f*u*g;break;case"YZX":this._x=f*c*h+l*u*g,this._y=l*u*h+f*c*g,this._z=l*c*g-f*u*h,this._w=l*c*h-f*u*g;break;case"XZY":this._x=f*c*h-l*u*g,this._y=l*u*h-f*c*g,this._z=l*c*g+f*u*h,this._w=l*c*h+f*u*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],f=n+o+h;if(f>0){let u=0.5/Math.sqrt(f+1);this._w=0.25/u,this._x=(c-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(c-a)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:a,_z:l,_w:c}=t;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,o=this.dot(e);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-t;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=e,l=2*(r*i-o*n),c=2*(o*t-s*i),h=2*(s*n-r*t);return this.x=t+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:a}=t;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var gl=new N,yu=new dn;class Ye{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],f=n[2],u=n[5],g=n[8],_=i[0],b=i[3],p=i[6],m=i[1],M=i[4],T=i[7],S=i[2],w=i[5],A=i[8];return s[0]=r*_+o*m+a*S,s[3]=r*b+o*M+a*w,s[6]=r*p+o*T+a*A,s[1]=l*_+c*m+h*S,s[4]=l*b+c*M+h*w,s[7]=l*p+c*T+h*A,s[2]=f*_+u*m+g*S,s[5]=f*b+u*M+g*w,s[8]=f*p+u*T+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*r-o*l,f=o*a-c*s,u=l*s-r*a,g=t*h+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(i*l-c*n)*_,e[2]=(o*n-i*r)*_,e[3]=f*_,e[4]=(c*t-i*a)*_,e[5]=(i*s-o*t)*_,e[6]=u*_,e[7]=(n*a-l*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_l.makeScale(e,t)),this}rotate(e){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var _l=new Ye,vu=new Ye().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),bu=new Ye().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function fm(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:vu,fromXYZ:bu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:vu,fromXYZ:bu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var lt=fm();function Ri(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Zs(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ns;class Yc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ns===void 0)Ns=Js("canvas");Ns.width=e.width,Ns.height=e.height;let i=Ns.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ri(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Ri(t[n]/255)*255);else t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var pm=0;class Xr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(xl(i[r].image));else s.push(xl(i[r]))}else s=xl(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function xl(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Yc.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return ke("Texture: Unable to serialize Texture."),{}}var mm=0,yl=new N;class Jt extends fi{constructor(e=Jt.DEFAULT_IMAGE,t=Jt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=Jt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ir(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=300;Jt.DEFAULT_ANISOTROPY=1;class Lt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,o=0.1,a=e.elements,l=a[0],c=a[4],h=a[8],f=a[1],u=a[5],g=a[9],_=a[2],b=a[6],p=a[10];if(Math.abs(c-f)<0.01&&Math.abs(h-_)<0.01&&Math.abs(g-b)<0.01){if(Math.abs(c+f)<0.1&&Math.abs(h+_)<0.1&&Math.abs(g+b)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,T=(u+1)/2,S=(p+1)/2,w=(c+f)/4,A=(h+_)/4,d=(g+b)/4;if(M>T&&M>S)if(M<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(M),i=w/n,s=A/n;else if(T>S)if(T<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(T),n=w/i,s=d/i;else if(S<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(S),n=A/s,i=d/s;return this.set(n,i,s,t),this}let m=Math.sqrt((b-g)*(b-g)+(h-_)*(h-_)+(f-c)*(f-c));if(Math.abs(m)<0.001)m=1;return this.x=(b-g)/m,this.y=(h-_)/m,this.z=(f-c)/m,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $c extends fi{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Jt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=e,a.height=t,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Xr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends $c{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class fa extends Jt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zc extends Jt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class xt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,o,a,l,c,h,f,u,g,_,b){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l,c,h,f,u,g,_,b)}set(e,t,n,i,s,r,o,a,l,c,h,f,u,g,_,b){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=c,p[10]=h,p[14]=f,p[3]=u,p[7]=g,p[11]=_,p[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Us.setFromMatrixColumn(e,0).length(),s=1/Us.setFromMatrixColumn(e,1).length(),r=1/Us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=r*c,u=r*h,g=o*c,_=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=u+g*l,t[5]=f-_*l,t[9]=-o*a,t[2]=_-f*l,t[6]=g+u*l,t[10]=r*a}else if(e.order==="YXZ"){let f=a*c,u=a*h,g=l*c,_=l*h;t[0]=f+_*o,t[4]=g*o-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-o,t[2]=u*o-g,t[6]=_+f*o,t[10]=r*a}else if(e.order==="ZXY"){let f=a*c,u=a*h,g=l*c,_=l*h;t[0]=f-_*o,t[4]=-r*h,t[8]=g+u*o,t[1]=u+g*o,t[5]=r*c,t[9]=_-f*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let f=r*c,u=r*h,g=o*c,_=o*h;t[0]=a*c,t[4]=g*l-u,t[8]=f*l+_,t[1]=a*h,t[5]=_*l+f,t[9]=u*l-g,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let f=r*a,u=r*l,g=o*a,_=o*l;t[0]=a*c,t[4]=_-f*h,t[8]=g*h+u,t[1]=h,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=u*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=r*a,u=r*l,g=o*a,_=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=f*h+_,t[5]=r*c,t[9]=u*h-g,t[2]=g*h-u,t[6]=o*c,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gm,e,_m)}lookAt(e,t,n){let i=this.elements;if(Sn.subVectors(e,t),Sn.lengthSq()===0)Sn.z=1;if(Sn.normalize(),ki.crossVectors(n,Sn),ki.lengthSq()===0){if(Math.abs(n.z)===1)Sn.x+=0.0001;else Sn.z+=0.0001;Sn.normalize(),ki.crossVectors(n,Sn)}return ki.normalize(),Po.crossVectors(Sn,ki),i[0]=ki.x,i[4]=Po.x,i[8]=Sn.x,i[1]=ki.y,i[5]=Po.y,i[9]=Sn.y,i[2]=ki.z,i[6]=Po.z,i[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],f=n[9],u=n[13],g=n[2],_=n[6],b=n[10],p=n[14],m=n[3],M=n[7],T=n[11],S=n[15],w=i[0],A=i[4],d=i[8],x=i[12],R=i[1],L=i[5],D=i[9],C=i[13],P=i[2],O=i[6],H=i[10],F=i[14],U=i[3],G=i[7],z=i[11],Z=i[15];return s[0]=r*w+o*R+a*P+l*U,s[4]=r*A+o*L+a*O+l*G,s[8]=r*d+o*D+a*H+l*z,s[12]=r*x+o*C+a*F+l*Z,s[1]=c*w+h*R+f*P+u*U,s[5]=c*A+h*L+f*O+u*G,s[9]=c*d+h*D+f*H+u*z,s[13]=c*x+h*C+f*F+u*Z,s[2]=g*w+_*R+b*P+p*U,s[6]=g*A+_*L+b*O+p*G,s[10]=g*d+_*D+b*H+p*z,s[14]=g*x+_*C+b*F+p*Z,s[3]=m*w+M*R+T*P+S*U,s[7]=m*A+M*L+T*O+S*G,s[11]=m*d+M*D+T*H+S*z,s[15]=m*x+M*C+T*F+S*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],f=e[10],u=e[14],g=e[3],_=e[7],b=e[11],p=e[15],m=a*u-l*f,M=o*u-l*h,T=o*f-a*h,S=r*u-l*c,w=r*f-a*c,A=r*h-o*c;return t*(_*m-b*M+p*T)-n*(g*m-b*S+p*w)+i*(g*M-_*S+p*A)-s*(g*T-_*w+b*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],a=e[2],l=e[6],c=e[10];return t*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],f=e[10],u=e[11],g=e[12],_=e[13],b=e[14],p=e[15],m=t*o-n*r,M=t*a-i*r,T=t*l-s*r,S=n*a-i*o,w=n*l-s*o,A=i*l-s*a,d=c*_-h*g,x=c*b-f*g,R=c*p-u*g,L=h*b-f*_,D=h*p-u*_,C=f*p-u*b,P=m*C-M*D+T*L+S*R-w*x+A*d;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return e[0]=(o*C-a*D+l*L)*O,e[1]=(i*D-n*C-s*L)*O,e[2]=(_*A-b*w+p*S)*O,e[3]=(f*w-h*A-u*S)*O,e[4]=(a*R-r*C-l*x)*O,e[5]=(t*C-i*R+s*x)*O,e[6]=(b*T-g*A-p*M)*O,e[7]=(c*A-f*T+u*M)*O,e[8]=(r*D-o*R+l*d)*O,e[9]=(n*R-t*D-s*d)*O,e[10]=(g*w-_*T+p*m)*O,e[11]=(h*T-c*w-u*m)*O,e[12]=(o*x-r*L-a*d)*O,e[13]=(t*L-n*x+i*d)*O,e[14]=(_*M-g*S-b*m)*O,e[15]=(c*S-h*M+f*m)*O,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:a}=e,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=t,l=s+s,c=r+r,h=o+o,f=s*l,u=s*c,g=s*h,_=r*c,b=r*h,p=o*h,m=a*l,M=a*c,T=a*h,{x:S,y:w,z:A}=n;return i[0]=(1-(_+p))*S,i[1]=(u+T)*S,i[2]=(g-M)*S,i[3]=0,i[4]=(u-T)*w,i[5]=(1-(f+p))*w,i[6]=(b+m)*w,i[7]=0,i[8]=(g+M)*A,i[9]=(b-m)*A,i[10]=(1-(f+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Us.set(i[0],i[1],i[2]).length(),o=Us.set(i[4],i[5],i[6]).length(),a=Us.set(i[8],i[9],i[10]).length();if(s<0)r=-r;$n.copy(this);let l=1/r,c=1/o,h=1/a;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=c,$n.elements[5]*=c,$n.elements[6]*=c,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,t.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i),g,_;if(a)g=s/(r-s),_=r*s/(r-s);else if(o===2000)g=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===2001)g=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),u=-(n+i)/(n-i),g,_;if(a)g=1/(r-s),_=r/(r-s);else if(o===2000)g=-2/(r-s),_=-(r+s)/(r-s);else if(o===2001)g=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Us=new N,$n=new xt,gm=new N(0,0,0),_m=new N(1,1,1),ki=new N,Po=new N,Sn=new N,Su=new xt,Mu=new dn;class Ln{constructor(e=0,t=0,n=0,i=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],f=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Qe(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,u),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(f,u),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Qe(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,u);break;case"XZY":if(this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class pa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var xm=0,wu=new N,Fs=new dn,Si=new xt,Io=new N,Er=new N,ym=new N,vm=new dn,Tu=new N(1,0,0),Au=new N(0,1,0),Eu=new N(0,0,1),Ru={type:"added"},bm={type:"removed"},Os={type:"childadded",child:null},vl={type:"childremoved",child:null},bl=!0,Sl=!0;class un extends fi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();let e=new N,t=new Ln,n=new dn,i=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ye}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=bl,this.matrixWorldAutoUpdate=Sl,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(Tu,e)}rotateY(e){return this.rotateOnAxis(Au,e)}rotateZ(e){return this.rotateOnAxis(Eu,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tu,e)}translateY(e){return this.translateOnAxis(Au,e)}translateZ(e){return this.translateOnAxis(Eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Io.copy(e);else Io.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Si.lookAt(Er,Io,this.up);else Si.lookAt(Io,Er,this.up);if(this.quaternion.setFromRotationMatrix(Si),i)Si.extractRotation(i.matrixWorld),Fs.setFromRotationMatrix(Si),this.quaternion.premultiply(Fs.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Ge("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ru),Os.child=e,this.dispatchEvent(Os),Os.child=null;else Ge("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(bm),vl.child=e,this.dispatchEvent(vl),vl.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld);return e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ru),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),f=r(e.skeletons),u=r(e.animations),g=r(e.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(f.length>0)n.skeletons=f;if(u.length>0)n.animations=u;if(g.length>0)n.nodes=g}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sl=e}}un.DEFAULT_UP=new N(0,1,0);class He extends un{constructor(){super();this.isGroup=!0,this.type="Group"}}var Sm={type:"move"};class qr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let _ of e.hand.values()){let b=t.getJointPose(_,n),p=this._getHandJoint(l,_);if(b!==null)p.matrix.fromArray(b.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=b.radius;p.visible=b!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=c.position.distanceTo(h.position),u=0.02,g=0.005;if(l.inputState.pinching&&f>u+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&f<=u-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Sm)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function Ml(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=Wc(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Ml(r,s,e+0.3333333333333333),this.g=Ml(r,s,e),this.b=Ml(r,s,e-0.3333333333333333)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Kd[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else ke("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return lt.workingToColorSpace(nn.copy(this),e),Math.round(Qe(nn.r*255,0,255))*65536+Math.round(Qe(nn.g*255,0,255))*256+Math.round(Qe(nn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(nn.copy(this),t);let{r:n,g:i,b:s}=nn,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=0.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e="srgb"){lt.workingToColorSpace(nn.copy(this),e);let{r:t,g:n,b:i}=nn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Zn),e.getHSL(hs),Zn.s===0)Zn.h=hs.h;if(hs.s===0)hs.h=Zn.h;let n=Nr(Zn.h,hs.h,t),i=Nr(Zn.s,hs.s,t),s=Nr(Zn.l,hs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var nn=new nt;nt.NAMES=Kd;class sr extends un{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Jn=new N,Mi=new N,wl=new N,wi=new N,Bs=new N,ks=new N,Cu=new N,Tl=new N,Al=new N,El=new N,Rl=new Lt,Cl=new Lt,Pl=new Lt;class Ei{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Jn.subVectors(e,t),i.cross(Jn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Jn.subVectors(i,t),Mi.subVectors(n,t),wl.subVectors(e,t);let r=Jn.dot(Jn),o=Jn.dot(Mi),a=Jn.dot(wl),l=Mi.dot(Mi),c=Mi.dot(wl),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,u=(l*a-o*c)*f,g=(r*c-o*a)*f;return s.set(1-u-g,g,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,wi)===null)return!1;return wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,i,s,r,o,a){if(this.getBarycoord(e,t,n,i,wi)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,wi.x),a.addScaledVector(r,wi.y),a.addScaledVector(o,wi.z),a}static getInterpolatedAttribute(e,t,n,i,s,r){return Rl.setScalar(0),Cl.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(e,t),Cl.fromBufferAttribute(e,n),Pl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Rl,s.x),r.addScaledVector(Cl,s.y),r.addScaledVector(Pl,s.z),r}static isFrontFacing(e,t,n,i){return Jn.subVectors(n,t),Mi.subVectors(e,t),Jn.cross(Mi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Jn.cross(Mi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Ei.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;Bs.subVectors(i,n),ks.subVectors(s,n),Tl.subVectors(e,n);let a=Bs.dot(Tl),l=ks.dot(Tl);if(a<=0&&l<=0)return t.copy(n);Al.subVectors(e,i);let c=Bs.dot(Al),h=ks.dot(Al);if(c>=0&&h<=c)return t.copy(i);let f=a*h-c*l;if(f<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),t.copy(n).addScaledVector(Bs,r);El.subVectors(e,s);let u=Bs.dot(El),g=ks.dot(El);if(g>=0&&u<=g)return t.copy(s);let _=u*l-a*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ks,o);let b=c*g-u*h;if(b<=0&&h-c>=0&&u-g>=0)return Cu.subVectors(s,i),o=(h-c)/(h-c+(u-g)),t.copy(i).addScaledVector(Cu,o);let p=1/(b+_+f);return r=_*p,o=f*p,t.copy(n).addScaledVector(Bs,r).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ii{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,Kn);else Kn.fromBufferAttribute(s,r);Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Do.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Do.copy(n.boundingBox)}Do.applyMatrix4(e.matrixWorld),this.union(Do)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Rr),Lo.subVectors(this.max,Rr),zs.subVectors(e.a,Rr),Gs.subVectors(e.b,Rr),Hs.subVectors(e.c,Rr),!Il(Mm,zs,Gs,Hs,Lo))return!1;zi.subVectors(Gs,zs),Gi.subVectors(Hs,Gs),us.subVectors(zs,Hs);let t=[0,-zi.z,zi.y,0,-Gi.z,Gi.y,0,-us.z,us.y,zi.z,0,-zi.x,Gi.z,0,-Gi.x,us.z,0,-us.x,-zi.y,zi.x,0,-Gi.y,Gi.x,0,-us.y,us.x,0];if(!Il(t,zs,Gs,Hs,Lo))return!1;return No.crossVectors(zi,Gi),t=[No.x,No.y,No.z],Il(t,zs,Gs,Hs,Lo)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Kn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Ti=[new N,new N,new N,new N,new N,new N,new N,new N],Kn=new N,Do=new Ii,zs=new N,Gs=new N,Hs=new N,zi=new N,Gi=new N,us=new N,Rr=new N,Lo=new N,No=new N,ds=new N,Mm=[1,0,0,0,1,0,0,0,1];function Il(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){ds.fromArray(e,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=t.dot(ds),c=n.dot(ds),h=i.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var zt=new N,Uo=new Ae,wm=0;class ci extends fi{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Xc(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jd(e,this.array)}}class ma extends ci{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ga extends ci{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ct extends ci{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Tm=new Ii,Cr=new N,Dl=new N;class Ss{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Tm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Cr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(Dl)),this.expandByPoint(Cr.copy(e.center).sub(Dl));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Am=0,In=new xt,Ll=new un,Vs=new N,Mn=new Ii,Pr=new Ii,oi=new N,Fo=new N,Oo=new N;class pn extends fi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Zp(e))?ga:ma)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Ll.lookAt(e),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Ii;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Mn.setFromBufferAttribute(s),this.morphTargetsRelative)Fo.addVectors(this.boundingBox.min,Mn.min),Oo.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Fo),this.boundingBox.expandByPoint(Oo);else this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ss;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(Pr.setFromBufferAttribute(o),this.morphTargetsRelative)Fo.addVectors(Mn.min,Pr.min),Oo.addVectors(Mn.max,Pr.max),Mn.expandByPoint(Fo),Mn.expandByPoint(Oo);else Mn.expandByPoint(Pr.min),Mn.expandByPoint(Pr.max)}Mn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)oi.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(oi));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(oi.fromBufferAttribute(o,l),a)Vs.fromBufferAttribute(e,l),oi.add(Vs);i=Math.max(i,n.distanceToSquared(oi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new ci(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let x=0;x<n.count;x++)o[x]=new N,a[x]=new N;let c=new N,h=new N,f=new N,u=new Ae,g=new Ae,_=new Ae,b=new N,p=new N;function m(x,R,L){l[x]=l[R]=l[L]=1,c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,L),u.fromBufferAttribute(s,x),g.fromBufferAttribute(s,R),_.fromBufferAttribute(s,L),h.sub(c),f.sub(c),g.sub(u),_.sub(u);let D=1/(g.x*_.y-_.x*g.y);if(!isFinite(D))return;b.copy(h).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(D),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(D),o[x].add(b),o[R].add(b),o[L].add(b),a[x].add(p),a[R].add(p),a[L].add(p)}let M=this.groups;if(M.length===0)M=[{start:0,count:e.count}];for(let x=0,R=M.length;x<R;++x){let L=M[x],{start:D,count:C}=L;for(let P=D,O=Math.min(e.count,D+C);P<O;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let T=new N,S=new N,w=new N,A=new N;function d(x){w.fromBufferAttribute(i,x),A.copy(w);let R=o[x];if(T.copy(R),T.sub(w.multiplyScalar(w.dot(R))).normalize(),T.lengthSq()===0){if(Math.abs(A.x)<0.9)T.set(1,0,0);else T.set(0,1,0);T.crossVectors(A,T).normalize()}S.crossVectors(A,R);let D=S.dot(a[x])<0?-1:1;r.setXYZW(x,T.x,T.y,T.z,D)}for(let x=0,R=n.count;x<R;++x)if(l[x])d(x);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ci(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new N,s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),_=e.getX(f+1),b=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,g),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),o.add(c),a.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)oi.fromBufferAttribute(e,t),oi.normalize(),e.setXYZ(t,oi.x,oi.y,oi.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:c,normalized:h}=o,f=new l.constructor(a.length*c),u=0,g=0;for(let _=0,b=a.length;_<b;_++){if(o.isInterleavedBufferAttribute)u=a[_]*o.data.stride+o.offset;else u=a[_]*c;for(let p=0;p<c;p++)f[g++]=l[u++]}return new ci(f,c,h)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new pn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let f=l[c],u=e(f,n);a.push(u)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,f=l.length;h<f;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[a]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let f=0,u=h.length;f<u;f++)c.push(h[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Nl=new N,Em=new N,Rm=new Ye;class Dn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Nl.subVectors(n,t).cross(Em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Nl),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rm.getNormalMatrix(e),i=this.coplanarPoint(Nl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Cm=0;class Yi extends fi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new nt().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Dn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ae().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Ai=new N,Ul=new N,Bo=new N,ko=new N;class Yr{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Ul.copy(e).add(t).multiplyScalar(0.5),Bo.copy(t).sub(e).normalize(),ko.copy(this.origin).sub(Ul);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Bo),o=ko.dot(this.direction),a=-ko.dot(Bo),l=ko.lengthSq(),c=Math.abs(1-r*r),h,f,u,g;if(c>0)if(h=r*a-o,f=r*o-a,g=s*c,h>=0)if(f>=-g)if(f<=g){let _=1/c;h*=_,f*=_,u=h*(h+r*f+2*o)+f*(r*h+f+2*a)+l}else f=s,h=Math.max(0,-(r*f+o)),u=-h*h+f*(f+2*a)+l;else f=-s,h=Math.max(0,-(r*f+o)),u=-h*h+f*(f+2*a)+l;else if(f<=-g)h=Math.max(0,-(-r*s+o)),f=h>0?-s:Math.min(Math.max(-s,-a),s),u=-h*h+f*(f+2*a)+l;else if(f<=g)h=0,f=Math.min(Math.max(-s,-a),s),u=f*(f+2*a)+l;else h=Math.max(0,-(r*s+o)),f=h>0?s:Math.min(Math.max(-s,-a),s),u=-h*h+f*(f+2*a)+l;else f=r>0?-s:s,h=Math.max(0,-(r*f+o)),u=-h*h+f*(f+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Ul).addScaledVector(Bo,f);return u}intersectSphere(e,t){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),i=Ai.dot(Ai)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,t);return this.at(o,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;if(l>=0)n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l;else n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l;if(c>=0)s=(e.min.y-f.y)*c,r=(e.max.y-f.y)*c;else s=(e.max.y-f.y)*c,r=(e.min.y-f.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(e.min.z-f.z)*h,a=(e.max.z-f.z)*h;else o=(e.max.z-f.z)*h,a=(e.min.z-f.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=e.x-r.x,f=e.y-r.y,u=e.z-r.z,g=t.x-r.x,_=t.y-r.y,b=t.z-r.z,p=n.x-r.x,m=n.y-r.y,M=n.z-r.z,T=Math.abs(a),S=Math.abs(l),w=Math.abs(c),A,d,x,R,L,D,C,P,O,H,F,U;if(T>=S&&T>=w)if(x=a,D=h,O=g,U=p,a>=0)A=l,d=c,R=f,L=u,C=_,P=b,H=m,F=M;else A=c,d=l,R=u,L=f,C=b,P=_,H=M,F=m;else if(S>=w)if(x=l,D=f,O=_,U=m,l>=0)A=c,d=a,R=u,L=h,C=b,P=g,H=M,F=p;else A=a,d=c,R=h,L=u,C=g,P=b,H=p,F=M;else if(x=c,D=u,O=b,U=M,c>=0)A=a,d=l,R=h,L=f,C=g,P=_,H=p,F=m;else A=l,d=a,R=f,L=h,C=_,P=g,H=m,F=p;if(x===0)return null;let G=A/x,z=d/x,Z=1/x,ye=R-G*D,oe=L-z*D,K=C-G*O,re=P-z*O,Te=H-G*U,se=F-z*U,ce=Te*re-se*K,fe=ye*se-oe*Te,qe=K*oe-re*ye;if(i){if(ce<0||fe<0||qe<0)return null}else if((ce<0||fe<0||qe<0)&&(ce>0||fe>0||qe>0))return null;let De=ce+fe+qe;if(De===0)return null;let Ne=Z*(ce*D+fe*O+qe*U);if(De>0?Ne<0:Ne>0)return null;return this.at(Ne/De,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Di extends Yi{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Pu=new xt,fs=new Yr,zo=new Ss,Iu=new N,Go=new N,Ho=new N,Vo=new N,Du=new N,Lu=new N,Nu=new N,Wo=new Ae,Xo=new Ae,qo=new Ae,Fl=new Lt,Yo=new Lt,Uu=new N,$o=new N;class Ft extends un{constructor(e=new pn,t=new Di){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Yo.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(Fl.fromBufferAttribute(r[l],t),o)Yo.addScaledVector(Fl,h);else Yo.addScaledVector(Fl.sub(n),h)}n.add(Yo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(zo.copy(n.boundingSphere),zo.applyMatrix4(s),fs.copy(e.ray).recast(e.near),zo.containsPoint(fs.origin)===!1){if(fs.intersectSphere(zo,Iu)===null)return;if(fs.origin.distanceToSquared(Iu)>(e.far-e.near)**2)return}if(Pu.copy(s).invert(),fs.copy(e.ray).applyMatrix4(Pu),n.boundingBox!==null){if(fs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,fs)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:f,drawRange:u}=s;if(o!==null)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){let b=f[g],p=r[b.materialIndex],m=Math.max(b.start,u.start),M=Math.min(o.count,Math.min(b.start+b.count,u.start+u.count));for(let T=m,S=M;T<S;T+=3){let w=o.getX(T),A=o.getX(T+1),d=o.getX(T+2);if(i=Zo(this,p,e,n,l,c,h,w,A,d),i)i.faceIndex=Math.floor(T/3),i.face.materialIndex=b.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let b=g,p=_;b<p;b+=3){let m=o.getX(b),M=o.getX(b+1),T=o.getX(b+2);if(i=Zo(this,r,e,n,l,c,h,m,M,T),i)i.faceIndex=Math.floor(b/3),t.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){let b=f[g],p=r[b.materialIndex],m=Math.max(b.start,u.start),M=Math.min(a.count,Math.min(b.start+b.count,u.start+u.count));for(let T=m,S=M;T<S;T+=3){let w=T,A=T+1,d=T+2;if(i=Zo(this,p,e,n,l,c,h,w,A,d),i)i.faceIndex=Math.floor(T/3),i.face.materialIndex=b.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let b=g,p=_;b<p;b+=3){let m=b,M=b+1,T=b+2;if(i=Zo(this,r,e,n,l,c,h,m,M,T),i)i.faceIndex=Math.floor(b/3),t.push(i)}}}}function Pm(e,t,n,i,s,r,o,a){let l;if(t.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,t.side===0,a);if(l===null)return null;$o.copy(a),$o.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo($o);if(c<n.near||c>n.far)return null;return{distance:c,point:$o.clone(),object:e}}function Zo(e,t,n,i,s,r,o,a,l,c){e.getVertexAttribute("position",a,Go),e.getVertexAttribute("position",l,Ho),e.getVertexAttribute("position",c,Vo);let h=Pm(e,t,n,i,Go,Ho,Vo,Uu);if(h){let f=new N;if(Ei.getBarycoord(Uu,Go,Ho,Vo,f),s)e.getVertexAttribute("uv",a,Wo),e.getVertexAttribute("uv",l,Xo),e.getVertexAttribute("uv",c,qo),h.uv=new Ae().addScaledVector(Wo,f.x).addScaledVector(Xo,f.y).addScaledVector(qo,f.z);if(r)e.getVertexAttribute("uv1",a,Wo),e.getVertexAttribute("uv1",l,Xo),e.getVertexAttribute("uv1",c,qo),h.uv1=new Ae().addScaledVector(Wo,f.x).addScaledVector(Xo,f.y).addScaledVector(qo,f.z);if(o){if(e.getVertexAttribute("normal",a,Du),e.getVertexAttribute("normal",l,Lu),e.getVertexAttribute("normal",c,Nu),h.normal=new N().addScaledVector(Du,f.x).addScaledVector(Lu,f.y).addScaledVector(Nu,f.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a,b:l,c,normal:new N,materialIndex:0};Ei.getNormal(Go,Ho,Vo,u.normal),h.face=u,h.barycoord=f}return h}class _a extends Jt{constructor(e=null,t=1,n=1,i,s,r,o,a,l=1003,c=1003,h,f){super(null,r,o,a,l,c,i,s,h,f);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ia extends ci{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Ws=new xt,Fu=new xt,Jo=[],Ou=new Ii,Im=new xt,Ir=new Ft,Dr=new Ss;class xa extends Ft{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new ia(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Im)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Ii;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Ou.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(Ou)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ss;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Dr.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),e.ray.intersectsSphere(Dr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Ws),Fu.multiplyMatrices(n,Ws),Ir.matrixWorld=Fu,Ir.raycast(e,Jo);for(let r=0,o=Jo.length;r<o;r++){let a=Jo[r];a.instanceId=s,a.object=this,t.push(a)}Jo.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new ia(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new _a(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var ps=new Ss,Dm=new Ae(0.5,0.5),Ko=new N;class ms{constructor(e=new Dn,t=new Dn,n=new Dn,i=new Dn,s=new Dn,r=new Dn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],g=s[8],_=s[9],b=s[10],p=s[11],m=s[12],M=s[13],T=s[14],S=s[15];if(i[0].setComponents(l-r,u-c,p-g,S-m).normalize(),i[1].setComponents(l+r,u+c,p+g,S+m).normalize(),i[2].setComponents(l+o,u+h,p+_,S+M).normalize(),i[3].setComponents(l-o,u-h,p-_,S-M).normalize(),n)i[4].setComponents(a,f,b,T).normalize(),i[5].setComponents(l-a,u-f,p-b,S-T).normalize();else if(i[4].setComponents(l-a,u-f,p-b,S-T).normalize(),t===2000)i[5].setComponents(l+a,u+f,p+b,S+T).normalize();else if(t===2001)i[5].setComponents(a,f,b,T).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=Dm.distanceTo(e.center);return ps.radius=0.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ko.x=i.normal.x>0?e.max.x:e.min.x,Ko.y=i.normal.y>0?e.max.y:e.min.y,Ko.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Bu=new xt;class ya{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Bu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new ms;n[i].setFromProjectionMatrix(Bu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new ms;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new ya().copy(this)}}class va extends Jt{constructor(e=[],t=301,n,i,s,r,o,a,l,c){super(e,t,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ba extends Jt{constructor(e,t,n,i,s,r,o,a,l){super(e,t,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class $i extends Jt{constructor(e,t,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Sa extends $i{constructor(e,t=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,o,a,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ma extends Jt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Fn extends pn{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],f=0,u=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(h,2));function g(_,b,p,m,M,T,S,w,A,d,x){let R=T/A,L=S/d,D=T/2,C=S/2,P=w/2,O=A+1,H=d+1,F=0,U=0,G=new N;for(let z=0;z<H;z++){let Z=z*L-C;for(let ye=0;ye<O;ye++){let oe=ye*R-D;G[_]=oe*m,G[b]=Z*M,G[p]=P,l.push(G.x,G.y,G.z),G[_]=0,G[b]=0,G[p]=w>0?1:-1,c.push(G.x,G.y,G.z),h.push(ye/A),h.push(1-z/d),F+=1}}for(let z=0;z<d;z++)for(let Z=0;Z<A;Z++){let ye=f+Z+O*z,oe=f+Z+O*(z+1),K=f+(Z+1)+O*(z+1),re=f+(Z+1)+O*z;a.push(ye,oe,re),a.push(oe,K,re),U+=6}o.addGroup(u,U,x),u+=U,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class wa extends pn{constructor(e=1,t=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],o=[],a=[],l=[],c=t/2,h=Math.PI/2*e,f=t,u=2*h+f,g=n*2+s,_=i+1,b=new N,p=new N;for(let m=0;m<=g;m++){let M=0,T=0,S=0,w=0;if(m<=n){let x=m/n,R=x*Math.PI/2;T=-c-e*Math.cos(R),S=e*Math.sin(R),w=-e*Math.cos(R),M=x*h}else if(m<=n+s){let x=(m-n)/s;T=-c+x*t,S=e,w=0,M=h+x*f}else{let x=(m-n-s)/n,R=x*Math.PI/2;T=c+e*Math.sin(R),S=e*Math.cos(R),w=e*Math.sin(R),M=h+f+x*h}let A=Math.max(0,Math.min(1,M/u)),d=0;if(m===0)d=-0.5/i;else if(m===g)d=0.5/i;for(let x=0;x<=i;x++){let R=x/i,L=R*Math.PI*2,D=Math.sin(L),C=Math.cos(L);p.x=-S*C,p.y=T,p.z=S*D,o.push(p.x,p.y,p.z),b.set(-S*C,w,S*D),b.normalize(),a.push(b.x,b.y,b.z),l.push(R+d,A)}if(m>0){let x=(m-1)*_;for(let R=0;R<i;R++){let L=x+R,D=x+R+1,C=m*_+R,P=m*_+R+1;r.push(L,D,C),r.push(D,P,C)}}}this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(a,3)),this.setAttribute("uv",new Ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Zi extends pn{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],f=[],u=[],g=0,_=[],b=n/2,p=0;if(m(),r===!1){if(e>0)M(!0);if(t>0)M(!1)}this.setIndex(c),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(f,3)),this.setAttribute("uv",new Ct(u,2));function m(){let T=new N,S=new N,w=0,A=(t-e)/n;for(let d=0;d<=s;d++){let x=[],R=d/s,L=R*(t-e)+e;for(let D=0;D<=i;D++){let C=D/i,P=C*a+o,O=Math.sin(P),H=Math.cos(P);S.x=L*O,S.y=-R*n+b,S.z=L*H,h.push(S.x,S.y,S.z),T.set(O,A,H).normalize(),f.push(T.x,T.y,T.z),u.push(C,1-R),x.push(g++)}_.push(x)}for(let d=0;d<i;d++)for(let x=0;x<s;x++){let R=_[x][d],L=_[x+1][d],D=_[x+1][d+1],C=_[x][d+1];if(e>0||x!==0)c.push(R,L,C),w+=3;if(t>0||x!==s-1)c.push(L,D,C),w+=3}l.addGroup(p,w,0),p+=w}function M(T){let S=g,w=new Ae,A=new N,d=0,x=T===!0?e:t,R=T===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,b*R,0),f.push(0,R,0),u.push(0.5,0.5),g++;let L=g;for(let D=0;D<=i;D++){let P=D/i*a+o,O=Math.cos(P),H=Math.sin(P);A.x=x*H,A.y=b*R,A.z=x*O,h.push(A.x,A.y,A.z),f.push(0,R,0),w.x=O*0.5+0.5,w.y=H*0.5*R+0.5,u.push(w.x,w.y),g++}for(let D=0;D<i;D++){let C=S+D,P=L+D;if(T===!0)c.push(P,P+1,C);else c.push(P+1,P,C);d+=3}l.addGroup(p,d,T===!0?1:2),p+=d}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],f=n[i+1]-c,u=(r-c)/f;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new Ae:new N);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],s=[],r=[],o=new N,a=new xt;for(let u=0;u<=e;u++){let g=u/e;i[u]=this.getTangentAt(g,new N)}s[0]=new N,r[0]=new N;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(f<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Qe(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,g))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(Qe(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0)u=-u;for(let g=1;g<=e;g++)s[g].applyMatrix4(a.makeRotationAxis(i[g],u*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ta extends ei{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new Ae){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=a-this.aX,u=l-this.aY;a=f*c-u*h+this.aX,l=f*h+u*c+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Jc extends Ta{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Kc(){let e=0,t=0,n=0,i=0;function s(r,o,a,l){e=r,t=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,g=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,g*=h,s(o,a,u,g)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var ku=new N,zu=new N,Ol=new Kc,Bl=new Kc,kl=new Kc;class Ji extends ei{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else zu.subVectors(i[0],i[1]).add(i[0]),l=zu;let h=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else ku.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=ku;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,g=Math.pow(l.distanceToSquared(h),u),_=Math.pow(h.distanceToSquared(f),u),b=Math.pow(f.distanceToSquared(c),u);if(_<0.0001)_=1;if(g<0.0001)g=_;if(b<0.0001)b=_;Ol.initNonuniformCatmullRom(l.x,h.x,f.x,c.x,g,_,b),Bl.initNonuniformCatmullRom(l.y,h.y,f.y,c.y,g,_,b),kl.initNonuniformCatmullRom(l.z,h.z,f.z,c.z,g,_,b)}else if(this.curveType==="catmullrom")Ol.initCatmullRom(l.x,h.x,f.x,c.x,this.tension),Bl.initCatmullRom(l.y,h.y,f.y,c.y,this.tension),kl.initCatmullRom(l.z,h.z,f.z,c.z,this.tension);return n.set(Ol.calc(a),Bl.calc(a),kl.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gu(e,t,n,i,s){let r=(i-t)*0.5,o=(s-n)*0.5,a=e*e,l=e*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*e+n}function Lm(e,t){let n=1-e;return n*n*t}function Nm(e,t){return 2*(1-e)*e*t}function Um(e,t){return e*e*t}function Ur(e,t,n,i){return Lm(e,t)+Nm(e,n)+Um(e,i)}function Fm(e,t){let n=1-e;return n*n*n*t}function Om(e,t){let n=1-e;return 3*n*n*e*t}function Bm(e,t){return 3*(1-e)*e*e*t}function km(e,t){return e*e*e*t}function Fr(e,t,n,i,s){return Fm(e,t)+Om(e,n)+Bm(e,i)+km(e,s)}class jc extends ei{constructor(e=new Ae,t=new Ae,n=new Ae,i=new Ae){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ae){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Fr(e,i.x,s.x,r.x,o.x),Fr(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qc extends ei{constructor(e=new N,t=new N,n=new N,i=new N){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Fr(e,i.x,s.x,r.x,o.x),Fr(e,i.y,s.y,r.y,o.y),Fr(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class eh extends ei{constructor(e=new Ae,t=new Ae){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class th extends ei{constructor(e=new N,t=new N){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nh extends ei{constructor(e=new Ae,t=new Ae,n=new Ae){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ur(e,i.x,s.x,r.x),Ur(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Aa extends ei{constructor(e=new N,t=new N,n=new N){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ur(e,i.x,s.x,r.x),Ur(e,i.y,s.y,r.y),Ur(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ih extends ei{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Gu(o,a.x,l.x,c.x,h.x),Gu(o,a.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ae().fromArray(i))}return this}}var zm=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:Ji,CubicBezierCurve:jc,CubicBezierCurve3:Qc,EllipseCurve:Ta,LineCurve:eh,LineCurve3:th,QuadraticBezierCurve:nh,QuadraticBezierCurve3:Aa,SplineCurve:ih});class Tn extends pn{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=e/o,f=t/a,u=[],g=[],_=[],b=[];for(let p=0;p<c;p++){let m=p*f-r;for(let M=0;M<l;M++){let T=M*h-s;g.push(T,-m,0),_.push(0,0,1),b.push(M/o),b.push(1-p/a)}}for(let p=0;p<a;p++)for(let m=0;m<o;m++){let M=m+l*p,T=m+l*(p+1),S=m+1+l*(p+1),w=m+1+l*p;u.push(M,T,w),u.push(T,S,w)}this.setIndex(u),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.width,e.height,e.widthSegments,e.heightSegments)}}class An extends pn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new N,f=new N,u=[],g=[],_=[],b=[];for(let p=0;p<=n;p++){let m=[],M=p/n,T=r+M*o,S=e*Math.cos(T),w=Math.sqrt(e*e-S*S),A=0;if(p===0&&r===0)A=0.5/t;else if(p===n&&a===Math.PI)A=-0.5/t;for(let d=0;d<=t;d++){let x=d/t,R=i+x*s;h.x=-w*Math.cos(R),h.y=S,h.z=w*Math.sin(R),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),b.push(x+A,1-M),m.push(l++)}c.push(m)}for(let p=0;p<n;p++)for(let m=0;m<t;m++){let M=c[p][m+1],T=c[p][m],S=c[p+1][m],w=c[p+1][m+1];if(p!==0||r>0)u.push(M,T,w);if(p!==n-1||a<Math.PI)u.push(T,S,w)}this.setIndex(u),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Li extends pn{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],f=new N,u=new N,g=new N;for(let _=0;_<=n;_++){let b=r+_/n*o;for(let p=0;p<=i;p++){let m=p/i*s;u.x=(e+t*Math.cos(b))*Math.cos(m),u.y=(e+t*Math.cos(b))*Math.sin(m),u.z=t*Math.sin(b),l.push(u.x,u.y,u.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),g.subVectors(u,f).normalize(),c.push(g.x,g.y,g.z),h.push(p/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let b=1;b<=i;b++){let p=(i+1)*_+b-1,m=(i+1)*(_-1)+b-1,M=(i+1)*(_-1)+b,T=(i+1)*_+b;a.push(p,m,T),a.push(m,M,T)}this.setIndex(a),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Li(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Ki extends pn{constructor(e=new Aa(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new N,a=new N,l=new Ae,c=new N,h=[],f=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(f,3)),this.setAttribute("uv",new Ct(u,2));function _(){for(let M=0;M<t;M++)b(M);b(s===!1?t:0),m(),p()}function b(M){c=e.getPointAt(M/t,c);let T=r.normals[M],S=r.binormals[M];for(let w=0;w<=i;w++){let A=w/i*Math.PI*2,d=Math.sin(A),x=-Math.cos(A);a.x=x*T.x+d*S.x,a.y=x*T.y+d*S.y,a.z=x*T.z+d*S.z,a.normalize(),f.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let T=1;T<=i;T++){let S=(i+1)*(M-1)+(T-1),w=(i+1)*M+(T-1),A=(i+1)*M+T,d=(i+1)*(M-1)+T;g.push(S,w,d),g.push(w,A,d)}}function m(){for(let M=0;M<=t;M++)for(let T=0;T<=i;T++)l.x=M/t,l.y=T/i,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ki(new zm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ms(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Hu(s))if(s.isRenderTargetTexture)ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Hu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function on(e){let t={};for(let n=0;n<e.length;n++){let i=Ms(e[n]);for(let s in i)t[s]=i[s]}return t}function Hu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Gm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function sh(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return lt.workingColorSpace}var jd={clone:Ms,merge:on},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ni extends Yi{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=Gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class rh extends Ni{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ws extends Yi{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ea extends Yi{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class oh extends Yi{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ah extends Yi{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Xs(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function jo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Ts{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class lh extends Ts{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*n-t;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(i-t),_=g*g,b=_*g,p=-f*b+2*f*_-f*g,m=(1+f)*b+(-1.5-2*f)*_+(-0.5+f)*g+1,M=(-1-u)*b+(1.5+u)*_+0.5*g,T=u*b-u*_;for(let S=0;S!==o;++S)s[S]=p*r[c+S]+m*r[l+S]+M*r[a+S]+T*r[h+S];return s}}class ch extends Ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),h=1-c;for(let f=0;f!==o;++f)s[f]=r[l+f]*h+r[a+f]*c;return s}}class hh extends Ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class uh extends Ts{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let g=(n-t)/(i-t),_=1-g;for(let b=0;b!==o;++b)s[b]=r[l+b]*_+r[a+b]*g;return s}let f=o*2,u=e-1;for(let g=0;g!==o;++g){let _=r[l+g],b=r[a+g],p=u*f+g*2,m=h[p],M=h[p+1],T=e*f+g*2,S=c[T],w=c[T+1],A=Xm(n,t,m,S,i);s[g]=Qd(A,_,M,w,b)}return s}}function Qd(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Wm(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Xm(e,t,n,i,s){let r=(e-t)/(s-t);for(let o=0;o<8;o++){let a=Qd(r,t,n,i,s)-e;if(Math.abs(a)<0.0000000001)break;let l=Wm(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class On{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xs(t,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xs(e.times,Array),values:Xs(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(jo(e.settings))n.settings={inTangents:Xs(e.settings.inTangents,Array),outTangents:Xs(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uh(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(jo(this.settings))Vu(this.settings.inTangents,e),Vu(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(jo(this.settings))Wu(this.settings.inTangents,e),Wu(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Ge("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Ge("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){Ge("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){Ge("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0){if(Kp(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){Ge("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(!i){let h=o*n,f=h-n,u=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[u+g]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let h=o*n,f=r*n;for(let u=0;u!==n;++u)t[f+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,jo(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Vu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Wu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=2301;class As extends On{constructor(e,t,n){super(e,t,n)}}As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=2300;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;class dh extends On{constructor(e,t,n,i){super(e,t,n,i)}}dh.prototype.ValueTypeName="color";class fh extends On{constructor(e,t,n,i){super(e,t,n,i)}}fh.prototype.ValueTypeName="number";class ph extends Ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)dn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Ra extends On{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}}Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;class Es extends On{constructor(e,t,n){super(e,t,n)}}Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=2300;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;class mh extends On{constructor(e,t,n,i){super(e,t,n,i)}}mh.prototype.ValueTypeName="vector";var na={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;if(Xu(e))return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;if(Xu(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Xu(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}class gh{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,f=l.length;h<f;h+=2){let u=l[h],g=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var ef=new gh;class $r{constructor(e){if(this.manager=e!==void 0?e:ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}$r.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=new WeakMap;class _h extends $r{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=na.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let h=qs.get(r);if(h===void 0)h=[],qs.set(r,h);h.push({onLoad:t,onError:i})}return r}let o=Js("img");function a(){if(c(),t)t(this);let h=qs.get(this)||[];for(let f=0;f<h.length;f++){let u=h[f];if(u.onLoad)u.onLoad(this)}qs.delete(this),s.manager.itemEnd(e)}function l(h){if(c(),i)i(h);na.remove(`image:${e}`);let f=qs.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];if(g.onError)g.onError(h)}qs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){o.removeEventListener("load",a,!1),o.removeEventListener("error",l,!1)}if(o.addEventListener("load",a,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)o.crossOrigin=this.crossOrigin}return na.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class xh extends $r{constructor(e){super(e)}load(e,t,n,i){let s=new Jt,r=new _h(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){if(s.image=o,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Ca extends un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var zl=new xt,qu=new N,Yu=new N;class Pa{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(qu),Yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);t.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Qo=new N,ea=new dn,ai=new N;class Ia extends un{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Qo,ea,ai),ai.x===1&&ai.y===1&&ai.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Qo,ea,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Qo,ea,ai),ai.x===1&&ai.y===1&&ai.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Qo,ea,ai.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Hi=new N,$u=new Ae,Zu=new Ae;class sn extends Ia{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lr*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Lr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,$u,Zu),t.subVectors(Zu,$u)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lr*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class tf extends Pa{constructor(){super(new sn(90,1,0.5,500));this.isPointLightShadow=!0}}class Da extends Ca{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new tf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class La extends Ia{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class nf extends Pa{constructor(){super(new La(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Na extends Ca{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new nf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var Ys=-90,$s=1;class Zr extends un{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(Ys,$s,e,t);i.layers=this.layers,this.add(i);let s=new sn(Ys,$s,e,t);s.layers=this.layers,this.add(s);let r=new sn(Ys,$s,e,t);r.layers=this.layers,this.add(r);let o=new sn(Ys,$s,e,t);o.layers=this.layers,this.add(o);let a=new sn(Ys,$s,e,t);a.layers=this.layers,this.add(a);let l=new sn(Ys,$s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;if(e.isWebGLRenderer===!0)b=e.state.buffers.depth.getReversed();else b=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),b&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),b&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),b&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,3,i),b&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,4,i),b&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),b&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class yh extends sn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var vh="\\[\\]\\.:\\/",qm=new RegExp("["+vh+"]","g"),bh="[^"+vh+"]",Ym="[^"+vh.replace("\\.","")+"]",$m=/((?:WC+[\/:])*)/.source.replace("WC",bh),Zm=/(WCOD+)?/.source.replace("WCOD",Ym),Jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),jm=new RegExp("^"+$m+Zm+Jm+Km+"$"),Qm=["material","materials","bones","map"],ta=["__proto__","constructor","prototype"];class sf{constructor(e,t,n){let i=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class _t{constructor(e,t,n){this.path=t,this.parsedPath=n||_t.parseTrackName(t),this.node=_t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new _t(e,t,n);else return new _t.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qm,"")}static parseTrackName(e){let t=jm.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Qm.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=_t.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(ta.includes(n)||ta.includes(t.objectIndex)||ta.includes(i)||ta.includes(s)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}_t.Composite=sf;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tb=new Float32Array(1);class Jr{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(Qe(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class rf{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}class Ua extends fi{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function Sh(e,t,n,i){let s=eg(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function eg(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)ke("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Ef(){let e=null,t=!1,n=null,i=null;function s(r,o){i=e.requestAnimationFrame(s),n(r,o)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function tg(e){let t=new WeakMap;function n(l,c){let{array:h,usage:f}=l,u=h.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=e.HALF_FLOAT;else if(h instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=e.SHORT;else if(h instanceof Uint32Array)_=e.UNSIGNED_INT;else if(h instanceof Int32Array)_=e.INT;else if(h instanceof Int8Array)_=e.BYTE;else if(h instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:f,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,f);else{u.sort(s);let g=0;for(let _=1;_<u.length;_++){let b=u[g],p=u[_];if(p.start<=b.start+b.count+1)b.count=Math.max(b.count,p.start+p.count-b.start);else++g,u[g]=p}u.length=g+1;for(let _=0,b=u.length;_<b;_++){let p=u[_];e.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let f=t.get(l);if(!f||f.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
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
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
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
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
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
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mg=`#ifdef USE_IRIDESCENCE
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
#endif`,gg=`#ifdef USE_BUMPMAP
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tg=`#define PI 3.141592653589793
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
} // validated`,Ag=`vec3 transformedNormal = objectNormal;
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
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hg=`#ifdef USE_GRADIENTMAP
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
}`,Vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yg=`#ifdef USE_ANISOTROPY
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
#endif`,$g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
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
#endif`,Qg=`uniform sampler2D dfgLUT;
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
}`,e0=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m0=`#if defined( USE_MORPHCOLORS )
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
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`#ifdef USE_MORPHTARGETS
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
#endif`,x0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z0=`float getShadowMask() {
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
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,V0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n_=`uniform sampler2D t2D;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform float backgroundBlurriness;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`#include <common>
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
}`,l_=`#if DEPTH_PACKING == 3200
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
}`,c_=`#define DISTANCE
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
}`,h_=`#define DISTANCE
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`uniform float scale;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 diffuse;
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
}`,__=`#define LAMBERT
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
}`,x_=`#define LAMBERT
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
}`,y_=`#define MATCAP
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
}`,v_=`#define MATCAP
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
}`,b_=`#define NORMAL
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
}`,S_=`#define NORMAL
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
}`,M_=`#define PHONG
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
}`,w_=`#define PHONG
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
}`,T_=`#define STANDARD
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
}`,A_=`#define STANDARD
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
}`,E_=`#define TOON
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
}`,R_=`#define TOON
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
}`,C_=`uniform float size;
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
}`,P_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,D_=`uniform vec3 color;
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
}`,L_=`uniform float rotation;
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
}`,N_=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:sg,alphamap_pars_fragment:rg,alphatest_fragment:og,alphatest_pars_fragment:ag,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:hg,batching_vertex:ug,begin_vertex:dg,beginnormal_vertex:fg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:_g,clipping_planes_pars_fragment:xg,clipping_planes_pars_vertex:yg,clipping_planes_vertex:vg,color_fragment:bg,color_pars_fragment:Sg,color_pars_vertex:Mg,color_vertex:wg,common:Tg,defaultnormal_vertex:Ag,displacementmap_pars_vertex:Eg,displacementmap_vertex:Rg,emissivemap_fragment:Cg,emissivemap_pars_fragment:Pg,colorspace_fragment:Ig,colorspace_pars_fragment:Dg,envmap_fragment:Lg,envmap_common_pars_fragment:Ng,envmap_pars_fragment:Ug,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:Yg,envmap_vertex:Og,fog_vertex:Bg,fog_pars_vertex:kg,fog_fragment:zg,fog_pars_fragment:Gg,gradientmap_pars_fragment:Hg,lightmap_pars_fragment:Vg,lights_lambert_fragment:Wg,lights_lambert_pars_fragment:Xg,lights_pars_begin:qg,lights_toon_fragment:$g,lights_toon_pars_fragment:Zg,lights_phong_fragment:Jg,lights_phong_pars_fragment:Kg,lights_physical_fragment:jg,lights_physical_pars_fragment:Qg,lights_fragment_begin:e0,lights_fragment_maps:t0,lights_fragment_end:n0,lightprobes_pars_fragment:i0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:a0,map_fragment:l0,map_pars_fragment:c0,map_particle_fragment:h0,map_particle_pars_fragment:u0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:f0,morphinstance_vertex:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:_0,morphtarget_vertex:x0,normal_fragment_begin:y0,normal_fragment_maps:v0,normal_pars_fragment:b0,normal_pars_vertex:S0,normal_vertex:M0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:E0,iridescence_pars_fragment:R0,opaque_fragment:C0,packing:P0,premultiplied_alpha_fragment:I0,project_vertex:D0,dithering_fragment:L0,dithering_pars_fragment:N0,roughnessmap_fragment:U0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:O0,shadowmap_pars_vertex:B0,shadowmap_vertex:k0,shadowmask_pars_fragment:z0,skinbase_vertex:G0,skinning_pars_vertex:H0,skinning_vertex:V0,skinnormal_vertex:W0,specularmap_fragment:X0,specularmap_pars_fragment:q0,tonemapping_fragment:Y0,tonemapping_pars_fragment:$0,transmission_fragment:Z0,transmission_pars_fragment:J0,uv_pars_fragment:K0,uv_pars_vertex:j0,uv_vertex:Q0,worldpos_vertex:e_,background_vert:t_,background_frag:n_,backgroundCube_vert:i_,backgroundCube_frag:s_,cube_vert:r_,cube_frag:o_,depth_vert:a_,depth_frag:l_,distance_vert:c_,distance_frag:h_,equirect_vert:u_,equirect_frag:d_,linedashed_vert:f_,linedashed_frag:p_,meshbasic_vert:m_,meshbasic_frag:g_,meshlambert_vert:__,meshlambert_frag:x_,meshmatcap_vert:y_,meshmatcap_frag:v_,meshnormal_vert:b_,meshnormal_frag:S_,meshphong_vert:M_,meshphong_frag:w_,meshphysical_vert:T_,meshphysical_frag:A_,meshtoon_vert:E_,meshtoon_frag:R_,points_vert:C_,points_frag:P_,shadow_vert:I_,shadow_frag:D_,sprite_vert:L_,sprite_frag:N_};class ka extends Un{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new va(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fn(5,5,5),s=new Ni({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:gs});s.uniforms.tEquirect.value=t;let r=new Ft(i,s),o=t.minFilter;if(t.minFilter===nr)t.minFilter=Nn;return new Zr(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Ah{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Ft(new Fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===_s||e.mapping===Xi){if(this._cubemapMaterial===null)this._cubemapMaterial=af(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=of(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=af(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=of(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ba(e,t,n){return new ka(e,{minFilter:nr,generateMipmaps:t,type:di,colorSpace:Fc,depthBuffer:n})}function or(e,t,n){return new Ni({name:e,uniforms:t,vertexShader:it.cube_vert,fragmentShader:n,side:rn,blending:gs,depthTest:!1,depthWrite:!1})}function of(e){return or(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function af(e){return or(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var U_=256,lf=256,F_=512;class Rf{constructor(e){this._cubeMapGenerator=new Ah(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Wr(6/s),16),U_),o=Math.min(2*r,lf),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Ba(r,!1,!1),n.texture.minFilter=Nn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=O_();let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-0.5/(c*c),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===_s||e.mapping===Xi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Wr(i),lf),F_);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Ba(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function O_(){return or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Ae(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},mi={basic:{uniforms:on([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:on([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:on([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:on([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:on([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new nt(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:on([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:on([Se.points,Se.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:on([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:on([Se.common,Se.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:on([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:on([Se.sprite,Se.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:on([Se.common,Se.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:on([Se.lights,Se.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};mi.physical={uniforms:on([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Fa={r:0,b:0,g:0},B_=new xt,Cf=new Ye;Cf.set(-1,0,0,0,1,0,0,0,1);function k_(e,t,n,i,s,r){let o=new nt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,g=new WeakMap,_=null;function b(w){let A=w.isScene===!0?w.background:null;if(A&&A.isTexture){let d=A.mapping;if((d===_s||d===Xi||d===zr||d===Gr)&&w.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=p(w);else A=t.get(A)}return A}function p(w){let A=w.background,d=g.get(w);if(d===void 0)d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(w,d);let x=w.backgroundBlurriness;if(d.texture!==A||d.version!==A.pmremVersion||d.blurriness!==x){let R=A.image;if(!(R&&(A.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(_===null)_=new Rf(e);if(d.renderTarget=_.fromTexture(A,x,d.renderTarget),d.texture!==A){if(d.texture!==null)d.texture.removeEventListener("dispose",d.onTextureDispose);A.addEventListener("dispose",d.onTextureDispose),d.texture=A}d.version=A.pmremVersion,d.blurriness=x}return d.renderTarget.texture}function m(w){let A=!1,d=b(w);if(d===null)T(o,a);else if(d&&d.isColor)T(d,1),A=!0;let x=e.xr.getEnvironmentBlendMode();if(x==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(x==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||A)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function M(w,A){let d=b(A);if(d&&d.isCubeTexture){if(c===void 0)c=new Ft(new Fn(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:Ms(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B_.makeRotationFromEuler(A.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Cf);if(c.material.toneMapped=lt.getTransfer(d.colorSpace)!==Tt,h!==d||f!==d.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=d,f=d.version,u=e.toneMapping;c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)}else if(d&&d.isTexture){if(l===void 0)l=new Ft(new Tn(2,2),new Ni({name:"BackgroundMaterial",uniforms:Ms(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=lt.getTransfer(d.colorSpace)!==Tt,d.matrixAutoUpdate===!0)d.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(d.matrix),h!==d||f!==d.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=d,f=d.version,u=e.toneMapping;l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)}}function T(w,A){w.getRGB(Fa,sh(e)),n.buffers.color.setClear(Fa.r,Fa.g,Fa.b,A,r)}function S(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return o},setClearColor:function(w,A=1){o.set(w),a=A,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,T(o,a)},render:m,addToRenderList:M,dispose:S}}function z_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(D,C,P,O,H){let F=!1,U=f(D,O,P,C);if(r!==U)r=U,c(r.object);if(F=g(D,O,P,H),F)_(D,O,P,H);if(H!==null)t.update(H,e.ELEMENT_ARRAY_BUFFER);if(F||o){if(o=!1,S(D,C,P,O),H!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer)}}function l(){return e.createVertexArray()}function c(D){return e.bindVertexArray(D)}function h(D){return e.deleteVertexArray(D)}function f(D,C,P,O){let H=O.wireframe===!0,F=i[C.id];if(F===void 0)F={},i[C.id]=F;let U=D.isInstancedMesh===!0?D.id:0,G=F[U];if(G===void 0)G={},F[U]=G;let z=G[P.id];if(z===void 0)z={},G[P.id]=z;let Z=z[H];if(Z===void 0)Z=u(l()),z[H]=Z;return Z}function u(D){let C=[],P=[],O=[];for(let H=0;H<n;H++)C[H]=0,P[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:O,object:D,attributes:{},index:null}}function g(D,C,P,O){let H=r.attributes,F=C.attributes,U=0,G=P.getAttributes();for(let z in G)if(G[z].location>=0){let ye=H[z],oe=F[z];if(oe===void 0){if(z==="instanceMatrix"&&D.instanceMatrix)oe=D.instanceMatrix;if(z==="instanceColor"&&D.instanceColor)oe=D.instanceColor}if(ye===void 0)return!0;if(ye.attribute!==oe)return!0;if(oe&&ye.data!==oe.data)return!0;U++}if(r.attributesNum!==U)return!0;if(r.index!==O)return!0;return!1}function _(D,C,P,O){let H={},F=C.attributes,U=0,G=P.getAttributes();for(let z in G)if(G[z].location>=0){let ye=F[z];if(ye===void 0){if(z==="instanceMatrix"&&D.instanceMatrix)ye=D.instanceMatrix;if(z==="instanceColor"&&D.instanceColor)ye=D.instanceColor}let oe={};if(oe.attribute=ye,ye&&ye.data)oe.data=ye.data;H[z]=oe,U++}r.attributes=H,r.attributesNum=U,r.index=O}function b(){let D=r.newAttributes;for(let C=0,P=D.length;C<P;C++)D[C]=0}function p(D){m(D,0)}function m(D,C){let P=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;if(P[D]=1,O[D]===0)e.enableVertexAttribArray(D),O[D]=1;if(H[D]!==C)e.vertexAttribDivisor(D,C),H[D]=C}function M(){let D=r.newAttributes,C=r.enabledAttributes;for(let P=0,O=C.length;P<O;P++)if(C[P]!==D[P])e.disableVertexAttribArray(P),C[P]=0}function T(D,C,P,O,H,F,U){if(U===!0)e.vertexAttribIPointer(D,C,P,H,F);else e.vertexAttribPointer(D,C,P,O,H,F)}function S(D,C,P,O){b();let H=O.attributes,F=P.getAttributes(),U=C.defaultAttributeValues;for(let G in F){let z=F[G];if(z.location>=0){let Z=H[G];if(Z===void 0){if(G==="instanceMatrix"&&D.instanceMatrix)Z=D.instanceMatrix;if(G==="instanceColor"&&D.instanceColor)Z=D.instanceColor}if(Z!==void 0){let ye=Z.normalized,oe=Z.itemSize,K=t.get(Z);if(K===void 0)continue;let{buffer:re,type:Te,bytesPerElement:se}=K,ce=Te===e.INT||Te===e.UNSIGNED_INT||Z.gpuType===Ql;if(Z.isInterleavedBufferAttribute){let fe=Z.data,qe=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,De=Z.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ne=0;Ne<z.locationSize;Ne++)m(z.location+Ne,fe.meshPerAttribute);if(D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=fe.meshPerAttribute*fe.count}else for(let Ne=0;Ne<z.locationSize;Ne++)p(z.location+Ne);e.bindBuffer(e.ARRAY_BUFFER,re);for(let Ne=0;Ne<z.locationSize;Ne++)T(z.location+Ne,oe/z.locationSize,Te,ye,qe*se,(De+oe/z.locationSize*Ne)*se,ce)}else{if(Z.isInstancedBufferAttribute){for(let fe=0;fe<z.locationSize;fe++)m(z.location+fe,Z.meshPerAttribute);if(D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=Z.meshPerAttribute*Z.count}else for(let fe=0;fe<z.locationSize;fe++)p(z.location+fe);e.bindBuffer(e.ARRAY_BUFFER,re);for(let fe=0;fe<z.locationSize;fe++)T(z.location+fe,oe/z.locationSize,Te,ye,oe*se,oe/z.locationSize*fe*se,ce)}}else if(U!==void 0){let ye=U[G];if(ye!==void 0)switch(ye.length){case 2:e.vertexAttrib2fv(z.location,ye);break;case 3:e.vertexAttrib3fv(z.location,ye);break;case 4:e.vertexAttrib4fv(z.location,ye);break;default:e.vertexAttrib1fv(z.location,ye)}}}}M()}function w(){R();for(let D in i){let C=i[D];for(let P in C){let O=C[P];for(let H in O){let F=O[H];for(let U in F)h(F[U].object),delete F[U];delete O[H]}}delete i[D]}}function A(D){if(i[D.id]===void 0)return;let C=i[D.id];for(let P in C){let O=C[P];for(let H in O){let F=O[H];for(let U in F)h(F[U].object),delete F[U];delete O[H]}}delete i[D.id]}function d(D){for(let C in i){let P=i[C];for(let O in P){let H=P[O];if(H[D.id]===void 0)continue;let F=H[D.id];for(let U in F)h(F[U].object),delete F[U];delete H[D.id]}}}function x(D){for(let C in i){let P=i[C],O=D.isInstancedMesh===!0?D.id:0,H=P[O];if(H===void 0)continue;for(let F in H){let U=H[F];for(let G in U)h(U[G].object),delete U[G];delete H[F]}if(delete P[O],Object.keys(P).length===0)delete i[C]}}function R(){if(L(),o=!0,r===s)return;r=s,c(r.object)}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:L,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:p,disableUnusedAttributes:M}}function G_(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function H_(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){if(d!==Ci&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(d){let x=d===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(d!==Qn&&d!==ui&&!x&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(d){if(d==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";d="mediump"}if(d==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&f===!1;if(n.reversedDepthBuffer===!0&&f===!1)ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&f===!0)ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:S,maxSamples:w,samples:A}}function V_(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Dn,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let g=f.length!==0||u||i!==0||s;return s=u,i=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=h(f,u,0)},this.setState=function(f,u,g){let{clippingPlanes:_,clipIntersection:b,clipShadows:p}=f,m=e.get(f);if(!s||_===null||_.length===0||r&&!p)if(r)h(null);else c();else{let M=r?0:i,T=M*4,S=m.clippingState||null;l.value=S,S=h(_,u,T,g);for(let w=0;w!==T;++w)S[w]=n[w];m.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(f,u,g,_){let b=f!==null?f.length:0,p=null;if(b!==0){if(p=l.value,_!==!0||p===null){let m=g+b*4,M=u.matrixWorldInverse;if(a.getNormalMatrix(M),p===null||p.length<m)p=new Float32Array(m);for(let T=0,S=g;T!==b;++T,S+=4)o.copy(f[T]).applyMatrix4(M,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,p}}var cf=256,W_=3,X_=20,Pf=256,If=16,q_=3,Y_=new N,$_=new nt;class rr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ah(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:o=Y_}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:f,autoClearDepth:u,autoClearStencil:g}=a,_=e.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null)e.background=a.getClearColor($_);let b=new Zr(n,i,c);if(b.position.copy(o),b.update(a,e),a.autoClear=h,a.autoClearColor=f,a.autoClearDepth=u,a.autoClearStencil=g,e.background=_,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cf,Wr(e))}_fromTexture(e,t){if(e.mapping===_s||e.mapping===Xi)this._setSize(e.image.length===0?cf:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ba(e,!1,!1),n=Math.log2(e)-W_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Ba(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Z_(),this._integrationMaterial=J_();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/If);for(let r=0;r<=n;r++){let o=rr.lodToRoughness(r,n);if(r>n-q_)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let a=o>0?Math.log2(t)+0.5*Math.log2(6/(Pf*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=K_();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Z_(){return or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pf}u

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
	`)}function J_(){return or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:If}},`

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
	`)}function K_(){return or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${X_}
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
	`)}function j_(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,g=!1){if(u===null||u===void 0)return null;if(g)return o(u);return r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===zr||g===Gr)if(t.has(u)){let _=t.get(u).texture;return a(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let b=new ka(_.height);return b.fromEquirectangularTexture(e,u),t.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,_=g===zr||g===Gr,b=g===_s||g===Xi;if(_||b){let p=n.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m){if(i===null)i=new rr(e);return p=_?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture}else if(p!==void 0)return p.texture;else{let M=u.image;if(_&&M&&M.height>0||b&&M&&l(M)){if(i===null)i=new rr(e);return p=_?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",h),p.texture}else return null}}}return u}function a(u,g){if(g===zr)u.mapping=_s;else if(g===Gr)u.mapping=Xi;return u}function l(u){let g=0,_=6;for(let b=0;b<_;b++)if(u[b]!==void 0)g++;return g===_}function c(u){let g=u.target;g.removeEventListener("dispose",c);let _=t.get(g);if(_!==void 0)t.delete(g),_.dispose()}function h(u){let g=u.target;g.removeEventListener("dispose",h);let _=n.get(g);if(_!==void 0)n.delete(g),_.dispose()}function f(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:f}}function Q_(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)li("WebGLRenderer: "+i+" extension not supported.");return s}}}function ex(e,t,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((_)=>delete s[_]);function a(_){l(_.target)}function l(_){if(_.index!==null)t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let b=r.get(_);if(b)t.remove(b),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,b){if(s[b.id]!==void 0)return b;return b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),n.memory.geometries++,b}function h(_){let b=_.attributes;for(let p in b)t.update(b[p],e.ARRAY_BUFFER)}function f(_){let b=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let M=b!==null?b.count:p.count-1,S=new(p.count>=65535?ga:ma)(Math.ceil(M/3)*6,1),w=S.array;if(b!==null){let d=b.array;m=b.version;for(let x=0,R=0;x<M;x+=3){let L=d[x+0],D=d[x+1],C=d[x+2];w[R++]=L,w[R++]=D,w[R++]=D,w[R++]=C,w[R++]=C,w[R++]=L}}else{m=p.version;for(let d=0,x=0;d<M;d+=3){let R=d+0,L=d+1,D=d+2;w[x++]=R,w[x++]=L,w[x++]=L,w[x++]=D,w[x++]=D,w[x++]=R}}S.version=m;let A=r.get(_);if(A)t.remove(A);r.set(_,S)}function u(_){let b=r.get(_);if(b){let p=_.index;if(p!==null){if(b.version<p.version)f(_)}}else f(_);return r.get(_)}function g(){for(let _ in s){let b=s[_].deref();if(b!==void 0)l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function tx(e,t,n){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){e.drawElements(i,u,r,f*o),n.update(u,i,1)}function c(f,u,g){if(g===0)return;e.drawElementsInstanced(i,u,r,f*o,g),n.update(u,i,g)}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,g);let b=0;for(let p=0;p<g;p++)b+=u[p];n.update(b,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function nx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:Ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function ix(e,t,n){let i=new WeakMap,s=new Lt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let R=function(){d.dispose(),i.delete(a),a.removeEventListener("dispose",R)};if(u!==void 0)u.texture.dispose();let g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;if(g===!0)T=1;if(_===!0)T=2;if(b===!0)T=3;let S=a.attributes.position.count*T,w=1;if(S>t.maxTextureSize)w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize;let A=new Float32Array(S*w*4*f),d=new fa(A,S,w,f);d.type=ui,d.needsUpdate=!0;let x=T*4;for(let L=0;L<f;L++){let D=p[L],C=m[L],P=M[L],O=S*w*4*L;for(let H=0;H<D.count;H++){let F=H*x;if(g===!0)s.fromBufferAttribute(D,H),A[O+F+0]=s.x,A[O+F+1]=s.y,A[O+F+2]=s.z,A[O+F+3]=0;if(_===!0)s.fromBufferAttribute(C,H),A[O+F+4]=s.x,A[O+F+5]=s.y,A[O+F+6]=s.z,A[O+F+7]=0;if(b===!0)s.fromBufferAttribute(P,H),A[O+F+8]=s.x,A[O+F+9]=s.y,A[O+F+10]=s.z,A[O+F+11]=P.itemSize===4?s.w:1}}u={count:f,texture:d,size:new Ae(S,w)},i.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let g=0;for(let b=0;b<c.length;b++)g+=c[b];let _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function sx(e,t,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let g=c.skeleton;if(r.get(g)!==h)g.update(),r.set(g,h)}return u}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var rx={[ql]:"LINEAR_TONE_MAPPING",[Yl]:"REINHARD_TONE_MAPPING",[$l]:"CINEON_TONE_MAPPING",[kr]:"ACES_FILMIC_TONE_MAPPING",[Jl]:"AGX_TONE_MAPPING",[Kl]:"NEUTRAL_TONE_MAPPING",[Zl]:"CUSTOM_TONE_MAPPING"};function ox(e,t,n,i,s,r){let o=new Un(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new pn;h.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let f=new rh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ft(h,f),g=new La(-1,1,1,-1,0,1),_=null,b=null,p=!1,m,M=null,T=[],S=!1,w=performance.now();this.setSize=function(A,d){if(o.setSize(A,d),a!==null)a.setSize(A,d);if(l!==null)l.setSize(A,d);for(let x=0;x<T.length;x++){let R=T[x];if(R.setSize)R.setSize(A,d)}},this.setEffects=function(A){T=A,S=T.length>0&&T[0].isRenderPass===!0;let{width:d,height:x}=o;if(T.length>0&&a===null)a=new Un(d,x,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new Un(d,x,{type:di,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&T.some((L)=>L.needsDepthTexture===!0);if(R!==(o.depthTexture!==null)){if(R===!0&&c===null){if(c=new $i(d,x),r===!0)c.format=Pi,c.type=xs}o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R}for(let L=0;L<T.length;L++){let D=T[L];if(D.setSize)D.setSize(d,x);if(R&&D.needsDepthTexture===!0&&D.setDepthTexture)D.setDepthTexture(c)}},this.begin=function(A,d){if(p)return!1;if(A.toneMapping===hi&&T.length===0)return!1;if(M=d,d!==null){let{width:x,height:R}=d;if(o.width!==x||o.height!==R)this.setSize(x,R)}if(S===!1)A.setRenderTarget(o);return m=A.toneMapping,A.toneMapping=hi,!0},this.hasRenderPass=function(){return S},this.end=function(A){A.toneMapping=m,p=!0;let d=performance.now(),x=(d-w)/1000;w=d;let R=o,L=a;for(let D=0;D<T.length;D++){let C=T[D];if(C.enabled===!1)continue;if(C.render(A,L,R,x),C.needsSwap!==!1)R=L,L=L===a?l:a}if(_!==A.outputColorSpace||b!==A.toneMapping){if(_=A.outputColorSpace,b=A.toneMapping,f.defines={},lt.getTransfer(_)===Tt)f.defines.SRGB_TRANSFER="";let D=rx[b];if(D)f.defines[D]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,A.setRenderTarget(M),A.render(u,g),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),f.dispose()}}var Df=new Jt,Lf=new $i(1,1),Nf=new Sa(1),Uf=new fa,Ff=new Zc,Of=new va,hf=[],uf=[],df=new Float32Array(16),ff=new Float32Array(9),pf=new Float32Array(4);function ar(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=hf[s];if(r===void 0)r=new Float32Array(s),hf[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Vt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Wt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function za(e,t){let n=uf[t];if(n===void 0)n=new Int32Array(t),uf[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function ax(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function lx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Vt(n,t))return;e.uniform2fv(this.addr,t),Wt(n,t)}}function cx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Vt(n,t))return;e.uniform3fv(this.addr,t),Wt(n,t)}}function hx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Vt(n,t))return;e.uniform4fv(this.addr,t),Wt(n,t)}}function ux(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Vt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Wt(n,t)}else{if(Vt(n,i))return;pf.set(i),e.uniformMatrix2fv(this.addr,!1,pf),Wt(n,i)}}function dx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Vt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Wt(n,t)}else{if(Vt(n,i))return;ff.set(i),e.uniformMatrix3fv(this.addr,!1,ff),Wt(n,i)}}function fx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Vt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Wt(n,t)}else{if(Vt(n,i))return;df.set(i),e.uniformMatrix4fv(this.addr,!1,df),Wt(n,i)}}function px(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function mx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Vt(n,t))return;e.uniform2iv(this.addr,t),Wt(n,t)}}function gx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Vt(n,t))return;e.uniform3iv(this.addr,t),Wt(n,t)}}function _x(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Vt(n,t))return;e.uniform4iv(this.addr,t),Wt(n,t)}}function xx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function yx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Vt(n,t))return;e.uniform2uiv(this.addr,t),Wt(n,t)}}function vx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Vt(n,t))return;e.uniform3uiv(this.addr,t),Wt(n,t)}}function bx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Vt(n,t))return;e.uniform4uiv(this.addr,t),Wt(n,t)}}function Ga(e){if(e.version===0)e.compareFunction=zc,e.needsUpdate=!0;return e}function Sx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Ga(Lf);else r=Df;n.setTexture2D(t||r,s)}function Mx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Ff,s)}function wx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Ga(Nf);else r=Of;n.setTextureCube(t||r,s)}function Tx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Uf,s)}function Ax(e){switch(e){case 5126:return ax;case 35664:return lx;case 35665:return cx;case 35666:return hx;case 35674:return ux;case 35675:return dx;case 35676:return fx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return _x;case 5125:return xx;case 36294:return yx;case 36295:return vx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Tx}}function Ex(e,t){e.uniform1fv(this.addr,t)}function Rx(e,t){let n=ar(t,this.size,2);e.uniform2fv(this.addr,n)}function Cx(e,t){let n=ar(t,this.size,3);e.uniform3fv(this.addr,n)}function Px(e,t){let n=ar(t,this.size,4);e.uniform4fv(this.addr,n)}function Ix(e,t){let n=ar(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Dx(e,t){let n=ar(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Lx(e,t){let n=ar(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Nx(e,t){e.uniform1iv(this.addr,t)}function Ux(e,t){e.uniform2iv(this.addr,t)}function Fx(e,t){e.uniform3iv(this.addr,t)}function Ox(e,t){e.uniform4iv(this.addr,t)}function Bx(e,t){e.uniform1uiv(this.addr,t)}function kx(e,t){e.uniform2uiv(this.addr,t)}function zx(e,t){e.uniform3uiv(this.addr,t)}function Gx(e,t){e.uniform4uiv(this.addr,t)}function Hx(e,t,n){let i=this.cache,s=t.length,r=za(n,s);if(!Vt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);let o;if(this.type===e.SAMPLER_2D_SHADOW)o=Ga(Lf);else o=Df;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function Vx(e,t,n){let i=this.cache,s=t.length,r=za(n,s);if(!Vt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Ff,r[o])}function Wx(e,t,n){let i=this.cache,s=t.length,r=za(n,s);if(!Vt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);let o;if(this.type===e.SAMPLER_CUBE_SHADOW)o=Ga(Nf);else o=Of;for(let a=0;a!==s;++a)n.setTextureCube(t[a]||o,r[a])}function Xx(e,t,n){let i=this.cache,s=t.length,r=za(n,s);if(!Vt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||Uf,r[o])}function qx(e){switch(e){case 5126:return Ex;case 35664:return Rx;case 35665:return Cx;case 35666:return Px;case 35674:return Ix;case 35675:return Dx;case 35676:return Lx;case 5124:case 35670:return Nx;case 35667:case 35671:return Ux;case 35668:case 35672:return Fx;case 35669:case 35673:return Ox;case 5125:return Bx;case 36294:return kx;case 36295:return zx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}class Bf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ax(t.type)}}class kf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qx(t.type)}}class zf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var Mh=/(\w+)(\])?(\[|\.)?/g;function mf(e,t){e.seq.push(t),e.map[t.id]=t}function Yx(e,t,n){let i=e.name,s=i.length;Mh.lastIndex=0;while(!0){let r=Mh.exec(i),o=Mh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){mf(n,c===void 0?new Bf(a,e,t):new kf(a,e,t));break}else{let f=n.map[a];if(f===void 0)f=new zf(a),mf(n,f);n=f}}}class Qr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);Yx(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function gf(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var $x=37297,Zx=0;function Jx(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var _f=new Ye;function Kx(e){lt._getMatrix(_f,lt.workingColorSpace,e);let t=`mat3( ${_f.elements.map((n)=>n.toFixed(4))} )`;switch(lt.getTransfer(e)){case Oc:return[t,"LinearTransferOETF"];case Tt:return[t,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function xf(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Jx(e.getShaderSource(t),a)}else return r}function jx(e,t){let n=Kx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qx={[ql]:"Linear",[Yl]:"Reinhard",[$l]:"Cineon",[kr]:"ACESFilmic",[Jl]:"AgX",[Kl]:"Neutral",[Zl]:"Custom"};function ey(e,t){let n=Qx[t];if(n===void 0)return ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Oa=new N;function ty(){lt.getLuminanceCoefficients(Oa);let e=Oa.x.toFixed(4),t=Oa.y.toFixed(4),n=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function ny(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function iy(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function sy(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;if(r.type===e.FLOAT_MAT2)a=2;if(r.type===e.FLOAT_MAT3)a=3;if(r.type===e.FLOAT_MAT4)a=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function jr(e){return e!==""}function yf(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(e){return e.replace(ry,oy)}function oy(e,t){let n=it[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Th(n)}var ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(e){return e.replace(ay,ly)}function ly(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var cy={[Or]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function hy(e){return cy[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uy={[Xi]:"ENVMAP_MODE_REFRACTION"};function dy(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return uy[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fy={[Ad]:"ENVMAP_BLENDING_MULTIPLY",[Ed]:"ENVMAP_BLENDING_MIX",[Rd]:"ENVMAP_BLENDING_ADD"};function py(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return fy[e.combine]||"ENVMAP_BLENDING_NONE"}function my(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=hy(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dy(n),f=py(n),u=ny(n),g=iy(r),_=s.createProgram(),b,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(jr).join(`
`),b.length>0)b+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(jr).join(`
`),p.length>0)p+=`
`}else b=[Sf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),p=[Sf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==hi?"#define TONE_MAPPING":"",n.toneMapping!==hi?it.tonemapping_pars_fragment:"",n.toneMapping!==hi?ey("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,jx("linearToOutputTexel",n.outputColorSpace),ty(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(jr).join(`
`);if(o=Th(o),o=yf(o,n),o=vf(o,n),a=Th(a),a=yf(a,n),a=vf(a,n),o=bf(o),a=bf(a),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",n.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let M=m+b+o,T=m+p+a,S=gf(s,s.VERTEX_SHADER,M),w=gf(s,s.FRAGMENT_SHADER,T);if(s.attachShader(_,S),s.attachShader(_,w),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function A(L){if(e.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",C=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(w)||"",O=D.trim(),H=C.trim(),F=P.trim(),U=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,S,w);else{let z=xf(s,S,"vertex"),Z=xf(s,w,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+z+`
`+Z)}else if(O!=="")ke("WebGLProgram: Program Info Log:",O);else if(H===""||F==="")G=!1;if(G)L.diagnostics={runnable:U,programLog:O,vertexShader:{log:H,prefix:b},fragmentShader:{log:F,prefix:p}}}s.deleteShader(S),s.deleteShader(w),d=new Qr(s,_),x=sy(s,_)}let d;this.getUniforms=function(){if(d===void 0)A(this);return d};let x;this.getAttributes=function(){if(x===void 0)A(this);return x};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(_,$x);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Zx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=w,this}var gy=0;class Gf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Hf(e),t.set(e,n);return n}}class Hf{constructor(e){this.id=gy++,this.code=e,this.usedTimes=0}}function _y(e){return e===vs||e===ua||e===da}function xy(e,t,n,i,s,r){let o=new pa,a=new Gf,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){if(l.add(d),d===0)return"uv";return`uv${d}`}function _(d,x,R,L,D,C){let P=L.fog,O=D.geometry,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?L.environment:null,F=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,U=t.get(d.envMap||H,F),G=u[d.type],z=i.precision;if(d.precision!==null){if(z=i.getMaxPrecision(d.precision),z!==d.precision)ke("WebGLProgram.getParameters:",d.precision,"not supported, using",z,"instead.")}let Z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ye=Z!==void 0?Z.length:0,oe=0;if(O.morphAttributes.position!==void 0)oe=1;if(O.morphAttributes.normal!==void 0)oe=2;if(O.morphAttributes.color!==void 0)oe=3;let K,re,Te,se;if(G){let be=mi[G];K=be.vertexShader,re=be.fragmentShader}else{K=d.vertexShader,re=d.fragmentShader;let be=a.getVertexShaderStage(d),st=a.getFragmentShaderStage(d);a.update(d,be,st),Te=be.id,se=st.id}let ce=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),qe=D.isInstancedMesh===!0,De=D.isBatchedMesh===!0,Ne=!!d.map,Ze=!!d.matcap,tt=!!U,ot=tt&&U.isPMREMTexture===!0,Mt=!!d.aoMap,It=!!d.lightMap,Bt=!!d.bumpMap&&d.wireframe===!1,At=!!d.normalMap,Gt=!!d.displacementMap,ln=!!d.emissiveMap,cn=!!d.metalnessMap,Xn=!!d.roughnessMap,k=d.anisotropy>0,qn=d.clearcoat>0,vt=d.diffuseRoughness>0,$t=d.dispersion>0,xe=d.retroreflectivity>0,Et=d.iridescence>0,Ve=d.sheen>0,Je=d.transmission>0,jt=k&&!!d.anisotropyMap,E=qn&&!!d.clearcoatMap,y=qn&&!!d.clearcoatNormalMap,V=qn&&!!d.clearcoatRoughnessMap,ne=vt&&!!d.diffuseRoughnessMap,ee=Et&&!!d.iridescenceMap,he=Et&&!!d.iridescenceThicknessMap,pe=Ve&&!!d.sheenColorMap,J=Ve&&!!d.sheenRoughnessMap,Q=!!d.specularMap,de=!!d.specularColorMap,Ue=!!d.specularIntensityMap,I=Je&&!!d.transmissionMap,j=Je&&!!d.thicknessMap,te=!!d.gradientMap,le=!!d.alphaMap,ve=d.alphaTest>0,Me=!!d.alphaHash,Ee=!!d.extensions,ue=hi;if(d.toneMapped){if(ce===null||ce.isXRRenderTarget===!0)ue=e.toneMapping}let je=ot?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ie={shaderID:G,shaderType:d.type,shaderName:d.name,vertexShader:K,fragmentShader:re,defines:d.defines,customVertexShaderID:Te,customFragmentShaderID:se,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:z,batching:De,batchingColor:De&&D._colorsTexture!==null,instancing:qe,instancingColor:qe&&D.instanceColor!==null,instancingMorph:qe&&D.morphTexture!==null,outputColorSpace:ce===null?e.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ne,matcap:Ze,envMap:tt,envMapMode:tt&&U.mapping,envMapPMREM:ot,envMapMaxLod:ot?je.length-1:null,envMapSize:ot?je[0].width:null,aoMap:Mt,lightMap:It,bumpMap:Bt,normalMap:At,displacementMap:Gt,emissiveMap:ln,normalMapObjectSpace:At&&d.normalMapType===kd,normalMapTangentSpace:At&&d.normalMapType===Uc,packedNormalMap:At&&d.normalMapType===Uc&&_y(d.normalMap.format),metalnessMap:cn,roughnessMap:Xn,anisotropy:k,anisotropyMap:jt,clearcoat:qn,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:V,diffuseRoughness:vt,diffuseRoughnessMap:ne,dispersion:$t,retroreflection:xe,iridescence:Et,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:Ve,sheenColorMap:pe,sheenRoughnessMap:J,specularMap:Q,specularColorMap:de,specularIntensityMap:Ue,transmission:Je,transmissionMap:I,thicknessMap:j,gradientMap:te,opaque:d.transparent===!1&&d.blending===Br&&d.alphaToCoverage===!1,alphaMap:le,alphaTest:ve,alphaHash:Me,combine:d.combine,mapUv:Ne&&g(d.map.channel),aoMapUv:Mt&&g(d.aoMap.channel),lightMapUv:It&&g(d.lightMap.channel),bumpMapUv:Bt&&g(d.bumpMap.channel),normalMapUv:At&&g(d.normalMap.channel),displacementMapUv:Gt&&g(d.displacementMap.channel),emissiveMapUv:ln&&g(d.emissiveMap.channel),metalnessMapUv:cn&&g(d.metalnessMap.channel),roughnessMapUv:Xn&&g(d.roughnessMap.channel),anisotropyMapUv:jt&&g(d.anisotropyMap.channel),clearcoatMapUv:E&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:y&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(d.sheenRoughnessMap.channel),specularMapUv:Q&&g(d.specularMap.channel),specularColorMapUv:de&&g(d.specularColorMap.channel),specularIntensityMapUv:Ue&&g(d.specularIntensityMap.channel),transmissionMapUv:I&&g(d.transmissionMap.channel),thicknessMapUv:j&&g(d.thicknessMap.channel),alphaMapUv:le&&g(d.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(At||k),vertexNormals:!!O.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(Ne||le),fog:!!P,useFog:d.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||O.attributes.normal===void 0&&At===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:fe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:oe,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter((be)=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ne&&d.map.isVideoTexture===!0&&lt.getTransfer(d.map.colorSpace)===Tt,decodeVideoTextureEmissive:ln&&d.emissiveMap.isVideoTexture===!0&&lt.getTransfer(d.emissiveMap.colorSpace)===Tt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===jn,flipSided:d.side===rn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ee&&d.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&d.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function b(d){let x=[];if(d.shaderID)x.push(d.shaderID);else x.push(d.customVertexShaderID),x.push(d.customFragmentShaderID);if(d.defines!==void 0)for(let R in d.defines)x.push(R),x.push(d.defines[R]);if(d.isRawShaderMaterial===!1)p(x,d),m(x,d);return x.push(d.customProgramCacheKey),x.join()}function p(d,x){d.push(x.precision),d.push(x.outputColorSpace),d.push(x.envMapMode),d.push(x.envMapPMREM),d.push(x.envMapMaxLod),d.push(x.envMapSize),d.push(x.mapUv),d.push(x.alphaMapUv),d.push(x.lightMapUv),d.push(x.aoMapUv),d.push(x.bumpMapUv),d.push(x.normalMapUv),d.push(x.displacementMapUv),d.push(x.emissiveMapUv),d.push(x.metalnessMapUv),d.push(x.roughnessMapUv),d.push(x.anisotropyMapUv),d.push(x.clearcoatMapUv),d.push(x.clearcoatNormalMapUv),d.push(x.clearcoatRoughnessMapUv),d.push(x.diffuseRoughnessMapUv),d.push(x.iridescenceMapUv),d.push(x.iridescenceThicknessMapUv),d.push(x.sheenColorMapUv),d.push(x.sheenRoughnessMapUv),d.push(x.specularMapUv),d.push(x.specularColorMapUv),d.push(x.specularIntensityMapUv),d.push(x.transmissionMapUv),d.push(x.thicknessMapUv),d.push(x.combine),d.push(x.fogExp2),d.push(x.sizeAttenuation),d.push(x.morphTargetsCount),d.push(x.numSunLights),d.push(x.numDirLights),d.push(x.numPointLights),d.push(x.numSpotLights),d.push(x.numSpotLightMaps),d.push(x.numHemiLights),d.push(x.numRectAreaLights),d.push(x.numSunLightShadows),d.push(x.numDirLightShadows),d.push(x.numPointLightShadows),d.push(x.numSpotLightShadows),d.push(x.numSpotLightShadowsWithMaps),d.push(x.numLightProbeGrids),d.push(x.shadowMapType),d.push(x.toneMapping),d.push(x.numClippingPlanes),d.push(x.numClipIntersection),d.push(x.depthPacking)}function m(d,x){if(o.disableAll(),x.instancing)o.enable(0);if(x.instancingColor)o.enable(1);if(x.instancingMorph)o.enable(2);if(x.matcap)o.enable(3);if(x.envMap)o.enable(4);if(x.normalMapObjectSpace)o.enable(5);if(x.normalMapTangentSpace)o.enable(6);if(x.clearcoat)o.enable(7);if(x.iridescence)o.enable(8);if(x.alphaTest)o.enable(9);if(x.vertexColors)o.enable(10);if(x.vertexAlphas)o.enable(11);if(x.vertexUv1s)o.enable(12);if(x.vertexUv2s)o.enable(13);if(x.vertexUv3s)o.enable(14);if(x.vertexTangents)o.enable(15);if(x.anisotropy)o.enable(16);if(x.alphaHash)o.enable(17);if(x.batching)o.enable(18);if(x.dispersion)o.enable(19);if(x.retroreflection)o.enable(24);if(x.diffuseRoughness)o.enable(25);if(x.batchingColor)o.enable(20);if(x.gradientMap)o.enable(21);if(x.packedNormalMap)o.enable(22);if(x.vertexNormals)o.enable(23);if(d.push(o.mask),o.disableAll(),x.fog)o.enable(0);if(x.useFog)o.enable(1);if(x.flatShading)o.enable(2);if(x.logarithmicDepthBuffer)o.enable(3);if(x.reversedDepthBuffer)o.enable(4);if(x.skinning)o.enable(5);if(x.morphTargets)o.enable(6);if(x.morphNormals)o.enable(7);if(x.morphColors)o.enable(8);if(x.premultipliedAlpha)o.enable(9);if(x.shadowMapEnabled)o.enable(10);if(x.doubleSided)o.enable(11);if(x.flipSided)o.enable(12);if(x.useDepthPacking)o.enable(13);if(x.dithering)o.enable(14);if(x.transmission)o.enable(15);if(x.sheen)o.enable(16);if(x.opaque)o.enable(17);if(x.pointsUvs)o.enable(18);if(x.decodeVideoTexture)o.enable(19);if(x.decodeVideoTextureEmissive)o.enable(20);if(x.alphaToCoverage)o.enable(21);if(x.numLightProbeGrids>0)o.enable(22);if(x.hasPositionAttribute)o.enable(23);d.push(o.mask)}function M(d){let x=u[d.type],R;if(x){let L=mi[x];R=jd.clone(L.uniforms)}else R=d.uniforms;return R}function T(d,x){let R=h.get(x);if(R!==void 0)++R.usedTimes;else R=new my(e,x,d,s),c.push(R),h.set(x,R);return R}function S(d){if(--d.usedTimes===0){let x=c.indexOf(d);c[x]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function w(d){a.remove(d)}function A(){a.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:M,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:A}}function yy(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function vy(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Mf(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function wf(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u){let g=0;if(u.isInstancedMesh)g+=2;if(u.isSkinnedMesh)g+=1;return g}function a(u,g,_,b,p,m){let M=e[t];if(M===void 0)M={id:u.id,object:u,geometry:g,material:_,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:p,group:m},e[t]=M;else M.id=u.id,M.object=u,M.geometry=g,M.material=_,M.materialVariant=o(u),M.groupOrder=b,M.renderOrder=u.renderOrder,M.z=p,M.group=m;return t++,M}function l(u,g,_,b,p,m,M){if(M.reversedDepth===!0)p=-p;let T=a(u,g,_,b,p,m);if(_.transmission>0)i.push(T);else if(_.transparent===!0)s.push(T);else n.push(T)}function c(u,g,_,b,p,m){let M=a(u,g,_,b,p,m);if(_.transmission>0)i.unshift(M);else if(_.transparent===!0)s.unshift(M);else n.unshift(M)}function h(u,g){if(n.length>1)n.sort(u||vy);if(i.length>1)i.sort(g||Mf);if(s.length>1)s.sort(g||Mf)}function f(){for(let u=t,g=e.length;u<g;u++){let _=e[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function by(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new wf,e.set(i,[o]);else if(s>=r.length)o=new wf,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Sy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new N,color:new nt};break;case"SpotLight":n={position:new N,direction:new N,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new nt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":n={color:new nt,position:new N,halfWidth:new N,halfHeight:new N};break}return e[t.id]=n,n}}}function My(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var wy=0;function Ty(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Ay(e){let t=new Sy,n=My(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new xt,o=new xt;function a(c){let h=0,f=0,u=0,g=0,_=0,b=0,p=0,m=0,M=0,T=0,S=0,w=0,A=0,d=0,x=0,R=0;c.sort(Ty);for(let D=0,C=c.length;D<C;D++){let P=c[D],{color:O,intensity:H,distance:F}=P,U=null;if(P.shadow&&P.shadow.map)if(P.shadow.map.texture.format===vs)U=P.shadow.map.texture;else U=P.shadow.map.depthTexture||P.shadow.map.texture;if(P.isAmbientLight)h+=O.r*H,f+=O.g*H,u+=O.b*H;else if(P.isSunLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,Z=n.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[_]=Z,i.sunShadowMap[_]=U;let ye=z.getViewportCount();for(let oe=0;oe<ye;oe++)i.sunShadowMatrix[b+oe]=z.getMatrix(oe),i.sunShadowCascade[b+oe]=z._cascadeData[oe];b+=ye,_++}i.sun[g]=G,g++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,Z=n.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=G,p++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(O).multiplyScalar(H),G.distance=F,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[M]=G;let z=P.shadow;if(P.map){if(i.spotLightMap[x]=P.map,x++,z.updateMatrices(P),P.castShadow)R++}if(i.spotLightMatrix[M]=z.matrix,P.castShadow){let Z=n.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,i.spotShadow[M]=Z,i.spotShadowMap[M]=U,d++}M++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(O).multiplyScalar(H),G.halfWidth.set(P.width*0.5,0,0),G.halfHeight.set(0,P.height*0.5,0),i.rectArea[T]=G,T++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let z=P.shadow,Z=n.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,Z.shadowCameraNear=z.camera.near,Z.shadowCameraFar=z.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=P.shadow.matrix,A++}i.point[m]=G,m++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(H),G.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[S]=G,S++}}if(T>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2;else i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let L=i.hash;if(L.sunLength!==g||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==M||L.rectAreaLength!==T||L.hemiLength!==S||L.numSunShadows!==_||L.numDirectionalShadows!==w||L.numPointShadows!==A||L.numSpotShadows!==d||L.numSpotMaps!==x)i.sun.length=g,i.directional.length=p,i.spot.length=M,i.rectArea.length=T,i.point.length=m,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+x-R,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=R,L.sunLength=g,L.directionalLength=p,L.pointLength=m,L.spotLength=M,L.rectAreaLength=T,L.hemiLength=S,L.numSunShadows=_,L.numDirectionalShadows=w,L.numPointShadows=A,L.numSpotShadows=d,L.numSpotMaps=x,i.version=wy++}function l(c,h){let f=0,u=0,g=0,_=0,b=0,p=0,m=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let S=c[M];if(S.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(S.isSpotLight){let w=i.spot[_];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),_++}else if(S.isRectAreaLight){let w=i.rectArea[b];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(S.width*0.5,0,0),w.halfHeight.set(0,S.height*0.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),b++}else if(S.isPointLight){let w=i.point[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),g++}else if(S.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Tf(e){let t=new Ay(e),n=[],i=[],s=[];function r(f){h.camera=f,n.length=0,i.length=0,s.length=0}function o(f){if(f.isLightProbeGrid)s.push(f);else n.push(f)}function a(f){i.push(f)}function l(){t.setup(n),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(n,f)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ey(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;if(o===void 0)a=new Tf(e),t.set(s,[a]);else if(r>=o.length)a=new Tf(e),o.push(a);else a=o[r];return a}function i(){t=new WeakMap}return{get:n,dispose:i}}var Ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cy=`uniform sampler2D shadow_pass;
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
}`,Py=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Iy=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Af=new xt,Kr=new N,wh=new N;function Dy(e,t,n){let i=new ms,s=new Ae,r=new Ae,o=new Lt,a=new oh,l=new ah,c={},h=n.maxTextureSize,f={[er]:rn,[rn]:er,[jn]:jn},u=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Ry,fragmentShader:Cy}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new pn;_.setAttribute("position",new ci(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let b=new Ft(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let m=this.type;this.render=function(A,d,x){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(A.length===0)return;if(this.type===sa)ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or;let R=e.getRenderTarget(),L=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),C=e.state;if(C.setBlending(gs),C.buffers.depth.getReversed()===!0)C.buffers.color.setClear(0,0,0,0);else C.buffers.color.setClear(1,1,1,1);C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=m!==this.type;if(P)d.traverse(function(O){if(O.material)if(Array.isArray(O.material))O.material.forEach((H)=>H.needsUpdate=!0);else O.material.needsUpdate=!0});for(let O=0,H=A.length;O<H;O++){let F=A[O],U=F.shadow;if(U===void 0){ke("WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let G=U.getFrameExtents();if(s.multiply(G),r.copy(U.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/G.x),s.x=r.x*G.x,U.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/G.y),s.y=r.y*G.y,U.mapSize.y=r.y}let z=e.state.buffers.depth.getReversed();if(U.camera._reversedDepth=z,U.map===null||P===!0){if(U.map!==null){if(U.map.depthTexture!==null)U.map.depthTexture.dispose(),U.map.depthTexture=null;U.map.dispose()}if(this.type===Qs){if(F.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Un(s.x,s.y,{format:vs,type:di,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),U.map.texture.name=F.name+".shadowMap",U.map.depthTexture=new $i(s.x,s.y,ui),U.map.depthTexture.name=F.name+".shadowMapDepth",U.map.depthTexture.format=ys,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=wn,U.map.depthTexture.magFilter=wn}else{if(F.isPointLight)U.map=new ka(s.x),U.map.depthTexture=new Sa(s.x,qi);else U.map=new Un(s.x,s.y),U.map.depthTexture=new $i(s.x,s.y,qi);if(U.map.depthTexture.name=F.name+".shadowMap",U.map.depthTexture.format=ys,this.type===Or)U.map.depthTexture.compareFunction=z?kc:Bc,U.map.depthTexture.minFilter=Nn,U.map.depthTexture.magFilter=Nn;else U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=wn,U.map.depthTexture.magFilter=wn}U.camera.updateProjectionMatrix()}if(U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y))U.map.setSize(s.x,s.y);let Z=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();if(F.isPointLight!==!0)U.updateMatrices(F,x);let ye=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:x.layers;for(let oe=0;oe<Z;oe++){let K=U.getCamera(oe);if(F.isPointLight){let{camera:re,matrix:Te}=U,se=F.distance||re.far;if(se!==re.far)re.far=se,re.updateProjectionMatrix();Kr.setFromMatrixPosition(F.matrixWorld),re.position.copy(Kr),wh.copy(re.position),wh.add(Py[oe]),re.up.copy(Iy[oe]),re.lookAt(wh),re.updateMatrixWorld(),Te.makeTranslation(-Kr.x,-Kr.y,-Kr.z),Af.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Af,re.coordinateSystem,re.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)e.setRenderTarget(U.map,oe),e.clear();else{if(oe===0)e.setRenderTarget(U.map),e.clear();let re=U.getViewport(oe);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),C.viewport(o)}i=U.getFrustum(oe),S(d,x,K,F,ye,this.type)}if(U.isPointLightShadow!==!0&&this.type===Qs)M(U,x);U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,e.setRenderTarget(R,L,D)};function M(A,d){let x=t.update(b);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Un(s.x,s.y,{format:vs,type:di});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(d,null,x,u,b,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(d,null,x,g,b,null)}function T(A,d,x,R){let L=null,D=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)L=D;else if(L=x.isPointLight===!0?l:a,e.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let C=L.uuid,P=d.uuid,O=c[C];if(O===void 0)O={},c[C]=O;let H=O[P];if(H===void 0)H=L.clone(),O[P]=H,d.addEventListener("dispose",w);L=H}if(L.visible=d.visible,L.wireframe=d.wireframe,R===Qs)L.side=d.shadowSide!==null?d.shadowSide:d.side;else L.side=d.shadowSide!==null?d.shadowSide:f[d.side];if(L.alphaMap=d.alphaMap,L.alphaTest=d.alphaToCoverage===!0?0.5:d.alphaTest,L.map=d.map,L.clipShadows=d.clipShadows,L.clippingPlanes=d.clippingPlanes,L.clipIntersection=d.clipIntersection,L.displacementMap=d.displacementMap,L.displacementScale=d.displacementScale,L.displacementBias=d.displacementBias,L.wireframeLinewidth=d.wireframeLinewidth,L.linewidth=d.linewidth,x.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let C=e.properties.get(L);C.light=x}return L}function S(A,d,x,R,L,D){if(A.visible===!1)return;if(A.layers.test(L)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&D===Qs)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);let O=t.update(A),H=A.material;if(Array.isArray(H)){let F=O.groups;for(let U=0,G=F.length;U<G;U++){let z=F[U],Z=H[z.materialIndex];if(Z&&Z.visible){let ye=T(A,Z,R,D);A.onBeforeShadow(e,A,d,x,O,ye,z),e.renderBufferDirect(x,null,O,ye,A,z),A.onAfterShadow(e,A,d,x,O,ye,z)}}}else if(H.visible){let F=T(A,H,R,D);A.onBeforeShadow(e,A,d,x,O,F,null),e.renderBufferDirect(x,null,O,F,A,null),A.onAfterShadow(e,A,d,x,O,F,null)}}}let P=A.children;for(let O=0,H=P.length;O<H;O++)S(P[O],d,x,R,L,D)}function w(A){A.target.removeEventListener("dispose",w);for(let x in c){let R=c[x],L=A.target.uuid;if(L in R)R[L].dispose(),delete R[L]}}}function Ly(e,t){function n(){let I=!1,j=new Lt,te=null,le=new Lt(0,0,0,0);return{setMask:function(ve){if(te!==ve&&!I)e.colorMask(ve,ve,ve,ve),te=ve},setLocked:function(ve){I=ve},setClear:function(ve,Me,Ee,ue,je){if(je===!0)ve*=ue,Me*=ue,Ee*=ue;if(j.set(ve,Me,Ee,ue),le.equals(j)===!1)e.clearColor(ve,Me,Ee,ue),le.copy(j)},reset:function(){I=!1,te=null,le.set(-1,0,0,0)}}}function i(){let I=!1,j=!1,te=null,le=null,ve=null;return{setReversed:function(Me){if(j!==Me){let Ee=t.get("EXT_clip_control");if(Me)Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT);else Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT);j=Me;let ue=ve;ve=null,this.setClear(ue)}},getReversed:function(){return j},setTest:function(Me){if(Me)fe(e.DEPTH_TEST);else qe(e.DEPTH_TEST)},setMask:function(Me){if(te!==Me&&!I)e.depthMask(Me),te=Me},setFunc:function(Me){if(j)Me=$d[Me];if(le!==Me){switch(Me){case yd:e.depthFunc(e.NEVER);break;case vd:e.depthFunc(e.ALWAYS);break;case bd:e.depthFunc(e.LESS);break;case Xl:e.depthFunc(e.LEQUAL);break;case Sd:e.depthFunc(e.EQUAL);break;case Md:e.depthFunc(e.GEQUAL);break;case wd:e.depthFunc(e.GREATER);break;case Td:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=Me}},setLocked:function(Me){I=Me},setClear:function(Me){if(ve!==Me){if(ve=Me,j)Me=1-Me;e.clearDepth(Me)}},reset:function(){I=!1,te=null,le=null,ve=null,j=!1}}}function s(){let I=!1,j=null,te=null,le=null,ve=null,Me=null,Ee=null,ue=null,je=null;return{setTest:function(Ie){if(!I)if(Ie)fe(e.STENCIL_TEST);else qe(e.STENCIL_TEST)},setMask:function(Ie){if(j!==Ie&&!I)e.stencilMask(Ie),j=Ie},setFunc:function(Ie,be,st){if(te!==Ie||le!==be||ve!==st)e.stencilFunc(Ie,be,st),te=Ie,le=be,ve=st},setOp:function(Ie,be,st){if(Me!==Ie||Ee!==be||ue!==st)e.stencilOp(Ie,be,st),Me=Ie,Ee=be,ue=st},setLocked:function(Ie){I=Ie},setClear:function(Ie){if(je!==Ie)e.clearStencil(Ie),je=Ie},reset:function(){I=!1,j=null,te=null,le=null,ve=null,Me=null,Ee=null,ue=null,je=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},g=new WeakMap,_=[],b=null,p=!1,m=null,M=null,T=null,S=null,w=null,A=null,d=null,x=new nt(0,0,0),R=0,L=!1,D=null,C=null,P=null,O=null,H=null,F=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,z=e.getParameter(e.VERSION);if(z.indexOf("WebGL")!==-1)G=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=G>=1;else if(z.indexOf("OpenGL ES")!==-1)G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=G>=2;let Z=null,ye={},oe=e.getParameter(e.SCISSOR_BOX),K=e.getParameter(e.VIEWPORT),re=new Lt().fromArray(oe),Te=new Lt().fromArray(K);function se(I,j,te,le){let ve=new Uint8Array(4),Me=e.createTexture();e.bindTexture(I,Me),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ee=0;Ee<te;Ee++)if(I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)e.texImage3D(j,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,ve);else e.texImage2D(j+Ee,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ve);return Me}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(e.DEPTH_TEST),o.setFunc(Xl),At(!1),Gt(Gl),fe(e.CULL_FACE),It(gs);function fe(I){if(h[I]!==!0)e.enable(I),h[I]=!0}function qe(I){if(h[I]!==!1)e.disable(I),h[I]=!1}function De(I,j){if(I===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===j&&u[e.READ_FRAMEBUFFER]===j)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,j),u[e.DRAW_FRAMEBUFFER]=j,u[e.READ_FRAMEBUFFER]=j,!0}if(u[I]===j)return!1;return e.bindFramebuffer(I,j),u[I]=j,!0}function Ne(I){if(I===e.FRAMEBUFFER)I=e.DRAW_FRAMEBUFFER;return u[I]||null}function Ze(I,j){let te=_,le=!1;if(I){if(te=g.get(j),te===void 0)te=[],g.set(j,te);let ve=I.textures;if(te.length!==ve.length||te[0]!==e.COLOR_ATTACHMENT0){for(let Me=0,Ee=ve.length;Me<Ee;Me++)te[Me]=e.COLOR_ATTACHMENT0+Me;te.length=ve.length,le=!0}}else if(te[0]!==e.BACK)te[0]=e.BACK,le=!0;if(le)e.drawBuffers(te)}function tt(I){if(b!==I)return e.useProgram(I),b=I,!0;return!1}let ot={[tr]:e.FUNC_ADD,[ed]:e.FUNC_SUBTRACT,[td]:e.FUNC_REVERSE_SUBTRACT};ot[nd]=e.MIN,ot[id]=e.MAX;let Mt={[sd]:e.ZERO,[rd]:e.ONE,[od]:e.SRC_COLOR,[ld]:e.SRC_ALPHA,[pd]:e.SRC_ALPHA_SATURATE,[dd]:e.DST_COLOR,[hd]:e.DST_ALPHA,[ad]:e.ONE_MINUS_SRC_COLOR,[cd]:e.ONE_MINUS_SRC_ALPHA,[fd]:e.ONE_MINUS_DST_COLOR,[ud]:e.ONE_MINUS_DST_ALPHA,[md]:e.CONSTANT_COLOR,[gd]:e.ONE_MINUS_CONSTANT_COLOR,[_d]:e.CONSTANT_ALPHA,[xd]:e.ONE_MINUS_CONSTANT_ALPHA};function It(I,j,te,le,ve,Me,Ee,ue,je,Ie){if(I===gs){if(p===!0)qe(e.BLEND),p=!1;return}if(p===!1)fe(e.BLEND),p=!0;if(I!==Qu){if(I!==m||Ie!==L){if(M!==tr||w!==tr)e.blendEquation(e.FUNC_ADD),M=tr,w=tr;if(Ie)switch(I){case Br:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Hl:e.blendFunc(e.ONE,e.ONE);break;case Vl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Wl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ge("WebGLState: Invalid blending: ",I);break}else switch(I){case Br:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Hl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Vl:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",I);break}T=null,S=null,A=null,d=null,x.set(0,0,0),R=0,m=I,L=Ie}return}if(ve=ve||j,Me=Me||te,Ee=Ee||le,j!==M||ve!==w)e.blendEquationSeparate(ot[j],ot[ve]),M=j,w=ve;if(te!==T||le!==S||Me!==A||Ee!==d)e.blendFuncSeparate(Mt[te],Mt[le],Mt[Me],Mt[Ee]),T=te,S=le,A=Me,d=Ee;if(ue.equals(x)===!1||je!==R)e.blendColor(ue.r,ue.g,ue.b,je),x.copy(ue),R=je;m=I,L=!1}function Bt(I,j){I.side===jn?qe(e.CULL_FACE):fe(e.CULL_FACE);let te=I.side===rn;if(j)te=!te;At(te),I.blending===Br&&I.transparent===!1?It(gs):It(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let le=I.stencilWrite;if(a.setTest(le),le)a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass);cn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?fe(e.SAMPLE_ALPHA_TO_COVERAGE):qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function At(I){if(D!==I){if(I)e.frontFace(e.CW);else e.frontFace(e.CCW);D=I}}function Gt(I){if(I!==Ku){if(fe(e.CULL_FACE),I!==C)if(I===Gl)e.cullFace(e.BACK);else if(I===ju)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else qe(e.CULL_FACE);C=I}function ln(I){if(I!==P){if(U)e.lineWidth(I);P=I}}function cn(I,j,te){if(I){if(fe(e.POLYGON_OFFSET_FILL),O!==j||H!==te){if(O=j,H=te,o.getReversed())j=-j,te=-te;e.polygonOffset(j,te)}}else qe(e.POLYGON_OFFSET_FILL)}function Xn(I){if(I)fe(e.SCISSOR_TEST);else qe(e.SCISSOR_TEST)}function k(I){if(I===void 0)I=e.TEXTURE0+F-1;if(Z!==I)e.activeTexture(I),Z=I}function qn(I,j,te){if(te===void 0)if(Z===null)te=e.TEXTURE0+F-1;else te=Z;let le=ye[te];if(le===void 0)le={type:void 0,texture:void 0},ye[te]=le;if(le.type!==I||le.texture!==j){if(Z!==te)e.activeTexture(te),Z=te;e.bindTexture(I,j||ce[I]),le.type=I,le.texture=j}}function vt(){let I=ye[Z];if(I!==void 0&&I.type!==void 0)e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0}function $t(){try{e.compressedTexImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function Et(){try{e.texSubImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function Ve(){try{e.texSubImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function Je(){try{e.compressedTexSubImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function jt(){try{e.compressedTexSubImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function E(){try{e.texStorage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function y(){try{e.texStorage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function V(){try{e.texImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function ne(){try{e.texImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function ee(I){if(f[I]!==void 0)return f[I];else return e.getParameter(I)}function he(I,j){if(f[I]!==j)e.pixelStorei(I,j),f[I]=j}function pe(I){if(re.equals(I)===!1)e.scissor(I.x,I.y,I.z,I.w),re.copy(I)}function J(I){if(Te.equals(I)===!1)e.viewport(I.x,I.y,I.z,I.w),Te.copy(I)}function Q(I,j){let te=c.get(j);if(te===void 0)te=new WeakMap,c.set(j,te);let le=te.get(I);if(le===void 0)le=e.getUniformBlockIndex(j,I.name),e.uniformBlockBinding(j,le,le),te.set(I,le)}function de(I,j,te){let ve=c.get(j).get(I);if(l[ve]!==te)e.bindBufferBase(e.UNIFORM_BUFFER,ve,te),l[ve]=te}function Ue(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,ye={},u={},l={},g=new WeakMap,_=[],b=null,p=!1,m=null,M=null,T=null,S=null,w=null,A=null,d=null,x=new nt(0,0,0),R=0,L=!1,D=null,C=null,P=null,O=null,H=null,re.set(0,0,e.canvas.width,e.canvas.height),Te.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:qe,bindFramebuffer:De,getBoundFramebuffer:Ne,drawBuffers:Ze,useProgram:tt,setBlending:It,setMaterial:Bt,setFlipSided:At,setCullFace:Gt,setLineWidth:ln,setPolygonOffset:cn,setScissorTest:Xn,activeTexture:k,bindTexture:qn,unbindTexture:vt,compressedTexImage2D:$t,compressedTexImage3D:xe,texImage2D:V,texImage3D:ne,pixelStorei:he,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:de,texStorage2D:E,texStorage3D:y,texSubImage2D:Et,texSubImage3D:Ve,compressedTexSubImage2D:Je,compressedTexSubImage3D:jt,scissor:pe,viewport:J,reset:Ue}}function Ny(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap,f=new Set,u,g=new WeakMap,_=new Set,b=new FinalizationRegistry((E)=>_.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function m(E,y){return p?new OffscreenCanvas(E,y):Js("canvas")}function M(E,y,V){let ne=1,ee=jt(E);if(ee.width>V||ee.height>V)ne=V/Math.max(ee.width,ee.height);if(ne<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let he=Math.floor(ne*ee.width),pe=Math.floor(ne*ee.height);if(u===void 0)u=m(he,pe);let J=y?m(he,pe):u;return J.width=he,J.height=pe,J.getContext("2d").drawImage(E,0,0,he,pe),ke("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+pe+")."),J}else{if("data"in E)ke("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+").");return E}return E}function T(E){if(E.type===ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return E.generateMipmaps}function S(E){e.generateMipmap(E)}function w(E){if(E.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(E.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function A(E,y,V,ne,ee,he=!1){if(E!==null){if(e[E]!==void 0)return e[E];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let pe;if(ne){if(pe=t.get("EXT_texture_norm16"),!pe)ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let J=y;if(y===e.RED){if(V===e.FLOAT)J=e.R32F;if(V===e.HALF_FLOAT)J=e.R16F;if(V===e.UNSIGNED_BYTE)J=e.R8;if(V===e.UNSIGNED_SHORT&&pe)J=pe.R16_EXT;if(V===e.SHORT&&pe)J=pe.R16_SNORM_EXT}if(y===e.RED_INTEGER){if(V===e.UNSIGNED_BYTE)J=e.R8UI;if(V===e.UNSIGNED_SHORT)J=e.R16UI;if(V===e.UNSIGNED_INT)J=e.R32UI;if(V===e.BYTE)J=e.R8I;if(V===e.SHORT)J=e.R16I;if(V===e.INT)J=e.R32I}if(y===e.RG){if(V===e.FLOAT)J=e.RG32F;if(V===e.HALF_FLOAT)J=e.RG16F;if(V===e.UNSIGNED_BYTE)J=e.RG8;if(V===e.UNSIGNED_SHORT&&pe)J=pe.RG16_EXT;if(V===e.SHORT&&pe)J=pe.RG16_SNORM_EXT}if(y===e.RG_INTEGER){if(V===e.UNSIGNED_BYTE)J=e.RG8UI;if(V===e.UNSIGNED_SHORT)J=e.RG16UI;if(V===e.UNSIGNED_INT)J=e.RG32UI;if(V===e.BYTE)J=e.RG8I;if(V===e.SHORT)J=e.RG16I;if(V===e.INT)J=e.RG32I}if(y===e.RGB_INTEGER){if(V===e.UNSIGNED_BYTE)J=e.RGB8UI;if(V===e.UNSIGNED_SHORT)J=e.RGB16UI;if(V===e.UNSIGNED_INT)J=e.RGB32UI;if(V===e.BYTE)J=e.RGB8I;if(V===e.SHORT)J=e.RGB16I;if(V===e.INT)J=e.RGB32I}if(y===e.RGBA_INTEGER){if(V===e.UNSIGNED_BYTE)J=e.RGBA8UI;if(V===e.UNSIGNED_SHORT)J=e.RGBA16UI;if(V===e.UNSIGNED_INT)J=e.RGBA32UI;if(V===e.BYTE)J=e.RGBA8I;if(V===e.SHORT)J=e.RGBA16I;if(V===e.INT)J=e.RGBA32I}if(y===e.RGB){if(V===e.UNSIGNED_SHORT&&pe)J=pe.RGB16_EXT;if(V===e.SHORT&&pe)J=pe.RGB16_SNORM_EXT;if(V===e.UNSIGNED_INT_5_9_9_9_REV)J=e.RGB9_E5;if(V===e.UNSIGNED_INT_10F_11F_11F_REV)J=e.R11F_G11F_B10F}if(y===e.RGBA){let Q=he?Oc:lt.getTransfer(ee);if(V===e.FLOAT)J=e.RGBA32F;if(V===e.HALF_FLOAT)J=e.RGBA16F;if(V===e.UNSIGNED_BYTE)J=Q===Tt?e.SRGB8_ALPHA8:e.RGBA8;if(V===e.UNSIGNED_SHORT&&pe)J=pe.RGBA16_EXT;if(V===e.SHORT&&pe)J=pe.RGBA16_SNORM_EXT;if(V===e.UNSIGNED_SHORT_4_4_4_4)J=e.RGBA4;if(V===e.UNSIGNED_SHORT_5_5_5_1)J=e.RGB5_A1}if(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)t.get("EXT_color_buffer_float");return J}function d(E,y){let V;if(E){if(y===null||y===qi||y===xs)V=e.DEPTH24_STENCIL8;else if(y===ui)V=e.DEPTH32F_STENCIL8;else if(y===Hr)V=e.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(y===null||y===qi||y===xs)V=e.DEPTH_COMPONENT24;else if(y===ui)V=e.DEPTH_COMPONENT32F;else if(y===Hr)V=e.DEPTH_COMPONENT16;return V}function x(E,y){if(T(E)===!0||E.isFramebufferTexture&&E.minFilter!==wn&&E.minFilter!==Nn)return Math.log2(Math.max(y.width,y.height))+1;else if(E.mipmaps.length>0)return E.mipmaps.length;else if(E.isCompressedTexture&&Array.isArray(E.image))return y.mipmaps.length;else return 1}function R(E){let y=new WeakRef(E);i.get(E).__ref=y,_.add(y),b.register(E,y,y)}function L(E){let y=i.get(E).__ref;if(y===void 0)return;_.delete(y),b.unregister(y)}function D(E){P(E.target)}function C(E){O(E.target)}function P(E){if(E.removeEventListener("dispose",D),L(E),F(E),E.isVideoTexture)h.delete(E);if(E.isHTMLTexture)f.delete(E)}function O(E){E.removeEventListener("dispose",C),L(E),G(E)}function H(){for(let E of _){let y=E.deref();if(y===void 0)continue;if(y.isRenderTarget===!0)O(y);else P(y)}_.clear(),f.clear()}function F(E){let y=i.get(E);if(y.__webglInit===void 0)return;let V=E.source,ne=g.get(V);if(ne){let ee=ne[y.__cacheKey];if(ee.usedTimes--,ee.usedTimes===0)U(E);if(Object.keys(ne).length===0)g.delete(V)}i.remove(E)}function U(E){let y=i.get(E);e.deleteTexture(y.__webglTexture);let V=E.source,ne=g.get(V);delete ne[y.__cacheKey],o.memory.textures--}function G(E){let y=i.get(E);if(y.__depthDisposeCallback)y.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E)P(V);if(E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let he=0;he<y.__webglFramebuffer[ee].length;he++)e.deleteFramebuffer(y.__webglFramebuffer[ee][he]);else e.deleteFramebuffer(y.__webglFramebuffer[ee]);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)e.deleteFramebuffer(y.__webglFramebuffer[ee]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer);if(y.__webglMultisampledFramebuffer)e.deleteFramebuffer(y.__webglMultisampledFramebuffer);if(y.__webglColorRenderbuffer){for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)if(y.__webglColorRenderbuffer[ee])e.deleteRenderbuffer(y.__webglColorRenderbuffer[ee])}if(y.__webglDepthRenderbuffer)e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ne=E.textures;for(let ee=0,he=ne.length;ee<he;ee++){let pe=i.get(ne[ee]);if(pe.__webglTexture)e.deleteTexture(pe.__webglTexture),o.memory.textures--;i.remove(ne[ee])}i.remove(E)}let z=0;function Z(){z=0}function ye(){return z}function oe(E){z=E}function K(){let E=z;if(E>=s.maxTextures)ke("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures);return z+=1,E}function re(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function Te(E,y){let V=i.get(E);if(E.isVideoTexture)Ve(E);if(E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let ne=E.image;if(ne===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{It(V,E,y);return}}else if(E.isExternalTexture)V.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+y)}function se(E,y){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){It(V,E,y);return}else if(E.isExternalTexture)V.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+y)}function ce(E,y){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){It(V,E,y);return}n.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+y)}function fe(E,y){let V=i.get(E);if(E.version>0&&V.__version!==E.version){Bt(V,E,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+y)}let qe={[Cd]:e.REPEAT,[ra]:e.CLAMP_TO_EDGE,[Pd]:e.MIRRORED_REPEAT},De={[wn]:e.NEAREST,[oa]:e.NEAREST_MIPMAP_NEAREST,[jl]:e.NEAREST_MIPMAP_LINEAR,[Nn]:e.LINEAR,[Id]:e.LINEAR_MIPMAP_NEAREST,[nr]:e.LINEAR_MIPMAP_LINEAR},Ne={[zd]:e.NEVER,[zc]:e.ALWAYS,[Gd]:e.LESS,[Bc]:e.LEQUAL,[Hd]:e.EQUAL,[kc]:e.GEQUAL,[Vd]:e.GREATER,[Wd]:e.NOTEQUAL};function Ze(E,y){let{magFilter:V,minFilter:ne}=y;if(y.type===ui&&y.format!==ys&&y.format!==Pi&&t.has("OES_texture_float_linear")===!1){if(V!==wn||ne!==wn&&ne!==oa)li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");V=wn,ne=ne!==wn&&ne!==Nn&&y.mipmaps.length>0?oa:wn}if(e.texParameteri(E,e.TEXTURE_WRAP_S,qe[y.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,qe[y.wrapT]),E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)e.texParameteri(E,e.TEXTURE_WRAP_R,qe[y.wrapR]);if(e.texParameteri(E,e.TEXTURE_MAG_FILTER,De[V]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,De[ne]),y.compareFunction)e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,Ne[y.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===wn)return;if(y.minFilter!==jl&&y.minFilter!==nr)return;if(y.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let ee=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function tt(E,y){let V=!1;if(E.__webglInit===void 0)E.__webglInit=!0,y.addEventListener("dispose",D),R(y);let ne=y.source,ee=g.get(ne);if(ee===void 0)ee={},g.set(ne,ee);let he=re(y);if(he!==E.__cacheKey){if(ee[he]===void 0)ee[he]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,V=!0;ee[he].usedTimes++;let pe=ee[E.__cacheKey];if(pe!==void 0){if(ee[E.__cacheKey].usedTimes--,pe.usedTimes===0)U(y)}E.__cacheKey=he,E.__webglTexture=ee[he].texture}return V}function ot(E,y,V){return Math.floor(Math.floor(E/V)/y)}function Mt(E,y,V,ne){let he=E.updateRanges;if(he.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,V,ne,y.data);else{he.sort((Ue,I)=>Ue.start-I.start);let pe=0;for(let Ue=1;Ue<he.length;Ue++){let I=he[pe],j=he[Ue],te=I.start+I.count,le=ot(j.start,y.width,4),ve=ot(I.start,y.width,4);if(j.start<=te+1&&le===ve&&ot(j.start+j.count-1,y.width,4)===le)I.count=Math.max(I.count,j.start+j.count-I.start);else++pe,he[pe]=j}he.length=pe+1;let J=n.getParameter(e.UNPACK_ROW_LENGTH),Q=n.getParameter(e.UNPACK_SKIP_PIXELS),de=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let Ue=0,I=he.length;Ue<I;Ue++){let j=he[Ue],te=Math.floor(j.start/4),le=Math.ceil(j.count/4),ve=te%y.width,Me=Math.floor(te/y.width),Ee=le,ue=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(e.UNPACK_SKIP_ROWS,Me),n.texSubImage2D(e.TEXTURE_2D,0,ve,Me,Ee,1,V,ne,y.data)}E.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,J),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(e.UNPACK_SKIP_ROWS,de)}}function It(E,y,V){let ne=e.TEXTURE_2D;if(y.isDataArrayTexture||y.isCompressedArrayTexture)ne=e.TEXTURE_2D_ARRAY;if(y.isData3DTexture)ne=e.TEXTURE_3D;let ee=tt(E,y),he=y.source;n.bindTexture(ne,E.__webglTexture,e.TEXTURE0+V);let pe=i.get(he);if(he.version!==pe.__version||ee===!0){if(n.activeTexture(e.TEXTURE0+V),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ue=lt.getPrimaries(lt.workingColorSpace),je=y.colorSpace===bs?null:lt.getPrimaries(y.colorSpace),Ie=y.colorSpace===bs||ue===je?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=M(y.image,!1,s.maxTextureSize);Q=Je(y,Q);let de=r.convert(y.format,y.colorSpace),Ue=r.convert(y.type),I=A(y.internalFormat,de,Ue,y.normalized,y.colorSpace,y.isVideoTexture);Ze(ne,y);let j,te=y.mipmaps,le=y.isVideoTexture!==!0,ve=pe.__version===void 0||ee===!0,Me=he.dataReady,Ee=x(y,Q);if(y.isDepthTexture){if(I=d(y.format===Pi,y.type),ve)if(le)n.texStorage2D(e.TEXTURE_2D,1,I,Q.width,Q.height);else n.texImage2D(e.TEXTURE_2D,0,I,Q.width,Q.height,0,de,Ue,null)}else if(y.isDataTexture)if(te.length>0){if(le&&ve)n.texStorage2D(e.TEXTURE_2D,Ee,I,te[0].width,te[0].height);for(let ue=0,je=te.length;ue<je;ue++)if(j=te[ue],le){if(Me)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,j.width,j.height,de,Ue,j.data)}else n.texImage2D(e.TEXTURE_2D,ue,I,j.width,j.height,0,de,Ue,j.data);y.generateMipmaps=!1}else if(le){if(ve)n.texStorage2D(e.TEXTURE_2D,Ee,I,Q.width,Q.height);if(Me)Mt(y,Q,de,Ue)}else n.texImage2D(e.TEXTURE_2D,0,I,Q.width,Q.height,0,de,Ue,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){if(le&&ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,I,te[0].width,te[0].height,Q.depth);for(let ue=0,je=te.length;ue<je;ue++)if(j=te[ue],y.format!==Ci)if(de!==null)if(le){if(Me)if(y.layerUpdates.size>0){let Ie=Sh(j.width,j.height,y.format,y.type);for(let be of y.layerUpdates){let st=j.data.subarray(be*Ie/j.data.BYTES_PER_ELEMENT,(be+1)*Ie/j.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,be,j.width,j.height,1,de,st)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,Q.depth,de,j.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ue,I,j.width,j.height,Q.depth,0,j.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(le){if(Me)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,Q.depth,de,Ue,j.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ue,I,j.width,j.height,Q.depth,0,de,Ue,j.data);if(y.layerUpdates.size>0)y.clearLayerUpdates()}else{if(le&&ve)n.texStorage2D(e.TEXTURE_2D,Ee,I,te[0].width,te[0].height);for(let ue=0,je=te.length;ue<je;ue++)if(j=te[ue],y.format!==Ci)if(de!==null)if(le){if(Me)n.compressedTexSubImage2D(e.TEXTURE_2D,ue,0,0,j.width,j.height,de,j.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ue,I,j.width,j.height,0,j.data);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(le){if(Me)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,j.width,j.height,de,Ue,j.data)}else n.texImage2D(e.TEXTURE_2D,ue,I,j.width,j.height,0,de,Ue,j.data)}else if(y.isDataArrayTexture)if(le){if(ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,I,Q.width,Q.height,Q.depth);if(Me)if(y.layerUpdates.size>0){let ue=Sh(Q.width,Q.height,y.format,y.type);for(let je of y.layerUpdates){let Ie=Q.data.subarray(je*ue/Q.data.BYTES_PER_ELEMENT,(je+1)*ue/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,je,Q.width,Q.height,1,de,Ue,Ie)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,de,Ue,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,de,Ue,Q.data);else if(y.isData3DTexture)if(le){if(ve)n.texStorage3D(e.TEXTURE_3D,Ee,I,Q.width,Q.height,Q.depth);if(Me)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,de,Ue,Q.data)}else n.texImage3D(e.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,de,Ue,Q.data);else if(y.isFramebufferTexture){if(ve)if(le)n.texStorage2D(e.TEXTURE_2D,Ee,I,Q.width,Q.height);else{let ue=Q.width,je=Q.height;for(let Ie=0;Ie<Ee;Ie++)n.texImage2D(e.TEXTURE_2D,Ie,I,ue,je,0,de,Ue,null),ue>>=1,je>>=1}}else if(y.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let ue=e.canvas;if(ue.getAttribute("content")!=="drawable")ue.setAttribute("content","drawable");if(!Q.hasAttribute("drawable"))Q.setAttribute("drawable","");if(Q.parentNode!==ue){ue.appendChild(Q),f.add(y),ue.onpaint=(st)=>{let kt=st.changedElements;for(let Pn of f)if(kt.includes(Pn.image))Pn.needsUpdate=!0},ue.requestPaint();return}let je;try{je=ue.getElementImageDefaultSize(Q)}catch(st){if(st.name!=="InvalidStateError")throw st;ue.requestPaint();return}let Ie=Math.ceil(je.width),be=Math.ceil(je.height);if(Ie===0||be===0)return;if(ve||E.__width!==Ie||E.__height!==be)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ie,be,0,e.RGBA,e.UNSIGNED_BYTE,null),E.__width=Ie,E.__height=be;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,Q,{width:Ie,height:be}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(te.length>0){if(le&&ve){let ue=jt(te[0]);n.texStorage2D(e.TEXTURE_2D,Ee,I,ue.width,ue.height)}for(let ue=0,je=te.length;ue<je;ue++)if(j=te[ue],le){if(Me)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,de,Ue,j)}else n.texImage2D(e.TEXTURE_2D,ue,I,de,Ue,j);y.generateMipmaps=!1}else if(le){if(ve){let ue=jt(Q);n.texStorage2D(e.TEXTURE_2D,Ee,I,ue.width,ue.height)}if(Me)n.texSubImage2D(e.TEXTURE_2D,0,0,0,de,Ue,Q)}else n.texImage2D(e.TEXTURE_2D,0,I,de,Ue,Q);if(T(y)&&y.mipmapsAutoUpdate===!0)S(ne);if(pe.__version=he.version,y.onUpdate)y.onUpdate(y)}E.__version=y.version}function Bt(E,y,V){if(y.image.length!==6)return;let ne=tt(E,y),ee=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+V);let he=i.get(ee);if(ee.version!==he.__version||ne===!0){n.activeTexture(e.TEXTURE0+V);let pe=lt.getPrimaries(lt.workingColorSpace),J=y.colorSpace===bs?null:lt.getPrimaries(y.colorSpace),Q=y.colorSpace===bs||pe===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let de=y.isCompressedTexture||y.image[0].isCompressedTexture,Ue=y.image[0]&&y.image[0].isDataTexture,I=[];for(let be=0;be<6;be++){if(!de&&!Ue)I[be]=M(y.image[be],!0,s.maxCubemapSize);else I[be]=Ue?y.image[be].image:y.image[be];I[be]=Je(y,I[be])}let j=I[0],te=r.convert(y.format,y.colorSpace),le=r.convert(y.type),ve=A(y.internalFormat,te,le,y.normalized,y.colorSpace),Me=y.isVideoTexture!==!0,Ee=he.__version===void 0||ne===!0,ue=ee.dataReady,je=x(y,j);Ze(e.TEXTURE_CUBE_MAP,y);let Ie;if(y.isDepthTexture){if(ve=d(y.format===Pi,y.type),Ee)if(Me)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ve,j.width,j.height);else for(let be=0;be<6;be++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,j.width,j.height,0,te,le,null)}else if(de){if(Me&&Ee)n.texStorage2D(e.TEXTURE_CUBE_MAP,je,ve,j.width,j.height);for(let be=0;be<6;be++){Ie=I[be].mipmaps;for(let st=0;st<Ie.length;st++){let kt=Ie[st];if(y.format!==Ci)if(te!==null)if(Me){if(ue)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,0,0,kt.width,kt.height,te,kt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,ve,kt.width,kt.height,0,kt.data);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Me){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,0,0,kt.width,kt.height,te,le,kt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,ve,kt.width,kt.height,0,te,le,kt.data)}}}else{if(Ie=y.mipmaps,Me&&Ee){if(Ie.length>0)je++;let be=jt(I[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,je,ve,be.width,be.height)}for(let be=0;be<6;be++)if(Ue){if(Me){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,I[be].width,I[be].height,te,le,I[be].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,I[be].width,I[be].height,0,te,le,I[be].data);for(let st=0;st<Ie.length;st++){let Pn=Ie[st].image[be].image;if(Me){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,0,0,Pn.width,Pn.height,te,le,Pn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,ve,Pn.width,Pn.height,0,te,le,Pn.data)}}else{if(Me){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,te,le,I[be])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,te,le,I[be]);for(let st=0;st<Ie.length;st++){let kt=Ie[st];if(Me){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,0,0,te,le,kt.image[be])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,ve,te,le,kt.image[be])}}}if(T(y)&&y.mipmapsAutoUpdate===!0)S(e.TEXTURE_CUBE_MAP);if(he.__version=ee.version,y.onUpdate)y.onUpdate(y)}E.__version=y.version}function At(E,y,V,ne,ee,he){let pe=r.convert(V.format,V.colorSpace),J=r.convert(V.type),Q=A(V.internalFormat,pe,J,V.normalized,V.colorSpace),de=i.get(y),Ue=i.get(V);if(Ue.__renderTarget=y,!de.__hasExternalTextures){let I=Math.max(1,y.width>>he),j=Math.max(1,y.height>>he);if(ee===e.TEXTURE_3D||ee===e.TEXTURE_2D_ARRAY)n.texImage3D(ee,he,Q,I,j,y.depth,0,pe,J,null);else n.texImage2D(ee,he,Q,I,j,0,pe,J,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,E),Et(y))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ne,ee,Ue.__webglTexture,0,xe(y));else if(ee===e.TEXTURE_2D||ee>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ne,ee,Ue.__webglTexture,he);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Gt(E,y,V){if(e.bindRenderbuffer(e.RENDERBUFFER,E),y.depthBuffer){let ne=y.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,he=d(y.stencilBuffer,ee),pe=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(Et(y))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(y),he,y.width,y.height);else if(V)e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(y),he,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,he,y.width,y.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,E)}else{let ne=y.textures;for(let ee=0;ee<ne.length;ee++){let he=ne[ee],pe=r.convert(he.format,he.colorSpace),J=r.convert(he.type),Q=A(he.internalFormat,pe,J,he.normalized,he.colorSpace);if(Et(y))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(y),Q,y.width,y.height);else if(V)e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(y),Q,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,Q,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ln(E,y,V){let ne=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(y.depthTexture);ee.__renderTarget=y;let he=ne?y.depthTexture.image[0]:y.depthTexture.image;if(!ee.__webglTexture||he.width!==y.width||he.height!==y.height)he.width=y.width,he.height=y.height,y.depthTexture.needsUpdate=!0;if(ne)fe(y.depthTexture,0);else Te(y.depthTexture,0);let pe=ee.__webglTexture,J=xe(y),Q=ne?e.TEXTURE_CUBE_MAP_POSITIVE_X+V:e.TEXTURE_2D,de=y.depthTexture.format===Pi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===ys)if(Et(y))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,Q,pe,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,de,Q,pe,0);else if(y.depthTexture.format===Pi)if(Et(y))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,Q,pe,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,de,Q,pe,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(E){let y=i.get(E),V=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let ne=E.depthTexture;if(y.__depthDisposeCallback)y.__depthDisposeCallback();if(ne){let ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=ne}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let ne=0;ne<6;ne++)ln(y.__webglFramebuffer[ne],E,ne);else if(E.texture.mipmaps.length>0)ln(y.__webglFramebuffer[0],E,0);else ln(y.__webglFramebuffer,E,0);else if(V){y.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[ne]),y.__webglDepthbuffer[ne]===void 0)y.__webglDepthbuffer[ne]=e.createRenderbuffer(),Gt(y.__webglDepthbuffer[ne],E,!1);else{let ee=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer[ne];e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,he)}}else{if(E.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer);if(y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Gt(y.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,he)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Xn(E,y,V){let ne=i.get(E);if(y!==void 0)At(ne.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(V!==void 0)cn(E)}function k(E){let y=E.texture,V=i.get(E),ne=i.get(y);E.addEventListener("dispose",C),R(E);let ee=E.textures,he=E.isWebGLCubeRenderTarget===!0,pe=ee.length>1;if(!pe){if(ne.__webglTexture===void 0)ne.__webglTexture=e.createTexture();ne.__version=y.version,o.memory.textures++}if(he){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let Q=0;Q<y.mipmaps.length;Q++)V.__webglFramebuffer[J][Q]=e.createFramebuffer()}else V.__webglFramebuffer[J]=e.createFramebuffer()}else{if(y.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)V.__webglFramebuffer[J]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(pe)for(let J=0,Q=ee.length;J<Q;J++){let de=i.get(ee[J]);if(de.__webglTexture===void 0)de.__webglTexture=e.createTexture(),o.memory.textures++}if(E.samples>0&&Et(E)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let Q=ee[J];V.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let de=r.convert(Q.format,Q.colorSpace),Ue=r.convert(Q.type),I=A(Q.internalFormat,de,Ue,Q.normalized,Q.colorSpace,E.isXRRenderTarget===!0),j=xe(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,I,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,V.__webglColorRenderbuffer[J])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer)V.__webglDepthRenderbuffer=e.createRenderbuffer(),Gt(V.__webglDepthRenderbuffer,E,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(he){n.bindTexture(e.TEXTURE_CUBE_MAP,ne.__webglTexture),Ze(e.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)At(V.__webglFramebuffer[J][Q],E,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else At(V.__webglFramebuffer[J],E,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);if(T(y))S(e.TEXTURE_CUBE_MAP);else if(y.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}else if(pe){for(let J=0,Q=ee.length;J<Q;J++){let de=ee[J],Ue=i.get(de),I=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)I=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(I,Ue.__webglTexture),Ze(I,de),At(V.__webglFramebuffer,E,de,e.COLOR_ATTACHMENT0+J,I,0),T(de))S(I)}n.unbindTexture()}else{let J=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)J=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(J,ne.__webglTexture),Ze(J,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)At(V.__webglFramebuffer[Q],E,y,e.COLOR_ATTACHMENT0,J,Q);else At(V.__webglFramebuffer,E,y,e.COLOR_ATTACHMENT0,J,0);if(T(y))S(J);else if(y.mipmaps.length>0)e.texParameteri(J,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}if(E.depthBuffer)cn(E)}function qn(E){let y=E.textures;for(let V=0,ne=y.length;V<ne;V++){let ee=y[V];if(T(ee)&&ee.mipmapsAutoUpdate===!0){let he=w(E),pe=i.get(ee).__webglTexture;n.bindTexture(he,pe),S(he),n.unbindTexture()}}}let vt=[];function $t(E){if(E.samples>0){if(Et(E)===!1){let{textures:y,width:V,height:ne}=E,ee=e.COLOR_BUFFER_BIT,he=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=i.get(E),J=y.length>1;if(J)for(let de=0;de<y.length;de++)n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let de=0;de<y.length;de++){if(E.resolveDepthBuffer){if(E.depthBuffer)ee|=e.DEPTH_BUFFER_BIT;if(E.stencilBuffer&&E.resolveStencilBuffer)ee|=e.STENCIL_BUFFER_BIT}if(J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let Ue=i.get(y[de]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ue,0)}if(e.blitFramebuffer(0,0,V,ne,0,0,V,ne,ee,e.NEAREST),l===!0){if(vt.length=0,vt.push(e.COLOR_ATTACHMENT0+de),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1)vt.push(he);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,vt)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let de=0;de<y.length;de++){n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let Ue=i.get(y[de]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,Ue,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function xe(E){return Math.min(s.maxSamples,E.samples)}function Et(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ve(E){let y=o.render.frame;if(h.get(E)!==y)h.set(E,y),E.update()}function Je(E,y){let{colorSpace:V,format:ne,type:ee}=E;if(E.isCompressedTexture===!0||E.isVideoTexture===!0)return y;if(V!==Fc&&V!==bs)if(lt.getTransfer(V)===Tt){if(ne!==Ci||ee!==Qn)ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Ge("WebGLTextures: Unsupported texture color space:",V);return y}function jt(E){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement)c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height;else if(typeof VideoFrame<"u"&&E instanceof VideoFrame)c.width=E.displayWidth,c.height=E.displayHeight;else c.width=E.width,c.height=E.height;return c}this.allocateTextureUnit=K,this.resetTextureUnits=Z,this.getTextureUnits=ye,this.setTextureUnits=oe,this.setTexture2D=Te,this.setTexture2DArray=se,this.setTexture3D=ce,this.setTextureCube=fe,this.rebindTextures=Xn,this.setupRenderTarget=k,this.updateRenderTargetMipmap=qn,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Et,this.dispose=H}function Uy(e,t){function n(i,s=bs){let r,o=lt.getTransfer(s);if(i===Qn)return e.UNSIGNED_BYTE;if(i===ec)return e.UNSIGNED_SHORT_4_4_4_4;if(i===tc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Nd)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ud)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dd)return e.BYTE;if(i===Ld)return e.SHORT;if(i===Hr)return e.UNSIGNED_SHORT;if(i===Ql)return e.INT;if(i===qi)return e.UNSIGNED_INT;if(i===ui)return e.FLOAT;if(i===di)return e.HALF_FLOAT;if(i===Fd)return e.ALPHA;if(i===Od)return e.RGB;if(i===Ci)return e.RGBA;if(i===ys)return e.DEPTH_COMPONENT;if(i===Pi)return e.DEPTH_STENCIL;if(i===Bd)return e.RED;if(i===nc)return e.RED_INTEGER;if(i===vs)return e.RG;if(i===ic)return e.RG_INTEGER;if(i===sc)return e.RGBA_INTEGER;if(i===aa||i===la||i===ca||i===ha)if(o===Tt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rc||i===oc||i===ac||i===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cc||i===hc||i===uc||i===dc||i===fc||i===ua||i===pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cc||i===hc)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===dc)return r.COMPRESSED_R11_EAC;if(i===fc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ua)return r.COMPRESSED_RG11_EAC;if(i===pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mc||i===gc||i===_c||i===xc||i===yc||i===vc||i===bc||i===Sc||i===Mc||i===wc||i===Tc||i===Ac||i===Ec||i===Rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_c)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ac)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ec)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cc||i===Pc||i===Ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Cc)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dc||i===Lc||i===da||i===Nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===xs)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oy=`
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

}`;class Vf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ma(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Ni({vertexShader:Fy,fragmentShader:Oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Tn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wf extends fi{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,f=null,u=null,g=null,_=typeof XRWebGLBinding<"u",b=new Vf,p={},m=t.getContextAttributes(),M=null,T=null,S=[],w=[],A=new Ae,d=null,x=null,R=new sn;R.viewport=new Lt;let L=new sn;L.viewport=new Lt;let D=[R,L],C=new yh,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let re=S[K];if(re===void 0)re=new qr,S[K]=re;return re.getTargetRaySpace()},this.getControllerGrip=function(K){let re=S[K];if(re===void 0)re=new qr,S[K]=re;return re.getGripSpace()},this.getHand=function(K){let re=S[K];if(re===void 0)re=new qr,S[K]=re;return re.getHandSpace()};function H(K){let re=w.indexOf(K.inputSource);if(re===-1)return;let Te=S[re];if(Te!==void 0)Te.update(K.inputSource,K.frame,l||r),Te.dispatchEvent({type:K.type,data:K.inputSource})}function F(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",U);for(let K=0;K<S.length;K++){let re=w[K];if(re===null)continue;w[K]=null,S[K].disconnect(re)}P=null,O=null,b.reset();for(let K in p)delete p[K];if(e.setRenderTarget(M),u=null,f=null,h=null,i=null,T=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(d),e.setSize(A.width,A.height,!1),x!==null){let K=x.camera;K.fov=x.fov,K.zoom=x.zoom,K.updateProjectionMatrix(),x=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){if(s=K,n.isPresenting===!0)ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){if(o=K,n.isPresenting===!0)ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){if(h===null&&_)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",F),i.addEventListener("inputsourceschange",U),m.xrCompatible!==!0)await t.makeXRCompatible();if(d=e.getPixelRatio(),e.getSize(A),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new Un(u.framebufferWidth,u.framebufferHeight,{format:Ci,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Te=null,se=null,ce=null;if(m.depth)ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=m.stencil?Pi:ys,se=m.stencil?xs:qi;let fe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(fe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new Un(f.textureWidth,f.textureHeight,{format:Ci,type:Qn,depthTexture:new $i(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function U(K){for(let re=0;re<K.removed.length;re++){let Te=K.removed[re],se=w.indexOf(Te);if(se>=0)w[se]=null,S[se].disconnect(Te)}for(let re=0;re<K.added.length;re++){let Te=K.added[re],se=w.indexOf(Te);if(se===-1){for(let fe=0;fe<S.length;fe++)if(fe>=w.length){w.push(Te),se=fe;break}else if(w[fe]===null){w[fe]=Te,se=fe;break}if(se===-1)break}let ce=S[se];if(ce)ce.connect(Te)}}function G(K,re){if(re===null)K.matrixWorld.copy(K.matrix);else K.matrixWorld.multiplyMatrices(re.matrixWorld,K.matrix);K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let{near:re,far:Te}=K;if(b.texture!==null){if(b.depthNear>0)re=b.depthNear;if(b.depthFar>0)Te=b.depthFar}if(C.near=L.near=R.near=re,C.far=L.far=R.far=Te,P!==C.near||O!==C.far)i.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,O=C.far;C.layers.mask=K.layers.mask|6,R.layers.mask=C.layers.mask&-5,L.layers.mask=C.layers.mask&-3;let se=K.parent,ce=C.cameras;G(C,se);for(let fe=0;fe<ce.length;fe++)G(ce[fe],se);if(C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),x===null&&K.isPerspectiveCamera)x={camera:K,fov:K.fov,zoom:K.zoom};z(K,C,se)};function z(K,re,Te){if(Te===null)K.matrix.copy(re.matrixWorld);else K.matrix.copy(Te.matrixWorld),K.matrix.invert(),K.matrix.multiply(re.matrixWorld);if(K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse),K.isPerspectiveCamera)K.fov=js*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1}this.getCamera=function(){return C},this.getFoveation=function(){if(f===null&&u===null)return;return a},this.setFoveation=function(K){if(a=K,f!==null)f.fixedFoveation=K;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=K},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(C)},this.getCameraTexture=function(K){return p[K]};let Z=null;function ye(K,re){if(c=re.getViewerPose(l||r),g=re,c!==null){let Te=c.views;if(u!==null)e.setRenderTargetFramebuffer(T,u.framebuffer),e.setRenderTarget(T);let se=!1;if(Te.length!==C.cameras.length)C.cameras.length=0,se=!0;for(let De=0;De<Te.length;De++){let Ne=Te[De],Ze=null;if(u!==null)Ze=u.getViewport(Ne);else{let ot=h.getViewSubImage(f,Ne);if(Ze=ot.viewport,De===0)e.setRenderTargetTextures(T,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(T)}let tt=D[De];if(tt===void 0)tt=new sn,tt.layers.enable(De),tt.viewport=new Lt,D[De]=tt;if(tt.matrix.fromArray(Ne.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ne.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),De===0)C.matrix.copy(tt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale);if(se===!0)C.cameras.push(tt)}let ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let De=h.getDepthInformation(Te[0]);if(De&&De.isValid&&De.texture)b.init(De,i.renderState)}if(ce&&ce.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let De=0;De<Te.length;De++){let Ne=Te[De].camera;if(Ne){let Ze=p[Ne];if(!Ze)Ze=new Ma,p[Ne]=Ze;let tt=h.getCameraImage(Ne);Ze.sourceTexture=tt}}}}for(let Te=0;Te<S.length;Te++){let se=w[Te],ce=S[Te];if(se!==null&&ce!==void 0)ce.update(se,re,l||r)}if(Z)Z(K,re);if(re.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:re});g=null}let oe=new Ef;oe.setAnimationLoop(ye),this.setAnimationLoop=function(K){Z=K},this.dispose=function(){}}}var By=new xt,Xf=new Ye;Xf.set(-1,0,0,0,1,0,0,0,1);function ky(e,t){function n(p,m){if(p.matrixAutoUpdate===!0)p.updateMatrix();m.value.copy(p.matrix)}function i(p,m){if(m.color.getRGB(p.fogColor.value,sh(e)),m.isFog)p.fogNear.value=m.near,p.fogFar.value=m.far;else if(m.isFogExp2)p.fogDensity.value=m.density}function s(p,m,M,T,S){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(p,m);else if(m.isMeshLambertMaterial){if(r(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(p,m),f(p,m);else if(m.isMeshPhongMaterial){if(r(p,m),h(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(p,m),u(p,m),m.isMeshPhysicalMaterial)g(p,m,S)}else if(m.isMeshMatcapMaterial)r(p,m),_(p,m);else if(m.isMeshDepthMaterial)r(p,m);else if(m.isMeshDistanceMaterial)r(p,m),b(p,m);else if(m.isMeshNormalMaterial)r(p,m);else if(m.isLineBasicMaterial){if(o(p,m),m.isLineDashedMaterial)a(p,m)}else if(m.isPointsMaterial)l(p,m,M,T);else if(m.isSpriteMaterial)c(p,m);else if(m.isShadowMaterial)p.color.value.copy(m.color),p.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(p,m){if(p.opacity.value=m.opacity,m.color)p.diffuse.value.copy(m.color);if(m.emissive)p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.bumpMap){if(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===rn)p.bumpScale.value*=-1}if(m.normalMap){if(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===rn)p.normalScale.value.negate()}if(m.displacementMap)p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias;if(m.emissiveMap)p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform);if(m.specularMap)p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest;let M=t.get(m),{envMap:T,envMapRotation:S}=M;if(T){if(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(By.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(Xf);p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio}if(m.lightMap)p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform);if(m.aoMap)p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform)}function o(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map)p.map.value=m.map,n(m.map,p.mapTransform)}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,T){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=T*0.5,m.map)p.map.value=m.map,n(m.map,p.uvTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function c(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,0.0001)}function f(p,m){if(m.gradientMap)p.gradientMap.value=m.gradientMap}function u(p,m){if(p.metalness.value=m.metalness,m.metalnessMap)p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=m.roughness,m.roughnessMap)p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform);if(m.envMap)p.envMapIntensity.value=m.envMapIntensity}function g(p,m,M){if(p.ior.value=m.ior,m.diffuseRoughness>0){if(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(m.sheen>0){if(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform);if(m.sheenRoughnessMap)p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform);if(m.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn)p.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)p.dispersion.value=m.dispersion;if(m.retroreflectivity>0)p.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform);if(m.iridescenceThicknessMap)p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(m.transmission>0){if(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap)p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=m.thickness,m.thicknessMap)p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap)p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform);if(m.specularIntensityMap)p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform)}function _(p,m){if(m.matcap)p.matcap.value=m.matcap}function b(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zy(e,t,n,i){let s={},r={};function o(M,T){let S=T.program;i.uniformBlockBinding(M,S,s[M.id])}function a(M,T){let S=s[M.id];if(S===void 0)_(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",p);let w=T.program;i.updateUBOMapping(M,w);let A=t.render.frame;if(r[M.id]!==A)c(M),r[M.id]=A}function l(M){let T=e.createBuffer(),{__size:S,usage:w}=M;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,S,w),e.bindBuffer(e.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],{uniforms:S,__cache:w}=M;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let A=0,d=S.length;A<d;A++){let x=S[A];if(Array.isArray(x))for(let R=0,L=x.length;R<L;R++)h(x[R],A,R,w);else h(x,A,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(M,T,S,w){if(u(M,T,S,w)===!0){let{__offset:A,value:d}=M;if(Array.isArray(d)){let x=0;for(let R=0;R<d.length;R++){let L=d[R],D=b(L,!0);f(L,M.__data,x),x+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,M.__data)}}function f(M,T,S){if(typeof M==="number"||typeof M==="boolean")T[S]=M;else if(M.isMatrix3)T[S]=M.elements[0],T[S+1]=M.elements[1],T[S+2]=M.elements[2],T[S+3]=0,T[S+4]=M.elements[3],T[S+5]=M.elements[4],T[S+6]=M.elements[5],T[S+7]=0,T[S+8]=M.elements[6],T[S+9]=M.elements[7],T[S+10]=M.elements[8],T[S+11]=0;else if(ArrayBuffer.isView(M))T.set(M.subarray(0,T.length-S),S);else M.toArray(T,S)}function u(M,T,S,w){let A=M.value,d=T+"_"+S;if(Array.isArray(A)){if(w[d]===void 0)w[d]=[];let x=w[d],R=!1;for(let L=0;L<A.length;L++)if(g(A[L],x,L)===!0)R=!0;return R}return g(A,w,d)}function g(M,T,S){if(T[S]===void 0){if(typeof M==="number"||typeof M==="boolean")T[S]=M;else if(ArrayBuffer.isView(M))T[S]=M.slice();else T[S]=M.clone();return!0}else{let w=T[S];if(typeof M==="number"||typeof M==="boolean"){if(w!==M)return T[S]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(w.equals(M)===!1)return w.copy(M),!0}return!1}function _(M){let T=M.uniforms,S=0,w=16;for(let d=0,x=T.length;d<x;d++){let R=Array.isArray(T[d])?T[d]:[T[d]];for(let L=0,D=R.length;L<D;L++){let C=R[L],P=Array.isArray(C.value)?C.value:[C.value],O=Array.isArray(T[d])||Array.isArray(C.value),H=S;for(let U=0,G=P.length;U<G;U++){let z=P[U],Z=b(z,O),ye=S%w,oe=ye%Z.boundary,K=ye+oe;if(S+=oe,K!==0&&w-K<Z.storage)S+=w-K;if(U===0)H=S;S+=Z.storage}let F=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new F((S-H)/Float32Array.BYTES_PER_ELEMENT),C.__offset=H}}let A=S%w;if(A>0)S+=w-A;return M.__size=S,M.__cache={},this}function b(M,T){let S={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")S.boundary=4,S.storage=4;else if(M.isVector2)S.boundary=8,S.storage=8;else if(M.isVector3||M.isColor)S.boundary=16,S.storage=12;else if(M.isVector4)S.boundary=16,S.storage=16;else if(M.isMatrix3)S.boundary=16,S.storage=48;else if(M.isMatrix4)S.boundary=16,S.storage=64;else if(M.isTexture)ke("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))S.boundary=16,S.storage=M.byteLength;else ke("WebGLRenderer: Unsupported uniform value type.",M);if(T===!0)S.boundary=16,S.storage=Math.ceil(S.storage/16)*16;return S}function p(M){let T=M.target;T.removeEventListener("dispose",p),e.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let M in s)e.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var Gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function Hy(){if(pi===null)pi=new _a(Gy,16,16,vs,di),pi.name="DFG_LUT",pi.minFilter=Nn,pi.magFilter=Nn,pi.wrapS=ra,pi.wrapT=ra,pi.generateMipmaps=!1,pi.needsUpdate=!0;return pi}class Eh{constructor(e={}){let{canvas:t=Xd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Qn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let _=u,b=new Set([sc,ic,nc]),p=new Set([Qn,qi,Hr,xs,ec,tc]),m=new Uint32Array(4),M=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,A=[],d=[],x=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,D=null,C=null,P=null,O=null;this._outputColorSpace=Vr;let H=0,F=0,U=null,G=-1,z=null,Z=new Lt,ye=new Lt,oe=null,K=new nt(0),re=0,{width:Te,height:se}=t,ce=1,fe=null,qe=null,De=new Lt(0,0,Te,se),Ne=new Lt(0,0,Te,se),Ze=!1,tt=new ms,ot=new ya,Mt=!1,It=!1,Bt=new xt,At=new N,Gt=new Lt,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function Xn(){return U===null?ce:1}let k=n;function qn(v,B){return t.getContext(v,B)}let vt,$t,xe,Et,Ve,Je,jt,E,y,V,ne,ee,he,pe,J,Q,de,Ue,I,j,te,le,ve;try{let v={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Ju}`);if(t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),k===null){if(k=qn("webgl2",v),k===null)if(qn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(v){throw t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Ge("WebGLRenderer: "+v.message),v}function Me(){if(vt=new Q_(k),vt.init(),te=new Uy(k,vt),$t=new H_(k,vt,e,te),xe=new Ly(k,vt),$t.reversedDepthBuffer&&f)xe.buffers.depth.setReversed(!0);C=k.createFramebuffer(),P=k.createFramebuffer(),O=k.createFramebuffer(),Et=new nx(k),Ve=new yy,Je=new Ny(k,vt,xe,Ve,$t,te,Et),jt=new j_(R),E=new tg(k),le=new z_(k,E),y=new ex(k,E,Et,le),V=new sx(k,y,E,le,Et),Ue=new ix(k,$t,Je),J=new V_(Ve),ne=new xy(R,jt,vt,$t,le,J),ee=new ky(R,Ve),he=new by,pe=new Ey(vt),de=new k_(R,jt,xe,V,g,a),Q=new Dy(R,V,$t),ve=new zy(k,Et,$t,xe),I=new G_(k,vt,Et),j=new tx(k,vt,Et),Et.programs=ne.programs,R.capabilities=$t,R.extensions=vt,R.properties=Ve,R.renderLists=he,R.shadowMap=Q,R.state=xe,R.info=Et}if(_!==Qn)x=new ox(_,t.width,t.height,o,i,s);let Ee=new Wf(R,k);this.xr=Ee,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let v=vt.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=vt.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(v){if(v===void 0||v===ce)return;ce=v,this.setSize(Te,se,!1)},this.getSize=function(v){return v.set(Te,se)},this.setSize=function(v,B,Y=!0){if(Ee.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Te=v,se=B,t.width=Math.floor(v*ce),t.height=Math.floor(B*ce),Y===!0)t.style.width=v+"px",t.style.height=B+"px";if(x!==null)x.setSize(t.width,t.height);this.setViewport(0,0,v,B)},this.getDrawingBufferSize=function(v){return v.set(Te*ce,se*ce).floor()},this.setDrawingBufferSize=function(v,B,Y){if(Te=v,se=B,ce=Y,t.width=Math.floor(v*Y),t.height=Math.floor(B*Y),x!==null)x.setSize(t.width,t.height);this.setViewport(0,0,v,B)},this.setEffects=function(v){if(_===Qn){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let B=0;B<v.length;B++)if(v[B].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Z)},this.getViewport=function(v){return v.copy(De)},this.setViewport=function(v,B,Y,W){if(v.isVector4)De.set(v.x,v.y,v.z,v.w);else De.set(v,B,Y,W);xe.viewport(Z.copy(De).multiplyScalar(Xn()).round())},this.getScissor=function(v){return v.copy(Ne)},this.setScissor=function(v,B,Y,W){if(v.isVector4)Ne.set(v.x,v.y,v.z,v.w);else Ne.set(v,B,Y,W);xe.scissor(ye.copy(Ne).multiplyScalar(Xn()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(v){xe.setScissorTest(Ze=v)},this.setOpaqueSort=function(v){fe=v},this.setTransparentSort=function(v){qe=v},this.getClearColor=function(v){return v.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(v=!0,B=!0,Y=!0){let W=0;if(v){let q=!1;if(U!==null){let me=U.texture.format;q=b.has(me)}if(q){let me=U.texture.type,Re=p.has(me),ge=de.getClearColor(),we=de.getClearAlpha(),{r:Fe,g:We,b:at}=ge;if(Re)m[0]=Fe,m[1]=We,m[2]=at,m[3]=we,k.clearBufferuiv(k.COLOR,0,m);else M[0]=Fe,M[1]=We,M[2]=at,M[3]=we,k.clearBufferiv(k.COLOR,0,M)}else W|=k.COLOR_BUFFER_BIT}if(B)W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Y)W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(W!==0)k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),D=v},this.dispose=function(){if(t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),x!==null)x.dispose();de.dispose(),he.dispose(),pe.dispose(),Je.dispose(),Ve.dispose(),jt.dispose(),V.dispose(),y.dispose(),le.dispose(),ve.dispose(),ne.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",au),Ee.removeEventListener("sessionend",lu),as.stop()};function ue(v){v.preventDefault(),Vc("WebGLRenderer: Context Lost."),L=!0}function je(){Vc("WebGLRenderer: Context Restored."),L=!1;let v=Et.autoReset,B=Q.enabled,Y=Q.autoUpdate,W=Q.needsUpdate,q=Q.type;Me(),Et.autoReset=v,Q.enabled=B,Q.autoUpdate=Y,Q.needsUpdate=W,Q.type=q}function Ie(v){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function be(v){let B=v.target;B.removeEventListener("dispose",be),st(B)}function st(v){kt(v),Ve.remove(v)}function kt(v){let B=Ve.get(v).programs;if(B!==void 0){if(B.forEach(function(Y){ne.releaseProgram(Y)}),v.isShaderMaterial||v.isNodeMaterial)ne.releaseShaderCache(v)}}this.renderBufferDirect=function(v,B,Y,W,q,me){if(B===null)B=ln;let Re=q.isMesh&&q.matrixWorld.determinantAffine()<0,ge=qp(v,B,Y,W,q);xe.setMaterial(W,Re);let we=Y.index,Fe=1;if(W.wireframe===!0){if(we=y.getWireframeAttribute(Y),we===void 0)return;Fe=2}let We=Y.drawRange,at=Y.attributes.position,Pe=We.start*Fe,rt=(We.start+We.count)*Fe;if(me!==null)Pe=Math.max(Pe,me.start*Fe),rt=Math.min(rt,(me.start+me.count)*Fe);if(we!==null)Pe=Math.max(Pe,0),rt=Math.min(rt,we.count);else if(at!==void 0&&at!==null)Pe=Math.max(Pe,0),rt=Math.min(rt,at.count);let Ut=rt-Pe;if(Ut<0||Ut===1/0)return;le.setup(q,W,ge,Y,we);let Rt,wt=I;if(we!==null)Rt=E.get(we),wt=j,wt.setIndex(Rt);if(q.isMesh)if(W.wireframe===!0)xe.setLineWidth(W.wireframeLinewidth*Xn()),wt.setMode(k.LINES);else wt.setMode(k.TRIANGLES);else if(q.isLine){let Qt=W.linewidth;if(Qt===void 0)Qt=1;if(xe.setLineWidth(Qt*Xn()),q.isLineSegments)wt.setMode(k.LINES);else if(q.isLineLoop)wt.setMode(k.LINE_LOOP);else wt.setMode(k.LINE_STRIP)}else if(q.isPoints)wt.setMode(k.POINTS);else if(q.isSprite)wt.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(!vt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Qt,_multiDrawCounts:Ce,_multiDrawCount:hn}=q,ft=we?E.get(we).bytesPerElement:1,ls=Ve.get(W).currentProgram.getUniforms();for(let en=0;en<hn;en++)ls.setValue(k,"_gl_DrawID",en),wt.render(Qt[en]/ft,Ce[en])}else wt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)wt.renderInstances(Pe,Ut,q.count);else if(Y.isInstancedBufferGeometry){let Qt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ce=Math.min(Y.instanceCount,Qt);wt.renderInstances(Pe,Ut,Ce)}else wt.render(Pe,Ut)};function Pn(v,B,Y,W){if(D!==null&&v.isNodeMaterial)D.setObject(W,v);if(Mt===!0)J.setState(v,Y,!1);if(v.transparent===!0&&v.side===jn&&v.forceSinglePass===!1)v.side=rn,v.needsUpdate=!0,Ar(v,B,W),v.side=er,v.needsUpdate=!0,Ar(v,B,W),v.side=jn;else Ar(v,B,W)}this.compile=function(v,B,Y=null){if(Y===null)Y=v;if(D!==null)D.renderStart(v,B,Y);if(w=pe.get(Y),w.init(B),d.push(w),Y.traverseVisible(function(q){if(q.isLight&&q.layers.test(B.layers)){if(w.pushLight(q),q.castShadow)w.pushShadow(q)}}),v!==Y)v.traverseVisible(function(q){if(q.isLight&&q.layers.test(B.layers)){if(w.pushLight(q),q.castShadow)w.pushShadow(q)}});if(w.setupLights(),D!==null)D.updateLights(w.state.lightsArray);if(It=this.localClippingEnabled,Mt=J.init(this.clippingPlanes,It),Mt===!0)J.setGlobalState(this.clippingPlanes,B);if(D!==null)Q.render(w.state.shadowsArray,Y,B);let W=new Set;if(v.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let me=q.material;if(me)if(Array.isArray(me))for(let Re=0;Re<me.length;Re++){let ge=me[Re];Pn(ge,Y,B,q),W.add(ge)}else Pn(me,Y,B,q),W.add(me)}),w=d.pop(),D!==null)D.renderEnd();return W},this.compileAsync=function(v,B,Y=null){let W=this.compile(v,B,Y);return new Promise((q)=>{function me(){if(W.forEach(function(Re){let we=Ve.get(Re).currentProgram;if(we===void 0||we.isReady())W.delete(Re)}),W.size===0){q(v);return}setTimeout(me,10)}if(vt.get("KHR_parallel_shader_compile")!==null)me();else setTimeout(me,10)})};let pl=null;function Wp(v){if(pl)pl(v)}function au(){as.stop()}function lu(){as.start()}let as=new Ef;if(as.setAnimationLoop(Wp),typeof self<"u")as.setContext(self);this.setAnimationLoop=function(v){pl=v,Ee.setAnimationLoop(v),v===null?as.stop():as.start()},Ee.addEventListener("sessionstart",au),Ee.addEventListener("sessionend",lu),this.render=function(v,B){if(B!==void 0&&B.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(D!==null)D.renderStart(v,B);let Y=Ee.enabled===!0&&Ee.isPresenting===!0,W=x!==null&&(U===null||Y)&&x.begin(R,U);if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(B.parent===null&&B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(Ee.enabled===!0&&Ee.isPresenting===!0&&(x===null||x.isCompositing()===!1)){if(Ee.cameraAutoUpdate===!0)Ee.updateCamera(B);B=Ee.getCamera()}if(v.isScene===!0)v.onBeforeRender(R,v,B,U);if(w=pe.get(v,d.length),w.init(B),w.state.textureUnits=Je.getTextureUnits(),d.push(w),Bt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera)ot.setFromArrayCamera(B);else tt.setFromProjectionMatrix(Bt,Hc,B.reversedDepth);if(It=this.localClippingEnabled,Mt=J.init(this.clippingPlanes,It),S=he.get(v,A.length),S.init(),A.push(S),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let Re=R.xr.getDepthSensingMesh();if(Re!==null)ml(Re,B,-1/0,R.sortObjects)}if(ml(v,B,0,R.sortObjects),S.finish(),D!==null)D.updateLights(w.state.lightsArray);if(R.sortObjects===!0)S.sort(fe,qe);if(cn=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,cn)de.addToRenderList(S,v);if(this.info.autoReset===!0)this.info.reset();if(Mt===!0)J.beginShadows();let q=w.state.shadowsArray;if(Q.render(q,v,B),Mt===!0)J.endShadows();if((W&&x.hasRenderPass())===!1){let Re=S.opaque,ge=S.transmissive;if(w.setupLights(),B.isArrayCamera){let we=B.cameras;if(ge.length>0)for(let Fe=0,We=we.length;Fe<We;Fe++){let at=we[Fe];hu(Re,ge,v,at)}if(cn)de.render(v);for(let Fe=0,We=we.length;Fe<We;Fe++){let at=we[Fe];cu(S,v,at,at.viewport)}}else{if(ge.length>0)hu(Re,ge,v,B);if(cn)de.render(v);cu(S,v,B)}}if(U!==null&&F===0)Je.updateMultisampleRenderTarget(U),Je.updateRenderTargetMipmap(U);if(W)x.end(R);if(v.isScene===!0)v.onAfterRender(R,v,B);if(le.resetDefaultState(),G=-1,z=null,d.pop(),d.length>0){if(w=d[d.length-1],Je.setTextureUnits(w.state.textureUnits),Mt===!0)J.setGlobalState(R.clippingPlanes,w.state.camera)}else w=null;if(A.pop(),A.length>0)S=A[A.length-1];else S=null;if(D!==null)D.renderEnd()};function ml(v,B,Y,W){if(v.visible===!1)return;if(v.layers.test(B.layers)){if(v.isGroup)Y=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(B)}else if(v.isLight){if(w.pushLight(v),v.castShadow)w.pushShadow(v)}else if(v.isSprite){let Re=B.isArrayCamera?ot:tt;if(!v.frustumCulled||v.intersectsFrustum(Re)){if(W)Gt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Bt);let ge=V.update(v),we=v.material;if(we.visible)S.push(v,ge,we,Y,Gt.z,null,B)}}else if(v.isMesh||v.isLine||v.isPoints){let Re=B.isArrayCamera?ot:tt;if(!v.frustumCulled||v.intersectsFrustum(Re)){let ge=V.update(v),we=v.material;if(W){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();Gt.copy(v.boundingSphere.center)}else{if(ge.boundingSphere===null)ge.computeBoundingSphere();Gt.copy(ge.boundingSphere.center)}Gt.applyMatrix4(v.matrixWorld).applyMatrix4(Bt)}if(Array.isArray(we)){let Fe=ge.groups;for(let We=0,at=Fe.length;We<at;We++){let Pe=Fe[We],rt=we[Pe.materialIndex];if(rt&&rt.visible)S.push(v,ge,rt,Y,Gt.z,Pe,B)}}else if(we.visible)S.push(v,ge,we,Y,Gt.z,null,B)}}}let me=v.children;for(let Re=0,ge=me.length;Re<ge;Re++)ml(me[Re],B,Y,W)}function cu(v,B,Y,W){let{opaque:q,transmissive:me,transparent:Re}=v;if(w.setupLightsView(Y),Mt===!0)J.setGlobalState(R.clippingPlanes,Y);if(W)xe.viewport(Z.copy(W));if(q.length>0)Ro(q,B,Y);if(me.length>0)Ro(me,B,Y);if(Re.length>0)Ro(Re,B,Y);xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function hu(v,B,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Pe=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new Un(1,1,{generateMipmaps:!0,type:Pe?di:Qn,minFilter:nr,samples:Math.max(4,$t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let me=w.state.transmissionRenderTarget[W.id],Re=W.viewport||Z;me.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let ge=R.getRenderTarget(),we=R.getActiveCubeFace(),Fe=R.getActiveMipmapLevel();if(R.setRenderTarget(me),R.getClearColor(K),re=R.getClearAlpha(),re<1)R.setClearColor(16777215,0.5);if(R.clear(),cn)de.render(Y);let We=R.toneMapping;R.toneMapping=hi;let at=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(w.setupLightsView(W),Mt===!0)J.setGlobalState(R.clippingPlanes,W);if(Ro(v,Y,W),Je.updateMultisampleRenderTarget(me),Je.updateRenderTargetMipmap(me),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let rt=0,Ut=B.length;rt<Ut;rt++){let Rt=B[rt],{object:wt,geometry:Qt,material:Ce,group:hn}=Rt;if(Ce.side===jn&&wt.layers.test(W.layers)){let ft=Ce.side;Ce.side=rn,Ce.needsUpdate=!0,uu(wt,Y,W,Qt,Ce,hn),Ce.side=ft,Ce.needsUpdate=!0,Pe=!0}}if(Pe===!0)Je.updateMultisampleRenderTarget(me),Je.updateRenderTargetMipmap(me)}if(R.setRenderTarget(ge,we,Fe),R.setClearColor(K,re),at!==void 0)W.viewport=at;R.toneMapping=We}function Ro(v,B,Y){let W=B.isScene===!0?B.overrideMaterial:null;for(let q=0,me=v.length;q<me;q++){let Re=v[q],{object:ge,geometry:we,group:Fe}=Re,We=Re.material;if(We.allowOverride===!0&&W!==null)We=W;if(ge.layers.test(Y.layers))uu(ge,B,Y,we,We,Fe)}}function uu(v,B,Y,W,q,me){if(D!==null&&q.isNodeMaterial)D.setObject(v,q);if(v.onBeforeRender(R,B,Y,W,q,me),v.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),q.onBeforeRender(R,B,Y,W,v,me),q.transparent===!0&&q.side===jn&&q.forceSinglePass===!1)q.side=rn,q.needsUpdate=!0,R.renderBufferDirect(Y,B,W,q,v,me),q.side=er,q.needsUpdate=!0,R.renderBufferDirect(Y,B,W,q,v,me),q.side=jn;else R.renderBufferDirect(Y,B,W,q,v,me);v.onAfterRender(R,B,Y,W,q,me)}function du(v){let B=0;for(let Y of v)if(Y.texture!==null)B++;return B}function Ar(v,B,Y){if(B.isScene!==!0)B=ln;let W=Ve.get(v),q=w.state.lights,me=w.state.shadowsArray,Re=q.state.version,ge=ne.getParameters(v,q.state,me,B,Y,w.state.lightProbeGridArray),we=ne.getProgramCacheKey(ge),Fe=W.programs;W.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let We=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;if(W.envMap=jt.get(v.envMap||W.environment,We),W.envMapRotation=W.environment!==null&&v.envMap===null?B.environmentRotation:v.envMapRotation,Fe===void 0)v.addEventListener("dispose",be),Fe=new Map,W.programs=Fe,W.programVariants=new Map;let at=Fe.get(we);if(at!==void 0){if(W.currentProgram===at&&W.lightsStateVersion===Re)return pu(v,ge),at}else{if(ge.uniforms=ne.getUniforms(v),D!==null&&v.isNodeMaterial)D.build(v,Y,ge);v.onBeforeCompile(ge,R),at=ne.acquireProgram(ge,we),Fe.set(we,at),W.uniforms=ge.uniforms}let Pe=W.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)Pe.clippingPlanes=J.uniform;if(pu(v,ge),W.needsLights=$p(v),W.lightsStateVersion=Re,W.needsLights)Pe.ambientLightColor.value=q.state.ambient,Pe.sunLights.value=q.state.sun,Pe.sunLightShadows.value=q.state.sunShadow,Pe.directionalLights.value=q.state.directional,Pe.directionalLightShadows.value=q.state.directionalShadow,Pe.spotLights.value=q.state.spot,Pe.spotLightShadows.value=q.state.spotShadow,Pe.rectAreaLights.value=q.state.rectArea,Pe.ltc_1.value=q.state.rectAreaLTC1,Pe.ltc_2.value=q.state.rectAreaLTC2,Pe.pointLights.value=q.state.point,Pe.pointLightShadows.value=q.state.pointShadow,Pe.hemisphereLights.value=q.state.hemi,Pe.sunShadowMatrix.value=q.state.sunShadowMatrix,Pe.sunShadowCascade.value=q.state.sunShadowCascade,Pe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Pe.spotLightMatrix.value=q.state.spotLightMatrix,Pe.spotLightMap.value=q.state.spotLightMap,Pe.pointShadowMatrix.value=q.state.pointShadowMatrix;return W.numLightProbeGrids=du(w.state.lightProbeGridArray),W.currentProgram=at,W.uniformsList=null,at}function Xp(v,B,Y,W,q){let me=Ve.get(v),Re=me.currentProgram.id+","+W+","+q,ge=me.programVariants.get(Re);if(ge===void 0)ge=Ar(v,B,Y),me.programVariants.set(Re,ge);else me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=W,me.toneMapping=q;return ge}function fu(v){if(v.uniformsList===null){let B=v.currentProgram.getUniforms();v.uniformsList=Qr.seqWithValue(B.seq,v.uniforms)}return v.uniformsList}function pu(v,B){let Y=Ve.get(v);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function qp(v,B,Y,W,q){if(B.isScene!==!0)B=ln;Je.resetTextureUnits();let me=B.fog,Re=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,ge=U===null?R.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:lt.workingColorSpace,we=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Fe=jt.get(W.envMap||Re,we),We=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,at=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pe=!!Y.morphAttributes.position,rt=!!Y.morphAttributes.normal,Ut=!!Y.morphAttributes.color,Rt=hi;if(W.toneMapped){if(U===null||U.isXRRenderTarget===!0)Rt=R.toneMapping}let wt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Qt=wt!==void 0?wt.length:0,Ce=Ve.get(W),hn=w.state.lights;if(Mt===!0){if(It===!0||v!==z){let Dt=v===z&&W.id===G;J.setState(W,v,Dt)}}let ft=!1,ls=!1;if(W.version===Ce.__version){if(Ce.needsLights&&Ce.lightsStateVersion!==hn.state.version)ft=!0;else if(q.isBatchedMesh&&Ce.batching===!1)ft=!0;else if(!q.isBatchedMesh&&Ce.batching===!0)ft=!0;else if(q.isBatchedMesh&&Ce.batchingColor===!0&&q._colorsTexture===null)ft=!0;else if(q.isBatchedMesh&&Ce.batchingColor===!1&&q._colorsTexture!==null)ft=!0;else if(q.isInstancedMesh&&Ce.instancing===!1)ft=!0;else if(!q.isInstancedMesh&&Ce.instancing===!0)ft=!0;else if(q.isSkinnedMesh&&Ce.skinning===!1)ft=!0;else if(!q.isSkinnedMesh&&Ce.skinning===!0)ft=!0;else if(q.isInstancedMesh&&Ce.instancingColor===!0&&q.instanceColor===null)ft=!0;else if(q.isInstancedMesh&&Ce.instancingColor===!1&&q.instanceColor!==null)ft=!0;else if(q.isInstancedMesh&&Ce.instancingMorph===!0&&q.morphTexture===null)ft=!0;else if(q.isInstancedMesh&&Ce.instancingMorph===!1&&q.morphTexture!==null)ft=!0;else if(Ce.envMap!==Fe)ft=!0;else if(W.fog===!0&&Ce.fog!==me)ft=!0;else if(Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==J.numPlanes||Ce.numIntersection!==J.numIntersection))ft=!0;else if(Ce.vertexAlphas!==We)ft=!0;else if(Ce.vertexTangents!==at)ft=!0;else if(Ce.morphTargets!==Pe)ft=!0;else if(Ce.morphNormals!==rt)ft=!0;else if(Ce.morphColors!==Ut)ft=!0;else if(Ce.morphTargetsCount!==Qt)ft=!0;else if(Ce.numLightProbeGrids!==du(w.state.lightProbeGridArray))ft=!0;else if(Ce.outputColorSpace!==ge||Ce.toneMapping!==Rt)ls=!0}else ft=!0,Ce.__version=W.version;let en=Ce.currentProgram;if(ft===!0||ls===!0){if(en=ls===!0?Xp(W,B,q,ge,Rt):Ar(W,B,q),D&&W.isNodeMaterial)D.onUpdateProgram(W,en,Ce)}let Co=!1,Bi=!1,cs=!1,ut=en.getUniforms(),Zt=Ce.uniforms;if(xe.useProgram(en.program))Co=!0,Bi=!0,cs=!0;if(W.id!==G)G=W.id,Bi=!0;if(Co||z!==v){if(xe.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();ut.setValue(k,"projectionMatrix",v.projectionMatrix),ut.setValue(k,"viewMatrix",v.matrixWorldInverse);let Ht=ut.map.cameraPosition;if(Ht!==void 0)Ht.setValue(k,At.setFromMatrixPosition(v.matrixWorld));if($t.logarithmicDepthBuffer)ut.setValue(k,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)ut.setValue(k,"isOrthographic",v.isOrthographicCamera===!0);if(z!==v)z=v,Bi=!0,cs=!0}if(Ce.needsLights){if(hn.state.sunShadowMap.length>0)ut.setValue(k,"sunShadowMap",hn.state.sunShadowMap,Je);if(hn.state.directionalShadowMap.length>0)ut.setValue(k,"directionalShadowMap",hn.state.directionalShadowMap,Je);if(hn.state.spotShadowMap.length>0)ut.setValue(k,"spotShadowMap",hn.state.spotShadowMap,Je);if(hn.state.pointShadowMap.length>0)ut.setValue(k,"pointShadowMap",hn.state.pointShadowMap,Je)}if(q.isSkinnedMesh){ut.setOptional(k,q,"bindMatrix"),ut.setOptional(k,q,"bindMatrixInverse");let Dt=q.skeleton;if(Dt){if(Dt.boneTexture===null)Dt.computeBoneTexture();ut.setValue(k,"boneTexture",Dt.boneTexture,Je)}}if(q.isBatchedMesh){if(ut.setOptional(k,q,"batchingTexture"),ut.setValue(k,"batchingTexture",q._matricesTexture,Je),ut.setOptional(k,q,"batchingIdTexture"),ut.setValue(k,"batchingIdTexture",q._indirectTexture,Je),ut.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null)ut.setValue(k,"batchingColorTexture",q._colorsTexture,Je)}let Yn=Y.morphAttributes;if(Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)Ue.update(q,Y,en);if(Bi||Ce.receiveShadow!==q.receiveShadow)Ce.receiveShadow=q.receiveShadow,ut.setValue(k,"receiveShadow",q.receiveShadow);if((W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null)Zt.envMapIntensity.value=B.environmentIntensity;if(Zt.dfgLUT!==void 0)Zt.dfgLUT.value=Hy();if(Bi){if(ut.setValue(k,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights)Yp(Zt,cs);if(me&&W.fog===!0)ee.refreshFogUniforms(Zt,me);if(ee.refreshMaterialUniforms(Zt,W,ce,se,w.state.transmissionRenderTarget[v.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let Dt=T,Ht=0;for(let ri of w.state.lightProbeGridArray){if(ri.texture===null)continue;Dt.textures[Ht]=ri.texture,Dt.min[Ht]=ri.boundingBox.min,Dt.max[Ht]=ri.boundingBox.max,Dt.resolution[Ht]=ri.resolution,Dt.intensity[Ht]=ri.intensity,Ht++}for(let ri in Dt)Dt[ri].length=Ht;Zt.probesSH.value=Dt.textures,Zt.probesMin.value=Dt.min,Zt.probesMax.value=Dt.max,Zt.probesResolution.value=Dt.resolution,Zt.probesIntensity.value=Dt.intensity}Qr.upload(k,fu(Ce),Zt,Je)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)Qr.upload(k,fu(Ce),Zt,Je),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)ut.setValue(k,"center",q.center);if(ut.setValue(k,"modelViewMatrix",q.modelViewMatrix),ut.setValue(k,"normalMatrix",q.normalMatrix),ut.setValue(k,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Dt=W.uniformsGroups;for(let Ht=0,ri=Dt.length;Ht<ri;Ht++){let gu=Dt[Ht];ve.update(gu,en),ve.bind(gu,en)}}return en}function Yp(v,B){v.ambientLightColor.needsUpdate=B,v.sunLights.needsUpdate=B,v.sunLightShadows.needsUpdate=B,v.directionalLights.needsUpdate=B,v.directionalLightShadows.needsUpdate=B,v.pointLights.needsUpdate=B,v.pointLightShadows.needsUpdate=B,v.spotLights.needsUpdate=B,v.spotLightShadows.needsUpdate=B,v.rectAreaLights.needsUpdate=B,v.hemisphereLights.needsUpdate=B}function $p(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(v,B,Y){let W=Ve.get(v);if(W.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;Ve.get(v.texture).__webglTexture=B,Ve.get(v.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,B){let Y=Ve.get(v);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(v,B=0,Y=0){U=v,H=B,F=Y;let W=null,q=!1,me=!1;if(v){let ge=Ve.get(v);if(ge.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(k.FRAMEBUFFER,ge.__webglFramebuffer),Z.copy(v.viewport),ye.copy(v.scissor),oe=v.scissorTest,xe.viewport(Z),xe.scissor(ye),xe.setScissorTest(oe),G=-1;return}else if(ge.__webglFramebuffer===void 0)Je.setupRenderTarget(v);else if(ge.__hasExternalTextures)Je.rebindTextures(v,Ve.get(v.texture).__webglTexture,Ve.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let We=v.depthTexture;if(ge.__boundDepthTexture!==We){if(We!==null&&Ve.has(We)&&(v.width!==We.image.width||v.height!==We.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(v)}}let we=v.texture;if(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)me=!0;let Fe=Ve.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Fe[B]))W=Fe[B][Y];else W=Fe[B];q=!0}else if(v.samples>0&&Je.useMultisampledRTT(v)===!1)W=Ve.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Fe))W=Fe[Y];else W=Fe;Z.copy(v.viewport),ye.copy(v.scissor),oe=v.scissorTest}else Z.copy(De).multiplyScalar(ce).round(),ye.copy(Ne).multiplyScalar(ce).round(),oe=Ze;if(Y!==0)W=C;if(xe.bindFramebuffer(k.FRAMEBUFFER,W))xe.drawBuffers(v,W);if(xe.viewport(Z),xe.scissor(ye),xe.setScissorTest(oe),q){let ge=Ve.get(v.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,ge.__webglTexture,Y)}else if(me){let ge=B;for(let we=0;we<v.textures.length;we++){let Fe=Ve.get(v.textures[we]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+we,Fe.__webglTexture,Y,ge)}}else if(v!==null&&Y!==0){let ge=Ve.get(v.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ge.__webglTexture,Y)}G=-1};function mu(v){let B=Ve.get(v);if(B.__readFormat!==v.format||B.__readType!==v.type)B.__readFormat=v.format,B.__readType=v.type,B.__formatReadable=$t.textureFormatReadable(v.format),B.__typeReadable=$t.textureTypeReadable(v.type);return B}if(this.readRenderTargetPixels=function(v,B,Y,W,q,me,Re,ge=0){if(!(v&&v.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ve.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Re!==void 0)we=we[Re];if(Array.isArray(we))we=we[0];if(we){let Fe=xe.getBoundFramebuffer(k.READ_FRAMEBUFFER);xe.bindFramebuffer(k.READ_FRAMEBUFFER,we);try{let We=v.textures[ge],{format:at,type:Pe}=We;if(v.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+ge);let rt=mu(We);if(rt.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(B>=0&&B<=v.width-W&&(Y>=0&&Y<=v.height-q))k.readPixels(B,Y,W,q,te.convert(at),te.convert(Pe),me)}finally{xe.bindFramebuffer(k.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(v,B,Y,W,q,me,Re,ge=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ve.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Re!==void 0)we=we[Re];if(Array.isArray(we))we=we[0];if(we)if(B>=0&&B<=v.width-W&&(Y>=0&&Y<=v.height-q)){let Fe=xe.getBoundFramebuffer(k.READ_FRAMEBUFFER);xe.bindFramebuffer(k.READ_FRAMEBUFFER,we);let We=v.textures[ge],{format:at,type:Pe}=We;if(v.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+ge);let rt=mu(We);if(rt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ut),k.bufferData(k.PIXEL_PACK_BUFFER,me.byteLength,k.STREAM_READ),k.readPixels(B,Y,W,q,te.convert(at),te.convert(Pe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(k.READ_FRAMEBUFFER,Fe);let Rt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Yd(k,Rt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ut),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,me),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ut),k.deleteSync(Rt),me}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,B=null,Y=0){let W=Math.pow(2,-Y),q=Math.floor(v.image.width*W),me=Math.floor(v.image.height*W),Re=B!==null?B.x:0,ge=B!==null?B.y:0;Je.setTexture2D(v,0),xe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Re,ge,q,me),xe.unbindTexture()},this.copyTextureToTexture=function(v,B,Y=null,W=null,q=0,me=0){let Re,ge,we,Fe,We,at,Pe,rt,Ut,Rt=v.isCompressedTexture?v.mipmaps[me]:v.image;if(Y!==null)Re=Y.max.x-Y.min.x,ge=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,Fe=Y.min.x,We=Y.min.y,at=Y.isBox3?Y.min.z:0;else{let ut=Math.pow(2,-q);if(Re=Math.floor(v.width*ut),ge=Math.floor(v.height*ut),v.isDataArrayTexture)we=Rt.depth;else if(v.isData3DTexture)we=Math.floor(Rt.depth*ut);else we=1;Fe=0,We=0,at=0}if(W!==null)Pe=W.x,rt=W.y,Ut=W.z;else Pe=0,rt=0,Ut=0;let wt=te.convert(B.format),Qt=te.convert(B.type),Ce;if(B.isData3DTexture)Je.setTexture3D(B,0),Ce=k.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)Je.setTexture2DArray(B,0),Ce=k.TEXTURE_2D_ARRAY;else Je.setTexture2D(B,0),Ce=k.TEXTURE_2D;xe.activeTexture(k.TEXTURE0),xe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),xe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),xe.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let hn=xe.getParameter(k.UNPACK_ROW_LENGTH),ft=xe.getParameter(k.UNPACK_IMAGE_HEIGHT),ls=xe.getParameter(k.UNPACK_SKIP_PIXELS),en=xe.getParameter(k.UNPACK_SKIP_ROWS),Co=xe.getParameter(k.UNPACK_SKIP_IMAGES);xe.pixelStorei(k.UNPACK_ROW_LENGTH,Rt.width),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Rt.height),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,Fe),xe.pixelStorei(k.UNPACK_SKIP_ROWS,We),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,at);let Bi=v.isDataArrayTexture||v.isData3DTexture,cs=B.isDataArrayTexture||B.isData3DTexture;if(v.isDepthTexture){let ut=Ve.get(v),Zt=Ve.get(B),Yn=Ve.get(ut.__renderTarget),Dt=Ve.get(Zt.__renderTarget);xe.bindFramebuffer(k.READ_FRAMEBUFFER,Yn.__webglFramebuffer),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ht=0;Ht<we;Ht++){if(Bi)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ve.get(v).__webglTexture,q,at+Ht),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ve.get(B).__webglTexture,me,Ut+Ht);k.blitFramebuffer(Fe,We,Fe+Re,We+ge,Pe,rt,Pe+Re,rt+ge,k.DEPTH_BUFFER_BIT,k.NEAREST)}xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||v.isRenderTargetTexture||Ve.has(v)){let ut=Ve.get(v),Zt=Ve.get(B);xe.bindFramebuffer(k.READ_FRAMEBUFFER,P),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,O);for(let Yn=0;Yn<we;Yn++){if(Bi)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ut.__webglTexture,q,at+Yn);else k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ut.__webglTexture,q);if(cs)k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Zt.__webglTexture,me,Ut+Yn);else k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Zt.__webglTexture,me);if(q!==0)k.blitFramebuffer(Fe,We,Fe+Re,We+ge,Pe,rt,Pe+Re,rt+ge,k.COLOR_BUFFER_BIT,k.NEAREST);else if(cs)k.copyTexSubImage3D(Ce,me,Pe,rt,Ut+Yn,Fe,We,Re,ge);else k.copyTexSubImage2D(Ce,me,Pe,rt,Fe,We,Re,ge)}xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(cs)if(v.isDataTexture||v.isData3DTexture)k.texSubImage3D(Ce,me,Pe,rt,Ut,Re,ge,we,wt,Qt,Rt.data);else if(B.isCompressedArrayTexture)k.compressedTexSubImage3D(Ce,me,Pe,rt,Ut,Rt.width,Rt.height,we,wt,Rt.data);else k.texSubImage3D(Ce,me,Pe,rt,Ut,Re,ge,we,wt,Qt,Rt);else if(v.isDataTexture)k.texSubImage2D(k.TEXTURE_2D,me,Pe,rt,Re,ge,wt,Qt,Rt.data);else if(v.isCompressedTexture)k.compressedTexSubImage2D(k.TEXTURE_2D,me,Pe,rt,Rt.width,Rt.height,wt,Rt.data);else k.texSubImage2D(k.TEXTURE_2D,me,Pe,rt,Re,ge,wt,Qt,Rt);if(xe.pixelStorei(k.UNPACK_ROW_LENGTH,hn),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ft),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,ls),xe.pixelStorei(k.UNPACK_SKIP_ROWS,en),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,Co),me===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0)k.generateMipmap(Ce);xe.unbindTexture()},this.initRenderTarget=function(v){if(Ve.get(v).__webglFramebuffer===void 0)Je.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)Je.setTextureCube(v,0);else if(v.isData3DTexture)Je.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)Je.setTexture2DArray(v,0);else Je.setTexture2D(v,0);xe.unbindTexture()},this.resetState=function(){H=0,F=0,U=null,xe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}var qf={type:"change"},Ch={type:"start"},$f={type:"end"},Ha=new Yr,Yf=new Dn,Vy=Math.cos(70*qc.DEG2RAD),Xt=new N,mn=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rh=0.000001;class Ph extends Ua{constructor(e,t=null){super(e,t);if(this.state=pt.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vi.ROTATE,MIDDLE:Vi.DOLLY,RIGHT:Vi.PAN},this.touches={ONE:Wi.ROTATE,TWO:Wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new dn,this._lastTargetPosition=new N,this._quat=new dn().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Jr,this._sphericalDelta=new Jr,this._scale=1,this._panOffset=new N,this._rotateStart=new Ae,this._rotateEnd=new Ae,this._rotateDelta=new Ae,this._panStart=new Ae,this._panEnd=new Ae,this._panDelta=new Ae,this._dollyStart=new Ae,this._dollyEnd=new Ae,this._dollyDelta=new Ae,this._dollyDirection=new N,this._mouse=new Ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Xy.bind(this),this._onPointerDown=Wy.bind(this),this._onPointerUp=qy.bind(this),this._onContextMenu=Qy.bind(this),this._onMouseWheel=Zy.bind(this),this._onKeyDown=Jy.bind(this),this._onTouchStart=Ky.bind(this),this._onTouchMove=jy.bind(this),this._onMouseDown=Yy.bind(this),this._onMouseMove=$y.bind(this),this._interceptControlDown=ev.bind(this),this._interceptControlUp=tv.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(e){if(this._cursorStyle=e,e==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=pt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(qf),this.update(),this.state=pt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;if(Xt.copy(t).sub(this.target),Xt.applyQuaternion(this._quat),this._spherical.setFromVector3(Xt),this.autoRotate&&this.state===pt.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=mn;else if(n>Math.PI)n-=mn;if(i<-Math.PI)i+=mn;else if(i>Math.PI)i-=mn;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Xt.setFromSpherical(this._spherical),Xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Xt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=Xt.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new N(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=Xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(Ha.origin.copy(this.object.position),Ha.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ha.direction))<Vy)this.object.lookAt(this.target);else Yf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ha.intersectPlane(Yf,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Rh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rh||this._lastTargetPosition.distanceToSquared(this.target)>Rh)return this.dispatchEvent(qf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return mn/60*this.autoRotateSpeed*e;else return mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Xt.setFromMatrixColumn(t,0),Xt.multiplyScalar(-e),this._panOffset.add(Xt)}_panUp(e,t){if(this.screenSpacePanning===!0)Xt.setFromMatrixColumn(t,1);else Xt.setFromMatrixColumn(t,0),Xt.crossVectors(this.object.up,Xt);Xt.multiplyScalar(e),this._panOffset.add(Xt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Xt.copy(i).sub(this.target);let s=Xt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(mn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-mn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(mn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-mn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,o=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Ae,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function Wy(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function Xy(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function qy(e){switch(this._removePointer(e),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($f),this.state=pt.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function Yy(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=pt.DOLLY;break;case Vi.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=pt.ROTATE}break;case Vi.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=pt.PAN}break;default:this.state=pt.NONE}if(this.state!==pt.NONE)this.dispatchEvent(Ch)}function $y(e){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Zy(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE)return;e.preventDefault(),this.dispatchEvent(Ch),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent($f)}function Jy(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function Ky(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Wi.ROTATE:if(this.enableRotate===!1){this.state=pt.NONE;break}this._handleTouchStartRotate(e),this.state=pt.TOUCH_ROTATE;break;case Wi.PAN:if(this.enablePan===!1){this.state=pt.NONE;break}this._handleTouchStartPan(e),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case Wi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=pt.TOUCH_DOLLY_PAN;break;case Wi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}if(this.state!==pt.NONE)this.dispatchEvent(Ch)}function jy(e){switch(this._trackPointer(e),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=pt.NONE}}function Qy(e){if(this.enabled===!1)return;e.preventDefault()}function ev(e){if(e.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function tv(e){if(e.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class Ih extends sr{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let e=new Fn;e.deleteAttribute("uv");let t=new ws({side:rn}),n=new ws,i=new Da(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new Ft(e,t);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new xa(e,n,6),o=new un;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new Ft(e,lr(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new Ft(e,lr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new Ft(e,lr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let h=new Ft(e,lr(43));h.position.set(-0.462,8.89,14.52),h.scale.set(4.38,5.441,0.088),this.add(h);let f=new Ft(e,lr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,0.1),this.add(f);let u=new Ft(e,lr(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){super.dispose();let e=new Set;this.traverse((t)=>{if(t.isMesh)e.add(t.geometry),e.add(t.material)});for(let t of e)t.dispose()}}function lr(e){return new Ea({color:0,emissive:16777215,emissiveIntensity:e})}var eo=new N;function Bn(e,t,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;eo.copy(t),eo[i]=0,eo.normalize();let c=0.5*o/(o+a),h=1-eo.angleTo(e)/l;if(Math.sign(eo[n])===1)return h*c;else return a/(o+a)+c+c*(1-h)}class Va extends Fn{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new N,l=new N,c=new N(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,_=new N,b=0.5/r;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*b,l.y-=Math.sign(l.y)*b,l.z-=Math.sign(l.z)*b,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*s,h[p+1]=c.y*Math.sign(a.y)+l.y*s,h[p+2]=c.z*Math.sign(a.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),u[m+0]=Bn(_,l,"z","y",s,n),u[m+1]=1-Bn(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),u[m+0]=1-Bn(_,l,"z","y",s,n),u[m+1]=1-Bn(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),u[m+0]=1-Bn(_,l,"x","z",s,e),u[m+1]=Bn(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),u[m+0]=1-Bn(_,l,"x","z",s,e),u[m+1]=1-Bn(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),u[m+0]=1-Bn(_,l,"x","y",s,e),u[m+1]=1-Bn(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),u[m+0]=Bn(_,l,"x","y",s,e),u[m+1]=1-Bn(_,l,"y","x",s,t);break}}static fromJSON(e){return new Va(e.width,e.height,e.depth,e.segments,e.radius)}}var Le=Math.PI,ie=(e,t=0.6,n=0,i={})=>new ws({color:e,roughness:t,metalness:n,...i}),Ot=ie(1513243,0.55),to=ie(2368554,0.7),gt=ie(11843775,0.3,0.95),ti=ie(14725194,0.3,0.95),gn=ie(1118484,0.4),En=ie(11580603,0.35,0.9),gi=ie(15921902,0.5),_e=(e,t,n,i=0)=>i?new Va(e,t,n,3,i):new Fn(e,t,n),Oe=(e,t,n=32,i=e)=>new Zi(e,i,t,n),X=(e,t,n,i=0,s=0,r=0)=>{let o=new Ft(t,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,e.add(o),o},nv=24,qt=(e,t,n,i=nv)=>{let s=document.createElement("canvas");s.width=e*i,s.height=t*i;let r=s.getContext("2d"),o=new ba(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,e,t),r.textBaseline="middle",n(r,e,t),o.needsUpdate=!0},o.userData.go(),o.colorSpace=Vr,o.anisotropy=8,o},$e=(e,t,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{e.save(),e.translate(n,i),e.rotate(a),e.fillStyle=r,e.font=`700 ${s}px Cove,Menlo,monospace`,e.textAlign=o,e.fillText(t,0,0),e.restore()},Fi=(e,t,n,i,s,r=1.6,o)=>{let a=ie(i,0.5),l=(c)=>ie(16777215,0.45,0.05,{map:qt(t,n,(h)=>{h.fillStyle="#"+new nt(i).getHexString(),h.fillRect(0,0,t,n),c(h,t,n)})});return X(e,_e(t,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},cr=(e,t,n,i=0.85,s="#d8b25a")=>{e.fillStyle=s,e.beginPath(),e.arc(t,n,i,0,7),e.fill(),e.fillStyle="#1a1a1a",e.beginPath(),e.arc(t,n,i*0.5,0,7),e.fill()},Wa=(e,t,n,i=1.6,s=0.8,r=gn)=>{X(e,_e(i,0.6,s),r,t,0.3,n),X(e,_e(i*0.22,0.64,s),En,t-i*0.4,0.32,n),X(e,_e(i*0.22,0.64,s),En,t+i*0.4,0.32,n)},Zf=(e)=>e.traverse((t)=>{for(let n of[].concat(t.material||[]))n.map?.userData.go?.()});function Jf(e=470,t=330){return X(new He,_e(e,3,t,1.4),[0,0,1,0,0,0].map((n)=>n?ie(16777215,0.85,0,{map:qt(e/10,t/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):ie(1906744,0.9)),0,-1.5,8)}function Kf(e,t){let n=new Eh({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=sa,n.toneMapping=kr,n.toneMappingExposure=0.82,e.prepend(n.domElement);let i=new sr;i.background=new nt(1380395),i.environment=new rr(n).fromScene(new Ih,0.04).texture,i.environmentIntensity=0.55;let s=new sn(30,1,5,4000),r=new Ph(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new Na(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-t,right:t,top:t*0.8,bottom:-t*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var io="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),so="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),Be=(e)=>(e-12.5)*2.54,ct=(e)=>(e-9.5)*2.54,Xa=(e)=>23-e,Ke={pinBack:1,sockBack:3,sockFront:13,pinFront:15,extra:16,power:18},_n={"5V":[1,6],"3V3":[8,11],GND:[13,24]},Dh=[{k:"mic",n:"Microphone",c:16762967,p:{WS:"4",SCK:"5",SD:"6"}},{k:"amp",n:"Amplifier",c:15763770,p:{DIN:"7",BCLK:"15",LRC:"16"}},{k:"blue",n:"Blue button",c:3516392,p:{A:"17"}},{k:"led",n:"Light bar",c:15329774,p:{DIN:"18"}},{k:"knob",n:"Knob press",c:4177762,p:{SW:"8"}},{k:"touch",n:"Touch",c:10124266,p:{T_IRQ:"12",T_DO:"13",T_CS:"14"}},{k:"turn",n:"Knob",c:4177762,p:{CLK:"1",DT:"2"}},{k:"screen",n:"Screen",c:15229108,p:{LED:"42",CS:"41",DC:"40",RESET:"39"}},{k:"red",n:"Red button",c:14826318,p:{A:"38"}},{k:"bus",n:"Screen and touch",c:15229108,p:{SCK:"21",SDI:"47",T_CLK:"21b",T_DIN:"47b"}}],iv=[...new Set(Dh.flatMap((e)=>Object.values(e.p)).map((e)=>e.replace("b","")))],sv=["21","47"],hr=(e)=>{let t=io.indexOf(e);return t>=0?{c:Xa(t),r:Ke.pinBack,s:Ke.sockBack}:{c:Xa(so.indexOf(e)),r:Ke.pinFront,s:Ke.sockFront}},Ya=iv.map((e)=>({v:e,...hr(e),e:sv.includes(e)?Ke.extra:hr(e).r})).sort((e,t)=>e.r-t.r||t.c-e.c),Lh=[[9,12,Ke.pinBack],[3,4,Ke.pinBack],[7,14,Ke.pinFront],[2,6,Ke.pinFront],[2,6,Ke.extra],...Object.values(_n).map(([e,t])=>[t-e+1,e,Ke.power])],Nh=[Ke.sockBack,Ke.sockFront].flatMap((e)=>[...new Set([2,23,...e==Ke.sockBack?[3]:[],...Ya.filter((t)=>t.s==e).map((t)=>t.c)])].sort((t,n)=>t-n).map((t)=>[t,e])),Uh=[["w_5v","5V",[3,Ke.sockBack],[1,Ke.power],55],["w_3v3","3V3",[23,Ke.sockBack],[11,Ke.power],65],["w_gnd","GND",[23,Ke.sockFront],[23,Ke.power],20]],_i=(e,t)=>String.fromCharCode(83-t)+e,ro=(e)=>[+e.slice(1),83-e.charCodeAt(0)],qa=(e,t)=>(t==Ke.sockBack?io:so)[23-e],no=(e,t)=>[_i(e,t),"ESP32 socket, "+(/^\d/.test(qa(e,t))?"pin ":"")+qa(e,t)],ji=(e,t)=>[_i(t,Ke.power),e+" row"],rv=(e,t)=>e==t,jf=(e)=>{let t=(i)=>Nh.some((s)=>s[0]==i&&s[1]==e),n=[];for(let i=22;i>=2;i--)if((t(i)||t(i+1))&&!rv(qa(i,e),qa(i+1,e)))n.push([...no(i+1,e),...no(i,e),[]]);return n},Qf=(e)=>Ya.flatMap((t,n)=>t.s!=e?[]:[[...no(t.c,e),_i(t.c,t.r),"wire pin "+t.v,["links:"+n]],...t.e!=t.r?[[...no(t.c,e),_i(t.c,t.e),"second wire pin "+t.v,["links:"+n]]]:[]]),UM=[{k:"jback",n:"Back row: pin wires",ok:1,step:8,p:Qf(Ke.sockBack)},{k:"jfront",n:"Front row: pin wires",ok:1,step:8,p:Qf(Ke.sockFront)},{k:"nback",n:"Back row: neighbours",step:8,p:jf(Ke.sockBack)},{k:"nfront",n:"Front row: neighbours",step:8,p:jf(Ke.sockFront)},{k:"rails",n:"The 3 power rows, end to end",ok:1,step:11,p:Object.entries(_n).map(([e,[t,n]],i)=>[_i(t,Ke.power),e+" row, first pin",_i(n,Ke.power),e+" row, last pin",["rails:"+i]])},{k:"feeds",n:"ESP32 sockets to the power rows",ok:1,step:11,p:Uh.map(([e,t,[n,i]])=>[...no(n,i),...ji(t,t=="GND"?13:t=="3V3"?8:6),[e]])},{k:"apart",n:"Power rows apart",step:11,p:[[...ji("5V",5),...ji("GND",16),[]],[...ji("3V3",10),...ji("GND",14),[]],[...ji("5V",6),...ji("3V3",8),[]],[_i(6,Ke.extra),"second wire pin 21",...ji("5V",6),[]]]}];var ep=(e)=>String.fromCharCode(64+e),tp=Math.PI,np=(e,t,n,i,s,r,o)=>{e.fillStyle=r,e.beginPath(),e.arc(t,n,i,0,7),e.fill(),e.fillStyle=o,e.beginPath(),e.arc(t,n,s,0,7),e.fill()},ov=(e,t,n,i,s)=>{for(let r=1;r<=24;r++)for(let o=1;o<=18;o++)np(e,35+Be(r),t(ct(o)),0.92,s,"#e9ecea","#0b2018");e.fillStyle=n;for(let r of[i,70-i])for(let o=2;o<=17;o++)e.beginPath(),e.roundRect(r-1.5,t(ct(o))-0.85,3,1.7,0.85),e.fill();for(let r of[2.7,67.3])for(let o of[2.7,47.3])np(e,r,o,1.45,1.1,"#cfe3d8","#0b2018")};var Fh={color:675125,col:(e)=>String(e),row:(e)=>ep(19-e),face(e,t){if(ov(e,(n)=>25+(t?-n:n),"#c9cfcb",2.2,0.58),t)return;for(let n=1;n<=24;n++)$e(e,String(n),35+Be(n),48.5,1.25,"#a9d3bd","center",-tp/2);for(let n=1;n<=18;n++)$e(e,ep(19-n),4.45,25+ct(n),1.15,"#a9d3bd","center",-tp/2);$e(e,"50X70MM",42.3,1.45,1.6,"#e2f2ea")}};var ip=(e,t,n)=>X(e,Oe(0.35,1.5,14,0.95),En,Be(t),-2.3,ct(n)).rotation.x=Le,sp=(e,t,n,i,s)=>{for(let r=0;r<n;r++){let o=Be(t+r),a=ct(i);if(s)X(e,_e(2.44,8.5,2.5),Ot,o,4.25,a),X(e,_e(1.1,0.2,1.1),ie(328966,0.9),o,8.5,a),X(e,_e(0.6,3.4,0.3),ti,o,-1.5,a);else X(e,_e(2.44,2.5,2.5),Ot,o,1.25,a),X(e,_e(0.64,8.5,0.64),ti,o,4.25,a),X(e,_e(0.64,3.2,0.64),ti,o,-1.5,a)}},rp=ie(13666894,0.35,0.85),av={"5V":"#ff5d73","3V3":"#ff9f5a",GND:"#b9aef0"},lv=(e)=>"#"+e.toString(16).padStart(6,"0"),cv={w_5v:14826318,w_3v3:15911244,w_gnd:2894390},hv={w_5v:[[1,5],[1,15]],w_3v3:[[11,8.4],[11,15]],w_gnd:[[23.35,14.5],[23.35,16.5]]},ur=(e,t,n,i=-2.5,s=1.05)=>{let r=X(e,new An(s,16,12),En,Be(t),i,ct(n));return r.scale.y=0.8,r},oo=()=>{let e=new He,t=(s)=>Be(Xa(s)),n=(s,r,o,a)=>r.forEach((l,c)=>{cr(s,31.5+t(c),o),$e(s,l,31.5+t(c),o+a*2.9,l.length>2?1.12:1.45,"#fff","center",-Le/2)});Fi(e,63,28,1381658,(s)=>{n(s,io,1.3,1),n(s,so,26.7,-1),$e(s,"USB",4.6,14,1.2,"#fff","center",-Le/2)},1.4),X(e,_e(18,3.1,17.4,0.5),gt,17.4,1.55,0),X(e,_e(6.4,0.8,18),ie(1908002,0.6),29.6,0.4,0);let i=X(e,new Tn(16,15),ie(16777215,0.4,0.5,{map:qt(16,15,(s)=>{s.fillStyle="#c9ccd1",s.fillRect(0,0,16,15),$e(s,"ESP32-S3-WROOM-1",8,5,1.35,"#333"),$e(s,"MCN16R8",8,8,1.6,"#333"),$e(s,"FCC ID",8,11,1,"#555")})}),17.4,3.13,0);i.rotation.x=-Le/2;for(let s of[-6.2,6.2])X(e,_e(7.6,3.2,9,1.3),gt,-29.4,1.7,s),X(e,_e(0.3,1.7,6.6,0.1),gn,-33.25,1.7,s);for(let s of[-3.7,3.7])X(e,_e(3.6,1.6,3.6,0.3),gt,-7,0.8,s),X(e,Oe(0.95,0.7),gn,-7,1.9,s);X(e,_e(5,1.6,5,0.3),gi,-15,0.8,-5),X(e,_e(5,1,5),gn,-20.5,0.5,-1.5),X(e,_e(4,0.9,4),gn,-14,0.45,4);for(let[s,r]of[[-22,6],[-19,6],[-9,7],[-2,1],[1,6],[1,-6],[-22,-7],[2,2]])Wa(e,s,r);for(let s of[-12.7,12.7])for(let r=0;r<22;r++)X(e,Oe(0.75,0.9,10),En,t(r),0.4,s),X(e,_e(0.6,6,0.6),ti,t(r),-3.6,s),X(e,_e(2.44,2.5,2.5),ie(15254058,0.5),t(r),-2.65,s);return e};function op(e){e("marks",(t)=>{let n=X(t,new Tn(70,50),ie(16777215,0.5,0,{transparent:!0,map:qt(70,50,(i)=>{let s=(r,o,a,l,c)=>{i.strokeStyle=c,i.lineWidth=0.55,i.strokeRect(35+Be(r)-1.55,25+ct(a)-1.6,Be(o)-Be(r)+3.1,ct(l)-ct(a)+3.2)};for(let r of Dh){let o=Object.values(r.p).map((l)=>hr(l.replace("b",""))),a=o.map((l)=>l.c);s(Math.min(...a)+0.12,Math.max(...a)-0.12,o[0].r,r.k=="bus"?Ke.extra:o[0].r,lv(r.c))}for(let r in _n)s(..._n[r],Ke.power,Ke.power,av[r])})}),0,0.06,0);n.rotation.x=-Le/2,n.castShadow=!1}),e("sockets",(t)=>{for(let n of[Ke.sockBack,Ke.sockFront]){let i=new He;sp(i,2,22,n,1),t.add(i)}}),e("sockJoints",(t)=>{for(let[n,i]of Nh)ip(t,n,i)}),e("pins",(t)=>{for(let[n,i,s]of Lh){let r=new He;sp(r,i,n,s),t.add(r)}}),e("pinJoints",(t)=>{for(let[n,i,s]of Lh)for(let r=0;r<n;r++)ip(t,i+r,s)}),e("links",(t)=>{for(let n of Ya){let i=new He,s=Math.min(ct(n.s),ct(n.e)),r=Math.max(ct(n.s),ct(n.e));if(X(i,Oe(0.38,r-s+1.4,12),rp,Be(n.c),-2.75,(s+r)/2).rotation.x=Le/2,ur(i,n.c,n.s),ur(i,n.c,n.r),n.e!=n.r)ur(i,n.c,n.e);t.add(i)}}),e("rails",(t)=>{for(let n in _n){let[i,s]=_n[n],r=new He;X(r,Oe(0.45,Be(s)-Be(i)+1.6,12),rp,(Be(i)+Be(s))/2,-2.75,ct(Ke.power)).rotation.z=Le/2,t.add(r)}}),e("railDots",(t)=>{for(let n in _n)for(let i=_n[n][0];i<=_n[n][1];i++)ur(t,i,Ke.power)});for(let[t,,n,i]of Uh)e(t,(s)=>{let r=([a,l],c)=>new N(Be(a),c,ct(l)),o=new Ji([r(n,-2.6),...hv[t].map((a)=>r(a,-4.5)),r(i,-2.9)],!1,"centripetal");X(s,new Ki(o,72,0.85,12),ie(cv[t],0.45)),ur(s,...n,-2.7,1.15),ur(s,...i,-3,1.15)})}var ze=(e,t,n)=>{let i=Math.max(0,Math.min(1,(e-t)/(n-t)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function ap({G:e,P:t,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:h,sc:f,cam:u,ctl:g}=Kf(l,o),_=Jf(...a);_.position.z=6,f.add(_,e);for(let se in n)f.add(n[se]);let b=ie(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),p=new Map,m=new N;e.traverse((se)=>se.isMesh&&p.set(se,se.material));let M=0,T=0,S=0,w=0,A=!1,d=0,x=!1,R=0,L=()=>s[M],D=()=>L().play?.d||0,C=()=>{let se=L();for(let ce in t)t[ce].visible=se.on.includes(ce);for(let ce in n)n[ce].visible=se.loose==ce;e.traverse((ce)=>{if(ce.isMesh)ce.material=p.get(ce)});for(let ce of se.hot||[])t[ce].traverse((fe)=>{if(fe.isMesh)fe.material=b})},P=()=>{e.rotation.x=T*Le,e.position.set(0,9+T*13+Math.sin(T*Le)*22,L().z||0),e.updateMatrixWorld(!0)},O=()=>{let{clientWidth:se,clientHeight:ce}=l,fe=[...L().lab||[],...L().say?.(d)||[]].map(([qe,De,Ne,Ze,tt])=>[qe,e.localToWorld(new N(De,Ne,Ze)),tt]);for(let[qe,De,Ne,Ze]of i)if(n[Ze].visible)De.updateWorldMatrix(!0,!1),fe.push([qe,De.localToWorld(Ne.clone())]);c.innerHTML=fe.map(([qe,De,Ne])=>{m.copy(De).project(u);let Ze=qe.length*4.4+12;return`<span class="${Ne||""}" style="left:${Math.max(Ze,Math.min(se-Ze,(m.x+1)/2*se)).toFixed(1)}px;top:${((1-m.y)/2*ce).toFixed(1)}px">${qe}</span>`}).join("")},H=new sn(24,1,5,500),F=()=>{let se=L().zoom?.(d);if(!se?.length)return;let{clientWidth:ce,clientHeight:fe}=l,qe=Math.round(Math.min(190,ce*0.27,fe*0.34)),De=Math.round(qe*0.86),Ne="";h.setScissorTest(!0),se.forEach((Ze,tt)=>{let ot=se.length>1?qe:qe*2+10,Mt=Ze.right?ce-10-ot:10+tt*(ot+10),It=Ze.low?fe-De-98:10,Bt=e.localToWorld(new N(...Ze.p));H.aspect=ot/De,H.position.copy(Bt).add(new N(0,0.95,0.3).normalize().multiplyScalar(Ze.w/H.aspect/2/Math.tan(H.fov*Le/360))),H.lookAt(Bt),H.updateProjectionMatrix(),H.updateMatrixWorld(),h.setViewport(Mt,fe-It-De,ot,De),h.setScissor(Mt,fe-It-De,ot,De),h.render(f,H),Ne+=`<div class="cu ${Ze.c||""}" style="left:${Mt}px;top:${It}px;width:${ot}px;height:${De}px"><b>${Ze.q}</b></div>`+(Ze.marks||[]).map(([At,Gt,...ln])=>(m.copy(e.localToWorld(new N(...ln))).project(H),`<span class="mk" style="left:${(Mt+(m.x+1)/2*ot+Gt*ot*0.2).toFixed(1)}px;top:${(It+(1-m.y)/2*De).toFixed(1)}px">${At}</span>`)).join("")}),h.setScissorTest(!1),h.setViewport(0,0,ce,fe),c.insertAdjacentHTML("beforeend",Ne)},U=()=>{w||=requestAnimationFrame(()=>{w=0,h.render(f,u),O(),F()})};g.addEventListener("change",U),g.addEventListener("start",()=>A=!0);let G=()=>{},z=()=>{},Z=(se)=>{G(L().on),d=Math.max(0,Math.min(D(),se)),L().play?.f(d),z(),e.updateMatrixWorld(!0),r(D()?d/D():1,x),U()},ye=(se)=>{if(!x)return;let ce=Math.min(0.25,(se-R)/1000);if(R=se,d+ce>=D())x=!1;if(Z(d+ce),x)requestAnimationFrame(ye)},oe=()=>{if(!D())return;if(d>=D())Z(0);x=!0,R=performance.now(),r(d/D(),x),requestAnimationFrame(ye)},K=()=>{x=!1,r(D()?d/D():1,x)},re=()=>{let se=L(),ce=l.clientWidth/l.clientHeight,[fe,qe,De,Ne=0,Ze=6]=se.view||[94,84,2],tt=new N(Ne,Ze,De),ot=Math.max(qe,fe/ce)/2/Math.tan(u.fov*Le/360)*1.06;return[tt.clone().addScaledVector((se.dir?new N(...se.dir):new N(0,1,T>0.5?0.34:se.tilt??0.8)).normalize(),ot),tt]};function Te(se=850,ce){cancelAnimationFrame(S);let fe=T,qe=L().flip?1:0;T=qe,P();let[De,Ne]=re(),Ze=u.position.clone(),tt=g.target.clone(),ot=(Bt)=>{T=fe+(qe-fe)*Bt,P(),u.position.lerpVectors(Ze,De,Bt),g.target.lerpVectors(tt,Ne,Bt),g.update(),U()};if(!se)return ot(1),ce?.();ot(0);let Mt=performance.now(),It=(Bt)=>{let At=Math.max(0,Math.min(1,(Bt-Mt)/se));if(ot(ze(At,0,1)),At<1)S=requestAnimationFrame(It);else ce?.()};S=requestAnimationFrame(It)}return new ResizeObserver(()=>{let{clientWidth:se,clientHeight:ce}=l;if(!se||!ce)return;if(h.setSize(se,ce,!1),u.aspect=se/ce,u.updateProjectionMatrix(),!A)Te(0);U()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{Zf(f),U()}),C(),P(),{STEPS:s,onPose(se,ce){G=se,z=ce},repose(){Z(d)},info:()=>{let se=performance.now();return h.render(f,u),h.getContext().finish(),[+(performance.now()-se).toFixed(1),h.info.render.calls]},at:Z,play:oe,pause:K,get f(){return T},get t(){return d},get d(){return D()},get on(){return x},toggle(){x?K():oe()},home(){A=!1,Te(600)},step(se,ce=!0){let fe=!!L().loose!=!!s[se].loose||!!L().far!=!!s[se].far;K(),L().play?.f(D()),M=se,A=!1,d=0,C(),Z(ce?0:D()),Te(fe?0:850,()=>{if(ce&&M==se)oe()})}}}var Oh=new He,ae={};var yt=(e,t)=>{let n=new He;t(n),Oh.add(n),ae[e]=n},lp=(e)=>{yt("board",(t)=>Fi(t,70,50,e.color,(n)=>e.face(n),1.6,(n)=>e.face(n,!0))),yt("ruler",(t)=>{for(let n of[1,-1]){let i=X(t,new Tn(84,62),ie(16777215,0.6,0,{transparent:!0,map:qt(84,62,(s)=>{for(let r=1;r<=24;r++)for(let o of[2.6,59.4]){let a=e.col(r,n<0);$e(s,a,42+Be(r),o,a.length>1?1.75:2.1,"#ffc857")}for(let r=1;r<=18;r++)for(let o of[3.4,80.6])$e(s,e.row(r),o,31+n*ct(r),1.8,"#7cf29a")})}),0,n>0?-0.2:-1.4,0);i.rotation.x=-n*Le/2,i.castShadow=!1}})},JM=ie(13666894,0.35,0.85),uv=ie(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8});var Rs=new N(0,-1,0),Qi=(e,t,n,i)=>e.quaternion.setFromUnitVectors(Rs,new N(t,n,i).normalize());yt("iron",(e)=>{let t=new He;X(t,Oe(1.3,7,20,0.25),ie(13209434,0.35,0.8),0,3.5,0),X(t,Oe(2,16),gt,0,15,0),X(t,Oe(3.4,3),ie(2763312,0.6),0,24,0),X(t,Oe(3,34),ie(4156415,0.5),0,42,0),Qi(t,0.55,1,0.5),e.add(t);let n=new He;X(n,Oe(0.4,40,10),ie(14672874,0.3,0.9),0,20,0),Qi(n,-0.9,1,0.35),e.add(n)});var $a=(e,t)=>{let n=new He;return X(n,Oe(0.7,9,14,0.12),gt,0,4.5,0),X(n,Oe(2.1,26,20,1.6),ie(t,0.5),0,22,0),X(n,Oe(2.8,1.6),ie(t,0.5),0,10,0),n.scale.setScalar(0.75),e.add(n),n};yt("probes",(e)=>{Qi($a(e,14826318),0.45,-1,-0.25),Qi($a(e,2434348),-0.45,-1,-0.25)});var cp=(e,t)=>e.position.y=t;var ao=ae.iron.children,hp=(e,t,n,i=-1.9)=>{ao[0].position.set(e,i-n,t),ao[1].position.set(e-0.3,i-0.2-n*1.6,t)};for(let e of ao)e.scale.setScalar(0.6);ao[0].quaternion.setFromUnitVectors(Rs,new N(-0.5,1,0.45).normalize());ao[1].quaternion.setFromUnitVectors(Rs,new N(0.8,1,0.3).normalize());var KM=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((e)=>new dn().setFromUnitVectors(Rs,new N(...e).normalize())),jM=[[0.45,1,0.3],[-0.45,1,0.3]].map((e)=>new dn().setFromUnitVectors(Rs,new N(...e).normalize()));var dv=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],fv=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],xi=10,yi=17,pv=0,zh=2,lo=(e)=>e*Le/10,Za=(e,t)=>[Math.sin(lo(e))*t,zh-Math.cos(lo(e))*t],dr=(e)=>new N(...e),Gh={red:[23,38],black:[23,52]},fr="",xn,Cs,fp,Ja;yt("dmm",(e)=>{xn=new He,e.add(xn),X(xn,_e(70,24,126,5),ie(1710623,0.6),0,12,0);let t=X(xn,new Tn(66,122),ie(16777215,0.6,0,{map:qt(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of fv)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,zh,30,lo(s)-Le/2-0.11,lo(r)-Le/2+0.11),i.stroke();dv.forEach((s,r)=>{let[o,a]=Za(r,24.6);$e(i,s,o,a,r==xi||r==yi?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=Za(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=Za(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}$e(i,"DCV",-27,-25,3.4,"#fff"),$e(i,"ACV",27,-25,3.4,"#fff"),$e(i,"Ω",-14,32,4.4,"#4fc06a"),$e(i,"DT-830B",-18,42,4,"#fff"),$e(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),$e(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),$e(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),$e(i,"COM",12.5,52,3.4,"#fff"),$e(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);t.rotation.x=-Le/2,t.castShadow=!1;for(let[i,s]of[[29,32],...Object.values(Gh)])X(xn,Oe(3.4,0.8),Ot,i==29?29:i,24.3,s);let n=X(xn,new Tn(50,21),ie(16777215,0.35,0,{map:qt(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!fr)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle",i.textAlign=fr=="1"?"left":"right",i.fillText(fr,fr=="1"?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Le/2,n.castShadow=!1,fp=n.material.map,Cs=new He,Cs.position.set(0,24,zh),xn.add(Cs),X(Cs,Oe(17,4,48),ie(986899,0.5),0,2,0),X(Cs,_e(8,5,32,1.5),ie(2105382,0.5),0,5.5,0),X(Cs,_e(1.6,0.5,9),ie(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),Ja=X(xn,new Li(4.3,0.55,10,32),ie(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),Ja.rotation.x=Le/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=Gh[i];X(xn,Oe(3,9),ie(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=$a(e,i);s.name="tip"}for(let i of[14164783,2434348])X(e,new pn,ie(i,0.5)).name="lead";for(let i of[0,1]){let s=X(e,new Li(2.6,0.45,8,32),new Di({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Le/2}});var Vh=(e)=>ae.dmm.children.filter((t)=>t.name==e),Bh=Vh("tip"),mv=Vh("lead"),gv=Vh("halo"),_v=(e)=>{if(e!=fr)fr=e,fp.userData.go()},xv=(e)=>{let t=Math.floor(e);return lo(t)+(e-t)*Le/10},yv=(e)=>{Cs.rotation.y=-xv(e);let[t,n]=Za(Math.round(e),24.6);Ja.position.set(t,24.6,n),Ja.visible=Math.round(e)!=0},Ps=(e,t,n)=>new dn().setFromUnitVectors(Rs,dr([e,t,n]).normalize()),vv={1:[Ps(0.4,-1,-0.75),Ps(-0.4,-1,-0.75)],"-1":[Ps(0.4,1,0.75),Ps(-0.4,1,0.75)]},Yt=2.8,fn=1.5;function ja(e,{to:t=xi,from:n=t,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:h,lean:f,halo:u=1,lead:g=fn,good:_=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let b=g+e.length*Yt+0.2,p=t==yi?"0.00":"1",m=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],M=(w)=>{let A=Math.floor((w-g)/Yt);return w<g?[-1,0]:[Math.min(A,e.length-1),w-g-Math.min(A,e.length-1)*Yt]};return{play:{d:b,f:(w)=>{c?.(w),xn.position.set(...i),xn.scale.setScalar(s),xn.rotation.x=o>0?0:Le;let A=ze(w,0.2,1.1),[d,x]=M(w),R=(G)=>e[G]?.[8]??t,L=R(Math.max(d,0)),D=L==yi+1?"00.0":L>=xi&&L<=xi+4?"1":"0.00";yv(d<1?n+(L-n)*A:R(d-1)+(L-R(d-1))*ze(x,0.1,0.75));let C=d<1?m:e[d-1],P=d<0?m:e[d],O=ze(x,0,0.85),H=d>=0&&x>0.85&&!e[d][7],F=d<0?"":e[d][2];_v(Hh&&H?F=="1"?"00.3":D:n==pv&&w<0.5?"":!H?D:x<1.05&&F!="1"&&L==yi?(+F*0.93).toFixed(2):F),Bh.forEach((G,z)=>{if(G.scale.setScalar(r*0.75),G.quaternion.copy((f||vv[o])[z]),G.position.set(...[0,1,2].map((Z)=>C[z][Z]+(P[z][Z]-C[z][Z])*O)),C[z].some((Z,ye)=>Math.abs(Z-P[z][ye])>0.1))G.position.y+=o*Math.sin(O*Le)*14;if(H&&!z&&e[d][9])G.position.x+=e[d][9]*ze(x,1.1,2.6);G.updateMatrix()}),gv.forEach((G,z)=>{if(G.visible=H,H){if(G.position.set(...P[z]),G.position.y+=o*0.3,!z&&e[d][9])G.position.x+=e[d][9]*ze(x,1.1,2.6);G.scale.setScalar(u*r*(0.75+0.3*Math.abs(Math.sin((x-0.85)*4)))),G.material.color.set(Hh?16727536:P[3]===!1?16762967:8188570)}}),xn.updateMatrix(),mv.forEach((G,z)=>{let[Z,ye]=Gh[z?"black":"red"],oe=dr([Z,32,ye]).applyMatrix4(xn.matrix),K=dr([0,36,0]).applyMatrix4(Bh[z].matrix),re=dr([0,1,0]).applyQuaternion(Bh[z].quaternion),Te=i[1]+o*3,se=new Ji([oe,oe.clone().add(dr([5,o*5,0])),dr([oe.x+(K.x-oe.x)*0.5,Te+o*(10+z*3),Math[o>0?"max":"min"](oe.z,K.z)+o*(4+z*5)]),K.clone().addScaledVector(re,11),K],!1,"centripetal");G.geometry.dispose(),G.geometry=new Ki(se,48,0.95*r/1.5,8)});let U=new Set(d>=0&&(H||e[d][7]&&x>1.3)?e[d][4]||[]:[]);for(let G of kh)if(!U.has(G))up(G).material=dp[G],kh.delete(G);for(let G of U){let z=up(G);if(z.material!=Ka)dp[G]=z.material,z.material=Ka,kh.add(G)}},lead:g,list:e},say:(w)=>{let[A,d]=M(w);if(A<0)return[];if(e[A][7])return[[e[A][5],...a]];if(e[A][6]==="")return[[e[A][5],...a]];let x=e[A][6]||(e[A][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(h?"":`${A+1} of ${e.length}: `)+e[A][5],...a],[`Good: ${x}`,..._,"good"]]}}}var up=(e)=>{let[t,n]=e.split(":"),i=ae[t];return n?i.children[n].children[0]:i.children[0]},Ka=ie(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),kh=new Set,dp={};var Hh=!1;var pp=(e)=>{Hh=!!e,Ka.color.set(e?16727536:8188570),Ka.emissive.set(e?14684368:4186218)};var bt=(e,t,n,i,s,r,o)=>({id:e,side:"under",a:t,an:n,b:i,bn:s,col:r,thick:o}),el={drvPower:[bt("v1","K4","BAT row","X11","Driver 1, VM","red",1),bt("g1","P2","GND row","X13","Driver 1, GND","black",1),bt("v2","L4","BAT row","X2","Driver 2, VM","red",1),bt("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[bt("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),bt("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),bt("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),bt("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),bt("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),bt("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[bt("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),bt("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[bt("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),bt("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),bt("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),bt("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[bt("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),bt("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),bt("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),bt("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[bt("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[bt("wl","E4","5V row","whiteL","white lights, resistors","red"),bt("ws","I6","ESP32 pin 18","whiteS","white lights, short legs","white"),bt("rs","J6","ESP32 pin 19","redL","red lights, resistors","yellow"),bt("rg","K2","GND row","redS","red lights, short legs","black"),bt("ol","C16","ESP32 pin 13","leftL","left yellow light, resistor","orange"),bt("or","O6","ESP32 pin 23","rightL","right yellow light, resistor","blue"),bt("og","M2","GND row","turnS","yellow lights, short legs","black")]},co=(e)=>el[e].map((t)=>[t.a,t.an,t.b,t.bn,["w_"+t.id]]),mp=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],gp=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],Qa=(e,t,n,i)=>i.slice(1).map((s,r)=>[n+(t-r),`Driver ${e}, ${i[r]}`,n+(t-r-1),`Driver ${e}, ${s}`,[]]),pr={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},bv=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:co("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:co("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:co("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:co("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:co("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([e,t])=>pr[e][0]<pr[t][0]?[...pr[e],...pr[t],[]]:[...pr[t],...pr[e],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:Qa(1,18,"R",mp)},{k:"d1r",n:"Driver 1, motor side",p:Qa(1,18,"X",gp)},{k:"d2l",n:"Driver 2, ESP32 side",p:Qa(2,9,"R",mp)},{k:"d2r",n:"Driver 2, motor side",p:Qa(2,9,"X",gp)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([e,t,n,i])=>[e,"ESP32 pin "+t,n,"ESP32 pin "+i,[]])}],Sv="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),Mv="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),_p=(e)=>String.fromCharCode(65+e),xp=(e,t)=>e.map((n,i)=>[_p(i)+t,"ESP32 pin "+n,_p(i+1)+t,i<14?"ESP32 pin "+e[i+1]:"empty leg",[]]),mr=(e)=>bv.find((t)=>t.k==e),sw=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},mr("rows"),mr("apart"),{k:"e16",n:"ESP32 legs, row 16",p:xp(Sv,16)},{k:"e6",n:"ESP32 legs, row 6",p:xp(Mv,6)},mr("d1l"),mr("d1r"),mr("d2l"),mr("d2r")],rw={k:"motor",n:"The 4 motors",ok:1,p:el.motors.map(([e,t,n,i,s],r)=>[t,`${e}, ${n}`,i,`${e}, ${s}`,[]])},ow={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((e)=>[...e,[]])};var gr=(e,t,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",e,t],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",t]],kn=(e)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",e]];var Wh="Must be connected",tl="Must not touch",ho="Measure volts";yt("blob",(e)=>{X(e,new An(1,18,12),ie(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var mw=[Ps(0.95,1,0.12),Ps(-0.95,1,0.12)];var wv=[["A16","A4"],["B6","B2"],["A6","B10"]],gw=[...wv,...["drvPower","drv3v3","standby","front","rear"].flatMap((e)=>el[e].map((t)=>[t.a,t.b]))];function yp(e){let t=[];for(let a in ae)if(a.startsWith("w_")){let[,l,c]=ae[a].children;t.push({id:a,o:[ae[a]],e:[l.position,c.position]})}for(let a of["mbred","mbblk"])if(ae[a])t.push({id:a,o:[ae[a]],e:[]});if(ae.links?.children.forEach((a,l)=>t.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),ae.mstub)for(let a=0;a<ae.mstub.children.length;a+=2){let[l,c]=ae.mstub.children.slice(a,a+2);t.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>ae[a]?a=="dmm"?ae[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):ae[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(ae).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return e.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of t)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((h)=>o(c,h)))))l.o.forEach(a)}),e.show=(a)=>{Object.assign(i,a),e.repose()},e.shown=()=>t.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||ae.links.visible)&&(a.id!="mstub"||ae.mstub.visible)).map((a)=>a.id),e}var uo={base:"",ready:()=>{}},Tv=[0,1,0],_r=[0,-1,0],es={mic:["Microphone","mic",(e,t)=>{X(e,Oe(7,1.6,48),[ie(1118484,0.5),ie(16777215,0.45,0.05,{map:qt(14,14,(n)=>{n.fillStyle="#121216",n.fillRect(0,0,14,14),n.strokeStyle="#d8b25a",n.lineWidth=0.9;for(let i of[0.3,3.45])n.beginPath(),n.arc(7,7,6.2,i,i+2.5),n.stroke();cr(n,7,7,1,"#d8b25a"),["L/R","WS","SCK"].forEach((i,s)=>$e(n,i,7+(s-1)*2.54,5,0.95)),["GND","VDD","SD"].forEach((i,s)=>$e(n,i,7+(s-1)*2.54,9.1,0.95))})}),ie(1118484,0.5)],0,-0.8,0),[["L/R","WS","SCK"],["GND","VDD","SD"]].forEach((n,i)=>n.forEach((s,r)=>{let o=(r-1)*2.54,a=i?3.8:-3.8;X(e,Oe(0.8,0.8,12),En,o,0.3,a),X(e,_e(2.5,2.5,2.5),ie(15254058,0.5),o,-2.9,a),X(e,_e(0.64,8,0.64),ti,o,-3.5,a),t[s]=[o,-4.6,a,_r]}))}],amp:["Amplifier MAX98357",2724,(e,t)=>{Fi(e,18,19,4857734,(i)=>{["LRC","BCLK","DIN","GAIN","SD","GND","VIN"].forEach((s,r)=>{cr(i,16.2,9.5+(r-3)*2.54),$e(i,s,14.7,9.5+(r-3)*2.54,1.2,"#fff","right")}),$e(i,"MAX98357A",8.2,1.4,1.1),$e(i,"+",5.4,7,1.8),$e(i,"-",5.4,12,1.8)});let n=ie(3124810,0.45);X(e,_e(7.4,8.4,10.2,0.3),n,-6.6,4.2,0);for(let i of[-2.5,2.5])X(e,Oe(1.7,0.4),gt,-6.2,8.4,i),X(e,_e(2.6,0.5,0.4),gn,-6.2,8.5,i),X(e,_e(0.4,2.6,2.8),gn,-10.35,2.6,i);X(e,_e(3,0.8,3),gn,1.4,0.4,0.4);for(let[i,s]of[[0,-4],[2.6,-4.2],[0,5],[2.4,5.4]])Wa(e,i,s);["LRC","BCLK","DIN","GAIN","SD","GND","VIN"].forEach((i,s)=>{let r=(s-3)*2.54;X(e,Oe(0.8,0.8,12),En,7.2,0.3,r),X(e,_e(2.5,2.5,2.5),ie(15254058,0.5),7.2,-2.9,r),X(e,_e(0.64,8,0.64),ti,7.2,-3.5,r),t[i]=[7.2,-4.6,r,_r]}),t["SPK+"]=[-10.6,2.6,-2.5,[-1,0,0]],t["SPK-"]=[-10.6,2.6,2.5,[-1,0,0]]}],speaker:["Speaker, 3070","spk",(e,t)=>{X(e,_e(31,15,70,1),to,0,8,0),X(e,_e(31,2,70,0.8),to,0,16,0);let n=X(e,Oe(12.5,1.4,48),ie(986898,0.5),0,17.2,0);n.scale.z=1.7;let i=X(e,new Li(10,1.7,14,48),ie(1842208,0.4),0,17.6,0);i.rotation.x=Le/2,i.scale.y=1.7,X(e,new An(6,32,16,0,7,0,1.2),ie(2763312,0.35),0,14.7,0).scale.set(1,0.8,1.5);for(let r of[-13,13])for(let o of[-32,32])X(e,Oe(2,0.3),gn,r,17,o);t["+"]=[15.5,8,24,[1,0,0]],t["-"]=[15.5,8,27,[1,0,0]]}],knob:["Knob module",1103,(e,t)=>{Fi(e,27,19,1118486,(n)=>{["CLK","DT","SW","+","GND"].forEach((i,s)=>{cr(n,25,9.5+(s-2)*2.54),$e(n,i,23.4,9.5+(s-2)*2.54,1.4,"#fff","right")}),$e(n,"KY-040",4,17.4,1.4)}),X(e,_e(12,6.6,12.4,0.3),ie(2072210,0.45),-5.2,3.3,0),X(e,_e(12.2,1.4,12.6,0.3),gt,-5.2,6.4,0),X(e,Oe(3.5,6),gt,-5.2,9.4,0),X(e,Oe(3,13,40),gt,-5.2,18,0),X(e,_e(1.4,9,6.4),ie(1380395,0.9),-3,20.4,0).visible=!1,["CLK","DT","SW","+","GND"].forEach((n,i)=>{let s=(i-2)*2.54;X(e,_e(2.5,2.5,2.5),Ot,11.6,1.25,s),X(e,_e(7.6,0.64,0.64),ti,15.6,1.4,s),t[n]=[14,1.4,s,[1,0,0]]})}],screen:["Touch screen, back side up","pen",(e,t)=>{let n=new xh,i=(r)=>{let o=n.load(uo.base+r,()=>uo.ready());return o.colorSpace=Vr,o.anisotropy=16,o},s=ie(11740718,0.5);X(e,_e(86,1.6,50),[s,s,ie(16777215,0.42,0.05,{map:i("screen-back.jpg")}),ie(16777215,0.3,0,{map:i("screen-front.jpg")}),s,s],0,-0.8,0),X(e,_e(69,4,49.6,0.4),gi,1,-3.6,0),X(e,_e(26,2.8,27,0.3),gt,-3.4,1.4,11.3).material=ie(13619926,0.32,0.9);for(let r of[-38,38])for(let o of[-21,21])X(e,Oe(2,3.4),gi,r*1.02,-7.3,o);["T_IRQ","T_DO","T_DIN","T_CS","T_CLK","SDO","LED","SCK","SDI","DC","RESET","CS","GND","VCC"].forEach((r,o)=>{let a=(o-6.5)*2.54;X(e,_e(2.5,2.5,2.5),Ot,-41.4,1.25,a),X(e,_e(0.64,8.5,0.64),ti,-41.4,4.25,a),t[r]=[-41.4,5.5,a,Tv]})}],led:["Light bar",1818,(e,t)=>{Fi(e,54.2,10.2,1118484,(n)=>{[["GND",1.6],["DIN",4],["5V",6.3],["GND",8.6]].forEach(([i,s])=>{n.fillStyle="#d3d6da",n.fillRect(51.6,s-0.85,2.6,1.7),$e(n,i,51,s,1.25,"#fff","right")})},1.2);for(let n=0;n<8;n++){let i=-22.4+n*5.75;X(e,_e(5,1.5,5,0.2),gi,i,0.75,0);let s=X(e,Oe(1.9,0.2,32),ie(16773568,0.2,0,{emissive:16762967,emissiveIntensity:0.35}),i,1.55,0);X(e,_e(0.7,0.2,0.7),gn,i,1.6,0)}t.GND=[25.8,0.5,-3.5,[1,0,0]],t.DIN=[25.8,0.5,-1.1,[1,0,0]],t["4-7VDC"]=[25.8,0.5,1.2,[1,0,0]]}],usb:["USB-C socket",3393,(e,t)=>{X(e,_e(11,9,15,3),Ot,0,5,0),X(e,_e(3,11,17,3),Ot,-5.6,5.4,0);let n=X(e,_e(1,3.4,9.2,0.5),gt,-7,5.4,0);X(e,_e(1.1,1,6.4),gn,-7.1,5.4,0),t.red=[5.5,5,-2,[1,0,0]],t.black=[5.5,5,2,[1,0,0]]}],sw:["Power switch",1864,(e,t)=>{X(e,_e(15,2,10.5,0.5),to,0,13,0),X(e,_e(12.6,9,8.4),to,0,8,0);let n=X(e,_e(11,4,7,0.6),Ot,0,14.4,0);n.rotation.z=-0.2,n.name="rock";let i=X(e,new Tn(9,5),ie(16777215,0.5,0,{transparent:!0,map:qt(9,5,(s)=>{$e(s,"I",2,2.5,3),$e(s,"O",7,2.5,3)})}),0,2.05,0);i.rotation.x=-Le/2,n.add(i);for(let s of[-3,3])X(e,_e(0.8,4.4,4),gt,s,2.4,0);t.in=[-3,0.4,0,_r],t.out=[3,0.4,0,_r]}]},vp=(e)=>(t,n)=>{X(t,Oe(8,3.6,48,9),Ot,0,0,0);let i=X(t,new An(6,40,20,0,7,0,1.35),ie(e,0.3),0,0,0);i.scale.y=0.72;let s=X(t,new Li(6.4,1.4,14,48),Ot,0,1.8,0);s.rotation.x=Le/2,X(t,Oe(5.8,11,40),Ot,0,-7,0);let r=X(t,Oe(8.2,2.4,6),gt,0,-6,0);for(let o of[-2.5,2.5])X(t,_e(0.6,7,2.2),gt,o,-15.6,0);X(t,Oe(9,1.2,40),ie(16777215,0.3,0,{transparent:!0,opacity:0.25}),0,-21.4,0).name="stand",n.A=[-2.5,-18.4,0,_r],n.B=[2.5,-18.4,0,_r]};es.red=["Red button",2561,vp(13117470)];es.blue=["Blue button",2559,vp(2064342)];var Av=(e,t)=>{let n=new He;X(n,Oe(5,17,48),[ie(1381916,0.35,0.1),gt,Ot]);let i=X(n,new Zi(5.06,5.06,16.6,16,1,!0,-0.45,0.9),ie(16777215,0.4,0.1,{map:qt(9,17,(r)=>{r.fillStyle="#c3cad6",r.fillRect(0,0,9,17);for(let o=0;o<4;o++)r.fillStyle="#15161c",r.fillRect(3,2+o*4,3,0.9)},12)}));i.rotation.y=Le/2-0.5;let s=X(n,new Zi(5.06,5.06,16.6,24,1,!0,-0.9,1.8),ie(16777215,0.4,0.1,{transparent:!0,map:qt(18,17,(r)=>{r.fillStyle="#e9ecf2",$e(r,"1000uF",9,6,3.6,"#e9ecf2"),$e(r,"16V",9,11,3.6,"#e9ecf2")},12)}));return s.rotation.y=-0.55,n.rotation.x=-Le/2,n.position.set(0,t,0),e.add(n),n},Ev=(e,t)=>X(e,new Ki(new Ji(t.map((n)=>new N(...n)),!1,"centripetal"),24,0.32,8),gt);es.caps=["2 capacitors, 1000uF",515,(e,t)=>{[5.2,15.4].forEach((i,s)=>{let r=new He;r.name="cap"+s,Av(r,i);for(let o of[-1,1])Ev(r,[[o*2.5,i,-8.4],[o*2.7,i,-11],[o*4,(i+10.3)/2,-16],[o*4,10.3+(s?0.35:-0.35),-20],[o*4,10.3+(s?0.3:-0.3),-24.4]]);e.add(r)});let n=X(e,_e(10.8,20.8,6,4.6),ie(15324554,0.8,0,{transparent:!0,opacity:0.55}),0,10.3,1);n.name="band",t["+"]=[-4,10.3,-23,[0,0,-1]],t["-"]=[4,10.3,-23,[0,0,-1]]}];es.ledb=["Light bar, back side",1818,(e,t)=>{let n=[["GND",1.4],["4-7VDC",3.8],["DIN",6.3],["GND",8.8]];Fi(e,54.2,10.2,1118484,(i)=>{for(let[s,r]of n)i.fillStyle="#d3d6da",i.fillRect(51.2,r-0.8,3,1.6),i.fillRect(0,r-0.8,3,1.6),$e(i,s,50.6,r,1.4,"#fff","right"),$e(i,s=="DIN"?"DOUT":s,3.6,r,1.4,"#fff","left");for(let s of[16,38])i.fillStyle="#d9dade",i.beginPath(),i.arc(s,5.1,1.3,0,7),i.fill()},1.2);for(let i=0;i<8;i++)X(e,_e(5,1.5,5,0.2),gi,-22.4+i*5.75,-1.95,0);n.forEach(([i,s],r)=>t[r==3?"GND2":i]=[25.6,0.4,s-5.1,[1,0,0]])}];var nl={r:14826318,o:15763770,k:4604495,n:9067060,y:15909424,g:4177762,b:3516392,v:10117848,e:10132646,w:15856110},zn={r:"red",o:"orange",k:"black",n:"brown",y:"yellow",g:"green",b:"blue",v:"purple",e:"grey",w:"white"},il=[[2,"usb","red","sw:in","r","thick"],[2,"sw","out","B4","r","thick"],[2,"caps","+","B3","r","thick"],[2,"caps","-","B13","k","thick"],[2,"usb","black","B14","k","thick"],[3,"screen","VCC","A10","o",""],[3,"screen","GND","A20","k",""],[3,"screen","CS","41","b",""],[3,"screen","RESET","39","e",""],[3,"screen","DC","40","v",""],[3,"screen","SDI","47","g",""],[3,"screen","SCK","21","y",""],[3,"screen","LED","42","w",""],[3,"screen","T_CLK","21b","y",""],[3,"screen","T_CS","14","b",""],[3,"screen","T_DIN","47b","g",""],[3,"screen","T_DO","13","v",""],[3,"screen","T_IRQ","12","e",""],[4,"mic","VDD","A9","o",""],[4,"mic","GND","A15","k",""],[4,"mic","L/R","A16","n",""],[4,"mic","WS","4","y",""],[4,"mic","SCK","5","g",""],[4,"mic","SD","6","b",""],[4,"amp","VIN","A5","r",""],[4,"amp","GND","A17","k",""],[4,"amp","DIN","7","v",""],[4,"amp","BCLK","15","e",""],[4,"amp","LRC","16","w",""],[4,"speaker","+","amp:SPK+","r","own"],[4,"speaker","-","amp:SPK-","k","own"],[5,"red","A","38","w","half"],[5,"red","B","A21","n","half"],[5,"blue","A","17","w","half"],[5,"blue","B","A22","n","half"],[5,"knob","+","A8","o",""],[5,"knob","GND","A18","k",""],[5,"knob","CLK","1","y",""],[5,"knob","DT","2","g",""],[5,"knob","SW","8","b",""],[5,"led","4-7VDC","A2","r","half"],[5,"led","GND","A19","n","half"],[5,"led","DIN","18","v","half"]];var sl=(e)=>/^[A-R]\d+$/.test(e);var vi=(e)=>{if(sl(e))return e;let t=/b$/.test(e),n=hr(e.replace("b",""));return _i(n.c,t?Ke.extra:n.r)},Rv=(e)=>{let[t,n]=ro(e);if(n!=Ke.power&&n!=Ke.power-1)return"";return Object.keys(_n).find((i)=>t>=_n[i][0]&&t<=_n[i][1])||""},xr=(e)=>sl(e)?Rv(e)+" row":"pin "+e.replace("b",", second wire pin"),fo=(e,t)=>`w_${e}_${t}`;var dt=-9,an=(e)=>new N(...e),bn=+document.body.dataset.part.slice(1);uo.base="../../arcade-3d/";uo.ready=()=>dispatchEvent(new Event("resize"));lp(Fh);op(yt);var yn={},Gn=(e,t,n,i,s,r=[0,0,0])=>yt(e,(o)=>{let a=new He,l={};es[t][2](a,l),a.position.set(n,dt+i,s),a.rotation.set(...r),a.updateMatrix();for(let c in l){let[h,f,u,g]=l[c];yn[e+":"+c]={p:an([h,f,u]).applyMatrix4(a.matrix),d:an(g).transformDirection(a.matrix)}}a.traverse((c)=>{if(c.name=="stand")c.visible=!1}),o.add(a)}),qh=(e,t,n,i)=>yt(e,(s)=>{let r=new He;r.position.set(t,dt,n),i(r),s.add(r)}),Yh=(e,t,n,i,s,r)=>{let o=X(e,new Tn(t,n),ie(16777215,0.6,0,{transparent:!0,map:qt(t,n,s,r)}),0,i,0);return o.rotation.x=-Le/2,o.castShadow=!1,o},go=(e,t,n,i,s=90)=>X(e,new Ki(t,s,n,10),i),br=(e)=>new Ji(e.map((t)=>Array.isArray(t)?an(t):t),!1,"centripetal");Gn("usb","usb",-88,0,66);Gn("sw","sw",-40,5.3,46,[Le/2,0,0]);Gn("caps","caps",40,0,74);if(bn==3)Gn("screen","screen",104,9,-4);if(bn==4)Gn("mic","mic",-66,15,-44,[1.05,0,0]),Gn("amp","amp",-72,20,8,[1.05,Le/2,0]),Gn("speaker","speaker",-136,0,12);if(bn==5)Gn("red","red",76,5,56,[Le,0,0]),Gn("blue","blue",106,5,56,[Le,0,0]),Gn("knob","knob",100,6,-2,[0,Le,0]),Gn("led","ledb",-104,3.6,-8);yt("esp",(e)=>{let t=oo(),n=X(t,new An(0.9,14,10),new Di({color:16728128}),-24.5,1.2,9.2),i=X(t,new An(2.6,16,12),new Di({color:16724016,transparent:!0,opacity:0.35,depthWrite:!1}),-24.5,1.2,9.2);n.name=i.name="pled",e.add(t)});var ss=[0,12.6,ct(8)],Sp=(e,t)=>{X(e,_e(8.4,2.6,8.6,1.2),gt,t-0.6,0,0),X(e,_e(20,6.6,11.4,2.6),ie(2763313,0.5),t-14.6,0,0)},Cv=ie(3487037,0.55);qh("chg",0,0,(e)=>{let t=new He;Sp(t,0),go(t,br([[-24,0,0],[-33,-1,-1],[-40,-2.6,-10],[-42,-2.8,-30],[-42,-2.8,-46]]),1.7,Cv),t.position.set(-95.5,5.4,66);let n=new He;X(n,_e(34,24,30,4),ie(15856116,0.4),0,12,0),Yh(n,30,12,24.1,(i)=>{$e(i,"5V 2A",15,6,6,"#50505a")}),n.position.set(-42,-5.4,-60),t.add(n),e.add(t)});yt("mac",(e)=>{let t=new He;Sp(t,0),go(t,br([[-24,0,0],[-34,-1,0],[-52,-10,6],[-74,-22,10],[-120,-22,6]]),1.7,ie(15329774,0.5)),e.add(t)});yt("press",(e)=>{let t=ie(16762967,0.35,0,{emissive:16753183,emissiveIntensity:0.5}),n=new He;X(n,Oe(2.6,7,24,0.1),t,0,3.5,0),X(n,Oe(1.1,11),t,0,12,0),n.rotation.x=Le/2,e.add(n)});var Pv=[-95.5,dt+5.4,66],mo=[-40,dt+5.3,60],Iv=()=>{let e;return ae.sw.traverse((t)=>{if(t.name=="rock")e=t}),e},Dv=Iv(),is={sw:null,cable:null,mac:null},rs=(e)=>{is.sw=!!e,Dv.rotation.z=e?0.2:-0.2},Sr=(e)=>{is.cable=e>0.98,ae.chg.children[0].children[0].position.x=Pv[0]-34*(1-e)},ol=(e,t=[-33.3,ss[1]+1.7,ss[2]+6.2])=>{is.mac=e>0.98,ae.mac.children[0].position.set(t[0]-34*(1-e),t[1],t[2])},$h=(e,t,n)=>{let i=e>t-0.9&&e<t+0.5,s=mo[0]+(n?-3:3);ae.press.visible=i,ae.press.position.set(s,mo[1],mo[2]+1.5+13*(1-ze(e,t-0.7,t))+16*ze(e,t+0.1,t+0.5))},Mp=(e,t)=>{ae.press.visible=!1,Sr(ze(e,t,t+1)),$h(e,t+2,1),rs(e>t+2),Ds(e>t+2.1)},Ds=(e)=>ae.esp.traverse((t)=>{if(t.name=="pled")t.visible=!!e});yt("ironT",(e)=>{let t=new He;X(t,Oe(1.3,7,20,0.25),ie(13209434,0.35,0.8),0,3.5,0),X(t,Oe(2,16),gt,0,15,0),X(t,Oe(3.4,3),ie(2763312,0.6),0,24,0),X(t,Oe(3,34),ie(4156415,0.5),0,42,0),Qi(t,0.5,-1,-0.45),t.scale.setScalar(0.7),e.add(t);let n=new He;X(n,Oe(0.4,40,10),ie(14672874,0.3,0.9),0,20,0),Qi(n,-0.85,-1,-0.3),n.scale.setScalar(0.7),e.add(n)});var _o=(e,t,n=1.3)=>{let i=0,s=null;for(let[r,o]of t){if(e>r+n*0.55)i++;if(e>r-0.35&&e<r+n+0.3)s=[r,o]}if(ae.ironT.visible=!!s,s){let[r,o]=s,a=26*(1-ze(e,r-0.35,r))+26*ze(e,r+n-0.1,r+n+0.3),l=Array.isArray(o)?o:o.toArray();ae.ironT.children[0].position.set(l[0],l[1]+0.5+a,l[2]),ae.ironT.children[1].position.set(l[0]+0.4,l[1]+0.5+a*1.5+(e>r+n*0.7?5:0),l[2])}return i};yt("cutter",(e)=>{for(let t of[-1,1]){let n=new He;X(n,_e(1.6,1.8,13,0.5),gt,0,0,6),X(n,_e(4.4,4,40,1.8),ie(14826318,0.5),t*1.6,0,32),n.rotation.y=t*0.22,e.add(n)}});var wp=(e,t,n,i,s)=>{ae.cutter.visible=e>t-0.7&&e<t+0.7,ae.cutter.position.set(n,i,s+34*(1-ze(e,t-0.7,t-0.1))+34*ze(e,t+0.25,t+0.7));let r=0.22*(1-ze(e,t-0.08,t+0.1));ae.cutter.children.forEach((o,a)=>o.rotation.y=(a?1:-1)*r)};yt("finger",(e)=>{let t=new He,n=ie(14262396,0.6);X(t,new wa(5,30,10,24),n,0,20,0),X(t,new An(3.4,20,14),ie(15780272,0.35),0,6.5,-3.6).scale.set(1,1.25,0.5),Qi(t,-0.25,-1,-0.55),e.add(t)});yt("eyes",(e)=>{for(let t=0;t<2;t++){let n=X(e,new Li(2.9,0.5,8,32),new Di({color:16762967,depthTest:!1}));n.renderOrder=9,n.castShadow=!1,n.rotation.x=Le/2}});var al={},vn={};var Tp=(e,t)=>{let n=X(e,_e(2.45,14,2.45,0.15),Ot);n.position.copy(t).multiplyScalar(5.5),n.quaternion.setFromUnitVectors(an([0,1,0]),t)},Ap=(e,t=1.05)=>X(e,new An(t,14,10),En),Ep=(e,t,n,i,s,r,o,a,l,c)=>{al[e]=t,vn[e]={A:s,B:r,da:o,db:a},yt(e,(h)=>{go(h,t,n,ie(i,0.45));for(let[f,u,g]of[[s,o,l],[r,a,c]]){let _=new He;if(_.position.copy(f),g=="plug")Tp(_,u);else if(g=="ball")Ap(_,n>0.8?1.25:1);h.add(_)}})},rl=an([0,1,0]),Rn=ct(17),ts=Be(7),Is=Be(12),yr=(e)=>yn[e].p.toArray(),Xh={w_usb_red:["r",[yr("usb:red"),[-76,-5,62],[-60,-7,46],[-48,-6,40],[-43.2,-4,42.5],yr("sw:in")]],w_sw_out:["r",[yr("sw:out"),[-36.6,-4,42],[-30,-3,36],[-20,1,31],[ts-0.3,2.6,28],[ts,1.2,24],[ts,1.1,21.6],[ts-0.8,1.1,19.4],[Be(5.6),1.1,Rn],[Be(4)+1.1,1.3,Rn],[Be(4),0.5,Rn]]],"w_caps_+":["r",[yr("caps:+"),[35,1,45],[28,3.5,41],[8,6.5,34],[-8,6.3,30.5],[ts+0.3,4.4,27.6],[ts,2.9,24],[ts,2.8,21.6],[ts-0.8,2.8,19.4],[Be(4.6),2.8,Rn],[Be(3)+1.1,2.3,Rn],[Be(3),0.5,Rn]]],"w_caps_-":["k",[yr("caps:-"),[44,-1,44],[42,-5,36],[26,-5.5,31.5],[8,-1,31],[1.5,2.4,29],[Is,1.4,25.4],[Is,1.1,21.6],[Is+0.5,1.1,19.5],[Be(13),0.5,Rn]]],w_usb_black:["k",[yr("usb:black"),[-72,-7.8,75],[-42,-7.8,71],[-12,-7.6,58],[-2,-3,40],[Is-0.2,4,29],[Is,2.9,24],[Is,2.8,21.6],[Is+0.8,2.8,19.5],[Be(13),2.8,Rn],[Be(14)-0.5,2,Rn],[Be(14),0.5,Rn]]]};for(let e in Xh){let[t,n]=Xh[e];Ep(e,br(n),0.82,nl[t],an(n[0]),an(n.at(-1)),rl,rl,e.startsWith("w_usb")?"":"ball",e=="w_usb_red"?"ball":"")}var Zh=Object.keys(Xh),Lv=Zh.slice(1),Nv=[4,3,13,14];yt("bends",(e)=>Nv.forEach((t)=>{let n=new He;go(n,br([[Be(t),0.4,Rn],[Be(t),-2.2,Rn],[Be(t),-3,Rn+0.7],[Be(t),-3.3,ct(18)-0.4],[Be(t),-3.4,ct(18)+1]]),0.42,ie(13666894,0.35,0.85),24);let i=X(n,new An(1.25,16,12),En,Be(t),-3,ct(18));i.scale.y=0.8,e.add(n)}));var vr=13.5;if(bn==5)yt("res",(e)=>{let t=yn["led:DIN"].p,n=new He;n.position.copy(t);let i=ie(14205588,0.55),s=(r,o,a,l)=>{X(n,Oe(r,o,20),a,l,0.5,0).rotation.z=Le/2};s(0.32,vr+0.6,gt,vr/2),s(1.05,4.4,i,vr/2);for(let r of[-1,1])s(1.3,1.5,i,vr/2+r*2.4);[[15759900,1.9],[15759900,0.8],[7027222,-0.4],[13214266,-2.4]].forEach(([r,o])=>s(1.33,0.55,ie(r,0.5),vr/2-o)),Ap(n,0.9),e.add(n)});var Rp=(e)=>{let[t,n]=ro(vi(e));return an([Be(t),n==Ke.power-1?0.5:5.5,ct(n)])},Uv=il.filter((e)=>e[0]==bn&&e[5]!="thick");Uv.forEach(([,e,t,n,i,s],r)=>{let o=fo(e,t),a=yn[e+":"+t],l=e=="led"&&t=="DIN",c=a.p.clone(),h=s=="own";if(l)c.x+=vr;let f=h?yn[n].p:Rp(n),u=h?yn[n].d:rl,g=s?1:12.5,_=c.clone().addScaledVector(a.d,g),b=f.clone().addScaledVector(u,h?0.6:12.5),p=_.distanceTo(b),m=Math.min(26,6+p*0.14),M=Math.max(_.y,b.y)+Math.min(30,5+p*0.12)+r%6*1.7,T=_.clone().addScaledVector(a.d,m*(s=="half"?0.5:1)),S=b.clone().addScaledVector(u,h?9:m*0.8),w=T.clone().lerp(S,0.5);w.y=h?dt+2+r%2:Math.max(M,9),w.z+=h?12:(r%5-2)*1.6,T.y=Math.max(T.y,dt+2),S.y=Math.max(S.y,dt+2),Ep(o,br([_,_.clone().addScaledVector(a.d,2.5),T,w,S,b.clone().addScaledVector(u,2.5),b]),h?0.8:0.72,nl[i],c,f,a.d,u,h?"":s?"ball":"plug",h?"":"plug")});yt("stubs",(e)=>{for(let[t,,,n,i,s]of il)if(t>2&&t<bn&&s!="own"){let r=new He,o=Rp(n),a=o.z<0?-1:1;r.position.copy(o),Tp(r,rl),go(r,br([[0,12.4,0],[0,16,0],[0,19,a*3],[0,20,a*8]]),0.72,ie(nl[i],0.45),16),e.add(r)}});var ni=(e,t)=>{let n=ae[e].children[0].geometry,i=n.index.count;n.setDrawRange(0,Math.floor(i/60*t)*60)},Fv=(e)=>{let[t,n,i]=ae[e].children,s=vn[e];t.visible=n.visible=i.visible=!0,n.position.copy(s.A),i.position.copy(s.B),ni(e,1)},po=2.5,Cp=(e,t)=>{let[n,i,s]=ae[e].children,{A:r,B:o,da:a,db:l}=vn[e];ae[e].visible=t>0,i.position.copy(r).addScaledVector(a,22*(1-ze(t,0,0.7))),n.visible=t>0.6,ni(e,0.02+0.98*ze(t,0.6,1.4)),s.visible=t>1.3,s.position.copy(o).addScaledVector(l,22*(1-ze(t,1.35,2)))},Pp=()=>{for(let e in vn)Fv(e);ae.esp.children[0].position.set(...ss),ae.esp.children[0].rotation.set(0,0,0),Ds(!1),rs(!1),is.sw=is.cable=is.mac=null,ae.bends.children.forEach((e)=>{e.visible=!0,e.children[1].visible=!0});for(let e of["red","blue"])if(ae[e])ae[e].position.y=0},St={},ns=(e)=>{if(St[e])return St[e];let[t,n]=ro(e);return[Be(t),8.7,ct(n)]},bp=(e,t)=>t.length>7?t:`${e} tip: ${t}`,Hn=(e,t={})=>{let n=ja(e.map((s)=>[ns(s.a),ns(s.b),s.r,!0,s.w||[],s.n||`${s.a} and ${s.b}`,s.good,!!s.free,s.d]),{plain:1,spot:[92,dt,-14],scale:0.62,size:1,halo:0.6,cap:[2,20,-46],good:[2,20,-34],rest:[[60,dt+3,34],[60,dt+3,44]],...t}),i=t.lead??fn;return{...n,zoom:(s)=>{let r=Math.max(0,Math.min(e.length-1,Math.floor((s-i)/Yt))),o=e[r];return o.free?[]:[{p:ns(o.a),w:t.zw||17,q:bp("Red",o.a),c:"rd"},{p:ns(o.b),w:t.zw||17,q:bp("Black",o.b)}]}}};var xo=(e,t)=>({"usb:red":"Red wire","usb:black":"Black wire","sw:in":"Tab 1","sw:out":"Tab 2","red:A":"Leg 1","red:B":"Leg 2","blue:A":"Leg 1","blue:B":"Leg 2","caps:+":"Long legs","caps:-":"Stripe legs"})[e+":"+t]||t,Ov={screen:"screen",mic:"microphone",amp:"amplifier",speaker:"speaker",knob:"knob",red:"red button",blue:"blue button",led:"light bar"},Oi=(...e)=>il.filter((t)=>t[0]==bn&&t[5]!="thick"&&e.some((n)=>n==t[1]||n==t[1]+":"+t[2])),Ip=(e)=>{let t=fo(e[1],e[2]),n=vn[t],i=e[5]=="own";return[{p:n.A.toArray(),w:24,q:`${xo(e[1],e[2])}, ${Ov[e[1]]}`},{p:n.B.toArray(),w:24,q:i?e[3].slice(-1)+" screw":`${vi(e[3])}, board`}]},yo=(e,t,n={})=>{let i=e.map((o)=>fo(o[1],o[2])),s=n.cap||[2,26,-46],r=(o)=>Math.min(e.length-1,Math.floor(o/po));return{on:[...t,...i],far:1,lab:[],view:n.view,zoom:(o)=>o>e.length*po?[]:Ip(e[r(o)]),say:(o)=>{let a=e[r(o)];return[[o>e.length*po?`${e.length} wires done`:`${r(o)+1} of ${e.length}: ${zn[a[4]]} wire, ${xo(a[1],a[2])} to ${vi(a[3])}`,...s]]},play:{d:e.length*po+0.7,f:(o)=>i.forEach((a,l)=>Cp(a,o-l*po))}}},Dp=(e,t,n={})=>{let i=e.map((r)=>fo(r[1],r[2])),s=ja(e.map((r,o)=>[vn[i[o]].A.toArray(),vn[i[o]].B.toArray(),"",!0,[i[o]],`${zn[r[4]]} wire: ${xo(r[1],r[2])} to ${r[5]=="own"?r[3].slice(-1)+" screw":vi(r[3])}`,""]),{plain:1,cap:n.cap||[2,26,-46],before:(r)=>{let o=Math.max(0,Math.min(e.length-1,Math.floor((r-fn)/Yt))),a=vn[i[o]];ae.eyes.children.forEach((l,c)=>{l.position.copy(c?a.B:a.A),l.scale.setScalar(1+0.18*Math.sin(r*5))})}});return{on:[...t,...i,"eyes"],far:1,lab:[],view:n.view,...s,zoom:(r)=>Ip(e[Math.max(0,Math.min(e.length-1,Math.floor((r-fn)/Yt)))]),wires:e}};var Xe=(e)=>`<ol class="do">${e.map((t)=>`<li>${t}</li>`).join("")}</ol>`,ht=(e)=>`<div class="box ok"><b>Check</b>${e}</div>`,Pt=(e)=>`<div class="box no"><b>Careful</b>${e}</div>`,Bv=(e)=>`<div class="box"><b>Easy trick</b>${e}</div>`,Vn=(e,t)=>`<table class="bk"><tr>${e.map((n)=>`<th>${n}</th>`).join("")}</tr>${t.map((n)=>`<tr>${n.map((i)=>`<td>${i}</td>`).join("")}</tr>`).join("")}</table>`,Wn='<b class="pon">I (ON)</b>',Nt='<b class="pof">O (OFF)</b>',Ls="Dial on <b>20</b> in the white <b>DCV</b> part.",bi="Dial on <b>200 Ω</b>.",Up="Look at every wire",Kt="Press O and pull out the cable first. ",bo=[],Jh=[],Fp=[],et=(e,t,n,i=[])=>{let s=bo.length;bo.push({h:e,t,...n});for(let r of i){let o=()=>s;if(r.scene!==n){let a=Jh.length;Jh.push({hide:1,h:"",t:"",...r.scene}),o=()=>bo.length+a}Fp.push([r,s,o])}},mt=(e,t,n,i,s,r={})=>({a:[e,t],b:[n,i],q:s,...r}),wr=(e,...t)=>[[e+" V","g","ok"],...t.map(([n,i])=>[n,"r","bad",i])],So=(e,t,n)=>[[e,"g","ok"],[t,"r","bad",n]],kv=(e)=>e.map((t)=>{let[,n,i,s,r,o]=t,a=o=="own",l=a?"Screw "+s.slice(-1):vi(s),c=n=="red"||n=="blue",h=c?zn[r][0].toUpperCase()+zn[r].slice(1)+" wire":xo(n,i);return{nm:c?`${n=="red"?"Red":"Blue"} button, ${zn[r]}, to ${l}`:`${h} to ${l}`,lab:["On the part",a?"Amplifier":"Solder board"],a:[h,{screen:"Screen",mic:"Microphone",amp:"Amplifier",speaker:"Speaker",knob:"Knob",red:"Red button",blue:"Blue button",led:"Light bar, back side"}[n]],b:[l,a?"green connector":xr(s)],ask:`Follow the ${zn[r]} wire with your finger. Are both ends right?`,more:e.indexOf(t)?"":"Your wire can have another colour. Only the 2 names count.",q:So("Yes, both ends are right","No, one end is wrong",a?`Loosen the screw, move the wire to <b>${l}</b>, and turn the screw tight again.`:`Pull that plug out and put it on <b>${l}</b>. Count from the end of the row: letter first, then number.`)}}),jh=(e,t,n,i)=>{let s=Dp(e,t,{view:n,cap:i});return[s,{k:"look",n:"Every wire on the right name",g:Up,set:"Everything is off: switch on O, no cable in. Hold the board like in the picture: <b>1 on the left, A close to you</b>.",items:kv(e),scene:s}]},Cn=["board","ruler","sockets","sockJoints","marks","pins","pinJoints","links","rails","railDots","w_5v","w_3v3","w_gnd"],ii=["usb","sw","caps",...Zh,"bends"];var os=[...Cn,...ii,"esp",...bn>3?["stubs"]:[]],Op=["chg","press","dmm"],Mo=[246,150,16,-10],Tr={cap:[2,22,-48],good:[2,22,-34]};St["Tab 1"]=yn["sw:in"].p.toArray();St["Tab 2"]=yn["sw:out"].p.toArray();St["Long legs"]=yn["caps:+"].p.toArray();St["Stripe legs"]=yn["caps:-"].p.toArray();var zv=()=>Hn([{a:"A11",b:"A24",r:"1",good:"only a 1, or above 50"},{a:"A1",b:"A24",r:"1",good:"only a 1, or above 50"},{a:"A1",b:"A11",r:"1",good:"only a 1, or above 50"}],{...Tr,before:()=>rs(!1)}),wo="The number can climb first, because the capacitors fill up. Wait until it stops.",To="Pull off the wires you added in this part, one by one, and test again after each one. The wire that makes it good is on a wrong pin, or its part is broken.",Qh=()=>({k:"rows",n:"Power rows apart",g:tl,set:`Switch on ${Nt}, <b>no cable</b> in. ${bi} Use the free pins, there is no plug on them.`,scene:{on:[...os,"dmm"],far:1,view:Mo,lab:[],...zv()},items:[mt("A11","3V3 row","A24","GND row",kn(`3V3 and GND are joined. Do <b>not</b> switch on. ${To}`),{more:wo}),mt("A1","5V row","A24","GND row",kn(`5V and GND are joined. Do <b>not</b> switch on. ${To}`),{more:wo}),mt("A1","5V row","A11","3V3 row",kn(`5V and 3V3 are joined. This breaks the ESP32-S3. Do <b>not</b> switch on. ${To}`),{more:wo})]}),Lp=4.2,cl=[Be(16.6),14,ct(8)],Gv=(e,t)=>{let n=e-t;ae.finger.visible=n>0,ae.finger.position.set(cl[0],cl[1]+2.2+26*(1-ze(n,0.1,0.9)),cl[2]+14*(1-ze(n,0.1,0.9)))};St.finger=cl;var Hv=(e="4.75")=>Hn([{a:"A1",b:"A24",r:"5.03",good:e+" to 5.25 V"},{a:"A11",b:"A24",r:"3.30",good:"3.20 to 3.40 V"},{a:"finger",b:"A24",r:"",good:"",n:"Feel the metal box: cool, or a little warm",free:1}],{...Tr,to:yi,from:xi,lead:Lp,before:(t)=>{Mp(t,0.4),Gv(t,Lp+2*Yt)}}),Bp=(e)=>wr(e+" to 5.25",["0, or below 0.5",Kt+"Is the charger in the wall, and is the switch on I? Then test the switch and the red wires again in Part 2, step 7."],[`Between 0.5 and ${e}`,"The charger is too weak, or the cable is thin. Try another charger with <b>5V 2A</b> and another cable. Still low? "+Kt+"Something uses too much power."],["Above 5.3",Kt+"Do not use this charger. It must say <b>5V</b>."],["A minus sign","The 2 tips are swapped. Red goes on A1, black on A24. Read again."]),Vv=wr("3.20 to 3.40",["0, or below 1",Kt+"Is 5V good on A1? Then the ESP32-S3 gives no 3.3 volts, or 3V3 is pulled down by a wrong wire. "+To],["Between 1 and 3.2",Kt+"Something on the 3V3 row uses too much power. "+To],["Above 3.5",Kt+"<b>5V reaches the 3V3 row.</b> Pull out the ESP32-S3 and all plugs. Look for solder between A6 and A8, and for an orange wire on the 5V row. Send me a photo."]),kp=So("Cool, or a little warm","Too hot to keep my finger on it",Kt+"Do not switch it on again. A part sits the wrong way round, or a wire is on a wrong pin. Send me a photo from above."),ul=(e)=>({k:"volts",n:"5V and 3.3V are right",g:ho,set:`The ESP32-S3 has <b>no</b> cable of its own. ${Ls} Put the charger cable in the USB-C socket, then press ${Wn}. Hold the tips far from other pins.`,scene:{on:[...os,...Op,"finger"],far:1,view:Mo,lab:[],...Hv(e)},items:[mt("A1","5V row","A24","GND row",Bp(e)),mt("A11","3V3 row","A24","GND row",Vv),mt("ESP32-S3","the metal box on top","Finger","2 seconds",kp,{lab:["Touch","With"],nm:"ESP32-S3 stays cool",ask:"How does the metal box feel after 1 minute?"})]}),vo={k:"off",t:0,i:0},Kh;if(bn>2){let e=bn==3?104:96,t=bn==3?-4:-30;qh("scrF",e,t,(n)=>{n.position.y=dt+5,X(n,_e(86,1.6,50),ie(11740718,0.5),0,-0.8,0),X(n,_e(69,4,49.6,0.4),gi,-1,2,0),Kh=qt(57.6,43.2,(s,r,o)=>Wv(s,r,o),12);let i=X(n,new Tn(57.6,43.2),new Di({map:Kh,toneMapped:!1}),0,4.06,0);i.rotation.x=-Le/2;for(let s=0;s<14;s++)X(n,_e(2.5,2.5,2.5),Ot,-41.4,-2.9,(s-6.5)*2.54)}),St.scr=[e,dt+9,t]}var zp=(e,t=0,n=0)=>{if(vo.k==e&&Math.abs(vo.t-t)<0.06&&vo.i==n)return;Object.assign(vo,{k:e,t,i:n}),Kh.userData.go()},Gp=[[8,7],[49.6,7],[8,36.2],[49.6,36.2]];function Wv(e,t,n){let{k:i,t:s,i:r}=vo,o=(l,c,h,f,u)=>{e.fillStyle=l,e.fillRect(c,h,f,u)},a=(l,c,h,f="#f4efff",u=t/2)=>$e(e,l,u,c,h,f);if(o(i=="off"?"#08080b":"#130c2b",0,0,t,n),i=="off")return;if(i=="rgb"){[["#e0202c","RED"],["#18a047","GREEN"],["#2057e0","BLUE"]].forEach(([l,c],h)=>{o(l,h*t/3,0,t/3+0.2,n),a(c,n/2,3.6,"#fff",(h+0.5)*t/3)});return}if(i=="text"){a("Hello!",11,9,"#ffc857");for(let l=0;l<5;l++)a("straight and sharp",21+l*4.4,3.4);return}if(i=="dot"){Gp.forEach(([l,c],h)=>{if(e.strokeStyle="#6b4fd8",e.lineWidth=0.5,e.beginPath(),e.arc(l,c,4,0,7),e.stroke(),h==r&&s>0.9)e.fillStyle="#7cf29a",e.beginPath(),e.arc(l,c,2.6,0,7),e.fill()}),a("Touch the ring",n/2,4);return}if(i=="voice"){a("Speak",8,5,"#ffc857");for(let l=0;l<11;l++){let c=4+17*Math.abs(Math.sin(s*5+l*1.7)*Math.sin(s*2.3+l));o(l%2?"#ff7ac6":"#b9a6ff",5.6+l*4.3,27-c/2,2.8,c)}return}if(i=="tone"){a("Test sound",8,5,"#ffc857");for(let l=0;l<4;l++)e.strokeStyle=l<s*3%5?"#7cf29a":"#3a2f66",e.lineWidth=1.3,e.beginPath(),e.arc(22,27,5+l*4,-0.8,0.8),e.stroke();o("#f4efff",13,23.5,5,7);return}if(i=="rec"){let l=3-Math.floor(s*1.5);if(a(l>0?"Recording":"Playing",9,5,l>0?"#ff5d73":"#7cf29a"),l>0)a(String(l),27,18);else e.fillStyle="#7cf29a",e.beginPath(),e.moveTo(23,18),e.lineTo(38,27),e.lineTo(23,36),e.fill();return}if(i=="red"||i=="blue"){let l=i=="red"?"#e0202c":"#2f8fe8";e.fillStyle=s>0.9?l:"#2a2150",e.beginPath(),e.arc(t/2,24,11,0,7),e.fill(),a(i=="red"?"Red button":"Blue button",6.5,4.4);return}if(i=="knob"){let l=5+Math.round(4*Math.sin(s*2));a("Knob",7,5),a(String(l),23,15,"#ffc857");for(let c=0;c<10;c++)o(c<l?"#ffc857":"#3a2f66",5+c*4.8,35,3.6,4);return}if(i=="press"){a("Knob",7,5),a(s>0.9?"pressed":"press it",24,8,s>0.9?"#7cf29a":"#f4efff");return}if(i=="light")a("Light bar",7,5),["#e0202c","#18a047","#2057e0","#f1f1ee"].forEach((l,c)=>{if(o(l,5+c*12.2,18,10,14),c==Math.floor(s*1.2)%4)e.strokeStyle="#ffc857",e.lineWidth=1,e.strokeRect(5+c*12.2,18,10,14)})}var Xv=[-33.3,ss[1]+1.7,ss[2]+6.2],eu=(e,t,n,i={})=>{let s=(r)=>Math.max(0,Math.min(e.length-1,Math.floor((r-fn)/Yt)));return{on:t,far:1,view:n,lab:[],zoom:(r)=>[{p:St.scr,w:76,q:"The screen"}],say:(r)=>[[`${s(r)+1} of ${e.length}: ${e[s(r)][0]}`,...i.cap||[2,26,-46]]],play:{lead:fn,d:fn+e.length*Yt+0.1,list:e.map(()=>[[0,0,0],[0,0,0]]),f:(r)=>{let o=s(r),a=r-fn-o*Yt;i.before?.(r),zp(r<0.4&&!i.live?"off":e[o][1],Math.max(0,Math.round(a*16)/16),e[o][2]||0),i.during?.(e[o],a,r)}}}},tu=(e)=>e.map((t)=>({nm:t[0],a:[t[6]?.[0]||"Do",t[6]?.[1]||""],b:[t[6]?.[2]||"See",t[6]?.[3]||""],lab:["You","The robot"],ask:t[3],q:t[4],more:t[5]||""})),nu='Tell me: <b>"send the test program"</b>. I send it through this cable.',iu=`The charger cable must be <b>out</b> and the switch on ${Nt} before this cable goes in. Never both at the same time.`,su=(e,t,n,i)=>({on:[...e,"mac","scrF"],far:1,view:t,lab:i,zoom:(s)=>s<2.6?[{p:Xv,w:40,q:"Port on the ESP32-S3"}]:[{p:St.scr,w:76,q:"The screen"}],say:(s)=>[[s<1.6?"Cable from the Mac into the ESP32-S3":s<3?"The red light turns on":"I send the test program",2,30,-46]],play:{d:6,f:(s)=>{ol(ze(s,0.5,1.6)),Ds(s>1.7),zp(s>3.6?n:"off",s>3.6?Math.round((s-3.6)*8)/8:0)}}}),Ao={};if(bn==2)for(let[e,t,n]of[["s1","w_usb_red",0.97],["s2","w_sw_out",0.035],["s3","w_caps_+",0.02],["s4","w_caps_-",0.025]]){yt(e,(r)=>{let o=X(r,new Zi(2.4,2.4,11,24,1,!0),ie(1579037,0.6,0,{side:jn}));o.castShadow=!1});let i=ae[e].children[0],s=an([0,1,0]);Ao[e]=(r,o=1)=>{let a=al[t],l=Math.max(0.001,Math.min(0.999,n+(n>0.5?-1:1)*(1-r)*(n>0.5?0.34:0.2)));i.position.copy(a.getPointAt(l)),i.quaternion.setFromUnitVectors(s,a.getTangentAt(l)),i.scale.set(o,1,o)}}var Mr=["s1","s2","s3","s4"],ll=()=>Mr.forEach((e)=>Ao[e](0));var hl={w_sw_out:0.4,"w_caps_+":0.34,"w_caps_-":0.42,w_usb_black:0.5},qv=(...e)=>e.forEach((t)=>{ni(t,hl[t]),ae[t].children[2].visible=!1}),dl={},Hp=[],Eo=(e,t)=>{let n=new He;t(n,(i,s,r,o,a)=>Hp.push([i,s,an([r,o,a]),e])),dl[e]=n},si=(e,t,n,i,s,r=[0,0,0],o=1)=>{let a=new He;return es[t][2](a,{}),a.position.set(n,i,s),a.rotation.set(...r),a.scale.setScalar(o),a.traverse((l)=>{if(l.name=="stand")l.visible=!1}),e.add(a),a},Np=(e,t,n,i,s=11,r=6,o=1)=>{let a=new He;a.position.set(t,0,n);for(let l=0;l<r;l++)X(a,new Li(s-l%2*2*o,o,10,60),ie(i,0.45),0,o+(l>>1)*1.9*o,0).rotation.x=Le/2;return e.add(a),a},ru=(e,t,n,i=0.8)=>X(e,new Ki(new Ji(t.map(an),!1,"centripetal"),60,i,10),ie(n,0.45)),ou=(e,t,n,i,s=70)=>{let r=new He;return r.position.set(t,0,n),i.forEach((o,a)=>{let l=new He;l.position.z=a*5,ru(l,[[-s/2+13,1.3,0],[0,1.3,0.6],[s/2-13,1.3,0]],o,0.72);for(let c of[-1,1])X(l,_e(14,2.45,2.45,0.15),Ot,c*(s/2-7),1.3,0);r.add(l)}),e.add(r),r},fl=(e)=>(t)=>dl[e].children.forEach((n,i)=>{n.userData.y??=n.position.y,cp(n,n.userData.y+(1-ze(t,i*0.22,i*0.22+0.7))*45)}),Yv=()=>{Eo("table",(C,P)=>{P("USB-C socket with 2 wires",si(C,"usb",-92,0,-30),6,0,-16),P("Small switch",si(C,"sw",-46,0,-30),0,14,-14),P("2 capacitors, 1000uF",si(C,"caps",0,0,-26),0,20,-22);let O=Np(C,48,-28,14826318);Np(C,76,-28,2894390),P("Red and black wire",O,14,6,-18);let H=new He;H.position.set(-84,0,34);for(let z=0;z<3;z++)X(H,Oe(2.5,34,20),ie(1579037,0.6),0,2.5,z*7).rotation.z=Le/2;C.add(H),P("Heat shrink, 5 mm",H,0,5,-8);let F=new He;F.position.set(-20,0,40),X(F,_e(34,24,30,4),ie(15856116,0.4),0,12,0),Yh(F,30,12,24.1,(z)=>$e(z,"5V 2A",15,6,6,"#50505a")),C.add(F),P("Charger and cable",F,0,24,-22);let U=new He;U.position.set(62,8,40);let G=oo();G.scale.setScalar(0.94),U.add(G),X(U,_e(82,13,46,5),ie(13220095,0.15,0.1,{transparent:!0,opacity:0.34,depthWrite:!1}),0,0.5,0),C.add(U),P("ESP32-S3 stays in its bag until step 10",U,0,8,-28)}),et("Put these on the table",Xe(["The <b>USB-C socket</b> with one red and one black wire.","The <b>small switch</b>, with I and O on it.","2 <b>capacitors</b> that say <b>1000uF 16V</b>.","Red and black wire, 22AWG. Heat shrink tube of 5 mm.","A <b>5V 2A charger</b> with a wide USB port, and its cable to USB-C.","Your solder board from Part 1, soldering iron, wire stripper and multimeter."])+ht("The 60 tests of Part 1 are all good.")+Pt("The ESP32-S3 <b>stays in its bag</b> until step 10. First we prove that the power is right."),{on:[],loose:"table",view:[250,140,8],play:{d:2.8,f:fl("table")}}),yt("usbl",(C)=>{for(let[P,O,H,F]of[[14826318,0,46,"red"],[2894390,0,88,"black"]]){let U=yn["usb:"+F].p;ru(C,[U.toArray(),[-74,-5,U.z+(H<60?-4:5)],[-56,-7.6,H],[-40,-7.6,H]],P,0.82);let G=X(C,Oe(0.42,6,10),gt,-37,-7.6,H);G.rotation.z=Le/2}}),St["Red wire"]=[-36,-7,46],St["Black wire"]=[-36,-7,88];let e={on:["usb","usbl","chg","dmm"],far:1,view:[210,130,40,-30],lab:[],...Hn([{a:"Red wire",b:"Black wire",r:"5.06",good:"4.75 to 5.25 V"}],{to:yi,from:0,lead:3,spot:[36,dt,40],rest:[[4,dt+3,88],[4,dt+3,98]],cap:[-40,14,10],good:[-40,14,21],before:(C)=>{Sr(ze(C,1.2,2.2))}})};et("Test the USB-C socket alone",Xe(["Take off <b>5 mm</b> of plastic at the end of both wires.","Tape the 2 wires to the table, <b>5 cm apart</b>. The bare ends must never touch each other.",Ls,"Now put the charger cable in the socket.","Red tip on the red wire, black tip on the black wire.","<b>Pull the cable out again.</b>"])+ht("<b>4.75 to 5.25 V</b>, without a minus sign.")+Pt("Use the wide USB port of the charger. A cable with USB-C at both ends often gives no power to a simple socket like this."),e,[{k:"usb",n:"The socket gives 5 volts",g:ho,set:"The 2 bare ends are far apart. "+Ls+" Charger cable <b>in</b>.",scene:e,items:[mt("Red wire","bare end","Black wire","bare end",wr("4.75 to 5.25",["0","Pull the cable out. Try the cable the other way round, then another cable from a <b>wide</b> USB port. Still 0? The socket is broken."],["About -5","In your socket the 2 colours are <b>swapped</b>. Stop here and tell me. Do not solder it yet."],["Another number","Use another charger. It must say <b>5V</b>."]),{nm:"Red wire and black wire"})]}]);let t=St["Tab 1"],n=St["Tab 2"],i=[150,88,30,-44];et("Solder the switch",Xe(["Cut <b>15 cm of red wire</b>. Take off 5 mm at both ends.","Slide a <b>15 mm piece of heat shrink</b> on each red wire, and push it far back.","Solder the red wire of the <b>USB-C socket</b> to one tab.","Solder your new red wire to the <b>other</b> tab.","Leave the black wire of the socket alone."])+ht("One red wire on each tab. Both tabs are the same, so left or right does not matter.")+Bv("Push the bare wire through the small hole of the tab and bend it. Then it stays still while you solder.")+Pt("Do not shrink the tubes yet. First we test. For the case we open these 2 joints one more time."),{on:["usb","sw","w_usb_red","w_sw_out","w_usb_black","s1","s2","ironT"],far:1,view:i,lab:[["USB-C socket",-88,4,52]],say:(C)=>[[C<1.4?"Red wire of the socket":C<3.4?"Solder it to one tab":C<5?"Your new red wire, 15 cm":C<7?"Solder it to the other tab":"One red wire on each tab",-40,4,22]],zoom:(C)=>[{p:[-40,t[1],t[2]-1],w:24,q:"The 2 tabs of the switch"}],play:{d:7.8,f:(C)=>{ll(),qv("w_usb_black"),ni("w_usb_red",0.45+0.55*ze(C,0.2,1.4)),ae.w_usb_red.children[2].visible=!1,ae.w_sw_out.visible=ae.s2.visible=C>3.5,ni("w_sw_out",0.02+0.38*ze(C,3.6,4.8)),ae.w_sw_out.children[2].visible=!1,ae.w_sw_out.children[1].visible=!1;let P=_o(C,[[1.7,t],[5.2,n]]);ae.w_usb_red.children[2].visible=P>0,ae.w_sw_out.children[1].visible=P>1}}});let s=St["Long legs"],r=St["Stripe legs"];et("Join the 2 capacitors",Xe(["Put one capacitor <b>on top of the other</b>, with both <b>stripes on the same side</b>. Tape them.","Twist the 2 <b>long</b> legs together. Twist the 2 legs at the <b>stripe</b> together.","Cut 10 cm of red and 10 cm of black wire. Slide a heat shrink piece on each.","<b>Red</b> wire to the long legs. <b>Black</b> wire to the stripe legs.","Cut off the leg ends that stick out."])+ht("Red is on the side <b>without</b> a stripe. Black is on the side <b>with</b> the stripe.")+Pt("A capacitor the wrong way round gets hot and can burst. Look at the stripes twice."),{on:["caps","w_caps_+","w_caps_-","s3","s4","ironT"],far:1,view:[110,78,58,36],lab:[],say:(C)=>[[C<1.6?"Stripes on the same side":C<2.6?"Tape them, then twist the legs":C<5?"Red wire to the long legs":C<7.4?"Black wire to the stripe legs":"Red: no stripe. Black: stripe",40,24,98]],zoom:(C)=>C<2.6?[{p:[40,4,72],w:34,q:"Both stripes on the right"}]:[{p:[40,s[1],s[2]],w:26,q:"The 2 joints",marks:[["long legs",-1.2,...s],["stripe",1.2,...r]]}],play:{d:8,f:(C)=>{ae.caps.traverse((O)=>{if(O.name=="cap1")O.position.y=26*(1-ze(C,0.3,1.4));if(O.name=="band")O.visible=C>1.8}),Ao.s3(0),Ao.s4(0);for(let[O,H,F]of[["w_caps_+","s3",2.7],["w_caps_-","s4",5.1]])ae[O].visible=ae[H].visible=C>F,ni(O,0.02+(hl[O]-0.02)*ze(C,F,F+0.9)),ae[O].children[2].visible=!1;let P=_o(C,[[3.4,s],[5.8,r]]);ae["w_caps_+"].children[1].visible=P>0,ae["w_caps_-"].children[1].visible=P>1}}});let o=[["w_sw_out","B4","red, from the switch"],["w_caps_+","B3","red, from the capacitors"],["w_caps_-","B13","black, from the capacitors"],["w_usb_black","B14","black, from the USB-C socket"]],a=(C)=>{let[P,,O]=ns(C);return[P,1,O]};et("Put 4 wires in row B",Xe(["Lay the board with <b>1 on the left, A close to you</b>.","Take off <b>8 mm</b> of plastic at the end of the 4 wires. Twist each one, and melt a little solder on it.","Push each bare end down through its hole, until the plastic touches the board.","Red wires come in through the gap at <b>A7</b>, black ones through the gap at <b>A12</b>."])+Vn(["Wire","Hole"],[["Red, from the switch","B4"],["Red, from the capacitors","B3"],["Black, from the capacitors","B13"],["Black, from the USB-C socket","B14"]])+ht("Reds behind the <b>5V</b> pins, blacks behind the <b>GND</b> pins. Row B is the empty row behind row A.")+Pt("Never in B6 or B7. C6 and C7 beside them belong to the ESP32-S3."),{on:[...Cn,...ii.filter((C)=>C!="bends"),...Mr],far:1,view:[130,88,26,-8],lab:[],say:(C)=>{let P=Math.min(3,Math.floor(C/2));return[[C>8?"4 wires are in":`${P+1} of 4: ${o[P][2]}, in ${o[P][1]}`,0,16,-36]]},zoom:(C)=>{let P=Math.min(3,Math.floor(C/2));return[{p:a(o[P][1]),w:24,q:o[P][1]}]},play:{d:8.5,f:(C)=>{ll(),o.forEach(([P],O)=>ni(P,hl[P]+(1-hl[P])*ze(C,O*2+0.2,O*2+1.6)))}}});let l=[4,3,13,14];et("Solder them under the board",Xe(["Turn the board over, front to back. <b>1 stays on the left</b>, row A is now at the back.","Bend each bare end towards row A, flat on the <b>bare row wire</b>.","Solder it there: heat both, then add solder until it flows on both.","Cut off what sticks out.","Pull each wire gently. It must not move."])+Vn(["End","Solder it on"],[["B3 and B4","5V row, at A3 and A4"],["B13 and B14","GND row, at A13 and A14"]])+ht("B3 and B4 may touch each other, both are 5V. B13 and B14 too, both are GND.")+Pt("No solder on <b>A7 and A12</b>. They keep 5V, 3V3 and GND apart."),{on:[...Cn,"bends","iron"],flip:1,lab:[],say:(C)=>{let P=Math.min(3,Math.floor(C/2.2));return[[C>8.8?"4 joints done":`B${l[P]}: bend it to A${l[P]} and solder`,0,-9,ct(8)]]},zoom:(C)=>{let P=Math.min(3,Math.floor(C/2.2));return[{p:[Be(l[P]),-2.9,ct(17.5)],w:20,q:`B${l[P]} to A${l[P]}`}]},play:{d:9.3,f:(C)=>{let P=null;if(ae.bends.children.forEach((O,H)=>{let F=C-H*2.2;if(O.children[0].geometry.setDrawRange(0,Math.floor(24*(0.25+0.75*ze(F,0.2,0.9)))*60),O.children[1].visible=F>1.5,F>1&&F<2)P=l[H]}),ae.iron.visible=!!P,P)hp(Be(P),ct(18),0,-3)}}});let c=[...Cn,...ii,...Mr,"press","dmm"],h=(C)=>(P)=>{ll();let O=Math.max(0,Math.floor((P-fn)/Yt));rs(C[Math.min(O,C.length-1)]),ae.press.visible=!1},f=Hn([{a:"Tab 1",b:"Tab 2",r:"00.4",good:"00.0 to 03.0",n:"Switch on I: Tab 1 to Tab 2"},{a:"Tab 2",b:"A1",r:"00.5",good:"00.0 to 03.0",w:["w_sw_out"]},{a:"Long legs",b:"A1",r:"00.5",good:"00.0 to 03.0",w:["w_caps_+"]},{a:"Stripe legs",b:"A24",r:"00.5",good:"00.0 to 03.0",w:["w_caps_-"]}],{...Tr,before:h([1,1,1,1])}),u=Hn([{a:"Tab 1",b:"Tab 2",r:"1",good:"only a 1",n:"Switch on O: Tab 1 and Tab 2"},{a:"A1",b:"A24",r:"1",good:"only a 1, or above 50"},{a:"A1",b:"A8",r:"1",good:"only a 1"},{a:"A8",b:"A24",r:"1",good:"only a 1"}],{...Tr,before:h([0,0,0,0])}),g={on:c,far:1,view:Mo,lab:[],...f},_=`<b>No cable</b> in the socket, ESP32-S3 not in. The heat shrink is pushed back, so you can touch the joints. ${bi} First touch the tips together: about 00.4.`;et("Test without power",Xe(["<b>No cable</b> in the USB-C socket. The ESP32-S3 is not in the board.","Board with 1 on the left, A close to you.",bi,"Press the button and follow the picture."])+ht("Joined: <b>00.0 to 03.0</b>. Apart: <b>only a 1</b>.")+Pt("5V and GND: the number can climb for a few seconds. That is the capacitors. It must end at a 1."),g,[{k:"join",n:"The power path",g:Wh,set:_,scene:g,items:[mt("Tab 1","switch, wire from the USB-C socket","Tab 2","switch, wire to the board",gr("Press the <b>I</b> side of the switch and test again. Still a 1? Press the tips harder on the bare tabs. If it stays a 1 on both sides, the switch is broken."),{nm:"Tab 1 to Tab 2, switch I",more:`Press ${Wn}.`}),mt("Tab 2","switch","A1","5V row",gr("The red wire has no contact. Pull gently at <b>B4</b> and at <b>Tab 2</b>. Solder the loose end again.")),mt("Long legs","capacitors, red wire","A1","5V row",gr("The red wire has no contact at the capacitors or at <b>B3</b>. Solder the loose end again.")),mt("Stripe legs","capacitors, black wire","A24","GND row",gr("The black wire has no contact at the capacitors or at <b>B13</b>. Solder the loose end again."))]},{k:"gap",n:"What must stay apart",g:tl,set:_,scene:{on:c,far:1,view:Mo,lab:[],...u},items:[mt("Tab 1","switch","Tab 2","switch",[["Only a 1","g","ok"],["A number","r","bad","Press the <b>O</b> side and test again. Still a number? The 2 red wires touch each other at the tabs."]],{nm:"Tab 1 and Tab 2, switch O",more:`Press ${Nt}.`}),mt("A1","5V row","A24","GND row",kn("5V and GND are joined. Do <b>not</b> put a cable in. Look under the board between A6 and A13, and at the 2 joints of the capacitors."),{more:wo}),mt("A1","5V row","A8","3V3 row",kn("5V and 3V3 are joined. This would break the ESP32-S3. Look for solder across <b>A7</b> under the board.")),mt("A8","3V3 row","A24","GND row",kn("3V3 and GND are joined. Look for solder across <b>A12</b> under the board, and at the black joints B13 and B14."))]}]);let b=3.4,p={on:[...Cn,...ii,...Mr,...Op],far:1,view:Mo,lab:[],...Hn([{a:"A1",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Switch O: 5V row and GND"},{a:"A1",b:"A24",r:"5.05",good:"4.75 to 5.25 V",n:"Switch I: 5V row and GND"},{a:"A8",b:"A24",r:"0.00",good:"0.00 to 0.10 V"},{a:"R4",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Pin 14, R4 and GND"},{a:"D6",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Pin 21, D6 and GND"},{a:"D7",b:"A24",r:"0.00",good:"0.00 to 0.10 V",n:"Pin 47, D7 and GND"}],{...Tr,to:yi,from:xi,lead:b,before:(C)=>{ll(),ae.press.visible=!1,Sr(ze(C,0.6,1.8)),$h(C,b+Yt+0.8,1),rs(C>b+Yt+0.8)}})},m=(C)=>wr("0.00 to 0.10",["More than 0.5",Kt+`Power reaches <b>${C}</b>, where it must not be. Do not put in the ESP32-S3. Look under the board for solder that touches the 5V row or the red wire P3 to A1.`]);et("Measure 5V, without the ESP32-S3",Xe(["The ESP32-S3 is <b>still in its bag</b>.",`Switch on ${Nt}. ${Ls}`,"Put the charger cable in the USB-C socket.",`Press ${Wn} when the picture tells you.`,"At the end press O, and <b>pull the cable out</b>."])+Vn(["Place","Good"],[["A1, switch O","0.00"],["A1, switch I","4.75 to 5.25"],["A8 and all other pins","0.00"]])+Pt("Hold the 2 tips far apart. If they touch each other or 2 pins at once, there is a short."),p,[{k:"five",n:"5V only where it belongs",g:ho,set:`ESP32-S3 <b>not</b> in the board. ${Ls} Switch on ${Nt}, then the charger cable in.`,scene:p,items:[mt("A1","5V row","A24","GND row",wr("0.00 to 0.10",["About 5",`The switch is on I. Press ${Nt} and read again. Still 5? The 2 red wires touch at the switch.`]),{nm:"A1, switch O",more:`The switch is on ${Nt}.`}),mt("A1","5V row","A24","GND row",Bp("4.75"),{nm:"A1, switch I",more:`Now press ${Wn}.`}),mt("A8","3V3 row","A24","GND row",m("A8"),{more:"Leave the switch on I."}),mt("R4","pin 14, beside 5V","A24","GND row",m("R4")),mt("D6","pin 21","A24","GND row",m("D6")),mt("D7","pin 47","A24","GND row",m("D7"),{more:`After this one: press ${Nt} and pull the cable out.`})]}]);let M=["Tab 1","Tab 2","Long legs","Stripe legs"];et("Cover the 4 joints",Xe(["Cable <b>out</b>, switch on O.","Slide each heat shrink tube over its joint. No bare metal may show.","Hold a lighter <b>below</b> it for 2 seconds, or roll the hot iron along it. The tube gets tight.","Put a drop of hot glue where the 4 wires enter row B, so they cannot bend and break."])+ht("You see no bare metal at the switch and the capacitors.")+Pt("Keep the flame moving. If the plastic of the wire gets soft, stop."),{on:[...Cn,...ii,...Mr,"ironT"],far:1,view:[150,100,34,-6],lab:[],say:(C)=>{let P=Math.min(3,Math.floor(C/1.9));return[[C>7.6?"All 4 joints are covered":`${P+1} of 4: ${M[P]}`,0,24,8]]},zoom:(C)=>{let P=Math.min(3,Math.floor(C/1.9));return[{p:ns(M[P]),w:30,q:M[P]}]},play:{d:8.2,f:(C)=>{let P=null;if(Mr.forEach((O,H)=>{let F=C-H*1.9;if(Ao[O](ze(F,0.1,0.9),1-0.38*ze(F,1.1,1.6)),F>1&&F<1.7)P=[H,F]}),ae.ironT.visible=!!P,P){let O=ns(M[P[0]]);ae.ironT.children[0].position.set(O[0],O[1]+1.8,O[2]-8+14*(P[1]-1)),ae.ironT.children[1].visible=!1}else ae.ironT.children[1].visible=!0}}}),yt("espU",(C)=>{let P=oo();P.rotation.x=Le,P.position.set(0,dt+4.6,0),C.add(P);let O=X(C,_e(96,1.2,52,0.4),ie(12160346,0.9),0,dt+0.6,0);O.receiveShadow=!0;let H=X(P,new An(4,16,12),new Di({color:16724016,transparent:!0,opacity:0.4,depthWrite:!1}),-24.5,0,14.5);H.name="uled"});let T=(C,P)=>[Be(C),dt+4.6+6.4,P*12.7];St["3V3 pin"]=T(23,1),St["GND pin"]=T(23,-1),St["5V pin"]=T(3,1),St["GND pin 2"]=T(2,-1);let S=[["5V",Be(3),4,22],["3V3",Be(23),4,22],["GND",Be(23),4,-22],["GND",Be(2),4,-22]],w=[190,100,2,22],A={spot:[80,dt,0],cap:[0,20,-36],good:[0,20,-26],rest:[[50,dt+3,34],[50,dt+3,44]]},d=(C)=>ae.espU.traverse((P)=>{if(P.name=="uled")P.visible=C}),x={on:["espU","dmm"],far:1,view:w,lab:S,...Hn([{a:"3V3 pin",b:"GND pin",r:"1",good:"only a 1, or above 50"},{a:"5V pin",b:"GND pin 2",r:"1",good:"only a 1, or above 50"}],{...A,before:()=>d(!1)})},R=[-33.3,dt+2.9,-6.2],L={on:["espU","mac","dmm"],far:1,view:w,lab:S,...Hn([{a:"3V3 pin",b:"GND pin",r:"3.30",good:"3.20 to 3.40 V"},{a:"5V pin",b:"GND pin 2",r:"",free:1,good:"",n:"After 1 minute: cool, or a little warm"}],{...A,to:yi,from:xi,lead:3,before:(C)=>{ol(ze(C,0.6,1.8),R),d(C>1.9)}})};et("Test the ESP32-S3 alone",Xe(["Take the ESP32-S3 out of its bag. Hold it at the edges.","Lay it <b>on its back</b> on dry cardboard, pins up, USB ports on the <b>left</b>.","First 2 tests without a cable, on <b>200 Ω</b>.","Then put a cable from your <b>Mac</b> in one of its USB ports. Both ports are fine.","Measure 3V3, wait 1 minute, feel it, and pull the cable out."])+ht("3V3 to GND: <b>only a 1, or above 50</b>. With the cable: <b>3.20 to 3.40 V</b>, and it stays cool.")+Pt("Use only the <b>corner pins</b>. In the middle a tip can touch 2 pins at once.")+'<div class="box"><b>Is it bad?</b>Then it came broken from the shop, because it was never in your board. Send me the number, and take it back.</div>',x,[{k:"esp0",n:"ESP32-S3 without a cable",g:tl,set:`No cable. The ESP32-S3 lies on its back, USB on the left. ${bi}`,scene:x,items:[mt("3V3 pin","front row, last pin on the right","GND pin","back row, last pin on the right",kn("3V3 and GND are joined <b>inside</b> this ESP32-S3. Do not use it. It was never in your board, so the shop should change it.")),mt("5V pin","front row, second pin from the left","GND pin 2","back row, first pin on the left",kn("5V and GND are joined <b>inside</b> this ESP32-S3. Do not use it. The shop should change it."),{nm:"5V pin and GND pin"})]},{k:"esp1",n:"ESP32-S3 with the Mac cable",g:ho,set:`Cable from the Mac in the ESP32-S3. A small light turns on. ${Ls}`,scene:L,items:[mt("3V3 pin","front row, last pin on the right","GND pin","back row, last pin on the right",wr("3.20 to 3.40",["0","Is the small light on? If not, use another cable: some cables only charge. Then press the tips on bare metal."],["Another number","Pull the cable out. Do not use this ESP32-S3. Send me the number."])),mt("ESP32-S3","the metal box","Finger","2 seconds",kp,{lab:["Touch","With"],nm:"It stays cool",ask:"How does it feel after 1 minute?",more:"After this one: pull the cable out."})]}]),et("Push in the ESP32-S3",Xe([`Switch on ${Nt}, charger cable <b>out</b>, Mac cable <b>out</b>.`,"Board with 1 on the left, A close to you.","USB ports of the ESP32-S3 to the <b>left</b>, names up.","Put all 44 pins on their holes. Look from the front and from the back: no pin stands beside a hole.","Push slowly and straight, first left, then right."])+ht("Back row: <b>5V is at P3</b>, 3V3 at P23. Front row: GND is at F23.")+Pt("One hole to the left or right breaks it. Holes 2 and 23 are both filled, 1 and 24 are empty."),{on:[...Cn,...ii,"esp"],far:1,view:[140,100,8,-4],tilt:0.55,lab:[["USB ports left",-46,18,ct(8)-4]],say:(C)=>[[C<2.6?"Names up, USB to the left":"All 44 pins are in",0,34,-30]],zoom:(C)=>[{p:[Be(3),6,ct(3)],w:22,q:"5V at P3"},{p:[Be(23),6,ct(13)],w:22,q:"GND at F23"}],play:{d:3.4,f:(C)=>{$v(),ae.esp.children[0].position.set(0,ss[1]+38*(1-ze(C,0.3,2.2)),ss[2])}}});let D=ul("4.75");et("First time together",Xe(["The ESP32-S3 has <b>no</b> cable of its own.",`${Ls} Charger cable in, then press ${Wn}.`,"The small light on the ESP32-S3 turns on.","Measure 5V, then 3.3V. Then feel the metal box.",`Press ${Nt} and pull the cable out.`])+Vn(["Place","Good"],[["A1 and A24","4.75 to 5.25"],["A11 and A24","3.20 to 3.40"],["Metal box after 1 minute","not hot"]])+Pt("Smell something, or is it hot? Press O at once and pull the cable out."),D.scene,[D])},$v=()=>{},Zv=()=>{let e=Oi("screen"),t=(...S)=>e.filter((w)=>S.includes(w[2])),n=[...os,"screen"],i=[212,112,0,46],s=[40,28,-48],r={view:i,cap:s};Eo("table",(S,w)=>{w("Screen, back side up",si(S,"screen",-30,9,-20),0,6,-34),w("13 jumper wires",ou(S,78,-44,[15763770,2894390,3516392,10132646,10117848,4177762,15909424,15856110,15909424,3516392,4177762,10117848,10132646]),0,6,-9)}),et("Get the screen ready",Xe([`Switch on ${Nt}. Pull out the charger cable <b>and</b> the Mac cable.`,"Lay the screen on its face, on a soft cloth. The 14 pins point up, on the <b>left</b>.","Read the pin names on the back.","Take 13 whole jumper wires, with a plug at both ends."])+'<img src="../../assets/u1.jpg" alt="The place U1 on the back of the screen" loading="lazy">'+ht("On the back, <b>U1 has a black chip</b>. Without it the picture works, but touch does not.")+Pt("Never plug a wire in or out while the power is on."),{on:[],loose:"table",view:[240,130,-8],play:{d:1.6,f:fl("table")}});let o=(S,w,A,d="")=>et(S,A+Vn(["Screen","Board","Colour"],w.map((x)=>[x[2],vi(x[3])+", "+xr(x[3]).replace("pin ","").replace(", second wire pin",", 2nd"),zn[x[4]]]))+d,yo(w,[...n,...a],r)),a=[],l=t("VCC","GND"),c=t("CS","RESET","DC","SDI","SCK","LED"),h=t("T_CLK","T_CS","T_DIN","T_DO","T_IRQ"),f=(S)=>S.map((w)=>`w_${w[1]}_${w[2]}`);o("Screen: 2 power wires",l,Xe(["First put the plug on the screen, then on the board.","Read the name, then count the hole: letter, number."]),Pt("VCC goes to the <b>3V3 row</b>, never to 5V.")),a.push(...f(l)),o("Screen: 6 picture wires",c,Xe(["All 6 go to <b>row D</b>, in front of the ESP32-S3.","One wire at a time. Push until you feel it stop."]),ht("D15 to D18 are side by side, and D6 and D7 are side by side.")),a.push(...f(c)),o("Touch: 5 wires",h,Xe(["T_CLK and T_DIN go to <b>row C</b>, right in front of D6 and D7.","The other 3 go to <b>row R</b>, behind the ESP32-S3."]),ht("One pin of the screen stays <b>empty: SDO</b>."));let[u,g]=jh(e,n,i,s);et("Look at every wire",Xe(["Do not switch on yet.","Press the button. You see only one wire each time.","Follow it with your finger, and read both names."])+ht("13 wires, and SDO is empty."),u,[g]);let _=Qh(),b=ul("4.75");et("Test without power",Xe([`Switch on ${Nt}, both cables <b>out</b>.`,bi,"Use the free pins A1, A11 and A24."])+ht("<b>Only a 1, or above 50</b>, when the number stops.")+Pt("A small number means a wire is on a wrong pin. Do not switch on."),_.scene,[_]),et("Switch on and measure",Xe([`Charger cable in, then press ${Wn}.`,"Measure 5V and 3.3V, and feel the ESP32-S3.",`Press ${Nt} and pull the cable out.`])+ht("The screen can stay <b>dark or white</b>. That is normal, there is no program yet."),b.scene,[b]),et("Send the test program",Xe([`Press ${Nt} and pull the charger cable out.`,"Put the cable from your <b>Mac</b> in the ESP32-S3.",nu,"Leave the cable in for the next step."])+ht("After about 1 minute you see 3 colours.")+Pt(iu),su([...Cn,...ii,"esp"],i,"rgb",[]));let p="Press a little harder, or use your nail. Still nothing? Check T_CS, T_DIN, T_DO, T_CLK and T_IRQ again. No chip on U1? Then this screen has no touch.",M=[["3 colours","rgb",0,"Do you see red, green and blue, in this order?",[["Yes, just like the picture","g","ok"],["Other colours, or another order","","bad","Your wires are good. I only change one line in the program. Tell me which colours you see."],["White or dark","r","bad","Check CS, DC, RESET, SDI, SCK and LED again, one by one. Dark means LED, white means one of the others."]],"",["Look","at the screen","3 colours","red, green, blue"]],["Text","text",0,"Is the text straight and sharp?",[["Yes","g","ok"],["Turned or mirrored","","bad","Your wires are good. I turn it in the program. Tell me how it looks, or send a photo."],["Lines or snow","r","bad","SCK or SDI has a bad contact. Push both plugs in again at both ends."]],"",["Look","at the screen","Hello!","straight and sharp"]],...["top left","top right","bottom left","bottom right"].map((S,w)=>["Touch "+S,"dot",w,"Is the green dot under your finger?",[["Yes","g","ok"],["The dot is somewhere else","","bad","Touch works. I set the corners in the program. Tell me where the dot is."],["No dot","r","bad",p]],"",["Touch","the ring "+S,"Green dot","under your finger"]])],T=eu(M,[...Cn,"esp","mac","scrF","finger"],i,{cap:s,live:1,before:()=>{ol(1),Ds(!0)},during:(S,w)=>{let A=S[1]=="dot";if(ae.finger.visible=A,A){let[d,x]=Gp[S[2]],R=St.scr;ae.finger.position.set(R[0]-28.8+d,R[1]+24*(1-ze(w,0.2,0.9)),R[2]-21.6+x)}}});et("Try the screen",Xe(["The Mac cable is in, the charger cable is out.","Press the button and compare with the picture.","Touch the 4 rings with your finger."])+ht("Colours, text and touch are all good. Then the screen is finished."),T,[{k:"see",n:"Picture and touch",g:"Try it",set:"The Mac cable is in the ESP32-S3, the test program is running.",scene:T,items:tu(M)}])},Jv=()=>{let e=[232,118,2,-52],t=[-14,30,-56],n={view:e,cap:t},i=Oi("mic"),s=Oi("amp"),r=Oi("speaker"),o=(R,...L)=>R.filter((D)=>L.includes(D[2])),a=(R)=>R.map((L)=>`w_${L[1]}_${L[2]}`),l=[...os],c=[];Eo("table",(R,L)=>{L("Microphone",si(R,"mic",-96,14,-24,[1.05,0,0]),0,10,-8),L("Amplifier",si(R,"amp",-46,16,-24,[1.05,Le/2,0]),0,8,-14),L("Speaker",si(R,"speaker",6,0,-14),0,18,-40),L("11 jumper wires",ou(R,76,-40,[15763770,2894390,9067060,15909424,4177762,3516392,14826318,2894390,10117848,10132646,15856110]),0,6,-9)}),et("Get the sound parts ready",Xe([`Switch on ${Nt}, both cables <b>out</b>. The screen stays connected.`,"The round <b>microphone</b>, the purple <b>amplifier</b> with the green connector, and the <b>speaker</b>.","11 whole jumper wires and a small screwdriver."])+ht("The microphone and the amplifier have their <b>metal pins already soldered</b>. Loose pins in the bag? Tell me first, then I add a soldering step.")+Pt("Do not touch or blow into the small hole of the microphone."),{on:[],loose:"table",view:[250,130,-4],play:{d:1.8,f:fl("table")}});let h=(R)=>[R[2],vi(R[3])+", "+xr(R[3]).replace("pin ",""),zn[R[4]]],f=(R,L,D,C,P="")=>{et(R,D+Vn([C,"Board","Colour"],L.map(h))+P,yo(L,[...l,L[0][1],...c],n)),c.push(...a(L),L[0][1])};f("Microphone: 3 power wires",o(i,"VDD","GND","L/R"),Xe(["Hold the microphone with its names towards you. The pins are on the back.","VDD to the <b>3V3 row</b>.","GND and L/R both to the <b>GND row</b>."]),"Microphone",Pt("Never VDD on the 5V row. 5V breaks this microphone.")),f("Microphone: 3 sound wires",o(i,"WS","SCK","SD"),Xe(["These 3 go to <b>row R</b>, behind the ESP32-S3, side by side."]),"Microphone",ht("All 6 pins of the microphone have a wire.")),f("Amplifier: 2 power wires",o(s,"VIN","GND"),Xe(["Read the names on the purple board.","VIN to the <b>5V row</b>. This is the only red jumper wire here.","GND to the GND row."]),"Amplifier",Pt("Do not swap VIN and GND.")),f("Amplifier: 3 sound wires",o(s,"DIN","BCLK","LRC"),Xe(["These 3 go to <b>row R</b>, right beside the microphone wires."]),"Amplifier",ht("<b>GAIN and SD stay empty.</b> The amplifier also has a pin with the name SD. It is not the SD of the microphone.")),yt("driver",(R)=>{let L=new He;X(L,Oe(1,30,16,0.7),gt,0,15,0),X(L,Oe(4,26,20),ie(15910962,0.5),0,43,0),R.add(L)});let u=an([0,1,0]).applyEuler(new Ln(1.05,Le/2,0)),g=new xt().makeRotationFromEuler(new Ln(1.05,Le/2,0)).setPosition(-72,dt+20,8),_=[-2.5,2.5].map((R)=>an([-6.2,8.6,R]).applyMatrix4(g)),b=al["w_speaker_+"].getPointAt(0.55);yt("jst",(R)=>{X(R,_e(7,5,7,0.6),ie(15987694,0.4),0,0,0);for(let L of[-1.5,1.5]){let D=X(R,Oe(0.8,10,12),ie(L<0?14826318:2894390,0.45),-7,0,L);D.rotation.z=Le/2}}),et("Connect the speaker",Xe(["Cut off the small <b>white plug</b> of the speaker.","Take off <b>5 mm</b> of plastic and twist each end.","Open the 2 green screws. Red goes in at <b>+</b>, black at <b>-</b>.","Turn the screws tight. Pull gently: the wires must stay in."])+ht("No thin loose wire sticks out of the green connector.")+Pt("Never connect a speaker wire to <b>GND</b>. Both wires go only to the amplifier."),{on:[...l,"mic","amp","speaker",...a(i),...a(s),...a(r),"cutter","jst","driver"],far:1,view:[170,100,10,-86],lab:[],say:(R)=>[[R<1.8?"Cut off the white plug":R<4?"Red in +, black in -":R<7.4?"Turn both screws tight":"The speaker is connected",-84,30,-36]],zoom:(R)=>R<1.8?[{p:b.toArray(),w:36,q:"White plug"}]:[{p:_[0].clone().lerp(_[1],0.5).toArray(),w:26,q:"Green connector",marks:[["+",-1.2,...vn["w_speaker_+"].B.toArray()],["-",1.2,...vn["w_speaker_-"].B.toArray()]]}],play:{d:8,f:(R)=>{a(r).forEach((H,F)=>{ni(H,0.54+0.46*ze(R,2.1+F*0.7,3.1+F*0.7))}),wp(R,1.1,b.x-4,b.y,b.z+1),ae.jst.visible=R<2.6,ae.jst.position.set(b.x+9+16*ze(R,1.3,2.4),b.y,b.z+1+8*ze(R,1.3,2.4));let L=R<5.8?0:1,D=L?5.9:4.1,C=R-D,P=C>0&&C<1.7;ae.driver.visible=P;let O=ae.driver.children[0];O.position.copy(_[L]).addScaledVector(u,16*(1-ze(C,0,0.4))+16*ze(C,1.4,1.7)),O.quaternion.setFromUnitVectors(an([0,1,0]),u),O.rotateY(-C*5)}}});let p=[...i,...s,...r],m=["mic","amp","speaker"],[M,T]=jh(p,[...l,...m],e,t);et("Look at every wire",Xe(["Do not switch on yet.","Press the button. You see only one wire each time.","Follow it with your finger, and read both names."])+ht("11 jumper wires and 2 speaker wires. GAIN and SD on the amplifier are empty."),M,[T]),St["Screw +"]=_[0].clone().addScaledVector(u,0.6).toArray(),St["Screw -"]=_[1].clone().addScaledVector(u,0.6).toArray();let S=Qh(),w=ul("4.75"),A={on:[...l,...m,...a(p),"dmm"],far:1,view:[250,140,8,-22],lab:[],...Hn([{a:"Screw +",b:"Screw -",r:"04.3",good:"03.0 to 10.0",n:"Through the speaker: + to -"},{a:"Screw -",b:"A24",r:"1",good:"only a 1, or above 50"}],{...Tr,zw:24})};et("Test without power",Xe([`Switch on ${Nt}, both cables <b>out</b>.`,bi,"First the speaker on the 2 green screws, then the power rows."])+Vn(["Test","Good"],[["Screw + to screw -","03.0 to 10.0"],["Screw - to GND","only a 1, or above 50"],["5V, 3V3 and GND","only a 1, or above 50"]]),A,[{k:"spk",n:"The speaker",g:Wh,set:`Switch on ${Nt}, no cable in. ${bi}`,scene:A,items:[mt("Screw +","green connector","Screw -","green connector",[["03.0 to 10.0","g","ok"],["Only a 1","r","bad","A speaker wire has no contact. Open the screw, push the bare wire in deeper, and turn it tight. The metal must hold the bare wire, not the plastic."],["Below 02.0","r","bad","The 2 speaker wires touch each other at the green connector. Take them out, twist them again and put them back."]],{nm:"Speaker, + to -",more:"You hear a very soft click. That is normal."}),mt("Screw -","green connector","A24","GND row",kn("A speaker wire touches GND. Take it off GND. It may go only to the green connector."),{more:wo})]},S]),et("Switch on and measure",Xe([`Charger cable in, then press ${Wn}.`,"Measure 5V and 3.3V, and feel the ESP32-S3.","Feel the purple amplifier too. It must stay cool.",`Press ${Nt} and pull the cable out.`])+ht("A soft click or hiss from the speaker is normal.")+Pt("A loud noise, or a hot amplifier? Press O at once and pull the cable out."),w.scene,[w]),et("Send the sound program",Xe([`Press ${Nt} and pull the charger cable out.`,"Put the cable from your <b>Mac</b> in the ESP32-S3.",nu,"When I say it is done: <b>pull the Mac cable out</b>."])+Pt(iu),su([...Cn,...ii,"esp","stubs"],[250,130,-2,10],"voice",[]));let d=[["Speak","voice",0,"Speak at 30 cm. Do the bars move with your voice?",[["Yes, they jump when I speak","g","ok"],["They stay flat","r","bad",Kt+"Check WS, SCK and SD of the microphone, and that L/R is on GND. Push all 6 plugs in again."],["They are always full","","bad",Kt+"SD of the microphone has a bad contact, or SCK and WS are swapped."]],`Mac cable out. Charger cable in, then ${Wn}.`,["Speak","at 30 cm","Bars","jump with your voice"]],["Test sound","tone",0,"Do you hear a clear sound?",[["Yes, clear","g","ok"],["Nothing","r","bad",Kt+"Check VIN on the 5V row, then DIN, BCLK and LRC. Test the speaker at the 2 screws again: 03.0 to 10.0."],["Only noise","r","bad",Kt+"BCLK and LRC are swapped, or a plug is loose."]],"",["Listen","to the speaker","Test sound","clear, not loud"]],["Record 3 seconds","rec",0,"Do you understand your own voice?",[["Yes","g","ok"],["Very quiet or very loud","","bad","Your wires are good. I change the loudness in the program. Tell me which one it is."],["Broken or fast","","bad","Your wires are good. I change the speed of the sound in the program. Tell me how it sounds."]],"",["Speak","3 seconds","Your voice","comes back"]]],x=eu(d,[...Cn,...ii,"esp","stubs","chg","scrF"],[250,130,-2,4],{cap:[2,30,-52],live:1,before:()=>{Sr(1),rs(!0),Ds(!0)}});et("Hear and speak",Xe(["Mac cable <b>out</b> first.",`Then the charger cable in the USB-C socket, and press ${Wn}. The amplifier needs this 5V.`,"Press the button and follow the 3 tests."])+ht("You understand your own voice. Then the sound is finished."),x,[{k:"hear",n:"Microphone and speaker",g:"Try it",set:"The test program runs from the charger. The Mac cable is out.",scene:x,items:tu(d)}])},Kv=()=>{let e=[262,124,10,0],t=[2,30,-52],n={view:e,cap:t},i=Oi("knob"),s=[...Oi("red"),...Oi("blue")],r=Oi("led"),o=(F)=>F.map((U)=>`w_${U[1]}_${U[2]}`);Eo("table",(F,U)=>{U("Red and blue button",si(F,"red",-104,24,-24,[0,0,0]),14,6,-12),si(F,"blue",-76,24,-24),U("Knob",si(F,"knob",-34,6,-24),0,26,-14),U("Light bar",si(F,"ledb",24,3,-30),0,2,-12),U("10 jumper wires",ou(F,88,-44,[15763770,2894390,15909424,4177762,3516392,15856110,9067060,9067060,14826318,10117848]),0,6,-9);let G=new He;G.position.set(-30,0,40),X(G,Oe(0.32,30),gt,0,1.4,0).rotation.z=Le/2,X(G,Oe(1.2,6,20),ie(14205588,0.55),0,1.4,0).rotation.z=Le/2,[[15759900,-2],[15759900,-0.9],[7027222,0.3],[13214266,2]].forEach(([z,Z])=>X(G,Oe(1.28,0.5,20),ie(z,0.5),Z,1.4,0).rotation.z=Le/2),F.add(G),U("1 resistor, 330 ohm",G,0,4,-8)}),et("Get the controls ready",Xe([`Switch on ${Nt}, both cables <b>out</b>.`,"The <b>red</b> and the <b>blue button</b>, the <b>knob</b> and the <b>light bar</b>.","10 jumper wires, 1 resistor of <b>330 ohm</b>, and heat shrink of 2.5 mm.","Soldering iron and wire stripper. You solder 8 joints."])+ht("The resistor has the rings <b>orange, orange, brown</b>, the same as in the car."),{on:[],loose:"table",view:[260,140,0],play:{d:2,f:fl("table")}});let c=[[15856110,"white, for the buttons"],[9067060,"brown, for the buttons"],[9067060,"brown, for the light bar"],[14826318,"red, for the light bar"],[10117848,"purple, for the light bar"]];Eo("cutj",(F,U)=>{c.forEach(([z,Z],ye)=>{for(let oe of[-1,1]){let K=new He;if(K.position.z=-24+ye*14,ru(K,[[oe*0.3,1.3,0],[oe*20,1.3,0.4],[oe*40,1.3,0]],z,0.72),X(K,_e(14,2.45,2.45,0.15),Ot,oe*46,1.3,0),F.add(K),oe<0)U(Z,K,-46,3,-5)}});let G=jv();F.add(G)}),et("Cut 5 jumper wires in half",Xe(["Take <b>1 white, 2 brown, 1 red and 1 purple</b> jumper wire.","Cut each one in the middle. Now one end is bare wire, the other end is a plug.","Take off <b>5 mm</b> of plastic at the bare ends. Twist them, and melt a little solder on them."])+Vn(["Part","Halves"],[["Red button","1 white, 1 brown"],["Blue button","1 white, 1 brown"],["Light bar","1 red, 1 brown, 1 purple"]])+ht("You use 7 halves. 3 halves are left over."),{on:[],loose:"cutj",view:[150,100,6,-4],play:{d:6,f:(F)=>{let U=dl.cutj.children,G=U.at(-1);for(let oe=0;oe<5;oe++)for(let K of[0,1])U[oe*2+K].position.x=(K?1:-1)*6*ze(F,oe+0.75,oe+1.1);let z=Math.min(4,Math.floor(F-0.1)),Z=F-0.1-z;G.visible=F<5.3,G.position.set(0,1.6,-24+z*14+3+9*(1-ze(Z,0,0.45))+9*ze(Z,0.75,1));let ye=0.22*(1-ze(Z,0.45,0.65));G.children.forEach((oe,K)=>oe.rotation.y=(K?1:-1)*ye)}}});let h=[["w_red_A","red","Leg 1"],["w_red_B","red","Leg 2"],["w_blue_A","blue","Leg 1"],["w_blue_B","blue","Leg 2"]],f=(F)=>vn[F].A.toArray(),u=(F)=>{ni(F,0.3),ae[F].children[2].visible=!1};et("Solder the 2 buttons",Xe(["Lay each button <b>on its head</b>. The 2 metal legs point up.","Slide a piece of heat shrink on each half wire.","Solder <b>1 white and 1 brown</b> half to the 2 legs. Left or right does not matter.","Test them in the next step, then shrink the tubes over the legs."])+ht("Each button has one white and one brown wire, with a plug at the end.")+Pt("Be quick: 2 seconds for each leg. Too much heat melts the plastic inside."),{on:["red","blue",...h.map((F)=>F[0]),"ironT"],far:1,view:[96,70,50,90],lab:[],say:(F)=>{let U=Math.min(3,Math.floor(F/2));return[[F>8?"4 legs done":`${U+1} of 4: ${U%2?"brown":"white"} wire on the ${h[U][1]} button`,90,30,30]]},zoom:(F)=>{let U=Math.min(3,Math.floor(F/2));return[{p:f(h[U][0]),w:22,q:`${h[U][1]} button, legs up`}]},play:{d:8.4,f:(F)=>{let U=_o(F,h.map((G,z)=>[z*2+0.5,f(G[0])]),1.1);h.forEach(([G],z)=>{ae[G].visible=F>z*2,u(G),ae[G].children[1].visible=U>z})}}});for(let[F,U]of[["red","Red"],["blue","Blue"]])for(let G of"AB")St[`${U} leg ${G=="A"?1:2}`]=f(`w_${F}_${G}`).map((z,Z)=>Z==1?z+0.6:Z==0?z+(G=="A"?-0.4:0.4):z);let g=(F)=>{h.forEach(([z])=>u(z));let U=Math.max(0,Math.min(3,Math.floor((F-fn)/Yt))),G=F-fn-U*Yt;for(let[z,Z]of[["red",1],["blue",3]])ae[z].position.y=U==Z?-1.6*ze(G,0.2,0.7):0},_={on:["red","blue",...h.map((F)=>F[0]),"dmm"],far:1,view:[170,92,44,66],lab:[],...Hn([{a:"Red leg 1",b:"Red leg 2",r:"1",good:"only a 1",n:"Red button, not pressed"},{a:"Red leg 1",b:"Red leg 2",r:"00.4",good:"00.0 to 03.0",n:"Red button, pressed down"},{a:"Blue leg 1",b:"Blue leg 2",r:"1",good:"only a 1",n:"Blue button, not pressed"},{a:"Blue leg 1",b:"Blue leg 2",r:"00.4",good:"00.0 to 03.0",n:"Blue button, pressed down"}],{spot:[14,dt,50],cap:[66,30,16],good:[66,30,25],rest:[[46,dt+3,84],[46,dt+3,92]],before:g})},b=(F,U)=>mt(`${F} leg 1`,"bare metal",`${F} leg 2`,"bare metal",U?gr("Press the button down harder on the table and test again. Still a 1? A leg has no contact. Heat both legs again. The same? The button is broken."):[["Only a 1","g","ok"],["A number","r","bad","The 2 legs or the 2 wires touch each other. Look for solder between the legs. Nothing there? Then the button is stuck."]],{nm:`${F} button, ${U?"pressed":"not pressed"}`,more:U?"Push the button down on the table and hold it.":"Do not press the button."});et("Test the 2 buttons",Xe(["The buttons are <b>not</b> on the board yet.",bi,"Tips on the 2 legs. Then push the button down on the table.","When all is good, shrink the tubes over the 4 legs."])+ht("Not pressed: <b>only a 1</b>. Pressed: <b>00.0 to 03.0</b>."),_,[{k:"btn",n:"Buttons",g:"Test the button",set:`The buttons lie on their heads, their plugs are free. ${bi}`,scene:_,items:[b("Red",0),b("Red",1),b("Blue",0),b("Blue",1)]}]);let p=(F)=>[`${F[1]=="red"?"Red button, ":F[1]=="blue"?"Blue button, ":""}${F[1]=="red"||F[1]=="blue"?zn[F[4]]:F[2]}`,vi(F[3])+", "+xr(F[3]).replace("pin ",""),zn[F[4]]],m=["red","blue"],M=(F,U,G)=>{let z=yo(F,U,G),Z=z.play.f;return z.play.f=(ye)=>{Z(ye),F.forEach((oe,K)=>{if(oe[5]=="half"){let re=`w_${oe[1]}_${oe[2]}`,Te=ae[re],se=ye-K*2.5;Te.visible=!0,Te.children[0].visible=!0,Te.children[1].position.copy(vn[re].A),ni(re,0.3+0.7*ze(se,0.3,1.3))}})},z};et("Plug in the 2 buttons",Xe(["Plug the white wires on their pins, and the brown ones on the GND row."])+Vn(["Wire","Board"],s.map((F)=>p(F).slice(0,2)))+ht("D14 is in front of the ESP32-S3, R14 is behind it."),M(s,[...os,...m],n)),m.push(...o(s)),et("Plug in the knob",Xe(["5 whole jumper wires.","The <b>+</b> goes to the <b>3V3 row</b>."])+Vn(["Knob","Board","Colour"],i.map(p))+Pt("Never + on 5V. Then 5V reaches the ESP32-S3 through the knob."),yo(i,[...os,...m,"knob"],n)),m.push("knob",...o(i));let T=[yn["led:DIN"].p.toArray(),vn.w_led_DIN.A.toArray()],S=[120,74,-4,-74],w=[["w_led_4-7VDC",1.9],["w_led_GND",3.7]];et("Solder the light bar",Xe(["Lay the light bar with the <b>names up</b> and the lights down.","Find the end with <b>DIN</b>. The other end says DOUT, leave that end empty.","Cut the legs of the resistor to 5 mm. Solder it to <b>DIN</b>.","Red half on <b>4-7VDC</b>, brown half on <b>GND</b> beside DIN.","Purple half on the free end of the resistor. Slide the heat shrink on first."])+ht("A resistor can go either way round.")+Pt("The 4 pads are small. Look with your phone camera: no solder may join 2 pads."),{on:["led","res",...o(r),"ironT"],far:1,view:S,lab:[],say:(F)=>[[F<1.8?"Resistor on DIN":F<3.6?"Red wire on 4-7VDC":F<5.4?"Brown wire on GND":F<7.2?"Purple wire on the resistor":"The light bar is ready",-74,14,-34]],zoom:(F)=>[{p:[T[0][0]+3,T[0][1],T[0][2]-0.6],w:26,q:"The end with DIN"}],play:{d:7.8,f:(F)=>{ae.res.visible=F>0.1,ae.res.position.y=14*(1-ze(F,0.1,0.5));let U=_o(F,[[0.6,T[0]],[2.3,f(w[0][0])],[4.1,f(w[1][0])],[5.9,T[1]]],1.1);[[w[0][0],1.8,2],[w[1][0],3.6,3],["w_led_DIN",5.4,4]].forEach(([G,z,Z])=>{ae[G].visible=F>z,u(G),ae[G].children[1].visible=U>=Z})}}}),St["DIN pad"]=[T[0][0]-0.4,T[0][1]+0.6,T[0][2]],St["Purple wire"]=[T[1][0]+0.3,T[1][1]+0.8,T[1][2]];for(let F of["4-7VDC","GND"])St[F+" pad"]=yn["led:"+F].p.clone().add(an([-0.4,0.6,0])).toArray();let A={spot:[-14,dt,-8],cap:[-66,20,-44],good:[-66,20,-36],rest:[[-44,dt+3,30],[-44,dt+3,40]],zw:16,before:()=>o(r).forEach(u)},d={on:["led","res",...o(r),"dmm"],far:1,view:[190,96,0,-50],lab:[],...Hn([{a:"DIN pad",b:"Purple wire",r:"330",good:"300 to 360",d:xi+1,n:"Dial 2000: through the resistor"},{a:"4-7VDC pad",b:"GND pad",r:"1",good:"only a 1, or above 50",n:"Dial 200: 4-7VDC and GND"},{a:"DIN pad",b:"4-7VDC pad",r:"1",good:"only a 1, or above 50",n:"Dial 200: DIN and 4-7VDC"}],A)};et("Test the light bar",Xe(["The light bar is <b>not</b> on the board yet.","First dial on <b>2000 Ω</b> for the resistor.","Then back to <b>200 Ω</b> for the pads.","When all is good, shrink the tube over the resistor."])+Vn(["Test","Good"],[["Through the resistor, 2000 Ω","300 to 360"],["Between the pads, 200 Ω","only a 1, or above 50"]]),d,[{k:"bar",n:"Light bar",g:"Test the light bar",set:"The plugs of the light bar are free.",scene:d,items:[mt("DIN pad","light bar","Purple wire","at the resistor",[["300 to 360","g","ok"],["Only a 1","r","bad","One end of the resistor has no contact. Heat both ends again. Is the dial on <b>2000 Ω</b>?"],["Below 100","r","bad","Solder or a leg jumps over the resistor. Or it is the wrong resistor: the rings must be orange, orange, brown."]],{nm:"The resistor",more:"Dial on <b>2000 Ω</b>."}),mt("4-7VDC pad","light bar","GND pad","beside DIN",kn("Solder joins 2 pads. Clean the iron tip, add flux, and pull the tip through the gap."),{more:"Dial back to <b>200 Ω</b>. The number can climb first."}),mt("DIN pad","light bar","4-7VDC pad","light bar",kn("Solder joins these 2 pads. That would send 5V to the ESP32-S3. Clean it before you go on."))]}]),et("Plug in the light bar",Xe(["Red to the <b>5V row</b>. This is the only red half.","Brown to the GND row, purple to R13."])+Vn(["Light bar","Board","Colour"],r.map(p)),M(r,[...os,...m,"led","res"],n));let x=[...s,...i,...r],R=["red","blue","knob","led","res"],[L,D]=jh(x,[...os,...R],e,t);et("Look at every wire",Xe(["Do not switch on yet.","Press the button. You see only one wire each time.","Follow it with your finger, and read both names."])+ht("12 wires in this part."),L,[D]);let C=Qh(),P=ul("4.70");et("Test without power",Xe([`Switch on ${Nt}, both cables <b>out</b>.`,bi,"Use the free pins A1, A11 and A24."])+ht("<b>Only a 1, or above 50</b>, when the number stops."),C.scene,[C]),et("Switch on and measure",Xe([`Charger cable in, then press ${Wn}.`,"Measure 5V and 3.3V, and feel the ESP32-S3.",`Press ${Nt} and pull the cable out.`])+ht("Now everything is connected, so 5V can be a little lower: <b>4.70</b> is still good."),P.scene,[P]),et("Send the last test program",Xe([`Press ${Nt} and pull the charger cable out.`,"Put the cable from your <b>Mac</b> in the ESP32-S3.",nu,"When I say it is done: <b>pull the Mac cable out</b>."])+Pt(iu),su([...Cn,...ii,"esp","stubs"],[250,130,-2,10],"knob",[]));let O=[["Red button","red",0,"Press the red button. Does the circle turn red?",So("Yes","No",Kt+"The white wire of the red button goes to <b>D14</b>, the brown one to <b>A21</b>. Test the button again in step 4."),`Mac cable out. Charger cable in, then ${Wn}.`,["Press","the red button","Red circle","on the screen"]],["Blue button","blue",0,"Press the blue button. Does the circle turn blue?",So("Yes","No",Kt+"The white wire of the blue button goes to <b>R14</b>, the brown one to <b>A22</b>. Test the button again in step 4."),"",["Press","the blue button","Blue circle","on the screen"]],["Turn the knob","knob",0,"Turn right. Does the number go up?",[["Yes","g","ok"],["It goes down","","bad","Your wires are good. I turn the direction around in the program. Tell me."],["Nothing","r","bad",Kt+"Check CLK on D20, DT on D19, + on A8 and GND on A18."]],"",["Turn","left and right","The number","goes up and down"]],["Press the knob","press",0,'Push the knob down. Does it say "pressed"?',So("Yes","No",Kt+"Check SW on <b>R12</b>."),"",["Push","the knob down","pressed","on the screen"]],["Light bar","light",0,"Do all 8 lights show red, green, blue and white?",[["Yes, all 8","g","ok"],["Some are dark, or wrong colours","","bad","Tell me which ones. If the first lights work and the rest not, one light on the bar is broken."],["All dark","r","bad",Kt+"Is the wire on <b>DIN</b>, not on DOUT? Then check purple on R13 and red on A2."]],"",["Look","at the light bar","8 lights","red, green, blue, white"]]],H=eu(O,[...Cn,...ii,"esp","stubs","chg","scrF"],[250,130,-2,4],{cap:[2,30,-52],live:1,before:()=>{Sr(1),rs(!0),Ds(!0)}});et("Try every control",Xe(["Mac cable <b>out</b> first.",`Then the charger cable in the USB-C socket, and press ${Wn}.`,"Press the button and follow the 5 tests."])+ht("Everything reacts. Now all electronics are finished."),H,[{k:"ctl",n:"Buttons, knob and light",g:"Try it",set:"The test program runs from the charger. The Mac cable is out.",scene:H,items:tu(O)}])},jv=()=>{let e=new He;for(let t of[-1,1]){let n=new He;X(n,_e(1.6,1.8,13,0.5),gt,0,0,6),X(n,_e(4.4,4,40,1.8),ie(14826318,0.5),t*1.6,0,32),e.add(n)}return e};({2:Yv,3:Zv,4:Jv,5:Kv})[bn]();var Vp=[...bo,...Jh];for(let e of Vp){if(!e.play||e.loose)continue;let t=e.play.f,n=e.say,i={};e.play.f=(s)=>{Pp(),t(s),i={...is}},e.say=(s)=>{let r=(n?.(s)||[]).map((o,a)=>a||o[4]?o:[...o.slice(0,4),"cpt"]);if(e.on.includes("sw")&&i.sw!=null&&e.on.some((o)=>o=="dmm"||o=="chg"))r.push([i.sw?"Switch: I (ON)":"Switch: O (OFF)",mo[0],dt+2,80,i.sw?"swn":"swf"]);if(e.on.includes("chg")&&i.cable!=null)r.push([i.cable?"Cable in":"Cable out",-104,dt+2,84,i.cable?"swn":"swf"]);if(e.on.includes("mac")&&i.mac!=null)r.push([i.mac?"Mac cable in":"Mac cable",-64,dt+6,e.on.includes("espU")?14:22,i.mac?"swn":"swf"]);return r}}var Qv=ap({G:Oh,P:ae,loose:dl,tags:Hp,STEPS:Vp,area:210,matSize:[460,280],onPlay:(e,t)=>dispatchEvent(new CustomEvent("guide",{detail:[e,t]}))}),eb=Fp.map(([e,t,n])=>({k:e.k,n:e.n,g:e.g,step:t,s:n(),set:e.set,items:e.items,all:e.g!=Up}));window.B1=Object.assign(yp(Qv),{X:bo.map((e)=>[e.h,e.t]),fault:pp,LEAD:fn,DM:Yt,SCENE:{},CHECKS:eb,SIDE:["Top: 1 on the left, A in front","Underside: 1 on the left, A at the back"]});})();
