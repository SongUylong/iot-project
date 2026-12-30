(()=>{var Hd="188",cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wd=0,Nc=1,Xd=2;var So=1,Da=2,Ir=3,Dr=0,Dn=1,li=2,zs=0,wo=1,Uc=2,Oc=3,Fc=4,qd=5;var Lr=100,Yd=101,$d=102,Zd=103,Jd=104,Kd=200,jd=201,Qd=202,ef=203,tf=204,nf=205,sf=206,rf=207,of=208,af=209,lf=210,cf=211,hf=212,uf=213,df=214,ff=0,pf=1,mf=2,Bc=3,gf=4,_f=5,bf=6,xf=7,vf=0,yf=1,Sf=2,Li=0,kc=1,zc=2,Gc=3,Mo=4,Vc=5,Hc=6,Wc=7;var Gs=301,us=302,To=303,Eo=304,wf=1000,La=1001,Mf=1002,jn=1003,Na=1004;var Xc=1005;var ci=1006,Tf=1007;var Nr=1008;var yi=1009,Ef=1010,Af=1011,Ao=1012,qc=1013,ds=1014,Ni=1015,Ui=1016,Yc=1017,$c=1018,Vs=1020,Rf=35902,Cf=35899,Pf=1021,If=1022,ji=1023,Hs=1026,Qi=1027,Df=1028,Zc=1029,Ws=1030,Jc=1031;var Kc=1033,Ua=33776,Oa=33777,Fa=33778,Ba=33779,jc=35840,Qc=35841,eh=35842,th=35843,nh=36196,ih=37492,sh=37496,rh=37488,oh=37489,ka=37490,ah=37491,lh=37808,ch=37809,hh=37810,uh=37811,dh=37812,fh=37813,ph=37814,mh=37815,gh=37816,_h=37817,bh=37818,xh=37819,vh=37820,yh=37821,Sh=36492,wh=36494,Mh=36495,Th=36283,Eh=36284,za=36285,Ah=36286;var Rh=0,Lf=1,Xs="",Ga="srgb",Ch="srgb-linear",Ph="linear",qt="srgb";var Nf=512,Uf=513,Of=514,Ih=515,Ff=516,Bf=517,Dh=518,Lh=519;var Nh="300 es",Uh=2000;function hg(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var ug={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")ug.Float16Array=Float16Array;function dg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function _o(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function kf(){let e=_o("canvas");return e.style.display="block",e}var ld={},Rr=null;function Oh(...e){let t="THREE."+e.shift();if(Rr)Rr("log",t,...e);else console.log(t,...e)}function zf(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function tt(...e){e=zf(e);let t="THREE."+e.shift();if(Rr)Rr("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function et(...e){e=zf(e);let t="THREE."+e.shift();if(Rr)Rr("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Pi(...e){let t=e.join(" ");if(t in ld)return;ld[t]=!0,tt(...e)}function Gf(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Vf={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Oi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=1234567,fo=Math.PI/180,Cr=180/Math.PI;function qs(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[e&255]+Cn[e>>8&255]+Cn[e>>16&255]+Cn[e>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[n&63|128]+Cn[n>>8&255]+"-"+Cn[n>>16&255]+Cn[n>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function dt(e,t,n){return Math.max(t,Math.min(n,e))}function Fh(e,t){return(e%t+t)%t}function fg(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function pg(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function po(e,t,n){return(1-n)*e+n*t}function mg(e,t,n,i){return po(e,t,1-Math.exp(-n*i))}function gg(e,t=1){return t-Math.abs(Fh(e,t*2)-t)}function _g(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function bg(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function xg(e,t){return e+Math.floor(Math.random()*(t-e+1))}function vg(e,t){return e+Math.random()*(t-e)}function yg(e){return e*(0.5-Math.random())}function Sg(e){if(e!==void 0)cd=e;let t=cd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wg(e){return e*fo}function Mg(e){return e*Cr}function Tg(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Eg(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Ro(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Ag(e,t,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),d=o((t-i)/2),p=r((i-t)/2),_=o((i-t)/2);switch(s){case"XYX":e.set(a*u,l*h,l*d,a*c);break;case"YZY":e.set(l*d,a*u,l*h,a*c);break;case"ZXZ":e.set(l*h,l*d,a*u,a*c);break;case"XZX":e.set(a*u,l*_,l*p,a*c);break;case"YXY":e.set(l*p,a*u,l*_,a*c);break;case"ZYZ":e.set(l*_,l*p,a*u,a*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bh(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hf(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Bh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Wf(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Bh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var kh={DEG2RAD:fo,RAD2DEG:Cr,generateUUID:qs,clamp:dt,euclideanModulo:Fh,mapLinear:fg,inverseLerp:pg,lerp:po,damp:mg,pingpong:gg,smoothstep:_g,smootherstep:bg,randInt:xg,randFloat:vg,randFloatSpread:yg,seededRandom:Sg,degToRad:wg,radToDeg:Mg,isPowerOfTwo:Tg,ceilPowerOfTwo:Eg,floorPowerOfTwo:Ro,setQuaternionFromProperEuler:Ag,normalize:Wf,denormalize:Hf};class he{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],h=s[r+0],d=s[r+1],p=s[r+2],_=s[r+3];if(u!==_||a!==h||l!==d||c!==p){let x=a*h+l*d+c*p+u*_;if(x<0)h=-h,d=-d,p=-p,_=-_,x=-x;let f=1-o;if(x<0.9995){let g=Math.acos(x),M=Math.sin(g);f=Math.sin(f*g)/M,o=Math.sin(o*g)/M,a=a*f+h*o,l=l*f+d*o,c=c*f+p*o,u=u*f+_*o}else{a=a*f+h*o,l=l*f+d*o,c=c*f+p*o,u=u*f+_*o;let g=1/Math.sqrt(a*a+l*l+c*c+u*u);a*=g,l*=g,c*=g,u*=g}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],u=s[r],h=s[r+1],d=s[r+2],p=s[r+3];return e[t]=o*p+c*u+a*d-l*h,e[t+1]=a*p+c*h+l*u-o*d,e[t+2]=l*p+c*d+o*h-a*u,e[t+3]=c*p-o*u-a*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),u=o(s/2),h=a(n/2),d=a(i/2),p=a(s/2);switch(r){case"XYZ":this._x=h*c*u+l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u-h*d*p;break;case"YXZ":this._x=h*c*u+l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u+h*d*p;break;case"ZXY":this._x=h*c*u-l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u-h*d*p;break;case"ZYX":this._x=h*c*u-l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u+h*d*p;break;case"YZX":this._x=h*c*u+l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u-h*d*p;break;case"XZY":this._x=h*c*u-l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u+h*d*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10],h=n+o+u;if(h>0){let d=0.5/Math.sqrt(h+1);this._w=0.25/d,this._x=(c-a)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(c-a)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(a+c)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(a+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:a,_z:l,_w:c}=t;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,o=this.dot(e);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-t;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=e,l=2*(r*i-o*n),c=2*(o*t-s*i),u=2*(s*n-r*t);return this.x=t+a*l+r*u-o*c,this.y=n+a*c+o*l-s*u,this.z=i+a*u+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:a}=t;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ac.copy(this).projectOnVector(e),this.sub(ac)}reflect(e){return this.sub(ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ac=new C,hd=new Vn;class at{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],u=n[7],h=n[2],d=n[5],p=n[8],_=i[0],x=i[3],f=i[6],g=i[1],M=i[4],w=i[7],y=i[2],E=i[5],T=i[8];return s[0]=r*_+o*g+a*y,s[3]=r*x+o*M+a*E,s[6]=r*f+o*w+a*T,s[1]=l*_+c*g+u*y,s[4]=l*x+c*M+u*E,s[7]=l*f+c*w+u*T,s[2]=h*_+d*g+p*y,s[5]=h*x+d*M+p*E,s[8]=h*f+d*w+p*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],u=c*r-o*l,h=o*a-c*s,d=l*s-r*a,p=t*u+n*h+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(i*l-c*n)*_,e[2]=(o*n-i*r)*_,e[3]=h*_,e[4]=(c*t-i*a)*_,e[5]=(i*s-o*t)*_,e[6]=d*_,e[7]=(n*a-l*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(e,t)),this}rotate(e){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-e)),this}translate(e,t){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var lc=new at,ud=new at().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),dd=new at().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Rg(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:ud,fromXYZ:dd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:ud,fromXYZ:dd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Tt=Rg();function Ki(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Ar(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var fr;class zh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(fr===void 0)fr=_o("canvas");fr.width=e.width,fr.height=e.height;let i=fr.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_o("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ki(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Ki(t[n]/255)*255);else t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Cg=0;class Co{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(cc(i[r].image));else s.push(cc(i[r]))}else s=cc(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function cc(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return zh.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return tt("Texture: Unable to serialize Texture."),{}}var Pg=0,hc=new C;class Mn extends Oi{constructor(e=Mn.DEFAULT_IMAGE,t=Mn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=Mn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=qs(),this.name="",this.source=new Co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=300;Mn.DEFAULT_ANISOTROPY=1;class Kt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,o=0.1,a=e.elements,l=a[0],c=a[4],u=a[8],h=a[1],d=a[5],p=a[9],_=a[2],x=a[6],f=a[10];if(Math.abs(c-h)<0.01&&Math.abs(u-_)<0.01&&Math.abs(p-x)<0.01){if(Math.abs(c+h)<0.1&&Math.abs(u+_)<0.1&&Math.abs(p+x)<0.1&&Math.abs(l+d+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,w=(d+1)/2,y=(f+1)/2,E=(c+h)/4,T=(u+_)/4,m=(p+x)/4;if(M>w&&M>y)if(M<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(M),i=E/n,s=T/n;else if(w>y)if(w<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(w),n=E/i,s=m/i;else if(y<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(y),n=T/s,i=m/s;return this.set(n,i,s,t),this}let g=Math.sqrt((x-p)*(x-p)+(u-_)*(u-_)+(h-c)*(h-c));if(Math.abs(g)<0.001)g=1;return this.x=(x-p)/g,this.y=(u-_)/g,this.z=(h-c)/g,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gh extends Oi{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Mn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=e,a.height=t,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Co(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends Gh{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Va extends Mn{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vh extends Mn{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class kt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,o,a,l,c,u,h,d,p,_,x){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l,c,u,h,d,p,_,x)}set(e,t,n,i,s,r,o,a,l,c,u,h,d,p,_,x){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=o,f[13]=a,f[2]=l,f[6]=c,f[10]=u,f[14]=h,f[3]=d,f[7]=p,f[11]=_,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/pr.setFromMatrixColumn(e,0).length(),s=1/pr.setFromMatrixColumn(e,1).length(),r=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=r*c,d=r*u,p=o*c,_=o*u;t[0]=a*c,t[4]=-a*u,t[8]=l,t[1]=d+p*l,t[5]=h-_*l,t[9]=-o*a,t[2]=_-h*l,t[6]=p+d*l,t[10]=r*a}else if(e.order==="YXZ"){let h=a*c,d=a*u,p=l*c,_=l*u;t[0]=h+_*o,t[4]=p*o-d,t[8]=r*l,t[1]=r*u,t[5]=r*c,t[9]=-o,t[2]=d*o-p,t[6]=_+h*o,t[10]=r*a}else if(e.order==="ZXY"){let h=a*c,d=a*u,p=l*c,_=l*u;t[0]=h-_*o,t[4]=-r*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=r*c,t[9]=_-h*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let h=r*c,d=r*u,p=o*c,_=o*u;t[0]=a*c,t[4]=p*l-d,t[8]=h*l+_,t[1]=a*u,t[5]=_*l+h,t[9]=d*l-p,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let h=r*a,d=r*l,p=o*a,_=o*l;t[0]=a*c,t[4]=_-h*u,t[8]=p*u+d,t[1]=u,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=d*u+p,t[10]=h-_*u}else if(e.order==="XZY"){let h=r*a,d=r*l,p=o*a,_=o*l;t[0]=a*c,t[4]=-u,t[8]=l*c,t[1]=h*u+_,t[5]=r*c,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*c,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ig,e,Dg)}lookAt(e,t,n){let i=this.elements;if(Jn.subVectors(e,t),Jn.lengthSq()===0)Jn.z=1;if(Jn.normalize(),rs.crossVectors(n,Jn),rs.lengthSq()===0){if(Math.abs(n.z)===1)Jn.x+=0.0001;else Jn.z+=0.0001;Jn.normalize(),rs.crossVectors(n,Jn)}return rs.normalize(),na.crossVectors(Jn,rs),i[0]=rs.x,i[4]=na.x,i[8]=Jn.x,i[1]=rs.y,i[5]=na.y,i[9]=Jn.y,i[2]=rs.z,i[6]=na.z,i[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],u=n[5],h=n[9],d=n[13],p=n[2],_=n[6],x=n[10],f=n[14],g=n[3],M=n[7],w=n[11],y=n[15],E=i[0],T=i[4],m=i[8],S=i[12],P=i[1],N=i[5],I=i[9],G=i[13],U=i[2],O=i[6],W=i[10],j=i[14],F=i[3],q=i[7],H=i[11],J=i[15];return s[0]=r*E+o*P+a*U+l*F,s[4]=r*T+o*N+a*O+l*q,s[8]=r*m+o*I+a*W+l*H,s[12]=r*S+o*G+a*j+l*J,s[1]=c*E+u*P+h*U+d*F,s[5]=c*T+u*N+h*O+d*q,s[9]=c*m+u*I+h*W+d*H,s[13]=c*S+u*G+h*j+d*J,s[2]=p*E+_*P+x*U+f*F,s[6]=p*T+_*N+x*O+f*q,s[10]=p*m+_*I+x*W+f*H,s[14]=p*S+_*G+x*j+f*J,s[3]=g*E+M*P+w*U+y*F,s[7]=g*T+M*N+w*O+y*q,s[11]=g*m+M*I+w*W+y*H,s[15]=g*S+M*G+w*j+y*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],u=e[6],h=e[10],d=e[14],p=e[3],_=e[7],x=e[11],f=e[15],g=a*d-l*h,M=o*d-l*u,w=o*h-a*u,y=r*d-l*c,E=r*h-a*c,T=r*u-o*c;return t*(_*g-x*M+f*w)-n*(p*g-x*y+f*E)+i*(p*M-_*y+f*T)-s*(p*w-_*E+x*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],a=e[2],l=e[6],c=e[10];return t*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],u=e[9],h=e[10],d=e[11],p=e[12],_=e[13],x=e[14],f=e[15],g=t*o-n*r,M=t*a-i*r,w=t*l-s*r,y=n*a-i*o,E=n*l-s*o,T=i*l-s*a,m=c*_-u*p,S=c*x-h*p,P=c*f-d*p,N=u*x-h*_,I=u*f-d*_,G=h*f-d*x,U=g*G-M*I+w*N+y*P-E*S+T*m;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return e[0]=(o*G-a*I+l*N)*O,e[1]=(i*I-n*G-s*N)*O,e[2]=(_*T-x*E+f*y)*O,e[3]=(h*E-u*T-d*y)*O,e[4]=(a*P-r*G-l*S)*O,e[5]=(t*G-i*P+s*S)*O,e[6]=(x*w-p*T-f*M)*O,e[7]=(c*T-h*w+d*M)*O,e[8]=(r*I-o*P+l*m)*O,e[9]=(n*P-t*I-s*m)*O,e[10]=(p*E-_*w+f*g)*O,e[11]=(u*w-c*E-d*g)*O,e[12]=(o*S-r*N-a*m)*O,e[13]=(t*N-n*S+i*m)*O,e[14]=(_*M-p*y-x*g)*O,e[15]=(c*y-u*M+h*g)*O,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:a}=e,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=t,l=s+s,c=r+r,u=o+o,h=s*l,d=s*c,p=s*u,_=r*c,x=r*u,f=o*u,g=a*l,M=a*c,w=a*u,{x:y,y:E,z:T}=n;return i[0]=(1-(_+f))*y,i[1]=(d+w)*y,i[2]=(p-M)*y,i[3]=0,i[4]=(d-w)*E,i[5]=(1-(h+f))*E,i[6]=(x+g)*E,i[7]=0,i[8]=(p+M)*T,i[9]=(x-g)*T,i[10]=(1-(h+_))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=pr.set(i[0],i[1],i[2]).length(),o=pr.set(i[4],i[5],i[6]).length(),a=pr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;_i.copy(this);let l=1/r,c=1/o,u=1/a;return _i.elements[0]*=l,_i.elements[1]*=l,_i.elements[2]*=l,_i.elements[4]*=c,_i.elements[5]*=c,_i.elements[6]*=c,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,t.setFromRotationMatrix(_i),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),p,_;if(a)p=s/(r-s),_=r*s/(r-s);else if(o===2000)p=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===2001)p=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(t-e),u=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),p,_;if(a)p=1/(r-s),_=r/(r-s);else if(o===2000)p=-2/(r-s),_=-(r+s)/(r-s);else if(o===2001)p=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var pr=new C,_i=new kt,Ig=new C(0,0,0),Dg=new C(1,1,1),rs=new C,na=new C,Jn=new C,fd=new kt,pd=new Vn;class Di{constructor(e=0,t=0,n=0,i=Di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],u=i[2],h=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(h,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-dt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,d),this._z=Math.atan2(a,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(h,d),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(dt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(o,d);break;case"XZY":if(this._z=Math.asin(-dt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(h,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pd.setFromEuler(this),this.setFromQuaternion(pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Di.DEFAULT_ORDER="XYZ";class Ha{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Lg=0,md=new C,mr=new Vn,Xi=new kt,ia=new C,ro=new C,Ng=new C,Ug=new Vn,gd=new C(1,0,0),_d=new C(0,1,0),bd=new C(0,0,1),xd={type:"added"},Og={type:"removed"},gr={type:"childadded",child:null},uc={type:"childremoved",child:null},dc=!0,fc=!0;class Gn extends Oi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gn.DEFAULT_UP.clone();let e=new C,t=new Di,n=new Vn,i=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new at}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=dc,this.matrixWorldAutoUpdate=fc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(gd,e)}rotateY(e){return this.rotateOnAxis(_d,e)}rotateZ(e){return this.rotateOnAxis(bd,e)}translateOnAxis(e,t){return md.copy(e).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gd,e)}translateY(e){return this.translateOnAxis(_d,e)}translateZ(e){return this.translateOnAxis(bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)ia.copy(e);else ia.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Xi.lookAt(ro,ia,this.up);else Xi.lookAt(ia,ro,this.up);if(this.quaternion.setFromRotationMatrix(Xi),i)Xi.extractRotation(i.matrixWorld),mr.setFromRotationMatrix(Xi),this.quaternion.premultiply(mr.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return et("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xd),gr.child=e,this.dispatchEvent(gr),gr.child=null;else et("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Og),uc.child=e,this.dispatchEvent(uc),uc.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld);return e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xd),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,e,Ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,Ug,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let u=a[l];s(e.shapes,u)}else s(e.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),u=r(e.shapes),h=r(e.skeletons),d=r(e.animations),p=r(e.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(h.length>0)n.skeletons=h;if(d.length>0)n.animations=d;if(p.length>0)n.nodes=p}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc=e}}Gn.DEFAULT_UP=new C(0,1,0);class mt extends Gn{constructor(){super();this.isGroup=!0,this.type="Group"}}var Fg={type:"move"};class Po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,n),f=this._getHandJoint(l,_);if(x!==null)f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius;f.visible=x!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=0.02,p=0.005;if(l.inputState.pinching&&h>d+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&h<=d-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Fg)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function pc(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class gt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Tt.workingColorSpace){if(e=Fh(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=pc(r,s,e+0.3333333333333333),this.g=pc(r,s,e),this.b=pc(r,s,e-0.3333333333333333)}return Tt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)tt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Xf[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else tt("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Tt.workingToColorSpace(Pn.copy(this),e),Math.round(dt(Pn.r*255,0,255))*65536+Math.round(dt(Pn.g*255,0,255))*256+Math.round(dt(Pn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Pn.copy(this),t);let{r:n,g:i,b:s}=Pn,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let u=r-o;switch(l=c<=0.5?u/(r+o):u/(2-r-o),r){case n:a=(i-s)/u+(i<s?6:0);break;case i:a=(s-n)/u+2;break;case s:a=(n-i)/u+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e="srgb"){Tt.workingToColorSpace(Pn.copy(this),e);let{r:t,g:n,b:i}=Pn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(bi),e.getHSL(Ds),bi.s===0)bi.h=Ds.h;if(Ds.s===0)Ds.h=bi.h;let n=po(bi.h,Ds.h,t),i=po(bi.s,Ds.s,t),s=po(bi.l,Ds.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Pn=new gt;gt.NAMES=Xf;class Ur extends Gn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var xi=new C,qi=new C,mc=new C,Yi=new C,_r=new C,br=new C,vd=new C,gc=new C,_c=new C,bc=new C,xc=new Kt,vc=new Kt,yc=new Kt;class Ji{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xi.subVectors(e,t),i.cross(xi);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){xi.subVectors(i,t),qi.subVectors(n,t),mc.subVectors(e,t);let r=xi.dot(xi),o=xi.dot(qi),a=xi.dot(mc),l=qi.dot(qi),c=qi.dot(mc),u=r*l-o*o;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(l*a-o*c)*h,p=(r*c-o*a)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Yi)===null)return!1;return Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,i,s,r,o,a){if(this.getBarycoord(e,t,n,i,Yi)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Yi.x),a.addScaledVector(r,Yi.y),a.addScaledVector(o,Yi.z),a}static getInterpolatedAttribute(e,t,n,i,s,r){return xc.setScalar(0),vc.setScalar(0),yc.setScalar(0),xc.fromBufferAttribute(e,t),vc.fromBufferAttribute(e,n),yc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(xc,s.x),r.addScaledVector(vc,s.y),r.addScaledVector(yc,s.z),r}static isFrontFacing(e,t,n,i){return xi.subVectors(n,t),qi.subVectors(e,t),xi.cross(qi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),xi.cross(qi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Ji.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ji.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Ji.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Ji.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ji.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;_r.subVectors(i,n),br.subVectors(s,n),gc.subVectors(e,n);let a=_r.dot(gc),l=br.dot(gc);if(a<=0&&l<=0)return t.copy(n);_c.subVectors(e,i);let c=_r.dot(_c),u=br.dot(_c);if(c>=0&&u<=c)return t.copy(i);let h=a*u-c*l;if(h<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),t.copy(n).addScaledVector(_r,r);bc.subVectors(e,s);let d=_r.dot(bc),p=br.dot(bc);if(p>=0&&d<=p)return t.copy(s);let _=d*l-a*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(br,o);let x=c*p-d*u;if(x<=0&&u-c>=0&&d-p>=0)return vd.subVectors(s,i),o=(u-c)/(u-c+(d-p)),t.copy(i).addScaledVector(vd,o);let f=1/(x+_+h);return r=_*f,o=h*f,t.copy(n).addScaledVector(_r,r).addScaledVector(br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class es{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,vi);else vi.fromBufferAttribute(s,r);vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();sa.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();sa.copy(n.boundingBox)}sa.applyMatrix4(e.matrixWorld),this.union(sa)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(oo),ra.subVectors(this.max,oo),xr.subVectors(e.a,oo),vr.subVectors(e.b,oo),yr.subVectors(e.c,oo),!Sc(Bg,xr,vr,yr,ra))return!1;os.subVectors(vr,xr),as.subVectors(yr,vr),Ls.subVectors(xr,yr);let t=[0,-os.z,os.y,0,-as.z,as.y,0,-Ls.z,Ls.y,os.z,0,-os.x,as.z,0,-as.x,Ls.z,0,-Ls.x,-os.y,os.x,0,-as.y,as.x,0,-Ls.y,Ls.x,0];if(!Sc(t,xr,vr,yr,ra))return!1;return oa.crossVectors(os,as),t=[oa.x,oa.y,oa.z],Sc(t,xr,vr,yr,ra)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(vi).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return $i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var $i=[new C,new C,new C,new C,new C,new C,new C,new C],vi=new C,sa=new es,xr=new C,vr=new C,yr=new C,os=new C,as=new C,Ls=new C,oo=new C,ra=new C,oa=new C,Ns=new C,Bg=[1,0,0,0,1,0,0,0,1];function Sc(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Ns.fromArray(e,r);let a=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=t.dot(Ns),c=n.dot(Ns),u=i.dot(Ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var fn=new C,aa=new he,kg=0;class Ii extends Oi{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Bh(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)aa.fromBufferAttribute(this,t),aa.applyMatrix3(e),this.setXY(t,aa.x,aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wf(e,this.array)}}class Wa extends Ii{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Xa extends Ii{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Jt extends Ii{constructor(e,t,n){super(new Float32Array(e),t,n)}}var zg=new es,ao=new C,wc=new C;class Ys{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else zg.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(ao,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(wc)),this.expandByPoint(ao.copy(e.center).sub(wc));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Gg=0,oi=new kt,Mc=new Gn,Sr=new C,Kn=new es,lo=new es,Ri=new C,la=new C,ca=new C;class Xn extends Oi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((hg(e))?Xa:Wa)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new es;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Kn.setFromBufferAttribute(s),this.morphTargetsRelative)la.addVectors(this.boundingBox.min,Kn.min),ca.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(la),this.boundingBox.expandByPoint(ca);else this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ys;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(lo.setFromBufferAttribute(o),this.morphTargetsRelative)la.addVectors(Kn.min,lo.min),ca.addVectors(Kn.max,lo.max),Kn.expandByPoint(la),Kn.expandByPoint(ca);else Kn.expandByPoint(lo.min),Kn.expandByPoint(lo.max)}Kn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Ri.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ri));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(Ri.fromBufferAttribute(o,l),a)Sr.fromBufferAttribute(e,l),Ri.add(Sr);i=Math.max(i,n.distanceToSquared(Ri))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Ii(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let S=0;S<n.count;S++)o[S]=new C,a[S]=new C;let c=new C,u=new C,h=new C,d=new he,p=new he,_=new he,x=new C,f=new C;function g(S,P,N){l[S]=l[P]=l[N]=1,c.fromBufferAttribute(n,S),u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,N),d.fromBufferAttribute(s,S),p.fromBufferAttribute(s,P),_.fromBufferAttribute(s,N),u.sub(c),h.sub(c),p.sub(d),_.sub(d);let I=1/(p.x*_.y-_.x*p.y);if(!isFinite(I))return;x.copy(u).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(I),f.copy(h).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(I),o[S].add(x),o[P].add(x),o[N].add(x),a[S].add(f),a[P].add(f),a[N].add(f)}let M=this.groups;if(M.length===0)M=[{start:0,count:e.count}];for(let S=0,P=M.length;S<P;++S){let N=M[S],{start:I,count:G}=N;for(let U=I,O=Math.min(e.count,I+G);U<O;U+=3)g(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let w=new C,y=new C,E=new C,T=new C;function m(S){E.fromBufferAttribute(i,S),T.copy(E);let P=o[S];if(w.copy(P),w.sub(E.multiplyScalar(E.dot(P))).normalize(),w.lengthSq()===0){if(Math.abs(T.x)<0.9)w.set(1,0,0);else w.set(0,1,0);w.crossVectors(T,w).normalize()}y.crossVectors(T,P);let I=y.dot(a[S])<0?-1:1;r.setXYZW(S,w.x,w.y,w.z,I)}for(let S=0,P=n.count;S<P;++S)if(l[S])m(S);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ii(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new C,s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,u=new C;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),_=e.getX(h+1),x=e.getX(h+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),o.fromBufferAttribute(n,p),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),o.add(c),a.add(c),l.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:c,normalized:u}=o,h=new l.constructor(a.length*c),d=0,p=0;for(let _=0,x=a.length;_<x;_++){if(o.isInterleavedBufferAttribute)d=a[_]*o.data.stride+o.offset;else d=a[_]*c;for(let f=0;f<c;f++)h[p++]=l[d++]}return new Ii(h,c,u)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Xn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let h=l[c],d=e(h,n);a.push(d)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];c.push(d.toJSON(e.data))}if(c.length>0)i[a]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let h=0,d=u.length;h<d;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Tc=new C,Vg=new C,Hg=new at;class ai{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Tc.subVectors(n,t).cross(Vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Tc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hg.getNormalMatrix(e),i=this.coplanarPoint(Tc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Wg=0;class fs extends Oi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new gt().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new ai().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new he().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Zi=new C,Ec=new C,ha=new C,ua=new C;class Io{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Ec.copy(e).add(t).multiplyScalar(0.5),ha.copy(t).sub(e).normalize(),ua.copy(this.origin).sub(Ec);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(ha),o=ua.dot(this.direction),a=-ua.dot(ha),l=ua.lengthSq(),c=Math.abs(1-r*r),u,h,d,p;if(c>0)if(u=r*a-o,h=r*o-a,p=s*c,u>=0)if(h>=-p)if(h<=p){let _=1/c;u*=_,h*=_,d=u*(u+r*h+2*o)+h*(r*u+h+2*a)+l}else h=s,u=Math.max(0,-(r*h+o)),d=-u*u+h*(h+2*a)+l;else h=-s,u=Math.max(0,-(r*h+o)),d=-u*u+h*(h+2*a)+l;else if(h<=-p)u=Math.max(0,-(-r*s+o)),h=u>0?-s:Math.min(Math.max(-s,-a),s),d=-u*u+h*(h+2*a)+l;else if(h<=p)u=0,h=Math.min(Math.max(-s,-a),s),d=h*(h+2*a)+l;else u=Math.max(0,-(r*s+o)),h=u>0?s:Math.min(Math.max(-s,-a),s),d=-u*u+h*(h+2*a)+l;else h=r>0?-s:s,u=Math.max(0,-(r*h+o)),d=-u*u+h*(h+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(Ec).addScaledVector(ha,h);return d}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),i=Zi.dot(Zi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,t);return this.at(o,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;if(l>=0)n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l;else n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l;if(c>=0)s=(e.min.y-h.y)*c,r=(e.max.y-h.y)*c;else s=(e.max.y-h.y)*c,r=(e.min.y-h.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)o=(e.min.z-h.z)*u,a=(e.max.z-h.z)*u;else o=(e.max.z-h.z)*u,a=(e.min.z-h.z)*u;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,u=e.x-r.x,h=e.y-r.y,d=e.z-r.z,p=t.x-r.x,_=t.y-r.y,x=t.z-r.z,f=n.x-r.x,g=n.y-r.y,M=n.z-r.z,w=Math.abs(a),y=Math.abs(l),E=Math.abs(c),T,m,S,P,N,I,G,U,O,W,j,F;if(w>=y&&w>=E)if(S=a,I=u,O=p,F=f,a>=0)T=l,m=c,P=h,N=d,G=_,U=x,W=g,j=M;else T=c,m=l,P=d,N=h,G=x,U=_,W=M,j=g;else if(y>=E)if(S=l,I=h,O=_,F=g,l>=0)T=c,m=a,P=d,N=u,G=x,U=p,W=M,j=f;else T=a,m=c,P=u,N=d,G=p,U=x,W=f,j=M;else if(S=c,I=d,O=x,F=M,c>=0)T=a,m=l,P=u,N=h,G=p,U=_,W=f,j=g;else T=l,m=a,P=h,N=u,G=_,U=p,W=g,j=f;if(S===0)return null;let q=T/S,H=m/S,J=1/S,Ie=P-q*I,be=N-H*I,Q=G-q*O,le=U-H*O,Ne=W-q*F,ce=j-H*F,fe=Ne*le-ce*Q,ue=Ie*ce-be*Ne,je=Q*be-le*Ie;if(i){if(fe<0||ue<0||je<0)return null}else if((fe<0||ue<0||je<0)&&(fe>0||ue>0||je>0))return null;let ze=fe+ue+je;if(ze===0)return null;let Oe=J*(fe*I+ue*O+je*F);if(ze>0?Oe<0:Oe>0)return null;return this.at(Oe/ze,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Do extends fs{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var yd=new kt,Us=new Io,da=new Ys,Sd=new C,fa=new C,pa=new C,ma=new C,wd=new C,Md=new C,Td=new C,ga=new he,_a=new he,ba=new he,Ac=new Kt,xa=new Kt,Ed=new C,va=new C;class on extends Gn{constructor(e=new Xn,t=new Do){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xa.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=a[l];if(u===0)continue;if(Ac.fromBufferAttribute(r[l],t),o)xa.addScaledVector(Ac,u);else xa.addScaledVector(Ac.sub(n),u)}n.add(xa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(da.copy(n.boundingSphere),da.applyMatrix4(s),Us.copy(e.ray).recast(e.near),da.containsPoint(Us.origin)===!1){if(Us.intersectSphere(da,Sd)===null)return;if(Us.origin.distanceToSquared(Sd)>(e.far-e.near)**2)return}if(yd.copy(s).invert(),Us.copy(e.ray).applyMatrix4(yd),n.boundingBox!==null){if(Us.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Us)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:h,drawRange:d}=s;if(o!==null)if(Array.isArray(r))for(let p=0,_=h.length;p<_;p++){let x=h[p],f=r[x.materialIndex],g=Math.max(x.start,d.start),M=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let w=g,y=M;w<y;w+=3){let E=o.getX(w),T=o.getX(w+1),m=o.getX(w+2);if(i=ya(this,f,e,n,l,c,u,E,T,m),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let x=p,f=_;x<f;x+=3){let g=o.getX(x),M=o.getX(x+1),w=o.getX(x+2);if(i=ya(this,r,e,n,l,c,u,g,M,w),i)i.faceIndex=Math.floor(x/3),t.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let p=0,_=h.length;p<_;p++){let x=h[p],f=r[x.materialIndex],g=Math.max(x.start,d.start),M=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let w=g,y=M;w<y;w+=3){let E=w,T=w+1,m=w+2;if(i=ya(this,f,e,n,l,c,u,E,T,m),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let x=p,f=_;x<f;x+=3){let g=x,M=x+1,w=x+2;if(i=ya(this,r,e,n,l,c,u,g,M,w),i)i.faceIndex=Math.floor(x/3),t.push(i)}}}}function Xg(e,t,n,i,s,r,o,a){let l;if(t.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,t.side===0,a);if(l===null)return null;va.copy(a),va.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(va);if(c<n.near||c>n.far)return null;return{distance:c,point:va.clone(),object:e}}function ya(e,t,n,i,s,r,o,a,l,c){e.getVertexAttribute("position",a,fa),e.getVertexAttribute("position",l,pa),e.getVertexAttribute("position",c,ma);let u=Xg(e,t,n,i,fa,pa,ma,Ed);if(u){let h=new C;if(Ji.getBarycoord(Ed,fa,pa,ma,h),s)e.getVertexAttribute("uv",a,ga),e.getVertexAttribute("uv",l,_a),e.getVertexAttribute("uv",c,ba),u.uv=new he().addScaledVector(ga,h.x).addScaledVector(_a,h.y).addScaledVector(ba,h.z);if(r)e.getVertexAttribute("uv1",a,ga),e.getVertexAttribute("uv1",l,_a),e.getVertexAttribute("uv1",c,ba),u.uv1=new he().addScaledVector(ga,h.x).addScaledVector(_a,h.y).addScaledVector(ba,h.z);if(o){if(e.getVertexAttribute("normal",a,wd),e.getVertexAttribute("normal",l,Md),e.getVertexAttribute("normal",c,Td),u.normal=new C().addScaledVector(wd,h.x).addScaledVector(Md,h.y).addScaledVector(Td,h.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let d={a,b:l,c,normal:new C,materialIndex:0};Ji.getNormal(fa,pa,ma,d.normal),u.face=d,u.barycoord=h}return u}class qa extends Mn{constructor(e=null,t=1,n=1,i,s,r,o,a,l=1003,c=1003,u,h){super(null,r,o,a,l,c,i,s,u,h);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pa extends Ii{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var wr=new kt,Ad=new kt,Sa=[],Rd=new es,qg=new kt,co=new on,ho=new Ys;class Ya extends on{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Pa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,qg)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new es;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),Rd.copy(e.boundingBox).applyMatrix4(wr),this.boundingBox.union(Rd)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ys;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),ho.copy(e.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ho.copy(this.boundingSphere),ho.applyMatrix4(n),e.ray.intersectsSphere(ho)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,wr),Ad.multiplyMatrices(n,wr),co.matrixWorld=Ad,co.raycast(e,Sa);for(let r=0,o=Sa.length;r<o;r++){let a=Sa[r];a.instanceId=s,a.object=this,t.push(a)}Sa.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new qa(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Os=new Ys,Yg=new he(0.5,0.5),wa=new C;class Bs{constructor(e=new ai,t=new ai,n=new ai,i=new ai,s=new ai,r=new ai){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],p=s[8],_=s[9],x=s[10],f=s[11],g=s[12],M=s[13],w=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,f-p,y-g).normalize(),i[1].setComponents(l+r,d+c,f+p,y+g).normalize(),i[2].setComponents(l+o,d+u,f+_,y+M).normalize(),i[3].setComponents(l-o,d-u,f-_,y-M).normalize(),n)i[4].setComponents(a,h,x,w).normalize(),i[5].setComponents(l-a,d-h,f-x,y-w).normalize();else if(i[4].setComponents(l-a,d-h,f-x,y-w).normalize(),t===2000)i[5].setComponents(l+a,d+h,f+x,y+w).normalize();else if(t===2001)i[5].setComponents(a,h,x,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=Yg.distanceTo(e.center);return Os.radius=0.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(wa.x=i.normal.x>0?e.max.x:e.min.x,wa.y=i.normal.y>0?e.max.y:e.min.y,wa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Cd=new kt;class $a{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Cd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Bs;n[i].setFromProjectionMatrix(Cd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Bs;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new $a().copy(this)}}class Za extends Mn{constructor(e=[],t=301,n,i,s,r,o,a,l,c){super(e,t,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ja extends Mn{constructor(e,t,n,i,s,r,o,a,l){super(e,t,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ps extends Mn{constructor(e,t,n=1014,i,s,r,o=1003,a=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Co(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ka extends ps{constructor(e,t=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,o,a,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ja extends Mn{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ui extends Xn{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],u=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(u,2));function p(_,x,f,g,M,w,y,E,T,m,S){let P=w/T,N=y/m,I=w/2,G=y/2,U=E/2,O=T+1,W=m+1,j=0,F=0,q=new C;for(let H=0;H<W;H++){let J=H*N-G;for(let Ie=0;Ie<O;Ie++){let be=Ie*P-I;q[_]=be*g,q[x]=J*M,q[f]=U,l.push(q.x,q.y,q.z),q[_]=0,q[x]=0,q[f]=E>0?1:-1,c.push(q.x,q.y,q.z),u.push(Ie/T),u.push(1-H/m),j+=1}}for(let H=0;H<m;H++)for(let J=0;J<T;J++){let Ie=h+J+O*H,be=h+J+O*(H+1),Q=h+(J+1)+O*(H+1),le=h+(J+1)+O*H;a.push(Ie,be,le),a.push(be,Q,le),F+=6}o.addGroup(d,F,S),d+=F,h+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Or extends Xn{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],h=[],d=[],p=0,_=[],x=n/2,f=0;if(g(),r===!1){if(e>0)M(!0);if(t>0)M(!1)}this.setIndex(c),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2));function g(){let w=new C,y=new C,E=0,T=(t-e)/n;for(let m=0;m<=s;m++){let S=[],P=m/s,N=P*(t-e)+e;for(let I=0;I<=i;I++){let G=I/i,U=G*a+o,O=Math.sin(U),W=Math.cos(U);y.x=N*O,y.y=-P*n+x,y.z=N*W,u.push(y.x,y.y,y.z),w.set(O,T,W).normalize(),h.push(w.x,w.y,w.z),d.push(G,1-P),S.push(p++)}_.push(S)}for(let m=0;m<i;m++)for(let S=0;S<s;S++){let P=_[S][m],N=_[S+1][m],I=_[S+1][m+1],G=_[S][m+1];if(e>0||S!==0)c.push(P,N,G),E+=3;if(t>0||S!==s-1)c.push(N,I,G),E+=3}l.addGroup(f,E,0),f+=E}function M(w){let y=p,E=new he,T=new C,m=0,S=w===!0?e:t,P=w===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,x*P,0),h.push(0,P,0),d.push(0.5,0.5),p++;let N=p;for(let I=0;I<=i;I++){let U=I/i*a+o,O=Math.cos(U),W=Math.sin(U);T.x=S*W,T.y=x*P,T.z=S*O,u.push(T.x,T.y,T.z),h.push(0,P,0),E.x=O*0.5+0.5,E.y=W*0.5*P+0.5,d.push(E.x,E.y),p++}for(let I=0;I<i;I++){let G=y+I,U=N+I;if(w===!0)c.push(U,U+1,G);else c.push(U+1,U,G);m+=3}l.addGroup(f,m,w===!0?1:2),f+=m}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class di{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],h=n[i+1]-c,d=(r-c)/h;return(i+d)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new he:new C);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,i=[],s=[],r=[],o=new C,a=new kt;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new C)}s[0]=new C,r[0]=new C;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),h=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(u<=l)l=u,n.set(0,1,0);if(h<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(dt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(o,p))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(dt(s[0].dot(s[e]),-1,1));if(d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0)d=-d;for(let p=1;p<=e;p++)s[p].applyMatrix4(a.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Lo extends di{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new he){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=a-this.aX,d=l-this.aY;a=h*c-d*u+this.aX,l=h*u+d*c+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Hh extends Lo{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Wh(){let e=0,t=0,n=0,i=0;function s(r,o,a,l){e=r,t=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,p*=u,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var Pd=new C,Id=new C,Rc=new Wh,Cc=new Wh,Pc=new Wh;class Ln extends di{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else Id.subVectors(i[0],i[1]).add(i[0]),l=Id;let u=i[o%s],h=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else Pd.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Pd;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?0.5:0.25,p=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(c),d);if(_<0.0001)_=1;if(p<0.0001)p=_;if(x<0.0001)x=_;Rc.initNonuniformCatmullRom(l.x,u.x,h.x,c.x,p,_,x),Cc.initNonuniformCatmullRom(l.y,u.y,h.y,c.y,p,_,x),Pc.initNonuniformCatmullRom(l.z,u.z,h.z,c.z,p,_,x)}else if(this.curveType==="catmullrom")Rc.initCatmullRom(l.x,u.x,h.x,c.x,this.tension),Cc.initCatmullRom(l.y,u.y,h.y,c.y,this.tension),Pc.initCatmullRom(l.z,u.z,h.z,c.z,this.tension);return n.set(Rc.calc(a),Cc.calc(a),Pc.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Dd(e,t,n,i,s){let r=(i-t)*0.5,o=(s-n)*0.5,a=e*e,l=e*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*e+n}function $g(e,t){let n=1-e;return n*n*t}function Zg(e,t){return 2*(1-e)*e*t}function Jg(e,t){return e*e*t}function mo(e,t,n,i){return $g(e,t)+Zg(e,n)+Jg(e,i)}function Kg(e,t){let n=1-e;return n*n*n*t}function jg(e,t){let n=1-e;return 3*n*n*e*t}function Qg(e,t){return 3*(1-e)*e*e*t}function e0(e,t){return e*e*e*t}function go(e,t,n,i,s){return Kg(e,t)+jg(e,n)+Qg(e,i)+e0(e,s)}class Qa extends di{constructor(e=new he,t=new he,n=new he,i=new he){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(go(e,i.x,s.x,r.x,o.x),go(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xh extends di{constructor(e=new C,t=new C,n=new C,i=new C){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(go(e,i.x,s.x,r.x,o.x),go(e,i.y,s.y,r.y,o.y),go(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class el extends di{constructor(e=new he,t=new he){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qh extends di{constructor(e=new C,t=new C){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tl extends di{constructor(e=new he,t=new he,n=new he){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(mo(e,i.x,s.x,r.x),mo(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nl extends di{constructor(e=new C,t=new C,n=new C){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(mo(e,i.x,s.x,r.x),mo(e,i.y,s.y,r.y),mo(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class il extends di{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Dd(o,a.x,l.x,c.x,u.x),Dd(o,a.y,l.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new he().fromArray(i))}return this}}var Ia=Object.freeze({__proto__:null,ArcCurve:Hh,CatmullRomCurve3:Ln,CubicBezierCurve:Qa,CubicBezierCurve3:Xh,EllipseCurve:Lo,LineCurve:el,LineCurve3:qh,QuadraticBezierCurve:tl,QuadraticBezierCurve3:nl,SplineCurve:il});class Yh extends di{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ia[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class bo extends Yh{constructor(e){super();if(this.type="Path",this.currentPoint=new he,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new el(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new tl(this.currentPoint.clone(),new he(e,t),new he(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let o=new Qa(this.currentPoint.clone(),new he(e,t),new he(n,i),new he(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new il(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,t+a,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,o,a),this}absellipse(e,t,n,i,s,r,o,a){let l=new Lo(e,t,n,i,s,r,o,a);if(this.curves.length>0){let u=l.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ms extends bo{constructor(e){super(e);this.uuid=qs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new bo().fromJSON(i))}return this}}function t0(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=qf(e,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i)r=o0(e,t,r,n);if(e.length>80*n){a=e[0],l=e[1];let u=a,h=l;for(let d=n;d<s;d+=n){let p=e[d],_=e[d+1];if(p<a)a=p;if(_<l)l=_;if(p>u)u=p;if(_>h)h=_}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return xo(r,o,n,a,l,c,0),o}function qf(e,t,n,i,s){let r;if(s===_0(e,t,n,i)>0)for(let o=t;o<n;o+=i)r=Ld(o/i|0,e[o],e[o+1],r);else for(let o=n-i;o>=t;o-=i)r=Ld(o/i|0,e[o],e[o+1],r);if(r&&Pr(r,r.next))yo(r),r=r.next;return r}function ks(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Pr(n,n.next)||tn(n.prev,n,n.next)===0)){if(yo(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function xo(e,t,n,i,s,r,o){if(!e)return;if(!o&&r)u0(e,i,s,r);let a=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?i0(e,i,s,r):n0(e)){t.push(l.i,e.i,c.i),yo(e),e=c.next,a=c.next;continue}if(e=c,e===a){if(!o)xo(ks(e),t,n,i,s,r,1);else if(o===1)e=s0(ks(e),t),xo(e,t,n,i,s,r,2);else if(o===2)r0(e,t,n,i,s,r);break}}}function n0(e){let t=e.prev,n=e,i=e.next;if(tn(t,n,i)>=0)return!1;let s=t.x,r=n.x,o=i.x,a=t.y,l=n.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),_=i.next;while(_!==t){if(_.x>=u&&_.x<=d&&_.y>=h&&_.y<=p&&uo(s,a,r,l,o,c,_.x,_.y)&&tn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function i0(e,t,n,i){let s=e.prev,r=e,o=e.next;if(tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,p=Math.min(a,l,c),_=Math.min(u,h,d),x=Math.max(a,l,c),f=Math.max(u,h,d),g=Dc(p,_,t,n,i),M=Dc(x,f,t,n,i),{prevZ:w,nextZ:y}=e;while(w&&w.z>=g&&y&&y.z<=M){if(w.x>=p&&w.x<=x&&w.y>=_&&w.y<=f&&w!==s&&w!==o&&uo(a,u,l,h,c,d,w.x,w.y)&&tn(w.prev,w,w.next)>=0)return!1;if(w=w.prevZ,y.x>=p&&y.x<=x&&y.y>=_&&y.y<=f&&y!==s&&y!==o&&uo(a,u,l,h,c,d,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}while(w&&w.z>=g){if(w.x>=p&&w.x<=x&&w.y>=_&&w.y<=f&&w!==s&&w!==o&&uo(a,u,l,h,c,d,w.x,w.y)&&tn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}while(y&&y.z<=M){if(y.x>=p&&y.x<=x&&y.y>=_&&y.y<=f&&y!==s&&y!==o&&uo(a,u,l,h,c,d,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function s0(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!Pr(i,s)&&$f(i,n,n.next,s)&&vo(i,s)&&vo(s,i))t.push(i.i,n.i,s.i),yo(n),yo(n.next),n=e=s;n=n.next}while(n!==e);return ks(n)}function r0(e,t,n,i,s,r){let o=e;do{let a=o.next.next;while(a!==o.prev){if(o.i!==a.i&&p0(o,a)){let l=Zf(o,a);o=ks(o,o.next),l=ks(l,l.next),xo(o,t,n,i,s,r,0),xo(l,t,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==e)}function o0(e,t,n,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:e.length,c=qf(e,a,l,i,!1);if(c===c.next)c.steiner=!0;s.push(f0(c))}s.sort(a0);for(let r=0;r<s.length;r++)n=l0(s[r],n);return n}function a0(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function l0(e,t){let n=c0(e,t);if(!n)return t;let i=Zf(n,e);return ks(i,i.next),ks(n,n.next)}function c0(e,t){let n=t,{x:i,y:s}=e,r=-1/0,o;if(Pr(e,n))return n;do{if(Pr(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let h=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>r){if(r=h,o=n.x<n.next.x?n:n.next,h===i)return o}}n=n.next}while(n!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Yf(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let h=Math.abs(s-n.y)/(i-n.x);if(vo(n,e)&&(h<u||h===u&&(n.x>o.x||n.x===o.x&&h0(o,n))))o=n,u=h}n=n.next}while(n!==a);return o}function h0(e,t){return tn(e.prev,e,t.prev)<0&&tn(t.next,e,e.next)<0}function u0(e,t,n,i){let s=e;do{if(s.z===0)s.z=Dc(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,d0(s)}function d0(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let o=i,a=0;for(let c=0;c<n;c++)if(a++,o=o.nextZ,!o)break;let l=n;while(a>0||l>0&&o){if(a!==0&&(l===0||!o||i.z<=o.z))s=i,i=i.nextZ,a--;else s=o,o=o.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=o}r.nextZ=null,n*=2}while(t>1);return e}function Dc(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function f0(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Yf(e,t,n,i,s,r,o,a){return(s-o)*(t-a)>=(e-o)*(r-a)&&(e-o)*(i-a)>=(n-o)*(t-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function uo(e,t,n,i,s,r,o,a){return!(e===o&&t===a)&&Yf(e,t,n,i,s,r,o,a)}function p0(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!m0(e,t)&&(vo(e,t)&&vo(t,e)&&g0(e,t)&&(tn(e.prev,e,t.prev)||tn(e,t.prev,t))||Pr(e,t)&&tn(e.prev,e,e.next)>0&&tn(t.prev,t,t.next)>0)}function tn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Pr(e,t){return e.x===t.x&&e.y===t.y}function $f(e,t,n,i){let s=Ta(tn(e,t,n)),r=Ta(tn(e,t,i)),o=Ta(tn(n,i,e)),a=Ta(tn(n,i,t));if(s!==r&&o!==a)return!0;if(s===0&&Ma(e,n,t))return!0;if(r===0&&Ma(e,i,t))return!0;if(o===0&&Ma(n,e,i))return!0;if(a===0&&Ma(n,t,i))return!0;return!1}function Ma(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ta(e){return e>0?1:e<0?-1:0}function m0(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&$f(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function vo(e,t){return tn(e.prev,e,e.next)<0?tn(e,t,e.next)>=0&&tn(e,e.prev,t)>=0:tn(e,t,e.prev)<0||tn(e,e.next,t)<0}function g0(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Zf(e,t){let n=Lc(e.i,e.x,e.y),i=Lc(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Ld(e,t,n,i){let s=Lc(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function yo(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Lc(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _0(e,t,n,i){let s=0;for(let r=t,o=n-i;r<n;r+=i)s+=(e[o]-e[r])*(e[r+1]+e[o+1]),o=r;return s}class Jf{static triangulate(e,t,n=2){return t0(e,t,n)}}class Fs{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return Fs.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Nd(e),Ud(n,e);let r=e.length;t.forEach(Nd);for(let a=0;a<t.length;a++)i.push(r),r+=t[a].length,Ud(n,t[a]);let o=Jf.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}}function Nd(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Ud(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class sl extends Xn{constructor(e=new ms([new he(0.5,0.5),new he(-0.5,0.5),new he(-0.5,-0.5),new he(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,a=e.length;o<a;o++){let l=e[o];r(l)}this.setAttribute("position",new Jt(i,3)),this.setAttribute("uv",new Jt(s,2)),this.computeVertexNormals();function r(o){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:0.2,p=t.bevelSize!==void 0?t.bevelSize:d-0.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:b0,M,w=!1,y,E,T,m;if(f){M=f.getSpacedPoints(c),w=!0,h=!1;let te=f.isCatmullRomCurve3?f.closed:!1;y=f.computeFrenetFrames(c,te),E=new C,T=new C,m=new C}if(!h)x=0,d=0,p=0,_=0;let S=o.extractPoints(l),{shape:P,holes:N}=S;if(!Fs.isClockWise(P))P=P.reverse();for(let te=0,ae=N.length;te<ae;te++){let de=N[te];if(Fs.isClockWise(de))N[te]=de.reverse()}function G(te){let we=te[0];for(let Te=1;Te<=te.length;Te++){let He=Te%te.length,We=te[He],pt=We.x-we.x,vt=We.y-we.y,Pt=pt*pt+vt*vt,L=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(we.x),Math.abs(we.y)),mn=0.000000000000000000010000000000000001*L*L;if(Pt<=mn){te.splice(He,1),Te--;continue}we=We}}G(P),N.forEach(G);let U=N.length,O=P;for(let te=0;te<U;te++){let ae=N[te];P=P.concat(ae)}function W(te,ae,de){if(!ae)et("ExtrudeGeometry: vec does not exist");return te.clone().addScaledVector(ae,de)}let j=P.length;function F(te,ae,de){let we,Te,He,We=te.x-ae.x,pt=te.y-ae.y,vt=de.x-te.x,Pt=de.y-te.y,L=We*We+pt*pt,mn=We*Pt-pt*vt;if(Math.abs(mn)>Number.EPSILON){let ct=Math.sqrt(L),hn=Math.sqrt(vt*vt+Pt*Pt),xe=ae.x-pt/ct,Ut=ae.y+We/ct,Qe=de.x-Pt/hn,rt=de.y+vt/hn,gn=((Qe-xe)*Pt-(rt-Ut)*vt)/(We*Pt-pt*vt);we=xe+We*gn-te.x,Te=Ut+pt*gn-te.y;let A=we*we+Te*Te;if(A<=2)return new he(we,Te);else He=Math.sqrt(A/2)}else{let ct=!1;if(We>Number.EPSILON){if(vt>Number.EPSILON)ct=!0}else if(We<-Number.EPSILON){if(vt<-Number.EPSILON)ct=!0}else if(Math.sign(pt)===Math.sign(Pt))ct=!0;if(ct)we=-pt,Te=We,He=Math.sqrt(L);else we=We,Te=pt,He=Math.sqrt(L/2)}return new he(we/He,Te/He)}let q=[];for(let te=0,ae=O.length,de=ae-1,we=te+1;te<ae;te++,de++,we++){if(de===ae)de=0;if(we===ae)we=0;q[te]=F(O[te],O[de],O[we])}let H=[],J,Ie=q.concat();for(let te=0,ae=U;te<ae;te++){let de=N[te];J=[];for(let we=0,Te=de.length,He=Te-1,We=we+1;we<Te;we++,He++,We++){if(He===Te)He=0;if(We===Te)We=0;J[we]=F(de[we],de[He],de[We])}H.push(J),Ie=Ie.concat(J)}let be;if(x===0)be=Fs.triangulateShape(O,N);else{let te=[],ae=[];for(let de=0;de<x;de++){let we=de/x,Te=d*Math.cos(we*Math.PI/2),He=p*Math.sin(we*Math.PI/2)+_;for(let We=0,pt=O.length;We<pt;We++){let vt=W(O[We],q[We],He);if(ue(vt.x,vt.y,-Te),we===0)te.push(vt)}for(let We=0,pt=U;We<pt;We++){let vt=N[We];J=H[We];let Pt=[];for(let L=0,mn=vt.length;L<mn;L++){let ct=W(vt[L],J[L],He);if(ue(ct.x,ct.y,-Te),we===0)Pt.push(ct)}if(we===0)ae.push(Pt)}}be=Fs.triangulateShape(te,ae)}let Q=be.length,le=p+_;for(let te=0;te<j;te++){let ae=h?W(P[te],Ie[te],le):P[te];if(!w)ue(ae.x,ae.y,0);else T.copy(y.normals[0]).multiplyScalar(ae.x),E.copy(y.binormals[0]).multiplyScalar(ae.y),m.copy(M[0]).add(T).add(E),ue(m.x,m.y,m.z)}for(let te=1;te<=c;te++)for(let ae=0;ae<j;ae++){let de=h?W(P[ae],Ie[ae],le):P[ae];if(!w)ue(de.x,de.y,u/c*te);else T.copy(y.normals[te]).multiplyScalar(de.x),E.copy(y.binormals[te]).multiplyScalar(de.y),m.copy(M[te]).add(T).add(E),ue(m.x,m.y,m.z)}for(let te=x-1;te>=0;te--){let ae=te/x,de=d*Math.cos(ae*Math.PI/2),we=p*Math.sin(ae*Math.PI/2)+_;for(let Te=0,He=O.length;Te<He;Te++){let We=W(O[Te],q[Te],we);ue(We.x,We.y,u+de)}for(let Te=0,He=N.length;Te<He;Te++){let We=N[Te];J=H[Te];for(let pt=0,vt=We.length;pt<vt;pt++){let Pt=W(We[pt],J[pt],we);if(!w)ue(Pt.x,Pt.y,u+de);else ue(Pt.x,Pt.y+M[c-1].y,M[c-1].x+de)}}}Ne(),ce();function Ne(){let te=i.length/3;if(h){let ae=0,de=j*ae;for(let we=0;we<Q;we++){let Te=be[we];je(Te[2]+de,Te[1]+de,Te[0]+de)}ae=c+x*2,de=j*ae;for(let we=0;we<Q;we++){let Te=be[we];je(Te[0]+de,Te[1]+de,Te[2]+de)}}else{for(let ae=0;ae<Q;ae++){let de=be[ae];je(de[2],de[1],de[0])}for(let ae=0;ae<Q;ae++){let de=be[ae];je(de[0]+j*c,de[1]+j*c,de[2]+j*c)}}n.addGroup(te,i.length/3-te,0)}function ce(){let te=i.length/3,ae=0;fe(O,ae),ae+=O.length;for(let de=0,we=N.length;de<we;de++){let Te=N[de];fe(Te,ae),ae+=Te.length}n.addGroup(te,i.length/3-te,1)}function fe(te,ae){let de=te.length;while(--de>=0){let we=de,Te=de-1;if(Te<0)Te=te.length-1;for(let He=0,We=c+x*2;He<We;He++){let pt=j*He,vt=j*(He+1),Pt=ae+we+pt,L=ae+Te+pt,mn=ae+Te+vt,ct=ae+we+vt;ze(Pt,L,mn,ct)}}}function ue(te,ae,de){a.push(te),a.push(ae),a.push(de)}function je(te,ae,de){Oe(te),Oe(ae),Oe(de);let we=i.length/3,Te=g.generateTopUV(n,i,we-3,we-2,we-1);$e(Te[0]),$e(Te[1]),$e(Te[2])}function ze(te,ae,de,we){Oe(te),Oe(ae),Oe(we),Oe(ae),Oe(de),Oe(we);let Te=i.length/3,He=g.generateSideWallUV(n,i,Te-6,Te-3,Te-2,Te-1);$e(He[0]),$e(He[1]),$e(He[3]),$e(He[1]),$e(He[2]),$e(He[3])}function Oe(te){i.push(a[te*3+0]),i.push(a[te*3+1]),i.push(a[te*3+2])}function $e(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return x0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new Ia[i.type]().fromJSON(i);return new sl(n,e.options)}}var b0={generateTopUV:function(e,t,n,i,s){let r=t[n*3],o=t[n*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new he(r,o),new he(a,l),new he(c,u)]},generateSideWallUV:function(e,t,n,i,s,r){let o=t[n*3],a=t[n*3+1],l=t[n*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],d=t[s*3],p=t[s*3+1],_=t[s*3+2],x=t[r*3],f=t[r*3+1],g=t[r*3+2];if(Math.abs(a-u)<Math.abs(o-c))return[new he(o,1-l),new he(c,1-h),new he(d,1-_),new he(x,1-g)];else return[new he(a,1-l),new he(u,1-h),new he(p,1-_),new he(f,1-g)]}};function x0(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Hn extends Xn{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,u=e/o,h=t/a,d=[],p=[],_=[],x=[];for(let f=0;f<c;f++){let g=f*h-r;for(let M=0;M<l;M++){let w=M*u-s;p.push(w,-g,0),_.push(0,0,1),x.push(M/o),x.push(1-f/a)}}for(let f=0;f<a;f++)for(let g=0;g<o;g++){let M=g+l*f,w=g+l*(f+1),y=g+1+l*(f+1),E=g+1+l*f;d.push(M,w,E),d.push(w,y,E)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Nn extends Xn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],u=new C,h=new C,d=[],p=[],_=[],x=[];for(let f=0;f<=n;f++){let g=[],M=f/n,w=r+M*o,y=e*Math.cos(w),E=Math.sqrt(e*e-y*y),T=0;if(f===0&&r===0)T=0.5/t;else if(f===n&&a===Math.PI)T=-0.5/t;for(let m=0;m<=t;m++){let S=m/t,P=i+S*s;u.x=-E*Math.cos(P),u.y=y,u.z=E*Math.sin(P),p.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),x.push(S+T,1-M),g.push(l++)}c.push(g)}for(let f=0;f<n;f++)for(let g=0;g<t;g++){let M=c[f][g+1],w=c[f][g],y=c[f+1][g],E=c[f+1][g+1];if(f!==0||r>0)d.push(M,w,E);if(f!==n-1||a<Math.PI)d.push(w,y,E)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gs extends Xn{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],u=[],h=new C,d=new C,p=new C;for(let _=0;_<=n;_++){let x=r+_/n*o;for(let f=0;f<=i;f++){let g=f/i*s;d.x=(e+t*Math.cos(x))*Math.cos(g),d.y=(e+t*Math.cos(x))*Math.sin(g),d.z=t*Math.sin(x),l.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),u.push(f/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let x=1;x<=i;x++){let f=(i+1)*_+x-1,g=(i+1)*(_-1)+x-1,M=(i+1)*(_-1)+x,w=(i+1)*_+x;a.push(f,g,w),a.push(g,M,w)}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Un extends Xn{constructor(e=new nl(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new C,a=new C,l=new he,c=new C,u=[],h=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2));function _(){for(let M=0;M<t;M++)x(M);x(s===!1?t:0),g(),f()}function x(M){c=e.getPointAt(M/t,c);let w=r.normals[M],y=r.binormals[M];for(let E=0;E<=i;E++){let T=E/i*Math.PI*2,m=Math.sin(T),S=-Math.cos(T);a.x=S*w.x+m*y.x,a.y=S*w.y+m*y.y,a.z=S*w.z+m*y.z,a.normalize(),h.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,u.push(o.x,o.y,o.z)}}function f(){for(let M=1;M<=t;M++)for(let w=1;w<=i;w++){let y=(i+1)*(M-1)+(w-1),E=(i+1)*M+(w-1),T=(i+1)*M+w,m=(i+1)*(M-1)+w;p.push(y,E,m),p.push(E,T,m)}}function g(){for(let M=0;M<=t;M++)for(let w=0;w<=i;w++)l.x=M/t,l.y=w/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Un(new Ia[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function $s(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Od(s))if(s.isRenderTargetTexture)tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Od(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function On(e){let t={};for(let n=0;n<e.length;n++){let i=$s(e[n]);for(let s in i)t[s]=i[s]}return t}function Od(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function v0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function $h(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Tt.workingColorSpace}var Kf={clone:$s,merge:On},y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ts extends fs{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y0,this.fragmentShader=S0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=v0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new gt().setHex(i.value);break;case"v2":this.uniforms[n].value=new he().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Kt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new at().fromArray(i.value);break;case"m4":this.uniforms[n].value=new kt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Zh extends ts{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Zs extends fs{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fr extends fs{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jh extends fs{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Kh extends fs{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Mr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Ea(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Js{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class jh extends Js{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*n-t;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),_=p*p,x=_*p,f=-h*x+2*h*_-h*p,g=(1+h)*x+(-1.5-2*h)*_+(-0.5+h)*p+1,M=(-1-d)*x+(1.5+d)*_+0.5*p,w=d*x-d*_;for(let y=0;y!==o;++y)s[y]=f*r[c+y]+g*r[l+y]+M*r[a+y]+w*r[u+y];return s}}class Qh extends Js{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),u=1-c;for(let h=0;h!==o;++h)s[h]=r[l+h]*u+r[a+h]*c;return s}}class eu extends Js{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class tu extends Js{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(n-t)/(i-t),_=1-p;for(let x=0;x!==o;++x)s[x]=r[l+x]*_+r[a+x]*p;return s}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let _=r[l+p],x=r[a+p],f=d*h+p*2,g=u[f],M=u[f+1],w=e*h+p*2,y=c[w],E=c[w+1],T=M0(n,t,g,y,i);s[p]=jf(T,_,M,E,x)}return s}}function jf(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function w0(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function M0(e,t,n,i,s){let r=(e-t)/(s-t);for(let o=0;o<8;o++){let a=jf(r,t,n,i,s)-e;if(Math.abs(a)<0.0000000001)break;let l=w0(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class fi{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mr(t,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mr(e.times,Array),values:Mr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Ea(e.settings))n.settings={inTangents:Mr(e.settings.inTangents,Array),outTangents:Mr(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tu(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Ea(this.settings))Fd(this.settings.inTangents,e),Fd(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Ea(this.settings))Bd(this.settings.inTangents,e),Bd(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)et("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)et("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){et("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){et("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0){if(dg(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){et("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(!i){let u=o*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[h+p]||_!==t[d+p]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let u=o*n,h=r*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Ea(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Fd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Bd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=2301;class Ks extends fi{constructor(e,t,n){super(e,t,n)}}Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=2300;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;class nu extends fi{constructor(e,t,n,i){super(e,t,n,i)}}nu.prototype.ValueTypeName="color";class iu extends fi{constructor(e,t,n,i){super(e,t,n,i)}}iu.prototype.ValueTypeName="number";class su extends Js{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)Vn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class rl extends fi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new su(this.times,this.values,this.getValueSize(),e)}}rl.prototype.ValueTypeName="quaternion";rl.prototype.InterpolantFactoryMethodSmooth=void 0;class js extends fi{constructor(e,t,n){super(e,t,n)}}js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=2300;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;class ru extends fi{constructor(e,t,n,i){super(e,t,n,i)}}ru.prototype.ValueTypeName="vector";class ou{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],p=l[u+1];if(d.global)d.lastIndex=0;if(d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Qf=new ou;class au{constructor(e){if(this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}au.DEFAULT_MATERIAL_NAME="__DEFAULT";class ol extends Gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var Ic=new kt,kd=new C,zd=new C;class al{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(kd),zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ic,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Aa=new C,Ra=new Vn,Ci=new C;class ll extends Gn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Aa,Ra,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Aa,Ra,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Aa,Ra,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Aa,Ra,Ci.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var ls=new C,Gd=new he,Vd=new he;class In extends ll{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fo*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(fo*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Gd,Vd),t.subVectors(Vd,Gd)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fo*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ep extends al{constructor(){super(new In(90,1,0.5,500));this.isPointLightShadow=!0}}class cl extends ol{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class hl extends ll{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class tp extends al{constructor(){super(new hl(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class ul extends ol{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new tp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var Tr=-90,Er=1;class No extends Gn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new In(Tr,Er,e,t);i.layers=this.layers,this.add(i);let s=new In(Tr,Er,e,t);s.layers=this.layers,this.add(s);let r=new In(Tr,Er,e,t);r.layers=this.layers,this.add(r);let o=new In(Tr,Er,e,t);o.layers=this.layers,this.add(o);let a=new In(Tr,Er,e,t);a.layers=this.layers,this.add(a);let l=new In(Tr,Er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;if(e.isWebGLRenderer===!0)x=e.state.buffers.depth.getReversed();else x=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,3,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,4,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),x&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(u,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class lu extends In{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var cu="\\[\\]\\.:\\/",T0=new RegExp("["+cu+"]","g"),hu="[^"+cu+"]",E0="[^"+cu.replace("\\.","")+"]",A0=/((?:WC+[\/:])*)/.source.replace("WC",hu),R0=/(WCOD+)?/.source.replace("WCOD",E0),C0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),P0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),I0=new RegExp("^"+A0+R0+C0+P0+"$"),D0=["material","materials","bones","map"],Ca=["__proto__","constructor","prototype"];class np{constructor(e,t,n){let i=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ot{constructor(e,t,n){this.path=t,this.parsedPath=n||Ot.parseTrackName(t),this.node=Ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Ot(e,t,n);else return new Ot.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T0,"")}static parseTrackName(e){let t=I0.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(D0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Ot.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ca.includes(n)||Ca.includes(t.objectIndex)||Ca.includes(i)||Ca.includes(s)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;et("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ot.Composite=np;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P1=new Float32Array(1);class Uo{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(dt(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class ip{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}class dl extends Oi{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function uu(e,t,n,i){let s=L0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function L0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)tt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Tp(){let e=null,t=!1,n=null,i=null;function s(r,o){i=e.requestAnimationFrame(s),n(r,o)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function N0(e){let t=new WeakMap;function n(l,c){let{array:u,usage:h}=l,d=u.byteLength,p=e.createBuffer();e.bindBuffer(c,p),e.bufferData(c,u,h),l.onUploadCallback();let _;if(u instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=e.HALF_FLOAT;else if(u instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=e.SHORT;else if(u instanceof Uint32Array)_=e.UNSIGNED_INT;else if(u instanceof Int32Array)_=e.INT;else if(u instanceof Int8Array)_=e.BYTE;else if(u instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let{array:h,updateRanges:d}=c;if(e.bindBuffer(u,l),d.length===0)e.bufferSubData(u,0,h);else{d.sort(s);let p=0;for(let _=1;_<d.length;_++){let x=d[p],f=d[_];if(f.start<=x.start+x.count+1)x.count=Math.max(x.count,f.start+f.count-x.start);else++p,d[p]=f}d.length=p+1;for(let _=0,x=d.length;_<x;_++){let f=d[_];e.bufferSubData(u,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let h=t.get(l);if(!h||h.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H0=`#ifdef USE_BATCHING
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$0=`#ifdef USE_IRIDESCENCE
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
#endif`,Z0=`#ifdef USE_BUMPMAP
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s_=`#define PI 3.141592653589793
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
} // validated`,r_=`vec3 transformedNormal = objectNormal;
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
#endif`,o_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h_="gl_FragColor = linearToOutputTexel( gl_FragColor );",u_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d_=`#ifdef USE_ENVMAP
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
#endif`,f_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y_=`#ifdef USE_GRADIENTMAP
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
}`,S_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,E_=`#ifdef USE_ANISOTROPY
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
#endif`,A_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I_=`PhysicalMaterial material;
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
#endif`,D_=`uniform sampler2D dfgLUT;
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
}`,L_=`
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
#endif`,N_=`#if defined( RE_IndirectDiffuse )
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
#endif`,U_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W_=`#if defined( USE_POINTS_UV )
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
#endif`,X_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$_=`#if defined( USE_MORPHCOLORS )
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
#endif`,Z_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J_=`#ifdef USE_MORPHTARGETS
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
#endif`,K_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ib=`#ifdef USE_NORMALMAP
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
#endif`,sb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ob=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ab=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ub=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,db=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_b=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xb=`float getShadowMask() {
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
}`,vb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yb=`#ifdef USE_SKINNING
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
#endif`,Sb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wb=`#ifdef USE_SKINNING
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
#endif`,Mb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ab=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rb=`#ifdef USE_TRANSMISSION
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
#endif`,Cb=`#ifdef USE_TRANSMISSION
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
#endif`,Pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ub=`uniform sampler2D t2D;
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
}`,Ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fb=`uniform float backgroundBlurriness;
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
}`,Bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zb=`#include <common>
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
}`,Gb=`#if DEPTH_PACKING == 3200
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
}`,Vb=`#define DISTANCE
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
}`,Hb=`#define DISTANCE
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
}`,Wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qb=`uniform float scale;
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
}`,Yb=`uniform vec3 diffuse;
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
}`,$b=`#include <common>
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
}`,Zb=`uniform vec3 diffuse;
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
}`,Jb=`#define LAMBERT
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
}`,Kb=`#define LAMBERT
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
}`,jb=`#define MATCAP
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
}`,Qb=`#define MATCAP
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
}`,ex=`#define NORMAL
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
}`,tx=`#define NORMAL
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
}`,nx=`#define PHONG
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
}`,ix=`#define PHONG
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
}`,sx=`#define STANDARD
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
}`,rx=`#define STANDARD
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
}`,ox=`#define TOON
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
}`,ax=`#define TOON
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
}`,lx=`uniform float size;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,dx=`uniform float rotation;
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
}`,fx=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:U0,alphahash_pars_fragment:O0,alphamap_fragment:F0,alphamap_pars_fragment:B0,alphatest_fragment:k0,alphatest_pars_fragment:z0,aomap_fragment:G0,aomap_pars_fragment:V0,batching_pars_vertex:H0,batching_vertex:W0,begin_vertex:X0,beginnormal_vertex:q0,bsdfs:Y0,iridescence_fragment:$0,bumpmap_pars_fragment:Z0,clipping_planes_fragment:J0,clipping_planes_pars_fragment:K0,clipping_planes_pars_vertex:j0,clipping_planes_vertex:Q0,color_fragment:e_,color_pars_fragment:t_,color_pars_vertex:n_,color_vertex:i_,common:s_,defaultnormal_vertex:r_,displacementmap_pars_vertex:o_,displacementmap_vertex:a_,emissivemap_fragment:l_,emissivemap_pars_fragment:c_,colorspace_fragment:h_,colorspace_pars_fragment:u_,envmap_fragment:d_,envmap_common_pars_fragment:f_,envmap_pars_fragment:p_,envmap_pars_vertex:m_,envmap_physical_pars_fragment:E_,envmap_vertex:g_,fog_vertex:__,fog_pars_vertex:b_,fog_fragment:x_,fog_pars_fragment:v_,gradientmap_pars_fragment:y_,lightmap_pars_fragment:S_,lights_lambert_fragment:w_,lights_lambert_pars_fragment:M_,lights_pars_begin:T_,lights_toon_fragment:A_,lights_toon_pars_fragment:R_,lights_phong_fragment:C_,lights_phong_pars_fragment:P_,lights_physical_fragment:I_,lights_physical_pars_fragment:D_,lights_fragment_begin:L_,lights_fragment_maps:N_,lights_fragment_end:U_,lightprobes_pars_fragment:O_,logdepthbuf_fragment:F_,logdepthbuf_pars_fragment:B_,logdepthbuf_pars_vertex:k_,logdepthbuf_vertex:z_,map_fragment:G_,map_pars_fragment:V_,map_particle_fragment:H_,map_particle_pars_fragment:W_,metalnessmap_fragment:X_,metalnessmap_pars_fragment:q_,morphinstance_vertex:Y_,morphcolor_vertex:$_,morphnormal_vertex:Z_,morphtarget_pars_vertex:J_,morphtarget_vertex:K_,normal_fragment_begin:j_,normal_fragment_maps:Q_,normal_pars_fragment:eb,normal_pars_vertex:tb,normal_vertex:nb,normalmap_pars_fragment:ib,clearcoat_normal_fragment_begin:sb,clearcoat_normal_fragment_maps:rb,clearcoat_pars_fragment:ob,iridescence_pars_fragment:ab,opaque_fragment:lb,packing:cb,premultiplied_alpha_fragment:hb,project_vertex:ub,dithering_fragment:db,dithering_pars_fragment:fb,roughnessmap_fragment:pb,roughnessmap_pars_fragment:mb,shadowmap_pars_fragment:gb,shadowmap_pars_vertex:_b,shadowmap_vertex:bb,shadowmask_pars_fragment:xb,skinbase_vertex:vb,skinning_pars_vertex:yb,skinning_vertex:Sb,skinnormal_vertex:wb,specularmap_fragment:Mb,specularmap_pars_fragment:Tb,tonemapping_fragment:Eb,tonemapping_pars_fragment:Ab,transmission_fragment:Rb,transmission_pars_fragment:Cb,uv_pars_fragment:Pb,uv_pars_vertex:Ib,uv_vertex:Db,worldpos_vertex:Lb,background_vert:Nb,background_frag:Ub,backgroundCube_vert:Ob,backgroundCube_frag:Fb,cube_vert:Bb,cube_frag:kb,depth_vert:zb,depth_frag:Gb,distance_vert:Vb,distance_frag:Hb,equirect_vert:Wb,equirect_frag:Xb,linedashed_vert:qb,linedashed_frag:Yb,meshbasic_vert:$b,meshbasic_frag:Zb,meshlambert_vert:Jb,meshlambert_frag:Kb,meshmatcap_vert:jb,meshmatcap_frag:Qb,meshnormal_vert:ex,meshnormal_frag:tx,meshphong_vert:nx,meshphong_frag:ix,meshphysical_vert:sx,meshphysical_frag:rx,meshtoon_vert:ox,meshtoon_frag:ax,points_vert:lx,points_frag:cx,shadow_vert:hx,shadow_frag:ux,sprite_vert:dx,sprite_frag:fx};class gl extends hi{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Za(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ui(5,5,5),s=new ts({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:zs});s.uniforms.tEquirect.value=t;let r=new on(i,s),o=t.minFilter;if(t.minFilter===Nr)t.minFilter=ci;return new No(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class mu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new No(1,10,null),this._boxMesh=new on(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Gs||e.mapping===us){if(this._cubemapMaterial===null)this._cubemapMaterial=rp(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=sp(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=rp(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=sp(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ml(e,t,n){return new gl(e,{minFilter:Nr,generateMipmaps:t,type:Ui,colorSpace:Ch,depthBuffer:n})}function kr(e,t,n){return new ts({name:e,uniforms:t,vertexShader:_t.cube_vert,fragmentShader:n,side:Dn,blending:zs,depthTest:!1,depthWrite:!1})}function sp(e){return kr(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rp(e){return kr(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var px=256,op=256,mx=512;class Ep{constructor(e){this._cubeMapGenerator=new mu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Ro(6/s),16),px),o=Math.min(2*r,op),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=ml(r,!1,!1),n.texture.minFilter=ci;let u=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=gx();let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-0.5/(c*c),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Gs||e.mapping===us?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ro(i),op),mx);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=ml(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function gx(){return kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new he(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Bi={basic:{uniforms:On([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:On([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:On([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:On([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:On([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new gt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:On([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:On([Re.points,Re.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:On([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:On([Re.common,Re.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:On([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:On([Re.sprite,Re.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:On([Re.common,Re.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:On([Re.lights,Re.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Bi.physical={uniforms:On([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var fl={r:0,b:0,g:0},_x=new kt,Ap=new at;Ap.set(-1,0,0,0,1,0,0,0,1);function bx(e,t,n,i,s,r){let o=new gt(0),a=s===!0?0:1,l,c,u=null,h=0,d=null,p=new WeakMap,_=null;function x(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let m=T.mapping;if((m===Gs||m===us||m===To||m===Eo)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=f(E);else T=t.get(T)}return T}function f(E){let T=E.background,m=p.get(E);if(m===void 0)m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(E,m);let S=E.backgroundBlurriness;if(m.texture!==T||m.version!==T.pmremVersion||m.blurriness!==S){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;if(_===null)_=new Ep(e);if(m.renderTarget=_.fromTexture(T,S,m.renderTarget),m.texture!==T){if(m.texture!==null)m.texture.removeEventListener("dispose",m.onTextureDispose);T.addEventListener("dispose",m.onTextureDispose),m.texture=T}m.version=T.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function g(E){let T=!1,m=x(E);if(m===null)w(o,a);else if(m&&m.isColor)w(m,1),T=!0;let S=e.xr.getEnvironmentBlendMode();if(S==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(S==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||T)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function M(E,T){let m=x(T);if(m&&m.isCubeTexture){if(c===void 0)c=new on(new ui(1,1,1),new ts({name:"BackgroundCubeMaterial",uniforms:$s(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_x.makeRotationFromEuler(T.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Ap);if(c.material.toneMapped=Tt.getTransfer(m.colorSpace)!==qt,u!==m||h!==m.version||d!==e.toneMapping)c.material.needsUpdate=!0,u=m,h=m.version,d=e.toneMapping;c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)}else if(m&&m.isTexture){if(l===void 0)l=new on(new Hn(2,2),new ts({name:"BackgroundMaterial",uniforms:$s(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(m.colorSpace)!==qt,m.matrixAutoUpdate===!0)m.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(m.matrix),u!==m||h!==m.version||d!==e.toneMapping)l.material.needsUpdate=!0,u=m,h=m.version,d=e.toneMapping;l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)}}function w(E,T){E.getRGB(fl,$h(e)),n.buffers.color.setClear(fl.r,fl.g,fl.b,T,r)}function y(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(p=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),a=T,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,w(o,a)},render:g,addToRenderList:M,dispose:y}}function xx(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,G,U,O,W){let j=!1,F=h(I,O,U,G);if(r!==F)r=F,c(r.object);if(j=p(I,O,U,W),j)_(I,O,U,W);if(W!==null)t.update(W,e.ELEMENT_ARRAY_BUFFER);if(j||o){if(o=!1,y(I,G,U,O),W!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer)}}function l(){return e.createVertexArray()}function c(I){return e.bindVertexArray(I)}function u(I){return e.deleteVertexArray(I)}function h(I,G,U,O){let W=O.wireframe===!0,j=i[G.id];if(j===void 0)j={},i[G.id]=j;let F=I.isInstancedMesh===!0?I.id:0,q=j[F];if(q===void 0)q={},j[F]=q;let H=q[U.id];if(H===void 0)H={},q[U.id]=H;let J=H[W];if(J===void 0)J=d(l()),H[W]=J;return J}function d(I){let G=[],U=[],O=[];for(let W=0;W<n;W++)G[W]=0,U[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:U,attributeDivisors:O,object:I,attributes:{},index:null}}function p(I,G,U,O){let W=r.attributes,j=G.attributes,F=0,q=U.getAttributes();for(let H in q)if(q[H].location>=0){let Ie=W[H],be=j[H];if(be===void 0){if(H==="instanceMatrix"&&I.instanceMatrix)be=I.instanceMatrix;if(H==="instanceColor"&&I.instanceColor)be=I.instanceColor}if(Ie===void 0)return!0;if(Ie.attribute!==be)return!0;if(be&&Ie.data!==be.data)return!0;F++}if(r.attributesNum!==F)return!0;if(r.index!==O)return!0;return!1}function _(I,G,U,O){let W={},j=G.attributes,F=0,q=U.getAttributes();for(let H in q)if(q[H].location>=0){let Ie=j[H];if(Ie===void 0){if(H==="instanceMatrix"&&I.instanceMatrix)Ie=I.instanceMatrix;if(H==="instanceColor"&&I.instanceColor)Ie=I.instanceColor}let be={};if(be.attribute=Ie,Ie&&Ie.data)be.data=Ie.data;W[H]=be,F++}r.attributes=W,r.attributesNum=F,r.index=O}function x(){let I=r.newAttributes;for(let G=0,U=I.length;G<U;G++)I[G]=0}function f(I){g(I,0)}function g(I,G){let U=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;if(U[I]=1,O[I]===0)e.enableVertexAttribArray(I),O[I]=1;if(W[I]!==G)e.vertexAttribDivisor(I,G),W[I]=G}function M(){let I=r.newAttributes,G=r.enabledAttributes;for(let U=0,O=G.length;U<O;U++)if(G[U]!==I[U])e.disableVertexAttribArray(U),G[U]=0}function w(I,G,U,O,W,j,F){if(F===!0)e.vertexAttribIPointer(I,G,U,W,j);else e.vertexAttribPointer(I,G,U,O,W,j)}function y(I,G,U,O){x();let W=O.attributes,j=U.getAttributes(),F=G.defaultAttributeValues;for(let q in j){let H=j[q];if(H.location>=0){let J=W[q];if(J===void 0){if(q==="instanceMatrix"&&I.instanceMatrix)J=I.instanceMatrix;if(q==="instanceColor"&&I.instanceColor)J=I.instanceColor}if(J!==void 0){let Ie=J.normalized,be=J.itemSize,Q=t.get(J);if(Q===void 0)continue;let{buffer:le,type:Ne,bytesPerElement:ce}=Q,fe=Ne===e.INT||Ne===e.UNSIGNED_INT||J.gpuType===qc;if(J.isInterleavedBufferAttribute){let ue=J.data,je=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,ze=J.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Oe=0;Oe<H.locationSize;Oe++)g(H.location+Oe,ue.meshPerAttribute);if(I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=ue.meshPerAttribute*ue.count}else for(let Oe=0;Oe<H.locationSize;Oe++)f(H.location+Oe);e.bindBuffer(e.ARRAY_BUFFER,le);for(let Oe=0;Oe<H.locationSize;Oe++)w(H.location+Oe,be/H.locationSize,Ne,Ie,je*ce,(ze+be/H.locationSize*Oe)*ce,fe)}else{if(J.isInstancedBufferAttribute){for(let ue=0;ue<H.locationSize;ue++)g(H.location+ue,J.meshPerAttribute);if(I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=J.meshPerAttribute*J.count}else for(let ue=0;ue<H.locationSize;ue++)f(H.location+ue);e.bindBuffer(e.ARRAY_BUFFER,le);for(let ue=0;ue<H.locationSize;ue++)w(H.location+ue,be/H.locationSize,Ne,Ie,be*ce,be/H.locationSize*ue*ce,fe)}}else if(F!==void 0){let Ie=F[q];if(Ie!==void 0)switch(Ie.length){case 2:e.vertexAttrib2fv(H.location,Ie);break;case 3:e.vertexAttrib3fv(H.location,Ie);break;case 4:e.vertexAttrib4fv(H.location,Ie);break;default:e.vertexAttrib1fv(H.location,Ie)}}}}M()}function E(){P();for(let I in i){let G=i[I];for(let U in G){let O=G[U];for(let W in O){let j=O[W];for(let F in j)u(j[F].object),delete j[F];delete O[W]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let G=i[I.id];for(let U in G){let O=G[U];for(let W in O){let j=O[W];for(let F in j)u(j[F].object),delete j[F];delete O[W]}}delete i[I.id]}function m(I){for(let G in i){let U=i[G];for(let O in U){let W=U[O];if(W[I.id]===void 0)continue;let j=W[I.id];for(let F in j)u(j[F].object),delete j[F];delete W[I.id]}}}function S(I){for(let G in i){let U=i[G],O=I.isInstancedMesh===!0?I.id:0,W=U[O];if(W===void 0)continue;for(let j in W){let F=W[j];for(let q in F)u(F[q].object),delete F[q];delete W[j]}if(delete U[O],Object.keys(U).length===0)delete i[G]}}function P(){if(N(),o=!0,r===s)return;r=s,c(r.object)}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:N,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:f,disableUnusedAttributes:M}}function vx(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,u){if(u===0)return;e.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function yx(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){if(m!==ji&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(m){let S=m===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(m!==yi&&m!==Ni&&!S&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(m){if(m==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";m="mediump"}if(m==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)tt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;if(n.reversedDepthBuffer===!0&&h===!1)tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&h===!0)tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:y,maxSamples:E,samples:T}}function Sx(e){let t=this,n=null,i=0,s=!1,r=!1,o=new ai,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,p){let{clippingPlanes:_,clipIntersection:x,clipShadows:f}=h,g=e.get(h);if(!s||_===null||_.length===0||r&&!f)if(r)u(null);else c();else{let M=r?0:i,w=M*4,y=g.clippingState||null;l.value=y,y=u(_,d,w,p);for(let E=0;E!==w;++E)y[E]=n[E];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(h,d,p,_){let x=h!==null?h.length:0,f=null;if(x!==0){if(f=l.value,_!==!0||f===null){let g=p+x*4,M=d.matrixWorldInverse;if(a.getNormalMatrix(M),f===null||f.length<g)f=new Float32Array(g);for(let w=0,y=p;w!==x;++w,y+=4)o.copy(h[w]).applyMatrix4(M,a),o.normal.toArray(f,y),f[y+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var ap=256,wx=3,Mx=20,Rp=256,Cp=16,Tx=3,Ex=new C,Ax=new gt;class Br{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:o=Ex}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:h,autoClearDepth:d,autoClearStencil:p}=a,_=e.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null)e.background=a.getClearColor(Ax);let x=new No(n,i,c);if(x.position.copy(o),x.update(a,e),a.autoClear=u,a.autoClearColor=h,a.autoClearDepth=d,a.autoClearStencil=p,e.background=_,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ap,Ro(e))}_fromTexture(e,t){if(e.mapping===Gs||e.mapping===us)this._setSize(e.image.length===0?ap:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ml(e,!1,!1),n=Math.log2(e)-wx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=ml(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Rx(),this._integrationMaterial=Cx();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Cp);for(let r=0;r<=n;r++){let o=Br.lodToRoughness(r,n);if(r>n-Tx)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let a=o>0?Math.log2(t)+0.5*Math.log2(6/(Rp*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Px();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Rx(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rp}u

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
	`)}function Cx(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cp}},`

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
	`)}function Px(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mx}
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
	`)}function Ix(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,p=!1){if(d===null||d===void 0)return null;if(p)return o(d);return r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===To||p===Eo)if(t.has(d)){let _=t.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let x=new gl(_.height);return x.fromEquirectangularTexture(e,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,_=p===To||p===Eo,x=p===Gs||p===us;if(_||x){let f=n.get(d),g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g){if(i===null)i=new Br(e);return f=_?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,n.set(d,f),f.texture}else if(f!==void 0)return f.texture;else{let M=d.image;if(_&&M&&M.height>0||x&&M&&l(M)){if(i===null)i=new Br(e);return f=_?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,n.set(d,f),d.addEventListener("dispose",u),f.texture}else return null}}}return d}function a(d,p){if(p===To)d.mapping=Gs;else if(p===Eo)d.mapping=us;return d}function l(d){let p=0,_=6;for(let x=0;x<_;x++)if(d[x]!==void 0)p++;return p===_}function c(d){let p=d.target;p.removeEventListener("dispose",c);let _=t.get(p);if(_!==void 0)t.delete(p),_.dispose()}function u(d){let p=d.target;p.removeEventListener("dispose",u);let _=n.get(p);if(_!==void 0)n.delete(p),_.dispose()}function h(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:h}}function Dx(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Pi("WebGLRenderer: "+i+" extension not supported.");return s}}}function Lx(e,t,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((_)=>delete s[_]);function a(_){l(_.target)}function l(_){if(_.index!==null)t.remove(_.index);for(let f in _.attributes)t.remove(_.attributes[f]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let x=r.get(_);if(x)t.remove(x),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,x){if(s[x.id]!==void 0)return x;return x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),n.memory.geometries++,x}function u(_){let x=_.attributes;for(let f in x)t.update(x[f],e.ARRAY_BUFFER)}function h(_){let x=_.index,f=_.attributes.position,g=0;if(f===void 0)return;let M=x!==null?x.count:f.count-1,y=new(f.count>=65535?Xa:Wa)(Math.ceil(M/3)*6,1),E=y.array;if(x!==null){let m=x.array;g=x.version;for(let S=0,P=0;S<M;S+=3){let N=m[S+0],I=m[S+1],G=m[S+2];E[P++]=N,E[P++]=I,E[P++]=I,E[P++]=G,E[P++]=G,E[P++]=N}}else{g=f.version;for(let m=0,S=0;m<M;m+=3){let P=m+0,N=m+1,I=m+2;E[S++]=P,E[S++]=N,E[S++]=N,E[S++]=I,E[S++]=I,E[S++]=P}}y.version=g;let T=r.get(_);if(T)t.remove(T);r.set(_,y)}function d(_){let x=r.get(_);if(x){let f=_.index;if(f!==null){if(x.version<f.version)h(_)}}else h(_);return r.get(_)}function p(){for(let _ in s){let x=s[_].deref();if(x!==void 0)l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function Nx(e,t,n){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){e.drawElements(i,d,r,h*o),n.update(d,i,1)}function c(h,d,p){if(p===0)return;e.drawElementsInstanced(i,d,r,h*o,p),n.update(d,i,p)}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let x=0;for(let f=0;f<p;f++)x+=d[f];n.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ux(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Ox(e,t,n){let i=new WeakMap,s=new Kt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let P=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",P)};if(d!==void 0)d.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;if(p===!0)w=1;if(_===!0)w=2;if(x===!0)w=3;let y=a.attributes.position.count*w,E=1;if(y>t.maxTextureSize)E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize;let T=new Float32Array(y*E*4*h),m=new Va(T,y,E,h);m.type=Ni,m.needsUpdate=!0;let S=w*4;for(let N=0;N<h;N++){let I=f[N],G=g[N],U=M[N],O=y*E*4*N;for(let W=0;W<I.count;W++){let j=W*S;if(p===!0)s.fromBufferAttribute(I,W),T[O+j+0]=s.x,T[O+j+1]=s.y,T[O+j+2]=s.z,T[O+j+3]=0;if(_===!0)s.fromBufferAttribute(G,W),T[O+j+4]=s.x,T[O+j+5]=s.y,T[O+j+6]=s.z,T[O+j+7]=0;if(x===!0)s.fromBufferAttribute(U,W),T[O+j+8]=s.x,T[O+j+9]=s.y,T[O+j+10]=s.z,T[O+j+11]=U.itemSize===4?s.w:1}}d={count:h,texture:m,size:new he(y,E)},i.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function Fx(e,t,n,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u)t.update(d),r.set(d,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let p=c.skeleton;if(r.get(p)!==u)p.update(),r.set(p,u)}return d}function a(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:o,dispose:a}}var Bx={[kc]:"LINEAR_TONE_MAPPING",[zc]:"REINHARD_TONE_MAPPING",[Gc]:"CINEON_TONE_MAPPING",[Mo]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function kx(e,t,n,i,s,r){let o=new hi(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Xn;u.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let h=new Zh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new on(u,h),p=new hl(-1,1,1,-1,0,1),_=null,x=null,f=!1,g,M=null,w=[],y=!1,E=performance.now();this.setSize=function(T,m){if(o.setSize(T,m),a!==null)a.setSize(T,m);if(l!==null)l.setSize(T,m);for(let S=0;S<w.length;S++){let P=w[S];if(P.setSize)P.setSize(T,m)}},this.setEffects=function(T){w=T,y=w.length>0&&w[0].isRenderPass===!0;let{width:m,height:S}=o;if(w.length>0&&a===null)a=new hi(m,S,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),l=new hi(m,S,{type:Ui,depthBuffer:!1,stencilBuffer:!1});let P=s===!0&&w.some((N)=>N.needsDepthTexture===!0);if(P!==(o.depthTexture!==null)){if(P===!0&&c===null){if(c=new ps(m,S),r===!0)c.format=Qi,c.type=Vs}o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P}for(let N=0;N<w.length;N++){let I=w[N];if(I.setSize)I.setSize(m,S);if(P&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(T,m){if(f)return!1;if(T.toneMapping===Li&&w.length===0)return!1;if(M=m,m!==null){let{width:S,height:P}=m;if(o.width!==S||o.height!==P)this.setSize(S,P)}if(y===!1)T.setRenderTarget(o);return g=T.toneMapping,T.toneMapping=Li,!0},this.hasRenderPass=function(){return y},this.end=function(T){T.toneMapping=g,f=!0;let m=performance.now(),S=(m-E)/1000;E=m;let P=o,N=a;for(let I=0;I<w.length;I++){let G=w[I];if(G.enabled===!1)continue;if(G.render(T,N,P,S),G.needsSwap!==!1)P=N,N=N===a?l:a}if(_!==T.outputColorSpace||x!==T.toneMapping){if(_=T.outputColorSpace,x=T.toneMapping,h.defines={},Tt.getTransfer(_)===qt)h.defines.SRGB_TRANSFER="";let I=Bx[x];if(I)h.defines[I]="";h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(M),T.render(d,p),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),h.dispose()}}var Pp=new Mn,Ip=new ps(1,1),Dp=new Ka(1),Lp=new Va,Np=new Vh,Up=new Za,lp=[],cp=[],hp=new Float32Array(16),up=new Float32Array(9),dp=new Float32Array(4);function zr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=lp[s];if(r===void 0)r=new Float32Array(s),lp[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function bn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function xn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function _l(e,t){let n=cp[t];if(n===void 0)n=new Int32Array(t),cp[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function zx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Gx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(bn(n,t))return;e.uniform2fv(this.addr,t),xn(n,t)}}function Vx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(bn(n,t))return;e.uniform3fv(this.addr,t),xn(n,t)}}function Hx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(bn(n,t))return;e.uniform4fv(this.addr,t),xn(n,t)}}function Wx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(bn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xn(n,t)}else{if(bn(n,i))return;dp.set(i),e.uniformMatrix2fv(this.addr,!1,dp),xn(n,i)}}function Xx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(bn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xn(n,t)}else{if(bn(n,i))return;up.set(i),e.uniformMatrix3fv(this.addr,!1,up),xn(n,i)}}function qx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(bn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xn(n,t)}else{if(bn(n,i))return;hp.set(i),e.uniformMatrix4fv(this.addr,!1,hp),xn(n,i)}}function Yx(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function $x(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(bn(n,t))return;e.uniform2iv(this.addr,t),xn(n,t)}}function Zx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(bn(n,t))return;e.uniform3iv(this.addr,t),xn(n,t)}}function Jx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(bn(n,t))return;e.uniform4iv(this.addr,t),xn(n,t)}}function Kx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function jx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(bn(n,t))return;e.uniform2uiv(this.addr,t),xn(n,t)}}function Qx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(bn(n,t))return;e.uniform3uiv(this.addr,t),xn(n,t)}}function ev(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(bn(n,t))return;e.uniform4uiv(this.addr,t),xn(n,t)}}function bl(e){if(e.version===0)e.compareFunction=Lh,e.needsUpdate=!0;return e}function tv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=bl(Ip);else r=Pp;n.setTexture2D(t||r,s)}function nv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Np,s)}function iv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=bl(Dp);else r=Up;n.setTextureCube(t||r,s)}function sv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Lp,s)}function rv(e){switch(e){case 5126:return zx;case 35664:return Gx;case 35665:return Vx;case 35666:return Hx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return $x;case 35668:case 35672:return Zx;case 35669:case 35673:return Jx;case 5125:return Kx;case 36294:return jx;case 36295:return Qx;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return sv}}function ov(e,t){e.uniform1fv(this.addr,t)}function av(e,t){let n=zr(t,this.size,2);e.uniform2fv(this.addr,n)}function lv(e,t){let n=zr(t,this.size,3);e.uniform3fv(this.addr,n)}function cv(e,t){let n=zr(t,this.size,4);e.uniform4fv(this.addr,n)}function hv(e,t){let n=zr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function uv(e,t){let n=zr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function dv(e,t){let n=zr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fv(e,t){e.uniform1iv(this.addr,t)}function pv(e,t){e.uniform2iv(this.addr,t)}function mv(e,t){e.uniform3iv(this.addr,t)}function gv(e,t){e.uniform4iv(this.addr,t)}function _v(e,t){e.uniform1uiv(this.addr,t)}function bv(e,t){e.uniform2uiv(this.addr,t)}function xv(e,t){e.uniform3uiv(this.addr,t)}function vv(e,t){e.uniform4uiv(this.addr,t)}function yv(e,t,n){let i=this.cache,s=t.length,r=_l(n,s);if(!bn(i,r))e.uniform1iv(this.addr,r),xn(i,r);let o;if(this.type===e.SAMPLER_2D_SHADOW)o=bl(Ip);else o=Pp;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function Sv(e,t,n){let i=this.cache,s=t.length,r=_l(n,s);if(!bn(i,r))e.uniform1iv(this.addr,r),xn(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Np,r[o])}function wv(e,t,n){let i=this.cache,s=t.length,r=_l(n,s);if(!bn(i,r))e.uniform1iv(this.addr,r),xn(i,r);let o;if(this.type===e.SAMPLER_CUBE_SHADOW)o=bl(Dp);else o=Up;for(let a=0;a!==s;++a)n.setTextureCube(t[a]||o,r[a])}function Mv(e,t,n){let i=this.cache,s=t.length,r=_l(n,s);if(!bn(i,r))e.uniform1iv(this.addr,r),xn(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||Lp,r[o])}function Tv(e){switch(e){case 5126:return ov;case 35664:return av;case 35665:return lv;case 35666:return cv;case 35674:return hv;case 35675:return uv;case 35676:return dv;case 5124:case 35670:return fv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return _v;case 36294:return bv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Mv}}class Op{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rv(t.type)}}class Fp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tv(t.type)}}class Bp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var du=/(\w+)(\])?(\[|\.)?/g;function fp(e,t){e.seq.push(t),e.map[t.id]=t}function Ev(e,t,n){let i=e.name,s=i.length;du.lastIndex=0;while(!0){let r=du.exec(i),o=du.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){fp(n,c===void 0?new Op(a,e,t):new Fp(a,e,t));break}else{let h=n.map[a];if(h===void 0)h=new Bp(a),fp(n,h);n=h}}}class Bo{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);Ev(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function pp(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Av=37297,Rv=0;function Cv(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var mp=new at;function Pv(e){Tt._getMatrix(mp,Tt.workingColorSpace,e);let t=`mat3( ${mp.elements.map((n)=>n.toFixed(4))} )`;switch(Tt.getTransfer(e)){case Ph:return[t,"LinearTransferOETF"];case qt:return[t,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function gp(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Cv(e.getShaderSource(t),a)}else return r}function Iv(e,t){let n=Pv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dv={[kc]:"Linear",[zc]:"Reinhard",[Gc]:"Cineon",[Mo]:"ACESFilmic",[Hc]:"AgX",[Wc]:"Neutral",[Vc]:"Custom"};function Lv(e,t){let n=Dv[t];if(n===void 0)return tt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var pl=new C;function Nv(){Tt.getLuminanceCoefficients(pl);let e=pl.x.toFixed(4),t=pl.y.toFixed(4),n=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Uv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function Ov(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Fv(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;if(r.type===e.FLOAT_MAT2)a=2;if(r.type===e.FLOAT_MAT3)a=3;if(r.type===e.FLOAT_MAT4)a=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Fo(e){return e!==""}function _p(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(e){return e.replace(Bv,kv)}function kv(e,t){let n=_t[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pu(n)}var zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(e){return e.replace(zv,Gv)}function Gv(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var Vv={[So]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function Hv(e){return Vv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wv={[us]:"ENVMAP_MODE_REFRACTION"};function Xv(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Wv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qv={[vf]:"ENVMAP_BLENDING_MULTIPLY",[yf]:"ENVMAP_BLENDING_MIX",[Sf]:"ENVMAP_BLENDING_ADD"};function Yv(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return qv[e.combine]||"ENVMAP_BLENDING_NONE"}function $v(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=Hv(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Xv(n),h=Yv(n),d=Uv(n),p=Ov(r),_=s.createProgram(),x,f,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Fo).join(`
`),x.length>0)x+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Fo).join(`
`),f.length>0)f+=`
`}else x=[vp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),f=[vp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Li?"#define TONE_MAPPING":"",n.toneMapping!==Li?_t.tonemapping_pars_fragment:"",n.toneMapping!==Li?Lv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,Iv("linearToOutputTexel",n.outputColorSpace),Nv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Fo).join(`
`);if(o=pu(o),o=_p(o,n),o=bp(o,n),a=pu(a),a=_p(a,n),a=bp(a,n),o=xp(o),a=xp(a),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",n.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let M=g+x+o,w=g+f+a,y=pp(s,s.VERTEX_SHADER,M),E=pp(s,s.FRAGMENT_SHADER,w);if(s.attachShader(_,y),s.attachShader(_,E),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function T(N){if(e.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(E)||"",O=I.trim(),W=G.trim(),j=U.trim(),F=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,y,E);else{let H=gp(s,y,"vertex"),J=gp(s,E,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+O+`
`+H+`
`+J)}else if(O!=="")tt("WebGLProgram: Program Info Log:",O);else if(W===""||j==="")q=!1;if(q)N.diagnostics={runnable:F,programLog:O,vertexShader:{log:W,prefix:x},fragmentShader:{log:j,prefix:f}}}s.deleteShader(y),s.deleteShader(E),m=new Bo(s,_),S=Fv(s,_)}let m;this.getUniforms=function(){if(m===void 0)T(this);return m};let S;this.getAttributes=function(){if(S===void 0)T(this);return S};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(P===!1)P=s.getProgramParameter(_,Av);return P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Rv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=E,this}var Zv=0;class kp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new zp(e),t.set(e,n);return n}}class zp{constructor(e){this.id=Zv++,this.code=e,this.usedTimes=0}}function Jv(e){return e===Ws||e===ka||e===za}function Kv(e,t,n,i,s,r){let o=new Ha,a=new kp,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){if(l.add(m),m===0)return"uv";return`uv${m}`}function _(m,S,P,N,I,G){let U=N.fog,O=I.geometry,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?N.environment:null,j=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=t.get(m.envMap||W,j),q=d[m.type],H=i.precision;if(m.precision!==null){if(H=i.getMaxPrecision(m.precision),H!==m.precision)tt("WebGLProgram.getParameters:",m.precision,"not supported, using",H,"instead.")}let J=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ie=J!==void 0?J.length:0,be=0;if(O.morphAttributes.position!==void 0)be=1;if(O.morphAttributes.normal!==void 0)be=2;if(O.morphAttributes.color!==void 0)be=3;let Q,le,Ne,ce;if(q){let Ae=Bi[q];Q=Ae.vertexShader,le=Ae.fragmentShader}else{Q=m.vertexShader,le=m.fragmentShader;let Ae=a.getVertexShaderStage(m),yt=a.getFragmentShaderStage(m);a.update(m,Ae,yt),Ne=Ae.id,ce=yt.id}let fe=e.getRenderTarget(),ue=e.state.buffers.depth.getReversed(),je=I.isInstancedMesh===!0,ze=I.isBatchedMesh===!0,Oe=!!m.map,$e=!!m.matcap,te=!!F,ae=te&&F.isPMREMTexture===!0,de=!!m.aoMap,we=!!m.lightMap,Te=!!m.bumpMap&&m.wireframe===!1,He=!!m.normalMap,We=!!m.displacementMap,pt=!!m.emissiveMap,vt=!!m.metalnessMap,Pt=!!m.roughnessMap,L=m.anisotropy>0,mn=m.clearcoat>0,ct=m.diffuseRoughness>0,hn=m.dispersion>0,xe=m.retroreflectivity>0,Ut=m.iridescence>0,Qe=m.sheen>0,rt=m.transmission>0,gn=L&&!!m.anisotropyMap,A=mn&&!!m.clearcoatMap,b=mn&&!!m.clearcoatNormalMap,B=mn&&!!m.clearcoatRoughnessMap,se=ct&&!!m.diffuseRoughnessMap,ne=Ut&&!!m.iridescenceMap,me=Ut&&!!m.iridescenceThicknessMap,ve=Qe&&!!m.sheenColorMap,Y=Qe&&!!m.sheenRoughnessMap,ee=!!m.specularMap,_e=!!m.specularColorMap,Ze=!!m.specularIntensityMap,R=rt&&!!m.transmissionMap,K=rt&&!!m.thicknessMap,ie=!!m.gradientMap,pe=!!m.alphaMap,Ee=m.alphaTest>0,Pe=!!m.alphaHash,Ue=!!m.extensions,ge=Li;if(m.toneMapped){if(fe===null||fe.isXRRenderTarget===!0)ge=e.toneMapping}let ut=ae?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Xe={shaderID:q,shaderType:m.type,shaderName:m.name,vertexShader:Q,fragmentShader:le,defines:m.defines,customVertexShaderID:Ne,customFragmentShaderID:ce,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:H,batching:ze,batchingColor:ze&&I._colorsTexture!==null,instancing:je,instancingColor:je&&I.instanceColor!==null,instancingMorph:je&&I.morphTexture!==null,outputColorSpace:fe===null?e.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Oe,matcap:$e,envMap:te,envMapMode:te&&F.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:de,lightMap:we,bumpMap:Te,normalMap:He,displacementMap:We,emissiveMap:pt,normalMapObjectSpace:He&&m.normalMapType===Lf,normalMapTangentSpace:He&&m.normalMapType===Rh,packedNormalMap:He&&m.normalMapType===Rh&&Jv(m.normalMap.format),metalnessMap:vt,roughnessMap:Pt,anisotropy:L,anisotropyMap:gn,clearcoat:mn,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:ct,diffuseRoughnessMap:se,dispersion:hn,retroreflection:xe,iridescence:Ut,iridescenceMap:ne,iridescenceThicknessMap:me,sheen:Qe,sheenColorMap:ve,sheenRoughnessMap:Y,specularMap:ee,specularColorMap:_e,specularIntensityMap:Ze,transmission:rt,transmissionMap:R,thicknessMap:K,gradientMap:ie,opaque:m.transparent===!1&&m.blending===wo&&m.alphaToCoverage===!1,alphaMap:pe,alphaTest:Ee,alphaHash:Pe,combine:m.combine,mapUv:Oe&&p(m.map.channel),aoMapUv:de&&p(m.aoMap.channel),lightMapUv:we&&p(m.lightMap.channel),bumpMapUv:Te&&p(m.bumpMap.channel),normalMapUv:He&&p(m.normalMap.channel),displacementMapUv:We&&p(m.displacementMap.channel),emissiveMapUv:pt&&p(m.emissiveMap.channel),metalnessMapUv:vt&&p(m.metalnessMap.channel),roughnessMapUv:Pt&&p(m.roughnessMap.channel),anisotropyMapUv:gn&&p(m.anisotropyMap.channel),clearcoatMapUv:A&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:me&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(m.sheenRoughnessMap.channel),specularMapUv:ee&&p(m.specularMap.channel),specularColorMapUv:_e&&p(m.specularColorMap.channel),specularIntensityMapUv:Ze&&p(m.specularIntensityMap.channel),transmissionMapUv:R&&p(m.transmissionMap.channel),thicknessMapUv:K&&p(m.thicknessMap.channel),alphaMapUv:pe&&p(m.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(He||L),vertexNormals:!!O.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Oe||pe),fog:!!U,useFog:m.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||O.attributes.normal===void 0&&He===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:be,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter((Ae)=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:ge,decodeVideoTexture:Oe&&m.map.isVideoTexture===!0&&Tt.getTransfer(m.map.colorSpace)===qt,decodeVideoTextureEmissive:pt&&m.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(m.emissiveMap.colorSpace)===qt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===li,flipSided:m.side===Dn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ue&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&m.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function x(m){let S=[];if(m.shaderID)S.push(m.shaderID);else S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID);if(m.defines!==void 0)for(let P in m.defines)S.push(P),S.push(m.defines[P]);if(m.isRawShaderMaterial===!1)f(S,m),g(S,m);return S.push(m.customProgramCacheKey),S.join()}function f(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function g(m,S){if(o.disableAll(),S.instancing)o.enable(0);if(S.instancingColor)o.enable(1);if(S.instancingMorph)o.enable(2);if(S.matcap)o.enable(3);if(S.envMap)o.enable(4);if(S.normalMapObjectSpace)o.enable(5);if(S.normalMapTangentSpace)o.enable(6);if(S.clearcoat)o.enable(7);if(S.iridescence)o.enable(8);if(S.alphaTest)o.enable(9);if(S.vertexColors)o.enable(10);if(S.vertexAlphas)o.enable(11);if(S.vertexUv1s)o.enable(12);if(S.vertexUv2s)o.enable(13);if(S.vertexUv3s)o.enable(14);if(S.vertexTangents)o.enable(15);if(S.anisotropy)o.enable(16);if(S.alphaHash)o.enable(17);if(S.batching)o.enable(18);if(S.dispersion)o.enable(19);if(S.retroreflection)o.enable(24);if(S.diffuseRoughness)o.enable(25);if(S.batchingColor)o.enable(20);if(S.gradientMap)o.enable(21);if(S.packedNormalMap)o.enable(22);if(S.vertexNormals)o.enable(23);if(m.push(o.mask),o.disableAll(),S.fog)o.enable(0);if(S.useFog)o.enable(1);if(S.flatShading)o.enable(2);if(S.logarithmicDepthBuffer)o.enable(3);if(S.reversedDepthBuffer)o.enable(4);if(S.skinning)o.enable(5);if(S.morphTargets)o.enable(6);if(S.morphNormals)o.enable(7);if(S.morphColors)o.enable(8);if(S.premultipliedAlpha)o.enable(9);if(S.shadowMapEnabled)o.enable(10);if(S.doubleSided)o.enable(11);if(S.flipSided)o.enable(12);if(S.useDepthPacking)o.enable(13);if(S.dithering)o.enable(14);if(S.transmission)o.enable(15);if(S.sheen)o.enable(16);if(S.opaque)o.enable(17);if(S.pointsUvs)o.enable(18);if(S.decodeVideoTexture)o.enable(19);if(S.decodeVideoTextureEmissive)o.enable(20);if(S.alphaToCoverage)o.enable(21);if(S.numLightProbeGrids>0)o.enable(22);if(S.hasPositionAttribute)o.enable(23);m.push(o.mask)}function M(m){let S=d[m.type],P;if(S){let N=Bi[S];P=Kf.clone(N.uniforms)}else P=m.uniforms;return P}function w(m,S){let P=u.get(S);if(P!==void 0)++P.usedTimes;else P=new $v(e,S,m,s),c.push(P),u.set(S,P);return P}function y(m){if(--m.usedTimes===0){let S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function T(){a.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:M,acquireProgram:w,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:T}}function jv(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Qv(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function yp(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Sp(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(d){let p=0;if(d.isInstancedMesh)p+=2;if(d.isSkinnedMesh)p+=1;return p}function a(d,p,_,x,f,g){let M=e[t];if(M===void 0)M={id:d.id,object:d,geometry:p,material:_,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:f,group:g},e[t]=M;else M.id=d.id,M.object=d,M.geometry=p,M.material=_,M.materialVariant=o(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=f,M.group=g;return t++,M}function l(d,p,_,x,f,g,M){if(M.reversedDepth===!0)f=-f;let w=a(d,p,_,x,f,g);if(_.transmission>0)i.push(w);else if(_.transparent===!0)s.push(w);else n.push(w)}function c(d,p,_,x,f,g){let M=a(d,p,_,x,f,g);if(_.transmission>0)i.unshift(M);else if(_.transparent===!0)s.unshift(M);else n.unshift(M)}function u(d,p){if(n.length>1)n.sort(d||Qv);if(i.length>1)i.sort(p||yp);if(s.length>1)s.sort(p||yp)}function h(){for(let d=t,p=e.length;d<p;d++){let _=e[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function ey(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new Sp,e.set(i,[o]);else if(s>=r.length)o=new Sp,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function ty(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new C,color:new gt};break;case"SpotLight":n={position:new C,direction:new C,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new C,color:new gt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new C,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":n={color:new gt,position:new C,halfWidth:new C,halfHeight:new C};break}return e[t.id]=n,n}}}function ny(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var iy=0;function sy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function ry(e){let t=new ty,n=ny(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new kt,o=new kt;function a(c){let u=0,h=0,d=0,p=0,_=0,x=0,f=0,g=0,M=0,w=0,y=0,E=0,T=0,m=0,S=0,P=0;c.sort(sy);for(let I=0,G=c.length;I<G;I++){let U=c[I],{color:O,intensity:W,distance:j}=U,F=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===Ws)F=U.shadow.map.texture;else F=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)u+=O.r*W,h+=O.g*W,d+=O.b*W;else if(U.isSunLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,J=n.get(U);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[_]=J,i.sunShadowMap[_]=F;let Ie=H.getViewportCount();for(let be=0;be<Ie;be++)i.sunShadowMatrix[x+be]=H.getMatrix(be),i.sunShadowCascade[x+be]=H._cascadeData[be];x+=Ie,_++}i.sun[p]=q,p++}else if(U.isDirectionalLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,J=n.get(U);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,i.directionalShadow[f]=J,i.directionalShadowMap[f]=F,i.directionalShadowMatrix[f]=U.shadow.matrix,E++}i.directional[f]=q,f++}else if(U.isSpotLight){let q=t.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(O).multiplyScalar(W),q.distance=j,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,i.spot[M]=q;let H=U.shadow;if(U.map){if(i.spotLightMap[S]=U.map,S++,H.updateMatrices(U),U.castShadow)P++}if(i.spotLightMatrix[M]=H.matrix,U.castShadow){let J=n.get(U);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,i.spotShadow[M]=J,i.spotShadowMap[M]=F,m++}M++}else if(U.isRectAreaLight){let q=t.get(U);q.color.copy(O).multiplyScalar(W),q.halfWidth.set(U.width*0.5,0,0),q.halfHeight.set(0,U.height*0.5,0),i.rectArea[w]=q,w++}else if(U.isPointLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),q.distance=U.distance,q.decay=U.decay,U.castShadow){let H=U.shadow,J=n.get(U);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,J.shadowCameraNear=H.camera.near,J.shadowCameraFar=H.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=U.shadow.matrix,T++}i.point[g]=q,g++}else if(U.isHemisphereLight){let q=t.get(U);q.skyColor.copy(U.color).multiplyScalar(W),q.groundColor.copy(U.groundColor).multiplyScalar(W),i.hemi[y]=q,y++}}if(w>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2;else i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let N=i.hash;if(N.sunLength!==p||N.directionalLength!==f||N.pointLength!==g||N.spotLength!==M||N.rectAreaLength!==w||N.hemiLength!==y||N.numSunShadows!==_||N.numDirectionalShadows!==E||N.numPointShadows!==T||N.numSpotShadows!==m||N.numSpotMaps!==S)i.sun.length=p,i.directional.length=f,i.spot.length=M,i.rectArea.length=w,i.point.length=g,i.hemi.length=y,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,N.sunLength=p,N.directionalLength=f,N.pointLength=g,N.spotLength=M,N.rectAreaLength=w,N.hemiLength=y,N.numSunShadows=_,N.numDirectionalShadows=E,N.numPointShadows=T,N.numSpotShadows=m,N.numSpotMaps=S,i.version=iy++}function l(c,u){let h=0,d=0,p=0,_=0,x=0,f=0,g=u.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let y=c[M];if(y.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(y.isSpotLight){let E=i.spot[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),_++}else if(y.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(y.width*0.5,0,0),E.halfHeight.set(0,y.height*0.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let E=i.hemi[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),f++}}}return{setup:a,setupView:l,state:i}}function wp(e){let t=new ry(e),n=[],i=[],s=[];function r(h){u.camera=h,n.length=0,i.length=0,s.length=0}function o(h){if(h.isLightProbeGrid)s.push(h);else n.push(h)}function a(h){i.push(h)}function l(){t.setup(n),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(n,h)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function oy(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;if(o===void 0)a=new wp(e),t.set(s,[a]);else if(r>=o.length)a=new wp(e),o.push(a);else a=o[r];return a}function i(){t=new WeakMap}return{get:n,dispose:i}}var ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`,cy=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],hy=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Mp=new kt,Oo=new C,fu=new C;function uy(e,t,n){let i=new Bs,s=new he,r=new he,o=new Kt,a=new Jh,l=new Kh,c={},u=n.maxTextureSize,h={[Dr]:Dn,[Dn]:Dr,[li]:li},d=new ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:ay,fragmentShader:ly}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let _=new Xn;_.setAttribute("position",new Ii(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let x=new on(_,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let g=this.type;this.render=function(T,m,S){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(T.length===0)return;if(this.type===Da)tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=So;let P=e.getRenderTarget(),N=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),G=e.state;if(G.setBlending(zs),G.buffers.depth.getReversed()===!0)G.buffers.color.setClear(0,0,0,0);else G.buffers.color.setClear(1,1,1,1);G.buffers.depth.setTest(!0),G.setScissorTest(!1);let U=g!==this.type;if(U)m.traverse(function(O){if(O.material)if(Array.isArray(O.material))O.material.forEach((W)=>W.needsUpdate=!0);else O.material.needsUpdate=!0});for(let O=0,W=T.length;O<W;O++){let j=T[O],F=j.shadow;if(F===void 0){tt("WebGLShadowMap:",j,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let q=F.getFrameExtents();if(s.multiply(q),r.copy(F.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/q.x),s.x=r.x*q.x,F.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/q.y),s.y=r.y*q.y,F.mapSize.y=r.y}let H=e.state.buffers.depth.getReversed();if(F.camera._reversedDepth=H,F.map===null||U===!0){if(F.map!==null){if(F.map.depthTexture!==null)F.map.depthTexture.dispose(),F.map.depthTexture=null;F.map.dispose()}if(this.type===Ir){if(j.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new hi(s.x,s.y,{format:Ws,type:Ui,minFilter:ci,magFilter:ci,generateMipmaps:!1}),F.map.texture.name=j.name+".shadowMap",F.map.depthTexture=new ps(s.x,s.y,Ni),F.map.depthTexture.name=j.name+".shadowMapDepth",F.map.depthTexture.format=Hs,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=jn,F.map.depthTexture.magFilter=jn}else{if(j.isPointLight)F.map=new gl(s.x),F.map.depthTexture=new Ka(s.x,ds);else F.map=new hi(s.x,s.y),F.map.depthTexture=new ps(s.x,s.y,ds);if(F.map.depthTexture.name=j.name+".shadowMap",F.map.depthTexture.format=Hs,this.type===So)F.map.depthTexture.compareFunction=H?Dh:Ih,F.map.depthTexture.minFilter=ci,F.map.depthTexture.magFilter=ci;else F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=jn,F.map.depthTexture.magFilter=jn}F.camera.updateProjectionMatrix()}if(F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y))F.map.setSize(s.x,s.y);let J=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();if(j.isPointLight!==!0)F.updateMatrices(j,S);let Ie=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let be=0;be<J;be++){let Q=F.getCamera(be);if(j.isPointLight){let{camera:le,matrix:Ne}=F,ce=j.distance||le.far;if(ce!==le.far)le.far=ce,le.updateProjectionMatrix();Oo.setFromMatrixPosition(j.matrixWorld),le.position.copy(Oo),fu.copy(le.position),fu.add(cy[be]),le.up.copy(hy[be]),le.lookAt(fu),le.updateMatrixWorld(),Ne.makeTranslation(-Oo.x,-Oo.y,-Oo.z),Mp.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Mp,le.coordinateSystem,le.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)e.setRenderTarget(F.map,be),e.clear();else{if(be===0)e.setRenderTarget(F.map),e.clear();let le=F.getViewport(be);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),G.viewport(o)}i=F.getFrustum(be),y(m,S,Q,j,Ie,this.type)}if(F.isPointLightShadow!==!0&&this.type===Ir)M(F,S);F.needsUpdate=!1}g=this.type,f.needsUpdate=!1,e.setRenderTarget(P,N,I)};function M(T,m){let S=t.update(x);if(d.defines.VSM_SAMPLES!==T.blurSamples)d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new hi(s.x,s.y,{format:Ws,type:Ui});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(m,null,S,d,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(m,null,S,p,x,null)}function w(T,m,S,P){let N=null,I=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)N=I;else if(N=S.isPointLight===!0?l:a,e.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let G=N.uuid,U=m.uuid,O=c[G];if(O===void 0)O={},c[G]=O;let W=O[U];if(W===void 0)W=N.clone(),O[U]=W,m.addEventListener("dispose",E);N=W}if(N.visible=m.visible,N.wireframe=m.wireframe,P===Ir)N.side=m.shadowSide!==null?m.shadowSide:m.side;else N.side=m.shadowSide!==null?m.shadowSide:h[m.side];if(N.alphaMap=m.alphaMap,N.alphaTest=m.alphaToCoverage===!0?0.5:m.alphaTest,N.map=m.map,N.clipShadows=m.clipShadows,N.clippingPlanes=m.clippingPlanes,N.clipIntersection=m.clipIntersection,N.displacementMap=m.displacementMap,N.displacementScale=m.displacementScale,N.displacementBias=m.displacementBias,N.wireframeLinewidth=m.wireframeLinewidth,N.linewidth=m.linewidth,S.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let G=e.properties.get(N);G.light=S}return N}function y(T,m,S,P,N,I){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&I===Ir)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let O=t.update(T),W=T.material;if(Array.isArray(W)){let j=O.groups;for(let F=0,q=j.length;F<q;F++){let H=j[F],J=W[H.materialIndex];if(J&&J.visible){let Ie=w(T,J,P,I);T.onBeforeShadow(e,T,m,S,O,Ie,H),e.renderBufferDirect(S,null,O,Ie,T,H),T.onAfterShadow(e,T,m,S,O,Ie,H)}}}else if(W.visible){let j=w(T,W,P,I);T.onBeforeShadow(e,T,m,S,O,j,null),e.renderBufferDirect(S,null,O,j,T,null),T.onAfterShadow(e,T,m,S,O,j,null)}}}let U=T.children;for(let O=0,W=U.length;O<W;O++)y(U[O],m,S,P,N,I)}function E(T){T.target.removeEventListener("dispose",E);for(let S in c){let P=c[S],N=T.target.uuid;if(N in P)P[N].dispose(),delete P[N]}}}function dy(e,t){function n(){let R=!1,K=new Kt,ie=null,pe=new Kt(0,0,0,0);return{setMask:function(Ee){if(ie!==Ee&&!R)e.colorMask(Ee,Ee,Ee,Ee),ie=Ee},setLocked:function(Ee){R=Ee},setClear:function(Ee,Pe,Ue,ge,ut){if(ut===!0)Ee*=ge,Pe*=ge,Ue*=ge;if(K.set(Ee,Pe,Ue,ge),pe.equals(K)===!1)e.clearColor(Ee,Pe,Ue,ge),pe.copy(K)},reset:function(){R=!1,ie=null,pe.set(-1,0,0,0)}}}function i(){let R=!1,K=!1,ie=null,pe=null,Ee=null;return{setReversed:function(Pe){if(K!==Pe){let Ue=t.get("EXT_clip_control");if(Pe)Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT);else Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);K=Pe;let ge=Ee;Ee=null,this.setClear(ge)}},getReversed:function(){return K},setTest:function(Pe){if(Pe)ue(e.DEPTH_TEST);else je(e.DEPTH_TEST)},setMask:function(Pe){if(ie!==Pe&&!R)e.depthMask(Pe),ie=Pe},setFunc:function(Pe){if(K)Pe=Vf[Pe];if(pe!==Pe){switch(Pe){case ff:e.depthFunc(e.NEVER);break;case pf:e.depthFunc(e.ALWAYS);break;case mf:e.depthFunc(e.LESS);break;case Bc:e.depthFunc(e.LEQUAL);break;case gf:e.depthFunc(e.EQUAL);break;case _f:e.depthFunc(e.GEQUAL);break;case bf:e.depthFunc(e.GREATER);break;case xf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pe=Pe}},setLocked:function(Pe){R=Pe},setClear:function(Pe){if(Ee!==Pe){if(Ee=Pe,K)Pe=1-Pe;e.clearDepth(Pe)}},reset:function(){R=!1,ie=null,pe=null,Ee=null,K=!1}}}function s(){let R=!1,K=null,ie=null,pe=null,Ee=null,Pe=null,Ue=null,ge=null,ut=null;return{setTest:function(Xe){if(!R)if(Xe)ue(e.STENCIL_TEST);else je(e.STENCIL_TEST)},setMask:function(Xe){if(K!==Xe&&!R)e.stencilMask(Xe),K=Xe},setFunc:function(Xe,Ae,yt){if(ie!==Xe||pe!==Ae||Ee!==yt)e.stencilFunc(Xe,Ae,yt),ie=Xe,pe=Ae,Ee=yt},setOp:function(Xe,Ae,yt){if(Pe!==Xe||Ue!==Ae||ge!==yt)e.stencilOp(Xe,Ae,yt),Pe=Xe,Ue=Ae,ge=yt},setLocked:function(Xe){R=Xe},setClear:function(Xe){if(ut!==Xe)e.clearStencil(Xe),ut=Xe},reset:function(){R=!1,K=null,ie=null,pe=null,Ee=null,Pe=null,Ue=null,ge=null,ut=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,u={},h={},d={},p=new WeakMap,_=[],x=null,f=!1,g=null,M=null,w=null,y=null,E=null,T=null,m=null,S=new gt(0,0,0),P=0,N=!1,I=null,G=null,U=null,O=null,W=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,q=0,H=e.getParameter(e.VERSION);if(H.indexOf("WebGL")!==-1)q=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=q>=1;else if(H.indexOf("OpenGL ES")!==-1)q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=q>=2;let J=null,Ie={},be=e.getParameter(e.SCISSOR_BOX),Q=e.getParameter(e.VIEWPORT),le=new Kt().fromArray(be),Ne=new Kt().fromArray(Q);function ce(R,K,ie,pe){let Ee=new Uint8Array(4),Pe=e.createTexture();e.bindTexture(R,Pe),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ue=0;Ue<ie;Ue++)if(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texImage3D(K,0,e.RGBA,1,1,pe,0,e.RGBA,e.UNSIGNED_BYTE,Ee);else e.texImage2D(K+Ue,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ee);return Pe}let fe={};fe[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),fe[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),fe[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(e.DEPTH_TEST),o.setFunc(Bc),He(!1),We(Nc),ue(e.CULL_FACE),we(zs);function ue(R){if(u[R]!==!0)e.enable(R),u[R]=!0}function je(R){if(u[R]!==!1)e.disable(R),u[R]=!1}function ze(R,K){if(R===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===K&&d[e.READ_FRAMEBUFFER]===K)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,K),d[e.DRAW_FRAMEBUFFER]=K,d[e.READ_FRAMEBUFFER]=K,!0}if(d[R]===K)return!1;return e.bindFramebuffer(R,K),d[R]=K,!0}function Oe(R){if(R===e.FRAMEBUFFER)R=e.DRAW_FRAMEBUFFER;return d[R]||null}function $e(R,K){let ie=_,pe=!1;if(R){if(ie=p.get(K),ie===void 0)ie=[],p.set(K,ie);let Ee=R.textures;if(ie.length!==Ee.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let Pe=0,Ue=Ee.length;Pe<Ue;Pe++)ie[Pe]=e.COLOR_ATTACHMENT0+Pe;ie.length=Ee.length,pe=!0}}else if(ie[0]!==e.BACK)ie[0]=e.BACK,pe=!0;if(pe)e.drawBuffers(ie)}function te(R){if(x!==R)return e.useProgram(R),x=R,!0;return!1}let ae={[Lr]:e.FUNC_ADD,[Yd]:e.FUNC_SUBTRACT,[$d]:e.FUNC_REVERSE_SUBTRACT};ae[Zd]=e.MIN,ae[Jd]=e.MAX;let de={[Kd]:e.ZERO,[jd]:e.ONE,[Qd]:e.SRC_COLOR,[tf]:e.SRC_ALPHA,[lf]:e.SRC_ALPHA_SATURATE,[of]:e.DST_COLOR,[sf]:e.DST_ALPHA,[ef]:e.ONE_MINUS_SRC_COLOR,[nf]:e.ONE_MINUS_SRC_ALPHA,[af]:e.ONE_MINUS_DST_COLOR,[rf]:e.ONE_MINUS_DST_ALPHA,[cf]:e.CONSTANT_COLOR,[hf]:e.ONE_MINUS_CONSTANT_COLOR,[uf]:e.CONSTANT_ALPHA,[df]:e.ONE_MINUS_CONSTANT_ALPHA};function we(R,K,ie,pe,Ee,Pe,Ue,ge,ut,Xe){if(R===zs){if(f===!0)je(e.BLEND),f=!1;return}if(f===!1)ue(e.BLEND),f=!0;if(R!==qd){if(R!==g||Xe!==N){if(M!==Lr||E!==Lr)e.blendEquation(e.FUNC_ADD),M=Lr,E=Lr;if(Xe)switch(R){case wo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Uc:e.blendFunc(e.ONE,e.ONE);break;case Oc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Fc:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:et("WebGLState: Invalid blending: ",R);break}else switch(R){case wo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Uc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Oc:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",R);break}w=null,y=null,T=null,m=null,S.set(0,0,0),P=0,g=R,N=Xe}return}if(Ee=Ee||K,Pe=Pe||ie,Ue=Ue||pe,K!==M||Ee!==E)e.blendEquationSeparate(ae[K],ae[Ee]),M=K,E=Ee;if(ie!==w||pe!==y||Pe!==T||Ue!==m)e.blendFuncSeparate(de[ie],de[pe],de[Pe],de[Ue]),w=ie,y=pe,T=Pe,m=Ue;if(ge.equals(S)===!1||ut!==P)e.blendColor(ge.r,ge.g,ge.b,ut),S.copy(ge),P=ut;g=R,N=!1}function Te(R,K){R.side===li?je(e.CULL_FACE):ue(e.CULL_FACE);let ie=R.side===Dn;if(K)ie=!ie;He(ie),R.blending===wo&&R.transparent===!1?we(zs):we(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let pe=R.stencilWrite;if(a.setTest(pe),pe)a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);vt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):je(e.SAMPLE_ALPHA_TO_COVERAGE)}function He(R){if(I!==R){if(R)e.frontFace(e.CW);else e.frontFace(e.CCW);I=R}}function We(R){if(R!==Wd){if(ue(e.CULL_FACE),R!==G)if(R===Nc)e.cullFace(e.BACK);else if(R===Xd)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else je(e.CULL_FACE);G=R}function pt(R){if(R!==U){if(F)e.lineWidth(R);U=R}}function vt(R,K,ie){if(R){if(ue(e.POLYGON_OFFSET_FILL),O!==K||W!==ie){if(O=K,W=ie,o.getReversed())K=-K,ie=-ie;e.polygonOffset(K,ie)}}else je(e.POLYGON_OFFSET_FILL)}function Pt(R){if(R)ue(e.SCISSOR_TEST);else je(e.SCISSOR_TEST)}function L(R){if(R===void 0)R=e.TEXTURE0+j-1;if(J!==R)e.activeTexture(R),J=R}function mn(R,K,ie){if(ie===void 0)if(J===null)ie=e.TEXTURE0+j-1;else ie=J;let pe=Ie[ie];if(pe===void 0)pe={type:void 0,texture:void 0},Ie[ie]=pe;if(pe.type!==R||pe.texture!==K){if(J!==ie)e.activeTexture(ie),J=ie;e.bindTexture(R,K||fe[R]),pe.type=R,pe.texture=K}}function ct(){let R=Ie[J];if(R!==void 0&&R.type!==void 0)e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function hn(){try{e.compressedTexImage2D(...arguments)}catch(R){et("WebGLState:",R)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(R){et("WebGLState:",R)}}function Ut(){try{e.texSubImage2D(...arguments)}catch(R){et("WebGLState:",R)}}function Qe(){try{e.texSubImage3D(...arguments)}catch(R){et("WebGLState:",R)}}function rt(){try{e.compressedTexSubImage2D(...arguments)}catch(R){et("WebGLState:",R)}}function gn(){try{e.compressedTexSubImage3D(...arguments)}catch(R){et("WebGLState:",R)}}function A(){try{e.texStorage2D(...arguments)}catch(R){et("WebGLState:",R)}}function b(){try{e.texStorage3D(...arguments)}catch(R){et("WebGLState:",R)}}function B(){try{e.texImage2D(...arguments)}catch(R){et("WebGLState:",R)}}function se(){try{e.texImage3D(...arguments)}catch(R){et("WebGLState:",R)}}function ne(R){if(h[R]!==void 0)return h[R];else return e.getParameter(R)}function me(R,K){if(h[R]!==K)e.pixelStorei(R,K),h[R]=K}function ve(R){if(le.equals(R)===!1)e.scissor(R.x,R.y,R.z,R.w),le.copy(R)}function Y(R){if(Ne.equals(R)===!1)e.viewport(R.x,R.y,R.z,R.w),Ne.copy(R)}function ee(R,K){let ie=c.get(K);if(ie===void 0)ie=new WeakMap,c.set(K,ie);let pe=ie.get(R);if(pe===void 0)pe=e.getUniformBlockIndex(K,R.name),e.uniformBlockBinding(K,pe,pe),ie.set(R,pe)}function _e(R,K,ie){let Ee=c.get(K).get(R);if(l[Ee]!==ie)e.bindBufferBase(e.UNIFORM_BUFFER,Ee,ie),l[Ee]=ie}function Ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},h={},J=null,Ie={},d={},l={},p=new WeakMap,_=[],x=null,f=!1,g=null,M=null,w=null,y=null,E=null,T=null,m=null,S=new gt(0,0,0),P=0,N=!1,I=null,G=null,U=null,O=null,W=null,le.set(0,0,e.canvas.width,e.canvas.height),Ne.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:je,bindFramebuffer:ze,getBoundFramebuffer:Oe,drawBuffers:$e,useProgram:te,setBlending:we,setMaterial:Te,setFlipSided:He,setCullFace:We,setLineWidth:pt,setPolygonOffset:vt,setScissorTest:Pt,activeTexture:L,bindTexture:mn,unbindTexture:ct,compressedTexImage2D:hn,compressedTexImage3D:xe,texImage2D:B,texImage3D:se,pixelStorei:me,getParameter:ne,updateUBOMapping:ee,uniformBlockBinding:_e,texStorage2D:A,texStorage3D:b,texSubImage2D:Ut,texSubImage3D:Qe,compressedTexSubImage2D:rt,compressedTexSubImage3D:gn,scissor:ve,viewport:Y,reset:Ze}}function fy(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,u=new WeakMap,h=new Set,d,p=new WeakMap,_=new Set,x=new FinalizationRegistry((A)=>_.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function g(A,b){return f?new OffscreenCanvas(A,b):_o("canvas")}function M(A,b,B){let se=1,ne=gn(A);if(ne.width>B||ne.height>B)se=B/Math.max(ne.width,ne.height);if(se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let me=Math.floor(se*ne.width),ve=Math.floor(se*ne.height);if(d===void 0)d=g(me,ve);let Y=b?g(me,ve):d;return Y.width=me,Y.height=ve,Y.getContext("2d").drawImage(A,0,0,me,ve),tt("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+me+"x"+ve+")."),Y}else{if("data"in A)tt("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+").");return A}return A}function w(A){if(A.type===Ni&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function y(A){e.generateMipmap(A)}function E(A){if(A.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function T(A,b,B,se,ne,me=!1){if(A!==null){if(e[A]!==void 0)return e[A];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ve;if(se){if(ve=t.get("EXT_texture_norm16"),!ve)tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Y=b;if(b===e.RED){if(B===e.FLOAT)Y=e.R32F;if(B===e.HALF_FLOAT)Y=e.R16F;if(B===e.UNSIGNED_BYTE)Y=e.R8;if(B===e.UNSIGNED_SHORT&&ve)Y=ve.R16_EXT;if(B===e.SHORT&&ve)Y=ve.R16_SNORM_EXT}if(b===e.RED_INTEGER){if(B===e.UNSIGNED_BYTE)Y=e.R8UI;if(B===e.UNSIGNED_SHORT)Y=e.R16UI;if(B===e.UNSIGNED_INT)Y=e.R32UI;if(B===e.BYTE)Y=e.R8I;if(B===e.SHORT)Y=e.R16I;if(B===e.INT)Y=e.R32I}if(b===e.RG){if(B===e.FLOAT)Y=e.RG32F;if(B===e.HALF_FLOAT)Y=e.RG16F;if(B===e.UNSIGNED_BYTE)Y=e.RG8;if(B===e.UNSIGNED_SHORT&&ve)Y=ve.RG16_EXT;if(B===e.SHORT&&ve)Y=ve.RG16_SNORM_EXT}if(b===e.RG_INTEGER){if(B===e.UNSIGNED_BYTE)Y=e.RG8UI;if(B===e.UNSIGNED_SHORT)Y=e.RG16UI;if(B===e.UNSIGNED_INT)Y=e.RG32UI;if(B===e.BYTE)Y=e.RG8I;if(B===e.SHORT)Y=e.RG16I;if(B===e.INT)Y=e.RG32I}if(b===e.RGB_INTEGER){if(B===e.UNSIGNED_BYTE)Y=e.RGB8UI;if(B===e.UNSIGNED_SHORT)Y=e.RGB16UI;if(B===e.UNSIGNED_INT)Y=e.RGB32UI;if(B===e.BYTE)Y=e.RGB8I;if(B===e.SHORT)Y=e.RGB16I;if(B===e.INT)Y=e.RGB32I}if(b===e.RGBA_INTEGER){if(B===e.UNSIGNED_BYTE)Y=e.RGBA8UI;if(B===e.UNSIGNED_SHORT)Y=e.RGBA16UI;if(B===e.UNSIGNED_INT)Y=e.RGBA32UI;if(B===e.BYTE)Y=e.RGBA8I;if(B===e.SHORT)Y=e.RGBA16I;if(B===e.INT)Y=e.RGBA32I}if(b===e.RGB){if(B===e.UNSIGNED_SHORT&&ve)Y=ve.RGB16_EXT;if(B===e.SHORT&&ve)Y=ve.RGB16_SNORM_EXT;if(B===e.UNSIGNED_INT_5_9_9_9_REV)Y=e.RGB9_E5;if(B===e.UNSIGNED_INT_10F_11F_11F_REV)Y=e.R11F_G11F_B10F}if(b===e.RGBA){let ee=me?Ph:Tt.getTransfer(ne);if(B===e.FLOAT)Y=e.RGBA32F;if(B===e.HALF_FLOAT)Y=e.RGBA16F;if(B===e.UNSIGNED_BYTE)Y=ee===qt?e.SRGB8_ALPHA8:e.RGBA8;if(B===e.UNSIGNED_SHORT&&ve)Y=ve.RGBA16_EXT;if(B===e.SHORT&&ve)Y=ve.RGBA16_SNORM_EXT;if(B===e.UNSIGNED_SHORT_4_4_4_4)Y=e.RGBA4;if(B===e.UNSIGNED_SHORT_5_5_5_1)Y=e.RGB5_A1}if(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)t.get("EXT_color_buffer_float");return Y}function m(A,b){let B;if(A){if(b===null||b===ds||b===Vs)B=e.DEPTH24_STENCIL8;else if(b===Ni)B=e.DEPTH32F_STENCIL8;else if(b===Ao)B=e.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===ds||b===Vs)B=e.DEPTH_COMPONENT24;else if(b===Ni)B=e.DEPTH_COMPONENT32F;else if(b===Ao)B=e.DEPTH_COMPONENT16;return B}function S(A,b){if(w(A)===!0||A.isFramebufferTexture&&A.minFilter!==jn&&A.minFilter!==ci)return Math.log2(Math.max(b.width,b.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return b.mipmaps.length;else return 1}function P(A){let b=new WeakRef(A);i.get(A).__ref=b,_.add(b),x.register(A,b,b)}function N(A){let b=i.get(A).__ref;if(b===void 0)return;_.delete(b),x.unregister(b)}function I(A){U(A.target)}function G(A){O(A.target)}function U(A){if(A.removeEventListener("dispose",I),N(A),j(A),A.isVideoTexture)u.delete(A);if(A.isHTMLTexture)h.delete(A)}function O(A){A.removeEventListener("dispose",G),N(A),q(A)}function W(){for(let A of _){let b=A.deref();if(b===void 0)continue;if(b.isRenderTarget===!0)O(b);else U(b)}_.clear(),h.clear()}function j(A){let b=i.get(A);if(b.__webglInit===void 0)return;let B=A.source,se=p.get(B);if(se){let ne=se[b.__cacheKey];if(ne.usedTimes--,ne.usedTimes===0)F(A);if(Object.keys(se).length===0)p.delete(B)}i.remove(A)}function F(A){let b=i.get(A);e.deleteTexture(b.__webglTexture);let B=A.source,se=p.get(B);delete se[b.__cacheKey],o.memory.textures--}function q(A){let b=i.get(A);if(b.__depthDisposeCallback)b.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A)U(B);if(A.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let me=0;me<b.__webglFramebuffer[ne].length;me++)e.deleteFramebuffer(b.__webglFramebuffer[ne][me]);else e.deleteFramebuffer(b.__webglFramebuffer[ne]);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)e.deleteFramebuffer(b.__webglFramebuffer[ne]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)e.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)if(b.__webglColorRenderbuffer[ne])e.deleteRenderbuffer(b.__webglColorRenderbuffer[ne])}if(b.__webglDepthRenderbuffer)e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let se=A.textures;for(let ne=0,me=se.length;ne<me;ne++){let ve=i.get(se[ne]);if(ve.__webglTexture)e.deleteTexture(ve.__webglTexture),o.memory.textures--;i.remove(se[ne])}i.remove(A)}let H=0;function J(){H=0}function Ie(){return H}function be(A){H=A}function Q(){let A=H;if(A>=s.maxTextures)tt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return H+=1,A}function le(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function Ne(A,b){let B=i.get(A);if(A.isVideoTexture)Qe(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let se=A.image;if(se===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(B,A,b);return}}else if(A.isExternalTexture)B.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+b)}function ce(A,b){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){we(B,A,b);return}else if(A.isExternalTexture)B.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+b)}function fe(A,b){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){we(B,A,b);return}n.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+b)}function ue(A,b){let B=i.get(A);if(A.version>0&&B.__version!==A.version){Te(B,A,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+b)}let je={[wf]:e.REPEAT,[La]:e.CLAMP_TO_EDGE,[Mf]:e.MIRRORED_REPEAT},ze={[jn]:e.NEAREST,[Na]:e.NEAREST_MIPMAP_NEAREST,[Xc]:e.NEAREST_MIPMAP_LINEAR,[ci]:e.LINEAR,[Tf]:e.LINEAR_MIPMAP_NEAREST,[Nr]:e.LINEAR_MIPMAP_LINEAR},Oe={[Nf]:e.NEVER,[Lh]:e.ALWAYS,[Uf]:e.LESS,[Ih]:e.LEQUAL,[Of]:e.EQUAL,[Dh]:e.GEQUAL,[Ff]:e.GREATER,[Bf]:e.NOTEQUAL};function $e(A,b){let{magFilter:B,minFilter:se}=b;if(b.type===Ni&&b.format!==Hs&&b.format!==Qi&&t.has("OES_texture_float_linear")===!1){if(B!==jn||se!==jn&&se!==Na)Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");B=jn,se=se!==jn&&se!==ci&&b.mipmaps.length>0?Na:jn}if(e.texParameteri(A,e.TEXTURE_WRAP_S,je[b.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,je[b.wrapT]),A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)e.texParameteri(A,e.TEXTURE_WRAP_R,je[b.wrapR]);if(e.texParameteri(A,e.TEXTURE_MAG_FILTER,ze[B]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,ze[se]),b.compareFunction)e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,Oe[b.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===jn)return;if(b.minFilter!==Xc&&b.minFilter!==Nr)return;if(b.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let ne=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function te(A,b){let B=!1;if(A.__webglInit===void 0)A.__webglInit=!0,b.addEventListener("dispose",I),P(b);let se=b.source,ne=p.get(se);if(ne===void 0)ne={},p.set(se,ne);let me=le(b);if(me!==A.__cacheKey){if(ne[me]===void 0)ne[me]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,B=!0;ne[me].usedTimes++;let ve=ne[A.__cacheKey];if(ve!==void 0){if(ne[A.__cacheKey].usedTimes--,ve.usedTimes===0)F(b)}A.__cacheKey=me,A.__webglTexture=ne[me].texture}return B}function ae(A,b,B){return Math.floor(Math.floor(A/B)/b)}function de(A,b,B,se){let me=A.updateRanges;if(me.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,B,se,b.data);else{me.sort((Ze,R)=>Ze.start-R.start);let ve=0;for(let Ze=1;Ze<me.length;Ze++){let R=me[ve],K=me[Ze],ie=R.start+R.count,pe=ae(K.start,b.width,4),Ee=ae(R.start,b.width,4);if(K.start<=ie+1&&pe===Ee&&ae(K.start+K.count-1,b.width,4)===pe)R.count=Math.max(R.count,K.start+K.count-R.start);else++ve,me[ve]=K}me.length=ve+1;let Y=n.getParameter(e.UNPACK_ROW_LENGTH),ee=n.getParameter(e.UNPACK_SKIP_PIXELS),_e=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let Ze=0,R=me.length;Ze<R;Ze++){let K=me[Ze],ie=Math.floor(K.start/4),pe=Math.ceil(K.count/4),Ee=ie%b.width,Pe=Math.floor(ie/b.width),Ue=pe,ge=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(e.UNPACK_SKIP_ROWS,Pe),n.texSubImage2D(e.TEXTURE_2D,0,Ee,Pe,Ue,1,B,se,b.data)}A.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Y),n.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(e.UNPACK_SKIP_ROWS,_e)}}function we(A,b,B){let se=e.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)se=e.TEXTURE_2D_ARRAY;if(b.isData3DTexture)se=e.TEXTURE_3D;let ne=te(A,b),me=b.source;n.bindTexture(se,A.__webglTexture,e.TEXTURE0+B);let ve=i.get(me);if(me.version!==ve.__version||ne===!0){if(n.activeTexture(e.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ge=Tt.getPrimaries(Tt.workingColorSpace),ut=b.colorSpace===Xs?null:Tt.getPrimaries(b.colorSpace),Xe=b.colorSpace===Xs||ge===ut?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=M(b.image,!1,s.maxTextureSize);ee=rt(b,ee);let _e=r.convert(b.format,b.colorSpace),Ze=r.convert(b.type),R=T(b.internalFormat,_e,Ze,b.normalized,b.colorSpace,b.isVideoTexture);$e(se,b);let K,ie=b.mipmaps,pe=b.isVideoTexture!==!0,Ee=ve.__version===void 0||ne===!0,Pe=me.dataReady,Ue=S(b,ee);if(b.isDepthTexture){if(R=m(b.format===Qi,b.type),Ee)if(pe)n.texStorage2D(e.TEXTURE_2D,1,R,ee.width,ee.height);else n.texImage2D(e.TEXTURE_2D,0,R,ee.width,ee.height,0,_e,Ze,null)}else if(b.isDataTexture)if(ie.length>0){if(pe&&Ee)n.texStorage2D(e.TEXTURE_2D,Ue,R,ie[0].width,ie[0].height);for(let ge=0,ut=ie.length;ge<ut;ge++)if(K=ie[ge],pe){if(Pe)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,K.width,K.height,_e,Ze,K.data)}else n.texImage2D(e.TEXTURE_2D,ge,R,K.width,K.height,0,_e,Ze,K.data);b.generateMipmaps=!1}else if(pe){if(Ee)n.texStorage2D(e.TEXTURE_2D,Ue,R,ee.width,ee.height);if(Pe)de(b,ee,_e,Ze)}else n.texImage2D(e.TEXTURE_2D,0,R,ee.width,ee.height,0,_e,Ze,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(pe&&Ee)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ue,R,ie[0].width,ie[0].height,ee.depth);for(let ge=0,ut=ie.length;ge<ut;ge++)if(K=ie[ge],b.format!==ji)if(_e!==null)if(pe){if(Pe)if(b.layerUpdates.size>0){let Xe=uu(K.width,K.height,b.format,b.type);for(let Ae of b.layerUpdates){let yt=K.data.subarray(Ae*Xe/K.data.BYTES_PER_ELEMENT,(Ae+1)*Xe/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,Ae,K.width,K.height,1,_e,yt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,K.width,K.height,ee.depth,_e,K.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ge,R,K.width,K.height,ee.depth,0,K.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pe){if(Pe)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,K.width,K.height,ee.depth,_e,Ze,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ge,R,K.width,K.height,ee.depth,0,_e,Ze,K.data);if(b.layerUpdates.size>0)b.clearLayerUpdates()}else{if(pe&&Ee)n.texStorage2D(e.TEXTURE_2D,Ue,R,ie[0].width,ie[0].height);for(let ge=0,ut=ie.length;ge<ut;ge++)if(K=ie[ge],b.format!==ji)if(_e!==null)if(pe){if(Pe)n.compressedTexSubImage2D(e.TEXTURE_2D,ge,0,0,K.width,K.height,_e,K.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ge,R,K.width,K.height,0,K.data);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pe){if(Pe)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,K.width,K.height,_e,Ze,K.data)}else n.texImage2D(e.TEXTURE_2D,ge,R,K.width,K.height,0,_e,Ze,K.data)}else if(b.isDataArrayTexture)if(pe){if(Ee)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ue,R,ee.width,ee.height,ee.depth);if(Pe)if(b.layerUpdates.size>0){let ge=uu(ee.width,ee.height,b.format,b.type);for(let ut of b.layerUpdates){let Xe=ee.data.subarray(ut*ge/ee.data.BYTES_PER_ELEMENT,(ut+1)*ge/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ut,ee.width,ee.height,1,_e,Ze,Xe)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,_e,Ze,ee.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,R,ee.width,ee.height,ee.depth,0,_e,Ze,ee.data);else if(b.isData3DTexture)if(pe){if(Ee)n.texStorage3D(e.TEXTURE_3D,Ue,R,ee.width,ee.height,ee.depth);if(Pe)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,_e,Ze,ee.data)}else n.texImage3D(e.TEXTURE_3D,0,R,ee.width,ee.height,ee.depth,0,_e,Ze,ee.data);else if(b.isFramebufferTexture){if(Ee)if(pe)n.texStorage2D(e.TEXTURE_2D,Ue,R,ee.width,ee.height);else{let ge=ee.width,ut=ee.height;for(let Xe=0;Xe<Ue;Xe++)n.texImage2D(e.TEXTURE_2D,Xe,R,ge,ut,0,_e,Ze,null),ge>>=1,ut>>=1}}else if(b.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let ge=e.canvas;if(ge.getAttribute("content")!=="drawable")ge.setAttribute("content","drawable");if(!ee.hasAttribute("drawable"))ee.setAttribute("drawable","");if(ee.parentNode!==ge){ge.appendChild(ee),h.add(b),ge.onpaint=(yt)=>{let dn=yt.changedElements;for(let ri of h)if(dn.includes(ri.image))ri.needsUpdate=!0},ge.requestPaint();return}let ut;try{ut=ge.getElementImageDefaultSize(ee)}catch(yt){if(yt.name!=="InvalidStateError")throw yt;ge.requestPaint();return}let Xe=Math.ceil(ut.width),Ae=Math.ceil(ut.height);if(Xe===0||Ae===0)return;if(Ee||A.__width!==Xe||A.__height!==Ae)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Xe,Ae,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=Xe,A.__height=Ae;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ee,{width:Xe,height:Ae}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ie.length>0){if(pe&&Ee){let ge=gn(ie[0]);n.texStorage2D(e.TEXTURE_2D,Ue,R,ge.width,ge.height)}for(let ge=0,ut=ie.length;ge<ut;ge++)if(K=ie[ge],pe){if(Pe)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,_e,Ze,K)}else n.texImage2D(e.TEXTURE_2D,ge,R,_e,Ze,K);b.generateMipmaps=!1}else if(pe){if(Ee){let ge=gn(ee);n.texStorage2D(e.TEXTURE_2D,Ue,R,ge.width,ge.height)}if(Pe)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_e,Ze,ee)}else n.texImage2D(e.TEXTURE_2D,0,R,_e,Ze,ee);if(w(b)&&b.mipmapsAutoUpdate===!0)y(se);if(ve.__version=me.version,b.onUpdate)b.onUpdate(b)}A.__version=b.version}function Te(A,b,B){if(b.image.length!==6)return;let se=te(A,b),ne=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+B);let me=i.get(ne);if(ne.version!==me.__version||se===!0){n.activeTexture(e.TEXTURE0+B);let ve=Tt.getPrimaries(Tt.workingColorSpace),Y=b.colorSpace===Xs?null:Tt.getPrimaries(b.colorSpace),ee=b.colorSpace===Xs||ve===Y?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let _e=b.isCompressedTexture||b.image[0].isCompressedTexture,Ze=b.image[0]&&b.image[0].isDataTexture,R=[];for(let Ae=0;Ae<6;Ae++){if(!_e&&!Ze)R[Ae]=M(b.image[Ae],!0,s.maxCubemapSize);else R[Ae]=Ze?b.image[Ae].image:b.image[Ae];R[Ae]=rt(b,R[Ae])}let K=R[0],ie=r.convert(b.format,b.colorSpace),pe=r.convert(b.type),Ee=T(b.internalFormat,ie,pe,b.normalized,b.colorSpace),Pe=b.isVideoTexture!==!0,Ue=me.__version===void 0||se===!0,ge=ne.dataReady,ut=S(b,K);$e(e.TEXTURE_CUBE_MAP,b);let Xe;if(b.isDepthTexture){if(Ee=m(b.format===Qi,b.type),Ue)if(Pe)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ee,K.width,K.height);else for(let Ae=0;Ae<6;Ae++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ee,K.width,K.height,0,ie,pe,null)}else if(_e){if(Pe&&Ue)n.texStorage2D(e.TEXTURE_CUBE_MAP,ut,Ee,K.width,K.height);for(let Ae=0;Ae<6;Ae++){Xe=R[Ae].mipmaps;for(let yt=0;yt<Xe.length;yt++){let dn=Xe[yt];if(b.format!==ji)if(ie!==null)if(Pe){if(ge)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,yt,0,0,dn.width,dn.height,ie,dn.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,yt,Ee,dn.width,dn.height,0,dn.data);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Pe){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,yt,0,0,dn.width,dn.height,ie,pe,dn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,yt,Ee,dn.width,dn.height,0,ie,pe,dn.data)}}}else{if(Xe=b.mipmaps,Pe&&Ue){if(Xe.length>0)ut++;let Ae=gn(R[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ut,Ee,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ze){if(Pe){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,R[Ae].width,R[Ae].height,ie,pe,R[Ae].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ee,R[Ae].width,R[Ae].height,0,ie,pe,R[Ae].data);for(let yt=0;yt<Xe.length;yt++){let ri=Xe[yt].image[Ae].image;if(Pe){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,yt+1,0,0,ri.width,ri.height,ie,pe,ri.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,yt+1,Ee,ri.width,ri.height,0,ie,pe,ri.data)}}else{if(Pe){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ie,pe,R[Ae])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ee,ie,pe,R[Ae]);for(let yt=0;yt<Xe.length;yt++){let dn=Xe[yt];if(Pe){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,yt+1,0,0,ie,pe,dn.image[Ae])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,yt+1,Ee,ie,pe,dn.image[Ae])}}}if(w(b)&&b.mipmapsAutoUpdate===!0)y(e.TEXTURE_CUBE_MAP);if(me.__version=ne.version,b.onUpdate)b.onUpdate(b)}A.__version=b.version}function He(A,b,B,se,ne,me){let ve=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),ee=T(B.internalFormat,ve,Y,B.normalized,B.colorSpace),_e=i.get(b),Ze=i.get(B);if(Ze.__renderTarget=b,!_e.__hasExternalTextures){let R=Math.max(1,b.width>>me),K=Math.max(1,b.height>>me);if(ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY)n.texImage3D(ne,me,ee,R,K,b.depth,0,ve,Y,null);else n.texImage2D(ne,me,ee,R,K,0,ve,Y,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,A),Ut(b))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,ne,Ze.__webglTexture,0,xe(b));else if(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,se,ne,Ze.__webglTexture,me);n.bindFramebuffer(e.FRAMEBUFFER,null)}function We(A,b,B){if(e.bindRenderbuffer(e.RENDERBUFFER,A),b.depthBuffer){let se=b.depthTexture,ne=se&&se.isDepthTexture?se.type:null,me=m(b.stencilBuffer,ne),ve=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(Ut(b))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(b),me,b.width,b.height);else if(B)e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(b),me,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,me,b.width,b.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ve,e.RENDERBUFFER,A)}else{let se=b.textures;for(let ne=0;ne<se.length;ne++){let me=se[ne],ve=r.convert(me.format,me.colorSpace),Y=r.convert(me.type),ee=T(me.internalFormat,ve,Y,me.normalized,me.colorSpace);if(Ut(b))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(b),ee,b.width,b.height);else if(B)e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(b),ee,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,ee,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pt(A,b,B){let se=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(b.depthTexture);ne.__renderTarget=b;let me=se?b.depthTexture.image[0]:b.depthTexture.image;if(!ne.__webglTexture||me.width!==b.width||me.height!==b.height)me.width=b.width,me.height=b.height,b.depthTexture.needsUpdate=!0;if(se)ue(b.depthTexture,0);else Ne(b.depthTexture,0);let ve=ne.__webglTexture,Y=xe(b),ee=se?e.TEXTURE_CUBE_MAP_POSITIVE_X+B:e.TEXTURE_2D,_e=b.depthTexture.format===Qi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===Hs)if(Ut(b))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,ee,ve,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,_e,ee,ve,0);else if(b.depthTexture.format===Qi)if(Ut(b))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,ee,ve,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,_e,ee,ve,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(A){let b=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(se){let ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,se.removeEventListener("dispose",ne)};se.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=se}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let se=0;se<6;se++)pt(b.__webglFramebuffer[se],A,se);else if(A.texture.mipmaps.length>0)pt(b.__webglFramebuffer[0],A,0);else pt(b.__webglFramebuffer,A,0);else if(B){b.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[se]),b.__webglDepthbuffer[se]===void 0)b.__webglDepthbuffer[se]=e.createRenderbuffer(),We(b.__webglDepthbuffer[se],A,!1);else{let ne=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer[se];e.bindRenderbuffer(e.RENDERBUFFER,me),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,me)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer);if(b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),We(b.__webglDepthbuffer,A,!1);else{let ne=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,me),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,me)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Pt(A,b,B){let se=i.get(A);if(b!==void 0)He(se.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(B!==void 0)vt(A)}function L(A){let b=A.texture,B=i.get(A),se=i.get(b);A.addEventListener("dispose",G),P(A);let ne=A.textures,me=A.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(!ve){if(se.__webglTexture===void 0)se.__webglTexture=e.createTexture();se.__version=b.version,o.memory.textures++}if(me){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let ee=0;ee<b.mipmaps.length;ee++)B.__webglFramebuffer[Y][ee]=e.createFramebuffer()}else B.__webglFramebuffer[Y]=e.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<b.mipmaps.length;Y++)B.__webglFramebuffer[Y]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(ve)for(let Y=0,ee=ne.length;Y<ee;Y++){let _e=i.get(ne[Y]);if(_e.__webglTexture===void 0)_e.__webglTexture=e.createTexture(),o.memory.textures++}if(A.samples>0&&Ut(A)===!1){B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<ne.length;Y++){let ee=ne[Y];B.__webglColorRenderbuffer[Y]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let _e=r.convert(ee.format,ee.colorSpace),Ze=r.convert(ee.type),R=T(ee.internalFormat,_e,Ze,ee.normalized,ee.colorSpace,A.isXRRenderTarget===!0),K=xe(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,K,R,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer)B.__webglDepthRenderbuffer=e.createRenderbuffer(),We(B.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(me){n.bindTexture(e.TEXTURE_CUBE_MAP,se.__webglTexture),$e(e.TEXTURE_CUBE_MAP,b);for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)He(B.__webglFramebuffer[Y][ee],A,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ee);else He(B.__webglFramebuffer[Y],A,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);if(w(b))y(e.TEXTURE_CUBE_MAP);else if(b.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}else if(ve){for(let Y=0,ee=ne.length;Y<ee;Y++){let _e=ne[Y],Ze=i.get(_e),R=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)R=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(R,Ze.__webglTexture),$e(R,_e),He(B.__webglFramebuffer,A,_e,e.COLOR_ATTACHMENT0+Y,R,0),w(_e))y(R)}n.unbindTexture()}else{let Y=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)Y=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Y,se.__webglTexture),$e(Y,b),b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)He(B.__webglFramebuffer[ee],A,b,e.COLOR_ATTACHMENT0,Y,ee);else He(B.__webglFramebuffer,A,b,e.COLOR_ATTACHMENT0,Y,0);if(w(b))y(Y);else if(b.mipmaps.length>0)e.texParameteri(Y,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)vt(A)}function mn(A){let b=A.textures;for(let B=0,se=b.length;B<se;B++){let ne=b[B];if(w(ne)&&ne.mipmapsAutoUpdate===!0){let me=E(A),ve=i.get(ne).__webglTexture;n.bindTexture(me,ve),y(me),n.unbindTexture()}}}let ct=[];function hn(A){if(A.samples>0){if(Ut(A)===!1){let{textures:b,width:B,height:se}=A,ne=e.COLOR_BUFFER_BIT,me=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=i.get(A),Y=b.length>1;if(Y)for(let _e=0;_e<b.length;_e++)n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(A.resolveDepthBuffer){if(A.depthBuffer)ne|=e.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)ne|=e.STENCIL_BUFFER_BIT}if(Y){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);let Ze=i.get(b[_e]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ze,0)}if(e.blitFramebuffer(0,0,B,se,0,0,B,se,ne,e.NEAREST),l===!0){if(ct.length=0,ct.push(e.COLOR_ATTACHMENT0+_e),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)ct.push(me);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ct)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Y)for(let _e=0;_e<b.length;_e++){n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);let Ze=i.get(b[_e]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,Ze,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function xe(A){return Math.min(s.maxSamples,A.samples)}function Ut(A){let b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Qe(A){let b=o.render.frame;if(u.get(A)!==b)u.set(A,b),A.update()}function rt(A,b){let{colorSpace:B,format:se,type:ne}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return b;if(B!==Ch&&B!==Xs)if(Tt.getTransfer(B)===qt){if(se!==ji||ne!==yi)tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else et("WebGLTextures: Unsupported texture color space:",B);return b}function gn(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=Q,this.resetTextureUnits=J,this.getTextureUnits=Ie,this.setTextureUnits=be,this.setTexture2D=Ne,this.setTexture2DArray=ce,this.setTexture3D=fe,this.setTextureCube=ue,this.rebindTextures=Pt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=mn,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=He,this.useMultisampledRTT=Ut,this.dispose=W}function py(e,t){function n(i,s=Xs){let r,o=Tt.getTransfer(s);if(i===yi)return e.UNSIGNED_BYTE;if(i===Yc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===$c)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Rf)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Cf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ef)return e.BYTE;if(i===Af)return e.SHORT;if(i===Ao)return e.UNSIGNED_SHORT;if(i===qc)return e.INT;if(i===ds)return e.UNSIGNED_INT;if(i===Ni)return e.FLOAT;if(i===Ui)return e.HALF_FLOAT;if(i===Pf)return e.ALPHA;if(i===If)return e.RGB;if(i===ji)return e.RGBA;if(i===Hs)return e.DEPTH_COMPONENT;if(i===Qi)return e.DEPTH_STENCIL;if(i===Df)return e.RED;if(i===Zc)return e.RED_INTEGER;if(i===Ws)return e.RG;if(i===Jc)return e.RG_INTEGER;if(i===Kc)return e.RGBA_INTEGER;if(i===Ua||i===Oa||i===Fa||i===Ba)if(o===qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jc||i===Qc||i===eh||i===th)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nh||i===ih||i===sh||i===rh||i===oh||i===ka||i===ah)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nh||i===ih)return o===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===rh)return r.COMPRESSED_R11_EAC;if(i===oh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ka)return r.COMPRESSED_RG11_EAC;if(i===ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lh||i===ch||i===hh||i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===_h||i===bh||i===xh||i===vh||i===yh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ch)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ph)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_h)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sh||i===wh||i===Mh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Sh)return o===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Th||i===Eh||i===za||i===Ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Th)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Vs)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var my=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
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

}`;class Gp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ja(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new ts({vertexShader:my,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new on(new Hn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vp extends Oi{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,u=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",x=new Gp,f={},g=t.getContextAttributes(),M=null,w=null,y=[],E=[],T=new he,m=null,S=null,P=new In;P.viewport=new Kt;let N=new In;N.viewport=new Kt;let I=[P,N],G=new lu,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let le=y[Q];if(le===void 0)le=new Po,y[Q]=le;return le.getTargetRaySpace()},this.getControllerGrip=function(Q){let le=y[Q];if(le===void 0)le=new Po,y[Q]=le;return le.getGripSpace()},this.getHand=function(Q){let le=y[Q];if(le===void 0)le=new Po,y[Q]=le;return le.getHandSpace()};function W(Q){let le=E.indexOf(Q.inputSource);if(le===-1)return;let Ne=y[le];if(Ne!==void 0)Ne.update(Q.inputSource,Q.frame,l||r),Ne.dispatchEvent({type:Q.type,data:Q.inputSource})}function j(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",F);for(let Q=0;Q<y.length;Q++){let le=E[Q];if(le===null)continue;E[Q]=null,y[Q].disconnect(le)}U=null,O=null,x.reset();for(let Q in f)delete f[Q];if(e.setRenderTarget(M),d=null,h=null,u=null,i=null,w=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(m),e.setSize(T.width,T.height,!1),S!==null){let Q=S.camera;Q.fov=S.fov,Q.zoom=S.zoom,Q.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){if(s=Q,n.isPresenting===!0)tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){if(o=Q,n.isPresenting===!0)tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){if(u===null&&_)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",j),i.addEventListener("inputsourceschange",F),g.xrCompatible!==!0)await t.makeXRCompatible();if(m=e.getPixelRatio(),e.getSize(T),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Ne),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new hi(d.framebufferWidth,d.framebufferHeight,{format:ji,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ne=null,ce=null,fe=null;if(g.depth)fe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=g.stencil?Qi:Hs,ce=g.stencil?Vs:ds;let ue={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(ue),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new hi(h.textureWidth,h.textureHeight,{format:ji,type:yi,depthTexture:new ps(h.textureWidth,h.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),be.setContext(i),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(Q){for(let le=0;le<Q.removed.length;le++){let Ne=Q.removed[le],ce=E.indexOf(Ne);if(ce>=0)E[ce]=null,y[ce].disconnect(Ne)}for(let le=0;le<Q.added.length;le++){let Ne=Q.added[le],ce=E.indexOf(Ne);if(ce===-1){for(let ue=0;ue<y.length;ue++)if(ue>=E.length){E.push(Ne),ce=ue;break}else if(E[ue]===null){E[ue]=Ne,ce=ue;break}if(ce===-1)break}let fe=y[ce];if(fe)fe.connect(Ne)}}function q(Q,le){if(le===null)Q.matrixWorld.copy(Q.matrix);else Q.matrixWorld.multiplyMatrices(le.matrixWorld,Q.matrix);Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let{near:le,far:Ne}=Q;if(x.texture!==null){if(x.depthNear>0)le=x.depthNear;if(x.depthFar>0)Ne=x.depthFar}if(G.near=N.near=P.near=le,G.far=N.far=P.far=Ne,U!==G.near||O!==G.far)i.updateRenderState({depthNear:G.near,depthFar:G.far}),U=G.near,O=G.far;G.layers.mask=Q.layers.mask|6,P.layers.mask=G.layers.mask&-5,N.layers.mask=G.layers.mask&-3;let ce=Q.parent,fe=G.cameras;q(G,ce);for(let ue=0;ue<fe.length;ue++)q(fe[ue],ce);if(G.projectionMatrix.copy(P.projectionMatrix),G.projectionMatrixInverse.copy(P.projectionMatrixInverse),S===null&&Q.isPerspectiveCamera)S={camera:Q,fov:Q.fov,zoom:Q.zoom};H(Q,G,ce)};function H(Q,le,Ne){if(Ne===null)Q.matrix.copy(le.matrixWorld);else Q.matrix.copy(Ne.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(le.matrixWorld);if(Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(le.projectionMatrix),Q.projectionMatrixInverse.copy(le.projectionMatrixInverse),Q.isPerspectiveCamera)Q.fov=Cr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1}this.getCamera=function(){return G},this.getFoveation=function(){if(h===null&&d===null)return;return a},this.setFoveation=function(Q){if(a=Q,h!==null)h.fixedFoveation=Q;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=Q},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(G)},this.getCameraTexture=function(Q){return f[Q]};let J=null;function Ie(Q,le){if(c=le.getViewerPose(l||r),p=le,c!==null){let Ne=c.views;if(d!==null)e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w);let ce=!1;if(Ne.length!==G.cameras.length)G.cameras.length=0,ce=!0;for(let ze=0;ze<Ne.length;ze++){let Oe=Ne[ze],$e=null;if(d!==null)$e=d.getViewport(Oe);else{let ae=u.getViewSubImage(h,Oe);if($e=ae.viewport,ze===0)e.setRenderTargetTextures(w,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(w)}let te=I[ze];if(te===void 0)te=new In,te.layers.enable(ze),te.viewport=new Kt,I[ze]=te;if(te.matrix.fromArray(Oe.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Oe.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set($e.x,$e.y,$e.width,$e.height),ze===0)G.matrix.copy(te.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale);if(ce===!0)G.cameras.push(te)}let fe=i.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let ze=u.getDepthInformation(Ne[0]);if(ze&&ze.isValid&&ze.texture)x.init(ze,i.renderState)}if(fe&&fe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let ze=0;ze<Ne.length;ze++){let Oe=Ne[ze].camera;if(Oe){let $e=f[Oe];if(!$e)$e=new ja,f[Oe]=$e;let te=u.getCameraImage(Oe);$e.sourceTexture=te}}}}for(let Ne=0;Ne<y.length;Ne++){let ce=E[Ne],fe=y[Ne];if(ce!==null&&fe!==void 0)fe.update(ce,le,l||r)}if(J)J(Q,le);if(le.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:le});p=null}let be=new Tp;be.setAnimationLoop(Ie),this.setAnimationLoop=function(Q){J=Q},this.dispose=function(){}}}var _y=new kt,Hp=new at;Hp.set(-1,0,0,0,1,0,0,0,1);function by(e,t){function n(f,g){if(f.matrixAutoUpdate===!0)f.updateMatrix();g.value.copy(f.matrix)}function i(f,g){if(g.color.getRGB(f.fogColor.value,$h(e)),g.isFog)f.fogNear.value=g.near,f.fogFar.value=g.far;else if(g.isFogExp2)f.fogDensity.value=g.density}function s(f,g,M,w,y){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(f,g);else if(g.isMeshLambertMaterial){if(r(f,g),g.envMap)f.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(f,g),h(f,g);else if(g.isMeshPhongMaterial){if(r(f,g),u(f,g),g.envMap)f.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(f,g),d(f,g),g.isMeshPhysicalMaterial)p(f,g,y)}else if(g.isMeshMatcapMaterial)r(f,g),_(f,g);else if(g.isMeshDepthMaterial)r(f,g);else if(g.isMeshDistanceMaterial)r(f,g),x(f,g);else if(g.isMeshNormalMaterial)r(f,g);else if(g.isLineBasicMaterial){if(o(f,g),g.isLineDashedMaterial)a(f,g)}else if(g.isPointsMaterial)l(f,g,M,w);else if(g.isSpriteMaterial)c(f,g);else if(g.isShadowMaterial)f.color.value.copy(g.color),f.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(f,g){if(f.opacity.value=g.opacity,g.color)f.diffuse.value.copy(g.color);if(g.emissive)f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)f.map.value=g.map,n(g.map,f.mapTransform);if(g.alphaMap)f.alphaMap.value=g.alphaMap,n(g.alphaMap,f.alphaMapTransform);if(g.bumpMap){if(f.bumpMap.value=g.bumpMap,n(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Dn)f.bumpScale.value*=-1}if(g.normalMap){if(f.normalMap.value=g.normalMap,n(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Dn)f.normalScale.value.negate()}if(g.displacementMap)f.displacementMap.value=g.displacementMap,n(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias;if(g.emissiveMap)f.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,f.emissiveMapTransform);if(g.specularMap)f.specularMap.value=g.specularMap,n(g.specularMap,f.specularMapTransform);if(g.alphaTest>0)f.alphaTest.value=g.alphaTest;let M=t.get(g),{envMap:w,envMapRotation:y}=M;if(w){if(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1)f.envMapRotation.value.premultiply(Hp);f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio}if(g.lightMap)f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,f.lightMapTransform);if(g.aoMap)f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,f.aoMapTransform)}function o(f,g){if(f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map)f.map.value=g.map,n(g.map,f.mapTransform)}function a(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,M,w){if(f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*M,f.scale.value=w*0.5,g.map)f.map.value=g.map,n(g.map,f.uvTransform);if(g.alphaMap)f.alphaMap.value=g.alphaMap,n(g.alphaMap,f.alphaMapTransform);if(g.alphaTest>0)f.alphaTest.value=g.alphaTest}function c(f,g){if(f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map)f.map.value=g.map,n(g.map,f.mapTransform);if(g.alphaMap)f.alphaMap.value=g.alphaMap,n(g.alphaMap,f.alphaMapTransform);if(g.alphaTest>0)f.alphaTest.value=g.alphaTest}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,0.0001)}function h(f,g){if(g.gradientMap)f.gradientMap.value=g.gradientMap}function d(f,g){if(f.metalness.value=g.metalness,g.metalnessMap)f.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=g.roughness,g.roughnessMap)f.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,f.roughnessMapTransform);if(g.envMap)f.envMapIntensity.value=g.envMapIntensity}function p(f,g,M){if(f.ior.value=g.ior,g.diffuseRoughness>0){if(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform)}if(g.sheen>0){if(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)f.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,f.sheenColorMapTransform);if(g.sheenRoughnessMap)f.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)f.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,f.clearcoatMapTransform);if(g.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(f.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Dn)f.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)f.dispersion.value=g.dispersion;if(g.retroreflectivity>0)f.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)f.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,f.iridescenceMapTransform);if(g.iridescenceThicknessMap)f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(g.transmission>0){if(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap)f.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=g.thickness,g.thicknessMap)f.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)f.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap)f.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,f.specularColorMapTransform);if(g.specularIntensityMap)f.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,f.specularIntensityMapTransform)}function _(f,g){if(g.matcap)f.matcap.value=g.matcap}function x(f,g){let M=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function xy(e,t,n,i){let s={},r={};function o(M,w){let y=w.program;i.uniformBlockBinding(M,y,s[M.id])}function a(M,w){let y=s[M.id];if(y===void 0)_(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",f);let E=w.program;i.updateUBOMapping(M,E);let T=t.render.frame;if(r[M.id]!==T)c(M),r[M.id]=T}function l(M){let w=e.createBuffer(),{__size:y,usage:E}=M;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,y,E),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],{uniforms:y,__cache:E}=M;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let T=0,m=y.length;T<m;T++){let S=y[T];if(Array.isArray(S))for(let P=0,N=S.length;P<N;P++)u(S[P],T,P,E);else u(S,T,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(M,w,y,E){if(d(M,w,y,E)===!0){let{__offset:T,value:m}=M;if(Array.isArray(m)){let S=0;for(let P=0;P<m.length;P++){let N=m[P],I=x(N,!0);h(N,M.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,M.__data)}}function h(M,w,y){if(typeof M==="number"||typeof M==="boolean")w[y]=M;else if(M.isMatrix3)w[y]=M.elements[0],w[y+1]=M.elements[1],w[y+2]=M.elements[2],w[y+3]=0,w[y+4]=M.elements[3],w[y+5]=M.elements[4],w[y+6]=M.elements[5],w[y+7]=0,w[y+8]=M.elements[6],w[y+9]=M.elements[7],w[y+10]=M.elements[8],w[y+11]=0;else if(ArrayBuffer.isView(M))w.set(M.subarray(0,w.length-y),y);else M.toArray(w,y)}function d(M,w,y,E){let T=M.value,m=w+"_"+y;if(Array.isArray(T)){if(E[m]===void 0)E[m]=[];let S=E[m],P=!1;for(let N=0;N<T.length;N++)if(p(T[N],S,N)===!0)P=!0;return P}return p(T,E,m)}function p(M,w,y){if(w[y]===void 0){if(typeof M==="number"||typeof M==="boolean")w[y]=M;else if(ArrayBuffer.isView(M))w[y]=M.slice();else w[y]=M.clone();return!0}else{let E=w[y];if(typeof M==="number"||typeof M==="boolean"){if(E!==M)return w[y]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function _(M){let w=M.uniforms,y=0,E=16;for(let m=0,S=w.length;m<S;m++){let P=Array.isArray(w[m])?w[m]:[w[m]];for(let N=0,I=P.length;N<I;N++){let G=P[N],U=Array.isArray(G.value)?G.value:[G.value],O=Array.isArray(w[m])||Array.isArray(G.value),W=y;for(let F=0,q=U.length;F<q;F++){let H=U[F],J=x(H,O),Ie=y%E,be=Ie%J.boundary,Q=Ie+be;if(y+=be,Q!==0&&E-Q<J.storage)y+=E-Q;if(F===0)W=y;y+=J.storage}let j=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new j((y-W)/Float32Array.BYTES_PER_ELEMENT),G.__offset=W}}let T=y%E;if(T>0)y+=E-T;return M.__size=y,M.__cache={},this}function x(M,w){let y={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")y.boundary=4,y.storage=4;else if(M.isVector2)y.boundary=8,y.storage=8;else if(M.isVector3||M.isColor)y.boundary=16,y.storage=12;else if(M.isVector4)y.boundary=16,y.storage=16;else if(M.isMatrix3)y.boundary=16,y.storage=48;else if(M.isMatrix4)y.boundary=16,y.storage=64;else if(M.isTexture)tt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))y.boundary=16,y.storage=M.byteLength;else tt("WebGLRenderer: Unsupported uniform value type.",M);if(w===!0)y.boundary=16,y.storage=Math.ceil(y.storage/16)*16;return y}function f(M){let w=M.target;w.removeEventListener("dispose",f),e.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let M in s)e.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function yy(){if(Fi===null)Fi=new qa(vy,16,16,Ws,Ui),Fi.name="DFG_LUT",Fi.minFilter=ci,Fi.magFilter=ci,Fi.wrapS=La,Fi.wrapT=La,Fi.generateMipmaps=!1,Fi.needsUpdate=!0;return Fi}class gu{constructor(e={}){let{canvas:t=kf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=yi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let _=d,x=new Set([Kc,Jc,Zc]),f=new Set([yi,ds,Ao,Vs,Yc,$c]),g=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,E=null,T=[],m=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,I=null,G=null,U=null,O=null;this._outputColorSpace=Ga;let W=0,j=0,F=null,q=-1,H=null,J=new Kt,Ie=new Kt,be=null,Q=new gt(0),le=0,{width:Ne,height:ce}=t,fe=1,ue=null,je=null,ze=new Kt(0,0,Ne,ce),Oe=new Kt(0,0,Ne,ce),$e=!1,te=new Bs,ae=new $a,de=!1,we=!1,Te=new kt,He=new C,We=new Kt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Pt(){return F===null?fe:1}let L=n;function mn(v,D){return t.getContext(v,D)}let ct,hn,xe,Ut,Qe,rt,gn,A,b,B,se,ne,me,ve,Y,ee,_e,Ze,R,K,ie,pe,Ee;try{let v={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Hd}`);if(t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),L===null){if(L=mn("webgl2",v),L===null)if(mn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(v){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),et("WebGLRenderer: "+v.message),v}function Pe(){if(ct=new Dx(L),ct.init(),ie=new py(L,ct),hn=new yx(L,ct,e,ie),xe=new dy(L,ct),hn.reversedDepthBuffer&&h)xe.buffers.depth.setReversed(!0);G=L.createFramebuffer(),U=L.createFramebuffer(),O=L.createFramebuffer(),Ut=new Ux(L),Qe=new jv,rt=new fy(L,ct,xe,Qe,hn,ie,Ut),gn=new Ix(P),A=new N0(L),pe=new xx(L,A),b=new Lx(L,A,Ut,pe),B=new Fx(L,b,A,pe,Ut),Ze=new Ox(L,hn,rt),Y=new Sx(Qe),se=new Kv(P,gn,ct,hn,pe,Y),ne=new by(P,Qe),me=new ey,ve=new oy(ct),_e=new bx(P,gn,xe,B,p,a),ee=new uy(P,B,hn),Ee=new xy(L,Ut,hn,xe),R=new vx(L,ct,Ut),K=new Nx(L,ct,Ut),Ut.programs=se.programs,P.capabilities=hn,P.extensions=ct,P.properties=Qe,P.renderLists=me,P.shadowMap=ee,P.state=xe,P.info=Ut}if(_!==yi)S=new kx(_,t.width,t.height,o,i,s);let Ue=new Vp(P,L);this.xr=Ue,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=ct.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=ct.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(v){if(v===void 0||v===fe)return;fe=v,this.setSize(Ne,ce,!1)},this.getSize=function(v){return v.set(Ne,ce)},this.setSize=function(v,D,X=!0){if(Ue.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Ne=v,ce=D,t.width=Math.floor(v*fe),t.height=Math.floor(D*fe),X===!0)t.style.width=v+"px",t.style.height=D+"px";if(S!==null)S.setSize(t.width,t.height);this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(Ne*fe,ce*fe).floor()},this.setDrawingBufferSize=function(v,D,X){if(Ne=v,ce=D,fe=X,t.width=Math.floor(v*X),t.height=Math.floor(D*X),S!==null)S.setSize(t.width,t.height);this.setViewport(0,0,v,D)},this.setEffects=function(v){if(_===yi){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let D=0;D<v.length;D++)if(v[D].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(J)},this.getViewport=function(v){return v.copy(ze)},this.setViewport=function(v,D,X,z){if(v.isVector4)ze.set(v.x,v.y,v.z,v.w);else ze.set(v,D,X,z);xe.viewport(J.copy(ze).multiplyScalar(Pt()).round())},this.getScissor=function(v){return v.copy(Oe)},this.setScissor=function(v,D,X,z){if(v.isVector4)Oe.set(v.x,v.y,v.z,v.w);else Oe.set(v,D,X,z);xe.scissor(Ie.copy(Oe).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(v){xe.setScissorTest($e=v)},this.setOpaqueSort=function(v){ue=v},this.setTransparentSort=function(v){je=v},this.getClearColor=function(v){return v.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(v=!0,D=!0,X=!0){let z=0;if(v){let V=!1;if(F!==null){let ye=F.texture.format;V=x.has(ye)}if(V){let ye=F.texture.type,Be=f.has(ye),Se=_e.getClearColor(),De=_e.getClearAlpha(),{r:Je,g:it,b:Mt}=Se;if(Be)g[0]=Je,g[1]=it,g[2]=Mt,g[3]=De,L.clearBufferuiv(L.COLOR,0,g);else M[0]=Je,M[1]=it,M[2]=Mt,M[3]=De,L.clearBufferiv(L.COLOR,0,M)}else z|=L.COLOR_BUFFER_BIT}if(D)z|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(X)z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(z!==0)L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),I=v},this.dispose=function(){if(t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),S!==null)S.dispose();_e.dispose(),me.dispose(),ve.dispose(),rt.dispose(),Qe.dispose(),gn.dispose(),B.dispose(),b.dispose(),pe.dispose(),Ee.dispose(),se.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",ju),Ue.removeEventListener("sessionend",Qu),Cs.stop()};function ge(v){v.preventDefault(),Oh("WebGLRenderer: Context Lost."),N=!0}function ut(){Oh("WebGLRenderer: Context Restored."),N=!1;let v=Ut.autoReset,D=ee.enabled,X=ee.autoUpdate,z=ee.needsUpdate,V=ee.type;Pe(),Ut.autoReset=v,ee.enabled=D,ee.autoUpdate=X,ee.needsUpdate=z,ee.type=V}function Xe(v){et("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ae(v){let D=v.target;D.removeEventListener("dispose",Ae),yt(D)}function yt(v){dn(v),Qe.remove(v)}function dn(v){let D=Qe.get(v).programs;if(D!==void 0){if(D.forEach(function(X){se.releaseProgram(X)}),v.isShaderMaterial||v.isNodeMaterial)se.releaseShaderCache(v)}}this.renderBufferDirect=function(v,D,X,z,V,ye){if(D===null)D=pt;let Be=V.isMesh&&V.matrixWorld.determinantAffine()<0,Se=ag(v,D,X,z,V);xe.setMaterial(z,Be);let De=X.index,Je=1;if(z.wireframe===!0){if(De=b.getWireframeAttribute(X),De===void 0)return;Je=2}let it=X.drawRange,Mt=X.attributes.position,Ge=it.start*Je,wt=(it.start+it.count)*Je;if(ye!==null)Ge=Math.max(Ge,ye.start*Je),wt=Math.min(wt,(ye.start+ye.count)*Je);if(De!==null)Ge=Math.max(Ge,0),wt=Math.min(wt,De.count);else if(Mt!==void 0&&Mt!==null)Ge=Math.max(Ge,0),wt=Math.min(wt,Mt.count);let rn=wt-Ge;if(rn<0||rn===1/0)return;pe.setup(V,z,Se,X,De);let $t,Xt=R;if(De!==null)$t=A.get(De),Xt=K,Xt.setIndex($t);if(V.isMesh)if(z.wireframe===!0)xe.setLineWidth(z.wireframeLinewidth*Pt()),Xt.setMode(L.LINES);else Xt.setMode(L.TRIANGLES);else if(V.isLine){let An=z.linewidth;if(An===void 0)An=1;if(xe.setLineWidth(An*Pt()),V.isLineSegments)Xt.setMode(L.LINES);else if(V.isLineLoop)Xt.setMode(L.LINE_LOOP);else Xt.setMode(L.LINE_STRIP)}else if(V.isPoints)Xt.setMode(L.POINTS);else if(V.isSprite)Xt.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(!ct.get("WEBGL_multi_draw")){let{_multiDrawStarts:An,_multiDrawCounts:ke,_multiDrawCount:zn}=V,It=De?A.get(De).bytesPerElement:1,Ps=Qe.get(z).currentProgram.getUniforms();for(let Rn=0;Rn<zn;Rn++)Ps.setValue(L,"_gl_DrawID",Rn),Xt.render(An[Rn]/It,ke[Rn])}else Xt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)Xt.renderInstances(Ge,rn,V.count);else if(X.isInstancedBufferGeometry){let An=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ke=Math.min(X.instanceCount,An);Xt.renderInstances(Ge,rn,ke)}else Xt.render(Ge,rn)};function ri(v,D,X,z){if(I!==null&&v.isNodeMaterial)I.setObject(z,v);if(de===!0)Y.setState(v,X,!1);if(v.transparent===!0&&v.side===li&&v.forceSinglePass===!1)v.side=Dn,v.needsUpdate=!0,so(v,D,z),v.side=Dr,v.needsUpdate=!0,so(v,D,z),v.side=li;else so(v,D,z)}this.compile=function(v,D,X=null){if(X===null)X=v;if(I!==null)I.renderStart(v,D,X);if(E=ve.get(X),E.init(D),m.push(E),X.traverseVisible(function(V){if(V.isLight&&V.layers.test(D.layers)){if(E.pushLight(V),V.castShadow)E.pushShadow(V)}}),v!==X)v.traverseVisible(function(V){if(V.isLight&&V.layers.test(D.layers)){if(E.pushLight(V),V.castShadow)E.pushShadow(V)}});if(E.setupLights(),I!==null)I.updateLights(E.state.lightsArray);if(we=this.localClippingEnabled,de=Y.init(this.clippingPlanes,we),de===!0)Y.setGlobalState(this.clippingPlanes,D);if(I!==null)ee.render(E.state.shadowsArray,X,D);let z=new Set;if(v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ye=V.material;if(ye)if(Array.isArray(ye))for(let Be=0;Be<ye.length;Be++){let Se=ye[Be];ri(Se,X,D,V),z.add(Se)}else ri(ye,X,D,V),z.add(ye)}),E=m.pop(),I!==null)I.renderEnd();return z},this.compileAsync=function(v,D,X=null){let z=this.compile(v,D,X);return new Promise((V)=>{function ye(){if(z.forEach(function(Be){let De=Qe.get(Be).currentProgram;if(De===void 0||De.isReady())z.delete(Be)}),z.size===0){V(v);return}setTimeout(ye,10)}if(ct.get("KHR_parallel_shader_compile")!==null)ye();else setTimeout(ye,10)})};let rc=null;function rg(v){if(rc)rc(v)}function ju(){Cs.stop()}function Qu(){Cs.start()}let Cs=new Tp;if(Cs.setAnimationLoop(rg),typeof self<"u")Cs.setContext(self);this.setAnimationLoop=function(v){rc=v,Ue.setAnimationLoop(v),v===null?Cs.stop():Cs.start()},Ue.addEventListener("sessionstart",ju),Ue.addEventListener("sessionend",Qu),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(I!==null)I.renderStart(v,D);let X=Ue.enabled===!0&&Ue.isPresenting===!0,z=S!==null&&(F===null||X)&&S.begin(P,F);if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(Ue.enabled===!0&&Ue.isPresenting===!0&&(S===null||S.isCompositing()===!1)){if(Ue.cameraAutoUpdate===!0)Ue.updateCamera(D);D=Ue.getCamera()}if(v.isScene===!0)v.onBeforeRender(P,v,D,F);if(E=ve.get(v,m.length),E.init(D),E.state.textureUnits=rt.getTextureUnits(),m.push(E),Te.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera)ae.setFromArrayCamera(D);else te.setFromProjectionMatrix(Te,Uh,D.reversedDepth);if(we=this.localClippingEnabled,de=Y.init(this.clippingPlanes,we),y=me.get(v,T.length),y.init(),T.push(y),this.info.render.frame++,Ue.enabled===!0&&Ue.isPresenting===!0){let Be=P.xr.getDepthSensingMesh();if(Be!==null)oc(Be,D,-1/0,P.sortObjects)}if(oc(v,D,0,P.sortObjects),y.finish(),I!==null)I.updateLights(E.state.lightsArray);if(P.sortObjects===!0)y.sort(ue,je);if(vt=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,vt)_e.addToRenderList(y,v);if(this.info.autoReset===!0)this.info.reset();if(de===!0)Y.beginShadows();let V=E.state.shadowsArray;if(ee.render(V,v,D),de===!0)Y.endShadows();if((z&&S.hasRenderPass())===!1){let Be=y.opaque,Se=y.transmissive;if(E.setupLights(),D.isArrayCamera){let De=D.cameras;if(Se.length>0)for(let Je=0,it=De.length;Je<it;Je++){let Mt=De[Je];td(Be,Se,v,Mt)}if(vt)_e.render(v);for(let Je=0,it=De.length;Je<it;Je++){let Mt=De[Je];ed(y,v,Mt,Mt.viewport)}}else{if(Se.length>0)td(Be,Se,v,D);if(vt)_e.render(v);ed(y,v,D)}}if(F!==null&&j===0)rt.updateMultisampleRenderTarget(F),rt.updateRenderTargetMipmap(F);if(z)S.end(P);if(v.isScene===!0)v.onAfterRender(P,v,D);if(pe.resetDefaultState(),q=-1,H=null,m.pop(),m.length>0){if(E=m[m.length-1],rt.setTextureUnits(E.state.textureUnits),de===!0)Y.setGlobalState(P.clippingPlanes,E.state.camera)}else E=null;if(T.pop(),T.length>0)y=T[T.length-1];else y=null;if(I!==null)I.renderEnd()};function oc(v,D,X,z){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)X=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(D)}else if(v.isLight){if(E.pushLight(v),v.castShadow)E.pushShadow(v)}else if(v.isSprite){let Be=D.isArrayCamera?ae:te;if(!v.frustumCulled||v.intersectsFrustum(Be)){if(z)We.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Te);let Se=B.update(v),De=v.material;if(De.visible)y.push(v,Se,De,X,We.z,null,D)}}else if(v.isMesh||v.isLine||v.isPoints){let Be=D.isArrayCamera?ae:te;if(!v.frustumCulled||v.intersectsFrustum(Be)){let Se=B.update(v),De=v.material;if(z){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();We.copy(v.boundingSphere.center)}else{if(Se.boundingSphere===null)Se.computeBoundingSphere();We.copy(Se.boundingSphere.center)}We.applyMatrix4(v.matrixWorld).applyMatrix4(Te)}if(Array.isArray(De)){let Je=Se.groups;for(let it=0,Mt=Je.length;it<Mt;it++){let Ge=Je[it],wt=De[Ge.materialIndex];if(wt&&wt.visible)y.push(v,Se,wt,X,We.z,Ge,D)}}else if(De.visible)y.push(v,Se,De,X,We.z,null,D)}}}let ye=v.children;for(let Be=0,Se=ye.length;Be<Se;Be++)oc(ye[Be],D,X,z)}function ed(v,D,X,z){let{opaque:V,transmissive:ye,transparent:Be}=v;if(E.setupLightsView(X),de===!0)Y.setGlobalState(P.clippingPlanes,X);if(z)xe.viewport(J.copy(z));if(V.length>0)ea(V,D,X);if(ye.length>0)ea(ye,D,X);if(Be.length>0)ea(Be,D,X);xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function td(v,D,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let Ge=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new hi(1,1,{generateMipmaps:!0,type:Ge?Ui:yi,minFilter:Nr,samples:Math.max(4,hn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let ye=E.state.transmissionRenderTarget[z.id],Be=z.viewport||J;ye.setSize(Be.z*P.transmissionResolutionScale,Be.w*P.transmissionResolutionScale);let Se=P.getRenderTarget(),De=P.getActiveCubeFace(),Je=P.getActiveMipmapLevel();if(P.setRenderTarget(ye),P.getClearColor(Q),le=P.getClearAlpha(),le<1)P.setClearColor(16777215,0.5);if(P.clear(),vt)_e.render(X);let it=P.toneMapping;P.toneMapping=Li;let Mt=z.viewport;if(z.viewport!==void 0)z.viewport=void 0;if(E.setupLightsView(z),de===!0)Y.setGlobalState(P.clippingPlanes,z);if(ea(v,X,z),rt.updateMultisampleRenderTarget(ye),rt.updateRenderTargetMipmap(ye),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let wt=0,rn=D.length;wt<rn;wt++){let $t=D[wt],{object:Xt,geometry:An,material:ke,group:zn}=$t;if(ke.side===li&&Xt.layers.test(z.layers)){let It=ke.side;ke.side=Dn,ke.needsUpdate=!0,nd(Xt,X,z,An,ke,zn),ke.side=It,ke.needsUpdate=!0,Ge=!0}}if(Ge===!0)rt.updateMultisampleRenderTarget(ye),rt.updateRenderTargetMipmap(ye)}if(P.setRenderTarget(Se,De,Je),P.setClearColor(Q,le),Mt!==void 0)z.viewport=Mt;P.toneMapping=it}function ea(v,D,X){let z=D.isScene===!0?D.overrideMaterial:null;for(let V=0,ye=v.length;V<ye;V++){let Be=v[V],{object:Se,geometry:De,group:Je}=Be,it=Be.material;if(it.allowOverride===!0&&z!==null)it=z;if(Se.layers.test(X.layers))nd(Se,D,X,De,it,Je)}}function nd(v,D,X,z,V,ye){if(I!==null&&V.isNodeMaterial)I.setObject(v,V);if(v.onBeforeRender(P,D,X,z,V,ye),v.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(P,D,X,z,v,ye),V.transparent===!0&&V.side===li&&V.forceSinglePass===!1)V.side=Dn,V.needsUpdate=!0,P.renderBufferDirect(X,D,z,V,v,ye),V.side=Dr,V.needsUpdate=!0,P.renderBufferDirect(X,D,z,V,v,ye),V.side=li;else P.renderBufferDirect(X,D,z,V,v,ye);v.onAfterRender(P,D,X,z,V,ye)}function id(v){let D=0;for(let X of v)if(X.texture!==null)D++;return D}function so(v,D,X){if(D.isScene!==!0)D=pt;let z=Qe.get(v),V=E.state.lights,ye=E.state.shadowsArray,Be=V.state.version,Se=se.getParameters(v,V.state,ye,D,X,E.state.lightProbeGridArray),De=se.getProgramCacheKey(Se),Je=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let it=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;if(z.envMap=gn.get(v.envMap||z.environment,it),z.envMapRotation=z.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Je===void 0)v.addEventListener("dispose",Ae),Je=new Map,z.programs=Je,z.programVariants=new Map;let Mt=Je.get(De);if(Mt!==void 0){if(z.currentProgram===Mt&&z.lightsStateVersion===Be)return rd(v,Se),Mt}else{if(Se.uniforms=se.getUniforms(v),I!==null&&v.isNodeMaterial)I.build(v,X,Se);v.onBeforeCompile(Se,P),Mt=se.acquireProgram(Se,De),Je.set(De,Mt),z.uniforms=Se.uniforms}let Ge=z.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)Ge.clippingPlanes=Y.uniform;if(rd(v,Se),z.needsLights=cg(v),z.lightsStateVersion=Be,z.needsLights)Ge.ambientLightColor.value=V.state.ambient,Ge.sunLights.value=V.state.sun,Ge.sunLightShadows.value=V.state.sunShadow,Ge.directionalLights.value=V.state.directional,Ge.directionalLightShadows.value=V.state.directionalShadow,Ge.spotLights.value=V.state.spot,Ge.spotLightShadows.value=V.state.spotShadow,Ge.rectAreaLights.value=V.state.rectArea,Ge.ltc_1.value=V.state.rectAreaLTC1,Ge.ltc_2.value=V.state.rectAreaLTC2,Ge.pointLights.value=V.state.point,Ge.pointLightShadows.value=V.state.pointShadow,Ge.hemisphereLights.value=V.state.hemi,Ge.sunShadowMatrix.value=V.state.sunShadowMatrix,Ge.sunShadowCascade.value=V.state.sunShadowCascade,Ge.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ge.spotLightMatrix.value=V.state.spotLightMatrix,Ge.spotLightMap.value=V.state.spotLightMap,Ge.pointShadowMatrix.value=V.state.pointShadowMatrix;return z.numLightProbeGrids=id(E.state.lightProbeGridArray),z.currentProgram=Mt,z.uniformsList=null,Mt}function og(v,D,X,z,V){let ye=Qe.get(v),Be=ye.currentProgram.id+","+z+","+V,Se=ye.programVariants.get(Be);if(Se===void 0)Se=so(v,D,X),ye.programVariants.set(Be,Se);else ye.currentProgram=Se,ye.uniformsList=null,ye.outputColorSpace=z,ye.toneMapping=V;return Se}function sd(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=Bo.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function rd(v,D){let X=Qe.get(v);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function ag(v,D,X,z,V){if(D.isScene!==!0)D=pt;rt.resetTextureUnits();let ye=D.fog,Be=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,Se=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Tt.workingColorSpace,De=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Je=gn.get(z.envMap||Be,De),it=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Mt=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ge=!!X.morphAttributes.position,wt=!!X.morphAttributes.normal,rn=!!X.morphAttributes.color,$t=Li;if(z.toneMapped){if(F===null||F.isXRRenderTarget===!0)$t=P.toneMapping}let Xt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,An=Xt!==void 0?Xt.length:0,ke=Qe.get(z),zn=E.state.lights;if(de===!0){if(we===!0||v!==H){let Zt=v===H&&z.id===q;Y.setState(z,v,Zt)}}let It=!1,Ps=!1;if(z.version===ke.__version){if(ke.needsLights&&ke.lightsStateVersion!==zn.state.version)It=!0;else if(V.isBatchedMesh&&ke.batching===!1)It=!0;else if(!V.isBatchedMesh&&ke.batching===!0)It=!0;else if(V.isBatchedMesh&&ke.batchingColor===!0&&V._colorsTexture===null)It=!0;else if(V.isBatchedMesh&&ke.batchingColor===!1&&V._colorsTexture!==null)It=!0;else if(V.isInstancedMesh&&ke.instancing===!1)It=!0;else if(!V.isInstancedMesh&&ke.instancing===!0)It=!0;else if(V.isSkinnedMesh&&ke.skinning===!1)It=!0;else if(!V.isSkinnedMesh&&ke.skinning===!0)It=!0;else if(V.isInstancedMesh&&ke.instancingColor===!0&&V.instanceColor===null)It=!0;else if(V.isInstancedMesh&&ke.instancingColor===!1&&V.instanceColor!==null)It=!0;else if(V.isInstancedMesh&&ke.instancingMorph===!0&&V.morphTexture===null)It=!0;else if(V.isInstancedMesh&&ke.instancingMorph===!1&&V.morphTexture!==null)It=!0;else if(ke.envMap!==Je)It=!0;else if(z.fog===!0&&ke.fog!==ye)It=!0;else if(ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Y.numPlanes||ke.numIntersection!==Y.numIntersection))It=!0;else if(ke.vertexAlphas!==it)It=!0;else if(ke.vertexTangents!==Mt)It=!0;else if(ke.morphTargets!==Ge)It=!0;else if(ke.morphNormals!==wt)It=!0;else if(ke.morphColors!==rn)It=!0;else if(ke.morphTargetsCount!==An)It=!0;else if(ke.numLightProbeGrids!==id(E.state.lightProbeGridArray))It=!0;else if(ke.outputColorSpace!==Se||ke.toneMapping!==$t)Ps=!0}else It=!0,ke.__version=z.version;let Rn=ke.currentProgram;if(It===!0||Ps===!0){if(Rn=Ps===!0?og(z,D,V,Se,$t):so(z,D,V),I&&z.isNodeMaterial)I.onUpdateProgram(z,Rn,ke)}let ta=!1,ss=!1,Is=!1,Et=Rn.getUniforms(),wn=ke.uniforms;if(xe.useProgram(Rn.program))ta=!0,ss=!0,Is=!0;if(z.id!==q)q=z.id,ss=!0;if(ta||H!==v){if(xe.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();Et.setValue(L,"projectionMatrix",v.projectionMatrix),Et.setValue(L,"viewMatrix",v.matrixWorldInverse);let _n=Et.map.cameraPosition;if(_n!==void 0)_n.setValue(L,He.setFromMatrixPosition(v.matrixWorld));if(hn.logarithmicDepthBuffer)Et.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)Et.setValue(L,"isOrthographic",v.isOrthographicCamera===!0);if(H!==v)H=v,ss=!0,Is=!0}if(ke.needsLights){if(zn.state.sunShadowMap.length>0)Et.setValue(L,"sunShadowMap",zn.state.sunShadowMap,rt);if(zn.state.directionalShadowMap.length>0)Et.setValue(L,"directionalShadowMap",zn.state.directionalShadowMap,rt);if(zn.state.spotShadowMap.length>0)Et.setValue(L,"spotShadowMap",zn.state.spotShadowMap,rt);if(zn.state.pointShadowMap.length>0)Et.setValue(L,"pointShadowMap",zn.state.pointShadowMap,rt)}if(V.isSkinnedMesh){Et.setOptional(L,V,"bindMatrix"),Et.setOptional(L,V,"bindMatrixInverse");let Zt=V.skeleton;if(Zt){if(Zt.boneTexture===null)Zt.computeBoneTexture();Et.setValue(L,"boneTexture",Zt.boneTexture,rt)}}if(V.isBatchedMesh){if(Et.setOptional(L,V,"batchingTexture"),Et.setValue(L,"batchingTexture",V._matricesTexture,rt),Et.setOptional(L,V,"batchingIdTexture"),Et.setValue(L,"batchingIdTexture",V._indirectTexture,rt),Et.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null)Et.setValue(L,"batchingColorTexture",V._colorsTexture,rt)}let gi=X.morphAttributes;if(gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)Ze.update(V,X,Rn);if(ss||ke.receiveShadow!==V.receiveShadow)ke.receiveShadow=V.receiveShadow,Et.setValue(L,"receiveShadow",V.receiveShadow);if((z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null)wn.envMapIntensity.value=D.environmentIntensity;if(wn.dfgLUT!==void 0)wn.dfgLUT.value=yy();if(ss){if(Et.setValue(L,"toneMappingExposure",P.toneMappingExposure),ke.needsLights)lg(wn,Is);if(ye&&z.fog===!0)ne.refreshFogUniforms(wn,ye);if(ne.refreshMaterialUniforms(wn,z,fe,ce,E.state.transmissionRenderTarget[v.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Zt=w,_n=0;for(let Ai of E.state.lightProbeGridArray){if(Ai.texture===null)continue;Zt.textures[_n]=Ai.texture,Zt.min[_n]=Ai.boundingBox.min,Zt.max[_n]=Ai.boundingBox.max,Zt.resolution[_n]=Ai.resolution,Zt.intensity[_n]=Ai.intensity,_n++}for(let Ai in Zt)Zt[Ai].length=_n;wn.probesSH.value=Zt.textures,wn.probesMin.value=Zt.min,wn.probesMax.value=Zt.max,wn.probesResolution.value=Zt.resolution,wn.probesIntensity.value=Zt.intensity}Bo.upload(L,sd(ke),wn,rt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0)Bo.upload(L,sd(ke),wn,rt),z.uniformsNeedUpdate=!1;if(z.isSpriteMaterial)Et.setValue(L,"center",V.center);if(Et.setValue(L,"modelViewMatrix",V.modelViewMatrix),Et.setValue(L,"normalMatrix",V.normalMatrix),Et.setValue(L,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let Zt=z.uniformsGroups;for(let _n=0,Ai=Zt.length;_n<Ai;_n++){let ad=Zt[_n];Ee.update(ad,Rn),Ee.bind(ad,Rn)}}return Rn}function lg(v,D){v.ambientLightColor.needsUpdate=D,v.sunLights.needsUpdate=D,v.sunLightShadows.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function cg(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(v,D,X){let z=Qe.get(v);if(z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1)z.__useRenderToTexture=!1;Qe.get(v.texture).__webglTexture=D,Qe.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,D){let X=Qe.get(v);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,X=0){F=v,W=D,j=X;let z=null,V=!1,ye=!1;if(v){let Se=Qe.get(v);if(Se.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(L.FRAMEBUFFER,Se.__webglFramebuffer),J.copy(v.viewport),Ie.copy(v.scissor),be=v.scissorTest,xe.viewport(J),xe.scissor(Ie),xe.setScissorTest(be),q=-1;return}else if(Se.__webglFramebuffer===void 0)rt.setupRenderTarget(v);else if(Se.__hasExternalTextures)rt.rebindTextures(v,Qe.get(v.texture).__webglTexture,Qe.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let it=v.depthTexture;if(Se.__boundDepthTexture!==it){if(it!==null&&Qe.has(it)&&(v.width!==it.image.width||v.height!==it.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(v)}}let De=v.texture;if(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)ye=!0;let Je=Qe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Je[D]))z=Je[D][X];else z=Je[D];V=!0}else if(v.samples>0&&rt.useMultisampledRTT(v)===!1)z=Qe.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Je))z=Je[X];else z=Je;J.copy(v.viewport),Ie.copy(v.scissor),be=v.scissorTest}else J.copy(ze).multiplyScalar(fe).round(),Ie.copy(Oe).multiplyScalar(fe).round(),be=$e;if(X!==0)z=G;if(xe.bindFramebuffer(L.FRAMEBUFFER,z))xe.drawBuffers(v,z);if(xe.viewport(J),xe.scissor(Ie),xe.setScissorTest(be),V){let Se=Qe.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,Se.__webglTexture,X)}else if(ye){let Se=D;for(let De=0;De<v.textures.length;De++){let Je=Qe.get(v.textures[De]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+De,Je.__webglTexture,X,Se)}}else if(v!==null&&X!==0){let Se=Qe.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Se.__webglTexture,X)}q=-1};function od(v){let D=Qe.get(v);if(D.__readFormat!==v.format||D.__readType!==v.type)D.__readFormat=v.format,D.__readType=v.type,D.__formatReadable=hn.textureFormatReadable(v.format),D.__typeReadable=hn.textureTypeReadable(v.type);return D}if(this.readRenderTargetPixels=function(v,D,X,z,V,ye,Be,Se=0){if(!(v&&v.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Qe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Be!==void 0)De=De[Be];if(Array.isArray(De))De=De[0];if(De){let Je=xe.getBoundFramebuffer(L.READ_FRAMEBUFFER);xe.bindFramebuffer(L.READ_FRAMEBUFFER,De);try{let it=v.textures[Se],{format:Mt,type:Ge}=it;if(v.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+Se);let wt=od(it);if(wt.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=v.width-z&&(X>=0&&X<=v.height-V))L.readPixels(D,X,z,V,ie.convert(Mt),ie.convert(Ge),ye)}finally{xe.bindFramebuffer(L.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(v,D,X,z,V,ye,Be,Se=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Qe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Be!==void 0)De=De[Be];if(Array.isArray(De))De=De[0];if(De)if(D>=0&&D<=v.width-z&&(X>=0&&X<=v.height-V)){let Je=xe.getBoundFramebuffer(L.READ_FRAMEBUFFER);xe.bindFramebuffer(L.READ_FRAMEBUFFER,De);let it=v.textures[Se],{format:Mt,type:Ge}=it;if(v.textures.length>1)L.readBuffer(L.COLOR_ATTACHMENT0+Se);let wt=od(it);if(wt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,rn),L.bufferData(L.PIXEL_PACK_BUFFER,ye.byteLength,L.STREAM_READ),L.readPixels(D,X,z,V,ie.convert(Mt),ie.convert(Ge),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(L.READ_FRAMEBUFFER,Je);let $t=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Gf(L,$t,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,rn),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ye),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(rn),L.deleteSync($t),ye}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,D=null,X=0){let z=Math.pow(2,-X),V=Math.floor(v.image.width*z),ye=Math.floor(v.image.height*z),Be=D!==null?D.x:0,Se=D!==null?D.y:0;rt.setTexture2D(v,0),xe.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Be,Se,V,ye),xe.unbindTexture()},this.copyTextureToTexture=function(v,D,X=null,z=null,V=0,ye=0){let Be,Se,De,Je,it,Mt,Ge,wt,rn,$t=v.isCompressedTexture?v.mipmaps[ye]:v.image;if(X!==null)Be=X.max.x-X.min.x,Se=X.max.y-X.min.y,De=X.isBox3?X.max.z-X.min.z:1,Je=X.min.x,it=X.min.y,Mt=X.isBox3?X.min.z:0;else{let Et=Math.pow(2,-V);if(Be=Math.floor(v.width*Et),Se=Math.floor(v.height*Et),v.isDataArrayTexture)De=$t.depth;else if(v.isData3DTexture)De=Math.floor($t.depth*Et);else De=1;Je=0,it=0,Mt=0}if(z!==null)Ge=z.x,wt=z.y,rn=z.z;else Ge=0,wt=0,rn=0;let Xt=ie.convert(D.format),An=ie.convert(D.type),ke;if(D.isData3DTexture)rt.setTexture3D(D,0),ke=L.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)rt.setTexture2DArray(D,0),ke=L.TEXTURE_2D_ARRAY;else rt.setTexture2D(D,0),ke=L.TEXTURE_2D;xe.activeTexture(L.TEXTURE0),xe.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),xe.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),xe.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let zn=xe.getParameter(L.UNPACK_ROW_LENGTH),It=xe.getParameter(L.UNPACK_IMAGE_HEIGHT),Ps=xe.getParameter(L.UNPACK_SKIP_PIXELS),Rn=xe.getParameter(L.UNPACK_SKIP_ROWS),ta=xe.getParameter(L.UNPACK_SKIP_IMAGES);xe.pixelStorei(L.UNPACK_ROW_LENGTH,$t.width),xe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$t.height),xe.pixelStorei(L.UNPACK_SKIP_PIXELS,Je),xe.pixelStorei(L.UNPACK_SKIP_ROWS,it),xe.pixelStorei(L.UNPACK_SKIP_IMAGES,Mt);let ss=v.isDataArrayTexture||v.isData3DTexture,Is=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){let Et=Qe.get(v),wn=Qe.get(D),gi=Qe.get(Et.__renderTarget),Zt=Qe.get(wn.__renderTarget);xe.bindFramebuffer(L.READ_FRAMEBUFFER,gi.__webglFramebuffer),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let _n=0;_n<De;_n++){if(ss)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qe.get(v).__webglTexture,V,Mt+_n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qe.get(D).__webglTexture,ye,rn+_n);L.blitFramebuffer(Je,it,Je+Be,it+Se,Ge,wt,Ge+Be,wt+Se,L.DEPTH_BUFFER_BIT,L.NEAREST)}xe.bindFramebuffer(L.READ_FRAMEBUFFER,null),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||Qe.has(v)){let Et=Qe.get(v),wn=Qe.get(D);xe.bindFramebuffer(L.READ_FRAMEBUFFER,U),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,O);for(let gi=0;gi<De;gi++){if(ss)L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.__webglTexture,V,Mt+gi);else L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Et.__webglTexture,V);if(Is)L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wn.__webglTexture,ye,rn+gi);else L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,wn.__webglTexture,ye);if(V!==0)L.blitFramebuffer(Je,it,Je+Be,it+Se,Ge,wt,Ge+Be,wt+Se,L.COLOR_BUFFER_BIT,L.NEAREST);else if(Is)L.copyTexSubImage3D(ke,ye,Ge,wt,rn+gi,Je,it,Be,Se);else L.copyTexSubImage2D(ke,ye,Ge,wt,Je,it,Be,Se)}xe.bindFramebuffer(L.READ_FRAMEBUFFER,null),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Is)if(v.isDataTexture||v.isData3DTexture)L.texSubImage3D(ke,ye,Ge,wt,rn,Be,Se,De,Xt,An,$t.data);else if(D.isCompressedArrayTexture)L.compressedTexSubImage3D(ke,ye,Ge,wt,rn,$t.width,$t.height,De,Xt,$t.data);else L.texSubImage3D(ke,ye,Ge,wt,rn,Be,Se,De,Xt,An,$t);else if(v.isDataTexture)L.texSubImage2D(L.TEXTURE_2D,ye,Ge,wt,Be,Se,Xt,An,$t.data);else if(v.isCompressedTexture)L.compressedTexSubImage2D(L.TEXTURE_2D,ye,Ge,wt,$t.width,$t.height,Xt,$t.data);else L.texSubImage2D(L.TEXTURE_2D,ye,Ge,wt,Be,Se,Xt,An,$t);if(xe.pixelStorei(L.UNPACK_ROW_LENGTH,zn),xe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,It),xe.pixelStorei(L.UNPACK_SKIP_PIXELS,Ps),xe.pixelStorei(L.UNPACK_SKIP_ROWS,Rn),xe.pixelStorei(L.UNPACK_SKIP_IMAGES,ta),ye===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0)L.generateMipmap(ke);xe.unbindTexture()},this.initRenderTarget=function(v){if(Qe.get(v).__webglFramebuffer===void 0)rt.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)rt.setTextureCube(v,0);else if(v.isData3DTexture)rt.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)rt.setTexture2DArray(v,0);else rt.setTexture2D(v,0);xe.unbindTexture()},this.resetState=function(){W=0,j=0,F=null,xe.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Uh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}}var Wp={type:"change"},bu={type:"start"},qp={type:"end"},xl=new Io,Xp=new ai,Sy=Math.cos(70*kh.DEG2RAD),vn=new C,qn=2*Math.PI,Dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_u=0.000001;class xu extends dl{constructor(e,t=null){super(e,t);if(this.state=Dt.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cs.ROTATE,MIDDLE:cs.DOLLY,RIGHT:cs.PAN},this.touches={ONE:hs.ROTATE,TWO:hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Vn,this._lastTargetPosition=new C,this._quat=new Vn().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Uo,this._sphericalDelta=new Uo,this._scale=1,this._panOffset=new C,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new C,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=My.bind(this),this._onPointerDown=wy.bind(this),this._onPointerUp=Ty.bind(this),this._onContextMenu=Dy.bind(this),this._onMouseWheel=Ry.bind(this),this._onKeyDown=Cy.bind(this),this._onTouchStart=Py.bind(this),this._onTouchMove=Iy.bind(this),this._onMouseDown=Ey.bind(this),this._onMouseMove=Ay.bind(this),this._interceptControlDown=Ly.bind(this),this._interceptControlUp=Ny.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(e){if(this._cursorStyle=e,e==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=Dt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Wp),this.update(),this.state=Dt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;if(vn.copy(t).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===Dt.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=qn;else if(n>Math.PI)n-=qn;if(i<-Math.PI)i+=qn;else if(i>Math.PI)i-=qn;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),t.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=vn.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new C(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(xl.origin.copy(this.object.position),xl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xl.direction))<Sy)this.object.lookAt(this.target);else Xp.setFromNormalAndCoplanarPoint(this.object.up,this.target),xl.intersectPlane(Xp,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>_u||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_u||this._lastTargetPosition.distanceToSquared(this.target)>_u)return this.dispatchEvent(Wp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return qn/60*this.autoRotateSpeed*e;else return qn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){vn.setFromMatrixColumn(t,0),vn.multiplyScalar(-e),this._panOffset.add(vn)}_panUp(e,t){if(this.screenSpacePanning===!0)vn.setFromMatrixColumn(t,1);else vn.setFromMatrixColumn(t,0),vn.crossVectors(this.object.up,vn);vn.multiplyScalar(e),this._panOffset.add(vn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;vn.copy(i).sub(this.target);let s=vn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/t.clientHeight),this._rotateUp(qn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(qn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-qn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(qn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-qn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/t.clientHeight),this._rotateUp(qn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,o=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new he,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function wy(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function My(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function Ty(e){switch(this._removePointer(e),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qp),this.state=Dt.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function Ey(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Dt.DOLLY;break;case cs.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Dt.ROTATE}break;case cs.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Dt.PAN}break;default:this.state=Dt.NONE}if(this.state!==Dt.NONE)this.dispatchEvent(bu)}function Ay(e){switch(this.state){case Dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Ry(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==Dt.NONE)return;e.preventDefault(),this.dispatchEvent(bu),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(qp)}function Cy(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function Py(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case hs.ROTATE:if(this.enableRotate===!1){this.state=Dt.NONE;break}this._handleTouchStartRotate(e),this.state=Dt.TOUCH_ROTATE;break;case hs.PAN:if(this.enablePan===!1){this.state=Dt.NONE;break}this._handleTouchStartPan(e),this.state=Dt.TOUCH_PAN;break;default:this.state=Dt.NONE}break;case 2:switch(this.touches.TWO){case hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Dt.TOUCH_DOLLY_PAN;break;case hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Dt.TOUCH_DOLLY_ROTATE;break;default:this.state=Dt.NONE}break;default:this.state=Dt.NONE}if(this.state!==Dt.NONE)this.dispatchEvent(bu)}function Iy(e){switch(this._trackPointer(e),this.state){case Dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Dt.NONE}}function Dy(e){if(this.enabled===!1)return;e.preventDefault()}function Ly(e){if(e.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Ny(e){if(e.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class vu extends Ur{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let e=new ui;e.deleteAttribute("uv");let t=new Zs({side:Dn}),n=new Zs,i=new cl(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new on(e,t);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new Ya(e,n,6),o=new Gn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new on(e,Gr(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new on(e,Gr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new on(e,Gr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let u=new on(e,Gr(43));u.position.set(-0.462,8.89,14.52),u.scale.set(4.38,5.441,0.088),this.add(u);let h=new on(e,Gr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,0.1),this.add(h);let d=new on(e,Gr(100));d.position.set(0,20,0),d.scale.set(1,0.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse((t)=>{if(t.isMesh)e.add(t.geometry),e.add(t.material)});for(let t of e)t.dispose()}}function Gr(e){return new Fr({color:0,emissive:16777215,emissiveIntensity:e})}var ko=new C;function pi(e,t,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ko.copy(t),ko[i]=0,ko.normalize();let c=0.5*o/(o+a),u=1-ko.angleTo(e)/l;if(Math.sign(ko[n])===1)return u*c;else return a/(o+a)+c+c*(1-u)}class vl extends ui{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new C,l=new C,c=new C(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,_=new C,x=0.5/r;for(let f=0,g=0;f<u.length;f+=3,g+=2)switch(a.fromArray(u,f),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[f+0]=c.x*Math.sign(a.x)+l.x*s,u[f+1]=c.y*Math.sign(a.y)+l.y*s,u[f+2]=c.z*Math.sign(a.z)+l.z*s,h[f+0]=l.x,h[f+1]=l.y,h[f+2]=l.z,Math.floor(f/p)){case 0:_.set(1,0,0),d[g+0]=pi(_,l,"z","y",s,n),d[g+1]=1-pi(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),d[g+0]=1-pi(_,l,"z","y",s,n),d[g+1]=1-pi(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),d[g+0]=1-pi(_,l,"x","z",s,e),d[g+1]=pi(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),d[g+0]=1-pi(_,l,"x","z",s,e),d[g+1]=1-pi(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),d[g+0]=1-pi(_,l,"x","y",s,e),d[g+1]=1-pi(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),d[g+0]=pi(_,l,"x","y",s,e),d[g+1]=1-pi(_,l,"y","x",s,t);break}}static fromJSON(e){return new vl(e.width,e.height,e.depth,e.segments,e.radius)}}var Fe=Math.PI,oe=(e,t=0.6,n=0,i={})=>new Zs({color:e,roughness:t,metalness:n,...i}),Fn=oe(1513243,0.55),lT=oe(2368554,0.7),St=oe(11843775,0.3,0.95),Si=oe(14725194,0.3,0.95),Qn=oe(1118484,0.4),Tn=oe(11580603,0.35,0.9),zo=oe(15921902,0.5),Le=(e,t,n,i=0)=>i?new vl(e,t,n,3,i):new ui(e,t,n),qe=(e,t,n=32,i=e)=>new Or(e,i,t,n),k=(e,t,n,i=0,s=0,r=0)=>{let o=new on(t,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,e.add(o),o},Uy=24,yn=(e,t,n,i=Uy)=>{let s=document.createElement("canvas");s.width=e*i,s.height=t*i;let r=s.getContext("2d"),o=new Ja(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,e,t),r.textBaseline="middle",n(r,e,t),o.needsUpdate=!0},o.userData.go(),o.colorSpace=Ga,o.anisotropy=8,o},lt=(e,t,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{e.save(),e.translate(n,i),e.rotate(a),e.fillStyle=r,e.font=`700 ${s}px Cove,Menlo,monospace`,e.textAlign=o,e.fillText(t,0,0),e.restore()},ki=(e,t,n,i,s,r=1.6,o)=>{let a=oe(i,0.5),l=(c)=>oe(16777215,0.45,0.05,{map:yn(t,n,(u)=>{u.fillStyle="#"+new gt(i).getHexString(),u.fillRect(0,0,t,n),c(u,t,n)})});return k(e,Le(t,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},yl=(e,t,n,i=0.85,s="#d8b25a")=>{e.fillStyle=s,e.beginPath(),e.arc(t,n,i,0,7),e.fill(),e.fillStyle="#1a1a1a",e.beginPath(),e.arc(t,n,i*0.5,0,7),e.fill()},Qs=(e,t,n,i=1.6,s=0.8,r=Qn)=>{k(e,Le(i,0.6,s),r,t,0.3,n),k(e,Le(i*0.22,0.64,s),Tn,t-i*0.4,0.32,n),k(e,Le(i*0.22,0.64,s),Tn,t+i*0.4,0.32,n)},Yp=(e)=>e.traverse((t)=>{for(let n of[].concat(t.material||[]))n.map?.userData.go?.()});function $p(e=470,t=330){return k(new mt,Le(e,3,t,1.4),[0,0,1,0,0,0].map((n)=>n?oe(16777215,0.85,0,{map:yn(e/10,t/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):oe(1906744,0.9)),0,-1.5,8)}function Zp(e,t){let n=new gu({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=Da,n.toneMapping=Mo,n.toneMappingExposure=0.82,e.prepend(n.domElement);let i=new Ur;i.background=new gt(1380395),i.environment=new Br(n).fromScene(new vu,0.04).texture,i.environmentIntensity=0.55;let s=new In(30,1,5,4000),r=new xu(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new ul(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-t,right:t,top:t*0.8,bottom:-t*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var Oy="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),Fy="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),Nt=(e)=>(e-12.5)*2.54,jt=(e)=>(e-9.5)*2.54,Jp=(e)=>23-e,By=["4","5","6","7","15","16","18","8","9","12","13","14","1","2","42","41","40","0","45","47","21"],er={pinBack:2,sockBack:3,sockFront:13,pinFront:14,extra:15,power:17};var ky=(e)=>{let t=Oy.indexOf(e);return t>=0?{c:Jp(t),r:er.pinBack,s:er.sockBack}:{c:Jp(Fy.indexOf(e)),r:er.pinFront,s:er.sockFront}},uT=By.map((e)=>({v:e,...ky(e)})).sort((e,t)=>e.r-t.r||e.c-t.c),dT=[["5V",3,er.sockBack,3,14826318],["3V3",23,er.sockBack,10,15763770],["GND",23,er.sockFront,23,2894390]];var yu=(e,t,n)=>k(e,qe(0.35,1.5,14,0.95),Tn,Nt(t),-2.3,jt(n)).rotation.x=Fe,Sl=(e,t,n,i,s)=>{for(let r=0;r<n;r++){let o=Nt(t+r),a=jt(i);if(s)k(e,Le(2.44,8.5,2.5),Fn,o,4.25,a),k(e,Le(1.1,0.2,1.1),oe(328966,0.9),o,8.5,a),k(e,Le(0.6,3.4,0.3),Si,o,-1.5,a);else k(e,Le(2.44,2.5,2.5),Fn,o,1.25,a),k(e,Le(0.64,8.5,0.64),Si,o,4.25,a),k(e,Le(0.64,3.2,0.64),Si,o,-1.5,a)}};var Me=(e,t,n)=>{let i=Math.max(0,Math.min(1,(e-t)/(n-t)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function Su({G:e,P:t,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:u,sc:h,cam:d,ctl:p}=Zp(l,o),_=$p(...a);_.position.z=6,h.add(_,e);for(let ce in n)h.add(n[ce]);let x=oe(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),f=new Map,g=new C;e.traverse((ce)=>ce.isMesh&&f.set(ce,ce.material));let M=0,w=0,y=0,E=0,T=!1,m=0,S=!1,P=0,N=()=>s[M],I=()=>N().play?.d||0,G=()=>{let ce=N();for(let fe in t)t[fe].visible=ce.on.includes(fe);for(let fe in n)n[fe].visible=ce.loose==fe;e.traverse((fe)=>{if(fe.isMesh)fe.material=f.get(fe)});for(let fe of ce.hot||[])t[fe].traverse((ue)=>{if(ue.isMesh)ue.material=x})},U=()=>{e.rotation.x=w*Fe,e.position.set(0,9+w*13+Math.sin(w*Fe)*22,N().z||0),e.updateMatrixWorld(!0)},O=()=>{let{clientWidth:ce,clientHeight:fe}=l,ue=[...N().lab||[],...N().say?.(m)||[]].map(([je,ze,Oe,$e,te])=>[je,e.localToWorld(new C(ze,Oe,$e)),te]);for(let[je,ze,Oe,$e]of i)if(n[$e].visible)ze.updateWorldMatrix(!0,!1),ue.push([je,ze.localToWorld(Oe.clone())]);c.innerHTML=ue.map(([je,ze,Oe])=>{g.copy(ze).project(d);let $e=je.length*4.4+12;return`<span class="${Oe||""}" style="left:${Math.max($e,Math.min(ce-$e,(g.x+1)/2*ce)).toFixed(1)}px;top:${((1-g.y)/2*fe).toFixed(1)}px">${je}</span>`}).join("")},W=new In(24,1,5,500),j=()=>{let ce=N().zoom?.(m);if(!ce?.length)return;let{clientWidth:fe,clientHeight:ue}=l,je=Math.round(Math.min(190,fe*0.27,ue*0.34)),ze=Math.round(je*0.86),Oe="";u.setScissorTest(!0),ce.forEach(($e,te)=>{let ae=ce.length>1?je:je*2+10,de=$e.right?fe-10-ae:10+te*(ae+10),we=$e.low?ue-ze-98:10,Te=e.localToWorld(new C(...$e.p));W.aspect=ae/ze,W.position.copy(Te).add(new C(0,0.95,0.3).normalize().multiplyScalar($e.w/W.aspect/2/Math.tan(W.fov*Fe/360))),W.lookAt(Te),W.updateProjectionMatrix(),W.updateMatrixWorld(),u.setViewport(de,ue-we-ze,ae,ze),u.setScissor(de,ue-we-ze,ae,ze),u.render(h,W),Oe+=`<div class="cu ${$e.c||""}" style="left:${de}px;top:${we}px;width:${ae}px;height:${ze}px"><b>${$e.q}</b></div>`+($e.marks||[]).map(([He,We,...pt])=>(g.copy(e.localToWorld(new C(...pt))).project(W),`<span class="mk" style="left:${(de+(g.x+1)/2*ae+We*ae*0.2).toFixed(1)}px;top:${(we+(1-g.y)/2*ze).toFixed(1)}px">${He}</span>`)).join("")}),u.setScissorTest(!1),u.setViewport(0,0,fe,ue),c.insertAdjacentHTML("beforeend",Oe)},F=()=>{E||=requestAnimationFrame(()=>{E=0,u.render(h,d),O(),j()})};p.addEventListener("change",F),p.addEventListener("start",()=>T=!0);let q=()=>{},H=()=>{},J=(ce)=>{q(N().on),m=Math.max(0,Math.min(I(),ce)),N().play?.f(m),H(),e.updateMatrixWorld(!0),r(I()?m/I():1,S),F()},Ie=(ce)=>{if(!S)return;let fe=Math.min(0.25,(ce-P)/1000);if(P=ce,m+fe>=I())S=!1;if(J(m+fe),S)requestAnimationFrame(Ie)},be=()=>{if(!I())return;if(m>=I())J(0);S=!0,P=performance.now(),r(m/I(),S),requestAnimationFrame(Ie)},Q=()=>{S=!1,r(I()?m/I():1,S)},le=()=>{let ce=N(),fe=l.clientWidth/l.clientHeight,[ue,je,ze,Oe=0]=ce.view||[94,84,2],$e=new C(Oe,6,ze),te=Math.max(je,ue/fe)/2/Math.tan(d.fov*Fe/360)*1.06;return[$e.clone().addScaledVector(new C(0,1,w>0.5?0.34:0.8).normalize(),te),$e]};function Ne(ce=850,fe){cancelAnimationFrame(y);let ue=w,je=N().flip?1:0;w=je,U();let[ze,Oe]=le(),$e=d.position.clone(),te=p.target.clone(),ae=(Te)=>{w=ue+(je-ue)*Te,U(),d.position.lerpVectors($e,ze,Te),p.target.lerpVectors(te,Oe,Te),p.update(),F()};if(!ce)return ae(1),fe?.();ae(0);let de=performance.now(),we=(Te)=>{let He=Math.max(0,Math.min(1,(Te-de)/ce));if(ae(Me(He,0,1)),He<1)y=requestAnimationFrame(we);else fe?.()};y=requestAnimationFrame(we)}return new ResizeObserver(()=>{let{clientWidth:ce,clientHeight:fe}=l;if(!ce||!fe)return;if(u.setSize(ce,fe,!1),d.aspect=ce/fe,d.updateProjectionMatrix(),!T)Ne(0);F()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{Yp(h),F()}),G(),U(),{STEPS:s,onPose(ce,fe){q=ce,H=fe},repose(){J(m)},info:()=>{let ce=performance.now();return u.render(h,d),u.getContext().finish(),[+(performance.now()-ce).toFixed(1),u.info.render.calls]},at:J,play:be,pause:Q,get f(){return w},get t(){return m},get d(){return I()},get on(){return S},toggle(){S?Q():be()},home(){T=!1,Ne(600)},step(ce,fe=!0){let ue=!!N().loose!=!!s[ce].loose||!!N().far!=!!s[ce].far;Q(),N().play?.f(I()),M=ce,T=!1,m=0,G(),J(fe?0:I()),Ne(ue?0:850,()=>{if(fe&&M==ce)be()})}}}var zy="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),Gy="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),tr=1,At=3,bt=13,zi={"5V":[1,7,15],BAT:[9,16,15],GND:[1,16,17],"3V3":[2,9,9]},Tl=[1,10],wu=[18,24],jp=[[4,"5V"],[14,"BAT"]],Vy="GND PWMB BIN2 BIN1 STBY AIN1 AIN2 PWMA".split(" "),Hy="GND BO1 BO2 AO2 AO1 GND VCC VM".split(" "),Wy={"5V":"#ff9f5a",BAT:"#ff5d73",GND:"#9a8fd0","3V3":"#ffe08a"},Xy=()=>{let e=new mt,s=(a)=>(a-7)*2.54,r=new mt;r.position.x=-2.080000000000002,e.add(r),ki(r,50.4,28,1381658,(a)=>{[[zy,1.3,1],[Gy,26.7,-1]].forEach(([l,c,u])=>l.forEach((h,d)=>{let p=s(d)- -27.28;yl(a,p,c),lt(a,h,p,c+u*2.8,h.length>2?1.1:1.4,"#fff","center",-Fe/2)}))},1.4),k(e,Le(18,3,16,0.4),St,10.4,1.5,0);let o=k(e,new Hn(15,14),oe(16777215,0.4,0.5,{map:yn(15,14,(a)=>{a.fillStyle="#c3bcb6",a.fillRect(0,0,15,14),lt(a,"ESP-32",7.5,4,2.2,"#444"),lt(a,"WiFi  FCC  CE",7.5,8,1.2,"#555"),lt(a,"ROHS",7.5,11,1.6,"#555")})}),10.4,3.03,0);o.rotation.x=-Fe/2,k(e,Le(7.6,3.2,9,1.3),St,-24.68,1.7,0),k(e,Le(0.3,1.7,6.6,0.1),Qn,-28.53,1.7,0);for(let a of[-9.5,9.5])k(e,Le(3,1.6,4,0.3),St,-22.78,0.8,a),k(e,qe(0.8,0.6),Fn,-22.78,1.8,a);k(e,Le(5,1,5),Qn,-14,0.5,4),k(e,Le(6,1.6,3.6),Qn,-13.5,0.8,-5);for(let[a,l]of[[-8,-7],[-8,7],[-5,-4],[-5,0],[-5,4]])Qs(e,a,l);for(let a of[-12.7,12.7])for(let l=0;l<15;l++)k(e,qe(0.75,0.9,10),Tn,s(l),0.4,a),k(e,Le(0.6,8,0.6),Si,s(l),-5,a),k(e,Le(2.44,2.5,2.5),Fn,s(l),-2.65,a);return e},qy=()=>{let e=new mt;ki(e,18.4,21,11735580,(n)=>{[[Vy,1.58,1],[Hy,16.82,-1]].forEach(([i,s,r])=>i.forEach((o,a)=>{let l=10.5+(a-3.5)*2.54;yl(n,s,l,0.95),lt(n,o,s+r*1.35,l,1.05,"#fff",r>0?"left":"right")}))},1.4),k(e,Le(4.6,1.1,6.6),Qn,0,0.6,-1.5),k(e,Le(3,1.8,2),oe(13208124,0.5),0,0.9,7.4),Qs(e,1.6,4.6),Qs(e,-1.6,4.6);for(let n of[-7.62,7.62])for(let i=0;i<8;i++){let s=(i-3.5)*2.54;k(e,qe(0.7,0.9,10),Tn,n,0.4,s),k(e,Le(0.6,8,0.6),Si,n,-5,s),k(e,Le(2.5,2.5,2.44),Fn,n,-2.65,s)}return e},Yy=()=>{let e=new mt;k(e,qe(4,11.5),oe(16777215,0.45,0,{map:yn(25,11.5,(n)=>{n.fillStyle="#10131f",n.fillRect(0,0,25,11.5);for(let i of[3.2,15.8])lt(n,"330µF",i+3,4.4,2.1),lt(n,"25V",i+3,7.4,2.1)})}),0,7,0),k(e,qe(3.7,0.3),St,0,12.8,0);let t=k(e,new Or(4.04,4.04,11.3,16,1,!0,-0.4,0.8),oe(15132910,0.5,0,{side:li}),0,7,0);t.castShadow=!1;for(let[n,i]of[[-1.8,3.4],[1.8,2.6]])k(e,qe(0.35,i),St,0,1.3-i/2+0.6,n);return e},Mu=new mt,Z={},Qp=(e)=>String.fromCharCode(64+e),Ye=(e,t)=>{let n=new mt;t(n),Mu.add(n),Z[e]=n},Kp=(e,t)=>{let n=(s)=>25+(t?-s:s),i=(s,r,o,a,l,c)=>{e.fillStyle=l,e.beginPath(),e.arc(s,r,o,0,7),e.fill(),e.fillStyle=c,e.beginPath(),e.arc(s,r,a,0,7),e.fill()};for(let s=1;s<=24;s++){for(let r=1;r<=18;r++)i(35+Nt(s),n(jt(r)),0.92,0.5,"#e9ecea","#0b2018");for(let r of[1.4,48.6])if(!(t&&r<9&&s>10&&s<15))lt(e,Qp(t?25-s:s),35+Nt(s),r,1.25,"#bfe6d2")}if(t)lt(e,"5X7CM",35,1.4,1.5,"#bfe6d2");e.fillStyle="#e8d9a0";for(let s of[2.7,67.3])for(let r=2;r<=17;r++)e.beginPath(),e.roundRect(s-1.5,n(jt(r))-0.85,3,1.7,0.85),e.fill();for(let s of[2.7,67.3])for(let r of[2.7,47.3])i(s,r,1.45,1.1,"#cfe3d8","#0b2018")};Ye("board",(e)=>ki(e,70,50,748359,(t)=>Kp(t),1.6,(t)=>Kp(t,!0)));Ye("ruler",(e)=>{for(let t of[1,-1]){let n=k(e,new Hn(84,62),oe(16777215,0.6,0,{transparent:!0,map:yn(84,62,(i)=>{for(let s=1;s<=24;s++)for(let r of[2.6,59.4])lt(i,Qp(t>0?s:25-s),42+Nt(s),r,2.1,"#ffc857");for(let s=1;s<=18;s++)for(let r of[3.4,80.6])lt(i,String(19-s),r,31+t*jt(s),1.8,"#7cf29a")})}),0,t>0?-0.2:-1.4,0);n.rotation.x=-t*Fe/2,n.castShadow=!1}});Ye("marks",(e)=>{let t=k(e,new Hn(70,50),oe(16777215,0.5,0,{transparent:!0,map:yn(70,50,(n)=>{for(let i in zi){let[s,r,o]=zi[i],a=35+Nt(s)-1.2,l=Nt(r)-Nt(s)+2.4;n.strokeStyle=Wy[i],n.lineWidth=0.5,n.strokeRect(a,25+jt(o)-1.2,l,2.4)}})}),0,0.06,0);t.rotation.x=-Fe/2,t.castShadow=!1});Ye("sockEsp",(e)=>{Sl(e,tr,16,At,1),Sl(e,tr,16,bt,1)});Ye("sockDrv",(e)=>{for(let t of Tl){let n=new mt;for(let i of wu)for(let s=0;s<8;s++)Sl(n,i,1,t+s,1);e.add(n)}});Ye("joints",(e)=>{for(let t of[At,bt])for(let n=0;n<16;n++)yu(e,tr+n,t);for(let t of Tl)for(let n of wu)for(let i=0;i<8;i++)yu(e,n,t+i)});var Vr=oe(13666894,0.35,0.85);Ye("rails",(e)=>{for(let t in zi){let[n,i,s]=zi[t],r=new mt,o=Nt(i)-Nt(n);r.position.set((Nt(n)+Nt(i))/2,-2.3,jt(s)),k(r,qe(0.55,o),Vr).rotation.z=Fe/2;for(let a of[-1,1])k(r,new Nn(0.55,12,8),Vr,a*o/2,0,0),k(r,qe(0.5,3.4),Vr,a*o/2,1.7,0);e.add(r)}});Ye("railDots",(e)=>{for(let t in zi){let[n,i,s]=zi[t];for(let r of[n,Math.round((n+i)/2),i]){let o=k(e,new Nn(1.15,16,12),Tn,Nt(r),-2.2,jt(s));o.scale.y=0.8}}});Ye("sleeves",(e)=>{for(let t in zi){let[n,i]=zi[t];k(e,qe(1.05,Nt(i)-Nt(n)+1.4),oe(14688300,0.45)).rotation.z=Fe/2}});Ye("tRail",(e)=>{for(let t in zi){let[n,i,s]=zi[t],r=new mt;for(let o of[n,i])k(r,new gs(1.25,0.3,8,24),oe(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8}),Nt(o),-1.9,jt(s)).rotation.x=Fe/2;e.add(r)}});Ye("caps",(e)=>{for(let[t]of jp){let n=Yy();n.position.set(Nt(t),0,jt(16)),e.add(n)}});Ye("links",(e)=>{let t=(n,i,s,r,o,a=0.6)=>{let l=new mt,c=new C(Nt(n),-2.4,jt(i)),u=new C(Nt(s),-2.4,jt(r)),h=new Ln([c,new C(c.x+a,-4.4,c.z+Math.sign(u.z-c.z)*2.2),new C(u.x+a,-4.4,u.z-Math.sign(u.z-c.z)*2.2),u],!1,"centripetal");k(l,new Un(h,50,0.85,12),o);for(let d of[c,u])k(l,new Nn(1.1,14,10),Tn,d.x,d.y,d.z);e.add(l)};t(1,At,1,15,oe(14826318,0.45),-1.6),t(2,bt,2,17,oe(2894390,0.45)),t(1,bt,2,9,oe(15911244,0.45),0.3)});var $y=oe(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8}),wl=(e,t,n)=>{k(e,new gs(1.15,0.28,8,24),$y,Nt(t),0.3,jt(n)).rotation.x=Fe/2};Ye("tEsp",(e)=>{for(let t of[At,bt])for(let n=0;n<15;n++)wl(e,tr+n,t)});Ye("tDrv",(e)=>{for(let t of Tl){let n=new mt;for(let i of wu)for(let s=0;s<8;s++)wl(n,i,t+s);e.add(n)}});Ye("tCap",(e)=>{for(let[t]of jp){let n=new mt;wl(n,t,15),wl(n,t,17),e.add(n)}});var bs=new C(0,-1,0),_s=(e,t,n,i)=>e.quaternion.setFromUnitVectors(bs,new C(t,n,i).normalize());Ye("iron",(e)=>{let t=new mt;k(t,qe(1.3,7,20,0.25),oe(13209434,0.35,0.8),0,3.5,0),k(t,qe(2,16),St,0,15,0),k(t,qe(3.4,3),oe(2763312,0.6),0,24,0),k(t,qe(3,34),oe(4156415,0.5),0,42,0),_s(t,0.55,1,0.5),e.add(t);let n=new mt;k(n,qe(0.4,40,10),oe(14672874,0.3,0.9),0,20,0),_s(n,-0.9,1,0.35),e.add(n)});var Ml=(e,t)=>{let n=new mt;return k(n,qe(0.7,9,14,0.12),St,0,4.5,0),k(n,qe(2.1,26,20,1.6),oe(t,0.5),0,22,0),k(n,qe(2.8,1.6),oe(t,0.5),0,10,0),n.scale.setScalar(0.75),e.add(n),n};Ye("probes",(e)=>{_s(Ml(e,14826318),0.45,-1,-0.25),_s(Ml(e,2434348),-0.45,-1,-0.25)});Ye("usb",(e)=>{k(e,Le(8,2.4,8.4,1),St,-4,0,0),k(e,Le(17,6,11,1.6),oe(3355451,0.6),-15.5,0,0);let t=new Ln([new C(-23,0,0),new C(-34,-2,0),new C(-50,-10,8),new C(-75,-14.5,26)]);k(e,new Un(t,40,1.7,12),oe(3355451,0.6))});Ye("led",(e)=>{k(e,Le(1.4,0.8,0.9),oe(16722474,0.3,0,{emissive:16720418,emissiveIntensity:3}),-14.6,13,jt(8)+9.2)});Ye("esp",(e)=>{let t=Xy();t.position.set(Nt(tr+7),12.5,jt(8)),e.add(t)});Ye("drv",(e)=>{for(let t of Tl){let n=qy();n.position.set(Nt(21),12.5,jt(t+3.5)),e.add(n)}});var nn=(e,t)=>e.position.y=t,ei=(e)=>Z[e].children,Go=Z.iron.children,em=(e,t,n,i=-1.9)=>{Go[0].position.set(e,i-n,t),Go[1].position.set(e-0.3,i-0.2-n*1.6,t)};for(let e of Go)e.scale.setScalar(0.6);Go[0].quaternion.setFromUnitVectors(bs,new C(-0.5,1,0.45).normalize());Go[1].quaternion.setFromUnitVectors(bs,new C(0.8,1,0.3).normalize());var xT=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((e)=>new Vn().setFromUnitVectors(bs,new C(...e).normalize())),vT=[[0.45,1,0.3],[-0.45,1,0.3]].map((e)=>new Vn().setFromUnitVectors(bs,new C(...e).normalize()));var Gt=(e)=>String.fromCharCode(153-e.charCodeAt(0))+e.slice(1),zt=(e,t,n,i,s,r,o)=>({id:e,side:"under",a:t,an:n,b:i,bn:s,col:r,thick:o}),Gi={drvPower:[zt("v1","K4","BAT row","X11","Driver 1, VM","red",1),zt("g1","P2","GND row","X13","Driver 1, GND","black",1),zt("v2","L4","BAT row","X2","Driver 2, VM","red",1),zt("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[zt("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),zt("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),zt("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),zt("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),zt("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),zt("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[zt("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),zt("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[zt("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),zt("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),zt("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),zt("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[zt("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),zt("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),zt("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),zt("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[zt("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[zt("wl","E4","5V row","whiteL","white lights, resistors","red"),zt("ws","I6","ESP32 pin 18","whiteS","white lights, short legs","white"),zt("rs","J6","ESP32 pin 19","redL","red lights, resistors","yellow"),zt("rg","K2","GND row","redS","red lights, short legs","black"),zt("ol","C16","ESP32 pin 13","leftL","left yellow light, resistor","orange"),zt("or","O6","ESP32 pin 23","rightL","right yellow light, resistor","blue"),zt("og","M2","GND row","turnS","yellow lights, short legs","black")]},Vo=(e)=>Gi[e].map((t)=>[t.a,t.an,t.b,t.bn,["w_"+t.id]]),tm=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],nm=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],El=(e,t,n,i)=>i.slice(1).map((s,r)=>[n+(t-r),`Driver ${e}, ${i[r]}`,n+(t-r-1),`Driver ${e}, ${s}`,[]]),Hr={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},Tu=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:Vo("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:Vo("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:Vo("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:Vo("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:Vo("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([e,t])=>Hr[e][0]<Hr[t][0]?[...Hr[e],...Hr[t],[]]:[...Hr[t],...Hr[e],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:El(1,18,"R",tm)},{k:"d1r",n:"Driver 1, motor side",p:El(1,18,"X",nm)},{k:"d2l",n:"Driver 2, ESP32 side",p:El(2,9,"R",tm)},{k:"d2r",n:"Driver 2, motor side",p:El(2,9,"X",nm)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([e,t,n,i])=>[e,"ESP32 pin "+t,n,"ESP32 pin "+i,[]])}],Zy="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),Jy="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),im=(e)=>String.fromCharCode(65+e),sm=(e,t)=>e.map((n,i)=>[im(i)+t,"ESP32 pin "+n,im(i+1)+t,i<14?"ESP32 pin "+e[i+1]:"empty leg",[]]),Wr=(e)=>Tu.find((t)=>t.k==e),ST=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},Wr("rows"),Wr("apart"),{k:"e16",n:"ESP32 legs, row 16",p:sm(Zy,16)},{k:"e6",n:"ESP32 legs, row 6",p:sm(Jy,6)},Wr("d1l"),Wr("d1r"),Wr("d2l"),Wr("d2r")],Al={k:"motor",n:"The 4 motors",ok:1,p:Gi.motors.map(([e,t,n,i,s],r)=>[t,`${e}, ${n}`,i,`${e}, ${s}`,[]])},Eu={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((e)=>[...e,[]])},Au={k:"lgap",n:"Light wires touch nothing else",p:[["I6","ESP32 pin 18","J6","ESP32 pin 19",[]],["H6","ESP32 pin 5","I6","ESP32 pin 18",[]],["J6","ESP32 pin 19","K6","ESP32 pin 21",[]],["I6","ESP32 pin 18","I4","BAT row, row 4",[]],["J6","ESP32 pin 19","J4","BAT row, row 4",[]],["E4","5V row, row 4","E2","GND row, row 2",[]]]},Ru={k:"ygap",n:"Yellow wires touch nothing else",p:[["O6","ESP32 pin 23","N6","ESP32 pin 22",[]],["C16","ESP32 pin 13","D16","ESP32 pin 12",[]],["A16","ESP32 pin VIN","C16","ESP32 pin 13",[]],["O6","ESP32 pin 23","O4","BAT row, row 4",[]]]};var Ky=(e)=>new C(...e),rm=(e,t,n,i)=>k(e,new Un(new Ln(t.map(Ky),!1,"centripetal"),40,n,10),i),nr=(e,t,n,i,s,r,o,a=28)=>{let l=k(e,qe(t,n,a),i,s,r,o);return l.rotation.x=Fe/2,l},jy=oe(1052692,0.7),Qy=[15759900,15759900,7027222,13214266],Xr=(e,t)=>[e-3,t,51],ir=(e,t)=>[e-3,t,38],sr=(e,t)=>[e+3,t,55];function Rl(e,t,n,i){let s=i==16777215;Ye(e+"A",(r)=>{let o=oe(s?15331583:i,0.18,0,{transparent:!0,opacity:s?0.55:0.72,emissive:i,emissiveIntensity:s?0.06:0.18});nr(r,2.9,1,o,t,n,71),nr(r,2.5,5.6,o,t,n,74.2),k(r,new Nn(2.5,28,18),o,t,n,77),k(r,Le(1.5,0.5,3.4),St,t-1,n,73.4),k(r,Le(0.9,0.5,4.2),St,t+1,n,73.8),rm(r,[[t-1.27,n,71],[t-1.27,n,68.4],[t-3,n,65],[t-3,n,58],[t-3,n,50.6]],0.32,St),rm(r,[[t+1.27,n,71],[t+1.27,n,68.4],[t+3,n,65],[t+3,n,60],[t+3,n,54.8]],0.32,St)}),Ye(e+"R",(r)=>{let o=oe(14205588,0.55);nr(r,0.3,13.6,St,t-3,n,44.6,10),nr(r,1.05,4.4,o,t-3,n,44.6);for(let a of[-1,1])nr(r,1.3,1.5,o,t-3,n,44.6+a*2.4);Qy.forEach((a,l)=>nr(r,l==3?1.33:1.09,0.55,oe(a,0.5),t-3,n,[46.5,45.4,44.2,42.2][l]))}),Ye(e+"B",(r)=>{let o=k(r,new Nn(0.85,18,12),Tn,...Xr(t,n));o.scale.z=1.8}),Ye(e+"H",(r)=>[[Xr(t,n),5],[ir(t,n),6],[sr(t,n),6]].forEach(([o,a])=>nr(r,1.05,a,jy,o[0],o[1],o[2]-0.4,20))),Ye(e+"G",(r)=>{for(let[o,a]of[[4,0.5],[7,0.2]]){let l=k(r,new Nn(o,24,16),new Do({color:s?16777215:i,transparent:!0,opacity:a,depthWrite:!1}),t,n,76);l.castShadow=l.receiveShadow=!1}})}function om(e){let t=[];for(let a in Z)if(a.startsWith("w_")){let[,l,c]=Z[a].children;t.push({id:a,o:[Z[a]],e:[l.position,c.position]})}for(let a of["mbred","mbblk"])if(Z[a])t.push({id:a,o:[Z[a]],e:[]});if(Z.links?.children.forEach((a,l)=>t.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),Z.mstub)for(let a=0;a<Z.mstub.children.length;a+=2){let[l,c]=Z.mstub.children.slice(a,a+2);t.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>Z[a]?a=="dmm"?Z[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):Z[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(Z).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return e.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of t)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((u)=>o(c,u)))))l.o.forEach(a)}),e.show=(a)=>{Object.assign(i,a),e.repose()},e.shown=()=>t.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||Z.links.visible)&&(a.id!="mstub"||Z.mstub.visible)).map((a)=>a.id),e}var e1=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],t1=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],an=10,Ct=17,Lu=0,Iu=2,Ho=(e)=>e*Fe/10,Cl=(e,t)=>[Math.sin(Ho(e))*t,Iu-Math.cos(Ho(e))*t],qr=(e)=>new C(...e),Du={red:[23,38],black:[23,52]},Yr="",Yn,rr,cm,Pl;Ye("dmm",(e)=>{Yn=new mt,e.add(Yn),k(Yn,Le(70,24,126,5),oe(1710623,0.6),0,12,0);let t=k(Yn,new Hn(66,122),oe(16777215,0.6,0,{map:yn(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of t1)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,Iu,30,Ho(s)-Fe/2-0.11,Ho(r)-Fe/2+0.11),i.stroke();e1.forEach((s,r)=>{let[o,a]=Cl(r,24.6);lt(i,s,o,a,r==an||r==Ct?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=Cl(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=Cl(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}lt(i,"DCV",-27,-25,3.4,"#fff"),lt(i,"ACV",27,-25,3.4,"#fff"),lt(i,"Ω",-14,32,4.4,"#4fc06a"),lt(i,"DT-830B",-18,42,4,"#fff"),lt(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),lt(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),lt(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),lt(i,"COM",12.5,52,3.4,"#fff"),lt(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);t.rotation.x=-Fe/2,t.castShadow=!1;for(let[i,s]of[[29,32],...Object.values(Du)])k(Yn,qe(3.4,0.8),Fn,i==29?29:i,24.3,s);let n=k(Yn,new Hn(50,21),oe(16777215,0.35,0,{map:yn(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!Yr)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle",i.textAlign=Yr=="1"?"left":"right",i.fillText(Yr,Yr=="1"?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Fe/2,n.castShadow=!1,cm=n.material.map,rr=new mt,rr.position.set(0,24,Iu),Yn.add(rr),k(rr,qe(17,4,48),oe(986899,0.5),0,2,0),k(rr,Le(8,5,32,1.5),oe(2105382,0.5),0,5.5,0),k(rr,Le(1.6,0.5,9),oe(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),Pl=k(Yn,new gs(4.3,0.55,10,32),oe(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),Pl.rotation.x=Fe/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=Du[i];k(Yn,qe(3,9),oe(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=Ml(e,i);s.name="tip"}for(let i of[14164783,2434348])k(e,new Xn,oe(i,0.5)).name="lead";for(let i of[0,1]){let s=k(e,new gs(2.6,0.45,8,32),new Do({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Fe/2}});var Nu=(e)=>Z.dmm.children.filter((t)=>t.name==e),Cu=Nu("tip"),n1=Nu("lead"),i1=Nu("halo"),s1=(e)=>{if(e!=Yr)Yr=e,cm.userData.go()},r1=(e)=>{let t=Math.floor(e);return Ho(t)+(e-t)*Fe/10},o1=(e)=>{rr.rotation.y=-r1(e);let[t,n]=Cl(Math.round(e),24.6);Pl.position.set(t,24.6,n),Pl.visible=Math.round(e)!=0},Vi=(e,t,n)=>new Vn().setFromUnitVectors(bs,qr([e,t,n]).normalize()),a1={1:[Vi(0.4,-1,-0.75),Vi(-0.4,-1,-0.75)],"-1":[Vi(0.4,1,0.75),Vi(-0.4,1,0.75)]},ht=2.8,Qt=1.5;function xt(e,{to:t=an,from:n=t,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:u,lean:h,halo:d=1,lead:p=Qt,good:_=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let x=p+e.length*ht+0.2,f=t==Ct?"0.00":"1",g=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],M=(E)=>{let T=Math.floor((E-p)/ht);return E<p?[-1,0]:[Math.min(T,e.length-1),E-p-Math.min(T,e.length-1)*ht]};return{play:{d:x,f:(E)=>{c?.(E),Yn.position.set(...i),Yn.scale.setScalar(s),Yn.rotation.x=o>0?0:Fe;let T=Me(E,0.2,1.1),[m,S]=M(E),P=(q)=>e[q]?.[8]??t,N=P(Math.max(m,0)),I=N==Ct+1?"00.0":N==an?"1":"0.00";o1(m<1?n+(N-n)*T:P(m-1)+(N-P(m-1))*Me(S,0.1,0.75));let G=m<1?g:e[m-1],U=m<0?g:e[m],O=Me(S,0,0.85),W=m>=0&&S>0.85&&!e[m][7],j=m<0?"":e[m][2];s1(Dl&&W?j=="1"?"00.3":I:n==Lu&&E<0.5?"":!W?I:S<1.05&&j!="1"&&N==Ct?(+j*0.93).toFixed(2):j),Cu.forEach((q,H)=>{if(q.scale.setScalar(r*0.75),q.quaternion.copy((h||a1[o])[H]),q.position.set(...[0,1,2].map((J)=>G[H][J]+(U[H][J]-G[H][J])*O)),G[H].some((J,Ie)=>Math.abs(J-U[H][Ie])>0.1))q.position.y+=o*Math.sin(O*Fe)*14;if(W&&!H&&e[m][9])q.position.x+=e[m][9]*Me(S,1.1,2.6);q.updateMatrix()}),i1.forEach((q,H)=>{if(q.visible=W,W){if(q.position.set(...U[H]),q.position.y+=o*0.3,!H&&e[m][9])q.position.x+=e[m][9]*Me(S,1.1,2.6);q.scale.setScalar(d*r*(0.75+0.3*Math.abs(Math.sin((S-0.85)*4)))),q.material.color.set(Dl?16727536:U[3]===!1?16762967:8188570)}}),Yn.updateMatrix(),n1.forEach((q,H)=>{let[J,Ie]=Du[H?"black":"red"],be=qr([J,32,Ie]).applyMatrix4(Yn.matrix),Q=qr([0,36,0]).applyMatrix4(Cu[H].matrix),le=qr([0,1,0]).applyQuaternion(Cu[H].quaternion),Ne=i[1]+o*3,ce=new Ln([be,be.clone().add(qr([5,o*5,0])),qr([be.x+(Q.x-be.x)*0.5,Ne+o*(10+H*3),Math[o>0?"max":"min"](be.z,Q.z)+o*(4+H*5)]),Q.clone().addScaledVector(le,11),Q],!1,"centripetal");q.geometry.dispose(),q.geometry=new Un(ce,48,0.95*r/1.5,8)});let F=new Set(m>=0&&(W||e[m][7]&&S>1.3)?e[m][4]||[]:[]);for(let q of Pu)if(!F.has(q))am(q).material=lm[q],Pu.delete(q);for(let q of F){let H=am(q);if(H.material!=Il)lm[q]=H.material,H.material=Il,Pu.add(q)}},lead:p,list:e},say:(E)=>{let[T,m]=M(E);if(T<0)return[];if(e[T][7])return[[e[T][5],...a]];if(e[T][6]==="")return[[e[T][5],...a]];let S=e[T][6]||(e[T][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(u?"":`${T+1} of ${e.length}: `)+e[T][5],...a],[`Good: ${S}`,..._,"good"]]}}}var am=(e)=>{let[t,n]=e.split(":"),i=Z[t];return n?i.children[n].children[0]:i.children[0]},Il=oe(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),Pu=new Set,lm={};var Dl=!1,hm=()=>Dl,um=(e)=>{Dl=!!e,Il.color.set(e?16727536:8188570),Il.emissive.set(e?14684368:4186218)};var Nl=(e)=>[Nt(e.charCodeAt(0)-64),-2.9,jt(19-+e.slice(1))],wi=(e,t,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",e,t],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",t]],Wo=(e)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",e]],Ul="Batteries, ESP32 and drivers <b>out</b>, no USB cable. Dial on <b>200 Ω</b>.",$r="Must be connected",Ol="Must not touch",Mi="Measure volts",Fl="Measure parts";Ye("blob",(e)=>{k(e,new Nn(1,18,12),oe(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var Uu=(e)=>/ row/.test(e),l1=[Vi(0.95,1,0.12),Vi(-0.95,1,0.12)],Ll=([e,t])=>Math.hypot(e[0]-t[0],e[2]-t[2])<4;function or(e,t,n={}){let i=e.p.map(([o,,a])=>[Nl(o),Nl(a)]),s=(o)=>Math.max(0,Math.min(e.p.length-1,Math.floor((o-Qt)/ht))),r=e.p.map(([o,,a,,l],c)=>[...i[c],n.read||(e.ok?"00.4":"1"),!!e.ok,l,e.ok?`${Gt(o)} to ${Gt(a)}`:`${Gt(o)} and ${Gt(a)}, not connected`,n.good]);return{hide:1,h:"",t:"",on:[...t,"dmm","blob"],flip:1,far:1,view:n.view||[134,92,5,-20],lab:[],zoom:(o)=>{let a=s(o),[l,c]=i[a],u=Gt(e.p[a][0]),h=Gt(e.p[a][2]);return Ll(i[a])?[{p:l.map((d,p)=>(d+c[p])/2),w:24,q:`Red ${u}, black ${h}`,marks:[[u,-1,...l],[h,1,...c]]}]:[{p:l,w:15,q:`Red tip: ${u}`,c:"rd"},{p:c,w:15,q:`Black tip: ${h}`}]},...xt(r,{plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,halo:Ll(i[0])?0.5:0.75,lean:l1,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:(o)=>{let[a,l]=i[s(o)],c=Z.blob.children[0];Z.blob.visible=hm()&&!e.ok&&Ll([a,l]),c.position.set((a[0]+l[0])/2,-2.9,(a[2]+l[2])/2),c.rotation.y=Math.abs(a[0]-l[0])>1?Fe/2:0}})}}var dm=(e)=>e.split(",")[0],pm=[["A16","A4"],["B6","B2"],["A6","B10"]],mm=[...pm,...["drvPower","drv3v3","standby","front","rear"].flatMap((e)=>Gi[e].map((t)=>[t.a,t.b]))],fm=(e,t,n)=>{if(Uu(t))return"";let i=n.flatMap(([s,r])=>s==e?[Gt(r)]:r==e?[Gt(s)]:[]);return i.length?`${i.length} wire${i.length>1?"s":""} here: to ${i.join(" and ")}`:n==mm?"No wire here":""},c1=(e,t)=>e.p.map(([n,i,s,r],o)=>{let a=Gt(n),l=Gt(s);return{a:[a,i,t&&fm(n,i,t)],b:[l,r,t&&fm(s,r,t)],q:e.ok?wi(e.wire===0?`The bare wire is not joined at <b>${a}</b> or <b>${l}</b>. Heat both places again and add solder.`:`First press the tips harder on bare solder. Still a 1? One end must be at <b>${a}</b>, the other at <b>${l}</b>. Count the holes again.${Uu(i)||Uu(r)?" On the row side, any hole of that row is fine.":""} Then solder the loose end again.`):Wo(Ll([Nl(n),Nl(s)])?`<b>${a}</b> and <b>${l}</b> are joined, but they must be apart. Look for solder or a thin loose strand between them. Clean the iron, then pull its tip through the gap. Do not put in the batteries, the ESP32 or the drivers before this is fixed.`:`The ${dm(i)} and the ${dm(r)} are joined. Do <b>not</b> put in the batteries. Wait 5 seconds and read again, because the number can jump first. Still below 50? Send me a photo of this side of the board.`)}}),ar=(e,t,n,i,s=Ul+" Turn the board over, X at the USB end.")=>({k:e.k,n:e.n,g:e.ok?$r:Ol,step:t,s:n,set:e.k=="apart"?s+" Wait until the number stops.":s,items:c1(e,i==1?pm:i==3?mm:0)});var Zr=new Fr({color:16101376}),h1=new Fr({color:13209344}),Bl=oe(3812352,0.9),Ou=oe(1315863,0.38),u1=oe(12172482,0.38,0.75),gm=oe(14262362,0.3,0.85),_m=oe(15331826,0.3,0,{transparent:!0,opacity:0.62,side:li}),xm=(e,t,n)=>new on(new sl(e,{depth:t,bevelEnabled:!1,curveSegments:20}),n),kl=(e,t,n,i,s)=>{let r=xm(t,n,s);return r.rotation.x=Fe/2,r.position.y=i+n,r.castShadow=r.receiveShadow=!0,e.add(r),r},zl=(e,t,n,i,s)=>{let r=xm(t,i,s);return r.rotation.y=Fe/2,r.position.set(n,9.4,0),r.castShadow=r.receiveShadow=!0,e.add(r),r},bm=(e,t,n,i,s)=>{let r=new ms;return r.moveTo(e+i,-n),r.lineTo(t-s,-n),r.quadraticCurveTo(t,-n,t,-n+s),r.lineTo(t,n-s),r.quadraticCurveTo(t,n,t-s,n),r.lineTo(e+i,n),r.quadraticCurveTo(e,n,e,n-i),r.lineTo(e,-n+i),r.quadraticCurveTo(e,-n,e+i,-n),r},Gl=(e,t)=>{let n=new bo;return t(n),e.holes.push(n),e},Fu=(e,t)=>{let n=new ms,i=Math.asin(t/e);return n.absarc(0,0,e,-i,i,!1),n.absarc(0,0,e,Fe-i,Fe+i,!1),n},Vl=[[-21.2,18.1,-8.9],[-21.2,18.1,8.9]];function Bu(){let e=new mt;kl(e,bm(0,37.4,11.25,0.6,4),18.8,0,Zr),zl(e,Fu(11.4,9.2),-10.5,10.6,Zr),k(e,Le(10,15,19.6,0.8),Zr,-5.2,9.4,0);{let t=bm(37,42.2,2.8,0.2,1.2);Gl(t,(n)=>n.absarc(39.8,0,1.5,0,Fe*2,!0)),kl(e,t,2.2,8.3,Zr)}k(e,Le(37.2,0.12,22.7),h1,18.7,9.4,0);for(let t of[18.85,-0.05])for(let n of[-8.8,8.8])k(e,qe(1.6,0.1,20),Bl,5.4,t,n).castShadow=!1;for(let t of[-9.2,9.2])k(e,qe(0.9,0.1,16),Bl,1.6,18.85,t).castShadow=!1,k(e,qe(0.7,0.1,16),Bl,34.6,18.85,t).castShadow=!1,k(e,qe(1.7,0.5,16),St,2.6,-0.2,t*0.66);k(e,qe(1.9,1.6,20),Zr,14.4,-0.7,0);{let t=k(e,new Hn(6,12),oe(16777215,0.6,0,{transparent:!0,map:yn(6,12,(n)=>{n.strokeStyle="#d99f00",n.lineWidth=0.5,n.beginPath(),n.roundRect(0.6,0.6,4.8,10.8,1.6),n.stroke(),n.beginPath();for(let[i,s,r,o]of[[1.7,3,4.3,3],[1.7,5,4.3,5],[3,3,3,5],[1.7,7,4.3,7],[1.7,9,4.3,9],[3,7,3,9]])n.moveTo(i,s),n.lineTo(r,o);n.stroke()})}),4.4,18.87,0);t.rotation.x=-Fe/2,t.castShadow=!1}k(e,qe(2.7,37,24),zo,25.3,9.4,0),k(e,qe(1,0.1,16),Bl,25.3,27.95,0),zl(e,Fu(10,7.7),-18.6,8.4,u1),zl(e,Fu(10.05,7.75),-23.6,5.2,Ou);{let t=k(e,qe(6,1.6,32),Ou,-24.2,9.4,0);t.rotation.z=Fe/2;let n=k(e,qe(1,1.6,16),St,-25.6,9.4,0);n.rotation.z=Fe/2}for(let t of[-9.9,9.9])k(e,Le(3,3.6,0.5),Ou,-19.4,9.4,t);for(let t of[18.5,-0.5]){let n=new ms;for(let[i,[s,r]]of[[-25.4,-4.4],[-13.4,-4.4],[-12.2,-6],[-3.4,-6],[-3.4,6],[-12.2,6],[-13.4,4.4],[-25.4,4.4]].entries())n[i?"lineTo":"moveTo"](s,r);Gl(n,(i)=>{i.moveTo(-10.8,-3.2),i.lineTo(-10.8,3.2),i.lineTo(-5.2,3.2),i.lineTo(-5.2,-3.2)}),kl(e,n,0.8,t,_m).castShadow=!1,k(e,Le(2.6,1.8,4.6,0.3),Zr,-7,t>0?19.2:-0.4,0)}{let t=new ms;t.absellipse(0,0,8,9.9,0,Fe*2,!1),Gl(t,(n)=>n.absellipse(0,0,4.9,6.3,0,Fe*2,!0)),zl(e,t,-26,0.8,_m).castShadow=!1}for(let t of[-1,1]){let n=new ms;n.moveTo(-22.5,t*4.2),n.lineTo(-19.9,t*4.2),n.lineTo(-19.9,t*10.2),n.lineTo(-20.6,t*10.9),n.lineTo(-21.8,t*10.9),n.lineTo(-22.5,t*10.2),Gl(n,(s)=>s.absellipse(-21.2,t*8.9,0.75,1.1,0,Fe*2,!0));let i=kl(e,n,0.4,17.5,gm);i.material=gm}return e}function ku(){let e=new mt,t=k(e,new Nn(3.4,28,18),oe(13202474,0.5),-21.2,21,0);t.scale.y=0.42;let n=k(e,new Hn(5,2.6),oe(16777215,0.6,0,{transparent:!0,map:yn(5,2.6,(i)=>lt(i,"104",2.5,1.3,2,"#2a1408"),24)}),-21.2,22.5,0);n.rotation.set(-Fe/2,0,-Fe/2),n.castShadow=!1;for(let[i,s,r]of Vl)k(e,new Un(new Ln([[i,20.6,Math.sign(r)*2.6],[i,20.7,Math.sign(r)*5.4],[i,19.6,r*0.92],[i,s-0.8,r]].map((o)=>new C(...o)),!1,"centripetal"),24,0.3,8),St);return e}var vm=0.213,ym=3.5,Xo=(e,t,n,i,s)=>{let r=new mt;return r.position.set(t,n,i),r.rotation.y=s,e.position.y=ym,e.rotation.z=vm,r.add(e),r},zu=(e,t,n,i,s)=>{let r=new C(...e).applyAxisAngle(new C(0,0,1),vm);return r.y+=ym,r.applyAxisAngle(new C(0,1,0),s),[r.x+t,r.y+n,r.z+i]};var re=-9,ic={red:14688300,black:2434348,white:15790314,orange:15764012,yellow:15910962,green:3650394,blue:3836896,purple:10117848},Wt=(e,t)=>[Nt(e.charCodeAt(0)-64),t,jt(19-+e.slice(1))],As=(e)=>new C(...e),dr=(e,t,n,i)=>Ye(e,(s)=>{let r=new mt;r.position.set(t,re,n),i(r),s.add(r)}),$u=(e,t,n,i,s,r)=>{let o=k(e,new Hn(t,n),oe(16777215,0.6,0,{transparent:!0,map:yn(t,n,s,r)}),0,i,0);return o.rotation.x=-Fe/2,o.castShadow=!1,o};dr("holder",-150,-36,(e)=>{k(e,Le(77,2,41,0.6),Fn,0,1,0);for(let t of[-20,0,20])k(e,Le(77,14,1.6,0.4),Fn,0,8,t);for(let t of[-37.8,37.8])k(e,Le(1.6,14,41,0.4),Fn,t,8,0);for(let[t,n]of[[-36,-10],[36,10]])for(let i=0;i<4;i++){let s=k(e,new gs(5.4-i*0.9,0.5,8,24),St,t-Math.sign(t)*i*1.3,10,n);s.rotation.y=Fe/2}for(let[t,n]of[[36,-10],[-36,10]])k(e,qe(3.6,1.6),Si,t,10,n).rotation.z=Fe/2;for(let[t,n]of[[39,-10],[39,10],[-39,10]])k(e,qe(2.6,0.9,6),Si,t,10,n).rotation.z=Fe/2;k(e,qe(0.45,20),St,-36,7.5,0).rotation.x=Fe/2,$u(e,70,38,2.1,(t)=>{t.save(),lt(t,"-",14,9,7,"#c9c5dd"),lt(t,"+",58,9,7,"#c9c5dd"),lt(t,"+",12,29,7,"#c9c5dd"),lt(t,"-",56,29,7,"#c9c5dd"),t.restore()})});dr("cells",-150,-36,(e)=>{for(let[t,n]of[[-10,1],[10,-1]]){let i=new mt,s=k(i,qe(9.1,65,40),oe(16777215,0.45,0,{map:yn(57,65,(r)=>{r.fillStyle="#2f9e52",r.fillRect(0,0,57,65);for(let o of[14,42])lt(r,"18650",o,26,5,"#fff"),lt(r,"3.7V",o,34,5,"#fff")},10)}));k(i,qe(9.12,0.8,40),oe(15263976,0.5),0,32.6,0),k(i,qe(3,1.6),St,0,33.6,0),i.rotation.z=-n*Fe/2,i.position.set(0,11.4,t),e.add(i);for(let[r,o]of[["+",n*25],["-",-n*25]]){let a=$u(e,12,12,20.6,(l)=>{l.fillStyle=r=="+"?"#d42b3a":"#15151a",l.beginPath(),l.arc(6,6,5.4,0,7),l.fill(),lt(l,r,6,6.3,9,"#fff")});a.position.x=o,a.position.z=t}}});dr("fuse",-92,28,(e)=>{let t=(n,i,s,r)=>{k(e,qe(n,i,32),s,r,7,0).rotation.z=Fe/2};t(6.4,13,oe(1776416,0.5),11),t(7.6,3,oe(2763312,0.5),3.5),t(7,1.6,oe(10134445,0.5),1),t(5.4,9,oe(1776416,0.5),-4),t(4.6,9,oe(2105382,0.5),-12),k(e,Le(6,0.6,3.6),St,-20,7,0),k(e,Le(4,0.6,6),St,-10,9,5.4)});var Ve={bm:["B-",-18.5,-7.4],mid:["BM",-18.5,0],bp:["B+",-18.5,7.4],pm:["P-",18.5,-4.4],pp:["P+",18.5,4.4]};dr("bms",-76,-6,(e)=>{e.position.y=re+1.6,ki(e,44,22,1195924,(t)=>{for(let n in Ve){let[i,s,r]=Ve[n];t.fillStyle="#c9ced4",t.fillRect(22+s-2.6,11+r-1.9,5.2,3.8),lt(t,i,22+s+(s<0?5.6:-5.6),11+r,3,"#fff")}lt(t,"HX-2S-JH20",22,19.4,2.6,"#cfe0ff")},1.6);for(let t of[-3,6])for(let n of[-6.4,1])k(e,Le(6,2.2,6,0.3),Qn,t,1.1,n),k(e,Le(1.4,0.8,5),St,t+3.6,0.5,n)});dr("switch",-46,56,(e)=>{k(e,Le(21,2,15,0.6),oe(1776416,0.5),0,13,0),k(e,Le(19,12,12.6,0.6),oe(2105382,0.6),0,6.5,0);let t=k(e,Le(16,4,10,1),oe(2894899,0.4),0,14.4,0);t.rotation.z=0.16,$u(t,14,8,2.05,(n)=>{lt(n,"I",3.4,4,5,"#fff"),lt(n,"O",10.6,4,5,"#fff")});for(let n of[-10.5,10.5])k(e,Le(5,0.7,4),St,n+Math.sign(n)*1.6,5,0);k(e,Le(24,1.6,18,0.6),oe(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),0,11.6,0).name="lit"});Ye("press",(e)=>{let t=oe(16762967,0.35,0,{emissive:16753183,emissiveIntensity:0.5}),n=k(e,qe(3.4,8,24,0.1),t,0,4,0);k(e,qe(1.5,12),t,0,13,0)});var hr={ip:["IN+",-9.3,6.6],im:["IN-",-9.3,-6.6],op:["OUT+",9.3,6.6],om:["OUT-",9.3,-6.6]};dr("buck",26,58,(e)=>{e.position.y=re+1.6,ki(e,22.1,16.8,1018445,(n)=>{for(let i in hr){let[s,r,o]=hr[i],a=11.05+r,l=Math.sign(o);n.strokeStyle="#f2f5f2",n.lineWidth=0.22,n.strokeRect(a-1.25,8.4+(l>0?2.8:-7.85),2.5,5.05);for(let c of[4.06,6.6]){let u=8.4+l*c;if(n.fillStyle="#d6dade",l>0)n.fillRect(a-0.85,u-0.85,1.7,1.7);else n.beginPath(),n.arc(a,u,0.9,0,7),n.fill();n.fillStyle="#10141a",n.beginPath(),n.arc(a,u,0.5,0,7),n.fill()}lt(n,s,a-Math.sign(r)*3.2,8.4+l*7.3,1.35,"#fff")}},1.4),k(e,Le(7.4,3.8,7.4,0.7),oe(9276038,0.5,0.3),3.6,1.9,-1.2);let t=k(e,new Hn(6,4),oe(16777215,0.6,0,{transparent:!0,map:yn(6,4,(n)=>lt(n,"4R7",3,2.1,2.8,"#26262a"),40)}),3.6,3.83,-1.2);t.rotation.x=-Fe/2,t.castShadow=!1,k(e,Le(4.9,1.5,3.9,0.2),Qn,-3.4,0.75,0.4);for(let n of[-1.8,2.6])for(let i=0;i<4;i++)k(e,Le(0.45,0.3,1),St,-5.3+i*1.27,0.2,n);k(e,Le(4.4,1.6,2.3,0.2),Qn,-3.8,0.8,-3.5);for(let n of[-9.3,9.3]){k(e,Le(1.6,1.2,2),oe(12159578,0.5),n,0.6,0);for(let i of[-1.3,1.3])k(e,Le(1.6,1.25,0.6),Tn,n,0.6,i)}for(let n of[-5.6,-3,-0.4])Qs(e,n,5.2)});var to={gnd:["GND",17.4,-6.6],bat:["BAT",17.4,6.6]};dr("charge",-76,-56,(e)=>{e.position.y=re+1.6,ki(e,39,18,1220698,(t)=>{for(let n in to){let[i,s,r]=to[n];t.fillStyle="#d6dade",t.beginPath(),t.arc(19.5+s,9+r,1.5,0,7),t.fill(),lt(t,i,19.5+s-4.2,9+r,2.3,"#fff")}},1.6),k(e,Le(8,3.2,9,1.2),St,-17.4,1.6,0),k(e,Le(7,4,7,0.5),oe(10396070,0.5),-5,2,4.4),k(e,Le(5,1.5,4),Qn,-2,0.7,-4),k(e,Le(5,1.5,4),Qn,5,0.7,-4)});var Ms=[["Front left",-92,-44],["Front right",92,-44],["Rear left",-92,44],["Rear right",92,44]],Zu=(e)=>e<0?Fe:0,d1=(e,t)=>zu(Vl[t],Ms[e][1],re,Ms[e][2],Zu(Ms[e][1]));Ye("motors",(e)=>Ms.forEach(([,t,n])=>e.add(Xo(Bu(),t,re,n,Zu(t)))));Ye("mcaps",(e)=>Ms.forEach(([,t,n])=>e.add(Xo(ku(),t,re,n,Zu(t)))));var Ju=[0,re,-6,Fe/2],no=Vl.map((e)=>zu(e,...Ju));Ye("mbig",(e)=>e.add(Xo(Bu(),...Ju)));Ye("mbcap",(e)=>e.add(Xo(ku(),...Ju)));[["mbred","red",0],["mbblk","black",1]].forEach(([e,t,n])=>Ye(e,(i)=>{let[s,r,o]=no[n],a=n?1:-1;k(i,new Un(new Ln([[s,r+0.3,o],[s+a*4,r+1.6,o+1.5],[s+a*11,r-4,o+6],[s+a*16,re+2,o+16],[s+a*15,re+1.4,o+44]].map(As),!1,"centripetal"),70,0.95,12),oe(ic[t],0.45));let l=new Ln([[s-a*1,r-0.4,o],[s,r+0.3,o],[s+a*1.4,r+1.1,o+0.5]].map(As));k(i,new Un(l,12,0.5,8),Vr)}));Ye("mbdot",(e)=>no.forEach(([t,n,i])=>{let s=k(e,new Nn(1.5,18,12),Tn,t,n+0.3,i);s.scale.y=0.6}));Ye("mbglue",(e)=>no.forEach(([t,n,i],s)=>{k(e,new Nn(4.2,24,16),oe(16774876,0.25,0,{transparent:!0,opacity:0.5}),t+(s?0.8:-0.8),n+0.6,i+0.4).scale.set(0.85,0.55,0.8)}));Ye("iron2",(e)=>{let t=new mt;k(t,qe(1.3,7,20,0.25),oe(13209434,0.35,0.8),0,3.5,0),k(t,qe(2,16),St,0,15,0),k(t,qe(3.4,3),oe(2763312,0.6),0,24,0),k(t,qe(3,34),oe(4156415,0.5),0,42,0),t.scale.setScalar(0.7),e.add(t)});var Lm=(e,t,n,i,s)=>{let r=new mt;return r.position.set(t,n,i),k(r,qe(1.25,6.4,20),oe(9226208,0.5)),s.forEach((o,a)=>k(r,qe(1.32,0.7,20),oe(o,0.5),0,2.3-a*1.15,0)),e.add(r),r};var Nm=[15764012,15764012,1118481,13639712,8014368],Um=[3120708,8014368,1118481,8014368,8014368],Vt=19.1,Qo=re+2.9,jo=[["w1",-36,16777215],["w2",-13,16777215],["r1",14,16722474],["r2",37,16722474]],ii=-14;for(let[e,t]of[["b",Vt],["t",Qo]]){for(let[n,i,s]of jo)Rl(e+n,i,t,s);Rl(e+"bat",ii,t,16722474);for(let[n,i]of[["yl",-28],["yr",28]])Rl(e+n,i,t,16757760)}var ti=(e,t,n)=>t.flatMap((i)=>[...n].map((s)=>e+i+s)),xs=["w1","w2"],Kr=["r1","r2"],Jo=["yl","yr"];Ye("rsense",(e)=>{for(let[t,n,i]of[["L4","L3",Nm],["L3","L2",Um]]){let s=Wt(t,0),r=Wt(n,0),o=new mt,a=t=="L4"?0:1;Lm(o,0,6,a?0:0,i),o.position.set(s[0]+(a?0:0),0,a?r[2]:s[2]),k(o,qe(0.3,3),St,0,1.4,0);let l=a?-2.54:2.54,c=new Ln([[0,9,0],[0,11,l*0.5],[0,9,l],[0,0,l]].map(As));k(o,new Un(c,24,0.3,8),St),e.add(o)}});var ln={},Zn=(e,t,n)=>{let i=Z[e].children[0].position,[,s,r]=t[n];return[i.x+s,re+2,i.z+r]},Ft=(e,t,n,i,s,r,o,a)=>{ln[e]={id:e,col:n,from:s,to:r,under:o,note:a,a:t[0],b:t[t.length-1]},Ye("w_"+e,(l)=>{let c=new Ln(t.map(As),!1,"centripetal");k(l,new Un(c,90,i?0.95:0.62,10),oe(ic[n],0.45));for(let u of[t[0],t[t.length-1]])k(l,new Nn(i?1.15:0.95,14,10),Tn,...u)})},f1=0,p1=(e)=>{let t=Wt(e.a,-2.5),n=Wt(e.b,-2.5),i=f1++,s=-4.2-i%4*0.55,r=n[0]-t[0],o=n[2]-t[2],a=Math.abs(r)<2?-3.4-i%3:0;Ft(e.id,[t,[t[0]+r*0.12+a*0.7,s,t[2]+o*0.2],[t[0]+r*0.5+a,s-0.4,t[2]+o*0.55],[n[0]-r*0.12+a*0.7,s,n[2]-o*0.15],n],e.col,e.thick,e.an+" "+Gt(e.a),e.bn+" "+Gt(e.b),!0)};for(let e of["drvPower","drv3v3","standby","front","rear","sense"])Gi[e].forEach(p1);var En=re+2,io=(e,t=9)=>{let n=Wt(e,0);return[[n[0],t,n[2]+2],[n[0],0.4,n[2]]]};Ft("mid",[[-189.8,re+10,-26],[-196,re+6,-16],[-172,En,4],[-120,En,4],[-104,re+4,-4],Zn("bms",Ve,"mid")],"white",0,"Holder, gold contact outside, at the end without wires","Protection board BM");Ft("hm",[[-111,re+8,-38],[-104,re+7,-38],[-100,En+2,-24],Zn("bms",Ve,"bm")],"black",1,"Holder, black wire","Protection board B-");Ft("hp",[[-111,re+8,-34],[-106,re+6,-26],[-112,En,-8],[-122,En,12],[-122,re+6,26],[-113,re+7,28]],"red",1,"Holder, red wire","Fuse holder, end tab");Ft("fb",[[-102,re+9.4,34],[-102,re+9,42],[-74,En+1,42],[-70,En+1,18],[-86,re+6,10],Zn("bms",Ve,"bp")],"red",1,"Fuse holder, side tab","Protection board B+");Ft("ps",[Zn("bms",Ve,"pp"),[-50,re+6,2],[-48,En,22],[-66,En,40],[-68,re+5,54],[-59,re+5,56]],"red",1,"Protection board P+","Switch, one tab");Ft("sb",[[-33,re+5,56],[-24,re+5,56],[-14,En,48],[-6,6,30],...io("J4")],"red",1,"Switch, other tab","BAT row, J4");Ft("pg",[Zn("bms",Ve,"pm"),[-48,re+7,-8],[-43,En+1,12],[-40,2,34],[-20,7,32],...io("G2")],"black",1,"Protection board P-","GND row, G2");Ft("ip",[Zn("buck",hr,"ip"),[8,re+6,66],[0,re+9,52],[-1,7,34],...io("K4",11)],"red",1,"BAT row, K4","5V module IN+");Ft("im",[Zn("buck",hr,"im"),[9,re+7,47],[0,4,34],...io("J2",6)],"black",1,"GND row, J2","5V module IN-");Ft("op",[Zn("buck",hr,"op"),[44,re+7,68],[48,re+9,44],[28,10,36],[-6,12,30],...io("F4",12)],"red",1,"5V module OUT+","5V row, F4");Ft("om",[Zn("buck",hr,"om"),[41,re+6,46],[28,4,35],[6,5,32],...io("L2",5)],"black",1,"5V module OUT-","GND row, L2");Ft("cb",[Zn("charge",to,"bat"),[-50,re+6,-46],[-46,En+2,-14],[-50,re+6,0],Zn("bms",Ve,"pp")],"red",1,"Charging board BAT","Protection board P+");Ft("cg",[Zn("charge",to,"gnd"),[-46,re+6,-60],[-42,En+2,-34],[-48,re+6,-12],Zn("bms",Ve,"pm")],"black",1,"Charging board GND","Protection board P-");Gi.motors.forEach(([e,t,n,i,s],r)=>{let[,o,a]=Ms[r],l=o<0?1:-1;[[t,n,"red"],[i,s,"black"]].forEach(([c,u,h],d)=>{let p=Wt(c,-2.6),_=d1(r,d),x=(_[2]-a)*0.55,f=l<0?[[40,-6,p[2]],[48,En+1,(p[2]+a)/2+x]]:[[41,-6,p[2]],[44,En,Math.sign(a)*34+x*0.5],[0,En,Math.sign(a)*38+x*0.5],[-40,En+1,a+x]];Ft("m"+r+d,[_,[_[0]+l*7,_[1]+0.6,_[2]],...f.reverse(),p],h,1,e+" motor, "+(d?"tab 2":"tab 1"),`Driver ${r<2?1:2}, ${u} ${Gt(c)}`)})});for(let[e,t]of[["",Vt],["t",Qo]]){let n=Object.fromEntries(jo.map((c)=>[c[0],c[1]])),i=e?-6.2:6,s=(c)=>Wt(c,-2.5),r=e?-5.6:-6.4,o=(c,u=s(c)[0])=>[[u,i,27],[u,r,s(c)[2]+6],s(c)],a=(c)=>ir(n[c],t),l=(c)=>sr(n[c],t);Ft(e+"wl2",[a("w1"),[n.w1+2,t,33],[n.w2-8,t,33],a("w2")],"red",0,"White light 1, resistor","White light 2, resistor",1),Ft(e+"wl",[a("w2"),[-18,t,33],...o("E4")],"red",0,"White light 2, resistor","5V row, T4",1),Ft(e+"ws2",[l("w1"),[n.w1+8,t,51],[n.w2-6,t-(e?-1.6:1.6),53],l("w2")],"white",0,"White light 1, short leg","White light 2, short leg",1),Ft(e+"ws",[l("w2"),[n.w2+4,t,48],...o("I6")],"white",0,"White light 2, short leg","ESP32 pin 18, P6",1),Ft(e+"rs2",[a("r2"),[n.r2-6,t,34],[n.r1+5,t,36],a("r1")],"yellow",0,"Red light 2, resistor","Red light 1, resistor",1),Ft(e+"rs",[a("r1"),[4,t,36],...o("J6")],"yellow",0,"Red light 1, resistor","ESP32 pin 19, O6",1),Ft(e+"rg2",[l("r2"),[n.r2,t,50],[n.r1+9,t-(e?-1.6:1.6),52],l("r1")],"black",0,"Red light 2, short leg","Red light 1, short leg",1),Ft(e+"rg",[l("r1"),[n.r1+4,t,44],[10,t,30],...o("K2")],"black",0,"Red light 1, short leg","GND row, N2",1),Ft(e+"ol",[ir(-28,t),[-31,t,34],[-31,i,27],[-29,r,19],[-21.6,r,6],[-21.6,r,-10],s("C16")],"orange",0,"Left yellow light, resistor","ESP32 pin 13, V16",1),Ft(e+"or",[ir(28,t),[20,t,35],...o("O6")],"blue",0,"Right yellow light, resistor","ESP32 pin 23, J6",1),Ft(e+"og2",[sr(-28,t),[-14,t,50],[12,t-(e?-1.6:1.6),52],sr(28,t)],"black",0,"Left yellow light, short leg","Right yellow light, short leg",1),Ft(e+"og",[sr(28,t),[26,t,44],[10,t,38],...o("M2")],"black",0,"Right yellow light, short leg","GND row, L2",1),Ft(e+"bl1",[ir(ii,t),[-22,t,34],[-27,i,27],[-27,r,19],s("C4")],"red",0,"Resistor on the long leg","5V row, V4",1),Ft(e+"bl2",[sr(ii,t),[ii+3,t,44],[-16,i,30],[-20.5,r,23],s("C2")],"black",0,"Short leg","GND row, V2",1)}var st=["board","ruler","sockEsp","sockDrv","joints","marks","rails","railDots","caps","links"],en=(e)=>e.map((t)=>"w_"+t),Hl=1.9,vs=(e,t={})=>({play:{d:e.length*Hl+0.6,f:(n)=>{let i=null;if(e.forEach((s,r)=>{let o=r*Hl,a=Z["w_"+s],[l,c,u]=a.children,h=l.geometry.index.count,d=ln[s];if(a.visible=n>o,l.geometry.setDrawRange(0,Math.floor(h*Me(n,o+0.35,o+1.2)/60)*60),c.visible=n>o+0.2,u.visible=n>o+1.25,d.under){for(let[p,_]of[[c,o+0.02],[u,o+1.2]])if(n>_&&n<_+0.42)i=p.position}}),Z.iron.visible=!!i)em(i.x,i.z,0,-3);t.also?.(n)}},say:(n)=>{let i=Math.min(e.length-1,Math.floor(n/Hl)),s=ln[e[i]];return n>=e.length*Hl+0.5?[]:[[`${i+1} of ${e.length}: ${s.from} to ${s.to}`,...t.cap||[0,-4,jt(t.row||10)]]]}}),mi=(e,t,n,i=16)=>[e,t,i,n],Wl=[mi("Battery holder",-150,-66),mi("Fuse",-92,28,8),mi("Protection board",-76,-6,4)],lr=[262,158,4,-74];var Ke=(e,t,n)=>{let i=Zn(e,t,n);return[i[0],i[1]+0.4,i[2]]},Sm=(e)=>Wt(e,0.5),$n=(e)=>`<table><tr><th>Wire</th><th>From</th><th>To</th></tr>${e.map((t)=>`<tr><td>${ln[t].col}</td><td>${ln[t].from}</td><td style="font-weight:400">${ln[t].to}</td></tr>`).join("")}</table>`,Sn=(e)=>`<div class="box ok"><b>Check</b>${e}</div>`,Ht=(e)=>`<div class="box no"><b>Careful</b>${e}</div>`,Rt=(e)=>`<ol class="do">${e.map((t)=>`<li>${t}</li>`).join("")}</ol>`,Ti=(e)=>`<table><tr><th>Red tip, black tip</th><th>Must show</th></tr>${e.map(([t,n,i])=>`<tr><td>${t}</td><td class="${i||"y"}" style="white-space:nowrap">${n}</td></tr>`).join("")}</table>`,Jr=(e,t,n)=>`<figure><img src="../img/${e}.jpg" alt="" width="200" height="200"><figcaption><b>${t}</b>${n}</figcaption></figure>`,m1="Turn the board over: text 5X7CM at the back, X at the USB end. The hole names here are the letters <b>on that side</b>.",Bt=["holder","fuse","bms","switch","buck","charge"],Om=en(["mid"]),Fm=[...Om,...en(["hm","hp","fb"])],Bm=[...Fm,...en(["ps","sb","pg"])],km=[...Bm,...en(["cb","cg"])],zm=[...km,...en(["ip","im"])],cn=[...zm,...en(["op","om"])],Ei={gold:[-115.4,re+12,-46],spring:[-118,re+14,-26],mid:[-190.4,re+11,-26]},ft=Object.fromEntries(Object.entries(hr).map(([e,[,t,n]])=>[e,[26+t,re+2,58+Math.sign(n)*4.06]])),nt=(e,t)=>[Nt(tr+e),13.4,jt(t)],pn=(e)=>Wt(e,-2.9),ur=[286,180,4,-68],Qr=[206,156,6,-112],Xu=null,un=(e)=>{let t=Z.switch.children[0];Xu=!!e,t.children[2].rotation.z=e?0.27:-0.27,t.children.find((n)=>n.name=="lit").visible=e},Rs=(e,t,n)=>{Z.press.visible=e>t&&e<n+0.7,Z.press.position.set(-51.5,re+16+22*(1-Me(e,t,n))+22*Me(e,n+0.2,n+0.7),56)},Gm=[["5V","A4",-5,0],["BAT","P4",6,0],["GND","P2",6,0],["3V3","I10",7,0]].map(([e,t,n])=>{let i=Wt(t,-4);return[e,i[0]+n,i[1],i[2]]}),Wn=[{h:"Your power parts",t:`<div class="pics">${Jr("bms","Protection board","HX-2S-JH20. P-, P+ on one end, B-, BM, B+ on the other")}${Jr("charge","Charging board","2S, 2A. BAT and GND at the end without USB")}${Jr("buck","5V module, back side","The names are only on the back")}${Jr("fuse","Fuse holder","one tab at the end, one on the side")}${Jr("switch","Switch","I is on, O is off")}${Jr("holder","Battery holder","spring is minus, gold contact is plus")}</div>`+Sn("These are your own photos, and all of them match the plan.")+Ht("<b>You need 2 batteries of the same kind.</b> Your LetStore receipt shows only 1 EVE 18650 2500 mAh. Do not mix it with another brand, size or an old battery.")+Rt(["Unscrew the fuse holder and check that a <b>5A</b> fuse is inside.","Keep the batteries out until step 13."]),on:[...st,...Bt],far:1,view:lr,lab:[...Wl,mi("Switch",-46,56,12),mi("5V module",26,72,0),mi("Charging board",-76,-72,4)],play:{d:2.6,f:(e)=>Bt.forEach((t,n)=>nn(Z[t],(1-Me(e,n*0.3,n*0.3+0.8))*50))}},{h:"Add the middle wire to the holder",t:`<figure class="map"><svg viewBox="0 0 620 540" role="img" aria-label="Your battery holder from above with the battery directions, and its end from outside with the gold contact for the white wire"><rect width="620" height="540" fill="#1b1438"/><image href="../img/holder-map.jpg" width="270" height="520"/>${[[31,"+","-"],[144,"-","+"]].map(([e,t,n])=>`<rect x="${e}" y="84" width="92" height="336" rx="9" fill="#2f9e52" fill-opacity=".42" stroke="#7cf29a" stroke-width="3"/>${[[112,t],[392,n]].map(([i,s])=>`<circle cx="${e+46}" cy="${i}" r="22" fill="${s=="+"?"#d42b3a":"#15151a"}" stroke="#fff" stroke-width="2"/><text x="${e+46}" y="${i+11}" font-size="33">${s}</text>`).join("")}`).join("")}<g font-size="24"><rect x="290" y="14" width="320" height="44" fill="#ff5d73"/><text x="450" y="44" style="fill:#1a1230">red +, to the fuse</text><rect x="290" y="68" width="320" height="44" fill="#c9c5dd"/><text x="450" y="98" style="fill:#1a1230">black -, to B-</text><text x="450" y="196">The other end,</text><text x="450" y="226">from outside</text></g><image href="../img/holder-end.jpg" x="290" y="246" width="320" height="162"/><path d="M193 474H529V358" fill="none" stroke="#ffc857" stroke-width="4" stroke-dasharray="9 7"/><circle cx="193" cy="474" r="17" fill="none" stroke="#ffc857" stroke-width="5"/><circle cx="529" cy="325" r="33" fill="none" stroke="#ffc857" stroke-width="6"/><rect x="290" y="486" width="320" height="44" fill="#fff"/><text x="450" y="516" font-size="24" style="fill:#1a1230">solder white wire here</text></svg></figure>`+Rt(["Batteries out. Look at the end <b>without</b> the red and black wires.","Outside there is only <b>one gold contact</b>, shaped like a flower. Inside, the thin spring wire joins it to the other slot.","Multimeter on <b>200 Ω</b>: one tip on this gold contact, the other on the spring at the same end. It must show <b>00.0 to 03.0</b>.","Put a little flux and solder on the gold contact. Then solder a thin wire to it, about 15 cm. White, or any rainbow color.","Touch it for only 2 seconds, then let it cool. The plastic melts and the contact can get loose.","Cover <b>both ends</b> of the holder with thick tape or hot glue."])+Sn("The gold contact still sits tight, and the white wire is not connected to the red or the black wire. The multimeter shows only a 1.")+Ht("Do not solder on the spring. Solder does not stick well to it, and heat makes it soft.")+'<div class="box no"><b>The car base is metal</b>At the wire end, 2 gold contacts and 2 metal pins stick out. If they touch the base, the batteries can short circuit. That is why both ends need tape or glue.</div>',on:[...st,...Bt,...Om],far:1,view:lr,lab:Wl,...vs(["mid"],{cap:[-140,12,10]})},{h:"Connect the holder to the protection board",t:Rt(["Batteries still out.","Put a piece of heat shrink on each wire <b>before</b> you solder it to the fuse holder.","Black wire of the holder to <b>B-</b>.","Red wire of the holder to the end tab of the fuse holder. Then a red wire from the side tab to <b>B+</b>.","White wire from the single gold contact to <b>BM</b>.","Put the 5A fuse in its holder."])+$n(["hm","hp","fb","mid"])+Ht("B- and B+ must never be swapped. Pull the heat shrink over both fuse tabs."),on:[...st,...Bt,...Fm],far:1,view:lr,lab:Wl,...vs(["hm","hp","fb","mid"],{cap:[-130,14,56]})},{h:"Connect the switch and the board",t:Rt(["Take the ESP32 and both drivers out of the solder board.","Red wire from <b>P+</b> to one switch tab. Red wire from the other tab to hole <b>J4</b>, the BAT row.","Black wire from <b>P-</b> to hole <b>G2</b>, the GND row.","These hole names are on the <b>top</b> side. Solder them underneath to the bare wire.","Heat shrink on both switch tabs."])+$n(["ps","sb","pg"])+Ht("Use the thick red and black wire here, not rainbow wire."),on:[...st,...Bt,...Bm],far:1,view:lr,lab:[...Wl,mi("Switch",-46,56,12)],...vs(["ps","sb","pg"],{cap:[-110,14,66]})},{h:"Connect the charging board",t:Rt(["Use the end <b>without</b> the USB port. It says BAT on one side and GND on the other.","Red wire from <b>BAT</b> to <b>P+</b>. It shares P+ with the switch wire.","Black wire from <b>GND</b>, beside BAT, to <b>P-</b>."])+$n(["cb","cg"])+Sn("It charges both batteries through USB-C later. It can also wake up the protection board.")+Ht("There is a second GND beside the USB port. Do not use that one, and leave VIN empty."),on:[...st,...Bt,...km],far:1,view:lr,lab:[mi("Protection board",-76,-6,4),mi("Charging board",-76,-72,4)],...vs(["cb","cg"],{cap:[-110,14,30]})},{h:"Connect the input of the 5V module",t:Rt(["Turn the 5V module over and read the names on its <b>back</b>. The arrow goes from IN to OUT. Write + and - on the front with a pen, because the sides change when you turn it.","Front side: the gray <b>4R7</b> block is near the OUT end. Each name has 2 holes, and you can use either one.","Red wire from hole <b>K4</b>, the BAT row, to <b>IN+</b>.","Black wire from hole <b>J2</b>, the GND row, to <b>IN-</b>."])+$n(["ip","im"]),on:[...st,...Bt,...zm],far:1,view:lr,lab:[mi("5V module",26,74,0)],...vs(["ip","im"],{cap:[-60,14,70]})},{h:"Connect the output of the 5V module",t:Rt(["Red wire from <b>OUT+</b> to hole <b>F4</b>, the 5V row.","Black wire from <b>OUT-</b> to hole <b>L2</b>, the GND row.","Batteries, ESP32 and drivers stay <b>out</b>. The next steps test everything."])+$n(["op","om"])+Ht("F4 is the 5V row and K4 is the BAT row. Look twice before you solder."),on:[...st,...Bt,...cn],far:1,view:lr,lab:[mi("5V module",26,74,0)],...vs(["op","om"],{cap:[-60,14,70]})},{h:"Measure 1: get the multimeter ready",t:'<figure class="map"><img src="../img/dmm.jpg" alt="The DT-830B multimeter with its red and black test wires" width="560" height="437" style="display:block;width:100%;height:auto"></figure>'+Rt(["Black wire into <b>COM</b>, the bottom hole. Red wire into <b>VΩmA</b>, the middle hole.","Turn the dial to <b>200</b> in the green Ω part, straight down from OFF.","Touch the 2 metal tips together, then take them apart."])+Ti([["Tips together","00.0 to 02.0"],["Tips apart","1, alone on the left"]])+'<div class="box"><b>How to read it</b>A number with a dot, like 00.4, means <b>connected</b>. A single 1 on the left means <b>not connected</b>.</div>'+Ht("Never use the 10A hole, and never measure batteries while the dial is on Ω.")+'<p style="margin-top:12px;color:var(--mut)">This is the DT-830B from your shopping list. It has no beep. If yours is a different one, tell me.</p>',on:["dmm"],far:1,view:[150,104,2,6],lab:[],...xt([[[36,2,8],[38.6,2,8.6],"00.4",!0,[],"tips together","00.0 to 02.0"],[[20,2,8],[56,2,8.6],"1",!1,[],"tips apart","only a 1"]],{from:Lu,spot:[-36,-9,0],scale:0.72,size:1.3,cap:[36,6,-36],good:[36,6,-25],rest:[[20,2,8],[56,2,8.6]]})},{h:"Measure 2: the battery wires",t:Rt(["Batteries, ESP32 and drivers <b>out</b>. No USB cable. Fuse in.","Dial on <b>200 Ω</b>. Follow the picture, one test at a time.","Press the tip on shiny metal or solder, not on plastic."])+'<div class="box"><b>Your number will be different</b>The number on the 3D meter is only an example. Any number in the green <b>Good</b> range is fine. Touch the 2 tips together first and remember that number: your result should be less than 1 above it.</div>'+Ti([["Gold contact at the red wire end, B+","00.0 to 03.0"],["Spring at the same end, B-","00.0 to 03.0"],["Gold contact at the other end, BM","00.0 to 03.0"],["Charging board BAT, P+","00.0 to 03.0"],["Charging board GND, P-","00.0 to 03.0"]])+Ht("Only a 1? That wire has no contact. In the first test, check the <b>fuse</b> first. Then heat the solder on both ends again.")+'<button class="fx" data-fix="batt">Test 1 shows only a 1: find the fault</button>',on:[...st,...Bt,...cn,"dmm"],far:1,view:Qr,lab:[],...xt([[Ei.gold,Ke("bms",Ve,"bp"),"00.6",!0,["w_hp","w_fb"],"holder + to B+, through the fuse"],[Ei.spring,Ke("bms",Ve,"bm"),"00.4",!0,["w_hm"],"holder - to B-"],[Ei.mid,Ke("bms",Ve,"mid"),"00.5",!0,["w_mid"],"middle wire to BM"],[Ke("charge",to,"bat"),Ke("bms",Ve,"pp"),"00.4",!0,["w_cb"],"charging board BAT to P+"],[Ke("charge",to,"gnd"),Ke("bms",Ve,"pm"),"00.4",!0,["w_cg"],"charging board GND to P-"]],{cap:[-112,24,-76]})},{h:"Measure 3: the switch and the 5V module",t:Rt(["Same setting, <b>200 Ω</b>. Batteries still out.","Red tip on <b>P+</b>, black tip on <b>IN+</b>. Press the switch on, then off.","Then P- and IN-. The switch does not matter there."])+Ti([["P+, IN+, switch <b>on</b>","00.0 to 03.0"],["P+, IN+, switch <b>off</b>","1"],["P-, IN-","00.0 to 03.0"]])+Sn("This tests the switch, the BAT row, the GND row and 5 wires at once.")+Ht("Always a 1? Check the 2 switch tabs, then J4 and K4. Never a 1? The 2 switch tabs touch each other.")+'<button class="fx" data-fix="plus">P+ to IN+ shows only a 1: find the fault</button><button class="fx" data-fix="minus">P- to IN- shows only a 1: find the fault</button>',on:[...st,...Bt,...cn,"dmm"],far:1,view:ur,lab:[],...xt([[Ke("bms",Ve,"pp"),ft.ip,"00.6",!0,["w_ps","w_sb","w_ip"],"P+ to IN+, switch on"],[Ke("bms",Ve,"pp"),ft.ip,"1",!1,[],"P+ to IN+, switch off"],[Ke("bms",Ve,"pm"),ft.im,"00.4",!0,["w_pg","w_im"],"P- to IN-"]],{before:(e)=>un(e<Qt+ht+0.5)})},{h:"Measure 4: no short on the battery side",t:Rt(["Same setting, <b>200 Ω</b>. Switch <b>off</b>, batteries out.","Now these places must <b>not</b> be connected.","The number may jump for 2 seconds. Wait until it stops."])+Ti([["B+, B-","1"],["BM, B-","1"],["B+, BM","1"],["P+, P-","1"]])+Sn("A number above 50 is also fine. The small chips can cause it.")+Ht("A number near 0 is a <b>short circuit</b>. Do not put in the batteries. Look for solder or a loose wire between the 2 places, and send me a photo."),on:[...st,...Bt,...cn,"dmm"],far:1,view:Qr,lab:[],...xt([[Ke("bms",Ve,"bp"),Ke("bms",Ve,"bm"),"1",!1,[],"B+ and B-"],[Ke("bms",Ve,"mid"),Ke("bms",Ve,"bm"),"1",!1,[],"BM and B-"],[Ke("bms",Ve,"bp"),Ke("bms",Ve,"mid"),"1",!1,[],"B+ and BM"],[Ke("bms",Ve,"pp"),Ke("bms",Ve,"pm"),"1",!1,[],"P+ and P-"]],{cap:[-112,24,-76]})},{h:"Measure 5: no short on the solder board",t:Rt(["Same setting, <b>200 Ω</b>. Switch off. ESP32, drivers and batteries <b>out</b>.","Turn the solder board over, USB end to the left. Touch the <b>bare wire</b> of each row.","Red tip on the first name, black tip on the second."])+"<table><tr><th>Row underneath</th><th>Letters</th></tr><tr><td>5V, row 4</td><td>R to X</td></tr><tr><td>BAT, row 4</td><td>I to P</td></tr><tr><td>GND, row 2</td><td>I to X</td></tr><tr><td>3V3, row 10</td><td>P to W</td></tr></table>"+Ti([["BAT, GND","1"],["5V, GND","1"],["BAT, 5V","1"],["3V3, GND","1"],["BAT, 3V3","1"],["5V, 3V3","1"]])+Sn("A number above 50 is also fine. This also tests the 10 driver wires you already soldered in Part 3. They are not in this picture.")+Ht("Near 0 is a short circuit. For <b>3V3 and GND</b>, look first at G8 and G9, then at A12 and A13. Do not put in the batteries."),on:[...st,"dmm"],flip:1,far:1,view:[158,92,2,-18],lab:Gm,...xt([["K4","K2","BAT and GND"],["D4","D2","5V and GND"],["J4","F4","BAT and 5V"],["E10","E2","3V3 and GND"],["L4","H10","BAT and 3V3"],["C4","C10","5V and 3V3"]].map(([e,t,n])=>[pn(e),pn(t),"1",!1,[],n]),{sg:-1,spot:[-72,22,-4],size:1,cap:[0,-4,-34],good:[0,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{h:"Measure 6: put in the batteries",t:Rt(["Do this only when measure 1 to 5 are <b>all good</b>.","Turn the board back. ESP32 and drivers <b>out</b>, switch <b>off</b>. No metal or wire may lie under the board.","First turn the dial to <b>20</b> in the white <b>DCV</b> part.","The two batteries point <b>opposite ways</b>. The flat end goes to the spring. Nothing may get warm."])+Ti([["B+, B-","6.4 to 8.4"],["BM, B-","3.2 to 4.2, half of it"],["P+, P-","same as B+, B-"]])+'<div class="box"><b>B+ or BM is wrong?</b>Take both batteries out and do <b>not</b> plug in the charger. If BM shows about 0 or a small minus number, the battery between B- and BM is missing, empty or not touching. Measure each battery alone: 3.0 to 4.2 is good.</div><div class="box"><b>Only P+ and P- are low?</b>If B+ and BM are both good, the protection board is asleep. That is normal after the first connection. Plug a 5V charger into the USB-C port of the charging board for about 10 seconds, unplug it, then measure again.</div><button class="fx" data-fix="wake">Only P+ and P- are low: wake up the blue board</button><div class="box"><b>A minus sign?</b>The red and black tips are swapped. If they are not, a battery is the wrong way around: take both out.</div>'+Ht("Hot, smell or smoke: take the batteries out at once. The 2 tips must never touch each other here.")+'<button class="fx" data-fix="cell">A number is wrong: check the batteries</button>',on:[...st,...Bt,...cn,"cells","dmm"],far:1,view:Qr,lab:[],...xt([[Ke("bms",Ve,"bp"),Ke("bms",Ve,"bm"),"7.60",!0,[],"B+ and B-","6.4 to 8.4 V"],[Ke("bms",Ve,"mid"),Ke("bms",Ve,"bm"),"3.80",!0,[],"BM and B-","3.2 to 4.2 V"],[Ke("bms",Ve,"pp"),Ke("bms",Ve,"pm"),"7.60",!0,[],"P+ and P-","same as B+, B-"]],{from:an,to:Ct,lead:3.4,cap:[-112,24,-76],before:(e)=>Z.cells.children[0].children.forEach((t,n)=>{let i=Math.floor(n/3);t.position.y=(n%3?20.6:11.4)+40*(1-Me(e,1.1+i*0.9,2+i*0.9))})})},{h:"Measure 7: switch on, check 5V",t:Rt(["ESP32 and drivers still <b>out</b>. Dial on <b>20 DCV</b>.","Switch <b>on</b>.","Measure the input, then the output of the 5V module.","Switch off again."])+Ti([["IN+, IN-","6.4 to 8.4"],["OUT+, OUT-","4.8 to 5.2"]])+Ht("If OUT shows more than 5.3, switch off and stop. It would break the ESP32. Tell me the number.")+'<div class="box"><b>IN is good but OUT shows 0?</b>IN and OUT may be swapped. Read the names on the back of the module again.</div>',on:[...st,...Bt,...cn,"cells","dmm"],far:1,view:ur,lab:[],...xt([[ft.ip,ft.im,"7.60",!0,[],"IN+ and IN-","6.4 to 8.4 V"],[ft.op,ft.om,"5.02",!0,[],"OUT+ and OUT-","4.8 to 5.2 V"]],{to:Ct,lead:2,before:(e)=>un(e>0.9)})},{h:"Measure 8: start the ESP32",t:Rt(["Switch <b>off</b>. Push in the ESP32, USB to the left. Leave the drivers out.","<b>No USB cable</b> in the ESP32.","Switch on. The small red light on the ESP32 turns on.","Touch the pins on top of the ESP32. Use the GND in the <b>other</b> row, so the tips stay far apart."])+Ti([["3V3, GND","3.2 to 3.4"],["VIN, GND","4.8 to 5.2"]])+Ht("Never use the batteries and a USB cable in the ESP32 at the same time. Switch the car off first.")+Sn("Part 2 is done and measured. Switch off, and take the batteries out before you solder Part 3."),on:[...st,...Bt,...cn,"cells","esp","led","dmm"],far:1,view:[164,96,6,-20],lab:[],...xt([[nt(0,bt),nt(1,At),"3.30",!0,[],"3V3 and GND","3.2 to 3.4 V"],[nt(0,At),nt(1,bt),"5.02",!0,[],"VIN and GND","4.8 to 5.2 V"]],{to:Ct,lead:3.2,spot:[-74,-9,2],size:1,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:(e)=>{nn(Z.esp,22*(1-Me(e,0.3,1.5))),Z.led.visible=e>2,un(e>1.8)}})}];Ye("plate",(e)=>{let t=new mt;t.position.set(-26,18,-42),t.rotation.x=Fe,ki(t,34,13,1195924,(n)=>{for(let[i,s]of[["P-",8],["P+",26]])n.fillStyle="#c9ced4",n.fillRect(s-3,1.4,6,4.4),lt(n,i,s,9.4,4,"#fff")},1.6),e.add(t)});var cr=Ke("bms",Ve,"pp"),Ko=Ke("bms",Ve,"pm"),qu=(e)=>[e[0]+1.6,e[1],e[2]+0.8],wm=[[-58.1,re+5.5,56],[-33.9,re+5.5,56]],tc={end:[-112,re+7.4,28],side:[-102,re+9.4,33.6]},Mm=[-17,17.7,-38.7],Tm=[-35,17.7,-38.7],Bn=(e,t,n,i=[])=>[e,t,"00.6",!0,i,n,"00.0 to 05.0"],g1=[Bn(cr,qu(cr),"both tips on P+"),Bn(cr,wm[0],"P+ to the first switch tab",["w_ps"]),Bn(cr,wm[1],"P+ to the second switch tab",["w_ps"]),Bn(cr,ft.ip,"P+ to IN+",["w_ip"]),Bn(Ko,qu(Ko),"both tips on P-"),Bn(Ko,ft.im,"P- to IN-",["w_im"])],Vm=[Bn(Ei.gold,qu(Ei.gold),"both tips on the gold contact"),Bn(Ei.gold,tc.end,"gold contact to the end tab",["w_hp"]),Bn(Ei.gold,tc.side,"gold contact to the side tab",["w_hp"]),Bn(Ei.gold,Ke("bms",Ve,"bp"),"gold contact to B+",["w_fb"])],_1=[Bn(Mm,pn("J4"),"P+ to O4, under the board"),Bn(Mm,pn("K4"),"P+ to N4, under the board"),Bn(Tm,pn("G2"),"P- to R2, under the board"),Bn(Tm,pn("J2"),"P- to O2, under the board")];Vm.push(Bn(Ei.spring,Ke("bms",Ve,"bm"),"spring to B-",["w_hm"]),Bn(Ei.mid,Ke("bms",Ve,"mid"),"gold contact to BM",["w_mid"]));var b1=Z.cells.children[0].children.map((e)=>e.position.clone()),Gu=[[70,-2.3,62],[70,-2.3,74]],is=(e)=>Z.cells.children[0].children.forEach((t,n)=>{let i=Math.floor(n/3),s=e?e(i):0,r=b1[n];t.position.set(r.x+Gu[i][0]*s,r.y+Gu[i][1]*s+Math.sin(s*Fe)*34,r.z+Gu[i][2]*s)}),Ts=[[-128,-4,62],[-128,-4,74]],Es=(e,t,n,i,s)=>[e,t,n,!0,[],i,s],nc=(e)=>[...Ts,"0.00",!0,[],e,"",1],x1=[nc("take both batteries out"),Es([-45.4,re+10,16],[-112.8,re+10,16],"3.80","battery 1 alone","3.0 to 4.2 V"),Es([-114.6,re+10,48],[-47.2,re+10,48],"3.80","battery 2 alone","3.0 to 4.2 V")],v1=[nc("put both batteries back, opposite ways"),Es(Ke("bms",Ve,"mid"),Ke("bms",Ve,"bm"),"3.80","BM and B-","3.0 to 4.2 V"),Es(Ke("bms",Ve,"bp"),Ke("bms",Ve,"mid"),"3.80","B+ and BM","3.0 to 4.2 V"),Es(Ke("bms",Ve,"bp"),Ke("bms",Ve,"bm"),"7.60","B+ and B-","6.4 to 8.4 V")];Ye("plug",(e)=>{let t=new mt;t.position.set(-97,re+3.2,-56),k(t,Le(7,2.6,8.4,1),St,-1.5,0,0),k(t,Le(7,6,11,1.6),oe(15921902,0.5),-8,0,0),k(t,new Un(new Ln([[-9,0,-4],[-9,1,-14],[-6,0,-30],[6,-1,-52]].map(As)),40,1.8,12),oe(15921902,0.5)),e.add(t)});Ye("chled",(e)=>k(e,Le(2.4,1.2,1.6),oe(16724016,0.3,0,{emissive:16719904,emissiveIntensity:3}),-66,re+2.4,-50));var y1=(e)=>{un(!1);let t=Qt+ht,n=Me(e,t+0.1,t+1.2)*(1-Me(e,t+ht+0.1,t+ht+1.2));Z.plug.children[0].position.set(-97-10*(1-n),re+3.2+34*(1-n),-56),Z.plug.visible=n>0.01,Z.chled.visible=n>0.97},S1=[nc("switch off, batteries in"),[...Ts,"0.00",!0,["w_cb","w_cg"],"charger in, wait 10 seconds","",1],nc("charger out again"),Es(cr,Ko,"7.60","P+ and P-","6.4 to 8.4 V"),Es(cr,Ke("bms",Ve,"bm"),"7.60","P+ and B-","6.4 to 8.4 V"),Es(Ke("bms",Ve,"bp"),Ko,"7.60","B+ and P-","6.4 to 8.4 V")];Wn.push({hide:1,h:"",t:"",on:[...st,"bms","switch","buck",...en(["ps","sb","pg","ip","im","op","om"]),"dmm"],far:1,view:[200,124,12,-50],lab:[],...xt(g1,{plain:1,spot:[-126,-9,14],cap:[-50,24,-44],before:()=>un(!0)})},{hide:1,h:"",t:"",on:[...st,"plate","dmm"],flip:1,far:1,view:[160,104,7,-18],lab:Gm.slice(1,3),...xt(_1,{plain:1,sg:-1,spot:[-72,22,-4],size:1,cap:[26,-4,-36],good:[26,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{hide:1,h:"",t:"",on:["holder","fuse","bms",...en(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],...xt(Vm,{plain:1,cap:[-122,24,-76]})},{hide:1,h:"",t:"",on:["holder","cells","dmm"],far:1,view:[176,156,8,-112],lab:[],...xt(x1,{plain:1,to:Ct,rest:Ts,cap:[-90,24,-66],before:(e)=>is((t)=>Me(e,Qt+0.2+t*0.9,Qt+1.5+t*0.9))})},{hide:1,h:"",t:"",on:["holder","fuse","bms","cells",...en(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],...xt(v1,{plain:1,to:Ct,rest:Ts,cap:[-122,24,-76],before:(e)=>is((t)=>1-Me(e,Qt+0.2+t*0.9,Qt+1.5+t*0.9))})},{hide:1,h:"",t:"",on:[...st,...Bt,...cn,"cells","plug","chled","dmm"],far:1,view:[206,166,-2,-112],lab:[],...xt(S1,{plain:1,to:Ct,rest:Ts,cap:[-112,24,-86],before:y1})});for(let e of Wn.slice(0,-6)){let t=e.play.f;e.play.f=(n)=>{un(!1),is(),t(n)}}var qo=(e)=>Gi[e].map((t)=>t.id),ys=[qo("drvPower"),qo("drv3v3"),qo("standby"),qo("front"),qo("rear")],si=(e)=>en(ys.slice(0,e+1).flat()),w1=[94,88,2],Yo=(e,t,n)=>({h:t,t:n,on:[...st,...si(e),"iron"],flip:1,view:w1,lab:[],...vs(ys[e],{row:0.4})}),QT=ys.flat(),Xl=Ms.flatMap((e,t)=>[`m${t}0`,`m${t}1`]),Em=[284,138,4],Am=Ms.map(([e,t,n])=>[e,t,24,n-14]),Rm=(e)=>Wt(e,-2.9),M1=[["J16","R13","00.4","pin 32 to AIN1"],["F6","R4","00.4","RX2 to AIN1"],["E6","R14","00.5","pin 4 to STBY"],["R13","R12","1","AIN1 and AIN2"],["X11","X12","1","VM and VCC"],["X2","X3","1","VM and VCC"]].map(([e,t,n,i])=>[Rm(e),Rm(t),n,n!="1",[],i]),ot=[{h:"Battery power to the drivers",t:Rt(["Batteries <b>out</b>. Take the ESP32 and drivers out too.",m1,"Use the <b>thick</b> red and black wire. Solder each end onto the leg or the bare wire."])+$n(ys[0])+Ht("VM gets battery power. It sits right beside VCC, which gets only 3.3V. The solder must not touch both."),...{},...(({h:e,t,...n})=>n)(Yo(0,"",""))},Yo(1,"3.3V to the drivers",Rt(["Same side. Use rainbow wires: cut off the plugs and take off 3 mm of plastic.","Any color is fine. Orange is only for the picture.","Two wires can share one leg."])+$n(ys[1])+Sn("PWMA and PWMB stay on 3.3V all the time. The ESP32 controls the speed with the other pins.")),Yo(2,"The on signal",Rt(["One wire goes from the ESP32 to driver 2, and one more from there to driver 1.","With this signal the motors stay off until the ESP32 is ready."])+$n(ys[2])),Yo(3,"Signals for the front wheels",Rt(["4 thin wires from the back row of the ESP32 to driver 1.","Do one wire, then check it on the picture, then do the next."])+$n(ys[3])),Yo(4,"Signals for the rear wheels",Rt(["4 thin wires from the front row of the ESP32 to driver 2."])+$n(ys[4])+Ht("RX2 is pin 16 and TX2 is pin 17. Do not use RX0 or TX0.")),{h:"Check all the wires",t:Rt(["Nothing plugged in, batteries out. Multimeter on <b>200 Ω</b>.","Press the gold button. It shows <b>one place at a time</b>, and you tell it what your multimeter shows.","You can stop any time. Your ticks are saved."])+Ht("Do not skip the second half. Battery power on a 3.3V pin breaks the ESP32 and the drivers."),on:[...st,...si(4),"dmm"],flip:1,far:1,view:[158,92,2,-18],lab:[],...xt(M1,{sg:-1,spot:[-72,22,-4],size:1,cap:[0,-4,-34],good:[0,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{h:"Prepare the 4 motors",t:'<figure class="map"><svg viewBox="0 0 704 784" role="img" aria-label="Your motor with the logo side up and the black end to you: tab 1 is left, tab 2 is right"><image href="../img/motor-tabs.jpg" width="704" height="784"/><g font-size="38"><circle cx="246" cy="620" r="50" fill="none" stroke="#ff5d73" stroke-width="8"/><circle cx="600" cy="560" r="50" fill="none" stroke="#fff" stroke-width="8"/><rect x="16" y="700" width="262" height="60" fill="#ff5d73"/><text x="147" y="743" style="fill:#1a1230">tab 1, red</text><rect x="410" y="700" width="280" height="60" fill="#fff"/><text x="550" y="743" style="fill:#1a1230">tab 2, black</text></g></svg></figure>'+Rt(["Lay the motor with the <b>logo side up</b>. That is the side without screws. Turn the black end towards you.","Now you see 2 copper tabs, left and right of the clear strap. <b>Left is tab 1, right is tab 2.</b> Do it the same way on all 4 motors.","Lay one capacitor marked <b>104</b> on the clear strap. Put one leg in the hole of each tab.","Cut 4 red and 4 black wires, <b>20 cm</b> each, and take 3 mm of plastic off both ends. Use the thick wire (22AWG).","Red wire in tab 1, black wire in tab 2. Solder each tab for only <b>2 seconds</b>, because the strap melts.","Put a little hot glue on both tabs, so nothing pulls on them. They <b>break easily</b>."])+'<button class="fx" data-scene="cut">Show me: cut the wires, 20 cm</button><div class="box"><b>Why 20 cm?</b>In the car, the longest way from a motor to the board is about 10 cm. The rest lets you turn the board over to solder. For all 8 you need 80 cm of red and 80 cm of black. Not enough wire? 15 cm also works, but do not go shorter.</div>'+Sn("The 104 capacitor has no direction.")+Ht("The legs must not touch the <b>silver metal</b>. Keep the wires and the glue away from the <b>small pin in the middle</b>, because it turns."),on:["mbig","mbcap","mbred","mbblk","mbdot","mbglue","iron2"],far:1,view:[104,80,2],lab:[],say:(e)=>{let[t,n]=no,i=[["Tab 1, left",t[0]-13,t[1],t[2]-1],["Tab 2, right",n[0]+13,n[1],n[2]-1]],s=e<1.4?"Logo side up, black end to you":e<3?"1. Capacitor 104 on the clear strap":e<4.6?"2. Red wire in tab 1":e<6.2?"3. Black wire in tab 2":e<9.6?"4. Solder both tabs, 2 seconds each":"5. Hot glue on both tabs";if(e<1.4)i.push(["This pin turns, keep it free",0,re+4,22.5]);return[...i,[s,0,re,32]]},play:{d:11.4,f:(e)=>{let t=(u,h,d=26)=>{Z[u].visible=e>h,nn(Z[u],d*(1-Me(e,h,h+1.1)))};nn(Z.mbig,30*(1-Me(e,0,0.9))),t("mbcap",1.4);for(let[u,h,d]of[["mbred",3,-1],["mbblk",4.6,1]])Z[u].visible=e>h,Z[u].position.set(d*30*(1-Me(e,h,h+1.1)),12*(1-Me(e,h,h+1.1)),0);let n=e<7.8?0:1,i=6.2+n*1.6,s=e-i,r=24*(1-Me(s,0,0.4))+24*Me(s,1.25,1.6),o=Z.iron2.children[0],[a,l,c]=no[n];Z.iron2.visible=e>6.2&&e<9.4,o.position.set(a+(n?1:-1)*r*0.5,l+0.6+r,c),_s(o,n?-0.8:0.8,-1,-0.25),ei("mbdot").forEach((u,h)=>{u.visible=e>6.2+h*1.6+0.9}),Z.mbglue.visible=e>9.6,ei("mbglue").forEach((u,h)=>{let d=Me(e,9.6+h*0.7,10.4+h*0.7);u.visible=d>0.01,u.scale.set(0.85*d,0.55*d,0.8*d)})}}},{h:"Connect the motors",t:Rt(["Red is tab 1 and black is tab 2, like in step 7. Solder the other ends on the underside, in column <b>A</b> there. The names in the table are underside letters.","Front is the end of the car with the white lights.","Hot glue the 8 wires to the edge of the board."])+$n(Xl)+Sn("If a wheel turns the wrong way later, we change it in the software. You do not have to solder again."),on:[...st,...si(4),"motors","mcaps",...en(Xl)],far:1,view:Em,lab:Am,...vs(Xl,{cap:[0,14,60]})},{h:"Plug in the drivers and switch on",t:Rt(["Switch off. Push in the <b>ESP32</b> and <b>both drivers</b>. The gold part on each driver is closest to you, and PWMA is beside the ESP32.","Put the car on something, so the wheels hang free.","Batteries in, switch on. Hold a finger near the drivers for 10 seconds.","Measure on 20 V."])+Ti([["5V row, GND row","4.8 to 5.2"],["3V3 row, GND row","3.2 to 3.4"]])+Sn("The motors do <b>not</b> turn yet. That is right, because there is no software on the ESP32.")+Ht("If a driver gets hot, switch off at once and check its direction."),on:[...st,...si(4),"motors","mcaps",...en(Xl),"esp","drv","led"],far:1,view:Em,lab:Am,play:{d:4.4,f:(e)=>{nn(Z.esp,22*(1-Me(e,0.3,1.4))),ei("drv").forEach((t,n)=>{t.position.y=12.5+22*(1-Me(e,1.2+n*0.6,2.3+n*0.6))}),Z.led.visible=e>3.5}}}],Wi=["wl2","wl","ws2","ws"],Ss=["rs2","rs","rg2","rg"],ws=["ol","or","og2","og"],T1=[...st,...si(4)];Ye("cutrule",(e)=>{let t=k(e,new Hn(212,20),oe(16777215,0.6,0,{map:yn(212,20,(n)=>{n.fillStyle="#ffc857",n.fillRect(0,0,212,20),n.fillStyle="#1a1230";for(let i=0;i<=200;i+=5)n.fillRect(6+i-0.2,0,0.4,i%10?3.4:6);for(let i=0;i<=20;i++)if(i%5==0||i%1==0)lt(n,String(i),6+i*10,i%5?10:11.4,i%5?4.4:7.4,"#1a1230")},8)}),0,re+0.3,12);t.rotation.x=-Fe/2});var Yu=(e)=>-4-e*7;Ye("cutw",(e)=>{for(let t=0;t<8;t++){let n=new mt,i=oe(t%2?7632010:ic.red,0.45),s=(r,o,a,l)=>{let c=k(n,qe(r,o,14),a,l,0,0);return c.rotation.z=Fe/2,c};if(n.position.set(0,re+1.2,Yu(t)),s(0.95,194,i,0),s(0.55,200,Vr,0),s(1,3,i,-98.5),s(1,3,i,98.5),!t)s(0.95,60,i,130);e.add(n)}});Ye("cutter",(e)=>{let t=new mt;for(let n of[-1,1]){let i=new mt;k(i,Le(2,3,14,0.4),St,0,0,5),k(i,Le(4,5,34,1.6),oe(14688300,0.5),n*1.5,0,28),i.name="arm",t.add(i)}e.add(t)});var E1=ot.length;ot.push({hide:1,h:"",t:"",on:["cutrule","cutw","cutter"],far:1,view:[244,110,0],lab:[["0",-100,re,27],["20 cm",100,re,27]],say:(e)=>[[e<1.6?"1. Lay the red wire along a ruler":e<3?"2. Cut it at 20 cm":e<4.8?"3. Take 3 mm of plastic off both ends":e<7.6?"4. Make 4 red and 4 black wires":"Done: 4 red and 4 black, 20 cm each",0,re,40]],play:{d:8.4,f:(e)=>{let t=ei("cutw"),n=t[0].children;t.forEach((r,o)=>{r.visible=!o||e>4.8+o*0.34,r.position.x=o?0:230*(1-Me(e,0,1.4)),r.position.z=Yu(o)+(o?30*(1-Me(e,4.8+o*0.34,5.3+o*0.34)):0);for(let[a,l]of[[2,-1],[3,1]]){let c=o?1:Me(e,3.2,4.4);r.children[a].position.x=l*(98.5+c*14),r.children[a].visible=c<0.98}}),n[4].position.x=130+70*Me(e,2.6,3.4),n[4].visible=e<3.4;let i=Z.cutter.children[0],s=1-Me(e,2,2.4)+Me(e,2.8,3.2);Z.cutter.visible=e>1.5&&e<3.6,i.position.set(100,re+3+26*(1-Me(e,1.5,2))+30*Me(e,3,3.6),Yu(0)+1),i.children.forEach((r,o)=>{r.rotation.y=(o?1:-1)*(0.05+0.32*s)})}}});var eo=(e,t)=>{let n=24*(1-Me(t,0,0.28))+24*Me(t,0.78,1),i=Z.iron2.children[0];if(Z.iron2.visible=t>0&&t<1,!Z.iron2.visible)return!1;return i.position.set(e[0]+n*0.5,e[1]-0.6-n,e[2]+n*0.25),_s(i,-0.5,1,-0.3),!0},Vu=(e,t,n,i=26)=>{Z[e].visible=t>n,nn(Z[e],-i*(1-Me(t,n,n+0.8)))},ni=3,Hm={wl:"T4",ws:"P6",rs:"O6",rg:"N2",bl1:"V4",bl2:"V2",ol:"V16",or:"J6",og:"L2"},A1={ol:"left light to V16",or:"right light to J6",og2:"join the 2 short legs",og:"black wire to L2",wl2:"join the 2 resistors",wl:"red wire to T4",ws2:"join the 2 short legs",ws:"white wire to P6",rs2:"join the 2 resistors",rs:"yellow wire to O6",rg2:"join the 2 short legs",rg:"black wire to N2",bl1:"red wire to V4",bl2:"black wire to V2"},sc=(e,t=0,n=0)=>{let i=(s)=>{let r=Math.max(0,Math.min(e.length-1,Math.floor((s-t)/ni)));return[e[r],s-t-r*ni,r]};return{d:t+e.length*ni+0.4+n,f:(s)=>{let r=!1;if(e.forEach((o,a)=>{let l=s-t-a*ni,[c,u,h]=Z["w_"+o].children,d=c.geometry.index.count;if(Z["w_"+o].visible=l>0,c.geometry.setDrawRange(0,Math.floor(d*Me(l,0.7,1.7)/60)*60),u.visible=l>0.45,h.visible=l>2.3,l>0&&l<ni)r=eo(l<1.4?ln[o].a:ln[o].b,l<1.4?l/0.9:(l-1.6)/1.2)||r}),!r)Z.iron2.visible=!1},zoom:(s)=>{let[r,o]=i(s),a=Hm[r];return o<1.5?[{p:ln[r].a,w:24,low:1,q:ln[r].from}]:[{p:ln[r].b,w:a?19:24,low:1,q:a?`Solder on ${a}`:ln[r].to,marks:a?[[a,1.4,...ln[r].b]]:[]}]},say:(s)=>{let[r,,o]=i(s);return s>t+e.length*ni+0.2?[]:[[`${o+1} of ${e.length}: ${A1[r]}`,0,Vt,92]]}}},ql=[100,124,-31],Hi=(e,t,n=0,i=0)=>[e,Wt(t,0)[0]+n,-4,Wt(t,0)[2]+i],Cm="Batteries, ESP32 and drivers <b>out</b>. Lay the board on its back, <b>letter X at the USB end</b>.",Hu='<p style="margin-top:12px;color:var(--mut)">The 20 driver wires on your board are hidden here, so you can see the new ones.</p>';Ye("rdots",(e)=>["L4","L3","L2"].forEach((t)=>k(e,new Nn(1.1,18,12),Tn,...Wt(t,-2.5))));Ye("jump",(e)=>{for(let[t,n,i]of[[nt(8,bt),nt(1,bt),3523690],[nt(0,At),nt(9,bt),16747295]]){let s=new mt,o=oe(i,0.45),a=[(t[0]+n[0])/2,30,(t[2]+n[2])/2];k(s,new Un(new Ln([[t[0],15,t[2]],[t[0],22,t[2]],a,[n[0],22,n[2]],[n[0],15,n[2]]].map(As),!1,"centripetal"),60,0.7,10),o);for(let l of[t,n])k(s,Le(2.3,7,2.3,0.3),Fn,l[0],13,l[2]),k(s,qe(0.35,5),St,l[0],8,l[2]);e.add(s)}});Ye("jump2",(e)=>{for(let[t,n,i]of[[nt(0,At),nt(2,At),16757760],[nt(0,At),nt(14,bt),16757760]]){let s=new mt,o=oe(i,0.45);k(s,new Un(new Ln([[t[0],15,t[2]],[t[0],22,t[2]],[(t[0]+n[0])/2,30,(t[2]+n[2])/2],[n[0],22,n[2]],[n[0],15,n[2]]].map(As),!1,"centripetal"),60,0.7,10),o);for(let a of[t,n])k(s,Le(2.3,7,2.3,0.3),Fn,a[0],13,a[2]),k(s,qe(0.35,5),St,a[0],8,a[2]);e.add(s)}});Ye("chled2",(e)=>k(e,Le(2.4,1.2,1.6),oe(3211120,0.3,0,{emissive:2162512,emissiveIntensity:3}),-66,re+2.4,-60));var Yl=sc(["bl1","bl2"],4.4,1.6),$l=sc(Wi,0,1),Zl=sc(Ss,0,1),Jl=sc(ws,2.6,1),Kl=(e,t,n)=>e.forEach((i,s)=>{let r=Me(t,n+s*0.2,n+0.8+s*0.2);Z["b"+i+"H"].visible=r>0.01,Z["b"+i+"H"].position.z=-14*(1-r)}),Ql=(e,t=1.6)=>{let[n,,i]=Wt(e,0);return[n,t,i]},Wm=[...st,...Bt,...cn,"cells","press","rsense","w_n1",...ti("t",["bat"],"ARBHG"),"w_tbl1","w_tbl2","dmm"],Xm=()=>Z.rsense.children.forEach((e)=>{e.visible=!0,nn(e,0)}),jl=6.4,qm=(e,t)=>(n)=>{let i=Math.max(0,Math.min(e.length-1,Math.floor((n-t)/ht))),s=e[i];return[{p:s[0],w:24,q:"Red tip: "+s[1],c:"rd"},{p:s[2],w:24,q:"Black tip: "+s[3]}]},Ym=()=>{let e=[[ft.op,"OUT+",ft.om,"OUT-"],[Ql("L3",2.4),"L3",ft.om,"OUT-"]],t=xt([[e[0][0],ft.om,"5.02",!0,[],"Is the power on? OUT+ and OUT-","4.80 to 5.20 V"],[e[1][0],ft.om,"1.00",!0,[],"Red tip to L3, black stays on OUT-","0.80 to 1.15 V"]],{from:an,to:Ct,lead:jl,cap:[-30,24,-76],before:(i)=>{Xm(),nn(Z.cells,46*(1-Me(i,0.5,2))),Rs(i,2.8,3.8),un(i>3.9),Z.tbatG.visible=i>4}}),n=qm(e,jl);return{on:Wm,far:1,view:ur,lab:[],...t,say:(i)=>i<jl?[[i<2.5?"1. Put both batteries in":i<4?"2. Press I on the switch":"3. The battery light turns on",-60,24,-76]]:t.say(i),zoom:(i)=>i<2.5?[{p:[-152,re+8,-36],w:110,q:"1. Both batteries in"}]:i<4?[{p:[-46,re+8,56],w:40,q:"2. Press I"}]:i<jl?[{p:[ii,Qo,70],w:44,low:1,q:"3. Light on: power is good"}]:n(i)}},jr=-92,$o=50;Ye("pw8",(e)=>{for(let n of["holder","cells"]){let i=Z[n].clone();i.position.set(58,0,28),e.add(i)}let t=Z.switch.clone();t.position.set(jr+46,0,$o-56),e.add(t)});var Pm='<b class="pon">I = ON</b>',Wu='<b class="pof">O = OFF</b>',R1=(e)=>{let t=Z.pw8.children[2].children[0];t.children[2].rotation.z=e?0.27:-0.27,t.children.find((n)=>n.name=="lit").visible=e},$m=(e,t,n,i)=>{let s=0,r=t.map((u,h)=>{let d=s,p=h?1.7:3.1;return s+=p+6.5,{...u,a:d,bat:h?0:1,i:d+p,on:d+p+1,o:d+p+3.8,off:d+p+4.8,out:d+p+5.1,end:s}}),o=(u)=>r.find((h)=>u<h.end)||r.at(-1),a=(u)=>r.some((h)=>u>h.on&&u<h.off),l=(u)=>u>=s,c=(u)=>{let h=o(u),d=r.indexOf(h);return[h,d,u<h.a+1.5?0:u<h.i?1:u<h.o?2:3]};return{on:[...st,e,"pw8","press"],far:1,view:[184,140,30,-43],lab:[],say:(u)=>{if(l(u))return i.say(u-s);let[h,,d]=c(u),p=a(u);return[[d==0?`Power OFF. ${h.wire}`:d==1?h.bat?"Put both batteries in":"Now press I":d==2?p?`ON: ${h.see}`:"Press I = ON":p?"Press O = OFF":"OFF. Take the wire out",-4,10,-41,d>1?p?"swn":d==3?"swf":"":""],[p?"Power ON":"Power OFF",jr,re+2,$o+19,p?"swn":"swf"],...d<2?h.lab:[]]},zoom:(u)=>{if(l(u))return[];let[h,,d]=c(u);return d==1&&h.bat?[{p:[jr,re+8,-8],w:100,q:"Both batteries in"}]:u>h.i-0.3&&u<h.on+0.2?[{p:[jr,re+10,$o],w:44,q:"Press I = ON"}]:u>h.o-0.1&&u<h.off+0.3?[{p:[jr,re+10,$o],w:44,q:"Press O = OFF"}]:u>h.on&&u<h.off?[{p:[h.x,Qo,74],w:62,q:"ON: "+h.see}]:[]},play:{d:s+(i?.d||0),f:(u)=>{let h=l(u),[d,p,_]=c(u),x=!h&&a(u);ei(e).forEach((M,w)=>{let y=r[w];M.visible=u>y.a&&u<y.out+1.1,nn(M,40*(1-Me(u,y.a+0.1,y.a+1.2))+40*Me(u,y.out,y.out+1))}),Z.pw8.children[1].position.y=46*(1-Me(u,1.6,2.8)),Z.pw8.children[1].visible=u>1.5,R1(x);let f=u<d.o-0.2?d.i:d.o,g=24*(1-Me(u,f,f+0.9))+24*Me(u,f+1.1,f+1.6);Z.press.visible=!h&&u>f&&u<f+1.6,Z.press.position.set(jr+(f==d.i?-5.5:5.5),re+16+g,$o);for(let M of r)for(let w of M.lamps)Z["t"+w+"G"].visible=u>M.on&&u<M.off;if(i?.f(u-s),n)document.querySelectorAll("#side ol.do > li").forEach((M,w)=>M.classList.toggle("now",w==n[p][_]))}}}},Lt=[{h:"Battery light: build this first",t:'<p style="margin-top:12px">This small red light shows if the battery power is good, <b>before</b> you put the ESP32 in. You need 1 red light and 1 beige <b>330 ohm</b> resistor.</p>'+Rt([Cm,"Solder the resistor to the <b>long</b> leg of the light. The direction of the resistor does not matter.","<b>Red</b> wire: from the other end of the resistor to <b>V4</b>, the 5V row.","<b>Black</b> wire: from the <b>short</b> leg to <b>V2</b>, the GND row.","Slide heat shrink over every bare part."])+'<button class="fx" data-scene="blight">Show me: what the light says</button>'+Sn("V4 and V2 on 200 Ω: only a 1, or above 50. Then batteries in, press <b>I</b>: the light turns on.")+Ht("The light shows that 5 volts is there. It does <b>not</b> show a short circuit to 3V3. Before the ESP32 goes in, <b>X6</b> and the GND row must show about 0.")+Hu,on:[...st,...ti("b",["bat"],"ARBH"),"w_bl1","w_bl2","iron2"],flip:1,far:1,view:ql,lab:[Hi("V4: 5V","C4",-15),Hi("V2: GND","C2",-16)],say:(e)=>e<4.4?[...e>0.6?[["Long leg: +",ii-14,Vt,60],["Short leg: -",ii+15,Vt,60]]:[],[e<1.2?"A red light has a long and a short leg":e<2.6?"1. The resistor goes on the long leg":"2. Solder it, 2 seconds",0,Vt,92]]:e>10.6?[["5. Heat shrink over every bare part",0,Vt,92]]:[[Yl.say(e)[0]?.[0].replace(/^(\d) of 2/,(t,n)=>+n+2+"").replace(/^(\d):/,"$1.")||"",0,Vt,92]],zoom:(e)=>e<0.8?[]:e<4.4?[{p:[ii,Vt,50],w:42,low:1,q:"Resistor on the long leg"}]:e>10.6?[{p:[ii,Vt,47],w:42,low:1,q:"No bare metal left"}]:Yl.zoom(e),play:{d:Yl.d,f:(e)=>{if(Yl.f(e),Vu("bbatA",e,0),Z.bbatR.visible=e>1.2,Z.bbatR.position.set(0,0,-30*(1-Me(e,1.2,2.4))),Z.bbatB.visible=e>3.3,e<4.3)eo(Xr(ii,Vt),(e-2.6)/1.6);Kl(["bat"],e,10.7)}}},{h:"Resistors on the 4 lights",t:Rt(["You need 2 white lights, 2 red lights and 4 beige <b>330 ohm</b> resistors.","Find the <b>long leg</b> of each light. It is plus.","Solder one resistor to the <b>long leg</b>. It is the same for all 4 lights.","Hold the light and the resistor with tape or tweezers. Touch for only 2 seconds."])+Sn("Dial on <b>2000 Ω</b>. Each resistor shows about 330.")+Ht("Never connect a light without its resistor. It burns out at once."),on:[...ti("b",xs,"ARB"),...ti("b",Kr,"ARB"),"iron2"],flip:1,far:1,view:[106,66,-56],lab:[["White 1",-36,Vt,85],["White 2",-13,Vt,85],["Red 1",14,Vt,85],["Red 2",37,Vt,85]],say:(e)=>{let t=Math.min(3,Math.floor(Math.max(0,e-1.4)/2.2)),n=jo[t][1];return e<1.4?[["4 lights, long leg on the left",0,Vt,31]]:e>10.2?[["All 4 the same: resistor on the long leg",0,Vt,31]]:[["Long leg",n-11,Vt,58],[`${t+1} of 4: resistor on the long leg`,0,Vt,31]]},play:{d:10.8,f:(e)=>{let t=!1;if(jo.forEach(([n,i],s)=>{let r=e-1.4-s*2.2;if(Vu("b"+n+"A",e,s*0.2),Z["b"+n+"R"].visible=r>0,Z["b"+n+"R"].position.z=-26*(1-Me(r,0,0.8)),Z["b"+n+"B"].visible=r>1.4,r>0.8&&r<2.1)t=eo(Xr(i,Vt),(r-0.8)/1.3)||t}),!t)Z.iron2.visible=!1}}},{h:"Connect the white lights",t:Rt([Cm,"Red wire: join the 2 <b>resistors</b>, then go to <b>T4</b>, the 5V row.","White wire: join the 2 <b>short legs</b>, then go to <b>P6</b>, the solder point of pin 18.","Heat shrink over every bare part."])+'<div class="box"><b>How long?</b>Between the 2 lights: as long as your car is wide, plus 2 cm. From the lights to the board: 20 cm. In the picture they are short, so you can see everything.</div>'+$n(Wi)+Sn("Only 2 wires go to the board: <b>T4</b> and <b>P6</b>.")+Ht("P6 is close to the BAT wire in row 4. Your solder must not touch it.")+Hu,on:[...st,...ti("b",xs,"ARBH"),...en(Wi),"iron2"],flip:1,far:1,view:ql,lab:[Hi("T4: 5V row","E4",-26),Hi("P6: pin 18","I6",15)],say:(e)=>e>Wi.length*ni+0.2?[["Heat shrink over every bare part",0,Vt,92]]:$l.say(e),zoom:$l.zoom,play:{d:$l.d,f:(e)=>{$l.f(e),Kl(xs,e,Wi.length*ni)}}},{h:"Connect the red lights",t:Rt(["Yellow wire: join the 2 <b>resistors</b>, then go to <b>O6</b>, the solder point of pin 19.","Black wire: join the 2 <b>short legs</b>, then go to <b>N2</b>, the GND row.","Heat shrink over every bare part."])+$n(Ss)+Sn("Again only 2 wires go to the board: <b>O6</b> and <b>N2</b>.")+Ht("O6 and P6 are next to each other. They must not touch.")+Hu,on:[...st,...ti("b",[...xs,...Kr],"ARBH"),...en(Wi),...en(Ss),"iron2"],flip:1,far:1,view:ql,lab:[Hi("O6: pin 19","J6",15),Hi("N2: GND","K2",15)],say:(e)=>e>Ss.length*ni+0.2?[["Heat shrink over every bare part",0,Vt,92]]:Zl.say(e),zoom:Zl.zoom,play:{d:Zl.d,f:(e)=>{Zl.f(e),Kl(Kr,e,Ss.length*ni)}}},{h:"Add the 2 yellow turn signals",t:Rt(["You need 2 <b>yellow</b> lights and 2 beige <b>330 ohm</b> resistors. Solder a resistor to the <b>long</b> leg of each, like before.","Mark them <b>L</b> and <b>R</b> with tape: left and right side of the car, seen from the driver.","<b>Left</b> light: a wire from its resistor to <b>V16</b>, pin 13.","<b>Right</b> light: a wire from its resistor to <b>J6</b>, pin 23.","Black wire: join the 2 <b>short legs</b>, then go to <b>L2</b>, the GND row.","Heat shrink over every bare part. Use wires of about 20 cm to the board."])+'<button class="fx" data-scene="ytest">Show me: test the yellow lights</button>'+$n(ws)+'<div class="box"><b>Do you have 4 yellow lights?</b>Then use 2 on each side, front and back. Give each one its own resistor. Join resistor to resistor and short leg to short leg, like the white lights. The wires to the board stay the same.</div>'+Sn("Each yellow light has its <b>own</b> pin. So the software can blink only left or only right.")+Ht("Do not join the 2 resistors here. Then both sides blink together.")+'<p style="margin-top:12px;color:var(--mut)">The white, red and driver wires are hidden here.</p>',on:[...st,...ti("b",Jo,"ARBH"),...en(ws),"iron2"],flip:1,far:1,view:ql,lab:[["L, left",-28,Vt,85],["R, right",28,Vt,85],Hi("J6: pin 23","O6",14),Hi("L2: GND","M2",13)],say:(e)=>e<2.6?[["Resistor on the long leg, mark L and R",0,Vt,92]]:e>2.6+ws.length*ni+0.2?[["Heat shrink over every bare part",0,Vt,92]]:Jl.say(e),zoom:(e)=>e<2.6?[]:Jl.zoom(e).map((t)=>({...t,right:e<2.6+ni})),play:{d:Jl.d,f:(e)=>{Jl.f(e),Jo.forEach((t,n)=>{Vu("b"+t+"A",e,n*0.3),Z["b"+t+"R"].visible=e>1.2,Z["b"+t+"R"].position.z=-26*(1-Me(e,1.2,2.2)),Z["b"+t+"B"].visible=e>2.2}),Kl(Jo,e,2.6+ws.length*ni)}}},{h:"Add the battery check",t:Rt(["Turn the board back, letters up. Take your <b>33k</b> and your <b>5k</b> resistor. Measure both first, so you do not mix them.","<b>33k</b>: one leg in <b>L4</b>, the other leg in <b>L3</b>.","<b>5k</b>: one leg in the same hole <b>L3</b>, the other leg in <b>L2</b>.","Turn the board over. Solder the 3 holes, then one thin wire from <b>M3</b> to <b>M16</b>, pin 34."])+'<button class="fx" data-scene="sense">Show me: solder it on the back</button>'+Sn("Measure them before you solder, on <b>200k Ω</b>: 33k shows about 33, 5k shows about 05.0. The colour rings on your 5k can be different from the picture. The meter number counts.")+Ht("Do not swap them. The other way around, pin 34 gets more than 5V and breaks."),on:[...st,"rsense"],far:1,view:[74,62,8,-1],lab:[["L4: BAT",Wt("L4",0)[0]-9,2,Wt("L4",0)[2]-2],["L3",Wt("L3",0)[0]-6,2,Wt("L3",0)[2]+0.4],["L2: GND",Wt("L2",0)[0]-9,2,Wt("L2",0)[2]+2.6]],say:(e)=>[[e<2?"33k: from L4 to L3":e<4?"5k: from L3 to L2":"L3 holds one leg of both",-1,2,-20]],zoom:(e)=>[{p:[Wt("L3",0)[0],7,Wt("L3",0)[2]-1],w:30,low:1,q:e<2?"33k: L4 and L3":"5k: L3 and L2"}],play:{d:5,f:(e)=>{Z.rsense.children.forEach((t,n)=>{let i=0.3+n*2;t.visible=e>i,t.position.y=24*(1-Me(e,i,i+1.3))})}}},{h:"Test the battery check",t:Rt(["Take the <b>ESP32</b> and <b>both drivers</b> out.","Put <b>both batteries</b> in.","Press <b>I</b> on the switch. The small battery light turns on.","Dial on <b>20 DCV</b>. Black tip on <b>OUT-</b> of the 5V module. It stays there.","Red tip on <b>OUT+</b>: about 5. Now you know that the power is on.","Move the red tip to the metal leg in <b>L3</b>."])+Ti([["OUT+, OUT-","4.80 to 5.20"],["L3, OUT-","0.80 to 1.15"]])+Ht("If L3 shows more than 1.15, switch off. More than 5 means that the 2 resistors are swapped, or that a leg of the 5k has no contact. Do not plug in the ESP32."),...Ym()},{h:"Test the 4 lights",t:Rt([`Switch on ${Wu}. Take the ESP32 and both drivers <b>out</b>. Letters up.`,"<b>White test.</b> Push a jumper wire from <b>front</b> hole <b>9</b> to <b>front</b> hole <b>2</b>. Count from the USB end.","Put <b>both batteries</b> in.",`Press ${Pm}. Both <b>white</b> lights turn on.`,`Press ${Wu}. Then take the jumper wire out.`,"<b>Red test.</b> Push the jumper wire from <b>back</b> hole <b>1</b> to <b>front</b> hole <b>10</b>.",`Press ${Pm}. Both <b>red</b> lights turn on.`,`Press ${Wu}. Then take the jumper wire out.`])+Sn("One light stays dark? Its long and short legs may be swapped, or a joint has no contact. No light at all? Check that the switch is on I and the batteries touch.")+Ht("Move the jumper wire only when the switch is <b>OFF</b>. Take it <b>out</b> before the ESP32 goes in. It would break pin 18 or pin 19."),...((e)=>({...e,on:[...e.on,...ti("t",[...xs,...Kr],"ARBHG"),...en([...Wi,...Ss].map((t)=>"t"+t))]}))($m("jump",[{wire:"Wire: front hole 9 to 2",see:"both white lights",lamps:xs,x:-24,lab:[["9: pin 18",nt(8,bt)[0]+11,12,nt(8,bt)[2]],["2: GND",nt(1,bt)[0]-9,12,nt(1,bt)[2]+1]]},{wire:"Wire: back hole 1 to front hole 10",see:"both red lights",lamps:Kr,x:26,lab:[["1: VIN",nt(0,At)[0]-9,12,nt(0,At)[2]],["10: pin 19",nt(9,bt)[0]+11,12,nt(9,bt)[2]]]}],[[1,2,3,4],[5,6,6,7]]))},{h:"First charge",t:Rt(["Press <b>O</b>, so the switch is <b>off</b>. Batteries in.","Plug your 5V 2A charger into the USB-C port of the <b>charging board</b>, not the ESP32.","One light on the charging board shows that it charges. The other one shows that it is full.","Your board is the 2A version, so a full charge takes about 3 hours. The board and the charger get warm.","Stay in the room for the first charge, and touch the batteries every 10 minutes."])+'<button class="fx" data-ck="list" data-v="chg">Show me: is it charging?</button><button class="fx" data-ck="list" data-v="spd">Show me: how fast does it charge?</button><button class="fx" data-scene="warm">Show me: how hot is normal?</button>'+Ti([["B+, B-, when full","8.2 to 8.4"],["BM, B-, when full","4.1 to 4.2"]])+Ht("The charging board may get hot, but you can keep a finger on it for 3 seconds. A battery may only get a little warm. Too hot, or a burnt smell? Pull out the charger. Never charge on a bed or near paper.")+Sn("All the wiring is done. The next part is the software and your Xbox controller."),on:[...st,...Bt,...cn,"cells","plug","chled","chled2"],far:1,view:[206,150,-8,-96],lab:[mi("Charging board",-76,-84,4)],say:(e)=>{let t=Math.round(40+60*Me(e,3,7.6));return[[e<1.2?"1. Switch off, batteries in":e<2.8?"2. Charger into the charging board":e<7.6?"3. Charging, about 3 hours":e<8.4?"4. The full light turns on":"5. Take the charger out",-60,14,-122],[`Batteries: ${t}%`,-150,30,-36,t>99?"swn":""]]},zoom:(e)=>e>1&&e<8.6?[{p:[-80,re+3,-56],w:52,low:1,q:e<2.8?"USB-C goes in here":e<7.6?"This light: charging":"The other light: full"}]:[],play:{d:9.8,f:(e)=>{un(!1);let t=Me(e,1.4,2.6)*(1-Me(e,8.6,9.6));Z.plug.children[0].position.set(-97-26*(1-t),re+3.2+8*(1-t),-56),Z.chled.visible=e>2.7&&e<7.6,Z.chled2.visible=e>7.6&&e<8.7}}}],Zo="Batteries, ESP32 and drivers <b>out</b>. Dial on <b>200 Ω</b>.",kn=(e,t)=>e.findIndex((n)=>n.h.startsWith(t)),sn={2:[],3:[],4:[]},Yt=(e,...t)=>[[e,"g","ok"],...t.map(([n,i,s])=>[n,"r","bad",i,s])],Ce=(e,t,n,i,s,r)=>({a:[e,t],b:[n,i],q:s,more:r}),Im=(e,t)=>Wo(`${e} and ${t} are joined. Do <b>not</b> put in the batteries. Look for solder or a loose wire between them, and send me a photo.`),Dm=["A minus number","First check the tips: red on the first name, black on the second. If they are right, a battery is the <b>wrong way around</b>. Take both batteries out now."],Zm='<button class="fx" data-scene="dial">Show me: turn the dial to 20</button>',Jm="The screen must show <b>2 digits after the dot</b>, like 3.30."+Zm,Km='Switch off <b>now</b> and take both batteries out. Let everything cool, then take the ESP32 and both drivers out.<button class="fx" data-ck="list" data-v="hot">Find out where the high voltage comes from</button>',Ku=(e)=>[["3.20 to 3.40","g","ok"],["03.0 or 03.3, only 1 digit after the dot","r","bad","The dial is on <b>200</b>. That is not exact enough. Take the tips away, turn the dial to <b>20 DCV</b> and test again."+Zm],["2.50 to 3.19","r","bad","A little low. Test <b>VIN</b> and <b>GND</b> now. It must show 4.8 to 5.2. Then switch off"+(e?", take both drivers out and test 3V3 again":"")+". Tell me the numbers."],...e?[["Above 3.40, or something gets hot","r","bad",Km]]:[],[e?"Below 2.50, like 0.50":"Below 2.50, like 0.50, or above 3.40","r","bad",`Is the switch on <b>I</b>? With the switch off, a small number like 0.5 is normal. If it was on: switch off at once. Take the ESP32${e?" and both drivers":""} out. Then find where the power stops.<button class="fx" data-ck="list" data-v="${e?"pstop":"vbat"}">Find where the power stops</button>`]];{let e=(i)=>kn(Wn,"Measure "+i),t=sn[2],n=(i,s,r,o,a,l)=>t.push({k:i,n:s,g:r,step:e(o),s:e(o),set:a,items:l});n("tips","The multimeter itself",$r,1,"Dial on <b>200 Ω</b>.",[Ce("Tip","red","Tip","touching each other",wi("The multimeter is not on 200 Ω, a wire is in the wrong hole, or its battery is empty.")),Ce("Tip","red","Tip","apart",Wo("The 2 tips still touch each other. Take them apart."))]),n("holder","Battery and charging wires",$r,2,Zo+" Fuse in.",[Ce("Gold","holder, red wire end","B+","blue board",wi("Check the <b>fuse</b> first: a 5A fuse is inside and the cap is screwed in fully.","batt")),Ce("Spring","holder, red wire end","B-","blue board",wi("Solder the <b>black</b> wire of the holder again on B-.")),Ce("Gold","holder, other end","BM","blue board",wi("Solder the <b>white</b> wire again on the gold contact and on BM.")),Ce("BAT","charging board","P+","blue board",wi("Solder the red wire again on BAT and on P+.")),Ce("GND","charging board","P-","blue board",wi("Solder the black wire again on GND and on P-."))]),n("switch","Switch and 5V module",$r,3,Zo,[Ce("P+","blue board","IN+","5V module",wi("One of the wires, or the switch, has no contact.","plus"),"Switch <b>on</b>."),Ce("P+","blue board","IN+","5V module",Wo("Press the other side of the switch and test again. Still a number? Then the 2 switch tabs touch each other."),"Switch <b>off</b>."),Ce("P-","blue board","IN-","5V module",wi("One of the black wires has no contact.","minus"))]),n("sbat","Battery side",Ol,4,Zo+" Switch <b>off</b>. The number may jump first, so wait 2 seconds.",[["B+","B-"],["BM","B-"],["B+","BM"],["P+","P-"]].map(([i,s])=>Ce(i,"blue board",s,"blue board",Im(i,s)))),n("sboard","Rows of the solder board",Ol,5,Zo+" Turn the board over, X at the USB end. Wait 2 seconds each time.",[["K4","BAT","K2","GND"],["D4","5V","D2","GND"],["J4","BAT","F4","5V"],["E10","3V3","E2","GND"],["L4","BAT","H10","3V3"],["C4","5V","C10","3V3"]].map(([i,s,r,o])=>Ce(Gt(i),s+" row",Gt(r),o+" row",Im(`The ${s} row`,`the ${o} row`)))),n("vbat","Batteries",Mi,6,"Only when every no-touch check was good. ESP32 and drivers <b>out</b>, switch <b>off</b>. Dial on <b>20 DCV</b>, then put in the batteries. The 2 tips must never touch each other.",[Ce("B+","blue board","B-","blue board",Yt("6.4 to 8.4",["Lower than 6.4, or 0","A battery is empty, or it does not touch its contacts. Do not plug in the charger.","cell"],Dm)),Ce("BM","blue board","B-","blue board",Yt("3.2 to 4.2",["Lower than 3.2, or 0","The battery between B- and BM is empty, or it does not touch its contacts. Do not plug in the charger.","cell"],Dm)),Ce("P+","blue board","P-","blue board",Yt("6.4 to 8.4",["Lower, like 2.5","If B+ and BM were good, the blue board is asleep. The charger wakes it up.","wake"]))]),n("v5","5V module",Mi,7,"ESP32 and drivers <b>out</b>. Dial on <b>20 DCV</b>. Switch <b>on</b>.",[Ce("IN+","5V module","IN-","5V module",Yt("6.4 to 8.4",["0, or much lower","Press the other side of the switch and test again. Still 0? Then a wire between P+ and IN+ has no contact. Take the batteries out first.","plus"],["A minus number","First check the tips. If they are right, IN+ and IN- are swapped. Switch off and tell me."])),Ce("OUT+","5V module","OUT-","5V module",Yt("4.8 to 5.2",["Above 5.2","Switch off now. Do <b>not</b> plug in the ESP32. Tell me the number."],["Lower than 4.8, or 0","Switch off. IN and OUT may be swapped: read the names on the back of the module again. If they are right, tell me the number."]))]),n("vesp","ESP32 with battery power",Mi,8,"Switch off, push in the ESP32, <b>no USB cable</b>, then switch <b>on</b>. Dial on <b>20 DCV</b>.",[Ce("3V3","ESP32, front row","GND","ESP32, back row",Ku(0),Jm),Ce("VIN","ESP32, back row","GND","ESP32, front row",Yt("4.8 to 5.2",["Something else","Switch off and take the ESP32 out. Measure OUT+ and OUT- of the 5V module again."]))])}{let e=sn[3],t=[...st,...si(4)],n=kn(ot,"Check all"),i=kn(ot,"Connect the motors"),s=kn(ot,"Plug in");for(let r of Tu)e.push(ar(r,n,ot.length,3)),ot.push(or(r,t));Ye("mstub",(r)=>Gi.motors.forEach(([,o,,a])=>[o,a].forEach((l,c)=>{let[u,h,d]=Wt(l,-2.6);k(r,new Un(new Ln([[u,h,d],[u+5,h-2.4,d],[u+12,h-1,d*1.12],[u+34,h+3,d*1.5]].map(As)),30,0.85,8),oe(ic[c?"black":"red"],0.45)),k(r,new Nn(1.1,12,8),Tn,u,h,d)}))),e.push({k:"mtab",n:"Each motor alone",g:Fl,step:kn(ot,"Prepare"),s:ot.length,set:"Motor on the table, not connected to the board. Dial on <b>200 Ω</b>. The white shaft must stand still.",items:["Motor 1","Motor 2","Motor 3","Motor 4"].map((r)=>Ce("Tab 1",r+", red","Tab 2",r+", black",[["A number, 01.0 to 40.0","g","ok"],["Only a 1","r","bad","Turn the white shaft a little and test again. Still a 1? Solder the tab again. If it stays 1, the motor is bad."],["Below 01.0, like the tips together","r","bad","The 2 tabs are joined. A leg of the capacitor touches the silver metal or the other leg, or solder runs between the tabs. This can break the driver."]]))}),ot.push({hide:1,h:"",t:"",on:["mbig","mbcap","mbred","mbblk","mbdot","dmm"],far:1,view:[134,92,9,-30],lab:[],...xt([1,2,3,4].map((r)=>[...no.map(([o,a,l])=>[o,a+1,l]),"05.2",!0,["mbred","mbblk"],`motor ${r}, tab 1 and tab 2`,"01.0 to 40.0"]),{plain:1,spot:[-72,-9,12],scale:0.54,size:0.9,cap:[2,-9,38],good:[2,-9,46],rest:[[-46,-4,20],[-46,-4,28]],before:()=>{for(let r of["mbig","mbcap","mbred","mbblk"])Z[r].position.set(0,0,0);ei("mbdot").forEach((r)=>{r.visible=!0})}})}),e.push({...ar(Al,i,ot.length,0,Zo+" Turn the board over. The wheels must stand still."),items:Al.p.map(([r,o,a,l])=>Ce(Gt(r),o,Gt(a),l,[["A number, 01.0 to 40.0","g","ok"],["Only a 1","r","bad",`Turn this wheel a little and test again. Still a 1? A wire is loose at <b>${Gt(r)}</b>, at <b>${Gt(a)}</b>, or on the motor tabs. Solder it again.`],["Below 01.0, like the tips together","r","bad",`<b>${Gt(r)}</b> and <b>${Gt(a)}</b> touch each other, or the 2 motor tabs do. Look for solder or a loose strand. This can break the driver.`]]))}),ot.push(or(Al,[...t,"mstub"],{read:"05.2",good:"01.0 to 40.0"})),e.push(ar(Eu,i,ot.length)),ot.push(or(Eu,[...t,"mstub"])),e.push({k:"von",n:"Everything plugged in",g:Mi,step:s,s:ot.length,set:"ESP32 and both drivers in, wheels in the air, <b>no USB cable</b>. Dial on <b>20 DCV</b>. Press <b>I</b> on the switch: I is on, O is off.",items:[Ce("3V3","ESP32, front row","GND","ESP32, back row",Ku(1),Jm),Ce("VIN","ESP32, back row","GND","ESP32, front row",Yt("4.8 to 5.2",["Something else","Switch off at once. Take both drivers out and measure again. Tell me both numbers."]))]}),ot.push({hide:1,h:"",t:"",on:[...t,...Bt,...cn,"cells","esp","drv","led","press","dmm"],far:1,view:[164,96,6,-20],lab:[],...xt([[nt(0,bt),nt(1,At),"3.30",!0,[],"3V3 and GND","3.2 to 3.4 V"],[nt(0,At),nt(1,bt),"5.02",!0,[],"VIN and GND","4.8 to 5.2 V"]],{to:Ct,plain:1,spot:[-74,-9,2],size:1,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],lead:3,before:(r)=>{nn(Z.esp,0),ei("drv").forEach((o)=>nn(o,12.5)),Z.led.visible=r>1.6,un(r>1.4),Rs(r,0.4,1.3)}})})}var jm={};for(let[e,t,n]of[[2,Wn,0],[3,ot,1]]){jm[e]=t.length;let i=nt(0,bt),s=nt(1,At);t.push({hide:1,h:"",t:"",on:[...st,...n?si(4):[],...Bt,...cn,"cells","esp",...n?["drv"]:[],"led","dmm"],far:1,view:[164,96,6,-20],lab:[],...xt([[i,s,"03.0",!1,[],"1. Dial on 200: 1 digit after the dot, not exact","",!1,Ct+1],[i,s,"3.30",!0,[],"2. Dial on 20: 2 digits after the dot","3.20 to 3.40 V"],[nt(0,At),nt(1,bt),"5.02",!0,[],"3. Then VIN and GND","4.80 to 5.20 V"]],{from:Ct+1,to:Ct,plain:1,spot:[-74,-9,2],size:1,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:()=>{if(nn(Z.esp,0),n)ei("drv").forEach((r)=>nn(r,12.5));Z.led.visible=!0,un(!0)}})})}{let e=[[-45.4,re+10,16],[-112.8,re+10,16]],t=[[-114.6,re+10,48],[-47.2,re+10,48]],n=[["3.0 to 4.2","g","ok"],["2.5 to 3.0","r","bad","Nearly empty. Do not use the charger yet. Tell me the number."],["Below 2.5, or about 0","r","bad","First press both tips harder on clean metal and test again. The same? This battery is finished. Do <b>not</b> charge it and do not use it again. Buy 2 new ones of the same kind."],["A minus number","r","bad","Your 2 tips are swapped. Red goes on the small bump, black on the flat end. Swap them and test again."]],i=kn(Wn,"Measure 6");sn[2].push({k:"alone",all:1,n:"One battery alone",g:Mi,step:i,s:Wn.length,set:"Switch <b>off</b>, charger out. Take <b>both</b> batteries out and lay them on the table, away from metal. Dial on <b>20 DCV</b>.",end:'<div class="box ok"><b>Both batteries are good</b>Then the break is in the holder, the fuse or a wire. Put both batteries back, opposite ways, flat end on the spring.</div><button class="big" data-ck="list" data-v="walk">Find the bad contact</button>',items:[{...Ce("+ end","the small bump","- end","the flat side",n,"Take the battery with its + end <b>beside the red wire</b>. Hold it at the plastic. Never let one tip touch both ends."),nm:"Battery beside the red wire"},{...Ce("+ end","the small bump","- end","the flat side",n,"Now the other battery. Its + end was beside the white wire."),nm:"The other battery"}]}),Wn.push({hide:1,h:"",t:"",on:["holder","cells","dmm"],far:1,view:[172,156,6,-112],lab:[["Red wire side",-92,4,-52],["White wire side",-186,4,-4]],zoom:(s)=>{if(s<3.2)return[];let[r,o]=s<3.2+ht?e:t;return[{p:r,w:30,q:"Red: the bump",c:"rd"},{p:o,w:30,q:"Black: flat end"}]},...xt([[...e,"3.80",!0,[],"Battery beside the red wire","3.0 to 4.2 V"],[...t,"3.80",!0,[],"The other battery","3.0 to 4.2 V"]],{plain:1,from:an,to:Ct,lead:3.2,rest:Ts,cap:[-80,10,64],good:[-80,10,74],before:(s)=>is((r)=>Me(s,0.5+r*0.9,1.8+r*0.9))})})}{let e=Ke("bms",Ve,"bm"),n=(r,o)=>Yt("6.4 to 8.4",["About 3.5, or much lower",r,o],["A minus number","Check your tips: black on B-, red on this place. The same? A battery is the <b>wrong way around</b>. Take both out now."]);sn[2].push({k:"walk",all:1,n:"Batteries good, B+ too low",g:Mi,step:kn(Wn,"Measure 6"),s:Wn.length,set:"Switch <b>off</b>, charger out. Both batteries <b>in</b>, opposite ways, flat end on the spring. Dial on <b>20 DCV</b>. The black tip stays on <b>B-</b> all the time.",end:'<div class="box ok"><b>The path from the batteries to the blue board is good</b>Now measure P+ and P-. If they are low, wake up the blue board.</div><button class="big" data-ck="list" data-v="vbat">Measure the blue board</button>',items:[{...Ce("BM","blue board, white wire","B-","blue board, black wire",Yt("3.2 to 4.2",["Lower, or 0","Take the batteries out before you repair. The battery beside the white wire has no contact. Clean its gold contact and its spring, pull the spring out a little, and push the battery in fully. Then check the white wire and the black wire."])),nm:"1. BM"},{...Ce("Gold","holder, contact with the red wire","B-","blue board",n("Take the batteries out before you repair. The battery beside the red wire has no contact. Clean its gold contact and the <b>spring at its other end</b>, pull the spring out a little, and push the battery in fully. If that does not help, the thin wire that joins the 2 slots inside the holder is broken."),"The red tip touches only this gold contact, not the black wire beside it."),nm:"2. Gold contact, red wire"},{...Ce("End tab","fuse holder, wire from the batteries","B-","blue board",n("Take the batteries out before you repair. The red wire from the holder to the fuse has no contact. Solder both ends again."),"Slide the heat shrink back a little, so the tip reaches the metal."),nm:"3. Fuse holder, end tab"},{...Ce("Side tab","fuse holder, wire to B+","B-","blue board",n("Take the batteries out before you repair. "+"The <b>fuse</b> is blown, missing, or its cap is loose. Unscrew the cap, take the fuse out and measure it alone on <b>200 Ω</b>: 00.0 to 03.0 is good, only a 1 means blown. Use only a new <b>5A</b> fuse. Never put a wire in its place.")),nm:"4. Fuse holder, side tab"},{...Ce("B+","blue board","B-","blue board",n("Take the batteries out before you repair. The red wire from the fuse to B+ has no contact. Solder both ends again.")),nm:"5. B+"}]});let i=[Ke("bms",Ve,"mid"),Ei.gold,tc.end,tc.side,Ke("bms",Ve,"bp")],s=["BM","Gold contact, red wire","Fuse, end tab","Fuse, side tab","B+"];Wn.push({hide:1,h:"",t:"",on:["holder","cells","fuse","bms",...en(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],zoom:(r)=>{let o=Math.max(0,Math.min(4,Math.floor((r-2.6)/ht)));return r<2.6?[]:[{p:i[o],w:34,q:`Red tip: ${s[o]}`,c:"rd"}]},...xt(i.map((r,o)=>[r,e,o?"7.10":"3.55",!0,[[],["w_mid"],["w_hp"],[],["w_fb"]][o],`${o+1} of 5: ${s[o]}`,o?"6.4 to 8.4 V":"3.2 to 4.2 V"]),{plain:1,from:an,to:Ct,lead:2.6,rest:Ts,cap:[-70,10,58],good:[-70,10,68],before:(r)=>{Z.cells.position.y=40*(1-Me(r,0.3,1.5))}})})}{let e=Ke("bms",Ve,"bm"),t=Ke("bms",Ve,"mid"),n=[-184.2,re+14.4,-26],i=[-117.4,re+18,-26];sn[2].push({k:"ends",all:1,n:"Which battery end does not touch",g:Mi,step:kn(Wn,"Measure 6"),s:Wn.length,set:"Switch <b>off</b>, charger out, both batteries <b>in</b>. Dial on <b>20 DCV</b>. This is about the battery with its <b>+ end at the white wire</b>.",end:'<div class="box ok"><b>Both ends work when you press them</b>Then the contacts are too loose. Pull the spring out a little, clean both contacts, and measure BM and B- again.</div><button class="big" data-ck="list" data-v="walk">Measure BM and B- again</button>',items:[{...Ce("+ end","the middle of this battery, not its rim","B-","blue board",Yt("3.0 to 4.2",["About 0","The <b>flat end</b> does not touch its spring. Take both batteries out first. Pull the spring out a little, wipe it and the flat end clean, and push the battery in fully."]),"Touch only the <b>middle</b> of the + end. The rim around it is minus, so touching both makes a short circuit."),nm:"Is the flat end on the spring?"},{...Ce("BM","blue board, white wire","- end","the flat side of this battery",Yt("3.0 to 4.2",["About 0","The <b>+ end</b> does not touch its gold contact. Take both batteries out first. Look at the + end. If it is flat, without a bump, it may not reach the gold contact. Bend the gold contact out a little and clean it. Do not put loose metal in between."])),nm:"Is the + end on the gold contact?"}]}),Wn.push({hide:1,h:"",t:"",on:["holder","cells","fuse","bms",...en(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],zoom:(r)=>r<1.5?[]:r<1.5+ht?[{p:n,w:30,q:"Red: + middle",c:"rd"},{p:e,w:26,q:"Black: B-"}]:[{p:t,w:26,q:"Red: BM",c:"rd"},{p:i,w:30,q:"Black: flat end"}],...xt([[n,e,"3.55",!0,[],"1 of 2: + end and B-","3.0 to 4.2 V"],[t,i,"3.55",!0,[],"2 of 2: BM and flat end","3.0 to 4.2 V"]],{plain:1,to:Ct,size:1,halo:0.8,rest:Ts,cap:[-70,10,58],good:[-70,10,68]})})}{let e=kn(ot,"Plug in"),t=Ke("bms",Ve,"pp"),n=Ke("bms",Ve,"pm");sn[3].push({k:"pstop",all:1,n:"Find where the power stops",g:Mi,step:e,s:ot.length,end:'<div class="box ok"><b>The 5V module gives 5 volts</b>Now test the empty VIN hole again. Still about 0? Then the wire from the 5V row to the VIN hole, or your test wire in the hole, has no contact.</div><button class="big" data-ck="list" data-v="empty">Test the empty holes again</button>',set:"Switch <b>off</b> first. ESP32 and both drivers <b>out</b>. Batteries in. Dial on <b>20 DCV</b>, and the screen shows 2 digits after the dot.",items:[Ce("P+","blue board","P-","blue board",Yt("6.4 to 8.4",["Lower, like 2.5 or 0.5",'The blue board is asleep, so no power comes out. Wake it up with the charger, then test this place again.<a class="fx" href="../power/#fix-wake">Show me: wake up the blue board</a>']),"Switch stays <b>off</b>. After a short circuit the blue board often switches itself off, and then this number is low."),Ce("IN+","5V module","IN-","5V module",Yt("6.4 to 8.4",["Lower, or 0",'Press the other side of the switch and test again. Still low? Switch off and take the batteries out. A wire between P+ and IN+, or between P- and IN-, has no contact.<a class="fx" href="../power/#fix-plus">Show me: test this wire</a>'],["A minus number","Switch off and take the batteries out. IN+ and IN- are swapped. Tell me."]),"Now press <b>I</b> on the switch. I is on, O is off."),Ce("OUT+","5V module","OUT-","5V module",Yt("4.8 to 5.2",["Above 5.2",Km],["Lower than 4.8, or 0","Switch off and take the batteries out. IN and OUT may be swapped, or the 5V row touches the GND row. Send me a photo of the back of the module."]),"Switch stays <b>on</b>.")]}),ot.push({hide:1,h:"",t:"",on:[...st,...si(4),...Bt,...cn,"cells","press","dmm"],far:1,view:ur,lab:[],...xt([[t,n,"7.60",!0,[],"P+ and P-, switch off","6.4 to 8.4 V"],[ft.ip,ft.im,"7.60",!0,[],"IN+ and IN-, switch on","6.4 to 8.4 V"],[ft.op,ft.om,"5.02",!0,[],"OUT+ and OUT-","4.8 to 5.2 V"]],{from:an,to:Ct,before:(s)=>{let r=s-Qt;un(r>ht+0.6),Rs(r,ht+0.02,ht+0.55)}})})}{let e=kn(ot,"Plug in"),t=Ke("bms",Ve,"pp"),n=[14,-13,-66],i=(h)=>h.map((d,p)=>d+n[p]),s=(h,d)=>{let[p,,_]=nt(h,d);return[p,9,_]},l=(h)=>[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad",h]],c={k:"hot",all:1,n:"Too hot, or too many volts",g:"After a hot ESP32",step:e,s:ot.length,set:"Batteries, ESP32 and both drivers <b>out</b>. No USB cable. Dial on <b>200 Ω</b>.",end:'<div class="box ok"><b>The power side is good</b>Do not plug the ESP32 in yet. Tell me, and send me a photo of how it sat on the board.</div>',items:[Ce("P+","blue board","IN+","5V module, name on its back",[["00.0 to 03.0","g","ok"],["Only a 1","r","bad","Press the other side of the switch and test again. Still a 1? Then the module may be <b>backwards</b>: battery power goes into OUT. Do <b>not</b> put in the batteries. Send me a photo of both sides of the 5V module and of the underside of the board."]],"Press <b>I</b> on the switch, and leave it on for the next tests. Read the names on the <b>back</b> of the 5V module."),Ce("P+","blue board","OUT+","5V module, name on its back",l("Battery power goes straight to the 5V side. The module is backwards, or the BAT row touches the 5V row. Do <b>not</b> put in the batteries. Send me a photo of both sides of the 5V module and of the underside of the board."),"Wait 5 seconds, until the number stops."),Ce("P+","blue board","3V3 hole","front socket, USB end",l('Battery power touches the 3V3 row. This breaks an ESP32. Do <b>not</b> put in the batteries. There are only a few places where these two are close together.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>'),"Push a short wire into the first socket hole of the front row, at the USB end. Touch that wire."),Ce("OUT+","5V module","3V3 hole","front socket, USB end",l("The 5V row touches the 3V3 row. This breaks an ESP32. Do <b>not</b> put in the batteries. Send me a photo of both sides of the 5V module and of the underside of the board."),"The same wire in the same hole."),Ce("3V3","ESP32, lying on the table","GND","ESP32, other row",l("This ESP32 has a short circuit inside. Do not use it again, also not with USB. You need a new one."),"The ESP32 is cold and lies alone on the table."),Ce("OUT+","5V module","OUT-","5V module",Yt("4.8 to 5.2",["Above 5.2","Switch off and take the batteries out. The 5V module is broken or not a 5V one. Do not use it. You need a new one."],["Lower than 4.8, or 0","Switch off and take the batteries out. Tell me the number."]),"Only when all 5 tests before were good. ESP32 and drivers stay <b>out</b>. Dial on <b>20 DCV</b>, batteries in, switch on.")]};sn[3].splice(sn[3].findIndex((h)=>h.k=="von"),0,c);let u=sn[3].splice(sn[3].findIndex((h)=>h.k=="pstop"),1)[0];sn[3].splice(sn[3].findIndex((h)=>h.k=="von"),0,u),ot.push({hide:1,h:"",t:"",on:[...st,...si(4),...Bt,...cn,"cells","esp","led","press","dmm"],far:1,view:ur,lab:[],...xt([[t,ft.ip,"00.6",!0,[],"P+ and IN+, switch on","00.0 to 03.0",!1,an],[t,ft.op,"1",!0,[],"P+ and OUT+ must not touch","",!1,an],[t,s(0,bt),"1",!0,[],"P+ and 3V3 must not touch","",!1,an],[ft.op,s(0,bt),"1",!0,[],"OUT+ and 3V3 must not touch","",!1,an],[i(nt(0,bt)),i(nt(1,At)),"1",!0,[],"ESP32 alone: 3V3 and GND must not touch","",!1,an],[ft.op,ft.om,"5.02",!0,[],"Batteries in: OUT+ and OUT-","4.8 to 5.2 V"]].map((h)=>{if(h[6]==="")h[6]="only a 1, or above 50";return h}),{from:an,to:Ct,lead:3,before:(h)=>{let d=h-3,p=d>ht*5-0.05,_=Me(h,0.2,1.2);un(h>2.4),Rs(h,1.3,2.3),Z.cells.visible=p,nn(Z.cells,p?40*(1-Me(d,ht*5,ht*5+0.8)):0),Z.led.visible=!1,Z.esp.position.set(n[0]*_,n[1]*_+26*Math.sin(_*Fe),n[2]*_)}})})}var Qm=0;{let e=kn(ot,"Plug in"),t=[...st,...si(4)],s=["Place 1","Place 2"],r=pn("X12"),o=pn("X11"),a=pn("X3"),l=pn("X2"),c=(x,f)=>x.map((g,M)=>(g+f[M])/2),u=(x,f)=>[[`A clean gap, thick red wire on ${f}`,"g","ok"],["Solder or a thin strand joins them","r","bad",'This is the short circuit. Heat the solder and pull the clean tip out through the gap.<button class="fx" data-scene="fix33">Show me: take the solder away</button>'],[`The thick red wire is on ${x}`,"r","bad",`Wrong place: ${x} is the 3.3V pin. Take the thick red wire off ${x} and solder it on <b>${f}</b>.`]],h={k:"b33",all:1,n:"P+ touches 3V3",g:"After a hot ESP32",step:e,s:ot.length,set:"Batteries, ESP32 and both drivers <b>out</b>. Turn the board over, letter X at the USB end. Use a bright light and your phone camera to zoom in.",end:'<div class="box ok"><b>The short circuit is gone</b>Now do the tests for a hot ESP32 again, from the first one.</div><button class="big" data-ck="list" data-v="hot">Continue the hot ESP32 tests</button><button class="fx" data-ck="list" data-v="rboard">Or check everything for a new ESP32</button>',items:[{...Ce("A12","Driver 1, VCC, thin orange wire","A11","Driver 1, VM, thick red wire",u("A12","A11")),ask:"What do you see on your board?",lab:s},{...Ce("A3","Driver 2, VCC, thin orange wire","A2","Driver 2, VM, thick red wire",u("A3","A2")),ask:"What do you see on your board?",lab:s},{...Ce("Red","the 2 thick wires to A11 and A2","Orange","the thin wires on G8, G2 and A3",[["The plastic is whole everywhere","g","ok"],["Plastic is melted, or bare metal touches","r","bad","Move the wires apart. Put heat shrink or tape on the bare part, or change that wire."]]),ask:"What do you see on your board?",lab:["Wire 1","Wire 2"]},Ce("L4","BAT row","T10","3V3 row",[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad","Still joined. Do <b>not</b> put in the batteries. Send me a close photo of this side of the board, near A2 to A12 and G2 to G17."]],"Dial on <b>200 Ω</b>. Wait 5 seconds. Before the repair it was about 2.3.")]};h.items[3].a[1]+=", the bare wire",h.items[3].b[1]+=", the bare wire";let d=(x,f)=>{let g=Z.blob.children[0],M=c(x,f);g.position.set(M[0],-2.9,M[2]),g.rotation.y=0};sn[3].splice(sn[3].findIndex((x)=>x.k=="pstop"),0,h);let p=(x)=>Math.max(0,Math.min(3,Math.floor((x-Qt)/ht)));ot.push({hide:1,h:"",t:"",on:[...t,"dmm","blob"],flip:1,far:1,view:[134,92,5,-20],lab:[],zoom:(x)=>[[{p:c(r,o),w:24,q:"Driver 1: like this?",marks:[["A12",-1,...r],["A11",1,...o]]}],[{p:c(a,l),w:24,q:"Driver 2: like this?",marks:[["A3",-1,...a],["A2",1,...l]]}],[{p:pn("R8"),w:26,q:"Crossing at G8"},{p:pn("R3"),w:26,q:"Crossing at G3"}],[]][p(x)],...xt([[r,o,"",!0,[],"Look between A12 and A11","",!0],[a,l,"",!0,[],"Look between A3 and A2","",!0],[pn("R8"),pn("R3"),"",!0,[],"Look where red crosses orange","",!0],[pn("M4"),pn("E10"),"1",!1,[],"L4 and T10, not connected","only a 1, or above 50"]],{plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:(x)=>{let f=p(x);if(Z.dmm.visible=f==3,Z.blob.visible=f<2&&Math.sin(x*5)>-0.5,f<2)f?d(a,l):d(r,o)}})}),Qm=ot.length;let _=c(r,o);ot.push({hide:1,h:"",t:"",on:[...t,"blob","iron2"],flip:1,far:1,view:[134,92,5,-10],lab:[],zoom:()=>[{p:_,w:26,q:"A12 and A11, seen close",marks:[["A12",-1,...r],["A11",1,...o]]}],say:(x)=>[[x<1.6?"1. Batteries out. Wipe the hot tip clean":x<3.6?"2. Touch the extra solder for 2 seconds":x<5.4?"3. Pull the tip out through the gap":x<6.6?"4. Some solder left? Wipe the tip, do it again":"Done: a clean gap between A12 and A11",14,-4,-37]],play:{d:7.4,f:(x)=>{let f=Z.iron2.children[0],g=Z.blob.children[0],M=Me(x,3.6,5.2),w=26*(1-Me(x,0.8,1.8));d(r,o),Z.iron2.visible=x<6.2,f.position.set(_[0]+M*16,-3.2-w-M*5-20*Me(x,5.2,6.2),_[2]),_s(f,-0.6,1,0);let y=1-Me(x,3.7,4.7);if(Z.blob.visible=y>0.03,g.scale.set(0.9*y,0.7*y,1.7*y),x<0.01||x>=7.39)g.scale.set(0.9,0.7,1.7)}}})}{let e=kn(ot,"Plug in"),t=(r,o=0.9)=>{let[a,,l]=Wt(r,0);return[a,o,l]},n=[["Driver 1","X11","X12","X13"],["Driver 2","X2","X3","X4"]],i=(r,o,a)=>[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad",`<b>${r} has a short circuit inside</b>, between ${o} and ${a}. Do not use it again. You need a new one.`]],s=[["VM","VCC",1,2],["VCC","GND",2,3],["VM","GND",1,3]];sn[3].splice(sn[3].findIndex((r)=>r.k=="pstop"),0,{k:"drv1",n:"2. Each red driver alone",g:"Ready for the new ESP32",step:e,s:ot.length,set:"Take both drivers <b>out</b> of the board and lay them on the table. Use the end pins: VM, VCC and GND are side by side. Dial on <b>200 Ω</b>.",end:'<div class="box ok"><b>No short circuit in the drivers</b>If your board still has a short, it is on the solder side.</div><button class="big" data-ck="list" data-v="empty">Next: 3. What the new ESP32 will get</button><button class="fx" data-ck="list" data-v="b33">The board still has a short: find it</button>',items:n.flatMap((r)=>s.map(([o,a])=>({...Ce(o,r[0],a,r[0],i(r[0],o,a)),nm:`${r[0]}: ${o} and ${a}`})))}),ot.push({hide:1,h:"",t:"",on:["drv","dmm"],far:1,view:[140,100,-4,4],zoom:(r)=>{let o=Math.max(0,Math.min(5,Math.floor((r-Qt)/ht))),a=n[Math.floor(o/3)],[l,c,u,h]=s[o%3],d=t(a[u]),p=t(a[h]);return[{p:d.map((_,x)=>(_+p[x])/2-(x?0:3)),w:19,q:`${a[0]}: ${l} and ${c}`}]},lab:[["Driver 1",Nt(20.5),-4,jt(0)-3],["Driver 2",Nt(20.5),-4,jt(18)+3]],...xt(n.flatMap((r)=>s.map(([o,a,l,c])=>[t(r[l]),t(r[c]),"1",!0,[],`${r[0]}: ${o} and ${a}`,"only a 1, or above 50"])),{spot:[-34,-9,2],scale:0.62,size:0.8,halo:0.5,plain:1,lean:[Vi(-0.95,-1,-0.2),Vi(-0.95,-1,0.5)],cap:[26,-6,40],good:[20,-6,49],rest:[[4,-6,14],[4,-6,22]],before:()=>ei("drv").forEach((r)=>nn(r,0))})})}{let t=kn(ot,"Plug in"),n=[...st,...si(4)],i=(w,y)=>{let[E,,T]=nt(w,y);return[E,9,T]},s=[14,-13,-66],r=(w)=>w.map((y,E)=>y+s[E]),l=(w,y,E)=>`<div class="box ok"><b>${w}</b></div><button class="big" data-ck="list" data-v="${y}">Next: ${E}</button>`,c={k:"rboard",n:"1. No short on the board",p:[["M4","BAT row, row 4","E10","3V3 row, row 10",[]],["M4","BAT row, row 4","C4","5V row, row 4",[]],["M4","BAT row, row 4","H2","GND row, row 2",[]],["C4","5V row, row 4","H2","GND row, row 2",[]],["E10","3V3 row, row 10","H2","GND row, row 2",[]],["C4","5V row, row 4","E10","3V3 row, row 10",[]],["X12","Driver 1, VCC","X11","Driver 1, VM",[]],["X13","Driver 1, GND","X12","Driver 1, VCC",[]],["X3","Driver 2, VCC","X2","Driver 2, VM",[]],["X4","Driver 2, GND","X3","Driver 2, VCC",[]]]},u={...ar(c,t,ot.length,3,Ul+" Turn the board over, X at the USB end. Do the solder repair first. Wait 5 seconds at each place, until the number stops."),g:"Ready for the new ESP32",end:l("The solder board has no short","drv1","2. Each red driver alone")};u.items[0].q[1][3]='Battery power still touches 3V3. Do <b>not</b> put in the batteries.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>',ot.push(or(c,n));let h=(w,y)=>[[`0.00 to ${w}`,"g","ok"],[`Above ${w}`,"r","bad","Switch off and take the batteries out <b>now</b>. "+y]],d="Red: push one short wire into the hole and touch it. Black: the same with a second wire in a GND hole. The 2 wires must never touch each other.",p={k:"empty",all:1,n:"3. What the new ESP32 will get",g:"Ready for the new ESP32",step:t,s:ot.length,set:"Only when lists 1 and 2 are all good. ESP32 and drivers <b>out</b>. Dial on <b>20 DCV</b>, batteries in, press <b>I</b>.",end:l("The sockets are safe for a new ESP32","newesp","4. Put in the new ESP32"),items:[{...Ce("VIN hole","back socket, 1st hole at the USB end","GND hole","front socket, 2nd hole",Yt("4.80 to 5.20",["Above 5.20","Switch off and take the batteries out <b>now</b>. The 5V module gives too much. It would break the new ESP32 too. Tell me the number."],["Lower, or 0",'Is the switch on <b>I</b>? If yes, find where the power stops.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>']),d),nm:"VIN hole: 5 volts"},{...Ce("3V3 hole","front socket, 1st hole at the USB end","OUT-","5V module",h("0.20",'Power still reaches the 3V3 line. This is what broke the old ESP32.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>'),"Black tip on <b>OUT-</b> of the 5V module, and it stays there for all the next tests. This hole must be <b>empty</b> of power. The new ESP32 makes the 3.3 V itself."),nm:"3V3 hole: no power"},{...Ce("Front row","every other hole, one after the other","OUT-","5V module",h("0.20","Power reaches a signal pin. Tell me which hole, counted from the USB end."),"Move only the red wire, from hole 3 to hole 15."),nm:"Front row: no power"},{...Ce("Back row","every other hole, one after the other","OUT-","5V module",h("0.20","Power reaches a signal pin. Tell me which hole, counted from the USB end."),"Move only the red wire, from hole 3 to hole 15."),nm:"Back row: no power"},{...Ce("3V3 hole","front socket, 1st hole at the USB end","OUT-","5V module",h("0.50","A driver lets battery power through to 3V3. Take both drivers out, then test with one driver at a time. Tell me which one is bad."),"Switch <b>off</b>. Push in both red drivers, the ESP32 stays <b>out</b>. Wheels in the air. Switch <b>on</b>. A driver gets hot? Switch off."),nm:"Drivers in, 3V3 hole: no power"},{...Ce("Both rows","every other hole, not VIN","OUT-","5V module",h("0.50","A driver lets power through to a signal pin. Tell me which hole, counted from the USB end."),"Drivers still in. Test each hole of the front row, then of the back row, but not VIN. Then switch off."),nm:"Drivers in, all holes: no power"}]};ot.push({hide:1,h:"",t:"",on:[...n,...Bt,...cn,"cells","drv","press","dmm"],far:1,view:[164,96,6,-20],lab:[],zoom:(w)=>{let y=Math.max(0,Math.min(5,Math.floor((w-3)/ht))),E=y==0||y==3?At:bt;return[{p:i(y==2||y==3||y==5?7:1,E),w:y==2||y==3||y==5?46:20,q:["Back: VIN hole","Front: 3V3 hole","Front: holes 3 to 15","Back: holes 3 to 15","Front: 3V3 hole","Front, then back"][y]}]},...xt([[i(0,At),i(1,bt),"5.02",!0,[],"VIN hole and GND","4.80 to 5.20 V"],[i(0,bt),ft.om,"0.00",!0,[],"3V3 hole must have no power","0.00 to 0.20 V"],[i(2,bt),ft.om,"0.00",!0,[],"Front row, hole by hole","0.00 to 0.20 V",!1,Ct,30.48],[i(2,At),ft.om,"0.00",!0,[],"Back row, hole by hole","0.00 to 0.20 V",!1,Ct,30.48],[i(0,bt),ft.om,"0.00",!0,[],"Drivers in: 3V3 hole, no power","0.00 to 0.50 V"],[i(2,bt),ft.om,"0.00",!0,[],"Drivers in: every hole except VIN","0.00 to 0.50 V",!1,Ct,30.48]],{from:an,to:Ct,lead:3,plain:1,spot:[-74,-9,2],size:0.8,halo:0.6,cap:[0,14,-45],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:(w)=>{let y=w-3,E=y>ht*4-0.05;nn(Z.cells,40*(1-Me(w,0.3,1.2))),Rs(w,1.3,2.3),un(w>2.4&&!(E&&y<ht*4+0.8)),Z.drv.visible=E,ei("drv").forEach((T)=>nn(T,12.5+22*(1-Me(y,ht*4,ht*4+0.7))))}})});let _=(w)=>[["Only a 1, or a number above 50","g","ok"],["A number below 50","r","bad",w]],x="This new ESP32 is bad. Do not plug it in. Take it back to the shop unused and ask for another one.",f={k:"newesp",all:1,n:"4. Put in the new ESP32",g:"Ready for the new ESP32",step:t,s:ot.length,set:"Batteries out. The new ESP32 lies <b>alone</b> on the table. Dial on <b>200 Ω</b>.",end:l("The new ESP32 works on battery power","von","Everything plugged in"),items:[{...Ce("3V3","new ESP32, front row","GND","new ESP32, back row",_(x),"You can do this test in the shop, before you pay."),nm:"New ESP32 alone: 3V3 and GND"},{...Ce("VIN","new ESP32, back row","GND","new ESP32, front row",_(x)),nm:"New ESP32 alone: VIN and GND"},{...Ce("VIN","ESP32, back row","GND","ESP32, front row",Yt("4.8 to 5.2",["Something else, or it gets hot","Switch off and take the batteries out <b>now</b>. Take the ESP32 out. Tell me the number."]),"Only when list 3 is all good. Drivers out, switch off. Push in the ESP32 with the <b>USB port at the edge of the board</b>, and no empty socket hole at the USB end. No USB cable. Dial on <b>20 DCV</b>, batteries in, switch on. Hold a finger near the ESP32 for 10 seconds."),nm:"ESP32 in: VIN and GND"},{...Ce("3V3","ESP32, front row","GND","ESP32, back row",Ku(0),"The red light on the ESP32 is on, and it stays cool."),nm:"ESP32 in: 3V3 and GND"}]};ot.push({hide:1,h:"",t:"",on:[...n,...Bt,...cn,"cells","esp","led","press","dmm"],far:1,view:ur,lab:[],...xt([[r(nt(0,bt)),r(nt(1,At)),"1",!0,[],"New ESP32 alone: 3V3 and GND","only a 1, or above 50",!1,an],[r(nt(0,At)),r(nt(1,bt)),"1",!0,[],"New ESP32 alone: VIN and GND","only a 1, or above 50",!1,an],[nt(0,At),nt(1,bt),"5.02",!0,[],"ESP32 in: VIN and GND","4.8 to 5.2 V"],[nt(0,bt),nt(1,At),"3.30",!0,[],"ESP32 in: 3V3 and GND","3.20 to 3.40 V"]],{from:an,to:Ct,plain:1,before:(w)=>{let y=w-Qt-ht*2,E=1-Me(y,0,0.45),T=y>-0.05;Z.esp.position.set(s[0]*E,s[1]*E+24*Math.sin(E*Fe),s[2]*E),Z.cells.visible=T,nn(Z.cells,T?30*(1-Me(y,0.1,0.5)):0),Rs(y,0.35,0.7),un(y>0.7),Z.led.visible=y>0.8}})});let g=sn[3],M=g.splice(g.findIndex((w)=>w.k=="drv1"),1)[0];g.splice(g.findIndex((w)=>w.k=="hot"),0,u,M,p,f)}var eg=0,tg=0,ng=0,ig=0;{let e=(o,a,l)=>o>a&&o<l&&(o-a)%0.8<0.45;ng=Lt.length,Lt.push(((o)=>({hide:1,h:"",t:"",...o,on:[...o.on,...ti("t",Jo,"ARBHG"),...en(ws.map((a)=>"t"+a))]}))($m("jump2",[{wire:"Wire: back hole 1 to back hole 3",see:"the LEFT light",lamps:["yl"],x:-28,lab:[["1: VIN",nt(0,At)[0]-9,12,nt(0,At)[2]],["3: pin 13",nt(2,At)[0]+12,12,nt(2,At)[2]+2]]},{wire:"Wire: back hole 1 to front hole 15",see:"the RIGHT light",lamps:["yr"],x:28,lab:[["1: VIN",nt(0,At)[0]-9,12,nt(0,At)[2]],["15: pin 23",nt(14,bt)[0]+12,12,nt(14,bt)[2]]]}],null,{d:5.8,say:(o)=>[["Later the software blinks them",-4,10,-41],[o<2.8?"Stick to the left":"Stick to the right",0,0,80]],f:(o)=>{if(o<0)return;Z.tylG.visible=e(o,0.2,2.7),Z.tyrG.visible=e(o,3,5.6)}}))),ig=Lt.length,Lt.push({hide:1,h:"",t:"",on:[...st,...Bt,...cn,"cells","plug","chled","press"],far:1,view:[206,150,-8,-96],lab:[],say:(o)=>[[o<4?"1. Touch the charging board for 3 seconds":o<8?"2. Touch both batteries":"3. Too hot, or a burnt smell? Charger out",-112,re+2,42],...o>1.2&&o<4?[["Hot, but you can hold it: OK",-80,re+4,-24,"swn"]]:o>5.2&&o<8?[["A little warm: OK",-152,re+2,8,"swn"]]:o>9.6?[["Leave it out, tell me",-90,re+4,-24,"swf"]]:[]],zoom:(o)=>o<4?[{p:[-78,re+4,-56],w:56,q:"Touch here, 3 seconds"}]:o<8?[{p:[-152,re+8,-36],w:110,q:"Touch both batteries"}]:[{p:[-88,re+4,-56],w:70,q:"Pull the charger out"}],play:{d:11.5,f:(o)=>{un(!1);let a=1-Me(o,8.4,9.6),l=Z.plug.children[0],c=(u,h,d)=>d+26*(1-Me(o,u,u+0.8))+26*Me(o,h,h+0.5);l.position.set(-97-26*(1-a),re+3.2+8*(1-a),-56),Z.chled.visible=o<8.5,Z.press.visible=o>0.2&&o<8,o<4?Z.press.position.set(-72,c(0.2,3.5,re+9),-56):Z.press.position.set(-150,c(4.2,7.5,re+25),o<5.9?-46:-46+20*Me(o,5.9,6.4))}}});let t=(o)=>0.4*(Me(o,4.6,5.4)-Me(o,7.2,8)),n=(o)=>o>1.7&&(o<4.8||o>8);tg=Lt.length,Lt.push({hide:1,h:"",t:"",on:[...st,...Bt,...cn,"cells","press",...ti("t",["bat"],"ARBHG"),"w_tbl1","w_tbl2"],far:1,view:[262,176,8,-74],lab:[],say:(o)=>[[o<1.7?"Both batteries in, press I":o<4.6?"Light ON: battery power is good":o<7.2?"One battery does not touch: light OFF":o<8?"Push the battery in again":"Light ON. Still off? Wake up the blue board",-70,14,-104],...n(o)?[["ON",ii+13,re+4,78,"swn"]]:[["OFF",ii+13,re+4,78,"swf"]]],zoom:(o)=>[{p:[ii,Qo,70],w:44,low:1,q:n(o)?"Light on":"Light off"}],play:{d:9.4,f:(o)=>{Rs(o,0.5,1.5),un(o>1.6);let a=t(o);is((l)=>l?a:0),Z.tbatG.visible=n(o)}}}),eg=Lt.length;let i=ln.n1,s=[["L4","M4: 33k and the BAT row"],["L3","M3: one leg of both"],["L2","M2: 5k and the GND row"]],r=(o)=>Math.min(2,Math.floor(o/1.7));Lt.push({hide:1,h:"",t:"",on:[...st,"rsense","rdots","w_n1","iron2"],flip:1,far:1,view:[92,74,-2],lab:[Hi("M3","L3",7),Hi("M16: pin 34","L16",15)],say:(o)=>[[o<5.1?`${r(o)+1} of 4: ${s[r(o)][1]}`:"4 of 4: thin wire from M3 to M16",0,-4,-31]],zoom:(o)=>{let a=o<5.1?Wt(s[r(o)][0],-2.5):o<6.6?i.a:i.b;return[{p:a,w:18,q:o<5.1?"Solder "+Gt(s[r(o)][0]):o<6.6?"Start on M3":"Solder on M16",marks:o<5.1?[[Gt(s[r(o)][0]),1.4,...a]]:[]}]},play:{d:9,f:(o)=>{Z.rsense.children.forEach((h)=>{h.visible=!0,nn(h,0)});let a=!1;s.forEach(([h],d)=>{let p=(o-d*1.7)/1.6;if(ei("rdots")[d].visible=p>0.5,p>0&&p<1)a=eo(Wt(h,-2.5),p)||a});let[l,c,u]=Z.w_n1.children;if(Z.w_n1.visible=o>5.4,l.geometry.setDrawRange(0,Math.floor(l.geometry.index.count*Me(o,6,7)/60)*60),c.visible=o>5.6,u.visible=o>7.9,o>5.1&&o<6.2)a=eo(i.a,(o-5.1)/1.1)||a;if(o>7.1&&o<8.6)a=eo(i.b,(o-7.1)/1.5)||a;if(!a)Z.iron2.visible=!1}}})}{let e=(h,d)=>{let[p,,_]=nt(h,d);return[p,9,_]},t=(h)=>{let[d,,p]=Wt(h,0);return[d,9,p]},n=e(1,bt),r=Yt("4.80 to 5.20",["Lower, or 0",'Is the switch on <b>I</b>, and is B+ and B- 6.4 to 8.4? Then find the bad contact.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>'],["Above 5.20","Switch off and take the batteries out <b>now</b>. Do not put the ESP32 in. Tell me the number and the place."]),o=Yt("6.4 to 8.4",["Lower, or 0",'The battery power does not get here.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>'],["A minus number","Your 2 tips are swapped."]),a=Yt("0.00 to 0.50",["Above 0.50",'Switch off and take the batteries out <b>now</b>. Battery power or 5 volts reaches the 3V3 line. Do not put the ESP32 in.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>']),l=[[ft.op,ft.om,"5.02","OUT+","5V module","OUT-","5V module",r,"5 V: OUT+ of the 5V module"],[Sm("G4"),ft.om,"5.02","G4","5V row, any hole from A4 to G4","OUT-","5V module",r,"5 V: the 5V row"],[e(0,At),n,"5.02","VIN hole","back socket, 1st hole at the USB end","GND hole","<b>front</b> socket, 2nd hole",r,"5 V: VIN hole of the ESP32"],[ft.ip,ft.im,"7.60","IN+","5V module","IN-","5V module",o,"Battery: IN+ of the 5V module"],[t("X11"),ft.om,"7.60","VM hole","driver 1 socket, last hole on the outer side","OUT-","5V module",o,"Battery: VM hole of driver 1"],[t("X2"),ft.om,"7.60","VM hole","driver 2 socket, last hole on the outer side","OUT-","5V module",o,"Battery: VM hole of driver 2"],[e(0,bt),ft.om,"0.00","3V3 hole","front socket, 1st hole at the USB end","OUT-","5V module",a,"0 V: 3V3 hole of the ESP32"],[t("X12"),ft.om,"0.00","VCC hole","driver 1 socket, beside VM","OUT-","5V module",a,"0 V: VCC hole of driver 1"]];sn[3].splice(sn[3].findIndex((h)=>h.k=="newesp"),0,{k:"volts5",all:1,n:"Voltage map: where is 5 volts",g:"Ready for the new ESP32",step:kn(ot,"Plug in"),s:ot.length,set:"ESP32 and both drivers <b>out</b>. Batteries in, press <b>I</b>. Dial on <b>20 DCV</b>. The black tip stays on <b>OUT-</b>. For a hole, push one short wire in and touch it with the red tip. <b>Green</b> is 5 volts, <b>pink</b> is battery power, <b>gold</b> is 0 until the ESP32 is in.",end:'<div class="box ok"><b>Every voltage is right</b>Switch off. Now test every pin of the ESP32 sockets from the back, with the drivers in.</div><button class="big" data-ck="list" data-v="holes">Next: every ESP32 pin, from the back</button>',items:l.map((h)=>({...Ce(h[3],h[4],h[5],h[6],h[7]),nm:h[8]}))});let c=(h,d,p)=>[h[0]+d,h[1]+3,h[2]+p],u=[["5 V",...c(ft.op,9,0),"swn"],["5 V",...c(Sm("G4"),0,7),"swn"],["5 V",...c(e(0,At),-9,0),"swn"],["Battery",...c(ft.ip,-12,3),"swf"],["Battery",...c(t("X11"),12,6),"swf"],["Battery",...c(t("X2"),11,0),"swf"],["0 V",...c(e(0,bt),-9,0)],["0 V",...c(t("X12"),9,-5)]];ot.push({hide:1,h:"",t:"",on:[...st,...si(4),...Bt,...cn,"cells","press","dmm"],far:1,view:[164,100,8,-16],lab:u,zoom:(h)=>{let d=Math.max(0,Math.min(7,Math.floor((h-3)/ht))),p=l[d];return[{p:p[0],w:26,q:`Red tip: ${p[3]}`,c:"rd"},{p:p[1],w:26,q:`Black: ${p[5]}`}]},...xt(l.map((h,d)=>[h[0],h[1],h[2],!0,[],`${d+1} of 8: ${h[3]}`,d<3?"4.80 to 5.20 V":d<6?"6.4 to 8.4 V":"0.00 to 0.50 V"]),{from:an,to:Ct,lead:3,plain:1,spot:[-74,-9,2],size:0.8,halo:0.6,cap:[14,14,-46],good:[14,14,-34],rest:[[-44,-6,14],[-44,-6,24]],before:(h)=>{nn(Z.cells,40*(1-Me(h,0.3,1.2))),Rs(h,1.3,2.3),un(h>2.4)}})})}{let e="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),t="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),i=pn("H2"),s=pn("B6"),r=(h,d)=>String.fromCharCode(65+h)+d,o=Gi,a=(h)=>{let d=["standby","front","rear"].flatMap((p)=>o[p]).find((p)=>p.a==h);return d?", goes to "+d.bn.replace(", "," "):""},l=(h)=>/^\d+$/.test(h)?"Pin "+h:h,c=(h)=>[["0.00 to 0.50","g","ok"],["Above 0.50","r","bad","Switch off and take the batteries out <b>now</b>. Do not put the ESP32 in. "+h]],u=[["VIN","A16"],["3V3","A6"],...t.map((h,d)=>[h,r(d,6)]).slice(2),...e.map((h,d)=>[h,r(d,16)]).slice(2)];sn[3].splice(sn[3].findIndex((h)=>h.k=="newesp"),0,{k:"holes",n:"Every ESP32 pin, from the back",g:"Ready for the new ESP32",step:kn(ot,"Plug in"),s:ot.length,set:"Switch off. Push in <b>both drivers</b>, the ESP32 stays <b>out</b>. Turn the board over, <b>letter X at the USB end</b>, and lay it on something that is not metal. Wheels in the air. Batteries in, press <b>I</b>, dial on <b>20 DCV</b>. Each tip touches <b>only one</b> solder point.",end:'<div class="box ok"><b>The sockets are safe for the new ESP32</b>Switch off and take the batteries out. Now test the new ESP32 alone.</div><button class="big" data-ck="list" data-v="newesp">Next: 4. Put in the new ESP32</button>',items:u.map(([h,d],p)=>{let _=Gt(d),x=l(h);return p?{...Ce(_,`${x}, row ${d.slice(1)}${a(d)}`,"Q2","GND row, the bare wire, any place from I2 to X2",c(h=="3V3"?'Power reaches the 3V3 line. This breaks an ESP32.<button class="fx" data-ck="list" data-v="b33">Show me the places</button>':`Power reaches ${x}. Take both drivers out and test <b>${_}</b> again. Tell me both numbers.`),p==1?"Now the black tip stays on the <b>GND row</b>. Move only the red tip.":""),nm:`${_}: ${x}, 0 V`}:{...Ce(_,"VIN, row 16","W6","GND leg of the ESP32, row 6",Yt("4.80 to 5.20",["Lower, or it jumps",'Is the switch on <b>I</b>? Then find the bad contact.<button class="fx" data-ck="list" data-v="pstop">Find where the power stops</button>'],["Above 5.20","Switch off and take the batteries out <b>now</b>. Do not put the ESP32 in. Tell me the number."],["A minus number","Your 2 tips are swapped. If they are not, stop: 5V and GND are swapped. Tell me."]),"Hold it for <b>1 minute</b>: the number must stay the same. Then switch off and on 3 times: it must come back to 5 each time."),nm:`${_}: VIN, 5 V`}})}),ot.push({hide:1,h:"",t:"",on:[...st,...si(4),"drv","dmm"],flip:1,far:1,view:[134,92,5,-20],lab:[["Power ON",30,-4,37,"swn"]],zoom:(h)=>{let d=Math.max(0,Math.min(u.length-1,Math.floor((h-Qt)/ht))),[p,_]=u[d];return[{p:pn(_),w:17,q:`Red ${Gt(_)}: ${l(p)}`,c:"rd"},{p:d?i:s,w:17,q:d?"Black: GND row":"Black W6: GND"}]},...xt(u.map(([h,d],p)=>[pn(d),p?i:s,p?"0.00":"5.02",!0,[],p?`${Gt(d)}: ${l(h)}, no power`:"X16 and W6: 5 volts",p?"0.00 to 0.50 V":"4.80 to 5.20 V"]),{from:an,to:Ct,plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,halo:0.6,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:()=>ei("drv").forEach((h)=>nn(h,12.5))})})}{let e=sn[4],t=(f)=>kn(Lt,f),n=[222,140,14,-28],i={spot:[-108,-9,26],cap:[0,24,-46],good:[0,24,-36],plain:1},s=[168,130,-26,-24],r={plain:1,sg:-1,spot:[-82,22,24],scale:0.66,size:0.8,halo:0.7,cap:[14,-4,-36],good:[14,-4,-45],rest:[[-54,19,24],[-54,19,14]]};Ye("rloose",(f)=>[[-20,Nm],[20,Um]].forEach(([g,M])=>{Lm(f,g,re+3,48,M).rotation.z=Fe/2,k(f,qe(0.35,24),St,g,re+3,48).rotation.z=Fe/2}));let o=(f,g)=>[[f,"g","ok"],["Only a 1","r","bad","The tips do not touch bare metal, or the dial is on the wrong number. Press harder and check the dial. Still a 1? Use a new resistor."],["Another number","r","bad",g]],a=[...ti("b",[...xs,...Kr],"ARB")],l=(f,g=22)=>(M)=>{let w=f[Math.max(0,Math.min(f.length-1,Math.floor((M-Qt)/ht)))];return[{p:w[0],w:g,q:"Red tip",c:"rd"},{p:w[1],w:g,q:"Black tip"}]};{let f=jo.map(([,g])=>[Xr(g,Vt),ir(g,Vt)]);e.push({k:"r330",n:"The 4 light resistors",g:Fl,step:t("Resistors"),s:Lt.length,set:"Lights not connected to the board yet. Dial on <b>2000</b> in the Ω part.",items:["White light 1","White light 2","Red light 1","Red light 2"].map((g)=>Ce("Leg 1",g+", where the light joins","Leg 2","free end of the same resistor",o("310 to 350","This is not a 330 ohm resistor. Do not use it. Take a beige one and measure it first.")))}),Lt.push({hide:1,h:"",t:"",on:[...a,"dmm"],flip:1,far:1,view:s,lab:[],zoom:l(f),...xt(f.map((g,M)=>[...g,"330",!0,[],["white light 1","white light 2","red light 1","red light 2"][M],"310 to 350"]),{...r,cap:[14,19,22],good:[14,19,12],to:11})})}let c=(f,g,M,w,y)=>{let E=M.map((T)=>[ln[T].a,ln[T].b]);e.push({k:f,n:g,g:$r,step:w,s:Lt.length,set:Ul+" Board on its back, X at the USB end. Touch the solder, not the heat shrink. If a joint is covered, slide the heat shrink away first.",items:M.map((T)=>{let[m,S]=[ln[T].from,ln[T].to].map((P)=>P.split(", "));return{...Ce(m[1][0].toUpperCase()+m[1].slice(1),m[0],Hm[T]||S[1][0].toUpperCase()+S[1].slice(1),S[0],wi("This wire has no contact. Solder it again at both ends.")),nm:`${ln[T].from} to ${ln[T].to}`}})}),Lt.push({hide:1,h:"",t:"",on:[...st,...y,"dmm"],flip:1,far:1,view:s,lab:[],zoom:l(E),...xt(M.map((T,m)=>[...E[m],"00.4",!0,["w_"+T],`${ln[T].from} to ${ln[T].to}`]),r)})};c("white","White light wires",Wi,t("Connect the white"),[...ti("b",xs,"ARB"),...en(Wi)]),c("red","Red light wires",Ss,t("Connect the red"),[...a,...en(Wi),...en(Ss)]),e.push(ar(Au,t("Connect the red"),Lt.length)),Lt.push(or(Au,st)),c("yellow","Yellow light wires",ws,t("Add the 2 yellow"),[...ti("b",Jo,"ARB"),...en(ws)]),e.push(ar(Ru,t("Add the 2 yellow"),Lt.length)),Lt.push(or(Ru,st)),e.push({k:"r5k",n:"The 33k and the 5k",g:Fl,step:t("Add the battery"),s:Lt.length,set:"Measure them <b>before</b> you solder them in. Dial on <b>200k</b> in the Ω part.",items:[Ce("Leg 1","33k resistor","Leg 2","same resistor",o("31 to 35","This is not the 33k. About 5 means that you hold the 5k. Do not mix them.")),Ce("Leg 1","5k resistor","Leg 2","same resistor",o("04.5 to 05.5","This is not the 5k. About 33 means that you hold the 33k. About 10 means that it is a 10k: tell me, it works too, but then the next test shows 1.45 to 2.0."))]}),Lt.push({hide:1,h:"",t:"",on:[...T1,"rloose","dmm"],far:1,view:n,lab:[["33k",-20,2,58],["5k",20,2,58]],...xt([[-20,"33.0","33k resistor","31 to 35"],[20,"05.0","5k resistor","04.5 to 05.5"]].map(([f,g,M,w])=>[[f-9,re+3.4,48],[f+9,re+3.4,48],g,!0,[],M,w]),{...i,to:13})});let u='<button class="fx" data-scene="sense">Show me the 3 solder points</button>',h="Press <b>O</b>, take both batteries out and turn the board over. ";e.push({k:"v34c",all:1,n:"Battery check, L3",g:Mi,step:t("Test the battery"),s:Lt.length,set:"<b>1.</b> ESP32 and both drivers <b>out</b>.<br><b>2.</b> Put <b>both batteries in</b>.<br><b>3.</b> Press <b>I</b>. The small battery light turns on.<br><b>4.</b> Dial on <b>20 DCV</b>.",items:[{...Ce("OUT+","5V module","OUT-","5V module",Yt("4.80 to 5.20",["Lower, or 0",'The power is <b>not on</b>. Push both batteries in well, + and - the right way. Press <b>I</b>. The battery light must be on.<a class="fx" href="../motors/#check-pstop">Still 0? Find where the power stops</a>'],["A minus number","Your 2 tips are swapped."])),nm:"Is the power on?"},{...Ce("L3","metal leg of the 2 resistors, top side","OUT-","5V module, stays there",Yt("0.80 to 1.15",["Above 1.15","Switch off. Do <b>not</b> plug in the ESP32. More than 5: the 33k and the 5k are swapped, or the 5k has no contact at L3 or L2. 1.45 to 2.0: your 5k is really a 10k. That is safe too, tell me. Another number: tell me."],["Lower, or 0",'The power is on, so one solder point is bad. 2 short tests show which one.<button class="fx" data-ck="list" data-v="l3z">Find the bad point</button>']),"Leave the power on. Move only the red tip."),nm:"L3: battery check"}]}),Lt.push({hide:1,h:"",t:"",...Ym()}),e.push({k:"l3z",fix:1,all:1,n:"L3 shows 0",g:"Find the bad point",step:t("Test the battery"),s:Lt.length,set:"The switch is still <b>on</b>. Dial on <b>20 DCV</b>.",end:'<div class="box no"><b>The bad point is M3</b>'+h+"Melt <b>M3</b> again for 2 seconds, with a little new solder. It must hold <b>both</b> resistor legs and the thin wire."+u+'</div><button class="big" data-ck="list" data-v="v34c">Fixed, test L3 again</button>',items:[{...Ce("L4","metal leg of the 33k, top side","OUT-","5V module",Yt("6.4 to 8.4",["Lower, or 0","The bad point is <b>M4</b>. "+h+"Melt <b>M4</b> again for 2 seconds. The solder must hold the 33k leg <b>and</b> the bare wire."+u])),nm:"L4: battery power"},{...Ce("L3","leg of the 5k","L2","other leg of the 5k",[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad","Solder joins L3 to GND. "+h+"Look between <b>M3</b> and <b>M2</b>, and at the thin wire. Melt the extra solder and pull it away."+u]],"Press <b>O</b>. Take <b>both batteries out</b>. Wait 5 seconds. Dial on <b>200 Ω</b>."),nm:"Power off: L3 and L2 do not touch"}]});{let f=[[Ql("L4",1.4),"L4",ft.om,"OUT-"],[Ql("L3",2.4),"L3",Ql("L2",1.4),"L2"]],g=xt([[f[0][0],ft.om,"7.60",!0,[],"L4 and OUT-, power on","6.4 to 8.4 V"],[f[1][0],f[1][2],"1",!0,[],"Power off: L3 and L2","only a 1, or above 50",!1,an]],{to:Ct,cap:[-30,24,-76],before:(M)=>{Xm();let w=M-Qt-ht,y=w>-0.05;un(!y),Z.tbatG.visible=!y,Z.press.visible=!1,nn(Z.cells,y?46*Me(w,0,0.7):0)}});Lt.push({hide:1,h:"",t:"",on:Wm,far:1,view:ur,lab:[],...g,zoom:qm(f,Qt)})}let d=(f,g)=>[[f,"g","ok"],["The same, or lower","r","bad",g]],p=["B+","blue board","B-","blue board"];e.push({k:"chg",fix:1,all:1,n:"Is it charging?",fin:"Yes, it is charging",g:"A quick test, 1 minute",step:t("First charge"),s:Lt.length,set:"Switch <b>off</b>, both batteries in. Dial on <b>20 DCV</b>. The 2 tips must not touch each other.",end:'<div class="box ok"><b>The number goes up, so it charges</b>Leave the charger in until the full light turns on. Stay in the room and touch the batteries every 10 minutes.</div>',items:[{...Ce(...p,Yt("6.4 to 8.4",["Below 6.4","A battery does not touch, or is almost empty. Push both in well and measure again. Still below 6.4? Tell me the number first."]),"Charger <b>out</b>. Write the number down."),nm:"1. Charger out"},{...Ce(...p,d("Higher than before","It may not charge. Is a light on the charging board on? No light: use another cable and a 5V 2A charger, best a cable with the big old USB plug on the charger side. Light on, but the number is the same: wait 5 minutes and measure again. Still the same? Tell me both numbers."),"Plug the charger <b>in</b>. Keep the tips there. The number goes up a little, for example from 7.12 to 7.25."),nm:"2. Charger in: goes up"},{...Ce(...p,d("Higher again","Pull the charger out and tell me the 3 numbers."),"Leave the charger in for <b>10 minutes</b>. Then measure the same place again."),nm:"3. After 10 minutes: higher again"}]});{let f=Ke("bms",Ve,"bp"),g=Ke("bms",Ve,"bm"),M=xt([[f,g,"7.12",!0,[],"Charger out","write it down"],[f,g,"7.25",!0,[],"Charger in: goes up a little","higher than before"],[f,g,"7.33",!0,[],"After 10 minutes","higher again"]],{plain:1,to:Ct,cap:[-112,24,-76],before:(w)=>{let y=w-Qt-ht,E=Me(y,0,0.7),T=Z.plug.children[0];un(!1),is(),T.position.set(-97-26*(1-E),re+3.2+8*(1-E),-56),Z.chled.visible=y>0.8}});Lt.push({hide:1,h:"",t:"",on:[...st,...Bt,...cn,"cells","plug","chled","dmm"],far:1,view:Qr,lab:[],...M,zoom:(w)=>w>Qt+ht&&w<Qt+2*ht?[{p:[-80,re+3,-56],w:56,q:"Charger in, light on"}]:[]})}let _=(f,g)=>`<tr><td>${f}</td><td class="y" style="white-space:nowrap">${g}</td></tr>`,x=(f)=>[[f,"g","ok"]];e.push({k:"spd",fix:1,all:1,n:"How fast does it charge?",fin:"Your charging speed",g:"A quick test, 30 minutes",step:t("First charge"),s:Lt.length,set:"Switch <b>off</b>, both batteries in. Dial on <b>20 DCV</b>.",end:"<table><tr><th>B+ and B-, charger out</th><th>About</th></tr>"+_("7.0","10%")+_("7.2","20%")+_("7.4","45%")+_("7.6","60%")+_("7.8","70%")+_("8.0","80%")+_("8.2","90%")+_("8.3 to 8.4","100%")+'</table><div class="box ok"><b>Your speed</b>Second % minus first % = what went in during 30 minutes. <b>10%</b> is about 500 mA, <b>20%</b> is about 1000 mA, for 2500 mAh batteries. For your board, 15 to 25% is normal.</div><div class="box no"><b>Careful</b>This is only a rough number. Do <b>not</b> use the 10A hole of the multimeter for this. One slip makes a short circuit.</div>',items:[{...Ce(...p,x("I wrote it down")),more:"Charger <b>out</b>. Wait 2 minutes. Write down the number and the time.",nm:"1. Charger out: first number",ask:"Write down what your multimeter shows."},{...Ce(...p,x("30 minutes are over")),more:"Charger <b>in</b> for <b>30 minutes</b>. Stay in the room. The number is too high while the charger is in, so do not use this one.",nm:"2. Charge for 30 minutes",ask:"Wait."},{...Ce(...p,x("I wrote it down")),more:"Charger <b>out</b>. Wait 2 minutes again. Write down the new number.",nm:"3. Charger out: second number",ask:"Write down what your multimeter shows."}]});{let f=Ke("bms",Ve,"bp"),g=Ke("bms",Ve,"bm"),M=xt([[f,g,"7.12",!0,[],"1. Charger out, wait 2 minutes",""],[f,g,"7.55",!0,[],"2. Charger in for 30 minutes",""],[f,g,"7.40",!0,[],"3. Charger out, wait 2 minutes",""]],{plain:1,to:Ct,cap:[-112,24,-76],before:(w)=>{let y=w-Qt-ht,E=Me(y,0,0.7)*(1-Me(y,ht,ht+0.7)),T=Z.plug.children[0];un(!1),is(),T.position.set(-97-26*(1-E),re+3.2+8*(1-E),-56),Z.chled.visible=y>0.8&&y<ht}});Lt.push({hide:1,h:"",t:"",on:[...st,...Bt,...cn,"cells","plug","chled","dmm"],far:1,view:Qr,lab:[],...M,zoom:(w)=>w>Qt+ht?[{p:[-84,re+3,-56],w:64,q:w<Qt+2*ht?"Charger in":"Charger out"}]:[]})}e.push({k:"full",n:"Fully charged batteries",g:Mi,step:t("First charge"),s:Lt.length,set:"Do this <b>after charging</b>, when the full light is on. Charger out, switch <b>off</b>. Dial on <b>20 DCV</b>.",items:[Ce("B+","blue board","B-","blue board",Yt("8.2 to 8.4",["6.4 to 8.2","The batteries are <b>good</b>, but not full yet. Before charging this is normal. Charge them, stay beside them, and measure again when the full light is on."],["Below 6.4","Almost empty, or a battery does not touch. Push both batteries in well and measure again. Still below 6.4? Tell me the number before you charge."],["Above 8.5","Take both batteries out and do not charge again. Tell me the number."])),Ce("BM","blue board","B-","blue board",Yt("4.1 to 4.2",["Lower than 4.1","Not charged yet? Then BM must be <b>half</b> of the B+ number, for example 3.56 when B+ is 7.12. That is good. Charged, and B+ is full but BM is not: the 2 batteries are not equal. Tell me both numbers."],["Above 4.25","Take both batteries out and do not charge again. Tell me the number."]))]}),Lt.push({hide:1,h:"",t:"",on:[...st,...Bt,...cn,"cells","dmm"],far:1,view:Qr,lab:[],...xt([[Ke("bms",Ve,"bp"),Ke("bms",Ve,"bm"),"8.35",!0,[],"B+ and B-","8.2 to 8.4 V"],[Ke("bms",Ve,"mid"),Ke("bms",Ve,"bm"),"4.17",!0,[],"BM and B-","4.1 to 4.2 V"]],{plain:1,to:Ct,cap:[-112,24,-76],before:()=>{un(!1),is()}})})}var ec=document.body.dataset.part,sg={2:Wn,3:ot,4:Lt}[ec];Z.usb.scale.setScalar(0.95);var C1=Su({G:Mu,P:Z,loose:{},tags:[],STEPS:sg,area:210,matSize:[460,260],onPlay:(e,t)=>dispatchEvent(new CustomEvent("guide",{detail:[e,t]}))});for(let e of[...Wn,...ot,...Lt])if(e.play&&e.on.includes("switch")){let t=e.play.f,n=e.say,i=null;e.play.f=(s)=>{if(Xu=null,Z.esp.position.set(0,0,0),Z.cells.position.y=0,e.on.includes("cells"))is();if(t(s),i=Xu,i==null)Z.switch.children[0].children.find((r)=>r.name=="lit").visible=!1},e.say=(s)=>[...n?.(s)||[],...i==null?[]:[[i?"Switch ON":"Switch OFF",-46,re+2,78,i?"swn":"swf"]]]}window.B1=Object.assign(om(C1),{X:sg.filter((e)=>!e.hide).map((e)=>[e.h,e.t]),fault:um,LEAD:Qt,DM:ht,SCENE:{cut:ec==3?E1:0,dial:jm[ec],fix33:Qm,blight:tg,sense:eg,ytest:ng,warm:ig},CHECKS:sn[ec]});})();
