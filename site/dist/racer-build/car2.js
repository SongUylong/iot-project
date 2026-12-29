(()=>{var Pu="188",Yi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Iu=0,Il=1,Du=2;var Fr=1,Wo=2,ir=3,sr=0,on=1,Kn=2,gs=0,Or=1,Dl=2,Ll=3,Nl=4,Lu=5;var rr=100,Nu=101,Uu=102,Fu=103,Ou=104,Bu=200,ku=201,zu=202,Gu=203,Hu=204,Vu=205,Wu=206,Xu=207,qu=208,Yu=209,Zu=210,$u=211,Ju=212,Ku=213,ju=214,Qu=0,td=1,ed=2,Ul=3,nd=4,id=5,sd=6,rd=7,od=0,ad=1,ld=2,di=0,Fl=1,Ol=2,Bl=3,Br=4,kl=5,zl=6,Gl=7;var _s=301,$i=302,kr=303,zr=304,cd=1000,Xo=1001,hd=1002,wn=1003,qo=1004;var Hl=1005;var Nn=1006,ud=1007;var or=1008;var jn=1009,dd=1010,fd=1011,Gr=1012,Vl=1013,Ji=1014,fi=1015,pi=1016,Wl=1017,Xl=1018,xs=1020,pd=35902,md=35899,gd=1021,_d=1022,Ni=1023,vs=1026,Ui=1027,xd=1028,ql=1029,ys=1030,Yl=1031;var Zl=1033,Yo=33776,Zo=33777,$o=33778,Jo=33779,$l=35840,Jl=35841,Kl=35842,jl=35843,Ql=36196,tc=37492,ec=37496,nc=37488,ic=37489,Ko=37490,sc=37491,rc=37808,oc=37809,ac=37810,lc=37811,cc=37812,hc=37813,uc=37814,dc=37815,fc=37816,pc=37817,mc=37818,gc=37819,_c=37820,xc=37821,vc=36492,yc=36494,bc=36495,Sc=36283,Mc=36284,jo=36285,wc=36286;var Tc=0,vd=1,bs="",Qo="srgb",Ec="srgb-linear",Ac="linear",Se="srgb";var yd=512,bd=513,Sd=514,Rc=515,Md=516,wd=517,Cc=518,Pc=519;var Ic="300 es",Dc=2000;function Rp(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Cp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Cp.Float16Array=Float16Array;function Pp(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Ur(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Td(){let t=Ur("canvas");return t.style.display="block",t}var jh={},er=null;function Lc(...t){let e="THREE."+t.shift();if(er)er("log",e,...t);else console.log(e,...t)}function Ed(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Bt(...t){t=Ed(t);let e="THREE."+t.shift();if(er)er("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function kt(...t){t=Ed(t);let e="THREE."+t.shift();if(er)er("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function ci(...t){let e=t.join(" ");if(e in jh)return;jh[e]=!0,Bt(...t)}function Ad(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Rd={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class mi{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qh=1234567,Ir=Math.PI/180,nr=180/Math.PI;function ar(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[t&255]+nn[t>>8&255]+nn[t>>16&255]+nn[t>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[n&63|128]+nn[n>>8&255]+"-"+nn[n>>16&255]+nn[n>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function Jt(t,e,n){return Math.max(e,Math.min(n,t))}function Nc(t,e){return(t%e+e)%e}function Ip(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function Dp(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function Dr(t,e,n){return(1-n)*t+n*e}function Lp(t,e,n,i){return Dr(t,e,1-Math.exp(-n*i))}function Np(t,e=1){return e-Math.abs(Nc(t,e*2)-e)}function Up(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function Fp(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function Op(t,e){return t+Math.floor(Math.random()*(e-t+1))}function Bp(t,e){return t+Math.random()*(e-t)}function kp(t){return t*(0.5-Math.random())}function zp(t){if(t!==void 0)Qh=t;let e=Qh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gp(t){return t*Ir}function Hp(t){return t*nr}function Vp(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function Wp(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function Hr(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Xp(t,e,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),g=r((i-e)/2),_=o((i-e)/2);switch(s){case"XYX":t.set(a*h,l*d,l*u,a*c);break;case"YZY":t.set(l*u,a*h,l*d,a*c);break;case"ZXZ":t.set(l*d,l*u,a*h,a*c);break;case"XZX":t.set(a*h,l*_,l*g,a*c);break;case"YXY":t.set(l*g,a*h,l*_,a*c);break;case"ZYZ":t.set(l*_,l*g,a*h,a*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Uc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cd(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Uc(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Pd(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Uc(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var Fc={DEG2RAD:Ir,RAD2DEG:nr,generateUUID:ar,clamp:Jt,euclideanModulo:Nc,mapLinear:Ip,inverseLerp:Dp,lerp:Dr,damp:Lp,pingpong:Np,smoothstep:Up,smootherstep:Fp,randInt:Op,randFloat:Bp,randFloatSpread:kp,seededRandom:zp,degToRad:Gp,radToDeg:Hp,isPowerOfTwo:Vp,ceilPowerOfTwo:Wp,floorPowerOfTwo:Hr,setQuaternionFromProperEuler:Xp,normalize:Pd,denormalize:Cd};class Mt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],g=s[r+2],_=s[r+3];if(h!==_||a!==d||l!==u||c!==g){let b=a*d+l*u+c*g+h*_;if(b<0)d=-d,u=-u,g=-g,_=-_,b=-b;let p=1-o;if(b<0.9995){let m=Math.acos(b),S=Math.sin(m);p=Math.sin(p*m)/S,o=Math.sin(o*m)/S,a=a*p+d*o,l=l*p+u*o,c=c*p+g*o,h=h*p+_*o}else{a=a*p+d*o,l=l*p+u*o,c=c*p+g*o,h=h*p+_*o;let m=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=m,l*=m,c*=m,h*=m}}t[e]=a,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],g=s[r+3];return t[e]=o*g+c*h+a*u-l*d,t[e+1]=a*g+c*d+l*h-o*u,t[e+2]=l*g+c*u+o*d-a*h,t[e+3]=c*g-o*h-a*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),d=a(n/2),u=a(i/2),g=a(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h-d*u*g;break;case"YXZ":this._x=d*c*h+l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h+d*u*g;break;case"ZXY":this._x=d*c*h-l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h-d*u*g;break;case"ZYX":this._x=d*c*h-l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h+d*u*g;break;case"YZX":this._x=d*c*h+l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h-d*u*g;break;case"XZY":this._x=d*c*h-l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h+d*u*g;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10],d=n+o+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(c-a)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:l,_w:c}=e;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,o=this.dot(t);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-e;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,e=Math.sin(e*l)/c,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,l=2*(r*i-o*n),c=2*(o*e-s*i),h=2*(s*n-r*e);return this.x=e+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ol=new P,tu=new fn;class Wt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l)}set(t,e,n,i,s,r,o,a,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],g=n[8],_=i[0],b=i[3],p=i[6],m=i[1],S=i[4],A=i[7],w=i[2],E=i[5],T=i[8];return s[0]=r*_+o*m+a*w,s[3]=r*b+o*S+a*E,s[6]=r*p+o*A+a*T,s[1]=l*_+c*m+h*w,s[4]=l*b+c*S+h*E,s[7]=l*p+c*A+h*T,s[2]=d*_+u*m+g*w,s[5]=d*b+u*S+g*E,s[8]=d*p+u*A+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=c*r-o*l,d=o*a-c*s,u=l*s-r*a,g=e*h+n*d+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=h*_,t[1]=(i*l-c*n)*_,t[2]=(o*n-i*r)*_,t[3]=d*_,t[4]=(c*e-i*a)*_,t[5]=(i*s-o*e)*_,t[6]=u*_,t[7]=(n*a-l*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+t,-i*l,i*a,-i*(-l*r+a*o)+o+e,0,0,1),this}scale(t,e){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(al.makeScale(t,e)),this}rotate(t){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(al.makeRotation(-t)),this}translate(t,e){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var al=new Wt,eu=new Wt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),nu=new Wt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function qp(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:eu,fromXYZ:nu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:eu,fromXYZ:nu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var re=qp();function Li(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function tr(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var zs;class Oc{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(zs===void 0)zs=Ur("canvas");zs.width=t.width,zs.height=t.height;let i=zs.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Li(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Li(e[n]/255)*255);else e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Yp=0;class Vr{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(ll(i[r].image));else s.push(ll(i[r]))}else s=ll(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function ll(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Oc.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return Bt("Texture: Unable to serialize Texture."),{}}var Zp=0,cl=new P;class Ke extends mi{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=Ke.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ar(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=300;Ke.DEFAULT_ANISOTROPY=1;class Ce{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,o=0.1,a=t.elements,l=a[0],c=a[4],h=a[8],d=a[1],u=a[5],g=a[9],_=a[2],b=a[6],p=a[10];if(Math.abs(c-d)<0.01&&Math.abs(h-_)<0.01&&Math.abs(g-b)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+_)<0.1&&Math.abs(g+b)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,A=(u+1)/2,w=(p+1)/2,E=(c+d)/4,T=(h+_)/4,f=(g+b)/4;if(S>A&&S>w)if(S<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(S),i=E/n,s=T/n;else if(A>w)if(A<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(A),n=E/i,s=f/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=T/s,i=f/s;return this.set(n,i,s,e),this}let m=Math.sqrt((b-g)*(b-g)+(h-_)*(h-_)+(d-c)*(d-c));if(Math.abs(m)<0.001)m=1;return this.x=(b-g)/m,this.y=(h-_)/m,this.z=(d-c)/m,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bc extends mi{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Ke({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=t,a.height=e,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Vr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends Bc{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class ta extends Ke{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class kc extends Ke{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class xe{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,o,a,l,c,h,d,u,g,_,b){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l,c,h,d,u,g,_,b)}set(t,e,n,i,s,r,o,a,l,c,h,d,u,g,_,b){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=c,p[10]=h,p[14]=d,p[3]=u,p[7]=g,p[11]=_,p[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Gs.setFromMatrixColumn(t,0).length(),s=1/Gs.setFromMatrixColumn(t,1).length(),r=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=r*c,u=r*h,g=o*c,_=o*h;e[0]=a*c,e[4]=-a*h,e[8]=l,e[1]=u+g*l,e[5]=d-_*l,e[9]=-o*a,e[2]=_-d*l,e[6]=g+u*l,e[10]=r*a}else if(t.order==="YXZ"){let d=a*c,u=a*h,g=l*c,_=l*h;e[0]=d+_*o,e[4]=g*o-u,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-o,e[2]=u*o-g,e[6]=_+d*o,e[10]=r*a}else if(t.order==="ZXY"){let d=a*c,u=a*h,g=l*c,_=l*h;e[0]=d-_*o,e[4]=-r*h,e[8]=g+u*o,e[1]=u+g*o,e[5]=r*c,e[9]=_-d*o,e[2]=-r*l,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let d=r*c,u=r*h,g=o*c,_=o*h;e[0]=a*c,e[4]=g*l-u,e[8]=d*l+_,e[1]=a*h,e[5]=_*l+d,e[9]=u*l-g,e[2]=-l,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let d=r*a,u=r*l,g=o*a,_=o*l;e[0]=a*c,e[4]=_-d*h,e[8]=g*h+u,e[1]=h,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=u*h+g,e[10]=d-_*h}else if(t.order==="XZY"){let d=r*a,u=r*l,g=o*a,_=o*l;e[0]=a*c,e[4]=-h,e[8]=l*c,e[1]=d*h+_,e[5]=r*c,e[9]=u*h-g,e[2]=g*h-u,e[6]=o*c,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($p,t,Jp)}lookAt(t,e,n){let i=this.elements;if(Sn.subVectors(t,e),Sn.lengthSq()===0)Sn.z=1;if(Sn.normalize(),Vi.crossVectors(n,Sn),Vi.lengthSq()===0){if(Math.abs(n.z)===1)Sn.x+=0.0001;else Sn.z+=0.0001;Sn.normalize(),Vi.crossVectors(n,Sn)}return Vi.normalize(),_o.crossVectors(Sn,Vi),i[0]=Vi.x,i[4]=_o.x,i[8]=Sn.x,i[1]=Vi.y,i[5]=_o.y,i[9]=Sn.y,i[2]=Vi.z,i[6]=_o.z,i[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],g=n[2],_=n[6],b=n[10],p=n[14],m=n[3],S=n[7],A=n[11],w=n[15],E=i[0],T=i[4],f=i[8],y=i[12],C=i[1],L=i[5],I=i[9],k=i[13],U=i[2],O=i[6],G=i[10],Z=i[14],F=i[3],tt=i[7],W=i[11],K=i[15];return s[0]=r*E+o*C+a*U+l*F,s[4]=r*T+o*L+a*O+l*tt,s[8]=r*f+o*I+a*G+l*W,s[12]=r*y+o*k+a*Z+l*K,s[1]=c*E+h*C+d*U+u*F,s[5]=c*T+h*L+d*O+u*tt,s[9]=c*f+h*I+d*G+u*W,s[13]=c*y+h*k+d*Z+u*K,s[2]=g*E+_*C+b*U+p*F,s[6]=g*T+_*L+b*O+p*tt,s[10]=g*f+_*I+b*G+p*W,s[14]=g*y+_*k+b*Z+p*K,s[3]=m*E+S*C+A*U+w*F,s[7]=m*T+S*L+A*O+w*tt,s[11]=m*f+S*I+A*G+w*W,s[15]=m*y+S*k+A*Z+w*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],l=t[13],c=t[2],h=t[6],d=t[10],u=t[14],g=t[3],_=t[7],b=t[11],p=t[15],m=a*u-l*d,S=o*u-l*h,A=o*d-a*h,w=r*u-l*c,E=r*d-a*c,T=r*h-o*c;return e*(_*m-b*S+p*A)-n*(g*m-b*w+p*E)+i*(g*S-_*w+p*T)-s*(g*A-_*E+b*T)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],a=t[2],l=t[6],c=t[10];return e*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=t[9],d=t[10],u=t[11],g=t[12],_=t[13],b=t[14],p=t[15],m=e*o-n*r,S=e*a-i*r,A=e*l-s*r,w=n*a-i*o,E=n*l-s*o,T=i*l-s*a,f=c*_-h*g,y=c*b-d*g,C=c*p-u*g,L=h*b-d*_,I=h*p-u*_,k=d*p-u*b,U=m*k-S*I+A*L+w*C-E*y+T*f;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return t[0]=(o*k-a*I+l*L)*O,t[1]=(i*I-n*k-s*L)*O,t[2]=(_*T-b*E+p*w)*O,t[3]=(d*E-h*T-u*w)*O,t[4]=(a*C-r*k-l*y)*O,t[5]=(e*k-i*C+s*y)*O,t[6]=(b*A-g*T-p*S)*O,t[7]=(c*T-d*A+u*S)*O,t[8]=(r*I-o*C+l*f)*O,t[9]=(n*C-e*I-s*f)*O,t[10]=(g*E-_*A+p*m)*O,t[11]=(h*A-c*E-u*m)*O,t[12]=(o*y-r*L-a*f)*O,t[13]=(e*L-n*y+i*f)*O,t[14]=(_*S-g*w-b*m)*O,t[15]=(c*w-h*S+d*m)*O,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,l=s+s,c=r+r,h=o+o,d=s*l,u=s*c,g=s*h,_=r*c,b=r*h,p=o*h,m=a*l,S=a*c,A=a*h,{x:w,y:E,z:T}=n;return i[0]=(1-(_+p))*w,i[1]=(u+A)*w,i[2]=(g-S)*w,i[3]=0,i[4]=(u-A)*E,i[5]=(1-(d+p))*E,i[6]=(b+m)*E,i[7]=0,i[8]=(g+S)*T,i[9]=(b-m)*T,i[10]=(1-(d+_))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Gs.set(i[0],i[1],i[2]).length(),o=Gs.set(i[4],i[5],i[6]).length(),a=Gs.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Yn.copy(this);let l=1/r,c=1/o,h=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=c,Yn.elements[5]*=c,Yn.elements[6]*=c,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,e.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),g,_;if(a)g=s/(r-s),_=r*s/(r-s);else if(o===2000)g=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===2001)g=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),g,_;if(a)g=1/(r-s),_=r/(r-s);else if(o===2000)g=-2/(r-s),_=-(r+s)/(r-s);else if(o===2001)g=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var Gs=new P,Yn=new xe,$p=new P(0,0,0),Jp=new P(1,1,1),Vi=new P,_o=new P,Sn=new P,iu=new xe,su=new fn;class ui{constructor(t=0,e=0,n=0,i=ui.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Jt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,u),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-Jt(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Jt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,u);break;case"XZY":if(this._z=Math.asin(-Jt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ui.DEFAULT_ORDER="XYZ";class ea{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Kp=0,ru=new P,Hs=new fn,Ai=new xe,xo=new P,Tr=new P,jp=new P,Qp=new fn,ou=new P(1,0,0),au=new P(0,1,0),lu=new P(0,0,1),cu={type:"added"},tm={type:"removed"},Vs={type:"childadded",child:null},hl={type:"childremoved",child:null},ul=!0,dl=!0;class dn extends mi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();let t=new P,e=new ui,n=new fn,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new Wt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=ul,this.matrixWorldAutoUpdate=dl,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(ou,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ou,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)xo.copy(t);else xo.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ai.lookAt(Tr,xo,this.up);else Ai.lookAt(xo,Tr,this.up);if(this.quaternion.setFromRotationMatrix(Ai),i)Ai.extractRotation(i.matrixWorld),Hs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Hs.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return kt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cu),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null;else kt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(tm),hl.child=t,this.dispatchEvent(hl),hl.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld);return t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cu),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(t.shapes,h)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),d=r(t.skeletons),u=r(t.animations),g=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(g.length>0)n.nodes=g}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ul}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ul=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dl=t}}dn.DEFAULT_UP=new P(0,1,0);class oe extends dn{constructor(){super();this.isGroup=!0,this.type="Group"}}var em={type:"move"};class Wr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let _ of t.hand.values()){let b=e.getJointPose(_,n),p=this._getHandJoint(l,_);if(b!==null)p.matrix.fromArray(b.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=b.radius;p.visible=b!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,g=0.005;if(l.inputState.pinching&&d>u+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=u-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(em)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function fl(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=Nc(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=fl(r,s,t+0.3333333333333333),this.g=fl(r,s,t),this.b=fl(r,s,t-0.3333333333333333)}return re.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Bt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=Id[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else Bt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return re.workingToColorSpace(sn.copy(this),t),Math.round(Jt(sn.r*255,0,255))*65536+Math.round(Jt(sn.g*255,0,255))*256+Math.round(Jt(sn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(sn.copy(this),e);let{r:n,g:i,b:s}=sn,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=0.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return t.h=a,t.s=l,t.l=c,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t="srgb"){re.workingToColorSpace(sn.copy(this),t);let{r:e,g:n,b:i}=sn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(Zn),t.getHSL(hs),Zn.s===0)Zn.h=hs.h;if(hs.s===0)hs.h=Zn.h;let n=Dr(Zn.h,hs.h,e),i=Dr(Zn.s,hs.s,e),s=Dr(Zn.l,hs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var sn=new jt;jt.NAMES=Id;class lr extends dn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var $n=new P,Ri=new P,pl=new P,Ci=new P,Ws=new P,Xs=new P,hu=new P,ml=new P,gl=new P,_l=new P,xl=new Ce,vl=new Ce,yl=new Ce;class Di{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),$n.subVectors(t,e),i.cross($n);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){$n.subVectors(i,e),Ri.subVectors(n,e),pl.subVectors(t,e);let r=$n.dot($n),o=$n.dot(Ri),a=$n.dot(pl),l=Ri.dot(Ri),c=Ri.dot(pl),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*a-o*c)*d,g=(r*c-o*a)*d;return s.set(1-u-g,g,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Ci)===null)return!1;return Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,Ci)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Ci.x),a.addScaledVector(r,Ci.y),a.addScaledVector(o,Ci.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return xl.setScalar(0),vl.setScalar(0),yl.setScalar(0),xl.fromBufferAttribute(t,e),vl.fromBufferAttribute(t,n),yl.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(xl,s.x),r.addScaledVector(vl,s.y),r.addScaledVector(yl,s.z),r}static isFrontFacing(t,e,n,i){return $n.subVectors(n,e),Ri.subVectors(t,e),$n.cross(Ri).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),$n.cross(Ri).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Di.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Di.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;Ws.subVectors(i,n),Xs.subVectors(s,n),ml.subVectors(t,n);let a=Ws.dot(ml),l=Xs.dot(ml);if(a<=0&&l<=0)return e.copy(n);gl.subVectors(t,i);let c=Ws.dot(gl),h=Xs.dot(gl);if(c>=0&&h<=c)return e.copy(i);let d=a*h-c*l;if(d<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),e.copy(n).addScaledVector(Ws,r);_l.subVectors(t,s);let u=Ws.dot(_l),g=Xs.dot(_l);if(g>=0&&u<=g)return e.copy(s);let _=u*l-a*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Xs,o);let b=c*g-u*h;if(b<=0&&h-c>=0&&u-g>=0)return hu.subVectors(s,i),o=(h-c)/(h-c+(u-g)),e.copy(i).addScaledVector(hu,o);let p=1/(b+_+d);return r=_*p,o=d*p,e.copy(n).addScaledVector(Ws,r).addScaledVector(Xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Fi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,Jn);else Jn.fromBufferAttribute(s,r);Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();vo.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();vo.copy(n.boundingBox)}vo.applyMatrix4(t.matrixWorld),this.union(vo)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(Er),yo.subVectors(this.max,Er),qs.subVectors(t.a,Er),Ys.subVectors(t.b,Er),Zs.subVectors(t.c,Er),!bl(nm,qs,Ys,Zs,yo))return!1;Wi.subVectors(Ys,qs),Xi.subVectors(Zs,Ys),us.subVectors(qs,Zs);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-us.z,us.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,us.z,0,-us.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-us.y,us.x,0];if(!bl(e,qs,Ys,Zs,yo))return!1;return bo.crossVectors(Wi,Xi),e=[bo.x,bo.y,bo.z],bl(e,qs,Ys,Zs,yo)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Jn).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Pi=[new P,new P,new P,new P,new P,new P,new P,new P],Jn=new P,vo=new Fi,qs=new P,Ys=new P,Zs=new P,Wi=new P,Xi=new P,us=new P,Er=new P,yo=new P,bo=new P,ds=new P,nm=[1,0,0,0,1,0,0,0,1];function bl(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){ds.fromArray(t,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),c=n.dot(ds),h=i.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var He=new P,So=new Mt,im=0;class hi extends mi{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Uc(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)So.fromBufferAttribute(this,e),So.applyMatrix3(t),this.setXY(e,So.x,So.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pd(t,this.array)}}class na extends hi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ia extends hi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ee extends hi{constructor(t,e,n){super(new Float32Array(t),e,n)}}var sm=new Fi,Ar=new P,Sl=new P;class Ss{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else sm.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(Ar,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Sl)),this.expandByPoint(Ar.copy(t.center).sub(Sl));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var rm=0,Dn=new xe,Ml=new dn,$s=new P,Mn=new Fi,Rr=new Fi,ai=new P,Mo=new P,wo=new P;class gn extends mi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Rp(t))?ia:na)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Wt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return Ml.lookAt(t),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Fi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Mn.setFromBufferAttribute(s),this.morphTargetsRelative)Mo.addVectors(this.boundingBox.min,Mn.min),wo.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Mo),this.boundingBox.expandByPoint(wo);else this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ss;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(Rr.setFromBufferAttribute(o),this.morphTargetsRelative)Mo.addVectors(Mn.min,Rr.min),wo.addVectors(Mn.max,Rr.max),Mn.expandByPoint(Mo),Mn.expandByPoint(wo);else Mn.expandByPoint(Rr.min),Mn.expandByPoint(Rr.max)}Mn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)ai.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ai));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(ai.fromBufferAttribute(o,l),a)$s.fromBufferAttribute(t,l),ai.add($s);i=Math.max(i,n.distanceToSquared(ai))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new hi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let y=0;y<n.count;y++)o[y]=new P,a[y]=new P;let c=new P,h=new P,d=new P,u=new Mt,g=new Mt,_=new Mt,b=new P,p=new P;function m(y,C,L){l[y]=l[C]=l[L]=1,c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,L),u.fromBufferAttribute(s,y),g.fromBufferAttribute(s,C),_.fromBufferAttribute(s,L),h.sub(c),d.sub(c),g.sub(u),_.sub(u);let I=1/(g.x*_.y-_.x*g.y);if(!isFinite(I))return;b.copy(h).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(I),p.copy(d).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(I),o[y].add(b),o[C].add(b),o[L].add(b),a[y].add(p),a[C].add(p),a[L].add(p)}let S=this.groups;if(S.length===0)S=[{start:0,count:t.count}];for(let y=0,C=S.length;y<C;++y){let L=S[y],{start:I,count:k}=L;for(let U=I,O=Math.min(t.count,I+k);U<O;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let A=new P,w=new P,E=new P,T=new P;function f(y){E.fromBufferAttribute(i,y),T.copy(E);let C=o[y];if(A.copy(C),A.sub(E.multiplyScalar(E.dot(C))).normalize(),A.lengthSq()===0){if(Math.abs(T.x)<0.9)A.set(1,0,0);else A.set(0,1,0);A.crossVectors(T,A).normalize()}w.crossVectors(T,C);let I=w.dot(a[y])<0?-1:1;r.setXYZW(y,A.x,A.y,A.z,I)}for(let y=0,C=n.count;y<C;++y)if(l[y])f(y);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new hi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new P,s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),_=t.getX(d+1),b=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,g),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),o.add(c),a.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(o,a){let{array:l,itemSize:c,normalized:h}=o,d=new l.constructor(a.length*c),u=0,g=0;for(let _=0,b=a.length;_<b;_++){if(o.isInterleavedBufferAttribute)u=a[_]*o.data.stride+o.offset;else u=a[_]*c;for(let p=0;p<c;p++)d[g++]=l[u++]}return new hi(d,c,h)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new gn,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=t(a,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=t(d,n);a.push(u)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)t[l]=a[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(t.data))}if(c.length>0)i[a]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere=o.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var wl=new P,om=new P,am=new Wt;class Ln{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=wl.subVectors(n,e).cross(om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(wl),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||am.getNormalMatrix(t),i=this.coplanarPoint(wl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var lm=0;class Ki extends mi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new jt().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new Ln().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Mt().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Ii=new P,Tl=new P,To=new P,Eo=new P;class Xr{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){Tl.copy(t).add(e).multiplyScalar(0.5),To.copy(e).sub(t).normalize(),Eo.copy(this.origin).sub(Tl);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(To),o=Eo.dot(this.direction),a=-Eo.dot(To),l=Eo.lengthSq(),c=Math.abs(1-r*r),h,d,u,g;if(c>0)if(h=r*a-o,d=r*o-a,g=s*c,h>=0)if(d>=-g)if(d<=g){let _=1/c;h*=_,d*=_,u=h*(h+r*d+2*o)+d*(r*h+d+2*a)+l}else d=s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;else d=-s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;else if(d<=-g)h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-a),s),u=-h*h+d*(d+2*a)+l;else if(d<=g)h=0,d=Math.min(Math.max(-s,-a),s),u=d*(d+2*a)+l;else h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-a),s),u=-h*h+d*(d+2*a)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Tl).addScaledVector(To,d);return u}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),i=Ii.dot(Ii)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(t.min.z-d.z)*h,a=(t.max.z-d.z)*h;else o=(t.max.z-d.z)*h,a=(t.min.z-d.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=t.x-r.x,d=t.y-r.y,u=t.z-r.z,g=e.x-r.x,_=e.y-r.y,b=e.z-r.z,p=n.x-r.x,m=n.y-r.y,S=n.z-r.z,A=Math.abs(a),w=Math.abs(l),E=Math.abs(c),T,f,y,C,L,I,k,U,O,G,Z,F;if(A>=w&&A>=E)if(y=a,I=h,O=g,F=p,a>=0)T=l,f=c,C=d,L=u,k=_,U=b,G=m,Z=S;else T=c,f=l,C=u,L=d,k=b,U=_,G=S,Z=m;else if(w>=E)if(y=l,I=d,O=_,F=m,l>=0)T=c,f=a,C=u,L=h,k=b,U=g,G=S,Z=p;else T=a,f=c,C=h,L=u,k=g,U=b,G=p,Z=S;else if(y=c,I=u,O=b,F=S,c>=0)T=a,f=l,C=h,L=d,k=g,U=_,G=p,Z=m;else T=l,f=a,C=d,L=h,k=_,U=g,G=m,Z=p;if(y===0)return null;let tt=T/y,W=f/y,K=1/y,Tt=C-tt*I,St=L-W*I,j=k-tt*O,st=U-W*O,Et=G-tt*F,it=Z-W*F,ot=Et*st-it*j,ft=Tt*it-St*Et,Vt=j*St-st*Tt;if(i){if(ot<0||ft<0||Vt<0)return null}else if((ot<0||ft<0||Vt<0)&&(ot>0||ft>0||Vt>0))return null;let Dt=ot+ft+Vt;if(Dt===0)return null;let Nt=K*(ot*I+ft*O+Vt*F);if(Dt>0?Nt<0:Nt>0)return null;return this.at(Nt/Dt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qr extends Ki{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var uu=new xe,fs=new Xr,Ao=new Ss,du=new P,Ro=new P,Co=new P,Po=new P,fu=new P,pu=new P,mu=new P,Io=new Mt,Do=new Mt,Lo=new Mt,El=new Ce,No=new Ce,gu=new P,Uo=new P;class ke extends dn{constructor(t=new gn,e=new qr){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){No.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(El.fromBufferAttribute(r[l],e),o)No.addScaledVector(El,h);else No.addScaledVector(El.sub(n),h)}n.add(No)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),fs.copy(t.ray).recast(t.near),Ao.containsPoint(fs.origin)===!1){if(fs.intersectSphere(Ao,du)===null)return;if(fs.origin.distanceToSquared(du)>(t.far-t.near)**2)return}if(uu.copy(s).invert(),fs.copy(t.ray).applyMatrix4(uu),n.boundingBox!==null){if(fs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,fs)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(o!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){let b=d[g],p=r[b.materialIndex],m=Math.max(b.start,u.start),S=Math.min(o.count,Math.min(b.start+b.count,u.start+u.count));for(let A=m,w=S;A<w;A+=3){let E=o.getX(A),T=o.getX(A+1),f=o.getX(A+2);if(i=Fo(this,p,t,n,l,c,h,E,T,f),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let b=g,p=_;b<p;b+=3){let m=o.getX(b),S=o.getX(b+1),A=o.getX(b+2);if(i=Fo(this,r,t,n,l,c,h,m,S,A),i)i.faceIndex=Math.floor(b/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){let b=d[g],p=r[b.materialIndex],m=Math.max(b.start,u.start),S=Math.min(a.count,Math.min(b.start+b.count,u.start+u.count));for(let A=m,w=S;A<w;A+=3){let E=A,T=A+1,f=A+2;if(i=Fo(this,p,t,n,l,c,h,E,T,f),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=b.materialIndex,e.push(i)}}else{let g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let b=g,p=_;b<p;b+=3){let m=b,S=b+1,A=b+2;if(i=Fo(this,r,t,n,l,c,h,m,S,A),i)i.faceIndex=Math.floor(b/3),e.push(i)}}}}function cm(t,e,n,i,s,r,o,a){let l;if(e.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,e.side===0,a);if(l===null)return null;Uo.copy(a),Uo.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Uo);if(c<n.near||c>n.far)return null;return{distance:c,point:Uo.clone(),object:t}}function Fo(t,e,n,i,s,r,o,a,l,c){t.getVertexAttribute("position",a,Ro),t.getVertexAttribute("position",l,Co),t.getVertexAttribute("position",c,Po);let h=cm(t,e,n,i,Ro,Co,Po,gu);if(h){let d=new P;if(Di.getBarycoord(gu,Ro,Co,Po,d),s)t.getVertexAttribute("uv",a,Io),t.getVertexAttribute("uv",l,Do),t.getVertexAttribute("uv",c,Lo),h.uv=new Mt().addScaledVector(Io,d.x).addScaledVector(Do,d.y).addScaledVector(Lo,d.z);if(r)t.getVertexAttribute("uv1",a,Io),t.getVertexAttribute("uv1",l,Do),t.getVertexAttribute("uv1",c,Lo),h.uv1=new Mt().addScaledVector(Io,d.x).addScaledVector(Do,d.y).addScaledVector(Lo,d.z);if(o){if(t.getVertexAttribute("normal",a,fu),t.getVertexAttribute("normal",l,pu),t.getVertexAttribute("normal",c,mu),h.normal=new P().addScaledVector(fu,d.x).addScaledVector(pu,d.y).addScaledVector(mu,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a,b:l,c,normal:new P,materialIndex:0};Di.getNormal(Ro,Co,Po,u.normal),h.face=u,h.barycoord=d}return h}class sa extends Ke{constructor(t=null,e=1,n=1,i,s,r,o,a,l=1003,c=1003,h,d){super(null,r,o,a,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vo extends hi{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Js=new xe,_u=new xe,Oo=[],xu=new Fi,hm=new xe,Cr=new ke,Pr=new Ss;class ra extends ke{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new Vo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,hm)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new Fi;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),xu.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ss;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Pr.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),t.ray.intersectsSphere(Pr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Js),_u.multiplyMatrices(n,Js),Cr.matrixWorld=_u,Cr.raycast(t,Oo);for(let r=0,o=Oo.length;r<o;r++){let a=Oo[r];a.instanceId=s,a.object=this,e.push(a)}Oo.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new Vo(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new sa(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*t;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var ps=new Ss,um=new Mt(0.5,0.5),Bo=new P;class ms{constructor(t=new Ln,e=new Ln,n=new Ln,i=new Ln,s=new Ln,r=new Ln){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],g=s[8],_=s[9],b=s[10],p=s[11],m=s[12],S=s[13],A=s[14],w=s[15];if(i[0].setComponents(l-r,u-c,p-g,w-m).normalize(),i[1].setComponents(l+r,u+c,p+g,w+m).normalize(),i[2].setComponents(l+o,u+h,p+_,w+S).normalize(),i[3].setComponents(l-o,u-h,p-_,w-S).normalize(),n)i[4].setComponents(a,d,b,A).normalize(),i[5].setComponents(l-a,u-d,p-b,w-A).normalize();else if(i[4].setComponents(l-a,u-d,p-b,w-A).normalize(),e===2000)i[5].setComponents(l+a,u+d,p+b,w+A).normalize();else if(e===2001)i[5].setComponents(a,d,b,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=um.distanceTo(t.center);return ps.radius=0.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Bo.x=i.normal.x>0?t.max.x:t.min.x,Bo.y=i.normal.y>0?t.max.y:t.min.y,Bo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var vu=new xe;class oa{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(vu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new ms;n[i].setFromProjectionMatrix(vu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new ms;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new oa().copy(this)}}class aa extends Ke{constructor(t=[],e=301,n,i,s,r,o,a,l,c){super(t,e,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class la extends Ke{constructor(t,e,n,i,s,r,o,a,l){super(t,e,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ji extends Ke{constructor(t,e,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ca extends ji{constructor(t,e=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,o,a,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class ha extends Ke{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Fn extends gn{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],d=0,u=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(h,2));function g(_,b,p,m,S,A,w,E,T,f,y){let C=A/T,L=w/f,I=A/2,k=w/2,U=E/2,O=T+1,G=f+1,Z=0,F=0,tt=new P;for(let W=0;W<G;W++){let K=W*L-k;for(let Tt=0;Tt<O;Tt++){let St=Tt*C-I;tt[_]=St*m,tt[b]=K*S,tt[p]=U,l.push(tt.x,tt.y,tt.z),tt[_]=0,tt[b]=0,tt[p]=E>0?1:-1,c.push(tt.x,tt.y,tt.z),h.push(Tt/T),h.push(1-W/f),Z+=1}}for(let W=0;W<f;W++)for(let K=0;K<T;K++){let Tt=d+K+O*W,St=d+K+O*(W+1),j=d+(K+1)+O*(W+1),st=d+(K+1)+O*W;a.push(Tt,St,st),a.push(St,j,st),F+=6}o.addGroup(u,F,y),u+=F,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ua extends gn{constructor(t=1,e=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],o=[],a=[],l=[],c=e/2,h=Math.PI/2*t,d=e,u=2*h+d,g=n*2+s,_=i+1,b=new P,p=new P;for(let m=0;m<=g;m++){let S=0,A=0,w=0,E=0;if(m<=n){let y=m/n,C=y*Math.PI/2;A=-c-t*Math.cos(C),w=t*Math.sin(C),E=-t*Math.cos(C),S=y*h}else if(m<=n+s){let y=(m-n)/s;A=-c+y*e,w=t,E=0,S=h+y*d}else{let y=(m-n-s)/n,C=y*Math.PI/2;A=c+t*Math.sin(C),w=t*Math.cos(C),E=t*Math.sin(C),S=h+d+y*h}let T=Math.max(0,Math.min(1,S/u)),f=0;if(m===0)f=-0.5/i;else if(m===g)f=0.5/i;for(let y=0;y<=i;y++){let C=y/i,L=C*Math.PI*2,I=Math.sin(L),k=Math.cos(L);p.x=-w*k,p.y=A,p.z=w*I,o.push(p.x,p.y,p.z),b.set(-w*k,E,w*I),b.normalize(),a.push(b.x,b.y,b.z),l.push(C+f,T)}if(m>0){let y=(m-1)*_;for(let C=0;C<i;C++){let L=y+C,I=y+C+1,k=m*_+C,U=m*_+C+1;r.push(L,I,k),r.push(I,U,k)}}}this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ua(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class cr extends gn{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],g=0,_=[],b=n/2,p=0;if(m(),r===!1){if(t>0)S(!0);if(e>0)S(!1)}this.setIndex(c),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(u,2));function m(){let A=new P,w=new P,E=0,T=(e-t)/n;for(let f=0;f<=s;f++){let y=[],C=f/s,L=C*(e-t)+t;for(let I=0;I<=i;I++){let k=I/i,U=k*a+o,O=Math.sin(U),G=Math.cos(U);w.x=L*O,w.y=-C*n+b,w.z=L*G,h.push(w.x,w.y,w.z),A.set(O,T,G).normalize(),d.push(A.x,A.y,A.z),u.push(k,1-C),y.push(g++)}_.push(y)}for(let f=0;f<i;f++)for(let y=0;y<s;y++){let C=_[y][f],L=_[y+1][f],I=_[y+1][f+1],k=_[y][f+1];if(t>0||y!==0)c.push(C,L,k),E+=3;if(e>0||y!==s-1)c.push(L,I,k),E+=3}l.addGroup(p,E,0),p+=E}function S(A){let w=g,E=new Mt,T=new P,f=0,y=A===!0?t:e,C=A===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,b*C,0),d.push(0,C,0),u.push(0.5,0.5),g++;let L=g;for(let I=0;I<=i;I++){let U=I/i*a+o,O=Math.cos(U),G=Math.sin(U);T.x=y*G,T.y=b*C,T.z=y*O,h.push(T.x,T.y,T.z),d.push(0,C,0),E.x=O*0.5+0.5,E.y=G*0.5*C+0.5,u.push(E.x,E.y),g++}for(let I=0;I<i;I++){let k=w+I,U=L+I;if(A===!0)c.push(U,U+1,k);else c.push(U+1,U,k);f+=3}l.addGroup(p,f,A===!0?1:2),p+=f}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new Mt:new P);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],s=[],r=[],o=new P,a=new xe;for(let u=0;u<=t;u++){let g=u/t;i[u]=this.getTangentAt(g,new P)}s[0]=new P,r[0]=new P;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Jt(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,g))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(Jt(s[0].dot(s[t]),-1,1));if(u/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0)u=-u;for(let g=1;g<=t;g++)s[g].applyMatrix4(a.makeRotationAxis(i[g],u*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class da extends Qn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new Mt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=a-this.aX,u=l-this.aY;a=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class zc extends da{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Gc(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,g=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,g*=h,s(o,a,u,g)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var yu=new P,bu=new P,Al=new Gc,Rl=new Gc,Cl=new Gc;class gi extends Qn{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else bu.subVectors(i[0],i[1]).add(i[0]),l=bu;let h=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else yu.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=yu;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,g=Math.pow(l.distanceToSquared(h),u),_=Math.pow(h.distanceToSquared(d),u),b=Math.pow(d.distanceToSquared(c),u);if(_<0.0001)_=1;if(g<0.0001)g=_;if(b<0.0001)b=_;Al.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,g,_,b),Rl.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,g,_,b),Cl.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,g,_,b)}else if(this.curveType==="catmullrom")Al.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),Rl.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),Cl.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(Al.calc(a),Rl.calc(a),Cl.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Su(t,e,n,i,s){let r=(i-e)*0.5,o=(s-n)*0.5,a=t*t,l=t*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*t+n}function dm(t,e){let n=1-t;return n*n*e}function fm(t,e){return 2*(1-t)*t*e}function pm(t,e){return t*t*e}function Lr(t,e,n,i){return dm(t,e)+fm(t,n)+pm(t,i)}function mm(t,e){let n=1-t;return n*n*n*e}function gm(t,e){let n=1-t;return 3*n*n*t*e}function _m(t,e){return 3*(1-t)*t*t*e}function xm(t,e){return t*t*t*e}function Nr(t,e,n,i,s){return mm(t,e)+gm(t,n)+_m(t,i)+xm(t,s)}class Hc extends Qn{constructor(t=new Mt,e=new Mt,n=new Mt,i=new Mt){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Mt){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Nr(t,i.x,s.x,r.x,o.x),Nr(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vc extends Qn{constructor(t=new P,e=new P,n=new P,i=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Nr(t,i.x,s.x,r.x,o.x),Nr(t,i.y,s.y,r.y,o.y),Nr(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wc extends Qn{constructor(t=new Mt,e=new Mt){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xc extends Qn{constructor(t=new P,e=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qc extends Qn{constructor(t=new Mt,e=new Mt,n=new Mt){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Lr(t,i.x,s.x,r.x),Lr(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fa extends Qn{constructor(t=new P,e=new P,n=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Lr(t,i.x,s.x,r.x),Lr(t,i.y,s.y,r.y),Lr(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yc extends Qn{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Su(o,a.x,l.x,c.x,h.x),Su(o,a.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Mt().fromArray(i))}return this}}var vm=Object.freeze({__proto__:null,ArcCurve:zc,CatmullRomCurve3:gi,CubicBezierCurve:Hc,CubicBezierCurve3:Vc,EllipseCurve:da,LineCurve:Wc,LineCurve3:Xc,QuadraticBezierCurve:qc,QuadraticBezierCurve3:fa,SplineCurve:Yc});class On extends gn{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=t/o,d=e/a,u=[],g=[],_=[],b=[];for(let p=0;p<c;p++){let m=p*d-r;for(let S=0;S<l;S++){let A=S*h-s;g.push(A,-m,0),_.push(0,0,1),b.push(S/o),b.push(1-p/a)}}for(let p=0;p<a;p++)for(let m=0;m<o;m++){let S=m+l*p,A=m+l*(p+1),w=m+1+l*(p+1),E=m+1+l*p;u.push(S,A,E),u.push(A,w,E)}this.setIndex(u),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bn extends gn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new P,d=new P,u=[],g=[],_=[],b=[];for(let p=0;p<=n;p++){let m=[],S=p/n,A=r+S*o,w=t*Math.cos(A),E=Math.sqrt(t*t-w*w),T=0;if(p===0&&r===0)T=0.5/e;else if(p===n&&a===Math.PI)T=-0.5/e;for(let f=0;f<=e;f++){let y=f/e,C=i+y*s;h.x=-E*Math.cos(C),h.y=w,h.z=E*Math.sin(C),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),b.push(y+T,1-S),m.push(l++)}c.push(m)}for(let p=0;p<n;p++)for(let m=0;m<e;m++){let S=c[p][m+1],A=c[p][m],w=c[p+1][m],E=c[p+1][m+1];if(p!==0||r>0)u.push(S,A,E);if(p!==n-1||a<Math.PI)u.push(A,w,E)}this.setIndex(u),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Qi extends gn{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],d=new P,u=new P,g=new P;for(let _=0;_<=n;_++){let b=r+_/n*o;for(let p=0;p<=i;p++){let m=p/i*s;u.x=(t+e*Math.cos(b))*Math.cos(m),u.y=(t+e*Math.cos(b))*Math.sin(m),u.z=e*Math.sin(b),l.push(u.x,u.y,u.z),d.x=t*Math.cos(m),d.y=t*Math.sin(m),g.subVectors(u,d).normalize(),c.push(g.x,g.y,g.z),h.push(p/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let b=1;b<=i;b++){let p=(i+1)*_+b-1,m=(i+1)*(_-1)+b-1,S=(i+1)*(_-1)+b,A=(i+1)*_+b;a.push(p,m,A),a.push(m,S,A)}this.setIndex(a),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class _i extends gn{constructor(t=new fa(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new P,a=new P,l=new Mt,c=new P,h=[],d=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(u,2));function _(){for(let S=0;S<e;S++)b(S);b(s===!1?e:0),m(),p()}function b(S){c=t.getPointAt(S/e,c);let A=r.normals[S],w=r.binormals[S];for(let E=0;E<=i;E++){let T=E/i*Math.PI*2,f=Math.sin(T),y=-Math.cos(T);a.x=y*A.x+f*w.x,a.y=y*A.y+f*w.y,a.z=y*A.z+f*w.z,a.normalize(),d.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=e;S++)for(let A=1;A<=i;A++){let w=(i+1)*(S-1)+(A-1),E=(i+1)*S+(A-1),T=(i+1)*S+A,f=(i+1)*(S-1)+A;g.push(w,E,f),g.push(E,T,f)}}function m(){for(let S=0;S<=e;S++)for(let A=0;A<=i;A++)l.x=S/e,l.y=A/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new _i(new vm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Ms(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(Mu(s))if(s.isRenderTargetTexture)Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(Mu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function an(t){let e={};for(let n=0;n<t.length;n++){let i=Ms(t[n]);for(let s in i)e[s]=i[s]}return e}function Mu(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function ym(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Zc(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return re.workingColorSpace}var Dd={clone:Ms,merge:an},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oi extends Ki{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Mt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class $c extends Oi{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ws extends Ki{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class pa extends Ki{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jc extends Ki{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Kc extends Ki{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Ks(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function ko(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Ts{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class jc extends Ts{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-e)/(i-e),_=g*g,b=_*g,p=-d*b+2*d*_-d*g,m=(1+d)*b+(-1.5-2*d)*_+(-0.5+d)*g+1,S=(-1-u)*b+(1.5+u)*_+0.5*g,A=u*b-u*_;for(let w=0;w!==o;++w)s[w]=p*r[c+w]+m*r[l+w]+S*r[a+w]+A*r[h+w];return s}}class Qc extends Ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=(n-e)/(i-e),h=1-c;for(let d=0;d!==o;++d)s[d]=r[l+d]*h+r[a+d]*c;return s}}class th extends Ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class eh extends Ts{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let g=(n-e)/(i-e),_=1-g;for(let b=0;b!==o;++b)s[b]=r[l+b]*_+r[a+b]*g;return s}let d=o*2,u=t-1;for(let g=0;g!==o;++g){let _=r[l+g],b=r[a+g],p=u*d+g*2,m=h[p],S=h[p+1],A=t*d+g*2,w=c[A],E=c[A+1],T=wm(n,e,m,w,i);s[g]=Ld(T,_,S,E,b)}return s}}function Ld(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function Mm(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function wm(t,e,n,i,s){let r=(t-e)/(s-e);for(let o=0;o<8;o++){let a=Ld(r,e,n,i,s)-t;if(Math.abs(a)<0.0000000001)break;let l=Mm(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class kn{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(ko(t.settings))n.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eh(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(ko(this.settings))wu(this.settings.inTangents,t),wu(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(ko(this.settings))Tu(this.settings.inTangents,t),Tu(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)kt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)kt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){kt("KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){kt("KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(Pp(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(!i){let h=o*n,d=h-n,u=h+n;for(let g=0;g!==n;++g){let _=e[h+g];if(_!==e[d+g]||_!==e[u+g]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let h=o*n,d=r*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)e[a+l]=e[o+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,ko(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function wu(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Tu(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=2301;class Es extends kn{constructor(t,e,n){super(t,e,n)}}Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=2300;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;class nh extends kn{constructor(t,e,n,i){super(t,e,n,i)}}nh.prototype.ValueTypeName="color";class ih extends kn{constructor(t,e,n,i){super(t,e,n,i)}}ih.prototype.ValueTypeName="number";class sh extends Ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),l=t*o;for(let c=l+o;l!==c;l+=4)fn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class ma extends kn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new sh(this.times,this.values,this.getValueSize(),t)}}ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;class As extends kn{constructor(t,e,n){super(t,e,n)}}As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=2300;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;class rh extends kn{constructor(t,e,n,i){super(t,e,n,i)}}rh.prototype.ValueTypeName="vector";class oh{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],g=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Nd=new oh;class ah{constructor(t){if(this.manager=t!==void 0?t:Nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}ah.DEFAULT_MATERIAL_NAME="__DEFAULT";class ga extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var Pl=new xe,Eu=new P,Au=new P;class _a{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eu),Au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Au),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Pl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Pl,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);e.multiply(Pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var zo=new P,Go=new fn,li=new P;class xa extends dn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(zo,Go,li),li.x===1&&li.y===1&&li.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(zo,Go,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(zo,Go,li),li.x===1&&li.y===1&&li.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(zo,Go,li.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var qi=new P,Ru=new Mt,Cu=new Mt;class rn extends xa{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ir*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Ir*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Ru,Cu),e.subVectors(Cu,Ru)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ir*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Ud extends _a{constructor(){super(new rn(90,1,0.5,500));this.isPointLightShadow=!0}}class va extends ga{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ud}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class ya extends xa{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class Fd extends _a{constructor(){super(new ya(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class ba extends ga{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Fd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var js=-90,Qs=1;class Yr extends dn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new rn(js,Qs,t,e);i.layers=this.layers,this.add(i);let s=new rn(js,Qs,t,e);s.layers=this.layers,this.add(s);let r=new rn(js,Qs,t,e);r.layers=this.layers,this.add(r);let o=new rn(js,Qs,t,e);o.layers=this.layers,this.add(o);let a=new rn(js,Qs,t,e);a.layers=this.layers,this.add(a);let l=new rn(js,Qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;if(t.isWebGLRenderer===!0)b=t.state.buffers.depth.getReversed();else b=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,3,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,4,i),b&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),b&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,d,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class lh extends rn{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var ch="\\[\\]\\.:\\/",Tm=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",Em="[^"+ch.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",hh),Rm=/(WCOD+)?/.source.replace("WCOD",Em),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),Im=new RegExp("^"+Am+Rm+Cm+Pm+"$"),Dm=["material","materials","bones","map"],Ho=["__proto__","constructor","prototype"];class Od{constructor(t,e,n){let i=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class pe{constructor(t,e,n){this.path=e,this.parsedPath=n||pe.parseTrackName(e),this.node=pe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new pe(t,e,n);else return new pe.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tm,"")}static parseTrackName(t){let e=Im.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Dm.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=pe.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ho.includes(n)||Ho.includes(e.objectIndex)||Ho.includes(i)||Ho.includes(s)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pe.Composite=Od;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wy=new Float32Array(1);class Zr{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jt(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){if(this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(t,n),this.phi=Math.acos(Jt(e/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class Bd{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}class Sa extends mi{constructor(t,e=null){super();this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(this.domElement!==null)this.disconnect();this.domElement=t}disconnect(){}dispose(){}update(){}}function uh(t,e,n,i){let s=Lm(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Lm(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Bt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function af(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Nm(t){let e=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,g=t.createBuffer();t.bindBuffer(c,g),t.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=t.HALF_FLOAT;else if(h instanceof Uint16Array)_=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=t.SHORT;else if(h instanceof Uint32Array)_=t.UNSIGNED_INT;else if(h instanceof Int32Array)_=t.INT;else if(h instanceof Int8Array)_=t.BYTE;else if(h instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(t.bindBuffer(h,l),u.length===0)t.bufferSubData(h,0,d);else{u.sort(s);let g=0;for(let _=1;_<u.length;_++){let b=u[g],p=u[_];if(p.start<=b.start+b.count+1)b.count=Math.max(b.count,p.start+p.count-b.start);else++g,u[g]=p}u.length=g+1;for(let _=0,b=u.length;_<b;_++){let p=u[_];t.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=e.get(l);if(!d||d.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sg=`#define PI 3.141592653589793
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
} // validated`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Eg=`#ifdef USE_ANISOTROPY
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Dg=`uniform sampler2D dfgLUT;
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
}`,Lg=`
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wg=`#if defined( USE_POINTS_UV )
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
#endif`,Xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zg=`#if defined( USE_MORPHCOLORS )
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
#endif`,$g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,w0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U0=`uniform sampler2D t2D;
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform float backgroundBlurriness;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`#include <common>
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
}`,G0=`#if DEPTH_PACKING == 3200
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
}`,H0=`#define DISTANCE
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
}`,V0=`#define DISTANCE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,J0=`#define LAMBERT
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
}`,K0=`#define LAMBERT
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
}`,j0=`#define MATCAP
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
}`,Q0=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,e_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,o_=`#define TOON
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
}`,a_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Um,alphahash_pars_fragment:Fm,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:km,alphatest_pars_fragment:zm,aomap_fragment:Gm,aomap_pars_fragment:Hm,batching_pars_vertex:Vm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:qm,bsdfs:Ym,iridescence_fragment:Zm,bumpmap_pars_fragment:$m,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Qm,color_fragment:tg,color_pars_fragment:eg,color_pars_vertex:ng,color_vertex:ig,common:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:og,displacementmap_vertex:ag,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:dg,envmap_common_pars_fragment:fg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Eg,envmap_vertex:gg,fog_vertex:_g,fog_pars_vertex:xg,fog_fragment:vg,fog_pars_fragment:yg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:Sg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:wg,lights_pars_begin:Tg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Dg,lights_fragment_begin:Lg,lights_fragment_maps:Ng,lights_fragment_end:Ug,lightprobes_pars_fragment:Fg,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:kg,logdepthbuf_vertex:zg,map_fragment:Gg,map_pars_fragment:Hg,map_particle_fragment:Vg,map_particle_pars_fragment:Wg,metalnessmap_fragment:Xg,metalnessmap_pars_fragment:qg,morphinstance_vertex:Yg,morphcolor_vertex:Zg,morphnormal_vertex:$g,morphtarget_pars_vertex:Jg,morphtarget_vertex:Kg,normal_fragment_begin:jg,normal_fragment_maps:Qg,normal_pars_fragment:t0,normal_pars_vertex:e0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:o0,iridescence_pars_fragment:a0,opaque_fragment:l0,packing:c0,premultiplied_alpha_fragment:h0,project_vertex:u0,dithering_fragment:d0,dithering_pars_fragment:f0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:_0,shadowmap_vertex:x0,shadowmask_pars_fragment:v0,skinbase_vertex:y0,skinning_pars_vertex:b0,skinning_vertex:S0,skinnormal_vertex:M0,specularmap_fragment:w0,specularmap_pars_fragment:T0,tonemapping_fragment:E0,tonemapping_pars_fragment:A0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:P0,uv_pars_vertex:I0,uv_vertex:D0,worldpos_vertex:L0,background_vert:N0,background_frag:U0,backgroundCube_vert:F0,backgroundCube_frag:O0,cube_vert:B0,cube_frag:k0,depth_vert:z0,depth_frag:G0,distance_vert:H0,distance_frag:V0,equirect_vert:W0,equirect_frag:X0,linedashed_vert:q0,linedashed_frag:Y0,meshbasic_vert:Z0,meshbasic_frag:$0,meshlambert_vert:J0,meshlambert_frag:K0,meshmatcap_vert:j0,meshmatcap_frag:Q0,meshnormal_vert:t_,meshnormal_frag:e_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:o_,meshtoon_frag:a_,points_vert:l_,points_frag:c_,shadow_vert:h_,shadow_frag:u_,sprite_vert:d_,sprite_frag:f_};class Ea extends Un{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new aa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fn(5,5,5),s=new Oi({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:gs});s.uniforms.tEquirect.value=e;let r=new ke(i,s),o=e.minFilter;if(e.minFilter===or)e.minFilter=Nn;return new Yr(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class mh{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new ke(new Fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===_s||t.mapping===$i){if(this._cubemapMaterial===null)this._cubemapMaterial=zd(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=kd(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=zd(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=kd(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ta(t,e,n){return new Ea(t,{minFilter:or,generateMipmaps:e,type:pi,colorSpace:Ec,depthBuffer:n})}function ur(t,e,n){return new Oi({name:t,uniforms:e,vertexShader:Qt.cube_vert,fragmentShader:n,side:on,blending:gs,depthTest:!1,depthWrite:!1})}function kd(t){return ur(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zd(t){return ur(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p_=256,Gd=256,m_=512;class lf{constructor(t){this._cubeMapGenerator=new mh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Hr(6/s),16),p_),o=Math.min(2*r,Gd),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Ta(r,!1,!1),n.texture.minFilter=Nn;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=g_();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===_s||t.mapping===$i?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Hr(i),Gd),m_);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Ta(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function g_(){return ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Mt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},vi={basic:{uniforms:an([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:an([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:an([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:an([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:an([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:an([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:an([xt.points,xt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:an([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:an([xt.common,xt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:an([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:an([xt.sprite,xt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:an([xt.common,xt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:an([xt.lights,xt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};vi.physical={uniforms:an([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Ma={r:0,b:0,g:0},__=new xe,cf=new Wt;cf.set(-1,0,0,0,1,0,0,0,1);function x_(t,e,n,i,s,r){let o=new jt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,g=new WeakMap,_=null;function b(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let f=T.mapping;if((f===_s||f===$i||f===kr||f===zr)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=p(E);else T=e.get(T)}return T}function p(E){let T=E.background,f=g.get(E);if(f===void 0)f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},g.set(E,f);let y=E.backgroundBlurriness;if(f.texture!==T||f.version!==T.pmremVersion||f.blurriness!==y){let C=T.image;if(!(C&&(T.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;if(_===null)_=new lf(t);if(f.renderTarget=_.fromTexture(T,y,f.renderTarget),f.texture!==T){if(f.texture!==null)f.texture.removeEventListener("dispose",f.onTextureDispose);T.addEventListener("dispose",f.onTextureDispose),f.texture=T}f.version=T.pmremVersion,f.blurriness=y}return f.renderTarget.texture}function m(E){let T=!1,f=b(E);if(f===null)A(o,a);else if(f&&f.isColor)A(f,1),T=!0;let y=t.xr.getEnvironmentBlendMode();if(y==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(y==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||T)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function S(E,T){let f=b(T);if(f&&f.isCubeTexture){if(c===void 0)c=new ke(new Fn(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:Ms(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(T.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(cf);if(c.material.toneMapped=re.getTransfer(f.colorSpace)!==Se,h!==f||d!==f.version||u!==t.toneMapping)c.material.needsUpdate=!0,h=f,d=f.version,u=t.toneMapping;c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)}else if(f&&f.isTexture){if(l===void 0)l=new ke(new On(2,2),new Oi({name:"BackgroundMaterial",uniforms:Ms(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=re.getTransfer(f.colorSpace)!==Se,f.matrixAutoUpdate===!0)f.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(f.matrix),h!==f||d!==f.version||u!==t.toneMapping)l.material.needsUpdate=!0,h=f,d=f.version,u=t.toneMapping;l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)}}function A(E,T){E.getRGB(Ma,Zc(t)),n.buffers.color.setClear(Ma.r,Ma.g,Ma.b,T,r)}function w(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),a=T,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,A(o,a)},render:m,addToRenderList:S,dispose:w}}function v_(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(I,k,U,O,G){let Z=!1,F=d(I,O,U,k);if(r!==F)r=F,c(r.object);if(Z=g(I,O,U,G),Z)_(I,O,U,G);if(G!==null)e.update(G,t.ELEMENT_ARRAY_BUFFER);if(Z||o){if(o=!1,w(I,k,U,O),G!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(G).buffer)}}function l(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function h(I){return t.deleteVertexArray(I)}function d(I,k,U,O){let G=O.wireframe===!0,Z=i[k.id];if(Z===void 0)Z={},i[k.id]=Z;let F=I.isInstancedMesh===!0?I.id:0,tt=Z[F];if(tt===void 0)tt={},Z[F]=tt;let W=tt[U.id];if(W===void 0)W={},tt[U.id]=W;let K=W[G];if(K===void 0)K=u(l()),W[G]=K;return K}function u(I){let k=[],U=[],O=[];for(let G=0;G<n;G++)k[G]=0,U[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:O,object:I,attributes:{},index:null}}function g(I,k,U,O){let G=r.attributes,Z=k.attributes,F=0,tt=U.getAttributes();for(let W in tt)if(tt[W].location>=0){let Tt=G[W],St=Z[W];if(St===void 0){if(W==="instanceMatrix"&&I.instanceMatrix)St=I.instanceMatrix;if(W==="instanceColor"&&I.instanceColor)St=I.instanceColor}if(Tt===void 0)return!0;if(Tt.attribute!==St)return!0;if(St&&Tt.data!==St.data)return!0;F++}if(r.attributesNum!==F)return!0;if(r.index!==O)return!0;return!1}function _(I,k,U,O){let G={},Z=k.attributes,F=0,tt=U.getAttributes();for(let W in tt)if(tt[W].location>=0){let Tt=Z[W];if(Tt===void 0){if(W==="instanceMatrix"&&I.instanceMatrix)Tt=I.instanceMatrix;if(W==="instanceColor"&&I.instanceColor)Tt=I.instanceColor}let St={};if(St.attribute=Tt,Tt&&Tt.data)St.data=Tt.data;G[W]=St,F++}r.attributes=G,r.attributesNum=F,r.index=O}function b(){let I=r.newAttributes;for(let k=0,U=I.length;k<U;k++)I[k]=0}function p(I){m(I,0)}function m(I,k){let U=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;if(U[I]=1,O[I]===0)t.enableVertexAttribArray(I),O[I]=1;if(G[I]!==k)t.vertexAttribDivisor(I,k),G[I]=k}function S(){let I=r.newAttributes,k=r.enabledAttributes;for(let U=0,O=k.length;U<O;U++)if(k[U]!==I[U])t.disableVertexAttribArray(U),k[U]=0}function A(I,k,U,O,G,Z,F){if(F===!0)t.vertexAttribIPointer(I,k,U,G,Z);else t.vertexAttribPointer(I,k,U,O,G,Z)}function w(I,k,U,O){b();let G=O.attributes,Z=U.getAttributes(),F=k.defaultAttributeValues;for(let tt in Z){let W=Z[tt];if(W.location>=0){let K=G[tt];if(K===void 0){if(tt==="instanceMatrix"&&I.instanceMatrix)K=I.instanceMatrix;if(tt==="instanceColor"&&I.instanceColor)K=I.instanceColor}if(K!==void 0){let Tt=K.normalized,St=K.itemSize,j=e.get(K);if(j===void 0)continue;let{buffer:st,type:Et,bytesPerElement:it}=j,ot=Et===t.INT||Et===t.UNSIGNED_INT||K.gpuType===Vl;if(K.isInterleavedBufferAttribute){let ft=K.data,Vt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Dt=K.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Nt=0;Nt<W.locationSize;Nt++)m(W.location+Nt,ft.meshPerAttribute);if(I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=ft.meshPerAttribute*ft.count}else for(let Nt=0;Nt<W.locationSize;Nt++)p(W.location+Nt);t.bindBuffer(t.ARRAY_BUFFER,st);for(let Nt=0;Nt<W.locationSize;Nt++)A(W.location+Nt,St/W.locationSize,Et,Tt,Vt*it,(Dt+St/W.locationSize*Nt)*it,ot)}else{if(K.isInstancedBufferAttribute){for(let ft=0;ft<W.locationSize;ft++)m(W.location+ft,K.meshPerAttribute);if(I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0)O._maxInstanceCount=K.meshPerAttribute*K.count}else for(let ft=0;ft<W.locationSize;ft++)p(W.location+ft);t.bindBuffer(t.ARRAY_BUFFER,st);for(let ft=0;ft<W.locationSize;ft++)A(W.location+ft,St/W.locationSize,Et,Tt,St*it,St/W.locationSize*ft*it,ot)}}else if(F!==void 0){let Tt=F[tt];if(Tt!==void 0)switch(Tt.length){case 2:t.vertexAttrib2fv(W.location,Tt);break;case 3:t.vertexAttrib3fv(W.location,Tt);break;case 4:t.vertexAttrib4fv(W.location,Tt);break;default:t.vertexAttrib1fv(W.location,Tt)}}}}S()}function E(){C();for(let I in i){let k=i[I];for(let U in k){let O=k[U];for(let G in O){let Z=O[G];for(let F in Z)h(Z[F].object),delete Z[F];delete O[G]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let k=i[I.id];for(let U in k){let O=k[U];for(let G in O){let Z=O[G];for(let F in Z)h(Z[F].object),delete Z[F];delete O[G]}}delete i[I.id]}function f(I){for(let k in i){let U=i[k];for(let O in U){let G=U[O];if(G[I.id]===void 0)continue;let Z=G[I.id];for(let F in Z)h(Z[F].object),delete Z[F];delete G[I.id]}}}function y(I){for(let k in i){let U=i[k],O=I.isInstancedMesh===!0?I.id:0,G=U[O];if(G===void 0)continue;for(let Z in G){let F=G[Z];for(let tt in F)h(F[tt].object),delete F[tt];delete G[Z]}if(delete U[O],Object.keys(U).length===0)delete i[k]}}function C(){if(L(),o=!0,r===s)return;r=s,c(r.object)}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:f,initAttributes:b,enableAttribute:p,disableUnusedAttributes:S}}function y_(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function b_(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){if(f!==Ni&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(f){let y=f===pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(f!==jn&&f!==fi&&!y&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(f){if(f==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";f="mediump"}if(f==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),S=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),A=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),T=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:w,maxSamples:E,samples:T}}function S_(t){let e=this,n=null,i=0,s=!1,r=!1,o=new Ln,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let g=d.length!==0||u||i!==0||s;return s=u,i=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,g){let{clippingPlanes:_,clipIntersection:b,clipShadows:p}=d,m=t.get(d);if(!s||_===null||_.length===0||r&&!p)if(r)h(null);else c();else{let S=r?0:i,A=S*4,w=m.clippingState||null;l.value=w,w=h(_,u,A,g);for(let E=0;E!==A;++E)w[E]=n[E];m.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(d,u,g,_){let b=d!==null?d.length:0,p=null;if(b!==0){if(p=l.value,_!==!0||p===null){let m=g+b*4,S=u.matrixWorldInverse;if(a.getNormalMatrix(S),p===null||p.length<m)p=new Float32Array(m);for(let A=0,w=g;A!==b;++A,w+=4)o.copy(d[A]).applyMatrix4(S,a),o.normal.toArray(p,w),p[w+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var Hd=256,M_=3,w_=20,hf=256,uf=16,T_=3,E_=new P,A_=new jt;class hr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:o=E_}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:g}=a,_=t.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null)t.background=a.getClearColor(A_);let b=new Yr(n,i,c);if(b.position.copy(o),b.update(a,t),a.autoClear=h,a.autoClearColor=d,a.autoClearDepth=u,a.autoClearStencil=g,t.background=_,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hd,Hr(t))}_fromTexture(t,e){if(t.mapping===_s||t.mapping===$i)this._setSize(t.image.length===0?Hd:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ta(t,!1,!1),n=Math.log2(t)-M_;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Ta(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=R_(),this._integrationMaterial=C_();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/uf);for(let r=0;r<=n;r++){let o=hr.lodToRoughness(r,n);if(r>n-T_)s.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let a=o>0?Math.log2(e)+0.5*Math.log2(6/(hf*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=P_();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function R_(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hf}u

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
	`)}function C_(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uf}},`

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
	`)}function P_(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w_}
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
	`)}function I_(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,g=!1){if(u===null||u===void 0)return null;if(g)return o(u);return r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===kr||g===zr)if(e.has(u)){let _=e.get(u).texture;return a(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let b=new Ea(_.height);return b.fromEquirectangularTexture(t,u),e.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,_=g===kr||g===zr,b=g===_s||g===$i;if(_||b){let p=n.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m){if(i===null)i=new hr(t);return p=_?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture}else if(p!==void 0)return p.texture;else{let S=u.image;if(_&&S&&S.height>0||b&&S&&l(S)){if(i===null)i=new hr(t);return p=_?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",h),p.texture}else return null}}}return u}function a(u,g){if(g===kr)u.mapping=_s;else if(g===zr)u.mapping=$i;return u}function l(u){let g=0,_=6;for(let b=0;b<_;b++)if(u[b]!==void 0)g++;return g===_}function c(u){let g=u.target;g.removeEventListener("dispose",c);let _=e.get(g);if(_!==void 0)e.delete(g),_.dispose()}function h(u){let g=u.target;g.removeEventListener("dispose",h);let _=n.get(g);if(_!==void 0)n.delete(g),_.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function D_(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)ci("WebGLRenderer: "+i+" extension not supported.");return s}}}function L_(t,e,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((_)=>delete s[_]);function a(_){l(_.target)}function l(_){if(_.index!==null)e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let b=r.get(_);if(b)e.remove(b),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,b){if(s[b.id]!==void 0)return b;return b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),n.memory.geometries++,b}function h(_){let b=_.attributes;for(let p in b)e.update(b[p],t.ARRAY_BUFFER)}function d(_){let b=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let S=b!==null?b.count:p.count-1,w=new(p.count>=65535?ia:na)(Math.ceil(S/3)*6,1),E=w.array;if(b!==null){let f=b.array;m=b.version;for(let y=0,C=0;y<S;y+=3){let L=f[y+0],I=f[y+1],k=f[y+2];E[C++]=L,E[C++]=I,E[C++]=I,E[C++]=k,E[C++]=k,E[C++]=L}}else{m=p.version;for(let f=0,y=0;f<S;f+=3){let C=f+0,L=f+1,I=f+2;E[y++]=C,E[y++]=L,E[y++]=L,E[y++]=I,E[y++]=I,E[y++]=C}}w.version=m;let T=r.get(_);if(T)e.remove(T);r.set(_,w)}function u(_){let b=r.get(_);if(b){let p=_.index;if(p!==null){if(b.version<p.version)d(_)}}else d(_);return r.get(_)}function g(){for(let _ in s){let b=s[_].deref();if(b!==void 0)l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function N_(t,e,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){t.drawElements(i,u,r,d*o),n.update(u,i,1)}function c(d,u,g){if(g===0)return;t.drawElementsInstanced(i,u,r,d*o,g),n.update(u,i,g)}function h(d,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let b=0;for(let p=0;p<g;p++)b+=u[p];n.update(b,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function U_(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function F_(t,e,n){let i=new WeakMap,s=new Ce;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let C=function(){f.dispose(),i.delete(a),a.removeEventListener("dispose",C)};if(u!==void 0)u.texture.dispose();let g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],A=0;if(g===!0)A=1;if(_===!0)A=2;if(b===!0)A=3;let w=a.attributes.position.count*A,E=1;if(w>e.maxTextureSize)E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize;let T=new Float32Array(w*E*4*d),f=new ta(T,w,E,d);f.type=fi,f.needsUpdate=!0;let y=A*4;for(let L=0;L<d;L++){let I=p[L],k=m[L],U=S[L],O=w*E*4*L;for(let G=0;G<I.count;G++){let Z=G*y;if(g===!0)s.fromBufferAttribute(I,G),T[O+Z+0]=s.x,T[O+Z+1]=s.y,T[O+Z+2]=s.z,T[O+Z+3]=0;if(_===!0)s.fromBufferAttribute(k,G),T[O+Z+4]=s.x,T[O+Z+5]=s.y,T[O+Z+6]=s.z,T[O+Z+7]=0;if(b===!0)s.fromBufferAttribute(U,G),T[O+Z+8]=s.x,T[O+Z+9]=s.y,T[O+Z+10]=s.z,T[O+Z+11]=U.itemSize===4?s.w:1}}u={count:d,texture:f,size:new Mt(w,E)},i.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let g=0;for(let b=0;b<c.length;b++)g+=c[b];let _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function O_(t,e,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h)e.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let g=c.skeleton;if(r.get(g)!==h)g.update(),r.set(g,h)}return u}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var B_={[Fl]:"LINEAR_TONE_MAPPING",[Ol]:"REINHARD_TONE_MAPPING",[Bl]:"CINEON_TONE_MAPPING",[Br]:"ACES_FILMIC_TONE_MAPPING",[zl]:"AGX_TONE_MAPPING",[Gl]:"NEUTRAL_TONE_MAPPING",[kl]:"CUSTOM_TONE_MAPPING"};function k_(t,e,n,i,s,r){let o=new Un(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new gn;h.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let d=new $c({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ke(h,d),g=new ya(-1,1,1,-1,0,1),_=null,b=null,p=!1,m,S=null,A=[],w=!1,E=performance.now();this.setSize=function(T,f){if(o.setSize(T,f),a!==null)a.setSize(T,f);if(l!==null)l.setSize(T,f);for(let y=0;y<A.length;y++){let C=A[y];if(C.setSize)C.setSize(T,f)}},this.setEffects=function(T){A=T,w=A.length>0&&A[0].isRenderPass===!0;let{width:f,height:y}=o;if(A.length>0&&a===null)a=new Un(f,y,{type:pi,depthBuffer:!1,stencilBuffer:!1}),l=new Un(f,y,{type:pi,depthBuffer:!1,stencilBuffer:!1});let C=s===!0&&A.some((L)=>L.needsDepthTexture===!0);if(C!==(o.depthTexture!==null)){if(C===!0&&c===null){if(c=new ji(f,y),r===!0)c.format=Ui,c.type=xs}o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C}for(let L=0;L<A.length;L++){let I=A[L];if(I.setSize)I.setSize(f,y);if(C&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(T,f){if(p)return!1;if(T.toneMapping===di&&A.length===0)return!1;if(S=f,f!==null){let{width:y,height:C}=f;if(o.width!==y||o.height!==C)this.setSize(y,C)}if(w===!1)T.setRenderTarget(o);return m=T.toneMapping,T.toneMapping=di,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=m,p=!0;let f=performance.now(),y=(f-E)/1000;E=f;let C=o,L=a;for(let I=0;I<A.length;I++){let k=A[I];if(k.enabled===!1)continue;if(k.render(T,L,C,y),k.needsSwap!==!1)C=L,L=L===a?l:a}if(_!==T.outputColorSpace||b!==T.toneMapping){if(_=T.outputColorSpace,b=T.toneMapping,d.defines={},re.getTransfer(_)===Se)d.defines.SRGB_TRANSFER="";let I=B_[b];if(I)d.defines[I]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,T.setRenderTarget(S),T.render(u,g),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var df=new Ke,ff=new ji(1,1),pf=new ca(1),mf=new ta,gf=new kc,_f=new aa,Vd=[],Wd=[],Xd=new Float32Array(16),qd=new Float32Array(9),Yd=new Float32Array(4);function dr(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Vd[s];if(r===void 0)r=new Float32Array(s),Vd[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function qe(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ye(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Aa(t,e){let n=Wd[e];if(n===void 0)n=new Int32Array(e),Wd[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function z_(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function G_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(qe(n,e))return;t.uniform2fv(this.addr,e),Ye(n,e)}}function H_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(qe(n,e))return;t.uniform3fv(this.addr,e),Ye(n,e)}}function V_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(qe(n,e))return;t.uniform4fv(this.addr,e),Ye(n,e)}}function W_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(qe(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ye(n,e)}else{if(qe(n,i))return;Yd.set(i),t.uniformMatrix2fv(this.addr,!1,Yd),Ye(n,i)}}function X_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(qe(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ye(n,e)}else{if(qe(n,i))return;qd.set(i),t.uniformMatrix3fv(this.addr,!1,qd),Ye(n,i)}}function q_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(qe(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ye(n,e)}else{if(qe(n,i))return;Xd.set(i),t.uniformMatrix4fv(this.addr,!1,Xd),Ye(n,i)}}function Y_(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function Z_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(qe(n,e))return;t.uniform2iv(this.addr,e),Ye(n,e)}}function $_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(qe(n,e))return;t.uniform3iv(this.addr,e),Ye(n,e)}}function J_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(qe(n,e))return;t.uniform4iv(this.addr,e),Ye(n,e)}}function K_(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function j_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(qe(n,e))return;t.uniform2uiv(this.addr,e),Ye(n,e)}}function Q_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(qe(n,e))return;t.uniform3uiv(this.addr,e),Ye(n,e)}}function tx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(qe(n,e))return;t.uniform4uiv(this.addr,e),Ye(n,e)}}function Ra(t){if(t.version===0)t.compareFunction=Pc,t.needsUpdate=!0;return t}function ex(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=Ra(ff);else r=df;n.setTexture2D(e||r,s)}function nx(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||gf,s)}function ix(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=Ra(pf);else r=_f;n.setTextureCube(e||r,s)}function sx(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||mf,s)}function rx(t){switch(t){case 5126:return z_;case 35664:return G_;case 35665:return H_;case 35666:return V_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return $_;case 35669:case 35673:return J_;case 5125:return K_;case 36294:return j_;case 36295:return Q_;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ox(t,e){t.uniform1fv(this.addr,e)}function ax(t,e){let n=dr(e,this.size,2);t.uniform2fv(this.addr,n)}function lx(t,e){let n=dr(e,this.size,3);t.uniform3fv(this.addr,n)}function cx(t,e){let n=dr(e,this.size,4);t.uniform4fv(this.addr,n)}function hx(t,e){let n=dr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function ux(t,e){let n=dr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function dx(t,e){let n=dr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function fx(t,e){t.uniform1iv(this.addr,e)}function px(t,e){t.uniform2iv(this.addr,e)}function mx(t,e){t.uniform3iv(this.addr,e)}function gx(t,e){t.uniform4iv(this.addr,e)}function _x(t,e){t.uniform1uiv(this.addr,e)}function xx(t,e){t.uniform2uiv(this.addr,e)}function vx(t,e){t.uniform3uiv(this.addr,e)}function yx(t,e){t.uniform4uiv(this.addr,e)}function bx(t,e,n){let i=this.cache,s=e.length,r=Aa(n,s);if(!qe(i,r))t.uniform1iv(this.addr,r),Ye(i,r);let o;if(this.type===t.SAMPLER_2D_SHADOW)o=Ra(ff);else o=df;for(let a=0;a!==s;++a)n.setTexture2D(e[a]||o,r[a])}function Sx(t,e,n){let i=this.cache,s=e.length,r=Aa(n,s);if(!qe(i,r))t.uniform1iv(this.addr,r),Ye(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||gf,r[o])}function Mx(t,e,n){let i=this.cache,s=e.length,r=Aa(n,s);if(!qe(i,r))t.uniform1iv(this.addr,r),Ye(i,r);let o;if(this.type===t.SAMPLER_CUBE_SHADOW)o=Ra(pf);else o=_f;for(let a=0;a!==s;++a)n.setTextureCube(e[a]||o,r[a])}function wx(t,e,n){let i=this.cache,s=e.length,r=Aa(n,s);if(!qe(i,r))t.uniform1iv(this.addr,r),Ye(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||mf,r[o])}function Tx(t){switch(t){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return _x;case 36294:return xx;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return wx}}class xf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rx(e.type)}}class vf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tx(e.type)}}class yf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var dh=/(\w+)(\])?(\[|\.)?/g;function Zd(t,e){t.seq.push(e),t.map[e.id]=e}function Ex(t,e,n){let i=t.name,s=i.length;dh.lastIndex=0;while(!0){let r=dh.exec(i),o=dh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){Zd(n,c===void 0?new xf(a,t,e):new vf(a,t,e));break}else{let d=n.map[a];if(d===void 0)d=new yf(a),Zd(n,d);n=d}}}class Kr{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),a=t.getUniformLocation(e,o.name);Ex(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function $d(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Ax=37297,Rx=0;function Cx(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Jd=new Wt;function Px(t){re._getMatrix(Jd,re.workingColorSpace,t);let e=`mat3( ${Jd.elements.map((n)=>n.toFixed(4))} )`;switch(re.getTransfer(t)){case Ac:return[e,"LinearTransferOETF"];case Se:return[e,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Kd(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Cx(t.getShaderSource(e),a)}else return r}function Ix(t,e){let n=Px(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dx={[Fl]:"Linear",[Ol]:"Reinhard",[Bl]:"Cineon",[Br]:"ACESFilmic",[zl]:"AgX",[Gl]:"Neutral",[kl]:"Custom"};function Lx(t,e){let n=Dx[e];if(n===void 0)return Bt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var wa=new P;function Nx(){re.getLuminanceCoefficients(wa);let t=wa.x.toFixed(4),e=wa.y.toFixed(4),n=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Ux(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function Fx(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function Ox(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Jr(t){return t!==""}function jd(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qd(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(t){return t.replace(Bx,kx)}function kx(t,e){let n=Qt[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ph(n)}var zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(t){return t.replace(zx,Gx)}function Gx(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ef(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var Hx={[Fr]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function Vx(t){return Hx[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wx={[$i]:"ENVMAP_MODE_REFRACTION"};function Xx(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Wx[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qx={[od]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[ld]:"ENVMAP_BLENDING_ADD"};function Yx(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return qx[t.combine]||"ENVMAP_BLENDING_NONE"}function Zx(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=Vx(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xx(n),d=Yx(n),u=Ux(n),g=Fx(r),_=s.createProgram(),b,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Jr).join(`
`),b.length>0)b+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Jr).join(`
`),p.length>0)p+=`
`}else b=[ef(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),p=[ef(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==di?"#define TONE_MAPPING":"",n.toneMapping!==di?Qt.tonemapping_pars_fragment:"",n.toneMapping!==di?Lx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Ix("linearToOutputTexel",n.outputColorSpace),Nx(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Jr).join(`
`);if(o=ph(o),o=jd(o,n),o=Qd(o,n),a=ph(a),a=jd(a,n),a=Qd(a,n),o=tf(o),a=tf(a),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",n.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let S=m+b+o,A=m+p+a,w=$d(s,s.VERTEX_SHADER,S),E=$d(s,s.FRAGMENT_SHADER,A);if(s.attachShader(_,w),s.attachShader(_,E),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function T(L){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(E)||"",O=I.trim(),G=k.trim(),Z=U.trim(),F=!0,tt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,_,w,E);else{let W=Kd(s,w,"vertex"),K=Kd(s,E,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+W+`
`+K)}else if(O!=="")Bt("WebGLProgram: Program Info Log:",O);else if(G===""||Z==="")tt=!1;if(tt)L.diagnostics={runnable:F,programLog:O,vertexShader:{log:G,prefix:b},fragmentShader:{log:Z,prefix:p}}}s.deleteShader(w),s.deleteShader(E),f=new Kr(s,_),y=Ox(s,_)}let f;this.getUniforms=function(){if(f===void 0)T(this);return f};let y;this.getAttributes=function(){if(y===void 0)T(this);return y};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=s.getProgramParameter(_,Ax);return C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Rx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=E,this}var $x=0;class bf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new Sf(t),e.set(t,n);return n}}class Sf{constructor(t){this.id=$x++,this.code=t,this.usedTimes=0}}function Jx(t){return t===ys||t===Ko||t===jo}function Kx(t,e,n,i,s,r){let o=new ea,a=new bf,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){if(l.add(f),f===0)return"uv";return`uv${f}`}function _(f,y,C,L,I,k){let U=L.fog,O=I.geometry,G=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?L.environment:null,Z=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,F=e.get(f.envMap||G,Z),tt=u[f.type],W=i.precision;if(f.precision!==null){if(W=i.getMaxPrecision(f.precision),W!==f.precision)Bt("WebGLProgram.getParameters:",f.precision,"not supported, using",W,"instead.")}let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Tt=K!==void 0?K.length:0,St=0;if(O.morphAttributes.position!==void 0)St=1;if(O.morphAttributes.normal!==void 0)St=2;if(O.morphAttributes.color!==void 0)St=3;let j,st,Et,it;if(tt){let _t=vi[tt];j=_t.vertexShader,st=_t.fragmentShader}else{j=f.vertexShader,st=f.fragmentShader;let _t=a.getVertexShaderStage(f),ne=a.getFragmentShaderStage(f);a.update(f,_t,ne),Et=_t.id,it=ne.id}let ot=t.getRenderTarget(),ft=t.state.buffers.depth.getReversed(),Vt=I.isInstancedMesh===!0,Dt=I.isBatchedMesh===!0,Nt=!!f.map,Yt=!!f.matcap,ee=!!F,ae=ee&&F.isPMREMTexture===!0,ye=!!f.aoMap,Be=!!f.lightMap,ze=!!f.bumpMap&&f.wireframe===!1,Me=!!f.normalMap,We=!!f.displacementMap,cn=!!f.emissiveMap,hn=!!f.metalnessMap,Wn=!!f.roughnessMap,N=f.anisotropy>0,Xn=f.clearcoat>0,_e=f.diffuseRoughness>0,$e=f.dispersion>0,pt=f.retroreflectivity>0,we=f.iridescence>0,zt=f.sheen>0,qt=f.transmission>0,Qe=N&&!!f.anisotropyMap,M=Xn&&!!f.clearcoatMap,x=Xn&&!!f.clearcoatNormalMap,B=Xn&&!!f.clearcoatRoughnessMap,nt=_e&&!!f.diffuseRoughnessMap,Q=we&&!!f.iridescenceMap,at=we&&!!f.iridescenceThicknessMap,ht=zt&&!!f.sheenColorMap,X=zt&&!!f.sheenRoughnessMap,J=!!f.specularMap,ct=!!f.specularColorMap,Ut=!!f.specularIntensityMap,R=qt&&!!f.transmissionMap,Y=qt&&!!f.thicknessMap,et=!!f.gradientMap,rt=!!f.alphaMap,gt=f.alphaTest>0,vt=!!f.alphaHash,wt=!!f.extensions,lt=di;if(f.toneMapped){if(ot===null||ot.isXRRenderTarget===!0)lt=t.toneMapping}let $t=ae?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,It={shaderID:tt,shaderType:f.type,shaderName:f.name,vertexShader:j,fragmentShader:st,defines:f.defines,customVertexShaderID:Et,customFragmentShaderID:it,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:W,batching:Dt,batchingColor:Dt&&I._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&I.instanceColor!==null,instancingMorph:Vt&&I.morphTexture!==null,outputColorSpace:ot===null?t.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Nt,matcap:Yt,envMap:ee,envMapMode:ee&&F.mapping,envMapPMREM:ae,envMapMaxLod:ae?$t.length-1:null,envMapSize:ae?$t[0].width:null,aoMap:ye,lightMap:Be,bumpMap:ze,normalMap:Me,displacementMap:We,emissiveMap:cn,normalMapObjectSpace:Me&&f.normalMapType===vd,normalMapTangentSpace:Me&&f.normalMapType===Tc,packedNormalMap:Me&&f.normalMapType===Tc&&Jx(f.normalMap.format),metalnessMap:hn,roughnessMap:Wn,anisotropy:N,anisotropyMap:Qe,clearcoat:Xn,clearcoatMap:M,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:_e,diffuseRoughnessMap:nt,dispersion:$e,retroreflection:pt,iridescence:we,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:zt,sheenColorMap:ht,sheenRoughnessMap:X,specularMap:J,specularColorMap:ct,specularIntensityMap:Ut,transmission:qt,transmissionMap:R,thicknessMap:Y,gradientMap:et,opaque:f.transparent===!1&&f.blending===Or&&f.alphaToCoverage===!1,alphaMap:rt,alphaTest:gt,alphaHash:vt,combine:f.combine,mapUv:Nt&&g(f.map.channel),aoMapUv:ye&&g(f.aoMap.channel),lightMapUv:Be&&g(f.lightMap.channel),bumpMapUv:ze&&g(f.bumpMap.channel),normalMapUv:Me&&g(f.normalMap.channel),displacementMapUv:We&&g(f.displacementMap.channel),emissiveMapUv:cn&&g(f.emissiveMap.channel),metalnessMapUv:hn&&g(f.metalnessMap.channel),roughnessMapUv:Wn&&g(f.roughnessMap.channel),anisotropyMapUv:Qe&&g(f.anisotropyMap.channel),clearcoatMapUv:M&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&g(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&g(f.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:at&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:X&&g(f.sheenRoughnessMap.channel),specularMapUv:J&&g(f.specularMap.channel),specularColorMapUv:ct&&g(f.specularColorMap.channel),specularIntensityMapUv:Ut&&g(f.specularIntensityMap.channel),transmissionMapUv:R&&g(f.transmissionMap.channel),thicknessMapUv:Y&&g(f.thicknessMap.channel),alphaMapUv:rt&&g(f.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Me||N),vertexNormals:!!O.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Nt||rt),fog:!!U,useFog:f.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||O.attributes.normal===void 0&&Me===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:St,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter((_t)=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:lt,decodeVideoTexture:Nt&&f.map.isVideoTexture===!0&&re.getTransfer(f.map.colorSpace)===Se,decodeVideoTextureEmissive:cn&&f.emissiveMap.isVideoTexture===!0&&re.getTransfer(f.emissiveMap.colorSpace)===Se,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Kn,flipSided:f.side===on,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:wt&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&f.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function b(f){let y=[];if(f.shaderID)y.push(f.shaderID);else y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID);if(f.defines!==void 0)for(let C in f.defines)y.push(C),y.push(f.defines[C]);if(f.isRawShaderMaterial===!1)p(y,f),m(y,f);return y.push(f.customProgramCacheKey),y.join()}function p(f,y){f.push(y.precision),f.push(y.outputColorSpace),f.push(y.envMapMode),f.push(y.envMapPMREM),f.push(y.envMapMaxLod),f.push(y.envMapSize),f.push(y.mapUv),f.push(y.alphaMapUv),f.push(y.lightMapUv),f.push(y.aoMapUv),f.push(y.bumpMapUv),f.push(y.normalMapUv),f.push(y.displacementMapUv),f.push(y.emissiveMapUv),f.push(y.metalnessMapUv),f.push(y.roughnessMapUv),f.push(y.anisotropyMapUv),f.push(y.clearcoatMapUv),f.push(y.clearcoatNormalMapUv),f.push(y.clearcoatRoughnessMapUv),f.push(y.diffuseRoughnessMapUv),f.push(y.iridescenceMapUv),f.push(y.iridescenceThicknessMapUv),f.push(y.sheenColorMapUv),f.push(y.sheenRoughnessMapUv),f.push(y.specularMapUv),f.push(y.specularColorMapUv),f.push(y.specularIntensityMapUv),f.push(y.transmissionMapUv),f.push(y.thicknessMapUv),f.push(y.combine),f.push(y.fogExp2),f.push(y.sizeAttenuation),f.push(y.morphTargetsCount),f.push(y.numSunLights),f.push(y.numDirLights),f.push(y.numPointLights),f.push(y.numSpotLights),f.push(y.numSpotLightMaps),f.push(y.numHemiLights),f.push(y.numRectAreaLights),f.push(y.numSunLightShadows),f.push(y.numDirLightShadows),f.push(y.numPointLightShadows),f.push(y.numSpotLightShadows),f.push(y.numSpotLightShadowsWithMaps),f.push(y.numLightProbeGrids),f.push(y.shadowMapType),f.push(y.toneMapping),f.push(y.numClippingPlanes),f.push(y.numClipIntersection),f.push(y.depthPacking)}function m(f,y){if(o.disableAll(),y.instancing)o.enable(0);if(y.instancingColor)o.enable(1);if(y.instancingMorph)o.enable(2);if(y.matcap)o.enable(3);if(y.envMap)o.enable(4);if(y.normalMapObjectSpace)o.enable(5);if(y.normalMapTangentSpace)o.enable(6);if(y.clearcoat)o.enable(7);if(y.iridescence)o.enable(8);if(y.alphaTest)o.enable(9);if(y.vertexColors)o.enable(10);if(y.vertexAlphas)o.enable(11);if(y.vertexUv1s)o.enable(12);if(y.vertexUv2s)o.enable(13);if(y.vertexUv3s)o.enable(14);if(y.vertexTangents)o.enable(15);if(y.anisotropy)o.enable(16);if(y.alphaHash)o.enable(17);if(y.batching)o.enable(18);if(y.dispersion)o.enable(19);if(y.retroreflection)o.enable(24);if(y.diffuseRoughness)o.enable(25);if(y.batchingColor)o.enable(20);if(y.gradientMap)o.enable(21);if(y.packedNormalMap)o.enable(22);if(y.vertexNormals)o.enable(23);if(f.push(o.mask),o.disableAll(),y.fog)o.enable(0);if(y.useFog)o.enable(1);if(y.flatShading)o.enable(2);if(y.logarithmicDepthBuffer)o.enable(3);if(y.reversedDepthBuffer)o.enable(4);if(y.skinning)o.enable(5);if(y.morphTargets)o.enable(6);if(y.morphNormals)o.enable(7);if(y.morphColors)o.enable(8);if(y.premultipliedAlpha)o.enable(9);if(y.shadowMapEnabled)o.enable(10);if(y.doubleSided)o.enable(11);if(y.flipSided)o.enable(12);if(y.useDepthPacking)o.enable(13);if(y.dithering)o.enable(14);if(y.transmission)o.enable(15);if(y.sheen)o.enable(16);if(y.opaque)o.enable(17);if(y.pointsUvs)o.enable(18);if(y.decodeVideoTexture)o.enable(19);if(y.decodeVideoTextureEmissive)o.enable(20);if(y.alphaToCoverage)o.enable(21);if(y.numLightProbeGrids>0)o.enable(22);if(y.hasPositionAttribute)o.enable(23);f.push(o.mask)}function S(f){let y=u[f.type],C;if(y){let L=vi[y];C=Dd.clone(L.uniforms)}else C=f.uniforms;return C}function A(f,y){let C=h.get(y);if(C!==void 0)++C.usedTimes;else C=new Zx(t,y,f,s),c.push(C),h.set(y,C);return C}function w(f){if(--f.usedTimes===0){let y=c.indexOf(f);c[y]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function E(f){a.remove(f)}function T(){a.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:S,acquireProgram:A,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:T}}function jx(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Qx(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function nf(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function sf(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(u){let g=0;if(u.isInstancedMesh)g+=2;if(u.isSkinnedMesh)g+=1;return g}function a(u,g,_,b,p,m){let S=t[e];if(S===void 0)S={id:u.id,object:u,geometry:g,material:_,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:p,group:m},t[e]=S;else S.id=u.id,S.object=u,S.geometry=g,S.material=_,S.materialVariant=o(u),S.groupOrder=b,S.renderOrder=u.renderOrder,S.z=p,S.group=m;return e++,S}function l(u,g,_,b,p,m,S){if(S.reversedDepth===!0)p=-p;let A=a(u,g,_,b,p,m);if(_.transmission>0)i.push(A);else if(_.transparent===!0)s.push(A);else n.push(A)}function c(u,g,_,b,p,m){let S=a(u,g,_,b,p,m);if(_.transmission>0)i.unshift(S);else if(_.transparent===!0)s.unshift(S);else n.unshift(S)}function h(u,g){if(n.length>1)n.sort(u||Qx);if(i.length>1)i.sort(g||nf);if(s.length>1)s.sort(g||nf)}function d(){for(let u=e,g=t.length;u<g;u++){let _=t[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function tv(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new sf,t.set(i,[o]);else if(s>=r.length)o=new sf,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function ev(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new jt};break;case"SpotLight":n={position:new P,direction:new P,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new jt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":n={color:new jt,position:new P,halfWidth:new P,halfHeight:new P};break}return t[e.id]=n,n}}}function nv(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var iv=0;function sv(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function rv(t){let e=new ev,n=nv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new xe,o=new xe;function a(c){let h=0,d=0,u=0,g=0,_=0,b=0,p=0,m=0,S=0,A=0,w=0,E=0,T=0,f=0,y=0,C=0;c.sort(sv);for(let I=0,k=c.length;I<k;I++){let U=c[I],{color:O,intensity:G,distance:Z}=U,F=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===ys)F=U.shadow.map.texture;else F=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)h+=O.r*G,d+=O.g*G,u+=O.b*G;else if(U.isSunLight){let tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,K=n.get(U);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[_]=K,i.sunShadowMap[_]=F;let Tt=W.getViewportCount();for(let St=0;St<Tt;St++)i.sunShadowMatrix[b+St]=W.getMatrix(St),i.sunShadowCascade[b+St]=W._cascadeData[St];b+=Tt,_++}i.sun[g]=tt,g++}else if(U.isDirectionalLight){let tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,K=n.get(U);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,i.directionalShadow[p]=K,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=U.shadow.matrix,E++}i.directional[p]=tt,p++}else if(U.isSpotLight){let tt=e.get(U);tt.position.setFromMatrixPosition(U.matrixWorld),tt.color.copy(O).multiplyScalar(G),tt.distance=Z,tt.coneCos=Math.cos(U.angle),tt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),tt.decay=U.decay,i.spot[S]=tt;let W=U.shadow;if(U.map){if(i.spotLightMap[y]=U.map,y++,W.updateMatrices(U),U.castShadow)C++}if(i.spotLightMatrix[S]=W.matrix,U.castShadow){let K=n.get(U);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,i.spotShadow[S]=K,i.spotShadowMap[S]=F,f++}S++}else if(U.isRectAreaLight){let tt=e.get(U);tt.color.copy(O).multiplyScalar(G),tt.halfWidth.set(U.width*0.5,0,0),tt.halfHeight.set(0,U.height*0.5,0),i.rectArea[A]=tt,A++}else if(U.isPointLight){let tt=e.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),tt.distance=U.distance,tt.decay=U.decay,U.castShadow){let W=U.shadow,K=n.get(U);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,i.pointShadow[m]=K,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=U.shadow.matrix,T++}i.point[m]=tt,m++}else if(U.isHemisphereLight){let tt=e.get(U);tt.skyColor.copy(U.color).multiplyScalar(G),tt.groundColor.copy(U.groundColor).multiplyScalar(G),i.hemi[w]=tt,w++}}if(A>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2;else i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let L=i.hash;if(L.sunLength!==g||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==S||L.rectAreaLength!==A||L.hemiLength!==w||L.numSunShadows!==_||L.numDirectionalShadows!==E||L.numPointShadows!==T||L.numSpotShadows!==f||L.numSpotMaps!==y)i.sun.length=g,i.directional.length=p,i.spot.length=S,i.rectArea.length=A,i.point.length=m,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+y-C,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=C,L.sunLength=g,L.directionalLength=p,L.pointLength=m,L.spotLength=S,L.rectAreaLength=A,L.hemiLength=w,L.numSunShadows=_,L.numDirectionalShadows=E,L.numPointShadows=T,L.numSpotShadows=f,L.numSpotMaps=y,i.version=iv++}function l(c,h){let d=0,u=0,g=0,_=0,b=0,p=0,m=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let w=c[S];if(w.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(m),d++}else if(w.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(w.isSpotLight){let E=i.spot[_];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),_++}else if(w.isRectAreaLight){let E=i.rectArea[b];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(w.width*0.5,0,0),E.halfHeight.set(0,w.height*0.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),b++}else if(w.isPointLight){let E=i.point[g];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),g++}else if(w.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function rf(t){let e=new rv(t),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function o(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function a(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ov(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new rf(t),e.set(s,[a]);else if(r>=o.length)a=new rf(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}var av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`,cv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],hv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],of=new xe,$r=new P,fh=new P;function uv(t,e,n){let i=new ms,s=new Mt,r=new Mt,o=new Ce,a=new Jc,l=new Kc,c={},h=n.maxTextureSize,d={[sr]:on,[on]:sr,[Kn]:Kn},u=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:av,fragmentShader:lv}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new gn;_.setAttribute("position",new hi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let b=new ke(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let m=this.type;this.render=function(T,f,y){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(T.length===0)return;if(this.type===Wo)Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr;let C=t.getRenderTarget(),L=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),k=t.state;if(k.setBlending(gs),k.buffers.depth.getReversed()===!0)k.buffers.color.setClear(0,0,0,0);else k.buffers.color.setClear(1,1,1,1);k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=m!==this.type;if(U)f.traverse(function(O){if(O.material)if(Array.isArray(O.material))O.material.forEach((G)=>G.needsUpdate=!0);else O.material.needsUpdate=!0});for(let O=0,G=T.length;O<G;O++){let Z=T[O],F=Z.shadow;if(F===void 0){Bt("WebGLShadowMap:",Z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let tt=F.getFrameExtents();if(s.multiply(tt),r.copy(F.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,F.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,F.mapSize.y=r.y}let W=t.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||U===!0){if(F.map!==null){if(F.map.depthTexture!==null)F.map.depthTexture.dispose(),F.map.depthTexture=null;F.map.dispose()}if(this.type===ir){if(Z.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Un(s.x,s.y,{format:ys,type:pi,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),F.map.texture.name=Z.name+".shadowMap",F.map.depthTexture=new ji(s.x,s.y,fi),F.map.depthTexture.name=Z.name+".shadowMapDepth",F.map.depthTexture.format=vs,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=wn,F.map.depthTexture.magFilter=wn}else{if(Z.isPointLight)F.map=new Ea(s.x),F.map.depthTexture=new ca(s.x,Ji);else F.map=new Un(s.x,s.y),F.map.depthTexture=new ji(s.x,s.y,Ji);if(F.map.depthTexture.name=Z.name+".shadowMap",F.map.depthTexture.format=vs,this.type===Fr)F.map.depthTexture.compareFunction=W?Cc:Rc,F.map.depthTexture.minFilter=Nn,F.map.depthTexture.magFilter=Nn;else F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=wn,F.map.depthTexture.magFilter=wn}F.camera.updateProjectionMatrix()}if(F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y))F.map.setSize(s.x,s.y);let K=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();if(Z.isPointLight!==!0)F.updateMatrices(Z,y);let Tt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:y.layers;for(let St=0;St<K;St++){let j=F.getCamera(St);if(Z.isPointLight){let{camera:st,matrix:Et}=F,it=Z.distance||st.far;if(it!==st.far)st.far=it,st.updateProjectionMatrix();$r.setFromMatrixPosition(Z.matrixWorld),st.position.copy($r),fh.copy(st.position),fh.add(cv[St]),st.up.copy(hv[St]),st.lookAt(fh),st.updateMatrixWorld(),Et.makeTranslation(-$r.x,-$r.y,-$r.z),of.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),F._frustum.setFromProjectionMatrix(of,st.coordinateSystem,st.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)t.setRenderTarget(F.map,St),t.clear();else{if(St===0)t.setRenderTarget(F.map),t.clear();let st=F.getViewport(St);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),k.viewport(o)}i=F.getFrustum(St),w(f,y,j,Z,Tt,this.type)}if(F.isPointLightShadow!==!0&&this.type===ir)S(F,y);F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,t.setRenderTarget(C,L,I)};function S(T,f){let y=e.update(b);if(u.defines.VSM_SAMPLES!==T.blurSamples)u.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new Un(s.x,s.y,{format:ys,type:pi});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(f,null,y,u,b,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(f,null,y,g,b,null)}function A(T,f,y,C){let L=null,I=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)L=I;else if(L=y.isPointLight===!0?l:a,t.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let k=L.uuid,U=f.uuid,O=c[k];if(O===void 0)O={},c[k]=O;let G=O[U];if(G===void 0)G=L.clone(),O[U]=G,f.addEventListener("dispose",E);L=G}if(L.visible=f.visible,L.wireframe=f.wireframe,C===ir)L.side=f.shadowSide!==null?f.shadowSide:f.side;else L.side=f.shadowSide!==null?f.shadowSide:d[f.side];if(L.alphaMap=f.alphaMap,L.alphaTest=f.alphaToCoverage===!0?0.5:f.alphaTest,L.map=f.map,L.clipShadows=f.clipShadows,L.clippingPlanes=f.clippingPlanes,L.clipIntersection=f.clipIntersection,L.displacementMap=f.displacementMap,L.displacementScale=f.displacementScale,L.displacementBias=f.displacementBias,L.wireframeLinewidth=f.wireframeLinewidth,L.linewidth=f.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let k=t.properties.get(L);k.light=y}return L}function w(T,f,y,C,L,I){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&I===ir)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let O=e.update(T),G=T.material;if(Array.isArray(G)){let Z=O.groups;for(let F=0,tt=Z.length;F<tt;F++){let W=Z[F],K=G[W.materialIndex];if(K&&K.visible){let Tt=A(T,K,C,I);T.onBeforeShadow(t,T,f,y,O,Tt,W),t.renderBufferDirect(y,null,O,Tt,T,W),T.onAfterShadow(t,T,f,y,O,Tt,W)}}}else if(G.visible){let Z=A(T,G,C,I);T.onBeforeShadow(t,T,f,y,O,Z,null),t.renderBufferDirect(y,null,O,Z,T,null),T.onAfterShadow(t,T,f,y,O,Z,null)}}}let U=T.children;for(let O=0,G=U.length;O<G;O++)w(U[O],f,y,C,L,I)}function E(T){T.target.removeEventListener("dispose",E);for(let y in c){let C=c[y],L=T.target.uuid;if(L in C)C[L].dispose(),delete C[L]}}}function dv(t,e){function n(){let R=!1,Y=new Ce,et=null,rt=new Ce(0,0,0,0);return{setMask:function(gt){if(et!==gt&&!R)t.colorMask(gt,gt,gt,gt),et=gt},setLocked:function(gt){R=gt},setClear:function(gt,vt,wt,lt,$t){if($t===!0)gt*=lt,vt*=lt,wt*=lt;if(Y.set(gt,vt,wt,lt),rt.equals(Y)===!1)t.clearColor(gt,vt,wt,lt),rt.copy(Y)},reset:function(){R=!1,et=null,rt.set(-1,0,0,0)}}}function i(){let R=!1,Y=!1,et=null,rt=null,gt=null;return{setReversed:function(vt){if(Y!==vt){let wt=e.get("EXT_clip_control");if(vt)wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT);else wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT);Y=vt;let lt=gt;gt=null,this.setClear(lt)}},getReversed:function(){return Y},setTest:function(vt){if(vt)ft(t.DEPTH_TEST);else Vt(t.DEPTH_TEST)},setMask:function(vt){if(et!==vt&&!R)t.depthMask(vt),et=vt},setFunc:function(vt){if(Y)vt=Rd[vt];if(rt!==vt){switch(vt){case Qu:t.depthFunc(t.NEVER);break;case td:t.depthFunc(t.ALWAYS);break;case ed:t.depthFunc(t.LESS);break;case Ul:t.depthFunc(t.LEQUAL);break;case nd:t.depthFunc(t.EQUAL);break;case id:t.depthFunc(t.GEQUAL);break;case sd:t.depthFunc(t.GREATER);break;case rd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}rt=vt}},setLocked:function(vt){R=vt},setClear:function(vt){if(gt!==vt){if(gt=vt,Y)vt=1-vt;t.clearDepth(vt)}},reset:function(){R=!1,et=null,rt=null,gt=null,Y=!1}}}function s(){let R=!1,Y=null,et=null,rt=null,gt=null,vt=null,wt=null,lt=null,$t=null;return{setTest:function(It){if(!R)if(It)ft(t.STENCIL_TEST);else Vt(t.STENCIL_TEST)},setMask:function(It){if(Y!==It&&!R)t.stencilMask(It),Y=It},setFunc:function(It,_t,ne){if(et!==It||rt!==_t||gt!==ne)t.stencilFunc(It,_t,ne),et=It,rt=_t,gt=ne},setOp:function(It,_t,ne){if(vt!==It||wt!==_t||lt!==ne)t.stencilOp(It,_t,ne),vt=It,wt=_t,lt=ne},setLocked:function(It){R=It},setClear:function(It){if($t!==It)t.clearStencil(It),$t=It},reset:function(){R=!1,Y=null,et=null,rt=null,gt=null,vt=null,wt=null,lt=null,$t=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},g=new WeakMap,_=[],b=null,p=!1,m=null,S=null,A=null,w=null,E=null,T=null,f=null,y=new jt(0,0,0),C=0,L=!1,I=null,k=null,U=null,O=null,G=null,Z=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,tt=0,W=t.getParameter(t.VERSION);if(W.indexOf("WebGL")!==-1)tt=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=tt>=1;else if(W.indexOf("OpenGL ES")!==-1)tt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=tt>=2;let K=null,Tt={},St=t.getParameter(t.SCISSOR_BOX),j=t.getParameter(t.VIEWPORT),st=new Ce().fromArray(St),Et=new Ce().fromArray(j);function it(R,Y,et,rt){let gt=new Uint8Array(4),vt=t.createTexture();t.bindTexture(R,vt),t.texParameteri(R,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(R,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let wt=0;wt<et;wt++)if(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)t.texImage3D(Y,0,t.RGBA,1,1,rt,0,t.RGBA,t.UNSIGNED_BYTE,gt);else t.texImage2D(Y+wt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,gt);return vt}let ot={};ot[t.TEXTURE_2D]=it(t.TEXTURE_2D,t.TEXTURE_2D,1),ot[t.TEXTURE_CUBE_MAP]=it(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[t.TEXTURE_2D_ARRAY]=it(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ot[t.TEXTURE_3D]=it(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(t.DEPTH_TEST),o.setFunc(Ul),Me(!1),We(Il),ft(t.CULL_FACE),Be(gs);function ft(R){if(h[R]!==!0)t.enable(R),h[R]=!0}function Vt(R){if(h[R]!==!1)t.disable(R),h[R]=!1}function Dt(R,Y){if(R===t.FRAMEBUFFER){if(u[t.DRAW_FRAMEBUFFER]===Y&&u[t.READ_FRAMEBUFFER]===Y)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,Y),u[t.DRAW_FRAMEBUFFER]=Y,u[t.READ_FRAMEBUFFER]=Y,!0}if(u[R]===Y)return!1;return t.bindFramebuffer(R,Y),u[R]=Y,!0}function Nt(R){if(R===t.FRAMEBUFFER)R=t.DRAW_FRAMEBUFFER;return u[R]||null}function Yt(R,Y){let et=_,rt=!1;if(R){if(et=g.get(Y),et===void 0)et=[],g.set(Y,et);let gt=R.textures;if(et.length!==gt.length||et[0]!==t.COLOR_ATTACHMENT0){for(let vt=0,wt=gt.length;vt<wt;vt++)et[vt]=t.COLOR_ATTACHMENT0+vt;et.length=gt.length,rt=!0}}else if(et[0]!==t.BACK)et[0]=t.BACK,rt=!0;if(rt)t.drawBuffers(et)}function ee(R){if(b!==R)return t.useProgram(R),b=R,!0;return!1}let ae={[rr]:t.FUNC_ADD,[Nu]:t.FUNC_SUBTRACT,[Uu]:t.FUNC_REVERSE_SUBTRACT};ae[Fu]=t.MIN,ae[Ou]=t.MAX;let ye={[Bu]:t.ZERO,[ku]:t.ONE,[zu]:t.SRC_COLOR,[Hu]:t.SRC_ALPHA,[Zu]:t.SRC_ALPHA_SATURATE,[qu]:t.DST_COLOR,[Wu]:t.DST_ALPHA,[Gu]:t.ONE_MINUS_SRC_COLOR,[Vu]:t.ONE_MINUS_SRC_ALPHA,[Yu]:t.ONE_MINUS_DST_COLOR,[Xu]:t.ONE_MINUS_DST_ALPHA,[$u]:t.CONSTANT_COLOR,[Ju]:t.ONE_MINUS_CONSTANT_COLOR,[Ku]:t.CONSTANT_ALPHA,[ju]:t.ONE_MINUS_CONSTANT_ALPHA};function Be(R,Y,et,rt,gt,vt,wt,lt,$t,It){if(R===gs){if(p===!0)Vt(t.BLEND),p=!1;return}if(p===!1)ft(t.BLEND),p=!0;if(R!==Lu){if(R!==m||It!==L){if(S!==rr||E!==rr)t.blendEquation(t.FUNC_ADD),S=rr,E=rr;if(It)switch(R){case Or:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Dl:t.blendFunc(t.ONE,t.ONE);break;case Ll:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Nl:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:kt("WebGLState: Invalid blending: ",R);break}else switch(R){case Or:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Dl:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Ll:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",R);break}A=null,w=null,T=null,f=null,y.set(0,0,0),C=0,m=R,L=It}return}if(gt=gt||Y,vt=vt||et,wt=wt||rt,Y!==S||gt!==E)t.blendEquationSeparate(ae[Y],ae[gt]),S=Y,E=gt;if(et!==A||rt!==w||vt!==T||wt!==f)t.blendFuncSeparate(ye[et],ye[rt],ye[vt],ye[wt]),A=et,w=rt,T=vt,f=wt;if(lt.equals(y)===!1||$t!==C)t.blendColor(lt.r,lt.g,lt.b,$t),y.copy(lt),C=$t;m=R,L=!1}function ze(R,Y){R.side===Kn?Vt(t.CULL_FACE):ft(t.CULL_FACE);let et=R.side===on;if(Y)et=!et;Me(et),R.blending===Or&&R.transparent===!1?Be(gs):Be(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let rt=R.stencilWrite;if(a.setTest(rt),rt)a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);hn(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ft(t.SAMPLE_ALPHA_TO_COVERAGE):Vt(t.SAMPLE_ALPHA_TO_COVERAGE)}function Me(R){if(I!==R){if(R)t.frontFace(t.CW);else t.frontFace(t.CCW);I=R}}function We(R){if(R!==Iu){if(ft(t.CULL_FACE),R!==k)if(R===Il)t.cullFace(t.BACK);else if(R===Du)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Vt(t.CULL_FACE);k=R}function cn(R){if(R!==U){if(F)t.lineWidth(R);U=R}}function hn(R,Y,et){if(R){if(ft(t.POLYGON_OFFSET_FILL),O!==Y||G!==et){if(O=Y,G=et,o.getReversed())Y=-Y,et=-et;t.polygonOffset(Y,et)}}else Vt(t.POLYGON_OFFSET_FILL)}function Wn(R){if(R)ft(t.SCISSOR_TEST);else Vt(t.SCISSOR_TEST)}function N(R){if(R===void 0)R=t.TEXTURE0+Z-1;if(K!==R)t.activeTexture(R),K=R}function Xn(R,Y,et){if(et===void 0)if(K===null)et=t.TEXTURE0+Z-1;else et=K;let rt=Tt[et];if(rt===void 0)rt={type:void 0,texture:void 0},Tt[et]=rt;if(rt.type!==R||rt.texture!==Y){if(K!==et)t.activeTexture(et),K=et;t.bindTexture(R,Y||ot[R]),rt.type=R,rt.texture=Y}}function _e(){let R=Tt[K];if(R!==void 0&&R.type!==void 0)t.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function $e(){try{t.compressedTexImage2D(...arguments)}catch(R){kt("WebGLState:",R)}}function pt(){try{t.compressedTexImage3D(...arguments)}catch(R){kt("WebGLState:",R)}}function we(){try{t.texSubImage2D(...arguments)}catch(R){kt("WebGLState:",R)}}function zt(){try{t.texSubImage3D(...arguments)}catch(R){kt("WebGLState:",R)}}function qt(){try{t.compressedTexSubImage2D(...arguments)}catch(R){kt("WebGLState:",R)}}function Qe(){try{t.compressedTexSubImage3D(...arguments)}catch(R){kt("WebGLState:",R)}}function M(){try{t.texStorage2D(...arguments)}catch(R){kt("WebGLState:",R)}}function x(){try{t.texStorage3D(...arguments)}catch(R){kt("WebGLState:",R)}}function B(){try{t.texImage2D(...arguments)}catch(R){kt("WebGLState:",R)}}function nt(){try{t.texImage3D(...arguments)}catch(R){kt("WebGLState:",R)}}function Q(R){if(d[R]!==void 0)return d[R];else return t.getParameter(R)}function at(R,Y){if(d[R]!==Y)t.pixelStorei(R,Y),d[R]=Y}function ht(R){if(st.equals(R)===!1)t.scissor(R.x,R.y,R.z,R.w),st.copy(R)}function X(R){if(Et.equals(R)===!1)t.viewport(R.x,R.y,R.z,R.w),Et.copy(R)}function J(R,Y){let et=c.get(Y);if(et===void 0)et=new WeakMap,c.set(Y,et);let rt=et.get(R);if(rt===void 0)rt=t.getUniformBlockIndex(Y,R.name),t.uniformBlockBinding(Y,rt,rt),et.set(R,rt)}function ct(R,Y,et){let gt=c.get(Y).get(R);if(l[gt]!==et)t.bindBufferBase(t.UNIFORM_BUFFER,gt,et),l[gt]=et}function Ut(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,Tt={},u={},l={},g=new WeakMap,_=[],b=null,p=!1,m=null,S=null,A=null,w=null,E=null,T=null,f=null,y=new jt(0,0,0),C=0,L=!1,I=null,k=null,U=null,O=null,G=null,st.set(0,0,t.canvas.width,t.canvas.height),Et.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:Vt,bindFramebuffer:Dt,getBoundFramebuffer:Nt,drawBuffers:Yt,useProgram:ee,setBlending:Be,setMaterial:ze,setFlipSided:Me,setCullFace:We,setLineWidth:cn,setPolygonOffset:hn,setScissorTest:Wn,activeTexture:N,bindTexture:Xn,unbindTexture:_e,compressedTexImage2D:$e,compressedTexImage3D:pt,texImage2D:B,texImage3D:nt,pixelStorei:at,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:ct,texStorage2D:M,texStorage3D:x,texSubImage2D:we,texSubImage3D:zt,compressedTexSubImage2D:qt,compressedTexSubImage3D:Qe,scissor:ht,viewport:X,reset:Ut}}function fv(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,d=new Set,u,g=new WeakMap,_=new Set,b=new FinalizationRegistry((M)=>_.delete(M)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(M){}function m(M,x){return p?new OffscreenCanvas(M,x):Ur("canvas")}function S(M,x,B){let nt=1,Q=Qe(M);if(Q.width>B||Q.height>B)nt=B/Math.max(Q.width,Q.height);if(nt<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let at=Math.floor(nt*Q.width),ht=Math.floor(nt*Q.height);if(u===void 0)u=m(at,ht);let X=x?m(at,ht):u;return X.width=at,X.height=ht,X.getContext("2d").drawImage(M,0,0,at,ht),Bt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ht+")."),X}else{if("data"in M)Bt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+").");return M}return M}function A(M){if(M.type===fi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return M.generateMipmaps}function w(M){t.generateMipmap(M)}function E(M){if(M.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(M.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function T(M,x,B,nt,Q,at=!1){if(M!==null){if(t[M]!==void 0)return t[M];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let ht;if(nt){if(ht=e.get("EXT_texture_norm16"),!ht)Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let X=x;if(x===t.RED){if(B===t.FLOAT)X=t.R32F;if(B===t.HALF_FLOAT)X=t.R16F;if(B===t.UNSIGNED_BYTE)X=t.R8;if(B===t.UNSIGNED_SHORT&&ht)X=ht.R16_EXT;if(B===t.SHORT&&ht)X=ht.R16_SNORM_EXT}if(x===t.RED_INTEGER){if(B===t.UNSIGNED_BYTE)X=t.R8UI;if(B===t.UNSIGNED_SHORT)X=t.R16UI;if(B===t.UNSIGNED_INT)X=t.R32UI;if(B===t.BYTE)X=t.R8I;if(B===t.SHORT)X=t.R16I;if(B===t.INT)X=t.R32I}if(x===t.RG){if(B===t.FLOAT)X=t.RG32F;if(B===t.HALF_FLOAT)X=t.RG16F;if(B===t.UNSIGNED_BYTE)X=t.RG8;if(B===t.UNSIGNED_SHORT&&ht)X=ht.RG16_EXT;if(B===t.SHORT&&ht)X=ht.RG16_SNORM_EXT}if(x===t.RG_INTEGER){if(B===t.UNSIGNED_BYTE)X=t.RG8UI;if(B===t.UNSIGNED_SHORT)X=t.RG16UI;if(B===t.UNSIGNED_INT)X=t.RG32UI;if(B===t.BYTE)X=t.RG8I;if(B===t.SHORT)X=t.RG16I;if(B===t.INT)X=t.RG32I}if(x===t.RGB_INTEGER){if(B===t.UNSIGNED_BYTE)X=t.RGB8UI;if(B===t.UNSIGNED_SHORT)X=t.RGB16UI;if(B===t.UNSIGNED_INT)X=t.RGB32UI;if(B===t.BYTE)X=t.RGB8I;if(B===t.SHORT)X=t.RGB16I;if(B===t.INT)X=t.RGB32I}if(x===t.RGBA_INTEGER){if(B===t.UNSIGNED_BYTE)X=t.RGBA8UI;if(B===t.UNSIGNED_SHORT)X=t.RGBA16UI;if(B===t.UNSIGNED_INT)X=t.RGBA32UI;if(B===t.BYTE)X=t.RGBA8I;if(B===t.SHORT)X=t.RGBA16I;if(B===t.INT)X=t.RGBA32I}if(x===t.RGB){if(B===t.UNSIGNED_SHORT&&ht)X=ht.RGB16_EXT;if(B===t.SHORT&&ht)X=ht.RGB16_SNORM_EXT;if(B===t.UNSIGNED_INT_5_9_9_9_REV)X=t.RGB9_E5;if(B===t.UNSIGNED_INT_10F_11F_11F_REV)X=t.R11F_G11F_B10F}if(x===t.RGBA){let J=at?Ac:re.getTransfer(Q);if(B===t.FLOAT)X=t.RGBA32F;if(B===t.HALF_FLOAT)X=t.RGBA16F;if(B===t.UNSIGNED_BYTE)X=J===Se?t.SRGB8_ALPHA8:t.RGBA8;if(B===t.UNSIGNED_SHORT&&ht)X=ht.RGBA16_EXT;if(B===t.SHORT&&ht)X=ht.RGBA16_SNORM_EXT;if(B===t.UNSIGNED_SHORT_4_4_4_4)X=t.RGBA4;if(B===t.UNSIGNED_SHORT_5_5_5_1)X=t.RGB5_A1}if(X===t.R16F||X===t.R32F||X===t.RG16F||X===t.RG32F||X===t.RGBA16F||X===t.RGBA32F)e.get("EXT_color_buffer_float");return X}function f(M,x){let B;if(M){if(x===null||x===Ji||x===xs)B=t.DEPTH24_STENCIL8;else if(x===fi)B=t.DEPTH32F_STENCIL8;else if(x===Gr)B=t.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(x===null||x===Ji||x===xs)B=t.DEPTH_COMPONENT24;else if(x===fi)B=t.DEPTH_COMPONENT32F;else if(x===Gr)B=t.DEPTH_COMPONENT16;return B}function y(M,x){if(A(M)===!0||M.isFramebufferTexture&&M.minFilter!==wn&&M.minFilter!==Nn)return Math.log2(Math.max(x.width,x.height))+1;else if(M.mipmaps.length>0)return M.mipmaps.length;else if(M.isCompressedTexture&&Array.isArray(M.image))return x.mipmaps.length;else return 1}function C(M){let x=new WeakRef(M);i.get(M).__ref=x,_.add(x),b.register(M,x,x)}function L(M){let x=i.get(M).__ref;if(x===void 0)return;_.delete(x),b.unregister(x)}function I(M){U(M.target)}function k(M){O(M.target)}function U(M){if(M.removeEventListener("dispose",I),L(M),Z(M),M.isVideoTexture)h.delete(M);if(M.isHTMLTexture)d.delete(M)}function O(M){M.removeEventListener("dispose",k),L(M),tt(M)}function G(){for(let M of _){let x=M.deref();if(x===void 0)continue;if(x.isRenderTarget===!0)O(x);else U(x)}_.clear(),d.clear()}function Z(M){let x=i.get(M);if(x.__webglInit===void 0)return;let B=M.source,nt=g.get(B);if(nt){let Q=nt[x.__cacheKey];if(Q.usedTimes--,Q.usedTimes===0)F(M);if(Object.keys(nt).length===0)g.delete(B)}i.remove(M)}function F(M){let x=i.get(M);t.deleteTexture(x.__webglTexture);let B=M.source,nt=g.get(B);delete nt[x.__cacheKey],o.memory.textures--}function tt(M){let x=i.get(M);if(x.__depthDisposeCallback)x.__depthDisposeCallback();let B=M.depthTexture;if(B&&B.renderTarget===M)U(B);if(M.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let at=0;at<x.__webglFramebuffer[Q].length;at++)t.deleteFramebuffer(x.__webglFramebuffer[Q][at]);else t.deleteFramebuffer(x.__webglFramebuffer[Q]);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)t.deleteFramebuffer(x.__webglFramebuffer[Q]);else t.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer)t.deleteRenderbuffer(x.__webglDepthbuffer);if(x.__webglMultisampledFramebuffer)t.deleteFramebuffer(x.__webglMultisampledFramebuffer);if(x.__webglColorRenderbuffer){for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)if(x.__webglColorRenderbuffer[Q])t.deleteRenderbuffer(x.__webglColorRenderbuffer[Q])}if(x.__webglDepthRenderbuffer)t.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let nt=M.textures;for(let Q=0,at=nt.length;Q<at;Q++){let ht=i.get(nt[Q]);if(ht.__webglTexture)t.deleteTexture(ht.__webglTexture),o.memory.textures--;i.remove(nt[Q])}i.remove(M)}let W=0;function K(){W=0}function Tt(){return W}function St(M){W=M}function j(){let M=W;if(M>=s.maxTextures)Bt("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures);return W+=1,M}function st(M){let x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.mipmapsAutoUpdate),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function Et(M,x){let B=i.get(M);if(M.isVideoTexture)zt(M);if(M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&B.__version!==M.version){let nt=M.image;if(nt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(B,M,x);return}}else if(M.isExternalTexture)B.__webglTexture=M.sourceTexture?M.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+x)}function it(M,x){let B=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&B.__version!==M.version){Be(B,M,x);return}else if(M.isExternalTexture)B.__webglTexture=M.sourceTexture?M.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+x)}function ot(M,x){let B=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&B.__version!==M.version){Be(B,M,x);return}n.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+x)}function ft(M,x){let B=i.get(M);if(M.version>0&&B.__version!==M.version){ze(B,M,x);return}n.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+x)}let Vt={[cd]:t.REPEAT,[Xo]:t.CLAMP_TO_EDGE,[hd]:t.MIRRORED_REPEAT},Dt={[wn]:t.NEAREST,[qo]:t.NEAREST_MIPMAP_NEAREST,[Hl]:t.NEAREST_MIPMAP_LINEAR,[Nn]:t.LINEAR,[ud]:t.LINEAR_MIPMAP_NEAREST,[or]:t.LINEAR_MIPMAP_LINEAR},Nt={[yd]:t.NEVER,[Pc]:t.ALWAYS,[bd]:t.LESS,[Rc]:t.LEQUAL,[Sd]:t.EQUAL,[Cc]:t.GEQUAL,[Md]:t.GREATER,[wd]:t.NOTEQUAL};function Yt(M,x){let{magFilter:B,minFilter:nt}=x;if(x.type===fi&&x.format!==vs&&x.format!==Ui&&e.has("OES_texture_float_linear")===!1){if(B!==wn||nt!==wn&&nt!==qo)ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");B=wn,nt=nt!==wn&&nt!==Nn&&x.mipmaps.length>0?qo:wn}if(t.texParameteri(M,t.TEXTURE_WRAP_S,Vt[x.wrapS]),t.texParameteri(M,t.TEXTURE_WRAP_T,Vt[x.wrapT]),M===t.TEXTURE_3D||M===t.TEXTURE_2D_ARRAY)t.texParameteri(M,t.TEXTURE_WRAP_R,Vt[x.wrapR]);if(t.texParameteri(M,t.TEXTURE_MAG_FILTER,Dt[B]),t.texParameteri(M,t.TEXTURE_MIN_FILTER,Dt[nt]),x.compareFunction)t.texParameteri(M,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(M,t.TEXTURE_COMPARE_FUNC,Nt[x.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===wn)return;if(x.minFilter!==Hl&&x.minFilter!==or)return;if(x.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(M,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ee(M,x){let B=!1;if(M.__webglInit===void 0)M.__webglInit=!0,x.addEventListener("dispose",I),C(x);let nt=x.source,Q=g.get(nt);if(Q===void 0)Q={},g.set(nt,Q);let at=st(x);if(at!==M.__cacheKey){if(Q[at]===void 0)Q[at]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,B=!0;Q[at].usedTimes++;let ht=Q[M.__cacheKey];if(ht!==void 0){if(Q[M.__cacheKey].usedTimes--,ht.usedTimes===0)F(x)}M.__cacheKey=at,M.__webglTexture=Q[at].texture}return B}function ae(M,x,B){return Math.floor(Math.floor(M/B)/x)}function ye(M,x,B,nt){let at=M.updateRanges;if(at.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,x.width,x.height,B,nt,x.data);else{at.sort((Ut,R)=>Ut.start-R.start);let ht=0;for(let Ut=1;Ut<at.length;Ut++){let R=at[ht],Y=at[Ut],et=R.start+R.count,rt=ae(Y.start,x.width,4),gt=ae(R.start,x.width,4);if(Y.start<=et+1&&rt===gt&&ae(Y.start+Y.count-1,x.width,4)===rt)R.count=Math.max(R.count,Y.start+Y.count-R.start);else++ht,at[ht]=Y}at.length=ht+1;let X=n.getParameter(t.UNPACK_ROW_LENGTH),J=n.getParameter(t.UNPACK_SKIP_PIXELS),ct=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,x.width);for(let Ut=0,R=at.length;Ut<R;Ut++){let Y=at[Ut],et=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),gt=et%x.width,vt=Math.floor(et/x.width),wt=rt,lt=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,gt),n.pixelStorei(t.UNPACK_SKIP_ROWS,vt),n.texSubImage2D(t.TEXTURE_2D,0,gt,vt,wt,1,B,nt,x.data)}M.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,X),n.pixelStorei(t.UNPACK_SKIP_PIXELS,J),n.pixelStorei(t.UNPACK_SKIP_ROWS,ct)}}function Be(M,x,B){let nt=t.TEXTURE_2D;if(x.isDataArrayTexture||x.isCompressedArrayTexture)nt=t.TEXTURE_2D_ARRAY;if(x.isData3DTexture)nt=t.TEXTURE_3D;let Q=ee(M,x),at=x.source;n.bindTexture(nt,M.__webglTexture,t.TEXTURE0+B);let ht=i.get(at);if(at.version!==ht.__version||Q===!0){if(n.activeTexture(t.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let lt=re.getPrimaries(re.workingColorSpace),$t=x.colorSpace===bs?null:re.getPrimaries(x.colorSpace),It=x.colorSpace===bs||lt===$t?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment);let J=S(x.image,!1,s.maxTextureSize);J=qt(x,J);let ct=r.convert(x.format,x.colorSpace),Ut=r.convert(x.type),R=T(x.internalFormat,ct,Ut,x.normalized,x.colorSpace,x.isVideoTexture);Yt(nt,x);let Y,et=x.mipmaps,rt=x.isVideoTexture!==!0,gt=ht.__version===void 0||Q===!0,vt=at.dataReady,wt=y(x,J);if(x.isDepthTexture){if(R=f(x.format===Ui,x.type),gt)if(rt)n.texStorage2D(t.TEXTURE_2D,1,R,J.width,J.height);else n.texImage2D(t.TEXTURE_2D,0,R,J.width,J.height,0,ct,Ut,null)}else if(x.isDataTexture)if(et.length>0){if(rt&&gt)n.texStorage2D(t.TEXTURE_2D,wt,R,et[0].width,et[0].height);for(let lt=0,$t=et.length;lt<$t;lt++)if(Y=et[lt],rt){if(vt)n.texSubImage2D(t.TEXTURE_2D,lt,0,0,Y.width,Y.height,ct,Ut,Y.data)}else n.texImage2D(t.TEXTURE_2D,lt,R,Y.width,Y.height,0,ct,Ut,Y.data);x.generateMipmaps=!1}else if(rt){if(gt)n.texStorage2D(t.TEXTURE_2D,wt,R,J.width,J.height);if(vt)ye(x,J,ct,Ut)}else n.texImage2D(t.TEXTURE_2D,0,R,J.width,J.height,0,ct,Ut,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){if(rt&&gt)n.texStorage3D(t.TEXTURE_2D_ARRAY,wt,R,et[0].width,et[0].height,J.depth);for(let lt=0,$t=et.length;lt<$t;lt++)if(Y=et[lt],x.format!==Ni)if(ct!==null)if(rt){if(vt)if(x.layerUpdates.size>0){let It=uh(Y.width,Y.height,x.format,x.type);for(let _t of x.layerUpdates){let ne=Y.data.subarray(_t*It/Y.data.BYTES_PER_ELEMENT,(_t+1)*It/Y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,lt,0,0,_t,Y.width,Y.height,1,ct,ne)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,lt,0,0,0,Y.width,Y.height,J.depth,ct,Y.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,lt,R,Y.width,Y.height,J.depth,0,Y.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(rt){if(vt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,lt,0,0,0,Y.width,Y.height,J.depth,ct,Ut,Y.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,lt,R,Y.width,Y.height,J.depth,0,ct,Ut,Y.data);if(x.layerUpdates.size>0)x.clearLayerUpdates()}else{if(rt&&gt)n.texStorage2D(t.TEXTURE_2D,wt,R,et[0].width,et[0].height);for(let lt=0,$t=et.length;lt<$t;lt++)if(Y=et[lt],x.format!==Ni)if(ct!==null)if(rt){if(vt)n.compressedTexSubImage2D(t.TEXTURE_2D,lt,0,0,Y.width,Y.height,ct,Y.data)}else n.compressedTexImage2D(t.TEXTURE_2D,lt,R,Y.width,Y.height,0,Y.data);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(rt){if(vt)n.texSubImage2D(t.TEXTURE_2D,lt,0,0,Y.width,Y.height,ct,Ut,Y.data)}else n.texImage2D(t.TEXTURE_2D,lt,R,Y.width,Y.height,0,ct,Ut,Y.data)}else if(x.isDataArrayTexture)if(rt){if(gt)n.texStorage3D(t.TEXTURE_2D_ARRAY,wt,R,J.width,J.height,J.depth);if(vt)if(x.layerUpdates.size>0){let lt=uh(J.width,J.height,x.format,x.type);for(let $t of x.layerUpdates){let It=J.data.subarray($t*lt/J.data.BYTES_PER_ELEMENT,($t+1)*lt/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,$t,J.width,J.height,1,ct,Ut,It)}x.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,Ut,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,R,J.width,J.height,J.depth,0,ct,Ut,J.data);else if(x.isData3DTexture)if(rt){if(gt)n.texStorage3D(t.TEXTURE_3D,wt,R,J.width,J.height,J.depth);if(vt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,Ut,J.data)}else n.texImage3D(t.TEXTURE_3D,0,R,J.width,J.height,J.depth,0,ct,Ut,J.data);else if(x.isFramebufferTexture){if(gt)if(rt)n.texStorage2D(t.TEXTURE_2D,wt,R,J.width,J.height);else{let lt=J.width,$t=J.height;for(let It=0;It<wt;It++)n.texImage2D(t.TEXTURE_2D,It,R,lt,$t,0,ct,Ut,null),lt>>=1,$t>>=1}}else if(x.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let lt=t.canvas;if(lt.getAttribute("content")!=="drawable")lt.setAttribute("content","drawable");if(!J.hasAttribute("drawable"))J.setAttribute("drawable","");if(J.parentNode!==lt){lt.appendChild(J),d.add(x),lt.onpaint=(ne)=>{let Ge=ne.changedElements;for(let In of d)if(Ge.includes(In.image))In.needsUpdate=!0},lt.requestPaint();return}let $t;try{$t=lt.getElementImageDefaultSize(J)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;lt.requestPaint();return}let It=Math.ceil($t.width),_t=Math.ceil($t.height);if(It===0||_t===0)return;if(gt||M.__width!==It||M.__height!==_t)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,It,_t,0,t.RGBA,t.UNSIGNED_BYTE,null),M.__width=It,M.__height=_t;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,J,{width:It,height:_t}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(et.length>0){if(rt&&gt){let lt=Qe(et[0]);n.texStorage2D(t.TEXTURE_2D,wt,R,lt.width,lt.height)}for(let lt=0,$t=et.length;lt<$t;lt++)if(Y=et[lt],rt){if(vt)n.texSubImage2D(t.TEXTURE_2D,lt,0,0,ct,Ut,Y)}else n.texImage2D(t.TEXTURE_2D,lt,R,ct,Ut,Y);x.generateMipmaps=!1}else if(rt){if(gt){let lt=Qe(J);n.texStorage2D(t.TEXTURE_2D,wt,R,lt.width,lt.height)}if(vt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,ct,Ut,J)}else n.texImage2D(t.TEXTURE_2D,0,R,ct,Ut,J);if(A(x)&&x.mipmapsAutoUpdate===!0)w(nt);if(ht.__version=at.version,x.onUpdate)x.onUpdate(x)}M.__version=x.version}function ze(M,x,B){if(x.image.length!==6)return;let nt=ee(M,x),Q=x.source;n.bindTexture(t.TEXTURE_CUBE_MAP,M.__webglTexture,t.TEXTURE0+B);let at=i.get(Q);if(Q.version!==at.__version||nt===!0){n.activeTexture(t.TEXTURE0+B);let ht=re.getPrimaries(re.workingColorSpace),X=x.colorSpace===bs?null:re.getPrimaries(x.colorSpace),J=x.colorSpace===bs||ht===X?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ct=x.isCompressedTexture||x.image[0].isCompressedTexture,Ut=x.image[0]&&x.image[0].isDataTexture,R=[];for(let _t=0;_t<6;_t++){if(!ct&&!Ut)R[_t]=S(x.image[_t],!0,s.maxCubemapSize);else R[_t]=Ut?x.image[_t].image:x.image[_t];R[_t]=qt(x,R[_t])}let Y=R[0],et=r.convert(x.format,x.colorSpace),rt=r.convert(x.type),gt=T(x.internalFormat,et,rt,x.normalized,x.colorSpace),vt=x.isVideoTexture!==!0,wt=at.__version===void 0||nt===!0,lt=Q.dataReady,$t=y(x,Y);Yt(t.TEXTURE_CUBE_MAP,x);let It;if(x.isDepthTexture){if(gt=f(x.format===Ui,x.type),wt)if(vt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,gt,Y.width,Y.height);else for(let _t=0;_t<6;_t++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,Y.width,Y.height,0,et,rt,null)}else if(ct){if(vt&&wt)n.texStorage2D(t.TEXTURE_CUBE_MAP,$t,gt,Y.width,Y.height);for(let _t=0;_t<6;_t++){It=R[_t].mipmaps;for(let ne=0;ne<It.length;ne++){let Ge=It[ne];if(x.format!==Ni)if(et!==null)if(vt){if(lt)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne,0,0,Ge.width,Ge.height,et,Ge.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne,gt,Ge.width,Ge.height,0,Ge.data);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(vt){if(lt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne,0,0,Ge.width,Ge.height,et,rt,Ge.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne,gt,Ge.width,Ge.height,0,et,rt,Ge.data)}}}else{if(It=x.mipmaps,vt&&wt){if(It.length>0)$t++;let _t=Qe(R[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,$t,gt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Ut){if(vt){if(lt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,R[_t].width,R[_t].height,et,rt,R[_t].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,R[_t].width,R[_t].height,0,et,rt,R[_t].data);for(let ne=0;ne<It.length;ne++){let In=It[ne].image[_t].image;if(vt){if(lt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne+1,0,0,In.width,In.height,et,rt,In.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne+1,gt,In.width,In.height,0,et,rt,In.data)}}else{if(vt){if(lt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,et,rt,R[_t])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,et,rt,R[_t]);for(let ne=0;ne<It.length;ne++){let Ge=It[ne];if(vt){if(lt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne+1,0,0,et,rt,Ge.image[_t])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne+1,gt,et,rt,Ge.image[_t])}}}if(A(x)&&x.mipmapsAutoUpdate===!0)w(t.TEXTURE_CUBE_MAP);if(at.__version=Q.version,x.onUpdate)x.onUpdate(x)}M.__version=x.version}function Me(M,x,B,nt,Q,at){let ht=r.convert(B.format,B.colorSpace),X=r.convert(B.type),J=T(B.internalFormat,ht,X,B.normalized,B.colorSpace),ct=i.get(x),Ut=i.get(B);if(Ut.__renderTarget=x,!ct.__hasExternalTextures){let R=Math.max(1,x.width>>at),Y=Math.max(1,x.height>>at);if(Q===t.TEXTURE_3D||Q===t.TEXTURE_2D_ARRAY)n.texImage3D(Q,at,J,R,Y,x.depth,0,ht,X,null);else n.texImage2D(Q,at,J,R,Y,0,ht,X,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,M),we(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,nt,Q,Ut.__webglTexture,0,pt(x));else if(Q===t.TEXTURE_2D||Q>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,nt,Q,Ut.__webglTexture,at);n.bindFramebuffer(t.FRAMEBUFFER,null)}function We(M,x,B){if(t.bindRenderbuffer(t.RENDERBUFFER,M),x.depthBuffer){let nt=x.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,at=f(x.stencilBuffer,Q),ht=x.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(we(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pt(x),at,x.width,x.height);else if(B)t.renderbufferStorageMultisample(t.RENDERBUFFER,pt(x),at,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,at,x.width,x.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,ht,t.RENDERBUFFER,M)}else{let nt=x.textures;for(let Q=0;Q<nt.length;Q++){let at=nt[Q],ht=r.convert(at.format,at.colorSpace),X=r.convert(at.type),J=T(at.internalFormat,ht,X,at.normalized,at.colorSpace);if(we(x))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pt(x),J,x.width,x.height);else if(B)t.renderbufferStorageMultisample(t.RENDERBUFFER,pt(x),J,x.width,x.height);else t.renderbufferStorage(t.RENDERBUFFER,J,x.width,x.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function cn(M,x,B){let nt=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(x.depthTexture);Q.__renderTarget=x;let at=nt?x.depthTexture.image[0]:x.depthTexture.image;if(!Q.__webglTexture||at.width!==x.width||at.height!==x.height)at.width=x.width,at.height=x.height,x.depthTexture.needsUpdate=!0;if(nt)ft(x.depthTexture,0);else Et(x.depthTexture,0);let ht=Q.__webglTexture,X=pt(x),J=nt?t.TEXTURE_CUBE_MAP_POSITIVE_X+B:t.TEXTURE_2D,ct=x.depthTexture.format===Ui?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(x.depthTexture.format===vs)if(we(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ct,J,ht,0,X);else t.framebufferTexture2D(t.FRAMEBUFFER,ct,J,ht,0);else if(x.depthTexture.format===Ui)if(we(x))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ct,J,ht,0,X);else t.framebufferTexture2D(t.FRAMEBUFFER,ct,J,ht,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(M){let x=i.get(M),B=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){let nt=M.depthTexture;if(x.__depthDisposeCallback)x.__depthDisposeCallback();if(nt){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=nt}if(M.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let nt=0;nt<6;nt++)cn(x.__webglFramebuffer[nt],M,nt);else if(M.texture.mipmaps.length>0)cn(x.__webglFramebuffer[0],M,0);else cn(x.__webglFramebuffer,M,0);else if(B){x.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[nt]),x.__webglDepthbuffer[nt]===void 0)x.__webglDepthbuffer[nt]=t.createRenderbuffer(),We(x.__webglDepthbuffer[nt],M,!1);else{let Q=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer[nt];t.bindRenderbuffer(t.RENDERBUFFER,at),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,at)}}else{if(M.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer);if(x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=t.createRenderbuffer(),We(x.__webglDepthbuffer,M,!1);else{let Q=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,at),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,at)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Wn(M,x,B){let nt=i.get(M);if(x!==void 0)Me(nt.__webglFramebuffer,M,M.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(B!==void 0)hn(M)}function N(M){let x=M.texture,B=i.get(M),nt=i.get(x);M.addEventListener("dispose",k),C(M);let Q=M.textures,at=M.isWebGLCubeRenderTarget===!0,ht=Q.length>1;if(!ht){if(nt.__webglTexture===void 0)nt.__webglTexture=t.createTexture();nt.__version=x.version,o.memory.textures++}if(at){B.__webglFramebuffer=[];for(let X=0;X<6;X++)if(x.mipmaps.length>0){B.__webglFramebuffer[X]=[];for(let J=0;J<x.mipmaps.length;J++)B.__webglFramebuffer[X][J]=t.createFramebuffer()}else B.__webglFramebuffer[X]=t.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let X=0;X<x.mipmaps.length;X++)B.__webglFramebuffer[X]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(ht)for(let X=0,J=Q.length;X<J;X++){let ct=i.get(Q[X]);if(ct.__webglTexture===void 0)ct.__webglTexture=t.createTexture(),o.memory.textures++}if(M.samples>0&&we(M)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let X=0;X<Q.length;X++){let J=Q[X];B.__webglColorRenderbuffer[X]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[X]);let ct=r.convert(J.format,J.colorSpace),Ut=r.convert(J.type),R=T(J.internalFormat,ct,Ut,J.normalized,J.colorSpace,M.isXRRenderTarget===!0),Y=pt(M);t.renderbufferStorageMultisample(t.RENDERBUFFER,Y,R,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+X,t.RENDERBUFFER,B.__webglColorRenderbuffer[X])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),M.depthBuffer)B.__webglDepthRenderbuffer=t.createRenderbuffer(),We(B.__webglDepthRenderbuffer,M,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(at){n.bindTexture(t.TEXTURE_CUBE_MAP,nt.__webglTexture),Yt(t.TEXTURE_CUBE_MAP,x);for(let X=0;X<6;X++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)Me(B.__webglFramebuffer[X][J],M,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,J);else Me(B.__webglFramebuffer[X],M,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);if(A(x))w(t.TEXTURE_CUBE_MAP);else if(x.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}else if(ht){for(let X=0,J=Q.length;X<J;X++){let ct=Q[X],Ut=i.get(ct),R=t.TEXTURE_2D;if(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)R=M.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(R,Ut.__webglTexture),Yt(R,ct),Me(B.__webglFramebuffer,M,ct,t.COLOR_ATTACHMENT0+X,R,0),A(ct))w(R)}n.unbindTexture()}else{let X=t.TEXTURE_2D;if(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)X=M.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(X,nt.__webglTexture),Yt(X,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)Me(B.__webglFramebuffer[J],M,x,t.COLOR_ATTACHMENT0,X,J);else Me(B.__webglFramebuffer,M,x,t.COLOR_ATTACHMENT0,X,0);if(A(x))w(X);else if(x.mipmaps.length>0)t.texParameteri(X,t.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}if(M.depthBuffer)hn(M)}function Xn(M){let x=M.textures;for(let B=0,nt=x.length;B<nt;B++){let Q=x[B];if(A(Q)&&Q.mipmapsAutoUpdate===!0){let at=E(M),ht=i.get(Q).__webglTexture;n.bindTexture(at,ht),w(at),n.unbindTexture()}}}let _e=[];function $e(M){if(M.samples>0){if(we(M)===!1){let{textures:x,width:B,height:nt}=M,Q=t.COLOR_BUFFER_BIT,at=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ht=i.get(M),X=x.length>1;if(X)for(let ct=0;ct<x.length;ct++)n.bindFramebuffer(t.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ht.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ct=0;ct<x.length;ct++){if(M.resolveDepthBuffer){if(M.depthBuffer)Q|=t.DEPTH_BUFFER_BIT;if(M.stencilBuffer&&M.resolveStencilBuffer)Q|=t.STENCIL_BUFFER_BIT}if(X){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ht.__webglColorRenderbuffer[ct]);let Ut=i.get(x[ct]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ut,0)}if(t.blitFramebuffer(0,0,B,nt,0,0,B,nt,Q,t.NEAREST),l===!0){if(_e.length=0,_e.push(t.COLOR_ATTACHMENT0+ct),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1)_e.push(at);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,_e)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),X)for(let ct=0;ct<x.length;ct++){n.bindFramebuffer(t.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.RENDERBUFFER,ht.__webglColorRenderbuffer[ct]);let Ut=i.get(x[ct]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ht.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.TEXTURE_2D,Ut,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let x=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[x])}}}function pt(M){return Math.min(s.maxSamples,M.samples)}function we(M){let x=i.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function zt(M){let x=o.render.frame;if(h.get(M)!==x)h.set(M,x),M.update()}function qt(M,x){let{colorSpace:B,format:nt,type:Q}=M;if(M.isCompressedTexture===!0||M.isVideoTexture===!0)return x;if(B!==Ec&&B!==bs)if(re.getTransfer(B)===Se){if(nt!==Ni||Q!==jn)Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else kt("WebGLTextures: Unsupported texture color space:",B);return x}function Qe(M){if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement)c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height;else if(typeof VideoFrame<"u"&&M instanceof VideoFrame)c.width=M.displayWidth,c.height=M.displayHeight;else c.width=M.width,c.height=M.height;return c}this.allocateTextureUnit=j,this.resetTextureUnits=K,this.getTextureUnits=Tt,this.setTextureUnits=St,this.setTexture2D=Et,this.setTexture2DArray=it,this.setTexture3D=ot,this.setTextureCube=ft,this.rebindTextures=Wn,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Xn,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=we,this.dispose=G}function pv(t,e){function n(i,s=bs){let r,o=re.getTransfer(s);if(i===jn)return t.UNSIGNED_BYTE;if(i===Wl)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Xl)return t.UNSIGNED_SHORT_5_5_5_1;if(i===pd)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===md)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===dd)return t.BYTE;if(i===fd)return t.SHORT;if(i===Gr)return t.UNSIGNED_SHORT;if(i===Vl)return t.INT;if(i===Ji)return t.UNSIGNED_INT;if(i===fi)return t.FLOAT;if(i===pi)return t.HALF_FLOAT;if(i===gd)return t.ALPHA;if(i===_d)return t.RGB;if(i===Ni)return t.RGBA;if(i===vs)return t.DEPTH_COMPONENT;if(i===Ui)return t.DEPTH_STENCIL;if(i===xd)return t.RED;if(i===ql)return t.RED_INTEGER;if(i===ys)return t.RG;if(i===Yl)return t.RG_INTEGER;if(i===Zl)return t.RGBA_INTEGER;if(i===Yo||i===Zo||i===$o||i===Jo)if(o===Se)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===Jl||i===Kl||i===jl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ql||i===tc||i===ec||i===nc||i===ic||i===Ko||i===sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ql||i===tc)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ec)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===nc)return r.COMPRESSED_R11_EAC;if(i===ic)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ko)return r.COMPRESSED_RG11_EAC;if(i===sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===_c||i===xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ac)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_c)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vc||i===yc||i===bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===vc)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sc||i===Mc||i===jo||i===wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===xs)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`;class Mf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Oi({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new On(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wf extends mi{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,d=null,u=null,g=null,_=typeof XRWebGLBinding<"u",b=new Mf,p={},m=e.getContextAttributes(),S=null,A=null,w=[],E=[],T=new Mt,f=null,y=null,C=new rn;C.viewport=new Ce;let L=new rn;L.viewport=new Ce;let I=[C,L],k=new lh,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=w[j];if(st===void 0)st=new Wr,w[j]=st;return st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=w[j];if(st===void 0)st=new Wr,w[j]=st;return st.getGripSpace()},this.getHand=function(j){let st=w[j];if(st===void 0)st=new Wr,w[j]=st;return st.getHandSpace()};function G(j){let st=E.indexOf(j.inputSource);if(st===-1)return;let Et=w[st];if(Et!==void 0)Et.update(j.inputSource,j.frame,l||r),Et.dispatchEvent({type:j.type,data:j.inputSource})}function Z(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",F);for(let j=0;j<w.length;j++){let st=E[j];if(st===null)continue;E[j]=null,w[j].disconnect(st)}U=null,O=null,b.reset();for(let j in p)delete p[j];if(t.setRenderTarget(S),u=null,d=null,h=null,i=null,A=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(f),t.setSize(T.width,T.height,!1),y!==null){let j=y.camera;j.fov=y.fov,j.zoom=y.zoom,j.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){if(s=j,n.isPresenting===!0)Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){if(o=j,n.isPresenting===!0)Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&_)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",F),m.xrCompatible!==!0)await e.makeXRCompatible();if(f=t.getPixelRatio(),t.getSize(T),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),A=new Un(u.framebufferWidth,u.framebufferHeight,{format:Ni,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et=null,it=null,ot=null;if(m.depth)ot=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=m.stencil?Ui:vs,it=m.stencil?xs:Ji;let ft={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(ft),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new Un(d.textureWidth,d.textureHeight,{format:Ni,type:jn,depthTexture:new ji(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),St.setContext(i),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function F(j){for(let st=0;st<j.removed.length;st++){let Et=j.removed[st],it=E.indexOf(Et);if(it>=0)E[it]=null,w[it].disconnect(Et)}for(let st=0;st<j.added.length;st++){let Et=j.added[st],it=E.indexOf(Et);if(it===-1){for(let ft=0;ft<w.length;ft++)if(ft>=E.length){E.push(Et),it=ft;break}else if(E[ft]===null){E[ft]=Et,it=ft;break}if(it===-1)break}let ot=w[it];if(ot)ot.connect(Et)}}function tt(j,st){if(st===null)j.matrixWorld.copy(j.matrix);else j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix);j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let{near:st,far:Et}=j;if(b.texture!==null){if(b.depthNear>0)st=b.depthNear;if(b.depthFar>0)Et=b.depthFar}if(k.near=L.near=C.near=st,k.far=L.far=C.far=Et,U!==k.near||O!==k.far)i.updateRenderState({depthNear:k.near,depthFar:k.far}),U=k.near,O=k.far;k.layers.mask=j.layers.mask|6,C.layers.mask=k.layers.mask&-5,L.layers.mask=k.layers.mask&-3;let it=j.parent,ot=k.cameras;tt(k,it);for(let ft=0;ft<ot.length;ft++)tt(ot[ft],it);if(k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),y===null&&j.isPerspectiveCamera)y={camera:j,fov:j.fov,zoom:j.zoom};W(j,k,it)};function W(j,st,Et){if(Et===null)j.matrix.copy(st.matrixWorld);else j.matrix.copy(Et.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld);if(j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera)j.fov=nr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1}this.getCamera=function(){return k},this.getFoveation=function(){if(d===null&&u===null)return;return a},this.setFoveation=function(j){if(a=j,d!==null)d.fixedFoveation=j;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=j},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(k)},this.getCameraTexture=function(j){return p[j]};let K=null;function Tt(j,st){if(c=st.getViewerPose(l||r),g=st,c!==null){let Et=c.views;if(u!==null)t.setRenderTargetFramebuffer(A,u.framebuffer),t.setRenderTarget(A);let it=!1;if(Et.length!==k.cameras.length)k.cameras.length=0,it=!0;for(let Dt=0;Dt<Et.length;Dt++){let Nt=Et[Dt],Yt=null;if(u!==null)Yt=u.getViewport(Nt);else{let ae=h.getViewSubImage(d,Nt);if(Yt=ae.viewport,Dt===0)t.setRenderTargetTextures(A,ae.colorTexture,ae.depthStencilTexture),t.setRenderTarget(A)}let ee=I[Dt];if(ee===void 0)ee=new rn,ee.layers.enable(Dt),ee.viewport=new Ce,I[Dt]=ee;if(ee.matrix.fromArray(Nt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Nt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Dt===0)k.matrix.copy(ee.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);if(it===!0)k.cameras.push(ee)}let ot=i.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Dt=h.getDepthInformation(Et[0]);if(Dt&&Dt.isValid&&Dt.texture)b.init(Dt,i.renderState)}if(ot&&ot.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let Dt=0;Dt<Et.length;Dt++){let Nt=Et[Dt].camera;if(Nt){let Yt=p[Nt];if(!Yt)Yt=new ha,p[Nt]=Yt;let ee=h.getCameraImage(Nt);Yt.sourceTexture=ee}}}}for(let Et=0;Et<w.length;Et++){let it=E[Et],ot=w[Et];if(it!==null&&ot!==void 0)ot.update(it,st,l||r)}if(K)K(j,st);if(st.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:st});g=null}let St=new af;St.setAnimationLoop(Tt),this.setAnimationLoop=function(j){K=j},this.dispose=function(){}}}var _v=new xe,Tf=new Wt;Tf.set(-1,0,0,0,1,0,0,0,1);function xv(t,e){function n(p,m){if(p.matrixAutoUpdate===!0)p.updateMatrix();m.value.copy(p.matrix)}function i(p,m){if(m.color.getRGB(p.fogColor.value,Zc(t)),m.isFog)p.fogNear.value=m.near,p.fogFar.value=m.far;else if(m.isFogExp2)p.fogDensity.value=m.density}function s(p,m,S,A,w){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(p,m);else if(m.isMeshLambertMaterial){if(r(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(p,m),d(p,m);else if(m.isMeshPhongMaterial){if(r(p,m),h(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(p,m),u(p,m),m.isMeshPhysicalMaterial)g(p,m,w)}else if(m.isMeshMatcapMaterial)r(p,m),_(p,m);else if(m.isMeshDepthMaterial)r(p,m);else if(m.isMeshDistanceMaterial)r(p,m),b(p,m);else if(m.isMeshNormalMaterial)r(p,m);else if(m.isLineBasicMaterial){if(o(p,m),m.isLineDashedMaterial)a(p,m)}else if(m.isPointsMaterial)l(p,m,S,A);else if(m.isSpriteMaterial)c(p,m);else if(m.isShadowMaterial)p.color.value.copy(m.color),p.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(p,m){if(p.opacity.value=m.opacity,m.color)p.diffuse.value.copy(m.color);if(m.emissive)p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.bumpMap){if(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===on)p.bumpScale.value*=-1}if(m.normalMap){if(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===on)p.normalScale.value.negate()}if(m.displacementMap)p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias;if(m.emissiveMap)p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform);if(m.specularMap)p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest;let S=e.get(m),{envMap:A,envMapRotation:w}=S;if(A){if(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(Tf);p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio}if(m.lightMap)p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform);if(m.aoMap)p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform)}function o(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map)p.map.value=m.map,n(m.map,p.mapTransform)}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,A){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=A*0.5,m.map)p.map.value=m.map,n(m.map,p.uvTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function c(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,0.0001)}function d(p,m){if(m.gradientMap)p.gradientMap.value=m.gradientMap}function u(p,m){if(p.metalness.value=m.metalness,m.metalnessMap)p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=m.roughness,m.roughnessMap)p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform);if(m.envMap)p.envMapIntensity.value=m.envMapIntensity}function g(p,m,S){if(p.ior.value=m.ior,m.diffuseRoughness>0){if(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(m.sheen>0){if(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform);if(m.sheenRoughnessMap)p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform);if(m.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on)p.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)p.dispersion.value=m.dispersion;if(m.retroreflectivity>0)p.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform);if(m.iridescenceThicknessMap)p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(m.transmission>0){if(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap)p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=m.thickness,m.thicknessMap)p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap)p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform);if(m.specularIntensityMap)p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform)}function _(p,m){if(m.matcap)p.matcap.value=m.matcap}function b(p,m){let S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vv(t,e,n,i){let s={},r={};function o(S,A){let w=A.program;i.uniformBlockBinding(S,w,s[S.id])}function a(S,A){let w=s[S.id];if(w===void 0)_(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",p);let E=A.program;i.updateUBOMapping(S,E);let T=e.render.frame;if(r[S.id]!==T)c(S),r[S.id]=T}function l(S){let A=t.createBuffer(),{__size:w,usage:E}=S;return t.bindBuffer(t.UNIFORM_BUFFER,A),t.bufferData(t.UNIFORM_BUFFER,w,E),t.bindBuffer(t.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],{uniforms:w,__cache:E}=S;t.bindBuffer(t.UNIFORM_BUFFER,A);for(let T=0,f=w.length;T<f;T++){let y=w[T];if(Array.isArray(y))for(let C=0,L=y.length;C<L;C++)h(y[C],T,C,E);else h(y,T,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(S,A,w,E){if(u(S,A,w,E)===!0){let{__offset:T,value:f}=S;if(Array.isArray(f)){let y=0;for(let C=0;C<f.length;C++){let L=f[C],I=b(L,!0);d(L,S.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,S.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,T,S.__data)}}function d(S,A,w){if(typeof S==="number"||typeof S==="boolean")A[w]=S;else if(S.isMatrix3)A[w]=S.elements[0],A[w+1]=S.elements[1],A[w+2]=S.elements[2],A[w+3]=0,A[w+4]=S.elements[3],A[w+5]=S.elements[4],A[w+6]=S.elements[5],A[w+7]=0,A[w+8]=S.elements[6],A[w+9]=S.elements[7],A[w+10]=S.elements[8],A[w+11]=0;else if(ArrayBuffer.isView(S))A.set(S.subarray(0,A.length-w),w);else S.toArray(A,w)}function u(S,A,w,E){let T=S.value,f=A+"_"+w;if(Array.isArray(T)){if(E[f]===void 0)E[f]=[];let y=E[f],C=!1;for(let L=0;L<T.length;L++)if(g(T[L],y,L)===!0)C=!0;return C}return g(T,E,f)}function g(S,A,w){if(A[w]===void 0){if(typeof S==="number"||typeof S==="boolean")A[w]=S;else if(ArrayBuffer.isView(S))A[w]=S.slice();else A[w]=S.clone();return!0}else{let E=A[w];if(typeof S==="number"||typeof S==="boolean"){if(E!==S)return A[w]=S,!0}else if(ArrayBuffer.isView(S))return!0;else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function _(S){let A=S.uniforms,w=0,E=16;for(let f=0,y=A.length;f<y;f++){let C=Array.isArray(A[f])?A[f]:[A[f]];for(let L=0,I=C.length;L<I;L++){let k=C[L],U=Array.isArray(k.value)?k.value:[k.value],O=Array.isArray(A[f])||Array.isArray(k.value),G=w;for(let F=0,tt=U.length;F<tt;F++){let W=U[F],K=b(W,O),Tt=w%E,St=Tt%K.boundary,j=Tt+St;if(w+=St,j!==0&&E-j<K.storage)w+=E-j;if(F===0)G=w;w+=K.storage}let Z=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Z((w-G)/Float32Array.BYTES_PER_ELEMENT),k.__offset=G}}let T=w%E;if(T>0)w+=E-T;return S.__size=w,S.__cache={},this}function b(S,A){let w={boundary:0,storage:0};if(typeof S==="number"||typeof S==="boolean")w.boundary=4,w.storage=4;else if(S.isVector2)w.boundary=8,w.storage=8;else if(S.isVector3||S.isColor)w.boundary=16,w.storage=12;else if(S.isVector4)w.boundary=16,w.storage=16;else if(S.isMatrix3)w.boundary=16,w.storage=48;else if(S.isMatrix4)w.boundary=16,w.storage=64;else if(S.isTexture)Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(S))w.boundary=16,w.storage=S.byteLength;else Bt("WebGLRenderer: Unsupported uniform value type.",S);if(A===!0)w.boundary=16,w.storage=Math.ceil(w.storage/16)*16;return w}function p(S){let A=S.target;A.removeEventListener("dispose",p),t.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let S in s)t.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:m}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function bv(){if(xi===null)xi=new sa(yv,16,16,ys,pi),xi.name="DFG_LUT",xi.minFilter=Nn,xi.magFilter=Nn,xi.wrapS=Xo,xi.wrapT=Xo,xi.generateMipmaps=!1,xi.needsUpdate=!0;return xi}class gh{constructor(t={}){let{canvas:e=Td(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=jn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let _=u,b=new Set([Zl,Yl,ql]),p=new Set([jn,Ji,Gr,xs,Wl,Xl]),m=new Uint32Array(4),S=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,E=null,T=[],f=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,I=null,k=null,U=null,O=null;this._outputColorSpace=Qo;let G=0,Z=0,F=null,tt=-1,W=null,K=new Ce,Tt=new Ce,St=null,j=new jt(0),st=0,{width:Et,height:it}=e,ot=1,ft=null,Vt=null,Dt=new Ce(0,0,Et,it),Nt=new Ce(0,0,Et,it),Yt=!1,ee=new ms,ae=new oa,ye=!1,Be=!1,ze=new xe,Me=new P,We=new Ce,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},hn=!1;function Wn(){return F===null?ot:1}let N=n;function Xn(v,D){return e.getContext(v,D)}let _e,$e,pt,we,zt,qt,Qe,M,x,B,nt,Q,at,ht,X,J,ct,Ut,R,Y,et,rt,gt;try{let v={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${Pu}`);if(e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",It,!1),N===null){if(N=Xn("webgl2",v),N===null)if(Xn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}vt()}catch(v){throw e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",It,!1),kt("WebGLRenderer: "+v.message),v}function vt(){if(_e=new D_(N),_e.init(),et=new pv(N,_e),$e=new b_(N,_e,t,et),pt=new dv(N,_e),$e.reversedDepthBuffer&&d)pt.buffers.depth.setReversed(!0);k=N.createFramebuffer(),U=N.createFramebuffer(),O=N.createFramebuffer(),we=new U_(N),zt=new jx,qt=new fv(N,_e,pt,zt,$e,et,we),Qe=new I_(C),M=new Nm(N),rt=new v_(N,M),x=new L_(N,M,we,rt),B=new O_(N,x,M,rt,we),Ut=new F_(N,$e,qt),X=new S_(zt),nt=new Kx(C,Qe,_e,$e,rt,X),Q=new xv(C,zt),at=new tv,ht=new ov(_e),ct=new x_(C,Qe,pt,B,g,a),J=new uv(C,B,$e),gt=new vv(N,we,$e,pt),R=new y_(N,_e,we),Y=new N_(N,_e,we),we.programs=nt.programs,C.capabilities=$e,C.extensions=_e,C.properties=zt,C.renderLists=at,C.shadowMap=J,C.state=pt,C.info=we}if(_!==jn)y=new k_(_,e.width,e.height,o,i,s);let wt=new wf(C,N);this.xr=wt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let v=_e.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=_e.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(v){if(v===void 0||v===ot)return;ot=v,this.setSize(Et,it,!1)},this.getSize=function(v){return v.set(Et,it)},this.setSize=function(v,D,V=!0){if(wt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Et=v,it=D,e.width=Math.floor(v*ot),e.height=Math.floor(D*ot),V===!0)e.style.width=v+"px",e.style.height=D+"px";if(y!==null)y.setSize(e.width,e.height);this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(Et*ot,it*ot).floor()},this.setDrawingBufferSize=function(v,D,V){if(Et=v,it=D,ot=V,e.width=Math.floor(v*V),e.height=Math.floor(D*V),y!==null)y.setSize(e.width,e.height);this.setViewport(0,0,v,D)},this.setEffects=function(v){if(_===jn){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let D=0;D<v.length;D++)if(v[D].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(K)},this.getViewport=function(v){return v.copy(Dt)},this.setViewport=function(v,D,V,z){if(v.isVector4)Dt.set(v.x,v.y,v.z,v.w);else Dt.set(v,D,V,z);pt.viewport(K.copy(Dt).multiplyScalar(Wn()).round())},this.getScissor=function(v){return v.copy(Nt)},this.setScissor=function(v,D,V,z){if(v.isVector4)Nt.set(v.x,v.y,v.z,v.w);else Nt.set(v,D,V,z);pt.scissor(Tt.copy(Nt).multiplyScalar(Wn()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(v){pt.setScissorTest(Yt=v)},this.setOpaqueSort=function(v){ft=v},this.setTransparentSort=function(v){Vt=v},this.getClearColor=function(v){return v.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(v=!0,D=!0,V=!0){let z=0;if(v){let H=!1;if(F!==null){let ut=F.texture.format;H=b.has(ut)}if(H){let ut=F.texture.type,At=p.has(ut),dt=ct.getClearColor(),yt=ct.getClearAlpha(),{r:Ft,g:Gt,b:se}=dt;if(At)m[0]=Ft,m[1]=Gt,m[2]=se,m[3]=yt,N.clearBufferuiv(N.COLOR,0,m);else S[0]=Ft,S[1]=Gt,S[2]=se,S[3]=yt,N.clearBufferiv(N.COLOR,0,S)}else z|=N.COLOR_BUFFER_BIT}if(D)z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(V)z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(z!==0)N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),I=v},this.dispose=function(){if(e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",It,!1),y!==null)y.dispose();ct.dispose(),at.dispose(),ht.dispose(),qt.dispose(),zt.dispose(),Qe.dispose(),B.dispose(),x.dispose(),rt.dispose(),gt.dispose(),nt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Hh),wt.removeEventListener("sessionend",Vh),as.stop()};function lt(v){v.preventDefault(),Lc("WebGLRenderer: Context Lost."),L=!0}function $t(){Lc("WebGLRenderer: Context Restored."),L=!1;let v=we.autoReset,D=J.enabled,V=J.autoUpdate,z=J.needsUpdate,H=J.type;vt(),we.autoReset=v,J.enabled=D,J.autoUpdate=V,J.needsUpdate=z,J.type=H}function It(v){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function _t(v){let D=v.target;D.removeEventListener("dispose",_t),ne(D)}function ne(v){Ge(v),zt.remove(v)}function Ge(v){let D=zt.get(v).programs;if(D!==void 0){if(D.forEach(function(V){nt.releaseProgram(V)}),v.isShaderMaterial||v.isNodeMaterial)nt.releaseShaderCache(v)}}this.renderBufferDirect=function(v,D,V,z,H,ut){if(D===null)D=cn;let At=H.isMesh&&H.matrixWorld.determinantAffine()<0,dt=Tp(v,D,V,z,H);pt.setMaterial(z,At);let yt=V.index,Ft=1;if(z.wireframe===!0){if(yt=x.getWireframeAttribute(V),yt===void 0)return;Ft=2}let Gt=V.drawRange,se=V.attributes.position,Ct=Gt.start*Ft,ie=(Gt.start+Gt.count)*Ft;if(ut!==null)Ct=Math.max(Ct,ut.start*Ft),ie=Math.min(ie,(ut.start+ut.count)*Ft);if(yt!==null)Ct=Math.max(Ct,0),ie=Math.min(ie,yt.count);else if(se!==void 0&&se!==null)Ct=Math.max(Ct,0),ie=Math.min(ie,se.count);let Fe=ie-Ct;if(Fe<0||Fe===1/0)return;rt.setup(H,z,dt,V,yt);let Te,be=R;if(yt!==null)Te=M.get(yt),be=Y,be.setIndex(Te);if(H.isMesh)if(z.wireframe===!0)pt.setLineWidth(z.wireframeLinewidth*Wn()),be.setMode(N.LINES);else be.setMode(N.TRIANGLES);else if(H.isLine){let tn=z.linewidth;if(tn===void 0)tn=1;if(pt.setLineWidth(tn*Wn()),H.isLineSegments)be.setMode(N.LINES);else if(H.isLineLoop)be.setMode(N.LINE_LOOP);else be.setMode(N.LINE_STRIP)}else if(H.isPoints)be.setMode(N.POINTS);else if(H.isSprite)be.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(!_e.get("WEBGL_multi_draw")){let{_multiDrawStarts:tn,_multiDrawCounts:Rt,_multiDrawCount:un}=H,ce=yt?M.get(yt).bytesPerElement:1,ls=zt.get(z).currentProgram.getUniforms();for(let en=0;en<un;en++)ls.setValue(N,"_gl_DrawID",en),be.render(tn[en]/ce,Rt[en])}else be.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)be.renderInstances(Ct,Fe,H.count);else if(V.isInstancedBufferGeometry){let tn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Rt=Math.min(V.instanceCount,tn);be.renderInstances(Ct,Fe,Rt)}else be.render(Ct,Fe)};function In(v,D,V,z){if(I!==null&&v.isNodeMaterial)I.setObject(z,v);if(ye===!0)X.setState(v,V,!1);if(v.transparent===!0&&v.side===Kn&&v.forceSinglePass===!1)v.side=on,v.needsUpdate=!0,wr(v,D,z),v.side=sr,v.needsUpdate=!0,wr(v,D,z),v.side=Kn;else wr(v,D,z)}this.compile=function(v,D,V=null){if(V===null)V=v;if(I!==null)I.renderStart(v,D,V);if(E=ht.get(V),E.init(D),f.push(E),V.traverseVisible(function(H){if(H.isLight&&H.layers.test(D.layers)){if(E.pushLight(H),H.castShadow)E.pushShadow(H)}}),v!==V)v.traverseVisible(function(H){if(H.isLight&&H.layers.test(D.layers)){if(E.pushLight(H),H.castShadow)E.pushShadow(H)}});if(E.setupLights(),I!==null)I.updateLights(E.state.lightsArray);if(Be=this.localClippingEnabled,ye=X.init(this.clippingPlanes,Be),ye===!0)X.setGlobalState(this.clippingPlanes,D);if(I!==null)J.render(E.state.shadowsArray,V,D);let z=new Set;if(v.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ut=H.material;if(ut)if(Array.isArray(ut))for(let At=0;At<ut.length;At++){let dt=ut[At];In(dt,V,D,H),z.add(dt)}else In(ut,V,D,H),z.add(ut)}),E=f.pop(),I!==null)I.renderEnd();return z},this.compileAsync=function(v,D,V=null){let z=this.compile(v,D,V);return new Promise((H)=>{function ut(){if(z.forEach(function(At){let yt=zt.get(At).currentProgram;if(yt===void 0||yt.isReady())z.delete(At)}),z.size===0){H(v);return}setTimeout(ut,10)}if(_e.get("KHR_parallel_shader_compile")!==null)ut();else setTimeout(ut,10)})};let sl=null;function Mp(v){if(sl)sl(v)}function Hh(){as.stop()}function Vh(){as.start()}let as=new af;if(as.setAnimationLoop(Mp),typeof self<"u")as.setContext(self);this.setAnimationLoop=function(v){sl=v,wt.setAnimationLoop(v),v===null?as.stop():as.start()},wt.addEventListener("sessionstart",Hh),wt.addEventListener("sessionend",Vh),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(I!==null)I.renderStart(v,D);let V=wt.enabled===!0&&wt.isPresenting===!0,z=y!==null&&(F===null||V)&&y.begin(C,F);if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(wt.enabled===!0&&wt.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(wt.cameraAutoUpdate===!0)wt.updateCamera(D);D=wt.getCamera()}if(v.isScene===!0)v.onBeforeRender(C,v,D,F);if(E=ht.get(v,f.length),E.init(D),E.state.textureUnits=qt.getTextureUnits(),f.push(E),ze.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera)ae.setFromArrayCamera(D);else ee.setFromProjectionMatrix(ze,Dc,D.reversedDepth);if(Be=this.localClippingEnabled,ye=X.init(this.clippingPlanes,Be),w=at.get(v,T.length),w.init(),T.push(w),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let At=C.xr.getDepthSensingMesh();if(At!==null)rl(At,D,-1/0,C.sortObjects)}if(rl(v,D,0,C.sortObjects),w.finish(),I!==null)I.updateLights(E.state.lightsArray);if(C.sortObjects===!0)w.sort(ft,Vt);if(hn=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,hn)ct.addToRenderList(w,v);if(this.info.autoReset===!0)this.info.reset();if(ye===!0)X.beginShadows();let H=E.state.shadowsArray;if(J.render(H,v,D),ye===!0)X.endShadows();if((z&&y.hasRenderPass())===!1){let At=w.opaque,dt=w.transmissive;if(E.setupLights(),D.isArrayCamera){let yt=D.cameras;if(dt.length>0)for(let Ft=0,Gt=yt.length;Ft<Gt;Ft++){let se=yt[Ft];Xh(At,dt,v,se)}if(hn)ct.render(v);for(let Ft=0,Gt=yt.length;Ft<Gt;Ft++){let se=yt[Ft];Wh(w,v,se,se.viewport)}}else{if(dt.length>0)Xh(At,dt,v,D);if(hn)ct.render(v);Wh(w,v,D)}}if(F!==null&&Z===0)qt.updateMultisampleRenderTarget(F),qt.updateRenderTargetMipmap(F);if(z)y.end(C);if(v.isScene===!0)v.onAfterRender(C,v,D);if(rt.resetDefaultState(),tt=-1,W=null,f.pop(),f.length>0){if(E=f[f.length-1],qt.setTextureUnits(E.state.textureUnits),ye===!0)X.setGlobalState(C.clippingPlanes,E.state.camera)}else E=null;if(T.pop(),T.length>0)w=T[T.length-1];else w=null;if(I!==null)I.renderEnd()};function rl(v,D,V,z){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(D)}else if(v.isLight){if(E.pushLight(v),v.castShadow)E.pushShadow(v)}else if(v.isSprite){let At=D.isArrayCamera?ae:ee;if(!v.frustumCulled||v.intersectsFrustum(At)){if(z)We.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ze);let dt=B.update(v),yt=v.material;if(yt.visible)w.push(v,dt,yt,V,We.z,null,D)}}else if(v.isMesh||v.isLine||v.isPoints){let At=D.isArrayCamera?ae:ee;if(!v.frustumCulled||v.intersectsFrustum(At)){let dt=B.update(v),yt=v.material;if(z){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();We.copy(v.boundingSphere.center)}else{if(dt.boundingSphere===null)dt.computeBoundingSphere();We.copy(dt.boundingSphere.center)}We.applyMatrix4(v.matrixWorld).applyMatrix4(ze)}if(Array.isArray(yt)){let Ft=dt.groups;for(let Gt=0,se=Ft.length;Gt<se;Gt++){let Ct=Ft[Gt],ie=yt[Ct.materialIndex];if(ie&&ie.visible)w.push(v,dt,ie,V,We.z,Ct,D)}}else if(yt.visible)w.push(v,dt,yt,V,We.z,null,D)}}}let ut=v.children;for(let At=0,dt=ut.length;At<dt;At++)rl(ut[At],D,V,z)}function Wh(v,D,V,z){let{opaque:H,transmissive:ut,transparent:At}=v;if(E.setupLightsView(V),ye===!0)X.setGlobalState(C.clippingPlanes,V);if(z)pt.viewport(K.copy(z));if(H.length>0)mo(H,D,V);if(ut.length>0)mo(ut,D,V);if(At.length>0)mo(At,D,V);pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Xh(v,D,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let Ct=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new Un(1,1,{generateMipmaps:!0,type:Ct?pi:jn,minFilter:or,samples:Math.max(4,$e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let ut=E.state.transmissionRenderTarget[z.id],At=z.viewport||K;ut.setSize(At.z*C.transmissionResolutionScale,At.w*C.transmissionResolutionScale);let dt=C.getRenderTarget(),yt=C.getActiveCubeFace(),Ft=C.getActiveMipmapLevel();if(C.setRenderTarget(ut),C.getClearColor(j),st=C.getClearAlpha(),st<1)C.setClearColor(16777215,0.5);if(C.clear(),hn)ct.render(V);let Gt=C.toneMapping;C.toneMapping=di;let se=z.viewport;if(z.viewport!==void 0)z.viewport=void 0;if(E.setupLightsView(z),ye===!0)X.setGlobalState(C.clippingPlanes,z);if(mo(v,V,z),qt.updateMultisampleRenderTarget(ut),qt.updateRenderTargetMipmap(ut),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ie=0,Fe=D.length;ie<Fe;ie++){let Te=D[ie],{object:be,geometry:tn,material:Rt,group:un}=Te;if(Rt.side===Kn&&be.layers.test(z.layers)){let ce=Rt.side;Rt.side=on,Rt.needsUpdate=!0,qh(be,V,z,tn,Rt,un),Rt.side=ce,Rt.needsUpdate=!0,Ct=!0}}if(Ct===!0)qt.updateMultisampleRenderTarget(ut),qt.updateRenderTargetMipmap(ut)}if(C.setRenderTarget(dt,yt,Ft),C.setClearColor(j,st),se!==void 0)z.viewport=se;C.toneMapping=Gt}function mo(v,D,V){let z=D.isScene===!0?D.overrideMaterial:null;for(let H=0,ut=v.length;H<ut;H++){let At=v[H],{object:dt,geometry:yt,group:Ft}=At,Gt=At.material;if(Gt.allowOverride===!0&&z!==null)Gt=z;if(dt.layers.test(V.layers))qh(dt,D,V,yt,Gt,Ft)}}function qh(v,D,V,z,H,ut){if(I!==null&&H.isNodeMaterial)I.setObject(v,H);if(v.onBeforeRender(C,D,V,z,H,ut),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),H.onBeforeRender(C,D,V,z,v,ut),H.transparent===!0&&H.side===Kn&&H.forceSinglePass===!1)H.side=on,H.needsUpdate=!0,C.renderBufferDirect(V,D,z,H,v,ut),H.side=sr,H.needsUpdate=!0,C.renderBufferDirect(V,D,z,H,v,ut),H.side=Kn;else C.renderBufferDirect(V,D,z,H,v,ut);v.onAfterRender(C,D,V,z,H,ut)}function Yh(v){let D=0;for(let V of v)if(V.texture!==null)D++;return D}function wr(v,D,V){if(D.isScene!==!0)D=cn;let z=zt.get(v),H=E.state.lights,ut=E.state.shadowsArray,At=H.state.version,dt=nt.getParameters(v,H.state,ut,D,V,E.state.lightProbeGridArray),yt=nt.getProgramCacheKey(dt),Ft=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Gt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;if(z.envMap=Qe.get(v.envMap||z.environment,Gt),z.envMapRotation=z.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Ft===void 0)v.addEventListener("dispose",_t),Ft=new Map,z.programs=Ft,z.programVariants=new Map;let se=Ft.get(yt);if(se!==void 0){if(z.currentProgram===se&&z.lightsStateVersion===At)return $h(v,dt),se}else{if(dt.uniforms=nt.getUniforms(v),I!==null&&v.isNodeMaterial)I.build(v,V,dt);v.onBeforeCompile(dt,C),se=nt.acquireProgram(dt,yt),Ft.set(yt,se),z.uniforms=dt.uniforms}let Ct=z.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)Ct.clippingPlanes=X.uniform;if($h(v,dt),z.needsLights=Ap(v),z.lightsStateVersion=At,z.needsLights)Ct.ambientLightColor.value=H.state.ambient,Ct.sunLights.value=H.state.sun,Ct.sunLightShadows.value=H.state.sunShadow,Ct.directionalLights.value=H.state.directional,Ct.directionalLightShadows.value=H.state.directionalShadow,Ct.spotLights.value=H.state.spot,Ct.spotLightShadows.value=H.state.spotShadow,Ct.rectAreaLights.value=H.state.rectArea,Ct.ltc_1.value=H.state.rectAreaLTC1,Ct.ltc_2.value=H.state.rectAreaLTC2,Ct.pointLights.value=H.state.point,Ct.pointLightShadows.value=H.state.pointShadow,Ct.hemisphereLights.value=H.state.hemi,Ct.sunShadowMatrix.value=H.state.sunShadowMatrix,Ct.sunShadowCascade.value=H.state.sunShadowCascade,Ct.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ct.spotLightMatrix.value=H.state.spotLightMatrix,Ct.spotLightMap.value=H.state.spotLightMap,Ct.pointShadowMatrix.value=H.state.pointShadowMatrix;return z.numLightProbeGrids=Yh(E.state.lightProbeGridArray),z.currentProgram=se,z.uniformsList=null,se}function wp(v,D,V,z,H){let ut=zt.get(v),At=ut.currentProgram.id+","+z+","+H,dt=ut.programVariants.get(At);if(dt===void 0)dt=wr(v,D,V),ut.programVariants.set(At,dt);else ut.currentProgram=dt,ut.uniformsList=null,ut.outputColorSpace=z,ut.toneMapping=H;return dt}function Zh(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=Kr.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function $h(v,D){let V=zt.get(v);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function Tp(v,D,V,z,H){if(D.isScene!==!0)D=cn;qt.resetTextureUnits();let ut=D.fog,At=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,dt=F===null?C.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:re.workingColorSpace,yt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ft=Qe.get(z.envMap||At,yt),Gt=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,se=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ct=!!V.morphAttributes.position,ie=!!V.morphAttributes.normal,Fe=!!V.morphAttributes.color,Te=di;if(z.toneMapped){if(F===null||F.isXRRenderTarget===!0)Te=C.toneMapping}let be=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,tn=be!==void 0?be.length:0,Rt=zt.get(z),un=E.state.lights;if(ye===!0){if(Be===!0||v!==W){let Re=v===W&&z.id===tt;X.setState(z,v,Re)}}let ce=!1,ls=!1;if(z.version===Rt.__version){if(Rt.needsLights&&Rt.lightsStateVersion!==un.state.version)ce=!0;else if(H.isBatchedMesh&&Rt.batching===!1)ce=!0;else if(!H.isBatchedMesh&&Rt.batching===!0)ce=!0;else if(H.isBatchedMesh&&Rt.batchingColor===!0&&H._colorsTexture===null)ce=!0;else if(H.isBatchedMesh&&Rt.batchingColor===!1&&H._colorsTexture!==null)ce=!0;else if(H.isInstancedMesh&&Rt.instancing===!1)ce=!0;else if(!H.isInstancedMesh&&Rt.instancing===!0)ce=!0;else if(H.isSkinnedMesh&&Rt.skinning===!1)ce=!0;else if(!H.isSkinnedMesh&&Rt.skinning===!0)ce=!0;else if(H.isInstancedMesh&&Rt.instancingColor===!0&&H.instanceColor===null)ce=!0;else if(H.isInstancedMesh&&Rt.instancingColor===!1&&H.instanceColor!==null)ce=!0;else if(H.isInstancedMesh&&Rt.instancingMorph===!0&&H.morphTexture===null)ce=!0;else if(H.isInstancedMesh&&Rt.instancingMorph===!1&&H.morphTexture!==null)ce=!0;else if(Rt.envMap!==Ft)ce=!0;else if(z.fog===!0&&Rt.fog!==ut)ce=!0;else if(Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==X.numPlanes||Rt.numIntersection!==X.numIntersection))ce=!0;else if(Rt.vertexAlphas!==Gt)ce=!0;else if(Rt.vertexTangents!==se)ce=!0;else if(Rt.morphTargets!==Ct)ce=!0;else if(Rt.morphNormals!==ie)ce=!0;else if(Rt.morphColors!==Fe)ce=!0;else if(Rt.morphTargetsCount!==tn)ce=!0;else if(Rt.numLightProbeGrids!==Yh(E.state.lightProbeGridArray))ce=!0;else if(Rt.outputColorSpace!==dt||Rt.toneMapping!==Te)ls=!0}else ce=!0,Rt.__version=z.version;let en=Rt.currentProgram;if(ce===!0||ls===!0){if(en=ls===!0?wp(z,D,H,dt,Te):wr(z,D,H),I&&z.isNodeMaterial)I.onUpdateProgram(z,en,Rt)}let go=!1,Hi=!1,cs=!1,le=en.getUniforms(),Je=Rt.uniforms;if(pt.useProgram(en.program))go=!0,Hi=!0,cs=!0;if(z.id!==tt)tt=z.id,Hi=!0;if(go||W!==v){if(pt.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();le.setValue(N,"projectionMatrix",v.projectionMatrix),le.setValue(N,"viewMatrix",v.matrixWorldInverse);let Xe=le.map.cameraPosition;if(Xe!==void 0)Xe.setValue(N,Me.setFromMatrixPosition(v.matrixWorld));if($e.logarithmicDepthBuffer)le.setValue(N,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)le.setValue(N,"isOrthographic",v.isOrthographicCamera===!0);if(W!==v)W=v,Hi=!0,cs=!0}if(Rt.needsLights){if(un.state.sunShadowMap.length>0)le.setValue(N,"sunShadowMap",un.state.sunShadowMap,qt);if(un.state.directionalShadowMap.length>0)le.setValue(N,"directionalShadowMap",un.state.directionalShadowMap,qt);if(un.state.spotShadowMap.length>0)le.setValue(N,"spotShadowMap",un.state.spotShadowMap,qt);if(un.state.pointShadowMap.length>0)le.setValue(N,"pointShadowMap",un.state.pointShadowMap,qt)}if(H.isSkinnedMesh){le.setOptional(N,H,"bindMatrix"),le.setOptional(N,H,"bindMatrixInverse");let Re=H.skeleton;if(Re){if(Re.boneTexture===null)Re.computeBoneTexture();le.setValue(N,"boneTexture",Re.boneTexture,qt)}}if(H.isBatchedMesh){if(le.setOptional(N,H,"batchingTexture"),le.setValue(N,"batchingTexture",H._matricesTexture,qt),le.setOptional(N,H,"batchingIdTexture"),le.setValue(N,"batchingIdTexture",H._indirectTexture,qt),le.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null)le.setValue(N,"batchingColorTexture",H._colorsTexture,qt)}let qn=V.morphAttributes;if(qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)Ut.update(H,V,en);if(Hi||Rt.receiveShadow!==H.receiveShadow)Rt.receiveShadow=H.receiveShadow,le.setValue(N,"receiveShadow",H.receiveShadow);if((z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null)Je.envMapIntensity.value=D.environmentIntensity;if(Je.dfgLUT!==void 0)Je.dfgLUT.value=bv();if(Hi){if(le.setValue(N,"toneMappingExposure",C.toneMappingExposure),Rt.needsLights)Ep(Je,cs);if(ut&&z.fog===!0)Q.refreshFogUniforms(Je,ut);if(Q.refreshMaterialUniforms(Je,z,ot,it,E.state.transmissionRenderTarget[v.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Re=A,Xe=0;for(let oi of E.state.lightProbeGridArray){if(oi.texture===null)continue;Re.textures[Xe]=oi.texture,Re.min[Xe]=oi.boundingBox.min,Re.max[Xe]=oi.boundingBox.max,Re.resolution[Xe]=oi.resolution,Re.intensity[Xe]=oi.intensity,Xe++}for(let oi in Re)Re[oi].length=Xe;Je.probesSH.value=Re.textures,Je.probesMin.value=Re.min,Je.probesMax.value=Re.max,Je.probesResolution.value=Re.resolution,Je.probesIntensity.value=Re.intensity}Kr.upload(N,Zh(Rt),Je,qt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0)Kr.upload(N,Zh(Rt),Je,qt),z.uniformsNeedUpdate=!1;if(z.isSpriteMaterial)le.setValue(N,"center",H.center);if(le.setValue(N,"modelViewMatrix",H.modelViewMatrix),le.setValue(N,"normalMatrix",H.normalMatrix),le.setValue(N,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let Re=z.uniformsGroups;for(let Xe=0,oi=Re.length;Xe<oi;Xe++){let Kh=Re[Xe];gt.update(Kh,en),gt.bind(Kh,en)}}return en}function Ep(v,D){v.ambientLightColor.needsUpdate=D,v.sunLights.needsUpdate=D,v.sunLightShadows.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function Ap(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(v,D,V){let z=zt.get(v);if(z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1)z.__useRenderToTexture=!1;zt.get(v.texture).__webglTexture=D,zt.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,D){let V=zt.get(v);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,V=0){F=v,G=D,Z=V;let z=null,H=!1,ut=!1;if(v){let dt=zt.get(v);if(dt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(N.FRAMEBUFFER,dt.__webglFramebuffer),K.copy(v.viewport),Tt.copy(v.scissor),St=v.scissorTest,pt.viewport(K),pt.scissor(Tt),pt.setScissorTest(St),tt=-1;return}else if(dt.__webglFramebuffer===void 0)qt.setupRenderTarget(v);else if(dt.__hasExternalTextures)qt.rebindTextures(v,zt.get(v.texture).__webglTexture,zt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Gt=v.depthTexture;if(dt.__boundDepthTexture!==Gt){if(Gt!==null&&zt.has(Gt)&&(v.width!==Gt.image.width||v.height!==Gt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(v)}}let yt=v.texture;if(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)ut=!0;let Ft=zt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Ft[D]))z=Ft[D][V];else z=Ft[D];H=!0}else if(v.samples>0&&qt.useMultisampledRTT(v)===!1)z=zt.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Ft))z=Ft[V];else z=Ft;K.copy(v.viewport),Tt.copy(v.scissor),St=v.scissorTest}else K.copy(Dt).multiplyScalar(ot).round(),Tt.copy(Nt).multiplyScalar(ot).round(),St=Yt;if(V!==0)z=k;if(pt.bindFramebuffer(N.FRAMEBUFFER,z))pt.drawBuffers(v,z);if(pt.viewport(K),pt.scissor(Tt),pt.setScissorTest(St),H){let dt=zt.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,dt.__webglTexture,V)}else if(ut){let dt=D;for(let yt=0;yt<v.textures.length;yt++){let Ft=zt.get(v.textures[yt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+yt,Ft.__webglTexture,V,dt)}}else if(v!==null&&V!==0){let dt=zt.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dt.__webglTexture,V)}tt=-1};function Jh(v){let D=zt.get(v);if(D.__readFormat!==v.format||D.__readType!==v.type)D.__readFormat=v.format,D.__readType=v.type,D.__formatReadable=$e.textureFormatReadable(v.format),D.__typeReadable=$e.textureTypeReadable(v.type);return D}if(this.readRenderTargetPixels=function(v,D,V,z,H,ut,At,dt=0){if(!(v&&v.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=zt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&At!==void 0)yt=yt[At];if(Array.isArray(yt))yt=yt[0];if(yt){let Ft=pt.getBoundFramebuffer(N.READ_FRAMEBUFFER);pt.bindFramebuffer(N.READ_FRAMEBUFFER,yt);try{let Gt=v.textures[dt],{format:se,type:Ct}=Gt;if(v.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+dt);let ie=Jh(Gt);if(ie.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=v.width-z&&(V>=0&&V<=v.height-H))N.readPixels(D,V,z,H,et.convert(se),et.convert(Ct),ut)}finally{pt.bindFramebuffer(N.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(v,D,V,z,H,ut,At,dt=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=zt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&At!==void 0)yt=yt[At];if(Array.isArray(yt))yt=yt[0];if(yt)if(D>=0&&D<=v.width-z&&(V>=0&&V<=v.height-H)){let Ft=pt.getBoundFramebuffer(N.READ_FRAMEBUFFER);pt.bindFramebuffer(N.READ_FRAMEBUFFER,yt);let Gt=v.textures[dt],{format:se,type:Ct}=Gt;if(v.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+dt);let ie=Jh(Gt);if(ie.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Fe),N.bufferData(N.PIXEL_PACK_BUFFER,ut.byteLength,N.STREAM_READ),N.readPixels(D,V,z,H,et.convert(se),et.convert(Ct),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(N.READ_FRAMEBUFFER,Ft);let Te=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ad(N,Te,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Fe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ut),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Fe),N.deleteSync(Te),ut}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,D=null,V=0){let z=Math.pow(2,-V),H=Math.floor(v.image.width*z),ut=Math.floor(v.image.height*z),At=D!==null?D.x:0,dt=D!==null?D.y:0;qt.setTexture2D(v,0),pt.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,At,dt,H,ut),pt.unbindTexture()},this.copyTextureToTexture=function(v,D,V=null,z=null,H=0,ut=0){let At,dt,yt,Ft,Gt,se,Ct,ie,Fe,Te=v.isCompressedTexture?v.mipmaps[ut]:v.image;if(V!==null)At=V.max.x-V.min.x,dt=V.max.y-V.min.y,yt=V.isBox3?V.max.z-V.min.z:1,Ft=V.min.x,Gt=V.min.y,se=V.isBox3?V.min.z:0;else{let le=Math.pow(2,-H);if(At=Math.floor(v.width*le),dt=Math.floor(v.height*le),v.isDataArrayTexture)yt=Te.depth;else if(v.isData3DTexture)yt=Math.floor(Te.depth*le);else yt=1;Ft=0,Gt=0,se=0}if(z!==null)Ct=z.x,ie=z.y,Fe=z.z;else Ct=0,ie=0,Fe=0;let be=et.convert(D.format),tn=et.convert(D.type),Rt;if(D.isData3DTexture)qt.setTexture3D(D,0),Rt=N.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)qt.setTexture2DArray(D,0),Rt=N.TEXTURE_2D_ARRAY;else qt.setTexture2D(D,0),Rt=N.TEXTURE_2D;pt.activeTexture(N.TEXTURE0),pt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),pt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),pt.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let un=pt.getParameter(N.UNPACK_ROW_LENGTH),ce=pt.getParameter(N.UNPACK_IMAGE_HEIGHT),ls=pt.getParameter(N.UNPACK_SKIP_PIXELS),en=pt.getParameter(N.UNPACK_SKIP_ROWS),go=pt.getParameter(N.UNPACK_SKIP_IMAGES);pt.pixelStorei(N.UNPACK_ROW_LENGTH,Te.width),pt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Te.height),pt.pixelStorei(N.UNPACK_SKIP_PIXELS,Ft),pt.pixelStorei(N.UNPACK_SKIP_ROWS,Gt),pt.pixelStorei(N.UNPACK_SKIP_IMAGES,se);let Hi=v.isDataArrayTexture||v.isData3DTexture,cs=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){let le=zt.get(v),Je=zt.get(D),qn=zt.get(le.__renderTarget),Re=zt.get(Je.__renderTarget);pt.bindFramebuffer(N.READ_FRAMEBUFFER,qn.__webglFramebuffer),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Xe=0;Xe<yt;Xe++){if(Hi)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.get(v).__webglTexture,H,se+Xe),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.get(D).__webglTexture,ut,Fe+Xe);N.blitFramebuffer(Ft,Gt,Ft+At,Gt+dt,Ct,ie,Ct+At,ie+dt,N.DEPTH_BUFFER_BIT,N.NEAREST)}pt.bindFramebuffer(N.READ_FRAMEBUFFER,null),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||v.isRenderTargetTexture||zt.has(v)){let le=zt.get(v),Je=zt.get(D);pt.bindFramebuffer(N.READ_FRAMEBUFFER,U),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,O);for(let qn=0;qn<yt;qn++){if(Hi)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,le.__webglTexture,H,se+qn);else N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,le.__webglTexture,H);if(cs)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Je.__webglTexture,ut,Fe+qn);else N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Je.__webglTexture,ut);if(H!==0)N.blitFramebuffer(Ft,Gt,Ft+At,Gt+dt,Ct,ie,Ct+At,ie+dt,N.COLOR_BUFFER_BIT,N.NEAREST);else if(cs)N.copyTexSubImage3D(Rt,ut,Ct,ie,Fe+qn,Ft,Gt,At,dt);else N.copyTexSubImage2D(Rt,ut,Ct,ie,Ft,Gt,At,dt)}pt.bindFramebuffer(N.READ_FRAMEBUFFER,null),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(cs)if(v.isDataTexture||v.isData3DTexture)N.texSubImage3D(Rt,ut,Ct,ie,Fe,At,dt,yt,be,tn,Te.data);else if(D.isCompressedArrayTexture)N.compressedTexSubImage3D(Rt,ut,Ct,ie,Fe,Te.width,Te.height,yt,be,Te.data);else N.texSubImage3D(Rt,ut,Ct,ie,Fe,At,dt,yt,be,tn,Te);else if(v.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,ut,Ct,ie,At,dt,be,tn,Te.data);else if(v.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,ut,Ct,ie,Te.width,Te.height,be,Te.data);else N.texSubImage2D(N.TEXTURE_2D,ut,Ct,ie,At,dt,be,tn,Te);if(pt.pixelStorei(N.UNPACK_ROW_LENGTH,un),pt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ce),pt.pixelStorei(N.UNPACK_SKIP_PIXELS,ls),pt.pixelStorei(N.UNPACK_SKIP_ROWS,en),pt.pixelStorei(N.UNPACK_SKIP_IMAGES,go),ut===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0)N.generateMipmap(Rt);pt.unbindTexture()},this.initRenderTarget=function(v){if(zt.get(v).__webglFramebuffer===void 0)qt.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)qt.setTextureCube(v,0);else if(v.isData3DTexture)qt.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)qt.setTexture2DArray(v,0);else qt.setTexture2D(v,0);pt.unbindTexture()},this.resetState=function(){G=0,Z=0,F=null,pt.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}var Ef={type:"change"},xh={type:"start"},Rf={type:"end"},Ca=new Xr,Af=new Ln,Sv=Math.cos(70*Fc.DEG2RAD),Ze=new P,_n=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_h=0.000001;class vh extends Sa{constructor(t,e=null){super(t,e);if(this.state=he.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Yi.ROTATE,MIDDLE:Yi.DOLLY,RIGHT:Yi.PAN},this.touches={ONE:Zi.ROTATE,TWO:Zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new fn,this._lastTargetPosition=new P,this._quat=new fn().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zr,this._sphericalDelta=new Zr,this._scale=1,this._panOffset=new P,this._rotateStart=new Mt,this._rotateEnd=new Mt,this._rotateDelta=new Mt,this._panStart=new Mt,this._panEnd=new Mt,this._panDelta=new Mt,this._dollyStart=new Mt,this._dollyEnd=new Mt,this._dollyDelta=new Mt,this._dollyDirection=new P,this._mouse=new Mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wv.bind(this),this._onPointerDown=Mv.bind(this),this._onPointerUp=Tv.bind(this),this._onContextMenu=Dv.bind(this),this._onMouseWheel=Rv.bind(this),this._onKeyDown=Cv.bind(this),this._onTouchStart=Pv.bind(this),this._onTouchMove=Iv.bind(this),this._onMouseDown=Ev.bind(this),this._onMouseMove=Av.bind(this),this._interceptControlDown=Lv.bind(this),this._interceptControlUp=Nv.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(t){if(this._cursorStyle=t,t==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=he.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Ef),this.update(),this.state=he.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;if(Ze.copy(e).sub(this.target),Ze.applyQuaternion(this._quat),this._spherical.setFromVector3(Ze),this.autoRotate&&this.state===he.NONE)this._rotateLeft(this._getAutoRotationAngle(t));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=_n;else if(n>Math.PI)n-=_n;if(i<-Math.PI)i+=_n;else if(i>Math.PI)i-=_n;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Ze.setFromSpherical(this._spherical),Ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ze),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=Ze.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=Ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(Ca.origin.copy(this.object.position),Ca.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ca.direction))<Sv)this.object.lookAt(this.target);else Af.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ca.intersectPlane(Af,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>_h||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_h||this._lastTargetPosition.distanceToSquared(this.target)>_h)return this.dispatchEvent(Ef),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(t){if(t!==null)return _n/60*this.autoRotateSpeed*t;else return _n/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*0.01);return Math.pow(0.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ze.setFromMatrixColumn(e,0),Ze.multiplyScalar(-t),this._panOffset.add(Ze)}_panUp(t,e){if(this.screenSpacePanning===!0)Ze.setFromMatrixColumn(e,1);else Ze.setFromMatrixColumn(e,0),Ze.crossVectors(this.object.up,Ze);Ze.multiplyScalar(t),this._panOffset.add(Ze)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Ze.copy(i).sub(this.target);let s=Ze.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/e.clientHeight),this._rotateUp(_n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){if(this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){if(this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0)this._dollyIn(this._getZoomScale(t.deltaY));else if(t.deltaY>0)this._dollyOut(this._getZoomScale(t.deltaY));this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(_n*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);e=!0;break;case this.keys.BOTTOM:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(-_n*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);e=!0;break;case this.keys.LEFT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(_n*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);e=!0;break;case this.keys.RIGHT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(-_n*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);e=!0;break}if(e)t.preventDefault(),this.update()}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enablePan)this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enableRotate)this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=0.5*(t.pageX+n.x),s=0.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/e.clientHeight),this._rotateUp(_n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+e.x)*0.5,o=(t.pageY+e.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enablePan)this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enableRotate)this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];if(e===void 0)e=new Mt,this._pointerPositions[t.pointerId]=e;e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(t.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function Mv(t){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(t))return;if(this._addPointer(t),t.pointerType==="touch")this._onTouchStart(t);else this._onMouseDown(t);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function wv(t){if(this.enabled===!1)return;if(t.pointerType==="touch")this._onTouchMove(t);else this._onMouseMove(t)}function Tv(t){switch(this._removePointer(t),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rf),this.state=he.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function Ev(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Yi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=he.DOLLY;break;case Yi.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=he.ROTATE}break;case Yi.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=he.PAN}break;default:this.state=he.NONE}if(this.state!==he.NONE)this.dispatchEvent(xh)}function Av(t){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function Rv(t){if(this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE)return;t.preventDefault(),this.dispatchEvent(xh),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Rf)}function Cv(t){if(this.enabled===!1)return;this._handleKeyDown(t)}function Pv(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Zi.ROTATE:if(this.enableRotate===!1){this.state=he.NONE;break}this._handleTouchStartRotate(t),this.state=he.TOUCH_ROTATE;break;case Zi.PAN:if(this.enablePan===!1){this.state=he.NONE;break}this._handleTouchStartPan(t),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case Zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=he.TOUCH_DOLLY_PAN;break;case Zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}if(this.state!==he.NONE)this.dispatchEvent(xh)}function Iv(t){switch(this._trackPointer(t),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=he.NONE}}function Dv(t){if(this.enabled===!1)return;t.preventDefault()}function Lv(t){if(t.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Nv(t){if(t.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}class yh extends lr{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new Fn;t.deleteAttribute("uv");let e=new ws({side:on}),n=new ws,i=new va(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new ke(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new ra(t,n,6),o=new dn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new ke(t,fr(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new ke(t,fr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new ke(t,fr(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let h=new ke(t,fr(43));h.position.set(-0.462,8.89,14.52),h.scale.set(4.38,5.441,0.088),this.add(h);let d=new ke(t,fr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,0.1),this.add(d);let u=new ke(t,fr(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){super.dispose();let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function fr(t){return new pa({color:0,emissive:16777215,emissiveIntensity:t})}var jr=new P;function zn(t,e,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;jr.copy(e),jr[i]=0,jr.normalize();let c=0.5*o/(o+a),h=1-jr.angleTo(t)/l;if(Math.sign(jr[n])===1)return h*c;else return a/(o+a)+c+c*(1-h)}class Pa extends Fn{constructor(t=1,e=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(t/2,e/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new P,l=new P,c=new P(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,_=new P,b=0.5/r;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*b,l.y-=Math.sign(l.y)*b,l.z-=Math.sign(l.z)*b,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*s,h[p+1]=c.y*Math.sign(a.y)+l.y*s,h[p+2]=c.z*Math.sign(a.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),u[m+0]=zn(_,l,"z","y",s,n),u[m+1]=1-zn(_,l,"y","z",s,e);break;case 1:_.set(-1,0,0),u[m+0]=1-zn(_,l,"z","y",s,n),u[m+1]=1-zn(_,l,"y","z",s,e);break;case 2:_.set(0,1,0),u[m+0]=1-zn(_,l,"x","z",s,t),u[m+1]=zn(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),u[m+0]=1-zn(_,l,"x","z",s,t),u[m+1]=1-zn(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),u[m+0]=1-zn(_,l,"x","y",s,t),u[m+1]=1-zn(_,l,"y","x",s,e);break;case 5:_.set(0,0,-1),u[m+0]=zn(_,l,"x","y",s,t),u[m+1]=1-zn(_,l,"y","x",s,e);break}}static fromJSON(t){return new Pa(t.width,t.height,t.depth,t.segments,t.radius)}}var Ot=Math.PI,mt=(t,e=0.6,n=0,i={})=>new ws({color:t,roughness:e,metalness:n,...i}),Tn=mt(1513243,0.55),o1=mt(2368554,0.7),fe=mt(11843775,0.3,0.95),yi=mt(14725194,0.3,0.95),En=mt(1118484,0.4),xn=mt(11580603,0.35,0.9),Qr=mt(15921902,0.5),Pt=(t,e,n,i=0)=>i?new Pa(t,e,n,3,i):new Fn(t,e,n),Xt=(t,e,n=32,i=t)=>new cr(t,i,e,n),q=(t,e,n,i=0,s=0,r=0)=>{let o=new ke(e,n);return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,t.add(o),o},Uv=24,pn=(t,e,n,i=Uv)=>{let s=document.createElement("canvas");s.width=t*i,s.height=e*i;let r=s.getContext("2d"),o=new la(s);return o.userData.go=()=>{r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,t,e),r.textBaseline="middle",n(r,t,e),o.needsUpdate=!0},o.userData.go(),o.colorSpace=Qo,o.anisotropy=8,o},te=(t,e,n,i,s=1.5,r="#f4f4f4",o="center",a=0)=>{t.save(),t.translate(n,i),t.rotate(a),t.fillStyle=r,t.font=`700 ${s}px Cove,Menlo,monospace`,t.textAlign=o,t.fillText(e,0,0),t.restore()},bi=(t,e,n,i,s,r=1.6,o)=>{let a=mt(i,0.5),l=(c)=>mt(16777215,0.45,0.05,{map:pn(e,n,(h)=>{h.fillStyle="#"+new jt(i).getHexString(),h.fillRect(0,0,e,n),c(h,e,n)})});return q(t,Pt(e,r,n),[a,a,s?l(s):a,o?l(o):a,a,a],0,-r/2,0)},Ia=(t,e,n,i=0.85,s="#d8b25a")=>{t.fillStyle=s,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.fillStyle="#1a1a1a",t.beginPath(),t.arc(e,n,i*0.5,0,7),t.fill()},Cs=(t,e,n,i=1.6,s=0.8,r=En)=>{q(t,Pt(i,0.6,s),r,e,0.3,n),q(t,Pt(i*0.22,0.64,s),xn,e-i*0.4,0.32,n),q(t,Pt(i*0.22,0.64,s),xn,e+i*0.4,0.32,n)},Cf=(t)=>t.traverse((e)=>{for(let n of[].concat(e.material||[]))n.map?.userData.go?.()});function Pf(t=470,e=330){return q(new oe,Pt(t,3,e,1.4),[0,0,1,0,0,0].map((n)=>n?mt(16777215,0.85,0,{map:pn(t/10,e/10,(i,s,r)=>{i.fillStyle="#1d1838",i.fillRect(0,0,s,r);for(let[o,a,l]of[[1,0.035,"#2a2350"],[5,0.08,"#40357a"]]){i.lineWidth=a,i.strokeStyle=l;for(let c=0;c<=s;c+=o)i.beginPath(),i.moveTo(c,0),i.lineTo(c,r),i.stroke();for(let c=0;c<=r;c+=o)i.beginPath(),i.moveTo(0,c),i.lineTo(s,c),i.stroke()}})}):mt(1906744,0.9)),0,-1.5,8)}function If(t,e){let n=new gh({antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=Wo,n.toneMapping=Br,n.toneMappingExposure=0.82,t.prepend(n.domElement);let i=new lr;i.background=new jt(1380395),i.environment=new hr(n).fromScene(new yh,0.04).texture,i.environmentIntensity=0.55;let s=new rn(30,1,5,4000),r=new vh(s,n.domElement);r.minDistance=45,r.maxDistance=900,r.maxPolarAngle=1.45,r.zoomToCursor=!0;let o=new ba(16774114,2.7);return o.position.set(-150,330,140),o.castShadow=!0,o.shadow.mapSize.set(4096,4096),Object.assign(o.shadow.camera,{left:-e,right:e,top:e*0.8,bottom:-e*0.8,near:50,far:800}),o.shadow.bias=-0.0004,o.shadow.normalBias=0.12,o.shadow.radius=4,i.add(o),{ren:n,sc:i,cam:s,ctl:r}}var Fv="3V3 3V3 RST 4 5 6 7 15 16 17 18 8 3 46 9 10 11 12 13 14 5V GND".split(" "),Ov="GND TX RX 1 2 42 41 40 39 38 37 36 35 0 45 48 47 21 20 19 GND GND".split(" "),ue=(t)=>(t-12.5)*2.54,ve=(t)=>(t-9.5)*2.54,Df=(t)=>23-t,Bv=["4","5","6","7","15","16","18","8","9","12","13","14","1","2","42","41","40","0","45","47","21"],Ps={pinBack:2,sockBack:3,sockFront:13,pinFront:14,extra:15,power:17};var kv=(t)=>{let e=Fv.indexOf(t);return e>=0?{c:Df(e),r:Ps.pinBack,s:Ps.sockBack}:{c:Df(Ov.indexOf(t)),r:Ps.pinFront,s:Ps.sockFront}},c1=Bv.map((t)=>({v:t,...kv(t)})).sort((t,e)=>t.r-e.r||t.c-e.c),h1=[["5V",3,Ps.sockBack,3,14826318],["3V3",23,Ps.sockBack,10,15763770],["GND",23,Ps.sockFront,23,2894390]];var bh=(t,e,n)=>q(t,Xt(0.35,1.5,14,0.95),xn,ue(e),-2.3,ve(n)).rotation.x=Ot,Da=(t,e,n,i,s)=>{for(let r=0;r<n;r++){let o=ue(e+r),a=ve(i);if(s)q(t,Pt(2.44,8.5,2.5),Tn,o,4.25,a),q(t,Pt(1.1,0.2,1.1),mt(328966,0.9),o,8.5,a),q(t,Pt(0.6,3.4,0.3),yi,o,-1.5,a);else q(t,Pt(2.44,2.5,2.5),Tn,o,1.25,a),q(t,Pt(0.64,8.5,0.64),yi,o,4.25,a),q(t,Pt(0.64,3.2,0.64),yi,o,-1.5,a)}};var Pe=(t,e,n)=>{let i=Math.max(0,Math.min(1,(t-e)/(n-e)));return i<0.5?4*i**3:1-(2-2*i)**3/2};function Sh({G:t,P:e,loose:n,tags:i,STEPS:s,onPlay:r=()=>{},area:o=130,matSize:a=[300,220]}){let l=document.getElementById("stage"),c=document.getElementById("lay"),{ren:h,sc:d,cam:u,ctl:g}=If(l,o),_=Pf(...a);_.position.z=6,d.add(_,t);for(let it in n)d.add(n[it]);let b=mt(16762967,0.35,0.3,{emissive:16753183,emissiveIntensity:0.35}),p=new Map,m=new P;t.traverse((it)=>it.isMesh&&p.set(it,it.material));let S=0,A=0,w=0,E=0,T=!1,f=0,y=!1,C=0,L=()=>s[S],I=()=>L().play?.d||0,k=()=>{let it=L();for(let ot in e)e[ot].visible=it.on.includes(ot);for(let ot in n)n[ot].visible=it.loose==ot;t.traverse((ot)=>{if(ot.isMesh)ot.material=p.get(ot)});for(let ot of it.hot||[])e[ot].traverse((ft)=>{if(ft.isMesh)ft.material=b})},U=()=>{t.rotation.x=A*Ot,t.position.set(0,9+A*13+Math.sin(A*Ot)*22,L().z||0),t.updateMatrixWorld(!0)},O=()=>{let{clientWidth:it,clientHeight:ot}=l,ft=[...L().lab||[],...L().say?.(f)||[]].map(([Vt,Dt,Nt,Yt,ee])=>[Vt,t.localToWorld(new P(Dt,Nt,Yt)),ee]);for(let[Vt,Dt,Nt,Yt]of i)if(n[Yt].visible)Dt.updateWorldMatrix(!0,!1),ft.push([Vt,Dt.localToWorld(Nt.clone())]);c.innerHTML=ft.map(([Vt,Dt,Nt])=>{m.copy(Dt).project(u);let Yt=Vt.length*4.4+12;return`<span class="${Nt||""}" style="left:${Math.max(Yt,Math.min(it-Yt,(m.x+1)/2*it)).toFixed(1)}px;top:${((1-m.y)/2*ot).toFixed(1)}px">${Vt}</span>`}).join("")},G=new rn(24,1,5,500),Z=()=>{let it=L().zoom?.(f);if(!it?.length)return;let{clientWidth:ot,clientHeight:ft}=l,Vt=Math.round(Math.min(190,ot*0.27,ft*0.34)),Dt=Math.round(Vt*0.86),Nt="";h.setScissorTest(!0),it.forEach((Yt,ee)=>{let ae=it.length>1?Vt:Vt*2+10,ye=10+ee*(ae+10),ze=t.localToWorld(new P(...Yt.p));G.aspect=ae/Dt,G.position.copy(ze).add(new P(0,0.95,0.3).normalize().multiplyScalar(Yt.w/G.aspect/2/Math.tan(G.fov*Ot/360))),G.lookAt(ze),G.updateProjectionMatrix(),G.updateMatrixWorld(),h.setViewport(ye,ft-10-Dt,ae,Dt),h.setScissor(ye,ft-10-Dt,ae,Dt),h.render(d,G),Nt+=`<div class="cu ${Yt.c||""}" style="left:${ye}px;top:10px;width:${ae}px;height:${Dt}px"><b>${Yt.q}</b></div>`+(Yt.marks||[]).map(([Me,We,...cn])=>(m.copy(t.localToWorld(new P(...cn))).project(G),`<span class="mk" style="left:${(ye+(m.x+1)/2*ae+We*ae*0.2).toFixed(1)}px;top:${(10+(1-m.y)/2*Dt).toFixed(1)}px">${Me}</span>`)).join("")}),h.setScissorTest(!1),h.setViewport(0,0,ot,ft),c.insertAdjacentHTML("beforeend",Nt)},F=()=>{E||=requestAnimationFrame(()=>{E=0,h.render(d,u),O(),Z()})};g.addEventListener("change",F),g.addEventListener("start",()=>T=!0);let tt=()=>{},W=()=>{},K=(it)=>{tt(L().on),f=Math.max(0,Math.min(I(),it)),L().play?.f(f),W(),t.updateMatrixWorld(!0),r(I()?f/I():1,y),F()},Tt=(it)=>{if(!y)return;let ot=Math.min(0.25,(it-C)/1000);if(C=it,f+ot>=I())y=!1;if(K(f+ot),y)requestAnimationFrame(Tt)},St=()=>{if(!I())return;if(f>=I())K(0);y=!0,C=performance.now(),r(f/I(),y),requestAnimationFrame(Tt)},j=()=>{y=!1,r(I()?f/I():1,y)},st=()=>{let it=L(),ot=l.clientWidth/l.clientHeight,[ft,Vt,Dt,Nt=0]=it.view||[94,84,2],Yt=new P(Nt,6,Dt),ee=Math.max(Vt,ft/ot)/2/Math.tan(u.fov*Ot/360)*1.06;return[Yt.clone().addScaledVector(new P(0,1,A>0.5?0.34:0.8).normalize(),ee),Yt]};function Et(it=850,ot){cancelAnimationFrame(w);let ft=A,Vt=L().flip?1:0;A=Vt,U();let[Dt,Nt]=st(),Yt=u.position.clone(),ee=g.target.clone(),ae=(ze)=>{A=ft+(Vt-ft)*ze,U(),u.position.lerpVectors(Yt,Dt,ze),g.target.lerpVectors(ee,Nt,ze),g.update(),F()};if(!it)return ae(1),ot?.();ae(0);let ye=performance.now(),Be=(ze)=>{let Me=Math.max(0,Math.min(1,(ze-ye)/it));if(ae(Pe(Me,0,1)),Me<1)w=requestAnimationFrame(Be);else ot?.()};w=requestAnimationFrame(Be)}return new ResizeObserver(()=>{let{clientWidth:it,clientHeight:ot}=l;if(!it||!ot)return;if(h.setSize(it,ot,!1),u.aspect=it/ot,u.updateProjectionMatrix(),!T)Et(0);F()}).observe(l),document.fonts.load("700 20px Cove").then(()=>{Cf(d),F()}),k(),U(),{STEPS:s,onPose(it,ot){tt=it,W=ot},repose(){K(f)},info:()=>{let it=performance.now();return h.render(d,u),h.getContext().finish(),[+(performance.now()-it).toFixed(1),h.info.render.calls]},at:K,play:St,pause:j,get f(){return A},get t(){return f},get d(){return I()},get on(){return y},toggle(){y?j():St()},home(){T=!1,Et(600)},step(it,ot=!0){let ft=!!L().loose!=!!s[it].loose||!!L().far!=!!s[it].far;j(),L().play?.f(I()),S=it,T=!1,f=0,k(),K(ot?0:I()),Et(ft?0:850,()=>{if(ot&&S==it)St()})}}}var zv="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),Gv="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),Is=1,Bi=3,Si=13,Mi={"5V":[1,7,15],BAT:[9,16,15],GND:[1,16,17],"3V3":[2,9,9]},Ua=[1,10],Mh=[18,24],Nf=[[4,"5V"],[14,"BAT"]],Hv="GND PWMB BIN2 BIN1 STBY AIN1 AIN2 PWMA".split(" "),Vv="GND BO1 BO2 AO2 AO1 GND VCC VM".split(" "),Wv={"5V":"#ff9f5a",BAT:"#ff5d73",GND:"#9a8fd0","3V3":"#ffe08a"},Xv=()=>{let t=new oe,s=(a)=>(a-7)*2.54,r=new oe;r.position.x=-2.080000000000002,t.add(r),bi(r,50.4,28,1381658,(a)=>{[[zv,1.3,1],[Gv,26.7,-1]].forEach(([l,c,h])=>l.forEach((d,u)=>{let g=s(u)- -27.28;Ia(a,g,c),te(a,d,g,c+h*2.8,d.length>2?1.1:1.4,"#fff","center",-Ot/2)}))},1.4),q(t,Pt(18,3,16,0.4),fe,10.4,1.5,0);let o=q(t,new On(15,14),mt(16777215,0.4,0.5,{map:pn(15,14,(a)=>{a.fillStyle="#c3bcb6",a.fillRect(0,0,15,14),te(a,"ESP-32",7.5,4,2.2,"#444"),te(a,"WiFi  FCC  CE",7.5,8,1.2,"#555"),te(a,"ROHS",7.5,11,1.6,"#555")})}),10.4,3.03,0);o.rotation.x=-Ot/2,q(t,Pt(7.6,3.2,9,1.3),fe,-24.68,1.7,0),q(t,Pt(0.3,1.7,6.6,0.1),En,-28.53,1.7,0);for(let a of[-9.5,9.5])q(t,Pt(3,1.6,4,0.3),fe,-22.78,0.8,a),q(t,Xt(0.8,0.6),Tn,-22.78,1.8,a);q(t,Pt(5,1,5),En,-14,0.5,4),q(t,Pt(6,1.6,3.6),En,-13.5,0.8,-5);for(let[a,l]of[[-8,-7],[-8,7],[-5,-4],[-5,0],[-5,4]])Cs(t,a,l);for(let a of[-12.7,12.7])for(let l=0;l<15;l++)q(t,Xt(0.75,0.9,10),xn,s(l),0.4,a),q(t,Pt(0.6,8,0.6),yi,s(l),-5,a),q(t,Pt(2.44,2.5,2.5),Tn,s(l),-2.65,a);return t},qv=()=>{let t=new oe;bi(t,18.4,21,11735580,(n)=>{[[Hv,1.58,1],[Vv,16.82,-1]].forEach(([i,s,r])=>i.forEach((o,a)=>{let l=10.5+(a-3.5)*2.54;Ia(n,s,l,0.95),te(n,o,s+r*1.35,l,1.05,"#fff",r>0?"left":"right")}))},1.4),q(t,Pt(4.6,1.1,6.6),En,0,0.6,-1.5),q(t,Pt(3,1.8,2),mt(13208124,0.5),0,0.9,7.4),Cs(t,1.6,4.6),Cs(t,-1.6,4.6);for(let n of[-7.62,7.62])for(let i=0;i<8;i++){let s=(i-3.5)*2.54;q(t,Xt(0.7,0.9,10),xn,n,0.4,s),q(t,Pt(0.6,8,0.6),yi,n,-5,s),q(t,Pt(2.5,2.5,2.44),Tn,n,-2.65,s)}return t},Yv=()=>{let t=new oe;q(t,Xt(4,11.5),mt(16777215,0.45,0,{map:pn(25,11.5,(n)=>{n.fillStyle="#10131f",n.fillRect(0,0,25,11.5);for(let i of[3.2,15.8])te(n,"330µF",i+3,4.4,2.1),te(n,"25V",i+3,7.4,2.1)})}),0,7,0),q(t,Xt(3.7,0.3),fe,0,12.8,0);let e=q(t,new cr(4.04,4.04,11.3,16,1,!0,-0.4,0.8),mt(15132910,0.5,0,{side:Kn}),0,7,0);e.castShadow=!1;for(let[n,i]of[[-1.8,3.4],[1.8,2.6]])q(t,Xt(0.35,i),fe,0,1.3-i/2+0.6,n);return t},wh=new oe,Lt={},Uf=(t)=>String.fromCharCode(64+t),Zt=(t,e)=>{let n=new oe;e(n),wh.add(n),Lt[t]=n},Lf=(t,e)=>{let n=(s)=>25+(e?-s:s),i=(s,r,o,a,l,c)=>{t.fillStyle=l,t.beginPath(),t.arc(s,r,o,0,7),t.fill(),t.fillStyle=c,t.beginPath(),t.arc(s,r,a,0,7),t.fill()};for(let s=1;s<=24;s++){for(let r=1;r<=18;r++)i(35+ue(s),n(ve(r)),0.92,0.5,"#e9ecea","#0b2018");for(let r of[1.4,48.6])if(!(e&&r<9&&s>10&&s<15))te(t,Uf(e?25-s:s),35+ue(s),r,1.25,"#bfe6d2")}if(e)te(t,"5X7CM",35,1.4,1.5,"#bfe6d2");t.fillStyle="#e8d9a0";for(let s of[2.7,67.3])for(let r=2;r<=17;r++)t.beginPath(),t.roundRect(s-1.5,n(ve(r))-0.85,3,1.7,0.85),t.fill();for(let s of[2.7,67.3])for(let r of[2.7,47.3])i(s,r,1.45,1.1,"#cfe3d8","#0b2018")};Zt("board",(t)=>bi(t,70,50,748359,(e)=>Lf(e),1.6,(e)=>Lf(e,!0)));Zt("ruler",(t)=>{for(let e of[1,-1]){let n=q(t,new On(84,62),mt(16777215,0.6,0,{transparent:!0,map:pn(84,62,(i)=>{for(let s=1;s<=24;s++)for(let r of[2.6,59.4])te(i,Uf(e>0?s:25-s),42+ue(s),r,2.1,"#ffc857");for(let s=1;s<=18;s++)for(let r of[3.4,80.6])te(i,String(19-s),r,31+e*ve(s),1.8,"#7cf29a")})}),0,e>0?-0.2:-1.4,0);n.rotation.x=-e*Ot/2,n.castShadow=!1}});Zt("marks",(t)=>{let e=q(t,new On(70,50),mt(16777215,0.5,0,{transparent:!0,map:pn(70,50,(n)=>{for(let i in Mi){let[s,r,o]=Mi[i],a=35+ue(s)-1.2,l=ue(r)-ue(s)+2.4;n.strokeStyle=Wv[i],n.lineWidth=0.5,n.strokeRect(a,25+ve(o)-1.2,l,2.4)}})}),0,0.06,0);e.rotation.x=-Ot/2,e.castShadow=!1});Zt("sockEsp",(t)=>{Da(t,Is,16,Bi,1),Da(t,Is,16,Si,1)});Zt("sockDrv",(t)=>{for(let e of Ua){let n=new oe;for(let i of Mh)for(let s=0;s<8;s++)Da(n,i,1,e+s,1);t.add(n)}});Zt("joints",(t)=>{for(let e of[Bi,Si])for(let n=0;n<16;n++)bh(t,Is+n,e);for(let e of Ua)for(let n of Mh)for(let i=0;i<8;i++)bh(t,n,e+i)});var to=mt(13666894,0.35,0.85);Zt("rails",(t)=>{for(let e in Mi){let[n,i,s]=Mi[e],r=new oe,o=ue(i)-ue(n);r.position.set((ue(n)+ue(i))/2,-2.3,ve(s)),q(r,Xt(0.55,o),to).rotation.z=Ot/2;for(let a of[-1,1])q(r,new Bn(0.55,12,8),to,a*o/2,0,0),q(r,Xt(0.5,3.4),to,a*o/2,1.7,0);t.add(r)}});Zt("railDots",(t)=>{for(let e in Mi){let[n,i,s]=Mi[e];for(let r of[n,Math.round((n+i)/2),i]){let o=q(t,new Bn(1.15,16,12),xn,ue(r),-2.2,ve(s));o.scale.y=0.8}}});Zt("sleeves",(t)=>{for(let e in Mi){let[n,i]=Mi[e];q(t,Xt(1.05,ue(i)-ue(n)+1.4),mt(14688300,0.45)).rotation.z=Ot/2}});Zt("tRail",(t)=>{for(let e in Mi){let[n,i,s]=Mi[e],r=new oe;for(let o of[n,i])q(r,new Qi(1.25,0.3,8,24),mt(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8}),ue(o),-1.9,ve(s)).rotation.x=Ot/2;t.add(r)}});Zt("caps",(t)=>{for(let[e]of Nf){let n=Yv();n.position.set(ue(e),0,ve(16)),t.add(n)}});Zt("links",(t)=>{let e=(n,i,s,r,o,a=0.6)=>{let l=new oe,c=new P(ue(n),-2.4,ve(i)),h=new P(ue(s),-2.4,ve(r)),d=new gi([c,new P(c.x+a,-4.4,c.z+Math.sign(h.z-c.z)*2.2),new P(h.x+a,-4.4,h.z-Math.sign(h.z-c.z)*2.2),h],!1,"centripetal");q(l,new _i(d,50,0.85,12),o);for(let u of[c,h])q(l,new Bn(1.1,14,10),xn,u.x,u.y,u.z);t.add(l)};e(1,Bi,1,15,mt(14826318,0.45),-1.6),e(2,Si,2,17,mt(2894390,0.45)),e(1,Si,2,9,mt(15911244,0.45),0.3)});var Zv=mt(16762967,0.4,0.2,{emissive:16753183,emissiveIntensity:0.8}),La=(t,e,n)=>{q(t,new Qi(1.15,0.28,8,24),Zv,ue(e),0.3,ve(n)).rotation.x=Ot/2};Zt("tEsp",(t)=>{for(let e of[Bi,Si])for(let n=0;n<15;n++)La(t,Is+n,e)});Zt("tDrv",(t)=>{for(let e of Ua){let n=new oe;for(let i of Mh)for(let s=0;s<8;s++)La(n,i,e+s);t.add(n)}});Zt("tCap",(t)=>{for(let[e]of Nf){let n=new oe;La(n,e,15),La(n,e,17),t.add(n)}});var ts=new P(0,-1,0),eo=(t,e,n,i)=>t.quaternion.setFromUnitVectors(ts,new P(e,n,i).normalize());Zt("iron",(t)=>{let e=new oe;q(e,Xt(1.3,7,20,0.25),mt(13209434,0.35,0.8),0,3.5,0),q(e,Xt(2,16),fe,0,15,0),q(e,Xt(3.4,3),mt(2763312,0.6),0,24,0),q(e,Xt(3,34),mt(4156415,0.5),0,42,0),eo(e,0.55,1,0.5),t.add(e);let n=new oe;q(n,Xt(0.4,40,10),mt(14672874,0.3,0.9),0,20,0),eo(n,-0.9,1,0.35),t.add(n)});var Na=(t,e)=>{let n=new oe;return q(n,Xt(0.7,9,14,0.12),fe,0,4.5,0),q(n,Xt(2.1,26,20,1.6),mt(e,0.5),0,22,0),q(n,Xt(2.8,1.6),mt(e,0.5),0,10,0),n.scale.setScalar(0.75),t.add(n),n};Zt("probes",(t)=>{eo(Na(t,14826318),0.45,-1,-0.25),eo(Na(t,2434348),-0.45,-1,-0.25)});Zt("usb",(t)=>{q(t,Pt(8,2.4,8.4,1),fe,-4,0,0),q(t,Pt(17,6,11,1.6),mt(3355451,0.6),-15.5,0,0);let e=new gi([new P(-23,0,0),new P(-34,-2,0),new P(-50,-10,8),new P(-75,-14.5,26)]);q(t,new _i(e,40,1.7,12),mt(3355451,0.6))});Zt("led",(t)=>{q(t,Pt(1.4,0.8,0.9),mt(16722474,0.3,0,{emissive:16720418,emissiveIntensity:3}),-14.6,13,ve(8)+9.2)});Zt("esp",(t)=>{let e=Xv();e.position.set(ue(Is+7),12.5,ve(8)),t.add(e)});Zt("drv",(t)=>{for(let e of Ua){let n=qv();n.position.set(ue(21),12.5,ve(e+3.5)),t.add(n)}});var ki=(t,e)=>t.position.y=e,Th=(t)=>Lt[t].children,no=Lt.iron.children,Ff=(t,e,n,i=-1.9)=>{no[0].position.set(t,i-n,e),no[1].position.set(t-0.3,i-0.2-n*1.6,e)};for(let t of no)t.scale.setScalar(0.6);no[0].quaternion.setFromUnitVectors(ts,new P(-0.5,1,0.45).normalize());no[1].quaternion.setFromUnitVectors(ts,new P(0.8,1,0.3).normalize());var $v=[[0.45,-1,-0.25],[-0.45,-1,-0.25]].map((t)=>new fn().setFromUnitVectors(ts,new P(...t).normalize())),Jv=[[0.45,1,0.3],[-0.45,1,0.3]].map((t)=>new fn().setFromUnitVectors(ts,new P(...t).normalize())),Of=(t,e,n,i=1)=>{Lt.probes.children.forEach((h,d)=>h.quaternion.copy((i>0?$v:Jv)[d]));let s=Math.max(0,Math.min(t.length-1,Math.floor((e-n)/1.8))),r=e-n-s*1.8,o=t[Math.max(0,s-1)],a=t[s],l=Pe(r,0,0.7),c=(s||e>n?Math.sin(l*Ot)*9:0)+(1-Pe(e,n-0.6,n+0.3))*30;Lt.probes.children.forEach((h,d)=>h.position.set(o[d][0]+(a[d][0]-o[d][0])*l,o[d][1]+(a[d][1]-o[d][1])*l+c*i,o[d][2]+(a[d][2]-o[d][2])*l))},Bf=(t,e,n)=>{let i=Math.min(t.length-1,Math.floor((e-n)/1.8)),s=e-n-i*1.8;return i<0||s<0.7?[]:[["Meter: "+t[i][2],0,26,ve(5)]]};var Ne=(t)=>String.fromCharCode(153-t.charCodeAt(0))+t.slice(1),Le=(t,e,n,i,s,r,o)=>({id:t,side:"under",a:e,an:n,b:i,bn:s,col:r,thick:o}),zi={drvPower:[Le("v1","K4","BAT row","X11","Driver 1, VM","red",1),Le("g1","P2","GND row","X13","Driver 1, GND","black",1),Le("v2","L4","BAT row","X2","Driver 2, VM","red",1),Le("g2","O2","GND row","X4","Driver 2, GND","black",1)],drv3v3:[Le("a1","I10","3V3 row","R11","Driver 1, PWMA","orange"),Le("a2","R11","Driver 1, PWMA","R17","Driver 1, PWMB","orange"),Le("a3","R11","Driver 1, PWMA","X12","Driver 1, VCC","orange"),Le("a4","H10","3V3 row","R8","Driver 2, PWMB","orange"),Le("a5","R8","Driver 2, PWMB","R2","Driver 2, PWMA","orange"),Le("a6","R2","Driver 2, PWMA","X3","Driver 2, VCC","orange")],standby:[Le("s1","E6","ESP32 pin 4","R5","Driver 2, STBY","white"),Le("s2","R5","Driver 2, STBY","R14","Driver 1, STBY","white")],front:[Le("f1","J16","ESP32 pin 32","R13","Driver 1, AIN1","yellow"),Le("f2","I16","ESP32 pin 33","R12","Driver 1, AIN2","green"),Le("f3","H16","ESP32 pin 25","R15","Driver 1, BIN1","blue"),Le("f4","G16","ESP32 pin 26","R16","Driver 1, BIN2","purple")],rear:[Le("r1","F6","ESP32 pin 16 (RX2)","R4","Driver 2, AIN1","yellow"),Le("r2","G6","ESP32 pin 17 (TX2)","R3","Driver 2, AIN2","green"),Le("r3","K6","ESP32 pin 21","R6","Driver 2, BIN1","blue"),Le("r4","N6","ESP32 pin 22","R7","Driver 2, BIN2","purple")],motors:[["Front left","X14","AO1","X15","AO2"],["Front right","X17","BO1","X16","BO2"],["Rear left","X5","AO1","X6","AO2"],["Rear right","X8","BO1","X7","BO2"]],sense:[Le("n1","L3","the 2 resistors","L16","ESP32 pin 34","green")],lights:[Le("l1","I6","ESP32 pin 18","I5","white lights","white"),Le("l2","J6","ESP32 pin 19","J5","red lights","yellow")]},io=(t)=>zi[t].map((e)=>[e.a,e.an,e.b,e.bn,["w_"+e.id]]),kf=["GND","PWMB","BIN2","BIN1","STBY","AIN1","AIN2","PWMA"],zf=["GND","BO1","BO2","AO2","AO1","GND","VCC","VM"],Fa=(t,e,n,i)=>i.slice(1).map((s,r)=>[n+(e-r),`Driver ${t}, ${i[r]}`,n+(e-r-1),`Driver ${t}, ${s}`,[]]),pr={BAT:["M4","BAT row, row 4"],"5V":["C4","5V row, row 4"],GND:["H2","GND row, row 2"],"3V3":["E10","3V3 row, row 10"]},Eh=[{k:"rows",n:"ESP32 to the power rows",ok:1,p:[["A16","ESP32 pin VIN","C4","5V row, row 4",["links:0"]],["B6","ESP32 pin GND","H2","GND row, row 2",["links:1"]],["A6","ESP32 pin 3V3","E10","3V3 row, row 10",["links:2"]]]},{k:"power",n:"Battery power to the drivers",ok:1,p:io("drvPower")},{k:"v33",n:"3.3V to the drivers",ok:1,p:io("drv3v3")},{k:"stby",n:"The on signal",ok:1,p:io("standby")},{k:"front",n:"Signals for the front wheels",ok:1,p:io("front")},{k:"rear",n:"Signals for the rear wheels",ok:1,p:io("rear")},{k:"apart",n:"Power rows",p:[["BAT","3V3"],["BAT","5V"],["BAT","GND"],["5V","GND"],["3V3","GND"],["5V","3V3"]].map(([t,e])=>pr[t][0]<pr[e][0]?[...pr[t],...pr[e],[]]:[...pr[e],...pr[t],[]])},{k:"d1l",n:"Driver 1, ESP32 side",p:Fa(1,18,"R",kf)},{k:"d1r",n:"Driver 1, motor side",p:Fa(1,18,"X",zf)},{k:"d2l",n:"Driver 2, ESP32 side",p:Fa(2,9,"R",kf)},{k:"d2r",n:"Driver 2, motor side",p:Fa(2,9,"X",zf)},{k:"esp",n:"ESP32 legs",p:[["A16","VIN","B16","GND"],["F16","27","G16","26"],["H16","25","I16","33"],["J16","32","K16","35"],["A6","3V3","B6","GND"],["D6","2","E6","4"],["G6","TX2","H6","5"],["J6","19","K6","21"],["K6","21","L6","RX0"],["M6","TX0","N6","22"],["N6","22","O6","23"]].map(([t,e,n,i])=>[t,"ESP32 pin "+e,n,"ESP32 pin "+i,[]])}],Kv="VIN GND 13 12 14 27 26 25 33 32 35 34 VN VP EN".split(" "),jv="3V3 GND 15 2 4 RX2 TX2 5 18 19 21 RX0 TX0 22 23".split(" "),Gf=(t)=>String.fromCharCode(65+t),Hf=(t,e)=>t.map((n,i)=>[Gf(i)+e,"ESP32 pin "+n,Gf(i+1)+e,i<14?"ESP32 pin "+t[i+1]:"empty leg",[]]),mr=(t)=>Eh.find((e)=>e.k==t),x1=[{k:"rails",n:"The 4 bare wires, end to end",ok:1,wire:0,p:[["A4","5V row, first end","G4","5V row, other end",[]],["I4","BAT row, first end","P4","BAT row, other end",[]],["A2","GND row, first end","P2","GND row, other end",[]],["B10","3V3 row, first end","I10","3V3 row, other end",[]]]},mr("rows"),mr("apart"),{k:"e16",n:"ESP32 legs, row 16",p:Hf(Kv,16)},{k:"e6",n:"ESP32 legs, row 6",p:Hf(jv,6)},mr("d1l"),mr("d1r"),mr("d2l"),mr("d2r")],Oa={k:"motor",n:"The 4 motors",ok:1,p:zi.motors.map(([t,e,n,i,s],r)=>[e,`${t}, ${n}`,i,`${t}, ${s}`,[]])},Ah={k:"mgap",n:"Between the motor wires",p:[["X18","Driver 1, GND","X17","Front right, BO1"],["X16","Front right, BO2","X15","Front left, AO2"],["X14","Front left, AO1","X13","Driver 1, GND"],["X9","Driver 2, GND","X8","Rear right, BO1"],["X7","Rear right, BO2","X6","Rear left, AO2"],["X5","Rear left, AO1","X4","Driver 2, GND"]].map((t)=>[...t,[]])},Vf={k:"bridge",n:"The 2 small bridges",ok:1,p:[["I5","white lights","I6","ESP32 pin 18",[]],["J5","red lights","J6","ESP32 pin 19",[]]]},Wf={k:"lgap",n:"Light wires",p:[["I5","white lights","J5","red lights",[]],["C4","5V row, row 4","I5","white lights",[]],["H2","GND row, row 2","J5","red lights",[]]]};function Xf(t){let e=[];for(let a in Lt)if(a.startsWith("w_")){let[,l,c]=Lt[a].children;e.push({id:a,o:[Lt[a]],e:[l.position,c.position]})}if(Lt.links?.children.forEach((a,l)=>e.push({id:"links:"+l,o:[a],e:[a.children[1].position,a.children[2].position]})),Lt.mstub)for(let a=0;a<Lt.mstub.children.length;a+=2){let[l,c]=Lt.mstub.children.slice(a,a+2);e.push({id:"mstub",o:[l,c],e:[c.position]})}let n=["dmm","probes"].flatMap((a)=>Lt[a]?a=="dmm"?Lt[a].children.filter((l)=>l.name=="tip"||l.name=="lead"):Lt[a].children:[]),i={mode:"all",tips:!0,pts:[],glow:[]},s=new Set,r=new Map(Object.entries(Lt).map(([a,l])=>[l,a])),o=(a,l)=>Math.hypot(a.x-l[0],a.z-l[2])<1.3&&Math.abs(a.y-l[1])<5;return t.onPose((a)=>{for(let l of s){let c=r.get(l);l.visible=!c||a.includes(c)}s.clear()},()=>{let a=(l)=>{if(l.visible)l.visible=!1,s.add(l)};if(!i.tips)n.forEach(a);if(i.mode=="all")return;for(let l of e)if(i.mode=="none"||!(i.glow.includes(l.id)||l.e.some((c)=>i.pts.some((h)=>o(c,h)))))l.o.forEach(a)}),t.show=(a)=>{Object.assign(i,a),t.repose()},t.shown=()=>e.filter((a)=>a.o[0].visible&&(!a.id.startsWith("links")||Lt.links.visible)&&(a.id!="mstub"||Lt.mstub.visible)).map((a)=>a.id),t}var Qv=["OFF","750","200","200u","2000u","20m","200m","10A","hFE","","200","2000","20k","200k","2000k","200m","2000m","20","200","1000"],ty=[[1,2,"#e9e9ee"],[3,6,"#4fc06a"],[7,8,"#ff6b6b"],[10,14,"#4fc06a"],[15,19,"#e9e9ee"]],Ha=10,An=17,Dh=0,Ph=2,so=(t)=>t*Ot/10,Ba=(t,e)=>[Math.sin(so(t))*e,Ph-Math.cos(so(t))*e],gr=(t)=>new P(...t),Ih={red:[23,38],black:[23,52]},_r="",vn,Ds,Zf,ka;Zt("dmm",(t)=>{vn=new oe,t.add(vn),q(vn,Pt(70,24,126,5),mt(1710623,0.6),0,12,0);let e=q(vn,new On(66,122),mt(16777215,0.6,0,{map:pn(66,122,(i)=>{i.fillStyle="#16161a",i.fillRect(0,0,66,122),i.translate(33,61);for(let[s,r,o]of ty)i.strokeStyle=o,i.lineWidth=0.6,i.beginPath(),i.arc(0,Ph,30,so(s)-Ot/2-0.11,so(r)-Ot/2+0.11),i.stroke();Qv.forEach((s,r)=>{let[o,a]=Ba(r,24.6);te(i,s,o,a,r==Ha||r==An?4.2:s.length>3?2.3:2.9,r?"#fff":"#ff6b6b"),i.fillStyle="#fff";let[l,c]=Ba(r,20);i.beginPath(),i.arc(l,c,0.5,0,7),i.fill()});{let[s,r]=Ba(9,24.6);i.fillStyle="#ff6b6b",i.beginPath(),i.moveTo(s-1.6,r-1.6),i.lineTo(s+1.2,r),i.lineTo(s-1.6,r+1.6),i.fill(),i.fillRect(s+1.2,r-1.6,0.5,3.2)}te(i,"DCV",-27,-25,3.4,"#fff"),te(i,"ACV",27,-25,3.4,"#fff"),te(i,"Ω",-14,32,4.4,"#4fc06a"),te(i,"DT-830B",-18,42,4,"#fff"),te(i,"DIGITAL",-18,47,2.6,"#cfcfd6"),te(i,"MULTIMETER",-18,50.4,2.6,"#cfcfd6"),te(i,"VΩmA",12.5,38,3.4,"#ff8b8b"),te(i,"COM",12.5,52,3.4,"#fff"),te(i,"10A",26,27.5,2.6,"#ff6b6b")},14)}),0,24.06,0);e.rotation.x=-Ot/2,e.castShadow=!1;for(let[i,s]of[[29,32],...Object.values(Ih)])q(vn,Xt(3.4,0.8),Tn,i==29?29:i,24.3,s);let n=q(vn,new On(50,21),mt(16777215,0.35,0,{map:pn(50,21,(i)=>{if(i.fillStyle="#a9bb9f",i.fillRect(0,0,50,21),!_r)return;i.fillStyle="#141a14",i.font="700 17px Cove,Menlo,monospace",i.textBaseline="middle",i.textAlign=_r=="1"?"left":"right",i.fillText(_r,_r=="1"?5:47,11.6)},10)}),0,24.2,-46);n.rotation.x=-Ot/2,n.castShadow=!1,Zf=n.material.map,Ds=new oe,Ds.position.set(0,24,Ph),vn.add(Ds),q(Ds,Xt(17,4,48),mt(986899,0.5),0,2,0),q(Ds,Pt(8,5,32,1.5),mt(2105382,0.5),0,5.5,0),q(Ds,Pt(1.6,0.5,9),mt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.7}),0,8.1,-10.5),ka=q(vn,new Qi(4.3,0.55,10,32),mt(16762967,0.4,0,{emissive:16753183,emissiveIntensity:0.9}),0,24.6,0),ka.rotation.x=Ot/2;for(let[i,s]of[["red",14164783],["black",2434348]]){let[r,o]=Ih[i];q(vn,Xt(3,9),mt(s,0.5),r,28,o)}for(let i of[14826318,2434348]){let s=Na(t,i);s.name="tip"}for(let i of[14164783,2434348])q(t,new gn,mt(i,0.5)).name="lead";for(let i of[0,1]){let s=q(t,new Qi(2.6,0.45,8,32),new qr({color:16762967,depthTest:!1}));s.name="halo",s.renderOrder=9,s.castShadow=!1,s.rotation.x=Ot/2}});var Lh=(t)=>Lt.dmm.children.filter((e)=>e.name==t),Rh=Lh("tip"),ey=Lh("lead"),ny=Lh("halo"),iy=(t)=>{if(t!=_r)_r=t,Zf.userData.go()},sy=(t)=>{let e=Math.floor(t);return so(e)+(t-e)*Ot/10},ry=(t)=>{Ds.rotation.y=-sy(t);let[e,n]=Ba(Math.round(t),24.6);ka.position.set(e,24.6,n),ka.visible=Math.round(t)!=0},Ls=(t,e,n)=>new fn().setFromUnitVectors(ts,gr([t,e,n]).normalize()),oy={1:[Ls(0.4,-1,-0.75),Ls(-0.4,-1,-0.75)],"-1":[Ls(0.4,1,0.75),Ls(-0.4,1,0.75)]},ti=2.8,ei=1.5;function Ie(t,{to:e=Ha,from:n=e,spot:i=[-166,-9,50],scale:s=0.62,size:r=1.5,sg:o=1,cap:a=[-60,24,-76],rest:l,before:c,plain:h,lean:d,halo:u=1,lead:g=ei,good:_=[i[0],i[1]+o*16,i[2]-o*(63*s+7)]}={}){let b=g+t.length*ti+0.2,p=e==An?"0.00":"1",m=l||[[i[0]+34,i[1]+o*3,i[2]+o*6],[i[0]+40,i[1]+o*3,i[2]+o*16]],S=(E)=>{let T=Math.floor((E-g)/ti);return E<g?[-1,0]:[Math.min(T,t.length-1),E-g-Math.min(T,t.length-1)*ti]};return{play:{d:b,f:(E)=>{c?.(E),vn.position.set(...i),vn.scale.setScalar(s),vn.rotation.x=o>0?0:Ot;let T=Pe(E,0.2,1.1);ry(n+(e-n)*T);let[f,y]=S(E),C=f<1?m:t[f-1],L=f<0?m:t[f],I=Pe(y,0,0.85),k=f>=0&&y>0.85&&!t[f][7],U=f<0?"":t[f][2];iy(Ga&&k?U=="1"?"00.3":p:n==Dh&&E<0.5?"":!k?p:y<1.05&&U!="1"&&e==An?(+U*0.93).toFixed(2):U),Rh.forEach((G,Z)=>{if(G.scale.setScalar(r*0.75),G.quaternion.copy((d||oy[o])[Z]),G.position.set(...[0,1,2].map((F)=>C[Z][F]+(L[Z][F]-C[Z][F])*I)),C[Z].some((F,tt)=>Math.abs(F-L[Z][tt])>0.1))G.position.y+=o*Math.sin(I*Ot)*14;G.updateMatrix()}),ny.forEach((G,Z)=>{if(G.visible=k,k)G.position.set(...L[Z]),G.position.y+=o*0.3,G.scale.setScalar(u*r*(0.75+0.3*Math.abs(Math.sin((y-0.85)*4)))),G.material.color.set(Ga?16727536:L[3]===!1?16762967:8188570)}),vn.updateMatrix(),ey.forEach((G,Z)=>{let[F,tt]=Ih[Z?"black":"red"],W=gr([F,32,tt]).applyMatrix4(vn.matrix),K=gr([0,36,0]).applyMatrix4(Rh[Z].matrix),Tt=gr([0,1,0]).applyQuaternion(Rh[Z].quaternion),St=i[1]+o*3,j=new gi([W,W.clone().add(gr([5,o*5,0])),gr([W.x+(K.x-W.x)*0.5,St+o*(10+Z*3),Math[o>0?"max":"min"](W.z,K.z)+o*(4+Z*5)]),K.clone().addScaledVector(Tt,11),K],!1,"centripetal");G.geometry.dispose(),G.geometry=new _i(j,48,0.95*r/1.5,8)});let O=new Set(f>=0&&(k||t[f][7]&&y>1.3)?t[f][4]||[]:[]);for(let G of Ch)if(!O.has(G))qf(G).material=Yf[G],Ch.delete(G);for(let G of O){let Z=qf(G);if(Z.material!=za)Yf[G]=Z.material,Z.material=za,Ch.add(G)}},lead:g,list:t},say:(E)=>{let[T,f]=S(E);if(T<0)return[];if(t[T][7])return[[t[T][5],...a]];let y=t[T][6]||(t[T][2]=="1"?"only a 1, or above 50":"00.0 to 03.0");return[[(h?"":`${T+1} of ${t.length}: `)+t[T][5],...a],[`Good: ${y}`,..._,"good"]]}}}var qf=(t)=>{let[e,n]=t.split(":"),i=Lt[e];return n?i.children[n].children[0]:i.children[0]},za=mt(8188570,0.4,0,{emissive:4186218,emissiveIntensity:0.8}),Ch=new Set,Yf={};var Ga=!1,$f=()=>Ga,Jf=(t)=>{Ga=!!t,za.color.set(t?16727536:8188570),za.emissive.set(t?14684368:4186218)};var Wa=(t)=>[ue(t.charCodeAt(0)-64),-2.9,ve(19-+t.slice(1))],ni=(t,e,n)=>[["A number, 00.0 to 03.0","g","ok"],["Only a 1","r","bad",t,e],["It jumps, or it is above 03.0","","bad",n||"The contact is weak. Press harder on bare metal and test again. The same? Heat both ends of this wire again, until the solder flows onto both parts.",e]],ro=(t)=>[["Only a 1, or above 50","g","ok"],["A number below 50","r","bad",t]],Uh="Batteries, ESP32 and drivers <b>out</b>, no USB cable. Dial on <b>200 Ω</b>.",xr="Must be connected",Xa="Must not touch",Ns="Measure volts",Fh="Measure parts";Zt("blob",(t)=>{q(t,new Bn(1,18,12),mt(16727536,0.35,0.2,{emissive:14684368,emissiveIntensity:0.7})).scale.set(0.9,0.7,1.7)});var Nh=(t)=>/ row/.test(t),ay=[Ls(0.95,1,0.12),Ls(-0.95,1,0.12)],Va=([t,e])=>Math.hypot(t[0]-e[0],t[2]-e[2])<4;function oo(t,e,n={}){let i=t.p.map(([o,,a])=>[Wa(o),Wa(a)]),s=(o)=>Math.max(0,Math.min(t.p.length-1,Math.floor((o-ei)/ti))),r=t.p.map(([o,,a,,l],c)=>[...i[c],n.read||(t.ok?"00.4":"1"),!!t.ok,l,t.ok?`${Ne(o)} to ${Ne(a)}`:`${Ne(o)} and ${Ne(a)}, not connected`,n.good]);return{hide:1,h:"",t:"",on:[...e,"dmm","blob"],flip:1,far:1,view:n.view||[134,92,5,-20],lab:[],zoom:(o)=>{let a=s(o),[l,c]=i[a],h=Ne(t.p[a][0]),d=Ne(t.p[a][2]);return Va(i[a])?[{p:l.map((u,g)=>(u+c[g])/2),w:24,q:`Red ${h}, black ${d}`,marks:[[h,-1,...l],[d,1,...c]]}]:[{p:l,w:15,q:`Red tip: ${h}`,c:"rd"},{p:c,w:15,q:`Black tip: ${d}`}]},...Ie(r,{plain:1,sg:-1,spot:[-64,22,-12],scale:0.54,size:0.9,halo:Va(i[0])?0.5:0.75,lean:ay,cap:[14,-4,-37],good:[14,-4,-45],rest:[[-42,19,-10],[-42,19,-18]],before:(o)=>{let[a,l]=i[s(o)],c=Lt.blob.children[0];Lt.blob.visible=$f()&&!t.ok&&Va([a,l]),c.position.set((a[0]+l[0])/2,-2.9,(a[2]+l[2])/2),c.rotation.y=Math.abs(a[0]-l[0])>1?Ot/2:0}})}}var Kf=(t)=>t.split(",")[0],Qf=[["A16","A4"],["B6","B2"],["A6","B10"]],tp=[...Qf,...["drvPower","drv3v3","standby","front","rear"].flatMap((t)=>zi[t].map((e)=>[e.a,e.b]))],jf=(t,e,n)=>{if(Nh(e))return"";let i=n.flatMap(([s,r])=>s==t?[Ne(r)]:r==t?[Ne(s)]:[]);return i.length?`${i.length} wire${i.length>1?"s":""} here: to ${i.join(" and ")}`:n==tp?"No wire here":""},ly=(t,e)=>t.p.map(([n,i,s,r],o)=>{let a=Ne(n),l=Ne(s);return{a:[a,i,e&&jf(n,i,e)],b:[l,r,e&&jf(s,r,e)],q:t.ok?ni(t.wire===0?`The bare wire is not joined at <b>${a}</b> or <b>${l}</b>. Heat both places again and add solder.`:`First press the tips harder on bare solder. Still a 1? One end must be at <b>${a}</b>, the other at <b>${l}</b>. Count the holes again.${Nh(i)||Nh(r)?" On the row side, any hole of that row is fine.":""} Then solder the loose end again.`):ro(Va([Wa(n),Wa(s)])?`<b>${a}</b> and <b>${l}</b> are joined, but they must be apart. Look for solder or a thin loose strand between them. Clean the iron, then pull its tip through the gap. Do not put in the batteries, the ESP32 or the drivers before this is fixed.`:`The ${Kf(i)} and the ${Kf(r)} are joined. Do <b>not</b> put in the batteries. Wait 5 seconds and read again, because the number can jump first. Still below 50? Send me a photo of this side of the board.`)}}),ao=(t,e,n,i,s=Uh+" Turn the board over, X at the USB end.")=>({k:t.k,n:t.n,g:t.ok?xr:Xa,step:e,s:n,set:t.k=="apart"?s+" Wait until the number stops.":s,items:ly(t,i==1?Qf:i==3?tp:0)});var bt=-9,hp={red:14688300,black:2434348,white:15790314,orange:15764012,yellow:15910962,green:3650394,blue:3836896,purple:10117848},Pn=(t,e)=>[ue(t.charCodeAt(0)-64),e,ve(19-+t.slice(1))],el=(t)=>new P(...t),ks=(t,e,n,i)=>Zt(t,(s)=>{let r=new oe;r.position.set(e,bt,n),i(r),s.add(r)}),Gh=(t,e,n,i,s,r)=>{let o=q(t,new On(e,n),mt(16777215,0.6,0,{transparent:!0,map:pn(e,n,s,r)}),0,i,0);return o.rotation.x=-Ot/2,o.castShadow=!1,o};ks("holder",-150,-36,(t)=>{q(t,Pt(77,2,41,0.6),Tn,0,1,0);for(let e of[-20,0,20])q(t,Pt(77,14,1.6,0.4),Tn,0,8,e);for(let e of[-37.8,37.8])q(t,Pt(1.6,14,41,0.4),Tn,e,8,0);for(let[e,n]of[[-36,-10],[36,10]])for(let i=0;i<4;i++){let s=q(t,new Qi(5.4-i*0.9,0.5,8,24),fe,e-Math.sign(e)*i*1.3,10,n);s.rotation.y=Ot/2}for(let[e,n]of[[36,-10],[-36,10]])q(t,Xt(3.6,1.6),yi,e,10,n).rotation.z=Ot/2;for(let[e,n]of[[39,-10],[39,10],[-39,10]])q(t,Xt(2.6,0.9,6),yi,e,10,n).rotation.z=Ot/2;q(t,Xt(0.45,20),fe,-36,7.5,0).rotation.x=Ot/2,Gh(t,70,38,2.1,(e)=>{e.save(),te(e,"-",14,9,7,"#c9c5dd"),te(e,"+",58,9,7,"#c9c5dd"),te(e,"+",12,29,7,"#c9c5dd"),te(e,"-",56,29,7,"#c9c5dd"),e.restore()})});ks("cells",-150,-36,(t)=>{for(let[e,n]of[[-10,1],[10,-1]]){let i=new oe,s=q(i,Xt(9.1,65,40),mt(16777215,0.45,0,{map:pn(57,65,(r)=>{r.fillStyle="#2f9e52",r.fillRect(0,0,57,65);for(let o of[14,42])te(r,"18650",o,26,5,"#fff"),te(r,"3.7V",o,34,5,"#fff")},10)}));q(i,Xt(9.12,0.8,40),mt(15263976,0.5),0,32.6,0),q(i,Xt(3,1.6),fe,0,33.6,0),i.rotation.z=-n*Ot/2,i.position.set(0,11.4,e),t.add(i);for(let[r,o]of[["+",n*25],["-",-n*25]]){let a=Gh(t,12,12,20.6,(l)=>{l.fillStyle=r=="+"?"#d42b3a":"#15151a",l.beginPath(),l.arc(6,6,5.4,0,7),l.fill(),te(l,r,6,6.3,9,"#fff")});a.position.x=o,a.position.z=e}}});ks("fuse",-92,28,(t)=>{let e=(n,i,s,r)=>{q(t,Xt(n,i,32),s,r,7,0).rotation.z=Ot/2};e(6.4,13,mt(1776416,0.5),11),e(7.6,3,mt(2763312,0.5),3.5),e(7,1.6,mt(10134445,0.5),1),e(5.4,9,mt(1776416,0.5),-4),e(4.6,9,mt(2105382,0.5),-12),q(t,Pt(6,0.6,3.6),fe,-20,7,0),q(t,Pt(4,0.6,6),fe,-10,9,5.4)});var Ht={bm:["B-",-18.5,-7.4],mid:["BM",-18.5,0],bp:["B+",-18.5,7.4],pm:["P-",18.5,-4.4],pp:["P+",18.5,4.4]};ks("bms",-76,-6,(t)=>{t.position.y=bt+1.6,bi(t,44,22,1195924,(e)=>{for(let n in Ht){let[i,s,r]=Ht[n];e.fillStyle="#c9ced4",e.fillRect(22+s-2.6,11+r-1.9,5.2,3.8),te(e,i,22+s+(s<0?5.6:-5.6),11+r,3,"#fff")}te(e,"HX-2S-JH20",22,19.4,2.6,"#cfe0ff")},1.6);for(let e of[-3,6])for(let n of[-6.4,1])q(t,Pt(6,2.2,6,0.3),En,e,1.1,n),q(t,Pt(1.4,0.8,5),fe,e+3.6,0.5,n)});ks("switch",-46,56,(t)=>{q(t,Pt(21,2,15,0.6),mt(1776416,0.5),0,13,0),q(t,Pt(19,12,12.6,0.6),mt(2105382,0.6),0,6.5,0);let e=q(t,Pt(16,4,10,1),mt(2894899,0.4),0,14.4,0);e.rotation.z=0.16,Gh(e,14,8,2.05,(n)=>{te(n,"I",3.4,4,5,"#fff"),te(n,"O",10.6,4,5,"#fff")});for(let n of[-10.5,10.5])q(t,Pt(5,0.7,4),fe,n+Math.sign(n)*1.6,5,0)});var Os={ip:["IN+",-9.3,6.6],im:["IN-",-9.3,-6.6],op:["OUT+",9.3,6.6],om:["OUT-",9.3,-6.6]};ks("buck",26,58,(t)=>{t.position.y=bt+1.6,bi(t,22.1,16.8,1018445,(n)=>{for(let i in Os){let[s,r,o]=Os[i],a=11.05+r,l=Math.sign(o);n.strokeStyle="#f2f5f2",n.lineWidth=0.22,n.strokeRect(a-1.25,8.4+(l>0?2.8:-7.85),2.5,5.05);for(let c of[4.06,6.6]){let h=8.4+l*c;if(n.fillStyle="#d6dade",l>0)n.fillRect(a-0.85,h-0.85,1.7,1.7);else n.beginPath(),n.arc(a,h,0.9,0,7),n.fill();n.fillStyle="#10141a",n.beginPath(),n.arc(a,h,0.5,0,7),n.fill()}te(n,s,a-Math.sign(r)*3.2,8.4+l*7.3,1.35,"#fff")}},1.4),q(t,Pt(7.4,3.8,7.4,0.7),mt(9276038,0.5,0.3),3.6,1.9,-1.2);let e=q(t,new On(6,4),mt(16777215,0.6,0,{transparent:!0,map:pn(6,4,(n)=>te(n,"4R7",3,2.1,2.8,"#26262a"),40)}),3.6,3.83,-1.2);e.rotation.x=-Ot/2,e.castShadow=!1,q(t,Pt(4.9,1.5,3.9,0.2),En,-3.4,0.75,0.4);for(let n of[-1.8,2.6])for(let i=0;i<4;i++)q(t,Pt(0.45,0.3,1),fe,-5.3+i*1.27,0.2,n);q(t,Pt(4.4,1.6,2.3,0.2),En,-3.8,0.8,-3.5);for(let n of[-9.3,9.3]){q(t,Pt(1.6,1.2,2),mt(12159578,0.5),n,0.6,0);for(let i of[-1.3,1.3])q(t,Pt(1.6,1.25,0.6),xn,n,0.6,i)}for(let n of[-5.6,-3,-0.4])Cs(t,n,5.2)});var Sr={gnd:["GND",17.4,-6.6],bat:["BAT",17.4,6.6]};ks("charge",-76,-56,(t)=>{t.position.y=bt+1.6,bi(t,39,18,1220698,(e)=>{for(let n in Sr){let[i,s,r]=Sr[n];e.fillStyle="#d6dade",e.beginPath(),e.arc(19.5+s,9+r,1.5,0,7),e.fill(),te(e,i,19.5+s-4.2,9+r,2.3,"#fff")}},1.6),q(t,Pt(8,3.2,9,1.2),fe,-17.4,1.6,0),q(t,Pt(7,4,7,0.5),mt(10396070,0.5),-5,2,4.4),q(t,Pt(5,1.5,4),En,-2,0.7,-4),q(t,Pt(5,1.5,4),En,5,0.7,-4)});var Bs=[["Front left",-92,-44],["Front right",92,-44],["Rear left",-92,44],["Rear right",92,44]];Zt("motors",(t)=>Bs.forEach(([e,n,i])=>{let s=new oe;s.position.set(n,bt,i),s.rotation.y=n<0?Ot:0,q(s,Pt(42,19,22,1.5),mt(16761375,0.5),14,9.5,0),q(s,Pt(12,15,16,1),mt(16761375,0.5),-11,9.5,0);let r=q(s,Xt(9.6,16),fe,-21,9.5,0);r.rotation.z=Ot/2,r.scale.x=0.78,q(s,Xt(7,3),Qr,-30,9.5,0).rotation.z=Ot/2;for(let o of[-4.5,4.5])q(s,Pt(3,4,0.6),to,-33,9.5,o);q(s,Xt(2.7,16),Qr,26,9.5,17).rotation.x=Ot/2,t.add(s)}));Zt("mcaps",(t)=>Bs.forEach(([e,n,i])=>{let s=n<0?1:-1,r=new oe;r.position.set(n+s*36.5,bt+9.5,i),q(r,new Bn(3,20,14),mt(14256684,0.5),0,0,0).scale.set(0.5,1,1);for(let a of[-1,1])q(r,Xt(0.3,4),fe,-s*1.5,0,a*3.4).rotation.x=Ot/2;t.add(r)}));var up=(t,e,n)=>{let i=new oe;i.position.set(t,bt+5,e);let s=mt(n,0.25,0,{transparent:!0,opacity:0.85,emissive:n,emissiveIntensity:0.25});return q(i,Xt(2.5,6),s,0,3,0),q(i,new Bn(2.5,20,12),s,0,6,0),q(i,Xt(2.9,1),s,0,0.2,0),q(i,Xt(0.3,6),fe,-1.3,-2.6,0),q(i,Xt(0.3,5),fe,1.3,-2.1,0),i},Ka=(t,e,n,i,s)=>{let r=new oe;return r.position.set(e,n,i),q(r,Xt(1.25,6.4,20),mt(9226208,0.5)),s.forEach((o,a)=>q(r,Xt(1.32,0.7,20),mt(o,0.5),0,2.3-a*1.15,0)),t.add(r),r},ep=[15764012,15764012,1118481,1118481,8014368],dp=[15764012,15764012,1118481,13639712,8014368],fp=[8014368,1118481,1118481,13639712,8014368],Oe={w:[-62,-38],r:[38,62]};Zt("white",(t)=>Oe.w.forEach((e)=>t.add(up(e,62,16053503))));Zt("redl",(t)=>Oe.r.forEach((e)=>t.add(up(e,62,16724016))));Zt("r330",(t)=>{for(let e of Oe.w)Ka(t,e+8,bt+3,62,ep).rotation.z=Ot/2;for(let e of Oe.r)Ka(t,e-8,bt+3,62,ep).rotation.z=Ot/2});Zt("glow",(t)=>[...Oe.w,...Oe.r].forEach((e,n)=>q(t,new Bn(4.6,20,14),new qr({color:n<2?16777215:16728128,transparent:!0,opacity:0.55}),e,bt+11,62)));Zt("rsense",(t)=>{for(let[e,n,i]of[["L4","L3",dp],["L3","L2",fp]]){let s=Pn(e,0),r=Pn(n,0),o=new oe,a=e=="L4"?0:1;Ka(o,0,6,a?0:0,i),o.position.set(s[0]+(a?0:0),0,a?r[2]:s[2]),q(o,Xt(0.3,3),fe,0,1.4,0);let l=a?-2.54:2.54,c=new gi([[0,9,0],[0,11,l*0.5],[0,9,l],[0,0,l]].map(el));q(o,new _i(c,24,0.3,8),fe),t.add(o)}});var Vn={},bn=(t,e,n)=>{let i=Lt[t].children[0].position,[,s,r]=e[n];return[i.x+s,bt+2,i.z+r]},Ue=(t,e,n,i,s,r,o,a)=>{Vn[t]={id:t,col:n,from:s,to:r,under:o,note:a,a:e[0],b:e[e.length-1]},Zt("w_"+t,(l)=>{let c=new gi(e.map(el),!1,"centripetal");q(l,new _i(c,90,i?0.95:0.62,10),mt(hp[n],0.45));for(let h of[e[0],e[e.length-1]])q(l,new Bn(i?1.15:0.95,14,10),xn,...h)})},cy=0,hy=(t)=>{let e=Pn(t.a,-2.5),n=Pn(t.b,-2.5),i=cy++,s=-4.2-i%4*0.55,r=n[0]-e[0],o=n[2]-e[2],a=Math.abs(r)<2?-3.4-i%3:0;Ue(t.id,[e,[e[0]+r*0.12+a*0.7,s,e[2]+o*0.2],[e[0]+r*0.5+a,s-0.4,e[2]+o*0.55],[n[0]-r*0.12+a*0.7,s,n[2]-o*0.15],n],t.col,t.thick,t.an+" "+Ne(t.a),t.bn+" "+Ne(t.b),!0)};for(let t of["drvPower","drv3v3","standby","front","rear","sense"])zi[t].forEach(hy);var ge=bt+2,Ei=(t,e=9)=>{let n=Pn(t,0);return[[n[0],e,n[2]+2],[n[0],0.4,n[2]]]};Ue("mid",[[-189.8,bt+10,-26],[-196,bt+6,-16],[-172,ge,4],[-120,ge,4],[-104,bt+4,-4],bn("bms",Ht,"mid")],"white",0,"Holder, gold contact outside, at the end without wires","Protection board BM");Ue("hm",[[-111,bt+8,-38],[-104,bt+7,-38],[-100,ge+2,-24],bn("bms",Ht,"bm")],"black",1,"Holder, black wire","Protection board B-");Ue("hp",[[-111,bt+8,-34],[-106,bt+6,-26],[-112,ge,-8],[-122,ge,12],[-122,bt+6,26],[-113,bt+7,28]],"red",1,"Holder, red wire","Fuse holder, end tab");Ue("fb",[[-102,bt+9.4,34],[-102,bt+9,42],[-74,ge+1,42],[-70,ge+1,18],[-86,bt+6,10],bn("bms",Ht,"bp")],"red",1,"Fuse holder, side tab","Protection board B+");Ue("ps",[bn("bms",Ht,"pp"),[-50,bt+6,2],[-48,ge,22],[-66,ge,40],[-68,bt+5,54],[-59,bt+5,56]],"red",1,"Protection board P+","Switch, one tab");Ue("sb",[[-33,bt+5,56],[-24,bt+5,56],[-14,ge,48],[-6,6,30],...Ei("J4")],"red",1,"Switch, other tab","BAT row, J4");Ue("pg",[bn("bms",Ht,"pm"),[-48,bt+7,-8],[-43,ge+1,12],[-40,2,34],[-20,7,32],...Ei("G2")],"black",1,"Protection board P-","GND row, G2");Ue("ip",[bn("buck",Os,"ip"),[8,bt+6,66],[0,bt+9,52],[-1,7,34],...Ei("K4",11)],"red",1,"BAT row, K4","5V module IN+");Ue("im",[bn("buck",Os,"im"),[9,bt+7,47],[0,4,34],...Ei("J2",6)],"black",1,"GND row, J2","5V module IN-");Ue("op",[bn("buck",Os,"op"),[44,bt+7,68],[48,bt+9,44],[28,10,36],[-6,12,30],...Ei("F4",12)],"red",1,"5V module OUT+","5V row, F4");Ue("om",[bn("buck",Os,"om"),[41,bt+6,46],[28,4,35],[6,5,32],...Ei("L2",5)],"black",1,"5V module OUT-","GND row, L2");Ue("cb",[bn("charge",Sr,"bat"),[-50,bt+6,-46],[-46,ge+2,-14],[-50,bt+6,0],bn("bms",Ht,"pp")],"red",1,"Charging board BAT","Protection board P+");Ue("cg",[bn("charge",Sr,"gnd"),[-46,bt+6,-60],[-42,ge+2,-34],[-48,bt+6,-12],bn("bms",Ht,"pm")],"black",1,"Charging board GND","Protection board P-");zi.motors.forEach(([t,e,n,i,s],r)=>{let[,o,a]=Bs[r],l=o<0?1:-1;[[e,n,"red",-4.5],[i,s,"black",4.5]].forEach(([c,h,d,u],g)=>{let _=Pn(c,-2.6),b=[o+l*34,bt+9.5,a+u],p=l<0?[[40,-6,_[2]],[48,ge+1,(_[2]+a)/2+u]]:[[41,-6,_[2]],[44,ge,Math.sign(a)*34+u*0.5],[0,ge,Math.sign(a)*38+u*0.5],[-40,ge+1,a+u]];Ue("m"+r+g,[b,...p.reverse(),_],d,1,t+" motor, "+(g?"tab 2":"tab 1"),`Driver ${r<2?1:2}, ${h} ${Ne(c)}`)})});var Mr=(t,e)=>[t+e,bt+1,62];Ue("wl",[Mr(Oe.w[0],-1.3),[-66,ge,48],[-44,2,34],...Ei("B4")],"red",0,"White light 1, long leg","5V row, B4");Ue("wl2",[Mr(Oe.w[1],-1.3),[-46,ge,54],[-64,ge,58],Mr(Oe.w[0],-1.3)],"red",0,"White light 2, long leg","White light 1, long leg");Ue("ws",[[Oe.w[1]+12,bt+3,62],[-14,ge,50],[-8,8,32],...Ei("I5")],"white",0,"White lights, end of both 330 ohm resistors","I5");Ue("ws2",[[Oe.w[0]+12,bt+3,62],[-46,ge,72],[-30,ge,72],[Oe.w[1]+12,bt+3,62]],"white",0,"White light 1, end of its resistor","White light 2, end of its resistor");Ue("rs",[[Oe.r[0]-12,bt+3,62],[18,ge,50],[0,8,32],...Ei("J5")],"yellow",0,"Red lights, end of both 330 ohm resistors","J5");Ue("rs2",[[Oe.r[1]-12,bt+3,62],[44,ge,72],[30,ge,72],[Oe.r[0]-12,bt+3,62]],"yellow",0,"Red light 2, end of its resistor","Red light 1, end of its resistor");Ue("rg",[Mr(Oe.r[1],1.3),[66,ge,46],[44,2,33],[16,6,32],...Ei("K2")],"black",0,"Red light 2, short leg","GND row, K2");Ue("rg2",[Mr(Oe.r[0],1.3),[46,ge,54],[60,ge,54],Mr(Oe.r[1],1.3)],"black",0,"Red light 1, short leg","Red light 2, short leg");Zt("bridges",(t)=>{for(let e of["I","J"]){let n=Pn(e+6,-2.3),i=Pn(e+5,-2.3),s=q(t,new ua(0.75,Math.abs(n[2]-i[2]),6,12),xn,n[0],-2.3,(n[2]+i[2])/2);s.rotation.x=Ot/2}});var Ae=["board","ruler","sockEsp","sockDrv","joints","marks","rails","railDots","caps","links"],Ve=(t)=>t.map((e)=>"w_"+e),qa=1.9,wi=(t,e={})=>({play:{d:t.length*qa+0.6,f:(n)=>{let i=null;if(t.forEach((s,r)=>{let o=r*qa,a=Lt["w_"+s],[l,c,h]=a.children,d=l.geometry.index.count,u=Vn[s];if(a.visible=n>o,l.geometry.setDrawRange(0,Math.floor(d*Pe(n,o+0.35,o+1.2)/60)*60),c.visible=n>o+0.2,h.visible=n>o+1.25,u.under){for(let[g,_]of[[c,o+0.02],[h,o+1.2]])if(n>_&&n<_+0.42)i=g.position}}),Lt.iron.visible=!!i)Ff(i.x,i.z,0,-3);e.also?.(n)}},say:(n)=>{let i=Math.min(t.length-1,Math.floor(n/qa)),s=Vn[t[i]];return n>=t.length*qa+0.5?[]:[[`${i+1} of ${t.length}: ${s.from} to ${s.to}`,...e.cap||[0,-4,ve(e.row||10)]]]}}),Rn=(t,e,n,i=16)=>[t,e,i,n],Ya=[Rn("Battery holder",-150,-66),Rn("Fuse",-92,28,8),Rn("Protection board",-76,-6,4)],es=[262,158,4,-74],uy=(t,e={})=>({play:{d:0.7+t.length*1.8+0.2,f:(n)=>Of(t,n,0.7,e.sg||1)},say:(n)=>Bf(t,n,0.7).map(([i])=>[i,...e.cap||[-60,24,-70]])}),Kt=(t,e,n)=>{let i=bn(t,e,n);return[i[0],i[1]+0.4,i[2]]},ja=(t)=>Pn(t,0.5),Cn=(t)=>`<table><tr><th>Wire</th><th>From</th><th>To</th></tr>${t.map((e)=>`<tr><td>${Vn[e].col}</td><td>${Vn[e].from}</td><td style="font-weight:400">${Vn[e].to}</td></tr>`).join("")}</table>`,mn=(t)=>`<div class="box ok"><b>Check</b>${t}</div>`,De=(t)=>`<div class="box no"><b>Careful</b>${t}</div>`,de=(t)=>`<ol class="do">${t.map((e)=>`<li>${e}</li>`).join("")}</ol>`,ii=(t)=>`<table><tr><th>Red tip, black tip</th><th>Must show</th></tr>${t.map(([e,n,i])=>`<tr><td>${e}</td><td class="${i||"y"}" style="white-space:nowrap">${n}</td></tr>`).join("")}</table>`,vr=(t,e,n)=>`<figure><img src="../img/${t}.jpg" alt="" width="200" height="200"><figcaption><b>${e}</b>${n}</figcaption></figure>`,dy="Turn the board over: text 5X7CM at the back, X at the USB end. The hole names here are the letters <b>on that side</b>.",je=["holder","fuse","bms","switch","buck","charge"],pp=Ve(["mid"]),mp=[...pp,...Ve(["hm","hp","fb"])],gp=[...mp,...Ve(["ps","sb","pg"])],_p=[...gp,...Ve(["cb","cg"])],xp=[..._p,...Ve(["ip","im"])],si=[...xp,...Ve(["op","om"])],Ti={gold:[-115.4,bt+12,-46],spring:[-118,bt+14,-26],mid:[-190.4,bt+11,-26]},Gi=Object.fromEntries(Object.entries(Os).map(([t,[,e,n]])=>[t,[26+e,bt+2,58+Math.sign(n)*4.06]])),ss=(t,e)=>[ue(Is+t),13.4,ve(e)],yr=(t)=>Pn(t,-2.9),np=[286,180,4,-68],Ja=[206,156,6,-112],rs=(t)=>{Lt.switch.children[0].children[2].rotation.z=t?0.16:-0.16},vp=[["5V","A4",-5,0],["BAT","P4",6,0],["GND","P2",6,0],["3V3","I10",7,0]].map(([t,e,n])=>{let i=Pn(e,-4);return[t,i[0]+n,i[1],i[2]]}),nl=[{h:"Your power parts",t:`<div class="pics">${vr("bms","Protection board","HX-2S-JH20. P-, P+ on one end, B-, BM, B+ on the other")}${vr("charge","Charging board","2S, 2A. BAT and GND at the end without USB")}${vr("buck","5V module, back side","The names are only on the back")}${vr("fuse","Fuse holder","one tab at the end, one on the side")}${vr("switch","Switch","I is on, O is off")}${vr("holder","Battery holder","spring is minus, gold contact is plus")}</div>`+mn("These are your own photos, and all of them match the plan.")+De("<b>You need 2 batteries of the same kind.</b> Your LetStore receipt shows only 1 EVE 18650 2500 mAh. Do not mix it with another brand, size or an old battery.")+de(["Unscrew the fuse holder and check that a <b>5A</b> fuse is inside.","Keep the batteries out until step 13."]),on:[...Ae,...je],far:1,view:es,lab:[...Ya,Rn("Switch",-46,56,12),Rn("5V module",26,72,0),Rn("Charging board",-76,-72,4)],play:{d:2.6,f:(t)=>je.forEach((e,n)=>ki(Lt[e],(1-Pe(t,n*0.3,n*0.3+0.8))*50))}},{h:"Add the middle wire to the holder",t:`<figure class="map"><svg viewBox="0 0 620 540" role="img" aria-label="Your battery holder from above with the battery directions, and its end from outside with the gold contact for the white wire"><rect width="620" height="540" fill="#1b1438"/><image href="../img/holder-map.jpg" width="270" height="520"/>${[[31,"+","-"],[144,"-","+"]].map(([t,e,n])=>`<rect x="${t}" y="84" width="92" height="336" rx="9" fill="#2f9e52" fill-opacity=".42" stroke="#7cf29a" stroke-width="3"/>${[[112,e],[392,n]].map(([i,s])=>`<circle cx="${t+46}" cy="${i}" r="22" fill="${s=="+"?"#d42b3a":"#15151a"}" stroke="#fff" stroke-width="2"/><text x="${t+46}" y="${i+11}" font-size="33">${s}</text>`).join("")}`).join("")}<g font-size="24"><rect x="290" y="14" width="320" height="44" fill="#ff5d73"/><text x="450" y="44" style="fill:#1a1230">red +, to the fuse</text><rect x="290" y="68" width="320" height="44" fill="#c9c5dd"/><text x="450" y="98" style="fill:#1a1230">black -, to B-</text><text x="450" y="196">The other end,</text><text x="450" y="226">from outside</text></g><image href="../img/holder-end.jpg" x="290" y="246" width="320" height="162"/><path d="M193 474H529V358" fill="none" stroke="#ffc857" stroke-width="4" stroke-dasharray="9 7"/><circle cx="193" cy="474" r="17" fill="none" stroke="#ffc857" stroke-width="5"/><circle cx="529" cy="325" r="33" fill="none" stroke="#ffc857" stroke-width="6"/><rect x="290" y="486" width="320" height="44" fill="#fff"/><text x="450" y="516" font-size="24" style="fill:#1a1230">solder white wire here</text></svg></figure>`+de(["Batteries out. Look at the end <b>without</b> the red and black wires.","Outside there is only <b>one gold contact</b>, shaped like a flower. Inside, the thin spring wire joins it to the other slot.","Multimeter on <b>200 Ω</b>: one tip on this gold contact, the other on the spring at the same end. It must show <b>00.0 to 03.0</b>.","Put a little flux and solder on the gold contact. Then solder a thin wire to it, about 15 cm. White, or any rainbow color.","Touch it for only 2 seconds, then let it cool. The plastic melts and the contact can get loose.","Cover <b>both ends</b> of the holder with thick tape or hot glue."])+mn("The gold contact still sits tight, and the white wire is not connected to the red or the black wire. The multimeter shows only a 1.")+De("Do not solder on the spring. Solder does not stick well to it, and heat makes it soft.")+'<div class="box no"><b>The car base is metal</b>At the wire end, 2 gold contacts and 2 metal pins stick out. If they touch the base, the batteries can short circuit. That is why both ends need tape or glue.</div>',on:[...Ae,...je,...pp],far:1,view:es,lab:Ya,...wi(["mid"],{cap:[-140,12,10]})},{h:"Connect the holder to the protection board",t:de(["Batteries still out.","Put a piece of heat shrink on each wire <b>before</b> you solder it to the fuse holder.","Black wire of the holder to <b>B-</b>.","Red wire of the holder to the end tab of the fuse holder. Then a red wire from the side tab to <b>B+</b>.","White wire from the single gold contact to <b>BM</b>.","Put the 5A fuse in its holder."])+Cn(["hm","hp","fb","mid"])+De("B- and B+ must never be swapped. Pull the heat shrink over both fuse tabs."),on:[...Ae,...je,...mp],far:1,view:es,lab:Ya,...wi(["hm","hp","fb","mid"],{cap:[-130,14,56]})},{h:"Connect the switch and the board",t:de(["Take the ESP32 and both drivers out of the solder board.","Red wire from <b>P+</b> to one switch tab. Red wire from the other tab to hole <b>J4</b>, the BAT row.","Black wire from <b>P-</b> to hole <b>G2</b>, the GND row.","These hole names are on the <b>top</b> side. Solder them underneath to the bare wire.","Heat shrink on both switch tabs."])+Cn(["ps","sb","pg"])+De("Use the thick red and black wire here, not rainbow wire."),on:[...Ae,...je,...gp],far:1,view:es,lab:[...Ya,Rn("Switch",-46,56,12)],...wi(["ps","sb","pg"],{cap:[-110,14,66]})},{h:"Connect the charging board",t:de(["Use the end <b>without</b> the USB port. It says BAT on one side and GND on the other.","Red wire from <b>BAT</b> to <b>P+</b>. It shares P+ with the switch wire.","Black wire from <b>GND</b>, beside BAT, to <b>P-</b>."])+Cn(["cb","cg"])+mn("It charges both batteries through USB-C later. It can also wake up the protection board.")+De("There is a second GND beside the USB port. Do not use that one, and leave VIN empty."),on:[...Ae,...je,..._p],far:1,view:es,lab:[Rn("Protection board",-76,-6,4),Rn("Charging board",-76,-72,4)],...wi(["cb","cg"],{cap:[-110,14,30]})},{h:"Connect the input of the 5V module",t:de(["Turn the 5V module over and read the names on its <b>back</b>. The arrow goes from IN to OUT. Write + and - on the front with a pen, because the sides change when you turn it.","Front side: the gray <b>4R7</b> block is near the OUT end. Each name has 2 holes, and you can use either one.","Red wire from hole <b>K4</b>, the BAT row, to <b>IN+</b>.","Black wire from hole <b>J2</b>, the GND row, to <b>IN-</b>."])+Cn(["ip","im"]),on:[...Ae,...je,...xp],far:1,view:es,lab:[Rn("5V module",26,74,0)],...wi(["ip","im"],{cap:[-60,14,70]})},{h:"Connect the output of the 5V module",t:de(["Red wire from <b>OUT+</b> to hole <b>F4</b>, the 5V row.","Black wire from <b>OUT-</b> to hole <b>L2</b>, the GND row.","Batteries, ESP32 and drivers stay <b>out</b>. The next steps test everything."])+Cn(["op","om"])+De("F4 is the 5V row and K4 is the BAT row. Look twice before you solder."),on:[...Ae,...je,...si],far:1,view:es,lab:[Rn("5V module",26,74,0)],...wi(["op","om"],{cap:[-60,14,70]})},{h:"Measure 1: get the multimeter ready",t:'<figure class="map"><img src="../img/dmm.jpg" alt="The DT-830B multimeter with its red and black test wires" width="560" height="437" style="display:block;width:100%;height:auto"></figure>'+de(["Black wire into <b>COM</b>, the bottom hole. Red wire into <b>VΩmA</b>, the middle hole.","Turn the dial to <b>200</b> in the green Ω part, straight down from OFF.","Touch the 2 metal tips together, then take them apart."])+ii([["Tips together","00.0 to 02.0"],["Tips apart","1, alone on the left"]])+'<div class="box"><b>How to read it</b>A number with a dot, like 00.4, means <b>connected</b>. A single 1 on the left means <b>not connected</b>.</div>'+De("Never use the 10A hole, and never measure batteries while the dial is on Ω.")+'<p style="margin-top:12px;color:var(--mut)">This is the DT-830B from your shopping list. It has no beep. If yours is a different one, tell me.</p>',on:["dmm"],far:1,view:[150,104,2,6],lab:[],...Ie([[[36,2,8],[38.6,2,8.6],"00.4",!0,[],"tips together","00.0 to 02.0"],[[20,2,8],[56,2,8.6],"1",!1,[],"tips apart","only a 1"]],{from:Dh,spot:[-36,-9,0],scale:0.72,size:1.3,cap:[36,6,-36],good:[36,6,-25],rest:[[20,2,8],[56,2,8.6]]})},{h:"Measure 2: the battery wires",t:de(["Batteries, ESP32 and drivers <b>out</b>. No USB cable. Fuse in.","Dial on <b>200 Ω</b>. Follow the picture, one test at a time.","Press the tip on shiny metal or solder, not on plastic."])+'<div class="box"><b>Your number will be different</b>The number on the 3D meter is only an example. Any number in the green <b>Good</b> range is fine. Touch the 2 tips together first and remember that number: your result should be less than 1 above it.</div>'+ii([["Gold contact at the red wire end, B+","00.0 to 03.0"],["Spring at the same end, B-","00.0 to 03.0"],["Gold contact at the other end, BM","00.0 to 03.0"],["Charging board BAT, P+","00.0 to 03.0"],["Charging board GND, P-","00.0 to 03.0"]])+De("Only a 1? That wire has no contact. In the first test, check the <b>fuse</b> first. Then heat the solder on both ends again.")+'<button class="fx" data-fix="batt">Test 1 shows only a 1: find the fault</button>',on:[...Ae,...je,...si,"dmm"],far:1,view:Ja,lab:[],...Ie([[Ti.gold,Kt("bms",Ht,"bp"),"00.6",!0,["w_hp","w_fb"],"holder + to B+, through the fuse"],[Ti.spring,Kt("bms",Ht,"bm"),"00.4",!0,["w_hm"],"holder - to B-"],[Ti.mid,Kt("bms",Ht,"mid"),"00.5",!0,["w_mid"],"middle wire to BM"],[Kt("charge",Sr,"bat"),Kt("bms",Ht,"pp"),"00.4",!0,["w_cb"],"charging board BAT to P+"],[Kt("charge",Sr,"gnd"),Kt("bms",Ht,"pm"),"00.4",!0,["w_cg"],"charging board GND to P-"]],{cap:[-112,24,-76]})},{h:"Measure 3: the switch and the 5V module",t:de(["Same setting, <b>200 Ω</b>. Batteries still out.","Red tip on <b>P+</b>, black tip on <b>IN+</b>. Press the switch on, then off.","Then P- and IN-. The switch does not matter there."])+ii([["P+, IN+, switch <b>on</b>","00.0 to 03.0"],["P+, IN+, switch <b>off</b>","1"],["P-, IN-","00.0 to 03.0"]])+mn("This tests the switch, the BAT row, the GND row and 5 wires at once.")+De("Always a 1? Check the 2 switch tabs, then J4 and K4. Never a 1? The 2 switch tabs touch each other.")+'<button class="fx" data-fix="plus">P+ to IN+ shows only a 1: find the fault</button><button class="fx" data-fix="minus">P- to IN- shows only a 1: find the fault</button>',on:[...Ae,...je,...si,"dmm"],far:1,view:np,lab:[],...Ie([[Kt("bms",Ht,"pp"),Gi.ip,"00.6",!0,["w_ps","w_sb","w_ip"],"P+ to IN+, switch on"],[Kt("bms",Ht,"pp"),Gi.ip,"1",!1,[],"P+ to IN+, switch off"],[Kt("bms",Ht,"pm"),Gi.im,"00.4",!0,["w_pg","w_im"],"P- to IN-"]],{before:(t)=>rs(t<ei+ti+0.5)})},{h:"Measure 4: no short on the battery side",t:de(["Same setting, <b>200 Ω</b>. Switch <b>off</b>, batteries out.","Now these places must <b>not</b> be connected.","The number may jump for 2 seconds. Wait until it stops."])+ii([["B+, B-","1"],["BM, B-","1"],["B+, BM","1"],["P+, P-","1"]])+mn("A number above 50 is also fine. The small chips can cause it.")+De("A number near 0 is a <b>short circuit</b>. Do not put in the batteries. Look for solder or a loose wire between the 2 places, and send me a photo."),on:[...Ae,...je,...si,"dmm"],far:1,view:Ja,lab:[],...Ie([[Kt("bms",Ht,"bp"),Kt("bms",Ht,"bm"),"1",!1,[],"B+ and B-"],[Kt("bms",Ht,"mid"),Kt("bms",Ht,"bm"),"1",!1,[],"BM and B-"],[Kt("bms",Ht,"bp"),Kt("bms",Ht,"mid"),"1",!1,[],"B+ and BM"],[Kt("bms",Ht,"pp"),Kt("bms",Ht,"pm"),"1",!1,[],"P+ and P-"]],{cap:[-112,24,-76]})},{h:"Measure 5: no short on the solder board",t:de(["Same setting, <b>200 Ω</b>. Switch off. ESP32, drivers and batteries <b>out</b>.","Turn the solder board over, USB end to the left. Touch the <b>bare wire</b> of each row.","Red tip on the first name, black tip on the second."])+"<table><tr><th>Row underneath</th><th>Letters</th></tr><tr><td>5V, row 4</td><td>R to X</td></tr><tr><td>BAT, row 4</td><td>I to P</td></tr><tr><td>GND, row 2</td><td>I to X</td></tr><tr><td>3V3, row 10</td><td>P to W</td></tr></table>"+ii([["BAT, GND","1"],["5V, GND","1"],["BAT, 5V","1"],["3V3, GND","1"],["BAT, 3V3","1"],["5V, 3V3","1"]])+mn("A number above 50 is also fine. This also tests the 10 driver wires you already soldered in Part 3. They are not in this picture.")+De("Near 0 is a short circuit. For <b>3V3 and GND</b>, look first at G8 and G9, then at A12 and A13. Do not put in the batteries."),on:[...Ae,"dmm"],flip:1,far:1,view:[158,92,2,-18],lab:vp,...Ie([["K4","K2","BAT and GND"],["D4","D2","5V and GND"],["J4","F4","BAT and 5V"],["E10","E2","3V3 and GND"],["L4","H10","BAT and 3V3"],["C4","C10","5V and 3V3"]].map(([t,e,n])=>[yr(t),yr(e),"1",!1,[],n]),{sg:-1,spot:[-72,22,-4],size:1,cap:[0,-4,-34],good:[0,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{h:"Measure 6: put in the batteries",t:de(["Do this only when measure 1 to 5 are <b>all good</b>.","Turn the board back. ESP32 and drivers <b>out</b>, switch <b>off</b>. No metal or wire may lie under the board.","First turn the dial to <b>20</b> in the white <b>DCV</b> part.","The two batteries point <b>opposite ways</b>. The flat end goes to the spring. Nothing may get warm."])+ii([["B+, B-","6.4 to 8.4"],["BM, B-","3.2 to 4.2, half of it"],["P+, P-","same as B+, B-"]])+'<div class="box"><b>B+ or BM is wrong?</b>Take both batteries out and do <b>not</b> plug in the charger. If BM shows about 0 or a small minus number, the battery between B- and BM is missing, empty or not touching. Measure each battery alone: 3.0 to 4.2 is good.</div><div class="box"><b>Only P+ and P- are low?</b>If B+ and BM are both good, the protection board is asleep. That is normal after the first connection. Plug a 5V charger into the USB-C port of the charging board for about 10 seconds, unplug it, then measure again.</div><button class="fx" data-fix="wake">Only P+ and P- are low: wake up the blue board</button><div class="box"><b>A minus sign?</b>The red and black tips are swapped. If they are not, a battery is the wrong way around: take both out.</div>'+De("Hot, smell or smoke: take the batteries out at once. The 2 tips must never touch each other here.")+'<button class="fx" data-fix="cell">A number is wrong: check the batteries</button>',on:[...Ae,...je,...si,"cells","dmm"],far:1,view:Ja,lab:[],...Ie([[Kt("bms",Ht,"bp"),Kt("bms",Ht,"bm"),"7.60",!0,[],"B+ and B-","6.4 to 8.4 V"],[Kt("bms",Ht,"mid"),Kt("bms",Ht,"bm"),"3.80",!0,[],"BM and B-","3.2 to 4.2 V"],[Kt("bms",Ht,"pp"),Kt("bms",Ht,"pm"),"7.60",!0,[],"P+ and P-","same as B+, B-"]],{from:Ha,to:An,lead:3.4,cap:[-112,24,-76],before:(t)=>Lt.cells.children[0].children.forEach((e,n)=>{let i=Math.floor(n/3);e.position.y=(n%3?20.6:11.4)+40*(1-Pe(t,1.1+i*0.9,2+i*0.9))})})},{h:"Measure 7: switch on, check 5V",t:de(["ESP32 and drivers still <b>out</b>. Dial on <b>20 DCV</b>.","Switch <b>on</b>.","Measure the input, then the output of the 5V module.","Switch off again."])+ii([["IN+, IN-","6.4 to 8.4"],["OUT+, OUT-","4.8 to 5.2"]])+De("If OUT shows more than 5.3, switch off and stop. It would break the ESP32. Tell me the number.")+'<div class="box"><b>IN is good but OUT shows 0?</b>IN and OUT may be swapped. Read the names on the back of the module again.</div>',on:[...Ae,...je,...si,"cells","dmm"],far:1,view:np,lab:[],...Ie([[Gi.ip,Gi.im,"7.60",!0,[],"IN+ and IN-","6.4 to 8.4 V"],[Gi.op,Gi.om,"5.02",!0,[],"OUT+ and OUT-","4.8 to 5.2 V"]],{to:An,lead:2,before:(t)=>rs(t>0.9)})},{h:"Measure 8: start the ESP32",t:de(["Switch <b>off</b>. Push in the ESP32, USB to the left. Leave the drivers out.","<b>No USB cable</b> in the ESP32.","Switch on. The small red light on the ESP32 turns on.","Touch the pins on top of the ESP32. Use the GND in the <b>other</b> row, so the tips stay far apart."])+ii([["3V3, GND","3.2 to 3.4"],["VIN, GND","4.8 to 5.2"]])+De("Never use the batteries and a USB cable in the ESP32 at the same time. Switch the car off first.")+mn("Part 2 is done and measured. Switch off, and take the batteries out before you solder Part 3."),on:[...Ae,...je,...si,"cells","esp","led","dmm"],far:1,view:[164,96,6,-20],lab:[],...Ie([[ss(0,Si),ss(1,Bi),"3.30",!0,[],"3V3 and GND","3.2 to 3.4 V"],[ss(0,Bi),ss(1,Si),"5.02",!0,[],"VIN and GND","4.8 to 5.2 V"]],{to:An,lead:3.2,spot:[-74,-9,2],size:1,cap:[0,14,-40],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:(t)=>{ki(Lt.esp,22*(1-Pe(t,0.3,1.5))),Lt.led.visible=t>2,rs(t>1.8)}})}];Zt("plate",(t)=>{let e=new oe;e.position.set(-26,18,-42),e.rotation.x=Ot,bi(e,34,13,1195924,(n)=>{for(let[i,s]of[["P-",8],["P+",26]])n.fillStyle="#c9ced4",n.fillRect(s-3,1.4,6,4.4),te(n,i,s,9.4,4,"#fff")},1.6),t.add(e)});var Us=Kt("bms",Ht,"pp"),uo=Kt("bms",Ht,"pm"),zh=(t)=>[t[0]+1.6,t[1],t[2]+0.8],ip=[[-58.1,bt+5.5,56],[-33.9,bt+5.5,56]],sp={end:[-112,bt+7.4,28],side:[-102,bt+9.4,33.6]},rp=[-17,17.7,-38.7],op=[-35,17.7,-38.7],ln=(t,e,n,i=[])=>[t,e,"00.6",!0,i,n,"00.0 to 05.0"],fy=[ln(Us,zh(Us),"both tips on P+"),ln(Us,ip[0],"P+ to the first switch tab",["w_ps"]),ln(Us,ip[1],"P+ to the second switch tab",["w_ps"]),ln(Us,Gi.ip,"P+ to IN+",["w_ip"]),ln(uo,zh(uo),"both tips on P-"),ln(uo,Gi.im,"P- to IN-",["w_im"])],yp=[ln(Ti.gold,zh(Ti.gold),"both tips on the gold contact"),ln(Ti.gold,sp.end,"gold contact to the end tab",["w_hp"]),ln(Ti.gold,sp.side,"gold contact to the side tab",["w_hp"]),ln(Ti.gold,Kt("bms",Ht,"bp"),"gold contact to B+",["w_fb"])],py=[ln(rp,yr("J4"),"P+ to O4, under the board"),ln(rp,yr("K4"),"P+ to N4, under the board"),ln(op,yr("G2"),"P- to R2, under the board"),ln(op,yr("J2"),"P- to O2, under the board")];yp.push(ln(Ti.spring,Kt("bms",Ht,"bm"),"spring to B-",["w_hm"]),ln(Ti.mid,Kt("bms",Ht,"mid"),"gold contact to BM",["w_mid"]));var my=Lt.cells.children[0].children.map((t)=>t.position.clone()),Oh=[[70,-2.3,62],[70,-2.3,74]],Qa=(t)=>Lt.cells.children[0].children.forEach((e,n)=>{let i=Math.floor(n/3),s=t?t(i):0,r=my[n];e.position.set(r.x+Oh[i][0]*s,r.y+Oh[i][1]*s+Math.sin(s*Ot)*34,r.z+Oh[i][2]*s)}),fo=[[-128,-4,62],[-128,-4,74]],os=(t,e,n,i,s)=>[t,e,n,!0,[],i,s],tl=(t)=>[...fo,"0.00",!0,[],t,"",1],gy=[tl("take both batteries out"),os([-45.4,bt+10,16],[-112.8,bt+10,16],"3.80","battery 1 alone","3.0 to 4.2 V"),os([-114.6,bt+10,48],[-47.2,bt+10,48],"3.80","battery 2 alone","3.0 to 4.2 V")],_y=[tl("put both batteries back, opposite ways"),os(Kt("bms",Ht,"mid"),Kt("bms",Ht,"bm"),"3.80","BM and B-","3.0 to 4.2 V"),os(Kt("bms",Ht,"bp"),Kt("bms",Ht,"mid"),"3.80","B+ and BM","3.0 to 4.2 V"),os(Kt("bms",Ht,"bp"),Kt("bms",Ht,"bm"),"7.60","B+ and B-","6.4 to 8.4 V")];Zt("plug",(t)=>{let e=new oe;e.position.set(-97,bt+3.2,-56),q(e,Pt(7,2.6,8.4,1),fe,-1.5,0,0),q(e,Pt(7,6,11,1.6),mt(15921902,0.5),-8,0,0),q(e,new _i(new gi([[-9,0,-4],[-9,1,-14],[-6,0,-30],[6,-1,-52]].map(el)),40,1.8,12),mt(15921902,0.5)),t.add(e)});Zt("chled",(t)=>q(t,Pt(2.4,1.2,1.6),mt(16724016,0.3,0,{emissive:16719904,emissiveIntensity:3}),-66,bt+2.4,-50));var xy=(t)=>{rs(!1);let e=ei+ti,n=Pe(t,e+0.1,e+1.2)*(1-Pe(t,e+ti+0.1,e+ti+1.2));Lt.plug.children[0].position.set(-97-10*(1-n),bt+3.2+34*(1-n),-56),Lt.plug.visible=n>0.01,Lt.chled.visible=n>0.97},vy=[tl("switch off, batteries in"),[...fo,"0.00",!0,["w_cb","w_cg"],"charger in, wait 10 seconds","",1],tl("charger out again"),os(Us,uo,"7.60","P+ and P-","6.4 to 8.4 V"),os(Us,Kt("bms",Ht,"bm"),"7.60","P+ and B-","6.4 to 8.4 V"),os(Kt("bms",Ht,"bp"),uo,"7.60","B+ and P-","6.4 to 8.4 V")];nl.push({hide:1,h:"",t:"",on:[...Ae,"bms","switch","buck",...Ve(["ps","sb","pg","ip","im","op","om"]),"dmm"],far:1,view:[200,124,12,-50],lab:[],...Ie(fy,{plain:1,spot:[-126,-9,14],cap:[-50,24,-44],before:()=>rs(!0)})},{hide:1,h:"",t:"",on:[...Ae,"plate","dmm"],flip:1,far:1,view:[160,104,7,-18],lab:vp.slice(1,3),...Ie(py,{plain:1,sg:-1,spot:[-72,22,-4],size:1,cap:[26,-4,-36],good:[26,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{hide:1,h:"",t:"",on:["holder","fuse","bms",...Ve(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],...Ie(yp,{plain:1,cap:[-122,24,-76]})},{hide:1,h:"",t:"",on:["holder","cells","dmm"],far:1,view:[176,156,8,-112],lab:[],...Ie(gy,{plain:1,to:An,rest:fo,cap:[-90,24,-66],before:(t)=>Qa((e)=>Pe(t,ei+0.2+e*0.9,ei+1.5+e*0.9))})},{hide:1,h:"",t:"",on:["holder","fuse","bms","cells",...Ve(["mid","hm","hp","fb"]),"dmm"],far:1,view:[164,150,4,-122],lab:[],...Ie(_y,{plain:1,to:An,rest:fo,cap:[-122,24,-76],before:(t)=>Qa((e)=>1-Pe(t,ei+0.2+e*0.9,ei+1.5+e*0.9))})},{hide:1,h:"",t:"",on:[...Ae,...je,...si,"cells","plug","chled","dmm"],far:1,view:[206,166,-2,-112],lab:[],...Ie(vy,{plain:1,to:An,rest:fo,cap:[-112,24,-86],before:xy})});for(let t of nl.slice(0,-6)){let e=t.play.f;t.play.f=(n)=>{rs(!1),Qa(),e(n)}}var lo=(t)=>zi[t].map((e)=>e.id),ns=[lo("drvPower"),lo("drv3v3"),lo("standby"),lo("front"),lo("rear")],Fs=(t)=>Ve(ns.slice(0,t+1).flat()),yy=[94,88,2],co=(t,e,n)=>({h:e,t:n,on:[...Ae,...Fs(t),"iron"],flip:1,view:yy,lab:[],...wi(ns[t],{row:0.4})}),z1=ns.flat(),Za=Bs.flatMap((t,e)=>[`m${e}0`,`m${e}1`]),Bh=[300,158,4],kh=Bs.map(([t,e,n])=>[t,e,14,n]),ap=(t)=>Pn(t,-2.9),by=[["J16","R13","00.4","pin 32 to AIN1"],["F6","R4","00.4","RX2 to AIN1"],["E6","R14","00.5","pin 4 to STBY"],["R13","R12","1","AIN1 and AIN2"],["X11","X12","1","VM and VCC"],["X2","X3","1","VM and VCC"]].map(([t,e,n,i])=>[ap(t),ap(e),n,n!="1",[],i]),Gn=[{h:"Battery power to the drivers",t:de(["Batteries <b>out</b>. Take the ESP32 and drivers out too.",dy,"Use the <b>thick</b> red and black wire. Solder each end onto the leg or the bare wire."])+Cn(ns[0])+De("VM gets battery power. It sits right beside VCC, which gets only 3.3V. The solder must not touch both."),...{},...(({h:t,t:e,...n})=>n)(co(0,"",""))},co(1,"3.3V to the drivers",de(["Same side. Use rainbow wires: cut off the plugs and take off 3 mm of plastic.","Any color is fine. Orange is only for the picture.","Two wires can share one leg."])+Cn(ns[1])+mn("PWMA and PWMB stay on 3.3V all the time. The ESP32 controls the speed with the other pins.")),co(2,"The on signal",de(["One wire goes from the ESP32 to driver 2, and one more from there to driver 1.","With this signal the motors stay off until the ESP32 is ready."])+Cn(ns[2])),co(3,"Signals for the front wheels",de(["4 thin wires from the back row of the ESP32 to driver 1.","Do one wire, then check it on the picture, then do the next."])+Cn(ns[3])),co(4,"Signals for the rear wheels",de(["4 thin wires from the front row of the ESP32 to driver 2."])+Cn(ns[4])+De("RX2 is pin 16 and TX2 is pin 17. Do not use RX0 or TX0.")),{h:"Check all the wires",t:de(["Nothing plugged in, batteries out. Multimeter on <b>200 Ω</b>.","Press the gold button. It shows <b>one place at a time</b>, and you tell it what your multimeter shows.","You can stop any time. Your ticks are saved."])+De("Do not skip the second half. Battery power on a 3.3V pin breaks the ESP32 and the drivers."),on:[...Ae,...Fs(4),"dmm"],flip:1,far:1,view:[158,92,2,-18],lab:[],...Ie(by,{sg:-1,spot:[-72,22,-4],size:1,cap:[0,-4,-34],good:[0,-4,-45],rest:[[-44,19,-10],[-44,19,-18]]})},{h:"Prepare the 4 motors",t:de(["Each motor has 2 small copper tabs. They <b>break easily</b>.","Solder one small capacitor marked <b>104</b> across the 2 tabs.","Solder a red wire to tab 1 and a black wire to tab 2, about 20 cm each. On all 4 motors, tab 1 is the same side.","Put hot glue over the tabs and the wires, so nothing pulls on them."])+mn("The 104 capacitor has no direction."),on:[...Ae,...Fs(4),"motors","mcaps"],far:1,view:Bh,lab:kh,play:{d:3.2,f:(t)=>{Lt.motors.children.forEach((e,n)=>{e.position.y=bt+45*(1-Pe(t,n*0.25,n*0.25+0.8))}),Lt.mcaps.children.forEach((e,n)=>{e.visible=t>1.5+n*0.3,e.position.x=Bs[n][1]+(Bs[n][1]<0?1:-1)*(36.5+22*(1-Pe(t,1.5+n*0.3,2.2+n*0.3)))})}}},{h:"Connect the motors",t:de(["Solder the motor wires on the underside, in column <b>A</b> there. The names in the table are underside letters.","Front is the end of the car with the white lights.","Hot glue the 8 wires to the edge of the board."])+Cn(Za)+mn("If a wheel turns the wrong way later, we change it in the software. You do not have to solder again."),on:[...Ae,...Fs(4),"motors","mcaps",...Ve(Za)],far:1,view:Bh,lab:kh,...wi(Za,{cap:[0,14,60]})},{h:"Plug in the drivers and switch on",t:de(["Switch off. Push in the <b>ESP32</b> and <b>both drivers</b>. The gold part on each driver is closest to you, and PWMA is beside the ESP32.","Put the car on something, so the wheels hang free.","Batteries in, switch on. Hold a finger near the drivers for 10 seconds.","Measure on 20 V."])+ii([["5V row, GND row","4.8 to 5.2"],["3V3 row, GND row","3.2 to 3.4"]])+mn("The motors do <b>not</b> turn yet. That is right, because there is no software on the ESP32.")+De("If a driver gets hot, switch off at once and check its direction."),on:[...Ae,...Fs(4),"motors","mcaps",...Ve(Za),"esp","drv","led"],far:1,view:Bh,lab:kh,play:{d:4.4,f:(t)=>{ki(Lt.esp,22*(1-Pe(t,0.3,1.4))),Th("drv").forEach((e,n)=>{e.position.y=12.5+22*(1-Pe(t,1.2+n*0.6,2.3+n*0.6))}),Lt.led.visible=t>3.5}}}],is=["wl","wl2","ws2","ws"],br=["rg2","rg","rs2","rs"],ri=[...Ae,...Fs(4)],$a=[170,124,22],Sy=[[ja("L3"),ja("F2"),"1.5 to 2.0V"]],yn=[{h:"Resistors on the 4 lights",t:de(["Each light has a <b>long leg</b> (plus) and a <b>short leg</b> (minus).","2 white lights: solder a <b>330 ohm</b> resistor to the <b>short</b> leg.","2 red lights: solder a <b>330 ohm</b> resistor to the <b>long</b> leg.","Put heat shrink over every leg."])+mn("Measure one resistor on 2000 ohm. It shows about 330.")+De("Never connect a light without its resistor."),on:[...ri,"white","redl","r330"],far:1,view:$a,lab:[["2 white, front",-50,6,74],["2 red, back",50,6,74]],play:{d:2.6,f:(t)=>{for(let e of["white","redl"])ki(Lt[e],40*(1-Pe(t,e=="white"?0:0.3,e=="white"?0.9:1.2)));Lt.r330.visible=t>1.2,ki(Lt.r330,25*(1-Pe(t,1.2,2.2)))}}},{h:"Connect the white lights",t:de(["Batteries out. Hole names are on the <b>top</b> side.","Join the 2 long legs with a wire, then go to hole <b>B4</b>, the 5V row.","Join the free ends of the 2 resistors, then go to hole <b>I5</b>.","Underneath, make a small solder bridge from this hole to the ESP32 leg beside it: <b>P5 to P6</b> in underside letters."])+Cn(is)+mn("White lights need 5V to shine well. Pin 18 switches them."),on:[...ri,"white","redl","r330","bridges",...Ve(is)],far:1,view:$a,lab:[["2 white, front",-50,6,80]],...wi(is,{cap:[0,14,46]})},{h:"Connect the red lights",t:de(["Join the 2 short legs with a wire, then go to hole <b>K2</b>, the GND row.","Join the free ends of the 2 resistors, then go to hole <b>J5</b>.","Underneath, bridge <b>O5 to O6</b> in underside letters."])+Cn(br)+De("I5 and J5 are next to each other. Their bridges must not touch."),on:[...ri,"white","redl","r330","bridges",...Ve(is),...Ve(br)],far:1,view:$a,lab:[["2 red, back",50,6,80]],...wi(br,{cap:[0,14,46]})},{h:"Add the battery check",t:de(["2 resistors stand on the board, on the <b>top</b> side.","<b>33k</b>: from L4, the BAT row, to <b>L3</b>.","<b>10k</b>: from the same hole <b>L3</b> to L2, the GND row.","Underneath, one thin wire from the resistors to pin 34: <b>M3 to M16</b> in underside letters."])+mn("Measure them before you solder: 33k shows about 33, and 10k shows about 10, on 200k.")+De("Do not swap them. The other way around, pin 34 gets more than 6V and breaks."),on:[...ri,"rsense","w_n1"],lab:[["33k",ue(12)-7,13,ve(15)],["10k",ue(12)+7,13,ve(17)]],play:{d:3.2,f:(t)=>{Lt.rsense.children.forEach((e,n)=>{e.position.y=26*(1-Pe(t,0.2+n*0.9,1.4+n*0.9))}),Lt.w_n1.visible=t>2.4}}},{h:"Test the battery check",t:de(["ESP32 and drivers <b>out</b>. Batteries in, switch on.","Red tip on L3, black tip on the GND row, on 20 V."])+ii([["L3, GND row","1.5 to 2.0"]])+De("If it shows more than 3, switch off. The 2 resistors are swapped. Do not plug in the ESP32."),on:[...ri,"rsense","w_n1","probes"],lab:[],...uy(Sy,{cap:[0,24,ve(4)]})},{h:"Test the 2 white lights",t:de(["Switch off. ESP32 still out.","Push a short jumper wire between socket hole <b>I6</b> and socket hole <b>B6</b>, which is GND.","Switch on. Both <b>white</b> lights turn on. Switch off.","Take the jumper wire out. The red lights get their test later, with the software."])+De("Never leave this jumper wire in when you plug in the ESP32."),on:[...ri,"white","redl","r330","bridges","glow",...Ve(is),...Ve(br)],far:1,view:$a,lab:[["I6 to B6",ue(5),14,ve(13)]],play:{d:2.4,f:(t)=>{Lt.glow.children.forEach((e,n)=>{e.visible=n<2&&t>1.2})}}},{h:"First charge",t:de(["Switch <b>off</b>. Batteries in.","Plug your 5V 2A charger into the USB-C port of the <b>charging board</b>, not the ESP32.","One light on the charging board shows that it charges. The other one shows that it is full.","Your board is the 2A version, so a full charge takes about 3 hours. The board and the charger get warm.","Stay in the room for the first charge, and touch the batteries every 10 minutes."])+ii([["B+, B-, when full","8.3 to 8.4"],["BM, B-, when full","4.1 to 4.2"]])+De("Warm is fine. If a battery gets <b>hot</b>, pull out the charger. Never charge on a bed or near paper.")+mn("All the wiring is done. The next part is the software and your Xbox controller."),on:[...Ae,"holder","cells","fuse","bms","switch","buck","charge","usb",...si],far:1,view:es,lab:[Rn("Switch off",-46,56,14),Rn("Charging board",-76,-72,4)],play:{d:2.4,f:(t)=>{Lt.usb.position.set(-97.5-40*(1-Pe(t,0.3,1.5)),bt+3.2,-56)}}}],ho="Batteries, ESP32 and drivers <b>out</b>. Dial on <b>200 Ω</b>.",po=(t,e)=>t.findIndex((n)=>n.h.startsWith(e)),il={2:[],3:[],4:[]},Hn=(t,...e)=>[[t,"g","ok"],...e.map(([n,i,s])=>[n,"r","bad",i,s])],me=(t,e,n,i,s,r)=>({a:[t,e],b:[n,i],q:s,more:r}),lp=(t,e)=>ro(`${t} and ${e} are joined. Do <b>not</b> put in the batteries. Look for solder or a loose wire between them, and send me a photo.`),cp=["A minus number","First check the tips: red on the first name, black on the second. If they are right, a battery is the <b>wrong way around</b>. Take both batteries out now."];{let t=(i)=>po(nl,"Measure "+i),e=il[2],n=(i,s,r,o,a,l)=>e.push({k:i,n:s,g:r,step:t(o),s:t(o),set:a,items:l});n("tips","The multimeter itself",xr,1,"Dial on <b>200 Ω</b>.",[me("Tip","red","Tip","touching each other",ni("The multimeter is not on 200 Ω, a wire is in the wrong hole, or its battery is empty.")),me("Tip","red","Tip","apart",ro("The 2 tips still touch each other. Take them apart."))]),n("holder","Battery and charging wires",xr,2,ho+" Fuse in.",[me("Gold","holder, red wire end","B+","blue board",ni("Check the <b>fuse</b> first: a 5A fuse is inside and the cap is screwed in fully.","batt")),me("Spring","holder, red wire end","B-","blue board",ni("Solder the <b>black</b> wire of the holder again on B-.")),me("Gold","holder, other end","BM","blue board",ni("Solder the <b>white</b> wire again on the gold contact and on BM.")),me("BAT","charging board","P+","blue board",ni("Solder the red wire again on BAT and on P+.")),me("GND","charging board","P-","blue board",ni("Solder the black wire again on GND and on P-."))]),n("switch","Switch and 5V module",xr,3,ho,[me("P+","blue board","IN+","5V module",ni("One of the wires, or the switch, has no contact.","plus"),"Switch <b>on</b>."),me("P+","blue board","IN+","5V module",ro("Press the other side of the switch and test again. Still a number? Then the 2 switch tabs touch each other."),"Switch <b>off</b>."),me("P-","blue board","IN-","5V module",ni("One of the black wires has no contact.","minus"))]),n("sbat","Battery side",Xa,4,ho+" Switch <b>off</b>. The number may jump first, so wait 2 seconds.",[["B+","B-"],["BM","B-"],["B+","BM"],["P+","P-"]].map(([i,s])=>me(i,"blue board",s,"blue board",lp(i,s)))),n("sboard","Rows of the solder board",Xa,5,ho+" Turn the board over, X at the USB end. Wait 2 seconds each time.",[["K4","BAT","K2","GND"],["D4","5V","D2","GND"],["J4","BAT","F4","5V"],["E10","3V3","E2","GND"],["L4","BAT","H10","3V3"],["C4","5V","C10","3V3"]].map(([i,s,r,o])=>me(Ne(i),s+" row",Ne(r),o+" row",lp(`The ${s} row`,`the ${o} row`)))),n("vbat","Batteries",Ns,6,"Only when every no-touch check was good. ESP32 and drivers <b>out</b>, switch <b>off</b>. Dial on <b>20 DCV</b>, then put in the batteries. The 2 tips must never touch each other.",[me("B+","blue board","B-","blue board",Hn("6.4 to 8.4",["Lower than 6.4, or 0","A battery is empty, or it does not touch its contacts. Do not plug in the charger.","cell"],cp)),me("BM","blue board","B-","blue board",Hn("3.2 to 4.2",["Lower than 3.2, or 0","The battery between B- and BM is empty, or it does not touch its contacts. Do not plug in the charger.","cell"],cp)),me("P+","blue board","P-","blue board",Hn("6.4 to 8.4",["Lower, like 2.5","If B+ and BM were good, the blue board is asleep. The charger wakes it up.","wake"]))]),n("v5","5V module",Ns,7,"ESP32 and drivers <b>out</b>. Dial on <b>20 DCV</b>. Switch <b>on</b>.",[me("IN+","5V module","IN-","5V module",Hn("6.4 to 8.4",["0, or much lower","Press the other side of the switch and test again. Still 0? Then a wire between P+ and IN+ has no contact. Take the batteries out first.","plus"],["A minus number","First check the tips. If they are right, IN+ and IN- are swapped. Switch off and tell me."])),me("OUT+","5V module","OUT-","5V module",Hn("4.8 to 5.2",["Above 5.2","Switch off now. Do <b>not</b> plug in the ESP32. Tell me the number."],["Lower than 4.8, or 0","Switch off. IN and OUT may be swapped: read the names on the back of the module again. If they are right, tell me the number."]))]),n("vesp","ESP32 with battery power",Ns,8,"Switch off, push in the ESP32, <b>no USB cable</b>, then switch <b>on</b>. Dial on <b>20 DCV</b>.",[me("3V3","ESP32, front row","GND","ESP32, back row",Hn("3.2 to 3.4",["Something else","Switch off and take the ESP32 out. Tell me the number."])),me("VIN","ESP32, back row","GND","ESP32, front row",Hn("4.8 to 5.2",["Something else","Switch off and take the ESP32 out. Measure OUT+ and OUT- of the 5V module again."]))])}{let t=il[3],e=[...Ae,...Fs(4)],n=po(Gn,"Check all"),i=po(Gn,"Connect the motors"),s=po(Gn,"Plug in");for(let r of Eh)t.push(ao(r,n,Gn.length,3)),Gn.push(oo(r,e));Zt("mstub",(r)=>zi.motors.forEach(([,o,,a])=>[o,a].forEach((l,c)=>{let[h,d,u]=Pn(l,-2.6);q(r,new _i(new gi([[h,d,u],[h+5,d-2.4,u],[h+12,d-1,u*1.12],[h+34,d+3,u*1.5]].map(el)),30,0.85,8),mt(hp[c?"black":"red"],0.45)),q(r,new Bn(1.1,12,8),xn,h,d,u)}))),t.push({...ao(Oa,i,Gn.length,0,ho+" Turn the board over. The wheels must stand still."),items:Oa.p.map(([r,o,a,l])=>me(Ne(r),o,Ne(a),l,[["A number, 01.0 to 40.0","g","ok"],["Only a 1","r","bad",`Turn this wheel a little and test again. Still a 1? A wire is loose at <b>${Ne(r)}</b>, at <b>${Ne(a)}</b>, or on the motor tabs. Solder it again.`],["Below 01.0, like the tips together","r","bad",`<b>${Ne(r)}</b> and <b>${Ne(a)}</b> touch each other, or the 2 motor tabs do. Look for solder or a loose strand. This can break the driver.`]]))}),Gn.push(oo(Oa,[...e,"mstub"],{read:"05.2",good:"01.0 to 40.0"})),t.push(ao(Ah,i,Gn.length)),Gn.push(oo(Ah,[...e,"mstub"])),t.push({k:"von",n:"Everything plugged in",g:Ns,step:s,s:Gn.length,set:"ESP32 and both drivers in, wheels in the air, <b>no USB cable</b>. Dial on <b>20 DCV</b>. Switch <b>on</b>.",items:[me("3V3","ESP32, front row","GND","ESP32, back row",Hn("3.2 to 3.4",["Something else","Switch off at once. Take both drivers out and measure again. Tell me both numbers."])),me("VIN","ESP32, back row","GND","ESP32, front row",Hn("4.8 to 5.2",["Something else","Switch off at once. Take both drivers out and measure again. Tell me both numbers."]))]}),Gn.push({hide:1,h:"",t:"",on:[...e,...je,...si,"cells","esp","drv","led","dmm"],far:1,view:[164,96,6,-20],lab:[],...Ie([[ss(0,Si),ss(1,Bi),"3.30",!0,[],"3V3 and GND","3.2 to 3.4 V"],[ss(0,Bi),ss(1,Si),"5.02",!0,[],"VIN and GND","4.8 to 5.2 V"]],{to:An,plain:1,spot:[-74,-9,2],size:1,cap:[0,14,-40],good:[0,14,-32],rest:[[-44,-6,14],[-44,-6,24]],before:()=>{ki(Lt.esp,0),Th("drv").forEach((r)=>ki(r,12.5)),Lt.led.visible=!0,rs(!0)}})})}{let t=il[4],e=(l)=>po(yn,l),n=[222,140,14,-28],i={spot:[-108,-9,26],cap:[0,24,-46],good:[0,24,-36],plain:1};Zt("rlegs",(l)=>{for(let c of[...Oe.w.map((h)=>h+8),...Oe.r.map((h)=>h-8)])q(l,Xt(0.35,13),fe,c,bt+3,62).rotation.z=Ot/2}),Zt("rloose",(l)=>[[-20,dp],[20,fp]].forEach(([c,h])=>{Ka(l,c,bt+3,48,h).rotation.z=Ot/2,q(l,Xt(0.35,24),fe,c,bt+3,48).rotation.z=Ot/2}));let s=(l,c)=>[[l-c,bt+3.4,62],[l+c,bt+3.4,62]],r=(l,c)=>[[l,"g","ok"],["Only a 1","r","bad","The tips do not touch bare metal, or the dial is on the wrong number. Press harder and check the dial. Still a 1? Use a new resistor."],["Another number","r","bad",c]];t.push({k:"r330",n:"The 4 light resistors",g:Fh,step:e("Resistors"),s:yn.length,set:"Lights not connected yet. Dial on <b>2000</b> in the Ω part.",items:["White light 1","White light 2","Red light 1","Red light 2"].map((l)=>me("Leg 1",l+", resistor","Leg 2","same resistor",r("310 to 350","This is not a 330 ohm resistor. Do not use it. Take the right one and measure it first.")))}),yn.push({hide:1,h:"",t:"",on:[...ri,"white","redl","r330","rlegs","dmm"],far:1,view:n,lab:[],...Ie([...Oe.w.map((l)=>l+8),...Oe.r.map((l)=>l-8)].map((l,c)=>[...s(l,5),"330",!0,[],["white light 1","white light 2","red light 1","red light 2"][c],"310 to 350"]),{...i,to:11})});let o=[...ri,"white","redl","r330","bridges"],a=(l,c,h,d,u)=>{t.push({k:l,n:c,g:xr,step:d,s:yn.length,set:Uh+" Board with the letters up.",items:h.map((g)=>{let[_,b]=[Vn[g].from,Vn[g].to].map((p)=>p.includes(", ")?[p.split(", ")[0],p.split(", ").slice(1).join(", ")]:[p,"solder board"]);return me(_[0],_[1],b[0],b[1],ni("This wire has no contact. Solder it again at both ends."))})}),yn.push({hide:1,h:"",t:"",on:[...o,...u,"dmm"],far:1,view:n,lab:[],...Ie(h.map((g)=>[Vn[g].a,Vn[g].b,"00.4",!0,["w_"+g],`${Vn[g].from} to ${Vn[g].to}`]),i)})};a("white","White light wires",is,e("Connect the white"),Ve(is)),a("red","Red light wires",br,e("Connect the red"),[...Ve(is),...Ve(br)]);for(let l of[Vf,Wf])t.push(ao(l,e("Connect the red"),yn.length)),yn.push(oo(l,[...ri,"bridges"]));t.push({k:"rsense",n:"The 33k and the 10k",g:Fh,step:e("Add the battery"),s:yn.length,set:"Measure them <b>before</b> you solder them in. Dial on <b>200k</b> in the Ω part.",items:[me("Leg 1","33k resistor","Leg 2","same resistor",r("31 to 35","This is not the 33k. About 10 means that you hold the 10k. Do not mix them.")),me("Leg 1","10k resistor","Leg 2","same resistor",r("09 to 11","This is not the 10k. About 33 means that you hold the 33k. Do not mix them."))]}),yn.push({hide:1,h:"",t:"",on:[...ri,"rloose","dmm"],far:1,view:n,lab:[["33k",-20,2,58],["10k",20,2,58]],...Ie([[-20,"33.0","33k resistor","31 to 35"],[20,"10.0","10k resistor","09 to 11"]].map(([l,c,h,d])=>[[l-9,bt+3.4,48],[l+9,bt+3.4,48],c,!0,[],h,d]),{...i,to:13})}),t.push({k:"v34",n:"Battery check, pin 34",g:Ns,step:e("Test the battery"),s:yn.length,set:"ESP32 and drivers <b>out</b>. Batteries in, switch <b>on</b>. Dial on <b>20 DCV</b>.",items:[me("L3","the 2 resistors, top side","F2","GND row, top side",Hn("1.45 to 2.0",["Above 2.0","Switch off. The 33k and the 10k may be swapped. Do <b>not</b> plug in the ESP32."],["Lower, or 0","Is the switch on? Then one leg of the 33k, at L4 or L3, has no contact. Switch off and solder it again."]))]}),yn.push({hide:1,h:"",t:"",on:[...ri,"rsense","dmm"],far:1,view:[134,92,5,-20],lab:[],...Ie([[ja("L3"),ja("F2"),"1.77",!0,[],"L3 and the GND row","1.45 to 2.0 V"]],{plain:1,to:An,spot:[-64,-9,6],scale:0.54,size:0.9,cap:[14,14,-40],good:[14,14,-32],rest:[[-40,-6,12],[-40,-6,20]],before:()=>Lt.rsense.children.forEach((l)=>ki(l,0))})}),t.push({k:"full",n:"Fully charged batteries",g:Ns,step:e("First charge"),s:yn.length,set:"Charger out, switch <b>off</b>. Dial on <b>20 DCV</b>.",items:[me("B+","blue board","B-","blue board",Hn("8.2 to 8.4",["Lower than 8.2","Not full yet. Plug the charger in again, stay beside it, and measure in 30 minutes."],["Above 8.5","Take both batteries out and do not charge again. Tell me the number."])),me("BM","blue board","B-","blue board",Hn("4.1 to 4.2",["Lower than 4.1","If B+ is full but BM is not, the 2 batteries are not equal. Tell me both numbers."],["Above 4.25","Take both batteries out and do not charge again. Tell me the number."]))]}),yn.push({hide:1,h:"",t:"",on:[...Ae,...je,...si,"cells","dmm"],far:1,view:Ja,lab:[],...Ie([[Kt("bms",Ht,"bp"),Kt("bms",Ht,"bm"),"8.35",!0,[],"B+ and B-","8.2 to 8.4 V"],[Kt("bms",Ht,"mid"),Kt("bms",Ht,"bm"),"4.17",!0,[],"BM and B-","4.1 to 4.2 V"]],{plain:1,to:An,cap:[-112,24,-76],before:()=>{rs(!1),Qa()}})})}var bp=document.body.dataset.part,Sp={2:nl,3:Gn,4:yn}[bp];Lt.usb.scale.setScalar(0.95);var My=Sh({G:wh,P:Lt,loose:{},tags:[],STEPS:Sp,area:210,matSize:[460,260],onPlay:(t,e)=>dispatchEvent(new CustomEvent("guide",{detail:[t,e]}))});window.B1=Object.assign(Xf(My),{X:Sp.filter((t)=>!t.hide).map((t)=>[t.h,t.t]),fault:Jf,LEAD:ei,DM:ti,CHECKS:il[bp]});})();
