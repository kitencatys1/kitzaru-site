(()=>{var Sm=Object.defineProperty;var po=(n,t)=>{for(var e in t)Sm(n,e,{get:t[e],enumerable:!0})};var Gd=0,Ch=1,Vd=2;var _a=1,Hd=2,Cr=3,Ss=0,Cn=1,Je=2,Xs=0,Pr=1,Ph=2,Ih=3,Lh=4,yl=5;var qs=100,Wd=101,Xd=102,qd=103,Yd=104,Zd=200,Ml=201,Jd=202,$d=203,Dh=204,va=205,Kd=206,jd=207,Qd=208,tf=209,ef=210,nf=211,sf=212,rf=213,af=214,Ho=0,Wo=1,Xo=2,_r=3,qo=4,Yo=5,Zo=6,Jo=7,Nh=0,of=1,lf=2,Fi=0,Uh=1,Fh=2,Oh=3,Bh=4,kh=5,zh=6,Gh=7;var Vh=300,is=301,bs=302,ya=303,Ma=304,vr=1e3,ei=1001,$o=1002,Ue=1003,Sl=1004;var Hh=1005;var Qe=1006,cf=1007;var yi=1008;var Pn=1009,Wh=1010,Xh=1011,Ir=1012,bl=1013,Vn=1014,si=1015,Sn=1016,wl=1017,Tl=1018,Ys=1020,qh=35902,Yh=35899,Zh=1021,Jh=1022,Hn=1023,Ii=1026,Oi=1027,Sa=1028,Al=1029,ws=1030,El=1031;var Rl=1033,ba=33776,wa=33777,Ta=33778,Aa=33779,Cl=35840,Pl=35841,Il=35842,Ll=35843,Dl=36196,Nl=37492,Ul=37496,Fl=37488,Ol=37489,Ea=37490,Bl=37491,kl=37808,zl=37809,Gl=37810,Vl=37811,Hl=37812,Wl=37813,Xl=37814,ql=37815,Yl=37816,Zl=37817,Jl=37818,$l=37819,Kl=37820,jl=37821,Ql=36492,tc=36494,ec=36495,nc=36283,ic=36284,Ra=36285,sc=36286;var na=2300,Ko=2301,zo=2302,bh=2303,wh=2400,Th=2401,Ah=2402;var hf=3200;var $h=0,uf=1,ri="",on="srgb",Vs="srgb-linear",ia="linear",me="srgb";var Go=7680;var df=519,ff=512,pf=513,mf=514,Ca=515,gf=516,xf=517,Kh=518,jh=519,Qh=35044;var Zs="300 es",ni=2e3,sa=2001;function bm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var wm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wm.Float16Array=Float16Array);function Tm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function yr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _f(){let n=yr("canvas");return n.style.display="block",n}var md={},Mr=null;function ra(...n){let t="THREE."+n.shift();Mr?Mr("log",t,...n):console.log(t,...n)}function vf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function zt(...n){n=vf(n);let t="THREE."+n.shift();if(Mr)Mr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Bt(...n){n=vf(n);let t="THREE."+n.shift();if(Mr)Mr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Pi(...n){let t=n.join(" ");t in md||(md[t]=!0,zt(...n))}function yf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Mf={[Ho]:Ho,[Xo]:Zo,[qo]:qo,[_r]:Yo,[Wo]:Wo,[Zo]:Xo,[Jo]:Jo,[Yo]:_r},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var th=Math.PI/180,jo=180/Math.PI;function Js(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function Am(n,t){return(n%t+t)%t}function eh(n,t,e){return(1-e)*n+e*t}function rc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ac(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function bf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],g=r[a+1],x=r[a+2],M=r[a+3];if(d!==M||l!==h||c!==g||u!==x){let f=l*h+c*g+u*x+d*M;f<0&&(h=-h,g=-g,x=-x,M=-M,f=-f);let m=1-o;if(f<.9995){let w=Math.acos(f),P=Math.sin(w);m=Math.sin(m*w)/P,o=Math.sin(o*w)/P,l=l*m+h*o,c=c*m+g*o,u=u*m+x*o,d=d*m+M*o}else{l=l*m+h*o,c=c*m+g*o,u=u*m+x*o,d=d*m+M*o;let w=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=w,c*=w,u*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],g=r[a+2],x=r[a+3];return t[e]=o*x+u*d+l*g-c*h,t[e+1]=l*x+u*h+c*d-o*g,t[e+2]=c*x+u*g+o*h-l*d,t[e+3]=u*x-o*d-l*h-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),g=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*g*x,this._y=c*g*d-h*u*x,this._z=c*u*x+h*g*d,this._w=c*u*d-h*g*x;break;case"YXZ":this._x=h*u*d+c*g*x,this._y=c*g*d-h*u*x,this._z=c*u*x-h*g*d,this._w=c*u*d+h*g*x;break;case"ZXY":this._x=h*u*d-c*g*x,this._y=c*g*d+h*u*x,this._z=c*u*x+h*g*d,this._w=c*u*d-h*g*x;break;case"ZYX":this._x=h*u*d-c*g*x,this._y=c*g*d+h*u*x,this._z=c*u*x-h*g*d,this._w=c*u*d+h*g*x;break;case"YZX":this._x=h*u*d+c*g*x,this._y=c*g*d+h*u*x,this._z=c*u*x-h*g*d,this._w=c*u*d-h*g*x;break;case"XZY":this._x=h*u*d-c*g*x,this._y=c*g*d-h*u*x,this._z=c*u*x+h*g*d,this._w=c*u*d+h*g*x;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>d){let g=2*Math.sqrt(1+i-o-d);this._w=(u-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>d){let g=2*Math.sqrt(1+o-i-d);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+d-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nh.copy(this).projectOnVector(t),this.sub(nh)}reflect(t){return this.sub(nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new W,gd=new Fe,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],g=i[5],x=i[8],M=s[0],f=s[3],m=s[6],w=s[1],P=s[4],A=s[7],R=s[2],S=s[5],p=s[8];return r[0]=a*M+o*w+l*R,r[3]=a*f+o*P+l*S,r[6]=a*m+o*A+l*p,r[1]=c*M+u*w+d*R,r[4]=c*f+u*P+d*S,r[7]=c*m+u*A+d*p,r[2]=h*M+g*w+x*R,r[5]=h*f+g*P+x*S,r[8]=h*m+g*A+x*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,g=c*r-a*l,x=e*d+i*h+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=d*M,t[1]=(s*c-u*i)*M,t[2]=(o*i-s*a)*M,t[3]=h*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=g*M,t[7]=(i*l-c*e)*M,t[8]=(a*e-i*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ih.makeScale(t,e)),this}rotate(t){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ih.makeRotation(-t)),this}translate(t,e){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ih.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ih=new Gt,xd=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Em(){let n={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vs]:{primaries:t,whitePoint:i,transfer:ia,toXYZ:xd,fromXYZ:_d,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:i,transfer:me,toXYZ:xd,fromXYZ:_d,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),n}var ne=Em();function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ir,Qo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ir===void 0&&(ir=yr("canvas")),ir.width=t.width,ir.height=t.height;let s=ir.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ir}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(es(e[i]/255)*255):e[i]=es(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rm=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sh(s[a].image)):r.push(sh(s[a]))}else r=sh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function sh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Cm=0,rh=new W,yn=class n extends Li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ei,s=ei,r=Qe,a=yi,o=Hn,l=Pn,c=n.DEFAULT_ANISOTROPY,u=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Js(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vr:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case $o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vr:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case $o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Vh;yn.DEFAULT_ANISOTROPY=1;var ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],g=l[5],x=l[9],M=l[2],f=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-M)<.01&&Math.abs(x-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+M)<.1&&Math.abs(x+f)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,A=(g+1)/2,R=(m+1)/2,S=(u+h)/4,p=(d+M)/4,b=(x+f)/4;return P>A&&P>R?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=S/i,r=p/i):A>R?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=S/s,r=b/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=p/r,s=b/r),this.set(i,s,r,e),this}let w=Math.sqrt((f-x)*(f-x)+(d-M)*(d-M)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(f-x)/w,this.y=(d-M)/w,this.z=(h-u)/w,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends Li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends tl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},aa=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,u,d,h,g,x,M,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,d,h,g,x,M,f)}set(t,e,i,s,r,a,o,l,c,u,d,h,g,x,M,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=g,m[7]=x,m[11]=M,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),a=1/sr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,g=a*d,x=o*u,M=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=g+x*c,e[5]=h-M*c,e[9]=-o*l,e[2]=M-h*c,e[6]=x+g*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,g=l*d,x=c*u,M=c*d;e[0]=h+M*o,e[4]=x*o-g,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=g*o-x,e[6]=M+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,g=l*d,x=c*u,M=c*d;e[0]=h-M*o,e[4]=-a*d,e[8]=x+g*o,e[1]=g+x*o,e[5]=a*u,e[9]=M-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,g=a*d,x=o*u,M=o*d;e[0]=l*u,e[4]=x*c-g,e[8]=h*c+M,e[1]=l*d,e[5]=M*c+h,e[9]=g*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,g=a*c,x=o*l,M=o*c;e[0]=l*u,e[4]=M-h*d,e[8]=x*d+g,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=g*d+x,e[10]=h-M*d}else if(t.order==="XZY"){let h=a*l,g=a*c,x=o*l,M=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+M,e[5]=a*u,e[9]=g*d-x,e[2]=x*d-g,e[6]=o*u,e[10]=M*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pm,t,Im)}lookAt(t,e,i){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ps.crossVectors(i,Bn),ps.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ps.crossVectors(i,Bn)),ps.normalize(),mo.crossVectors(Bn,ps),s[0]=ps.x,s[4]=mo.x,s[8]=Bn.x,s[1]=ps.y,s[5]=mo.y,s[9]=Bn.y,s[2]=ps.z,s[6]=mo.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],g=i[13],x=i[2],M=i[6],f=i[10],m=i[14],w=i[3],P=i[7],A=i[11],R=i[15],S=s[0],p=s[4],b=s[8],U=s[12],I=s[1],F=s[5],G=s[9],D=s[13],V=s[2],q=s[6],j=s[10],H=s[14],tt=s[3],Y=s[7],nt=s[11],bt=s[15];return r[0]=a*S+o*I+l*V+c*tt,r[4]=a*p+o*F+l*q+c*Y,r[8]=a*b+o*G+l*j+c*nt,r[12]=a*U+o*D+l*H+c*bt,r[1]=u*S+d*I+h*V+g*tt,r[5]=u*p+d*F+h*q+g*Y,r[9]=u*b+d*G+h*j+g*nt,r[13]=u*U+d*D+h*H+g*bt,r[2]=x*S+M*I+f*V+m*tt,r[6]=x*p+M*F+f*q+m*Y,r[10]=x*b+M*G+f*j+m*nt,r[14]=x*U+M*D+f*H+m*bt,r[3]=w*S+P*I+A*V+R*tt,r[7]=w*p+P*F+A*q+R*Y,r[11]=w*b+P*G+A*j+R*nt,r[15]=w*U+P*D+A*H+R*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],g=t[14],x=t[3],M=t[7],f=t[11],m=t[15],w=l*g-c*h,P=o*g-c*d,A=o*h-l*d,R=a*g-c*u,S=a*h-l*u,p=a*d-o*u;return e*(M*w-f*P+m*A)-i*(x*w-f*R+m*S)+s*(x*P-M*R+m*p)-r*(x*A-M*S+f*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],g=t[11],x=t[12],M=t[13],f=t[14],m=t[15],w=e*o-i*a,P=e*l-s*a,A=e*c-r*a,R=i*l-s*o,S=i*c-r*o,p=s*c-r*l,b=u*M-d*x,U=u*f-h*x,I=u*m-g*x,F=d*f-h*M,G=d*m-g*M,D=h*m-g*f,V=w*D-P*G+A*F+R*I-S*U+p*b;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/V;return t[0]=(o*D-l*G+c*F)*q,t[1]=(s*G-i*D-r*F)*q,t[2]=(M*p-f*S+m*R)*q,t[3]=(h*S-d*p-g*R)*q,t[4]=(l*I-a*D-c*U)*q,t[5]=(e*D-s*I+r*U)*q,t[6]=(f*A-x*p-m*P)*q,t[7]=(u*p-h*A+g*P)*q,t[8]=(a*G-o*I+c*b)*q,t[9]=(i*I-e*G-r*b)*q,t[10]=(x*S-M*A+m*w)*q,t[11]=(d*A-u*S-g*w)*q,t[12]=(o*U-a*F-l*b)*q,t[13]=(e*F-i*U+s*b)*q,t[14]=(M*P-x*R-f*w)*q,t[15]=(u*R-d*P+h*w)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,g=r*u,x=r*d,M=a*u,f=a*d,m=o*d,w=l*c,P=l*u,A=l*d,R=i.x,S=i.y,p=i.z;return s[0]=(1-(M+m))*R,s[1]=(g+A)*R,s[2]=(x-P)*R,s[3]=0,s[4]=(g-A)*S,s[5]=(1-(h+m))*S,s[6]=(f+w)*S,s[7]=0,s[8]=(x+P)*p,s[9]=(f-w)*p,s[10]=(1-(h+M))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),l=sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,u=1/o,d=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=u,di.elements[5]*=u,di.elements[6]*=u,di.elements[8]*=d,di.elements[9]*=d,di.elements[10]*=d,e.setFromRotationMatrix(di),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ni,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),g=(i+s)/(i-s),x,M;if(l)x=r/(a-r),M=a*r/(a-r);else if(o===ni)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===sa)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ni,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),g=-(i+s)/(i-s),x,M;if(l)x=1/(a-r),M=a/(a-r);else if(o===ni)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===sa)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},sr=new W,di=new re,Pm=new W(0,0,0),Im=new W(1,1,1),ps=new W,mo=new W,Bn=new W,vd=new re,yd=new Fe,Mn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yd.setFromEuler(this),this.setFromQuaternion(yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lm=0,Md=new W,rr=new Fe,$i=new re,go=new W,jr=new W,Dm=new W,Nm=new Fe,Sd=new W(1,0,0),bd=new W(0,1,0),wd=new W(0,0,1),Td={type:"added"},Um={type:"removed"},ar={type:"childadded",child:null},ah={type:"childremoved",child:null},oh=!0,lh=!0,Di=class n extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new Mn,i=new Fe,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Gt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=oh,this.matrixWorldAutoUpdate=lh,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(Sd,t)}rotateY(t){return this.rotateOnAxis(bd,t)}rotateZ(t){return this.rotateOnAxis(wd,t)}translateOnAxis(t,e){return Md.copy(t).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sd,t)}translateY(t){return this.translateOnAxis(bd,t)}translateZ(t){return this.translateOnAxis(wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?go.copy(t):go.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(jr,go,this.up):$i.lookAt(go,jr,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),rr.setFromRotationMatrix($i),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Td),ar.child=t,this.dispatchEvent(ar),ar.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Um),ah.child=t,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Td),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,Dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Nm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),g=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh=t}};Di.DEFAULT_UP=new W(0,1,0);var Ge=class extends Di{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fm={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let f=e.getJointPose(M,i),m=this._getHandJoint(c,M);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),g=.02,x=.005;c.inputState.pinching&&h>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ge;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Os={h:0,s:0,l:0};function ch(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var he=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=Am(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ch(a,r,t+1/3),this.g=ch(a,r,t),this.b=ch(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let i=wf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return ne.workingToColorSpace(vn.copy(this),t),Math.round(ie(vn.r*255,0,255))*65536+Math.round(ie(vn.g*255,0,255))*256+Math.round(ie(vn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(vn.copy(this),e);let i=vn.r,s=vn.g,r=vn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=on){ne.workingToColorSpace(vn.copy(this),t);let e=vn.r,i=vn.g,s=vn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Os),fi.s===0&&(fi.h=Os.h),Os.s===0&&(Os.h=fi.h);let i=eh(fi.h,Os.h,e),s=eh(fi.s,Os.s,e),r=eh(fi.l,Os.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new he;he.NAMES=wf;var wr=class extends Di{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},pi=new W,Ki=new W,hh=new W,ji=new W,or=new W,lr=new W,Ad=new W,uh=new W,dh=new W,fh=new W,ph=new ge,mh=new ge,gh=new ge,la=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){pi.subVectors(s,e),Ki.subVectors(i,e),hh.subVectors(t,e);let a=pi.dot(pi),o=pi.dot(Ki),l=pi.dot(hh),c=Ki.dot(Ki),u=Ki.dot(hh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,g=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-g-x,x,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(t,e),mh.fromBufferAttribute(t,i),gh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ph,r.x),a.addScaledVector(mh,r.y),a.addScaledVector(gh,r.z),a}static isFrontFacing(t,e,i,s){return pi.subVectors(i,e),Ki.subVectors(t,e),pi.cross(Ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),pi.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,i),lr.subVectors(r,i),uh.subVectors(t,i);let l=or.dot(uh),c=lr.dot(uh);if(l<=0&&c<=0)return e.copy(i);dh.subVectors(t,s);let u=or.dot(dh),d=lr.dot(dh);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(or,a);fh.subVectors(t,r);let g=or.dot(fh),x=lr.dot(fh);if(x>=0&&g<=x)return e.copy(r);let M=g*c-l*x;if(M<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(lr,o);let f=u*x-g*d;if(f<=0&&d-u>=0&&g-x>=0)return Ad.subVectors(r,s),o=(d-u)/(d-u+(g-x)),e.copy(s).addScaledVector(Ad,o);let m=1/(f+M+h);return a=M*m,o=h*m,e.copy(i).addScaledVector(or,a).addScaledVector(lr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xo.copy(i.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qr),_o.subVectors(this.max,Qr),cr.subVectors(t.a,Qr),hr.subVectors(t.b,Qr),ur.subVectors(t.c,Qr),!xh(Om,cr,hr,ur,_o)))return!1;ms.subVectors(hr,cr),gs.subVectors(ur,hr),Bs.subVectors(cr,ur);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Bs.z,Bs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Bs.z,0,-Bs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Bs.y,Bs.x,0];return xh(e,cr,hr,ur,_o)?(vo.crossVectors(ms,gs),e=[vo.x,vo.y,vo.z],xh(e,cr,hr,ur,_o)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new W,new W,new W,new W,new W,new W,new W,new W],mi=new W,xo=new gi,cr=new W,hr=new W,ur=new W,ms=new W,gs=new W,Bs=new W,Qr=new W,_o=new W,vo=new W,ks=new W,Om=[1,0,0,0,1,0,0,0,1];function xh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ks.fromArray(n,r);let o=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),u=i.dot(ks);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ze=new W,yo=new Zt,Bm=0,Ve=class extends Li{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qh,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?ac(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bf(t,this.array)}};var ca=class extends Ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ha=class extends Ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ii=class extends Ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},km=new gi,ta=new W,_h=new W,xi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):km.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ta,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(_h)),this.expandByPoint(ta.copy(t.center).sub(_h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zm=0,ti=new re,vh=new Di,dr=new W,kn=new gi,ea=new gi,Ri=new W,Mo=new W,So=new W,Ni=class n extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bm(t)?ha:ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,i){return ti.makeTranslation(t,e,i),this.applyMatrix4(ti),this}scale(t,e,i){return ti.makeScale(t,e,i),this.applyMatrix4(ti),this}lookAt(t){return vh.lookAt(t),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ii(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mo.addVectors(this.boundingBox.min,kn.min),So.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Mo),this.boundingBox.expandByPoint(So)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ea.setFromBufferAttribute(o),this.morphTargetsRelative?(Mo.addVectors(kn.min,ea.min),So.addVectors(kn.max,ea.max),kn.expandByPoint(Mo),kn.expandByPoint(So)):(kn.expandByPoint(ea.min),kn.expandByPoint(ea.max))}kn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ri.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ri));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ri.fromBufferAttribute(o,c),l&&(dr.fromBufferAttribute(t,c),Ri.add(dr)),s=Math.max(s,i.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ve(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new W,l[U]=new W;let u=new W,d=new W,h=new W,g=new Zt,x=new Zt,M=new Zt,f=new W,m=new W;function w(U,I,F){c[U]=c[I]=c[F]=1,u.fromBufferAttribute(i,U),d.fromBufferAttribute(i,I),h.fromBufferAttribute(i,F),g.fromBufferAttribute(r,U),x.fromBufferAttribute(r,I),M.fromBufferAttribute(r,F),d.sub(u),h.sub(u),x.sub(g),M.sub(g);let G=1/(x.x*M.y-M.x*x.y);isFinite(G)&&(f.copy(d).multiplyScalar(M.y).addScaledVector(h,-x.y).multiplyScalar(G),m.copy(h).multiplyScalar(x.x).addScaledVector(d,-M.x).multiplyScalar(G),o[U].add(f),o[I].add(f),o[F].add(f),l[U].add(m),l[I].add(m),l[F].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let U=0,I=P.length;U<I;++U){let F=P[U],G=F.start,D=F.count;for(let V=G,q=Math.min(t.count,G+D);V<q;V+=3)w(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let A=new W,R=new W,S=new W,p=new W;function b(U){S.fromBufferAttribute(s,U),p.copy(S);let I=o[U];A.copy(I),A.sub(S.multiplyScalar(S.dot(I))).normalize(),A.lengthSq()===0&&(Math.abs(p.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(p,A).normalize()),R.crossVectors(p,I);let G=R.dot(l[U])<0?-1:1;a.setXYZW(U,A.x,A.y,A.z,G)}for(let U=0,I=i.count;U<I;++U)c[U]&&b(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,g=i.count;h<g;h++)i.setXYZ(h,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,u=new W,d=new W;if(t)for(let h=0,g=t.count;h<g;h+=3){let x=t.getX(h+0),M=t.getX(h+1),f=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,g=e.count;h<g;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ri.fromBufferAttribute(t,e),Ri.normalize(),t.setXYZ(e,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),g=0,x=0;for(let M=0,f=l.length;M<f;M++){o.isInterleavedBufferAttribute?g=l[M]*o.data.stride+o.offset:g=l[M]*u;for(let m=0;m<u;m++)h[x++]=c[g++]}return new Ve(h,u,d)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],g=t(h,i);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let g=c[d];u.push(g.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,g=d.length;h<g;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ua=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=Js()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ed(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ed(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Js()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Rn=new W,da=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?ac(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bf(t,this.data.array)}},yh=new W,Gm=new W,Vm=new Gt,zn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=yh.subVectors(i,e).cross(Gm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Vm.getNormalMatrix(t),s=this.coplanarPoint(yh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hm=0,Hs=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Pr,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=va,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new zn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Zt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ts=new W,Mh=new W,bo=new W,wo=new W,nl=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Mh.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),wo.copy(this.origin).sub(Mh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(bo),o=wo.dot(this.direction),l=-wo.dot(bo),c=wo.lengthSq(),u=Math.abs(1-a*a),d,h,g,x;if(u>0)if(d=a*l-o,h=a*o-l,x=r*u,d>=0)if(h>=-x)if(h<=x){let M=1/u;d*=M,h*=M,g=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),g=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),g=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),g=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),g=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Mh).addScaledVector(bo,h),g}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let i=ts.dot(this.direction),s=ts.dot(ts)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,g=t.z-a.z,x=e.x-a.x,M=e.y-a.y,f=e.z-a.z,m=i.x-a.x,w=i.y-a.y,P=i.z-a.z,A=Math.abs(l),R=Math.abs(c),S=Math.abs(u),p,b,U,I,F,G,D,V,q,j,H,tt;if(A>=R&&A>=S?(U=l,G=d,q=x,tt=m,l>=0?(p=c,b=u,I=h,F=g,D=M,V=f,j=w,H=P):(p=u,b=c,I=g,F=h,D=f,V=M,j=P,H=w)):R>=S?(U=c,G=h,q=M,tt=w,c>=0?(p=u,b=l,I=g,F=d,D=f,V=x,j=P,H=m):(p=l,b=u,I=d,F=g,D=x,V=f,j=m,H=P)):(U=u,G=g,q=f,tt=P,u>=0?(p=l,b=c,I=d,F=h,D=x,V=M,j=m,H=w):(p=c,b=l,I=h,F=d,D=M,V=x,j=w,H=m)),U===0)return null;let Y=p/U,nt=b/U,bt=1/U,Tt=I-Y*G,Qt=F-nt*G,K=D-Y*q,yt=V-nt*q,Et=j-Y*tt,Nt=H-nt*tt,Mt=Et*yt-Nt*K,qt=Tt*Nt-Qt*Et,qe=K*Qt-yt*Tt;if(s){if(Mt<0||qt<0||qe<0)return null}else if((Mt<0||qt<0||qe<0)&&(Mt>0||qt>0||qe>0))return null;let Ut=Mt+qt+qe;if(Ut===0)return null;let _e=bt*(Mt*G+qt*q+qe*tt);return(Ut>0?_e<0:_e>0)?null:this.at(_e/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},il=class extends Hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rd=new re,zs=new nl,To=new xi,Cd=new W,Ao=new W,Eo=new W,Ro=new W,Pd=new W,Id=new W,Ld=new W,Co=new Zt,Po=new Zt,Io=new Zt,Sh=new ge,Lo=new ge,Dd=new W,Do=new W,Ne=class extends Di{constructor(t=new Ni,e=new il){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Lo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(Sh.fromBufferAttribute(a[c],e),o?Lo.addScaledVector(Sh,d):Lo.addScaledVector(Sh.sub(i),d))}i.add(Lo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(To.containsPoint(zs.origin)===!1&&(zs.intersectSphere(To,Cd)===null||zs.origin.distanceToSquared(Cd)>(t.far-t.near)**2))&&(Rd.copy(r).invert(),zs.copy(t.ray).applyMatrix4(Rd),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){let f=h[x],m=a[f.materialIndex],w=Math.max(f.start,g.start),P=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let A=w,R=P;A<R;A+=3){let S=o.getX(A),p=o.getX(A+1),b=o.getX(A+2);s=No(this,m,t,i,c,u,d,S,p,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),M=Math.min(o.count,g.start+g.count);for(let f=x,m=M;f<m;f+=3){let w=o.getX(f),P=o.getX(f+1),A=o.getX(f+2);s=No(this,a,t,i,c,u,d,w,P,A),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){let f=h[x],m=a[f.materialIndex],w=Math.max(f.start,g.start),P=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let A=w,R=P;A<R;A+=3){let S=A,p=A+1,b=A+2;s=No(this,m,t,i,c,u,d,S,p,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let f=x,m=M;f<m;f+=3){let w=f,P=f+1,A=f+2;s=No(this,a,t,i,c,u,d,w,P,A),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Wm(n,t,e,i,s,r,a,o){let l;if(t.side===Cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ss,o),l===null)return null;Do.copy(o),Do.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:n}}function No(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ao),n.getVertexAttribute("position",l,Eo),n.getVertexAttribute("position",c,Ro);let u=Wm(n,t,e,i,Ao,Eo,Ro,Dd);if(u){let d=new W;la.getBarycoord(Dd,Ao,Eo,Ro,d),s&&(n.getVertexAttribute("uv",o,Co),n.getVertexAttribute("uv",l,Po),n.getVertexAttribute("uv",c,Io),u.uv=new Zt().addScaledVector(Co,d.x).addScaledVector(Po,d.y).addScaledVector(Io,d.z)),r&&(n.getVertexAttribute("uv1",o,Co),n.getVertexAttribute("uv1",l,Po),n.getVertexAttribute("uv1",c,Io),u.uv1=new Zt().addScaledVector(Co,d.x).addScaledVector(Po,d.y).addScaledVector(Io,d.z)),a&&(n.getVertexAttribute("normal",o,Pd),n.getVertexAttribute("normal",l,Id),n.getVertexAttribute("normal",c,Ld),u.normal=new W().addScaledVector(Pd,d.x).addScaledVector(Id,d.y).addScaledVector(Ld,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new W,materialIndex:0};la.getNormal(Ao,Eo,Ro,h.normal),u.face=h,u.barycoord=d}return u}var sl=class extends yn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ue,u=Ue,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gs=new xi,Xm=new Zt(.5,.5),Uo=new W,_i=class{constructor(t=new zn,e=new zn,i=new zn,s=new zn,r=new zn,a=new zn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ni,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],g=r[7],x=r[8],M=r[9],f=r[10],m=r[11],w=r[12],P=r[13],A=r[14],R=r[15];if(s[0].setComponents(c-a,g-u,m-x,R-w).normalize(),s[1].setComponents(c+a,g+u,m+x,R+w).normalize(),s[2].setComponents(c+o,g+d,m+M,R+P).normalize(),s[3].setComponents(c-o,g-d,m-M,R-P).normalize(),i)s[4].setComponents(l,h,f,A).normalize(),s[5].setComponents(c-l,g-h,m-f,R-A).normalize();else if(s[4].setComponents(c-l,g-h,m-f,R-A).normalize(),e===ni)s[5].setComponents(c+l,g+h,m+f,R+A).normalize();else if(e===sa)s[5].setComponents(l,h,f,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);let e=Xm.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Uo.x=s.normal.x>0?t.max.x:t.min.x,Uo.y=s.normal.y>0?t.max.y:t.min.y,Uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nd=new re,rl=class n{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new _i),i[s].setFromProjectionMatrix(Nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _i),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var fa=class extends yn{constructor(t=[],e=is,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Tr=class extends yn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends yn{constructor(t,e,i=Vn,s,r,a,o=Ue,l=Ue,c,u=Ii,d=1){if(u!==Ii&&u!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pa=class extends vi{constructor(t,e=Vn,i=is,s,r,a=Ue,o=Ue,l,c=Ii){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ma=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ar=class n extends Ni{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,g=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ii(c,3)),this.setAttribute("normal",new ii(u,3)),this.setAttribute("uv",new ii(d,2));function x(M,f,m,w,P,A,R,S,p,b,U){let I=A/p,F=R/b,G=A/2,D=R/2,V=S/2,q=p+1,j=b+1,H=0,tt=0,Y=new W;for(let nt=0;nt<j;nt++){let bt=nt*F-D;for(let Tt=0;Tt<q;Tt++){let Qt=Tt*I-G;Y[M]=Qt*w,Y[f]=bt*P,Y[m]=V,c.push(Y.x,Y.y,Y.z),Y[M]=0,Y[f]=0,Y[m]=S>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(Tt/p),d.push(1-nt/b),H+=1}}for(let nt=0;nt<b;nt++)for(let bt=0;bt<p;bt++){let Tt=h+bt+q*nt,Qt=h+bt+q*(nt+1),K=h+(bt+1)+q*(nt+1),yt=h+(bt+1)+q*nt;l.push(Tt,Qt,yt),l.push(Qt,K,yt),tt+=6}o.addGroup(g,tt,U),g+=tt,h+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ns=class n extends Ni{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,g=[],x=[],M=[],f=[];for(let m=0;m<u;m++){let w=m*h-a;for(let P=0;P<c;P++){let A=P*d-r;x.push(A,-w,0),M.push(0,0,1),f.push(P/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<o;w++){let P=w+c*m,A=w+c*(m+1),R=w+1+c*(m+1),S=w+1+c*m;g.push(P,A,S),g.push(A,R,S)}this.setIndex(g),this.setAttribute("position",new ii(x,3)),this.setAttribute("normal",new ii(M,3)),this.setAttribute("uv",new ii(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function $s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ud(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ud(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function bn(n){let t={};for(let e=0;e<n.length;e++){let i=$s(n[e]);for(let s in i)t[s]=i[s]}return t}function Ud(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function tu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Tf={clone:$s,merge:bn},Ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends Hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ym,this.fragmentShader=Zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=qm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new he().setHex(s.value);break;case"v2":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_s=class extends Ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var al=class extends Hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ol=class extends Hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Fo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var vs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ll=class extends vs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Th:r=t,o=2*e-i;break;case Ah:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Th:a=t,l=2*i-e;break;case Ah:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,g=this._weightNext,x=(i-e)/(s-e),M=x*x,f=M*x,m=-h*f+2*h*M-h*x,w=(1+h)*f+(-1.5-2*h)*M+(-.5+h)*x+1,P=(-1-g)*f+(1.5+g)*M+.5*x,A=g*f-g*M;for(let R=0;R!==o;++R)r[R]=m*a[u+R]+w*a[c+R]+P*a[l+R]+A*a[d+R];return r}},cl=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},hl=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ul=class extends vs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(i-e)/(s-e),M=1-x;for(let f=0;f!==o;++f)r[f]=a[c+f]*M+a[l+f]*x;return r}let h=o*2,g=t-1;for(let x=0;x!==o;++x){let M=a[c+x],f=a[l+x],m=g*h+x*2,w=d[m],P=d[m+1],A=t*h+x*2,R=u[A],S=u[A+1],p=$m(i,e,w,R,s);r[x]=Af(p,M,P,S,f)}return r}};function Af(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Jm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function $m(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Af(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Jm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Fo(t.settings)&&(i.settings={inTangents:fr(t.settings.inTangents,Array),outTangents:fr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ul(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case na:e=this.InterpolantFactoryMethodDiscrete;break;case Ko:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break;case bh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Fo(this.settings)&&(Fd(this.settings.inTangents,t),Fd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Fo(this.settings)&&(Od(this.settings.inTangents,t),Od(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Bt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Tm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,g=d+i;for(let x=0;x!==i;++x){let M=e[d+x];if(M!==e[h+x]||M!==e[g+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let g=0;g!==i;++g)e[h+g]=e[d+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Od(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Ko;var ys=class extends Gn{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=na;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};dl.prototype.ValueTypeName="color";var fl=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};fl.prototype.ValueTypeName="number";var pl=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Fe.slerpFlat(r,0,a,c-o,a,c,l);return r}},ga=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Gn{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=na;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};ml.prototype.ValueTypeName="vector";var Vo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Bd(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Bd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Bd(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var gl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let g=c[d],x=c[d+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ef=new gl,Er=class{constructor(t){this.manager=t!==void 0?t:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=new WeakMap,xl=class extends Er{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Vo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=pr.get(a);d===void 0&&(d=[],pr.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=yr("img");function l(){u(),e&&e(this);let d=pr.get(this)||[];for(let h=0;h<d.length;h++){let g=d[h];g.onLoad&&g.onLoad(this)}pr.delete(this),r.manager.itemEnd(t)}function c(d){u(),s&&s(d),Vo.remove(`image:${t}`);let h=pr.get(this)||[];for(let g=0;g<h.length;g++){let x=h[g];x.onError&&x.onError(d)}pr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Vo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var xa=class extends Er{constructor(t){super(t)}load(t,e,i,s){let r=new yn,a=new xl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var Oo=new W,Bo=new Fe,Ci=new W,Ws=class extends Di{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oo,Bo,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,Ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Oo,Bo,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,Ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xs=new W,kd=new Zt,zd=new Zt,je=class extends Ws{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(th*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jo*2*Math.atan(Math.tan(th*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,kd,zd),e.subVectors(zd,kd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(th*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _l=class extends Ws{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var mr=-90,gr=1,Rr=class extends Di{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(mr,gr,t,e);s.layers=this.layers,this.add(s);let r=new je(mr,gr,t,e);r.layers=this.layers,this.add(r);let a=new je(mr,gr,t,e);a.layers=this.layers,this.add(a);let o=new je(mr,gr,t,e);o.layers=this.layers,this.add(o);let l=new je(mr,gr,t,e);l.layers=this.layers,this.add(l);let c=new je(mr,gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,g),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},vl=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var eu="\\[\\]\\.:\\/",Km=new RegExp("["+eu+"]","g"),nu="[^"+eu+"]",jm="[^"+eu.replace("\\.","")+"]",Qm=/((?:WC+[\/:])*)/.source.replace("WC",nu),tg=/(WCOD+)?/.source.replace("WCOD",jm),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),ig=new RegExp("^"+Qm+tg+eg+ng+"$"),sg=["material","materials","bones","map"],ko=["__proto__","constructor","prototype"],Eh=class{constructor(t,e,i){let s=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Km,"")}static parseTrackName(t){let e=ig.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ko.includes(i)||ko.includes(e.objectIndex)||ko.includes(s)||ko.includes(r)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Eh;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ry=new Float32Array(1);var Rh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function iu(n,t,e,i){let s=rg(i);switch(e){case Zh:return n*t;case Sa:return n*t/s.components*s.byteLength;case Al:return n*t/s.components*s.byteLength;case ws:return n*t*2/s.components*s.byteLength;case El:return n*t*2/s.components*s.byteLength;case Jh:return n*t*3/s.components*s.byteLength;case Hn:return n*t*4/s.components*s.byteLength;case Rl:return n*t*4/s.components*s.byteLength;case ba:case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Ll:return Math.max(n,16)*Math.max(t,8)/4;case Cl:case Il:return Math.max(n,8)*Math.max(t,8)/2;case Dl:case Nl:case Fl:case Ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ul:case Ea:case Bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ql:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case jl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ql:case tc:case ec:return Math.ceil(n/4)*Math.ceil(t/4)*16;case nc:case ic:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ra:case sc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rg(n){switch(n){case Pn:case Wh:return{byteLength:1,components:1};case Ir:case Xh:case Sn:return{byteLength:2,components:1};case wl:case Tl:return{byteLength:2,components:4};case Vn:case bl:case si:return{byteLength:4,components:1};case qh:case Yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function og(n){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let g=0;for(let x=1;x<h.length;x++){let M=h[g],f=h[x];f.start<=M.start+M.count+1?M.count=Math.max(M.count,f.start+f.count-M.start):(++g,h[g]=f)}h.length=g+1;for(let x=0,M=h.length;x<M;x++){let f=h[x];n.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,Sg=`#ifdef USE_BUMPMAP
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ig=`#define PI 3.141592653589793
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
} // validated`,Lg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Og="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zg=`#ifdef USE_GRADIENTMAP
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
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qg=`#ifdef USE_ANISOTROPY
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
#endif`,t0=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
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
#endif`,r0=`uniform sampler2D dfgLUT;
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
}`,a0=`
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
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
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P0=`#ifdef USE_NORMALMAP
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
#endif`,I0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,N0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V0=`#ifdef USE_ROUGHNESSMAP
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
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,J0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lx=`uniform sampler2D t2D;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform float backgroundBlurriness;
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`uniform float scale;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,wx=`#define LAMBERT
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
}`,Tx=`#define MATCAP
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
}`,Ax=`#define MATCAP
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
}`,Ex=`#define NORMAL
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
}`,Rx=`#define NORMAL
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
}`,Cx=`#define PHONG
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
}`,Px=`#define PHONG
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
}`,Ix=`#define STANDARD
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
}`,Lx=`#define STANDARD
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
}`,Dx=`#define TOON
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
}`,Nx=`#define TOON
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
}`,Ux=`uniform float size;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,kx=`uniform float rotation;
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
}`,zx=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:lg,alphahash_pars_fragment:cg,alphamap_fragment:hg,alphamap_pars_fragment:ug,alphatest_fragment:dg,alphatest_pars_fragment:fg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:xg,begin_vertex:_g,beginnormal_vertex:vg,bsdfs:yg,iridescence_fragment:Mg,bumpmap_pars_fragment:Sg,clipping_planes_fragment:bg,clipping_planes_pars_fragment:wg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Ag,color_fragment:Eg,color_pars_fragment:Rg,color_pars_vertex:Cg,color_vertex:Pg,common:Ig,defaultnormal_vertex:Lg,displacementmap_pars_vertex:Dg,displacementmap_vertex:Ng,emissivemap_fragment:Ug,emissivemap_pars_fragment:Fg,colorspace_fragment:Og,colorspace_pars_fragment:Bg,envmap_fragment:kg,envmap_common_pars_fragment:zg,envmap_pars_fragment:Gg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:Qg,envmap_vertex:Hg,fog_vertex:Wg,fog_pars_vertex:Xg,fog_fragment:qg,fog_pars_fragment:Yg,gradientmap_pars_fragment:Zg,lightmap_pars_fragment:Jg,lights_lambert_fragment:$g,lights_lambert_pars_fragment:Kg,lights_pars_begin:jg,lights_toon_fragment:t0,lights_toon_pars_fragment:e0,lights_phong_fragment:n0,lights_phong_pars_fragment:i0,lights_physical_fragment:s0,lights_physical_pars_fragment:r0,lights_fragment_begin:a0,lights_fragment_maps:o0,lights_fragment_end:l0,lightprobes_pars_fragment:c0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:d0,logdepthbuf_vertex:f0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:g0,map_particle_pars_fragment:x0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:v0,morphinstance_vertex:y0,morphcolor_vertex:M0,morphnormal_vertex:S0,morphtarget_pars_vertex:b0,morphtarget_vertex:w0,normal_fragment_begin:T0,normal_fragment_maps:A0,normal_pars_fragment:E0,normal_pars_vertex:R0,normal_vertex:C0,normalmap_pars_fragment:P0,clearcoat_normal_fragment_begin:I0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:N0,opaque_fragment:U0,packing:F0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:k0,dithering_pars_fragment:z0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:V0,shadowmap_pars_fragment:H0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:Z0,skinning_vertex:J0,skinnormal_vertex:$0,specularmap_fragment:K0,specularmap_pars_fragment:j0,tonemapping_fragment:Q0,tonemapping_pars_fragment:tx,transmission_fragment:ex,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:sx,uv_vertex:rx,worldpos_vertex:ax,background_vert:ox,background_frag:lx,backgroundCube_vert:cx,backgroundCube_frag:hx,cube_vert:ux,cube_frag:dx,depth_vert:fx,depth_frag:px,distance_vert:mx,distance_frag:gx,equirect_vert:xx,equirect_frag:_x,linedashed_vert:vx,linedashed_frag:yx,meshbasic_vert:Mx,meshbasic_frag:Sx,meshlambert_vert:bx,meshlambert_frag:wx,meshmatcap_vert:Tx,meshmatcap_frag:Ax,meshnormal_vert:Ex,meshnormal_frag:Rx,meshphong_vert:Cx,meshphong_frag:Px,meshphysical_vert:Ix,meshphysical_frag:Lx,meshtoon_vert:Dx,meshtoon_frag:Nx,points_vert:Ux,points_frag:Fx,shadow_vert:Ox,shadow_frag:Bx,sprite_vert:kx,sprite_frag:zx},La=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ar(5,5,5),r=new Ui({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Xs});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=Qe),new Rr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},cc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new Ne(new Ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===is||t.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hc(n,t,e){return new La(n,{minFilter:yi,generateMipmaps:t,type:Sn,colorSpace:Vs,depthBuffer:e})}function Dr(n,t,e){return new Ui({name:n,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:Cn,blending:Xs,depthTest:!1,depthWrite:!1})}function Rf(n){return Dr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cf(n){return Dr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Gx=256,Pf=256,Vx=512,au=class{constructor(t){this._cubeMapGenerator=new cc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(rc(6/r),16),Gx),o=Math.min(2*a,Pf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=hc(a,!1,!1),i.texture.minFilter=Qe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Hx());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===is||t.mapping===bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(rc(s),Pf),Vx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Hx(){return Dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var vt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},ki={basic:{uniforms:bn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:bn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:bn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:bn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:bn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new he(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:bn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:bn([vt.points,vt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:bn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:bn([vt.common,vt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:bn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:bn([vt.sprite,vt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:bn([vt.common,vt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:bn([vt.lights,vt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};ki.physical={uniforms:bn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var oc={r:0,b:0,g:0},Wx=new re,$f=new Gt;$f.set(-1,0,0,0,1,0,0,0,1);function Xx(n,t,e,i,s,r){let a=new he(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,g=new WeakMap,x=null;function M(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let p=S.mapping;(p===is||p===bs||p===ya||p===Ma)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(R):S=t.get(S)}return S}function f(R){let S=R.background,p=g.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(R,p));let b=R.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==b){let U=S.image;if(!(U&&(S.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;x===null&&(x=new au(n)),p.renderTarget=x.fromTexture(S,b,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function m(R){let S=!1,p=M(R);p===null?P(a,o):p&&p.isColor&&(P(p,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(R,S){let p=M(S);p&&p.isCubeTexture?(c===void 0&&(c=new Ne(new Ar(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:$s(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,U,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($f),c.material.toneMapped=ne.getTransfer(p.colorSpace)!==me,(u!==p||d!==p.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=p,d=p.version,h=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ne(new ns(2,2),new Ui({name:"BackgroundMaterial",uniforms:$s(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ne.getTransfer(p.colorSpace)!==me,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||d!==p.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=p,d=p.version,h=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function P(R,S){R.getRGB(oc,tu(n)),e.buffers.color.setClear(oc.r,oc.g,oc.b,S,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),o=S,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,P(a,o)},render:m,addToRenderList:w,dispose:A}}function qx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(F,G,D,V,q){let j=!1,H=d(F,V,D,G);r!==H&&(r=H,c(r.object)),j=g(F,V,D,q),j&&x(F,V,D,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,A(F,G,D,V),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function d(F,G,D,V){let q=V.wireframe===!0,j=i[G.id];j===void 0&&(j={},i[G.id]=j);let H=F.isInstancedMesh===!0?F.id:0,tt=j[H];tt===void 0&&(tt={},j[H]=tt);let Y=tt[D.id];Y===void 0&&(Y={},tt[D.id]=Y);let nt=Y[q];return nt===void 0&&(nt=h(l()),Y[q]=nt),nt}function h(F){let G=[],D=[],V=[];for(let q=0;q<e;q++)G[q]=0,D[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:D,attributeDivisors:V,object:F,attributes:{},index:null}}function g(F,G,D,V){let q=r.attributes,j=G.attributes,H=0,tt=D.getAttributes();for(let Y in tt)if(tt[Y].location>=0){let bt=q[Y],Tt=j[Y];if(Tt===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(Tt=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(Tt=F.instanceColor)),bt===void 0||bt.attribute!==Tt||Tt&&bt.data!==Tt.data)return!0;H++}return r.attributesNum!==H||r.index!==V}function x(F,G,D,V){let q={},j=G.attributes,H=0,tt=D.getAttributes();for(let Y in tt)if(tt[Y].location>=0){let bt=j[Y];bt===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(bt=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(bt=F.instanceColor));let Tt={};Tt.attribute=bt,bt&&bt.data&&(Tt.data=bt.data),q[Y]=Tt,H++}r.attributes=q,r.attributesNum=H,r.index=V}function M(){let F=r.newAttributes;for(let G=0,D=F.length;G<D;G++)F[G]=0}function f(F){m(F,0)}function m(F,G){let D=r.newAttributes,V=r.enabledAttributes,q=r.attributeDivisors;D[F]=1,V[F]===0&&(n.enableVertexAttribArray(F),V[F]=1),q[F]!==G&&(n.vertexAttribDivisor(F,G),q[F]=G)}function w(){let F=r.newAttributes,G=r.enabledAttributes;for(let D=0,V=G.length;D<V;D++)G[D]!==F[D]&&(n.disableVertexAttribArray(D),G[D]=0)}function P(F,G,D,V,q,j,H){H===!0?n.vertexAttribIPointer(F,G,D,q,j):n.vertexAttribPointer(F,G,D,V,q,j)}function A(F,G,D,V){M();let q=V.attributes,j=D.getAttributes(),H=G.defaultAttributeValues;for(let tt in j){let Y=j[tt];if(Y.location>=0){let nt=q[tt];if(nt===void 0&&(tt==="instanceMatrix"&&F.instanceMatrix&&(nt=F.instanceMatrix),tt==="instanceColor"&&F.instanceColor&&(nt=F.instanceColor)),nt!==void 0){let bt=nt.normalized,Tt=nt.itemSize,Qt=t.get(nt);if(Qt===void 0)continue;let K=Qt.buffer,yt=Qt.type,Et=Qt.bytesPerElement,Nt=yt===n.INT||yt===n.UNSIGNED_INT||nt.gpuType===bl;if(nt.isInterleavedBufferAttribute){let Mt=nt.data,qt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,qe=nt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Ut=0;Ut<Y.locationSize;Ut++)m(Y.location+Ut,Mt.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Ut=0;Ut<Y.locationSize;Ut++)f(Y.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Ut=0;Ut<Y.locationSize;Ut++)P(Y.location+Ut,Tt/Y.locationSize,yt,bt,qt*Et,(qe+Tt/Y.locationSize*Ut)*Et,Nt)}else{if(nt.isInstancedBufferAttribute){for(let Mt=0;Mt<Y.locationSize;Mt++)m(Y.location+Mt,nt.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Mt=0;Mt<Y.locationSize;Mt++)f(Y.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Mt=0;Mt<Y.locationSize;Mt++)P(Y.location+Mt,Tt/Y.locationSize,yt,bt,Tt*Et,Tt/Y.locationSize*Mt*Et,Nt)}}else if(H!==void 0){let bt=H[tt];if(bt!==void 0)switch(bt.length){case 2:n.vertexAttrib2fv(Y.location,bt);break;case 3:n.vertexAttrib3fv(Y.location,bt);break;case 4:n.vertexAttrib4fv(Y.location,bt);break;default:n.vertexAttrib1fv(Y.location,bt)}}}}w()}function R(){U();for(let F in i){let G=i[F];for(let D in G){let V=G[D];for(let q in V){let j=V[q];for(let H in j)u(j[H].object),delete j[H];delete V[q]}}delete i[F]}}function S(F){if(i[F.id]===void 0)return;let G=i[F.id];for(let D in G){let V=G[D];for(let q in V){let j=V[q];for(let H in j)u(j[H].object),delete j[H];delete V[q]}}delete i[F.id]}function p(F){for(let G in i){let D=i[G];for(let V in D){let q=D[V];if(q[F.id]===void 0)continue;let j=q[F.id];for(let H in j)u(j[H].object),delete j[H];delete q[F.id]}}}function b(F){for(let G in i){let D=i[G],V=F.isInstancedMesh===!0?F.id:0,q=D[V];if(q!==void 0){for(let j in q){let H=q[j];for(let tt in H)u(H[tt].object),delete H[tt];delete q[j]}delete D[V],Object.keys(D).length===0&&delete i[G]}}}function U(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:f,disableUnusedAttributes:w}}function Yx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let g=0;g<u;g++)h+=c[g];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Hn&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Pn&&p!==si&&!b&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(zt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:w,maxVaryings:P,maxFragmentUniforms:A,maxSamples:R,samples:S}}function Jx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new zn,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let g=d.length!==0||h||i!==0||s;return s=h,i=d.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,g){let x=d.clippingPlanes,M=d.clipIntersection,f=d.clipShadows,m=n.get(d);if(!s||x===null||x.length===0||r&&!f)r?u(null):c();else{let w=r?0:i,P=w*4,A=m.clippingState||null;l.value=A,A=u(x,h,P,g);for(let R=0;R!==P;++R)A[R]=e[R];m.clippingState=A,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,g,x){let M=d!==null?d.length:0,f=null;if(M!==0){if(f=l.value,x!==!0||f===null){let m=g+M*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(f===null||f.length<m)&&(f=new Float32Array(m));for(let P=0,A=g;P!==M;++P,A+=4)a.copy(d[P]).applyMatrix4(w,o),a.normal.toArray(f,A),f[A+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,f}}var If=256,$x=3,Kx=20,Kf=256,jf=16,jx=3,Qx=new W,t_=new he,uc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Qx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(t_));let f=new Rr(i,s,u);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=g,l.autoClearStencil=x,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(If,rc(t))}_fromTexture(t,e){t.mapping===is||t.mapping===bs?this._setSize(t.image.length===0?If:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=hc(t,!1,!1),i=Math.log2(t)-$x;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=e_(),this._integrationMaterial=n_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-jx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Kf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=i_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function e_(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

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
	`)}function n_(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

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
	`)}function i_(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kx}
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
	`)}function s_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,g=!1){return h==null?null:g?a(h):r(h)}function r(h){if(h&&h.isTexture){let g=h.mapping;if(g===ya||g===Ma)if(t.has(h)){let x=t.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let M=new La(x.height);return M.fromEquirectangularTexture(n,h),t.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let g=h.mapping,x=g===ya||g===Ma,M=g===is||g===bs;if(x||M){let f=e.get(h),m=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new uc(n)),f=x?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),f.texture;if(f!==void 0)return f.texture;{let w=h.image;return x&&w&&w.height>0||M&&w&&l(w)?(i===null&&(i=new uc(n)),f=x?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,g){return g===ya?h.mapping=is:g===Ma&&(h.mapping=bs),h}function l(h){let g=0,x=6;for(let M=0;M<x;M++)h[M]!==void 0&&g++;return g===x}function c(h){let g=h.target;g.removeEventListener("dispose",c);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function u(h){let g=h.target;g.removeEventListener("dispose",u);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function r_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Pi("WebGLRenderer: "+i+" extension not supported."),s}}}function a_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let f in x.attributes)t.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let M=r.get(x);M&&(t.remove(M),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function u(x){let M=x.attributes;for(let f in M)t.update(M[f],n.ARRAY_BUFFER)}function d(x){let M=x.index,f=x.attributes.position,m=0;if(f===void 0)return;let w=M!==null?M.count:f.count-1,P=f.count>=65535?ha:ca,A=new P(Math.ceil(w/3)*6,1),R=A.array;if(M!==null){let p=M.array;m=M.version;for(let b=0,U=0;b<w;b+=3){let I=p[b+0],F=p[b+1],G=p[b+2];R[U++]=I,R[U++]=F,R[U++]=F,R[U++]=G,R[U++]=G,R[U++]=I}}else{m=f.version;for(let p=0,b=0;p<w;p+=3){let U=p+0,I=p+1,F=p+2;R[b++]=U,R[b++]=I,R[b++]=I,R[b++]=F,R[b++]=F,R[b++]=U}}A.version=m;let S=r.get(x);S&&t.remove(S),r.set(x,A)}function h(x){let M=r.get(x);if(M){let f=x.index;f!==null&&M.version<f.version&&d(x)}else d(x);return r.get(x)}function g(){for(let x in s){let M=s[x].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:g}}function o_(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,g){g!==0&&(n.drawElementsInstanced(i,h,r,d*a,g),e.update(h,i,g))}function u(d,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,g);let M=0;for(let f=0;f<g;f++)M+=h[f];e.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function l_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Bt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function c_(n,t,e){let i=new WeakMap,s=new ge;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let U=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],P=0;g===!0&&(P=1),x===!0&&(P=2),M===!0&&(P=3);let A=o.attributes.position.count*P,R=1;A>t.maxTextureSize&&(R=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let S=new Float32Array(A*R*4*d),p=new aa(S,A,R,d);p.type=si,p.needsUpdate=!0;let b=P*4;for(let I=0;I<d;I++){let F=f[I],G=m[I],D=w[I],V=A*R*4*I;for(let q=0;q<F.count;q++){let j=q*b;g===!0&&(s.fromBufferAttribute(F,q),S[V+j+0]=s.x,S[V+j+1]=s.y,S[V+j+2]=s.z,S[V+j+3]=0),x===!0&&(s.fromBufferAttribute(G,q),S[V+j+4]=s.x,S[V+j+5]=s.y,S[V+j+6]=s.z,S[V+j+7]=0),M===!0&&(s.fromBufferAttribute(D,q),S[V+j+8]=s.x,S[V+j+9]=s.y,S[V+j+10]=s.z,S[V+j+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:p,size:new Zt(A,R)},i.set(o,h),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];let x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function h_(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var u_={[Uh]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[Oh]:"CINEON_TONE_MAPPING",[Bh]:"ACES_FILMIC_TONE_MAPPING",[zh]:"AGX_TONE_MAPPING",[Gh]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function d_(n,t,e,i,s,r){let a=new tn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ni;u.setAttribute("position",new ii([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ii([0,2,0,0,2,0],2));let d=new _s({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ne(u,d),g=new _l(-1,1,1,-1,0,1),x=null,M=null,f=!1,m,w=null,P=[],A=!1,R=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let b=0;b<P.length;b++){let U=P[b];U.setSize&&U.setSize(S,p)}},this.setEffects=function(S){P=S,A=P.length>0&&P[0].isRenderPass===!0;let p=a.width,b=a.height;P.length>0&&o===null&&(o=new tn(p,b,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new tn(p,b,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&P.some(I=>I.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new vi(p,b),r===!0&&(c.format=Oi,c.type=Ys)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let I=0;I<P.length;I++){let F=P[I];F.setSize&&F.setSize(p,b),U&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(S,p){if(f||S.toneMapping===Fi&&P.length===0)return!1;if(w=p,p!==null){let b=p.width,U=p.height;(a.width!==b||a.height!==U)&&this.setSize(b,U)}return A===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Fi,!0},this.hasRenderPass=function(){return A},this.end=function(S){S.toneMapping=m,f=!0;let p=performance.now(),b=(p-R)/1e3;R=p;let U=a,I=o;for(let F=0;F<P.length;F++){let G=P[F];G.enabled!==!1&&(G.render(S,I,U,b),G.needsSwap!==!1&&(U=I,I=I===o?l:o))}if(x!==S.outputColorSpace||M!==S.toneMapping){x=S.outputColorSpace,M=S.toneMapping,d.defines={},ne.getTransfer(x)===me&&(d.defines.SRGB_TRANSFER="");let F=u_[M];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=U.texture,S.setRenderTarget(w),S.render(h,g),w=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Qf=new yn,tp=new vi(1,1),ep=new pa(1),np=new aa,ip=new el,sp=new fa,Lf=[],Df=[],Nf=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function Nr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fc(n,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function f_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function x_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Ff.set(i),n.uniformMatrix2fv(this.addr,!1,Ff),nn(e,i)}}function __(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Uf.set(i),n.uniformMatrix3fv(this.addr,!1,Uf),nn(e,i)}}function v_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Nf.set(i),n.uniformMatrix4fv(this.addr,!1,Nf),nn(e,i)}}function y_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function S_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function b_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function w_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function A_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function pc(n){return n.version===0&&(n.compareFunction=jh,n.needsUpdate=!0),n}function R_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=pc(tp):r=Qf,e.setTexture2D(t||r,s)}function C_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ip,s)}function P_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=pc(ep):r=sp,e.setTextureCube(t||r,s)}function I_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||np,s)}function L_(n){switch(n){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return __;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return S_;case 35669:case 35673:return b_;case 5125:return w_;case 36294:return T_;case 36295:return A_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}function D_(n,t){n.uniform1fv(this.addr,t)}function N_(n,t){let e=Nr(t,this.size,2);n.uniform2fv(this.addr,e)}function U_(n,t){let e=Nr(t,this.size,3);n.uniform3fv(this.addr,e)}function F_(n,t){let e=Nr(t,this.size,4);n.uniform4fv(this.addr,e)}function O_(n,t){let e=Nr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function B_(n,t){let e=Nr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function k_(n,t){let e=Nr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function z_(n,t){n.uniform1iv(this.addr,t)}function G_(n,t){n.uniform2iv(this.addr,t)}function V_(n,t){n.uniform3iv(this.addr,t)}function H_(n,t){n.uniform4iv(this.addr,t)}function W_(n,t){n.uniform1uiv(this.addr,t)}function X_(n,t){n.uniform2uiv(this.addr,t)}function q_(n,t){n.uniform3uiv(this.addr,t)}function Y_(n,t){n.uniform4uiv(this.addr,t)}function Z_(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=pc(tp):a=Qf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function J_(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ip,r[a])}function $_(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=pc(ep):a=sp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function K_(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||np,r[a])}function j_(n){switch(n){case 5126:return D_;case 35664:return N_;case 35665:return U_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return k_;case 5124:case 35670:return z_;case 35667:case 35671:return G_;case 35668:case 35672:return V_;case 35669:case 35673:return H_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return K_}}var ou=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=L_(e.type)}},lu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j_(e.type)}},cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},su=/(\w+)(\])?(\[|\.)?/g;function Of(n,t){n.seq.push(t),n.map[t.id]=t}function Q_(n,t,e){let i=n.name,s=i.length;for(su.lastIndex=0;;){let r=su.exec(i),a=su.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Of(e,c===void 0?new ou(o,n,t):new lu(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new cu(o),Of(e,d)),e=d}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Q_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Bf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var tv=37297,ev=0;function nv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var kf=new Gt;function iv(n){ne._getMatrix(kf,ne.workingColorSpace,n);let t=`mat3( ${kf.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case ia:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+nv(n.getShaderSource(t),o)}else return r}function sv(n,t){let e=iv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rv={[Uh]:"Linear",[Fh]:"Reinhard",[Oh]:"Cineon",[Bh]:"ACESFilmic",[zh]:"AgX",[Gh]:"Neutral",[kh]:"Custom"};function av(n,t){let e=rv[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lc=new W;function ov(){ne.getLuminanceCoefficients(lc);let n=lc.x.toFixed(4),t=lc.y.toFixed(4),e=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function cv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function hv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ia(n){return n!==""}function Gf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(n){return n.replace(uv,dv)}function dv(n,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hu(e)}var fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(n){return n.replace(fv,pv)}function pv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var mv={[_a]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function gv(n){return mv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xv={[bs]:"ENVMAP_MODE_REFRACTION"};function _v(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":xv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vv={[Nh]:"ENVMAP_BLENDING_MULTIPLY",[of]:"ENVMAP_BLENDING_MIX",[lf]:"ENVMAP_BLENDING_ADD"};function yv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":vv[n.combine]||"ENVMAP_BLENDING_NONE"}function Mv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=gv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=_v(e),d=yv(e),h=lv(e),g=cv(r),x=s.createProgram(),M,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ia).join(`
`),M.length>0&&(M+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ia).join(`
`),f.length>0&&(f+=`
`)):(M=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),f=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?$t.tonemapping_pars_fragment:"",e.toneMapping!==Fi?av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,sv("linearToOutputTexel",e.outputColorSpace),ov(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),a=hu(a),a=Gf(a,e),a=Vf(a,e),o=hu(o),o=Gf(o,e),o=Vf(o,e),a=Hf(a),o=Hf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,f=["#define varying in",e.glslVersion===Zs?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=m+M+a,P=m+f+o,A=Bf(s,s.VERTEX_SHADER,w),R=Bf(s,s.FRAGMENT_SHADER,P);s.attachShader(x,A),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(I){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(A)||"",D=s.getShaderInfoLog(R)||"",V=F.trim(),q=G.trim(),j=D.trim(),H=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,R);else{let Y=zf(s,A,"vertex"),nt=zf(s,R,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+Y+`
`+nt)}else V!==""?zt("WebGLProgram: Program Info Log:",V):(q===""||j==="")&&(tt=!1);tt&&(I.diagnostics={runnable:H,programLog:V,vertexShader:{log:q,prefix:M},fragmentShader:{log:j,prefix:f}})}s.deleteShader(A),s.deleteShader(R),p=new Lr(s,x),b=hv(s,x)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(x,tv)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ev++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=R,this}var Sv=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new du(t),e.set(t,i)),i}},du=class{constructor(t){this.id=Sv++,this.code=t,this.usedTimes=0}};function bv(n){return n===ws||n===Ea||n===Ra}function wv(n,t,e,i,s,r){let a=new oa,o=new uu,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,b,U,I,F,G){let D=I.fog,V=F.geometry,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?I.environment:null,j=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,H=t.get(p.envMap||q,j),tt=h[p.type],Y=i.precision;p.precision!==null&&(Y=i.getMaxPrecision(p.precision),Y!==p.precision&&zt("WebGLProgram.getParameters:",p.precision,"not supported, using",Y,"instead."));let nt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,bt=nt!==void 0?nt.length:0,Tt=0;V.morphAttributes.position!==void 0&&(Tt=1),V.morphAttributes.normal!==void 0&&(Tt=2),V.morphAttributes.color!==void 0&&(Tt=3);let Qt,K,yt,Et;if(tt){let _t=ki[tt];Qt=_t.vertexShader,K=_t.fragmentShader}else{Qt=p.vertexShader,K=p.fragmentShader;let _t=o.getVertexShaderStage(p),Jt=o.getFragmentShaderStage(p);o.update(p,_t,Jt),yt=_t.id,Et=Jt.id}let Nt=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),qt=F.isInstancedMesh===!0,qe=F.isBatchedMesh===!0,Ut=!!p.map,_e=!!p.matcap,Pe=!!H,te=Pe&&H.isPMREMTexture===!0,dn=!!p.aoMap,ke=!!p.lightMap,$n=!!p.bumpMap&&p.wireframe===!1,Ie=!!p.normalMap,ci=!!p.displacementMap,fn=!!p.emissiveMap,On=!!p.metalnessMap,Kn=!!p.roughnessMap,jn=p.anisotropy>0,N=p.clearcoat>0,Qn=p.diffuseRoughness>0,Le=p.dispersion>0,De=p.retroreflectivity>0,ut=p.iridescence>0,$e=p.sheen>0,Ft=p.transmission>0,Ht=jn&&!!p.anisotropyMap,T=N&&!!p.clearcoatMap,_=N&&!!p.clearcoatNormalMap,O=N&&!!p.clearcoatRoughnessMap,it=Qn&&!!p.diffuseRoughnessMap,Q=ut&&!!p.iridescenceMap,lt=ut&&!!p.iridescenceThicknessMap,dt=$e&&!!p.sheenColorMap,J=$e&&!!p.sheenRoughnessMap,$=!!p.specularMap,ht=!!p.specularColorMap,At=!!p.specularIntensityMap,C=Ft&&!!p.transmissionMap,Z=Ft&&!!p.thicknessMap,st=!!p.gradientMap,ot=!!p.alphaMap,mt=p.alphaTest>0,xt=!!p.alphaHash,Ot=!!p.extensions,rt=Fi;p.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(rt=n.toneMapping);let Yt=te?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,It={shaderID:tt,shaderType:p.type,shaderName:p.name,vertexShader:Qt,fragmentShader:K,defines:p.defines,customVertexShaderID:yt,customFragmentShaderID:Et,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Y,batching:qe,batchingColor:qe&&F._colorsTexture!==null,instancing:qt,instancingColor:qt&&F.instanceColor!==null,instancingMorph:qt&&F.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ut,matcap:_e,envMap:Pe,envMapMode:Pe&&H.mapping,envMapPMREM:te,envMapMaxLod:te?Yt.length-1:null,envMapSize:te?Yt[0].width:null,aoMap:dn,lightMap:ke,bumpMap:$n,normalMap:Ie,displacementMap:ci,emissiveMap:fn,normalMapObjectSpace:Ie&&p.normalMapType===uf,normalMapTangentSpace:Ie&&p.normalMapType===$h,packedNormalMap:Ie&&p.normalMapType===$h&&bv(p.normalMap.format),metalnessMap:On,roughnessMap:Kn,anisotropy:jn,anisotropyMap:Ht,clearcoat:N,clearcoatMap:T,clearcoatNormalMap:_,clearcoatRoughnessMap:O,diffuseRoughness:Qn,diffuseRoughnessMap:it,dispersion:Le,retroreflection:De,iridescence:ut,iridescenceMap:Q,iridescenceThicknessMap:lt,sheen:$e,sheenColorMap:dt,sheenRoughnessMap:J,specularMap:$,specularColorMap:ht,specularIntensityMap:At,transmission:Ft,transmissionMap:C,thicknessMap:Z,gradientMap:st,opaque:p.transparent===!1&&p.blending===Pr&&p.alphaToCoverage===!1,alphaMap:ot,alphaTest:mt,alphaHash:xt,combine:p.combine,mapUv:Ut&&g(p.map.channel),aoMapUv:dn&&g(p.aoMap.channel),lightMapUv:ke&&g(p.lightMap.channel),bumpMapUv:$n&&g(p.bumpMap.channel),normalMapUv:Ie&&g(p.normalMap.channel),displacementMapUv:ci&&g(p.displacementMap.channel),emissiveMapUv:fn&&g(p.emissiveMap.channel),metalnessMapUv:On&&g(p.metalnessMap.channel),roughnessMapUv:Kn&&g(p.roughnessMap.channel),anisotropyMapUv:Ht&&g(p.anisotropyMap.channel),clearcoatMapUv:T&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:_&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(p.sheenRoughnessMap.channel),specularMapUv:$&&g(p.specularMap.channel),specularColorMapUv:ht&&g(p.specularColorMap.channel),specularIntensityMapUv:At&&g(p.specularIntensityMap.channel),transmissionMapUv:C&&g(p.transmissionMap.channel),thicknessMapUv:Z&&g(p.thicknessMap.channel),alphaMapUv:ot&&g(p.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ie||jn),vertexNormals:!!V.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(Ut||ot),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||V.attributes.normal===void 0&&Ie===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Tt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ut&&p.map.isVideoTexture===!0&&ne.getTransfer(p.map.colorSpace)===me,decodeVideoTextureEmissive:fn&&p.emissiveMap.isVideoTexture===!0&&ne.getTransfer(p.emissiveMap.colorSpace)===me,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Je,flipSided:p.side===Cn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ot&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&p.extensions.multiDraw===!0||qe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function M(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let U in p.defines)b.push(U),b.push(p.defines[U]);return p.isRawShaderMaterial===!1&&(f(b,p),m(b,p)),b.push(p.customProgramCacheKey),b.join()}function f(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function m(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function w(p){let b=h[p.type],U;if(b){let I=ki[b];U=Tf.clone(I.uniforms)}else U=p.uniforms;return U}function P(p,b){let U=u.get(b);return U!==void 0?++U.usedTimes:(U=new Mv(n,b,p,s),c.push(U),u.set(b,U)),U}function A(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function R(p){o.remove(p)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:w,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:S}}function Tv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Av(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Xf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function qf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function o(h,g,x,M,f,m){let w=n[t];return w===void 0?(w={id:h.id,object:h,geometry:g,material:x,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:f,group:m},n[t]=w):(w.id=h.id,w.object=h,w.geometry=g,w.material=x,w.materialVariant=a(h),w.groupOrder=M,w.renderOrder=h.renderOrder,w.z=f,w.group=m),t++,w}function l(h,g,x,M,f,m,w){w.reversedDepth===!0&&(f=-f);let P=o(h,g,x,M,f,m);x.transmission>0?i.push(P):x.transparent===!0?s.push(P):e.push(P)}function c(h,g,x,M,f,m){let w=o(h,g,x,M,f,m);x.transmission>0?i.unshift(w):x.transparent===!0?s.unshift(w):e.unshift(w)}function u(h,g){e.length>1&&e.sort(h||Av),i.length>1&&i.sort(g||Xf),s.length>1&&s.sort(g||Xf)}function d(){for(let h=t,g=n.length;h<g;h++){let x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Ev(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new qf,n.set(i,[a])):s>=r.length?(a=new qf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Rv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new he};break;case"SpotLight":e={position:new W,direction:new W,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function Cv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Pv=0;function Iv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Lv(n){let t=new Rv,e=Cv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new re,a=new re;function o(c){let u=0,d=0,h=0,g=0,x=0,M=0,f=0,m=0,w=0,P=0,A=0,R=0,S=0,p=0,b=0,U=0;c.sort(Iv);for(let F=0,G=c.length;F<G;F++){let D=c[F],V=D.color,q=D.intensity,j=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ws?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=V.r*q,d+=V.g*q,h+=V.b*q;else if(D.isSunLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,nt=e.get(D);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[x]=nt,i.sunShadowMap[x]=H;let bt=Y.getViewportCount();for(let Tt=0;Tt<bt;Tt++)i.sunShadowMatrix[M+Tt]=Y.getMatrix(Tt),i.sunShadowCascade[M+Tt]=Y._cascadeData[Tt];M+=bt,x++}i.sun[g]=tt,g++}else if(D.isDirectionalLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,nt=e.get(D);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,i.directionalShadow[f]=nt,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=D.shadow.matrix,R++}i.directional[f]=tt,f++}else if(D.isSpotLight){let tt=t.get(D);tt.position.setFromMatrixPosition(D.matrixWorld),tt.color.copy(V).multiplyScalar(q),tt.distance=j,tt.coneCos=Math.cos(D.angle),tt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),tt.decay=D.decay,i.spot[w]=tt;let Y=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,Y.updateMatrices(D),D.castShadow&&U++),i.spotLightMatrix[w]=Y.matrix,D.castShadow){let nt=e.get(D);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,i.spotShadow[w]=nt,i.spotShadowMap[w]=H,p++}w++}else if(D.isRectAreaLight){let tt=t.get(D);tt.color.copy(V).multiplyScalar(q),tt.halfWidth.set(D.width*.5,0,0),tt.halfHeight.set(0,D.height*.5,0),i.rectArea[P]=tt,P++}else if(D.isPointLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),tt.distance=D.distance,tt.decay=D.decay,D.castShadow){let Y=D.shadow,nt=e.get(D);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,nt.shadowCameraNear=Y.camera.near,nt.shadowCameraFar=Y.camera.far,i.pointShadow[m]=nt,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=D.shadow.matrix,S++}i.point[m]=tt,m++}else if(D.isHemisphereLight){let tt=t.get(D);tt.skyColor.copy(D.color).multiplyScalar(q),tt.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[A]=tt,A++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let I=i.hash;(I.sunLength!==g||I.directionalLength!==f||I.pointLength!==m||I.spotLength!==w||I.rectAreaLength!==P||I.hemiLength!==A||I.numSunShadows!==x||I.numDirectionalShadows!==R||I.numPointShadows!==S||I.numSpotShadows!==p||I.numSpotMaps!==b)&&(i.sun.length=g,i.directional.length=f,i.spot.length=w,i.rectArea.length=P,i.point.length=m,i.hemi.length=A,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+b-U,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=U,I.sunLength=g,I.directionalLength=f,I.pointLength=m,I.spotLength=w,I.rectAreaLength=P,I.hemiLength=A,I.numSunShadows=x,I.numDirectionalShadows=R,I.numPointShadows=S,I.numSpotShadows=p,I.numSpotMaps=b,i.version=Pv++)}function l(c,u){let d=0,h=0,g=0,x=0,M=0,f=0,m=u.matrixWorldInverse;for(let w=0,P=c.length;w<P;w++){let A=c[w];if(A.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(A.matrixWorld),R.direction.transformDirection(m),d++}else if(A.isDirectionalLight){let R=i.directional[h];R.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),h++}else if(A.isSpotLight){let R=i.spot[x];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),x++}else if(A.isRectAreaLight){let R=i.rectArea[M];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(A.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(A.width*.5,0,0),R.halfHeight.set(0,A.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(A.isPointLight){let R=i.point[g];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(m),g++}else if(A.isHemisphereLight){let R=i.hemi[f];R.direction.setFromMatrixPosition(A.matrixWorld),R.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function Yf(n){let t=new Lv(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Dv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yf(n),t.set(s,[o])):r>=a.length?(o=new Yf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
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
}`,Fv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Ov=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Zf=new re,Pa=new W,ru=new W;function Bv(n,t,e){let i=new _i,s=new Zt,r=new Zt,a=new ge,o=new al,l=new ol,c={},u=e.maxTextureSize,d={[Ss]:Cn,[Cn]:Ss,[Je]:Je},h=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:Nv,fragmentShader:Uv}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let x=new Ni;x.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ne(x,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let m=this.type;this.render=function(S,p,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===Hd&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);let U=n.getRenderTarget(),I=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Xs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let D=m!==this.type;D&&p.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(q=>q.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,q=S.length;V<q;V++){let j=S[V],H=j.shadow;if(H===void 0){zt("WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let tt=H.getFrameExtents();s.multiply(tt),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/tt.x),s.x=r.x*tt.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/tt.y),s.y=r.y*tt.y,H.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Cr){if(j.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new tn(s.x,s.y,{format:ws,type:Sn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),H.map.texture.name=j.name+".shadowMap",H.map.depthTexture=new vi(s.x,s.y,si),H.map.depthTexture.name=j.name+".shadowMapDepth",H.map.depthTexture.format=Ii,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ue,H.map.depthTexture.magFilter=Ue}else j.isPointLight?(H.map=new La(s.x),H.map.depthTexture=new pa(s.x,Vn)):(H.map=new tn(s.x,s.y),H.map.depthTexture=new vi(s.x,s.y,Vn)),H.map.depthTexture.name=j.name+".shadowMap",H.map.depthTexture.format=Ii,this.type===_a?(H.map.depthTexture.compareFunction=Y?Kh:Ca,H.map.depthTexture.minFilter=Qe,H.map.depthTexture.magFilter=Qe):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ue,H.map.depthTexture.magFilter=Ue);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let nt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();j.isPointLight!==!0&&H.updateMatrices(j,b);let bt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Tt=0;Tt<nt;Tt++){let Qt=H.getCamera(Tt);if(j.isPointLight){let K=H.camera,yt=H.matrix,Et=j.distance||K.far;Et!==K.far&&(K.far=Et,K.updateProjectionMatrix()),Pa.setFromMatrixPosition(j.matrixWorld),K.position.copy(Pa),ru.copy(K.position),ru.add(Fv[Tt]),K.up.copy(Ov[Tt]),K.lookAt(ru),K.updateMatrixWorld(),yt.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Zf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Zf,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Tt),n.clear();else{Tt===0&&(n.setRenderTarget(H.map),n.clear());let K=H.getViewport(Tt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),G.viewport(a)}i=H.getFrustum(Tt),A(p,b,Qt,j,bt,this.type)}H.isPointLightShadow!==!0&&this.type===Cr&&w(H,b),H.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(U,I,F)};function w(S,p){let b=t.update(M);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new tn(s.x,s.y,{format:ws,type:Sn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(p,null,b,h,M,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(p,null,b,g,M,null)}function P(S,p,b,U){let I=null,F=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)I=F;else if(I=b.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let G=I.uuid,D=p.uuid,V=c[G];V===void 0&&(V={},c[G]=V);let q=V[D];q===void 0&&(q=I.clone(),V[D]=q,p.addEventListener("dispose",R)),I=q}if(I.visible=p.visible,I.wireframe=p.wireframe,U===Cr?I.side=p.shadowSide!==null?p.shadowSide:p.side:I.side=p.shadowSide!==null?p.shadowSide:d[p.side],I.alphaMap=p.alphaMap,I.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,I.map=p.map,I.clipShadows=p.clipShadows,I.clippingPlanes=p.clippingPlanes,I.clipIntersection=p.clipIntersection,I.displacementMap=p.displacementMap,I.displacementScale=p.displacementScale,I.displacementBias=p.displacementBias,I.wireframeLinewidth=p.wireframeLinewidth,I.linewidth=p.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let G=n.properties.get(I);G.light=b}return I}function A(S,p,b,U,I,F){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Cr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let V=t.update(S),q=S.material;if(Array.isArray(q)){let j=V.groups;for(let H=0,tt=j.length;H<tt;H++){let Y=j[H],nt=q[Y.materialIndex];if(nt&&nt.visible){let bt=P(S,nt,U,F);S.onBeforeShadow(n,S,p,b,V,bt,Y),n.renderBufferDirect(b,null,V,bt,S,Y),S.onAfterShadow(n,S,p,b,V,bt,Y)}}}else if(q.visible){let j=P(S,q,U,F);S.onBeforeShadow(n,S,p,b,V,j,null),n.renderBufferDirect(b,null,V,j,S,null),S.onAfterShadow(n,S,p,b,V,j,null)}}let D=S.children;for(let V=0,q=D.length;V<q;V++)A(D[V],p,b,U,I,F)}function R(S){S.target.removeEventListener("dispose",R);for(let b in c){let U=c[b],I=S.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function kv(n,t){function e(){let C=!1,Z=new ge,st=null,ot=new ge(0,0,0,0);return{setMask:function(mt){st!==mt&&!C&&(n.colorMask(mt,mt,mt,mt),st=mt)},setLocked:function(mt){C=mt},setClear:function(mt,xt,Ot,rt,Yt){Yt===!0&&(mt*=rt,xt*=rt,Ot*=rt),Z.set(mt,xt,Ot,rt),ot.equals(Z)===!1&&(n.clearColor(mt,xt,Ot,rt),ot.copy(Z))},reset:function(){C=!1,st=null,ot.set(-1,0,0,0)}}}function i(){let C=!1,Z=!1,st=null,ot=null,mt=null;return{setReversed:function(xt){if(Z!==xt){let Ot=t.get("EXT_clip_control");xt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),Z=xt;let rt=mt;mt=null,this.setClear(rt)}},getReversed:function(){return Z},setTest:function(xt){xt?Mt(n.DEPTH_TEST):qt(n.DEPTH_TEST)},setMask:function(xt){st!==xt&&!C&&(n.depthMask(xt),st=xt)},setFunc:function(xt){if(Z&&(xt=Mf[xt]),ot!==xt){switch(xt){case Ho:n.depthFunc(n.NEVER);break;case Wo:n.depthFunc(n.ALWAYS);break;case Xo:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case qo:n.depthFunc(n.EQUAL);break;case Yo:n.depthFunc(n.GEQUAL);break;case Zo:n.depthFunc(n.GREATER);break;case Jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ot=xt}},setLocked:function(xt){C=xt},setClear:function(xt){mt!==xt&&(mt=xt,Z&&(xt=1-xt),n.clearDepth(xt))},reset:function(){C=!1,st=null,ot=null,mt=null,Z=!1}}}function s(){let C=!1,Z=null,st=null,ot=null,mt=null,xt=null,Ot=null,rt=null,Yt=null;return{setTest:function(It){C||(It?Mt(n.STENCIL_TEST):qt(n.STENCIL_TEST))},setMask:function(It){Z!==It&&!C&&(n.stencilMask(It),Z=It)},setFunc:function(It,_t,Jt){(st!==It||ot!==_t||mt!==Jt)&&(n.stencilFunc(It,_t,Jt),st=It,ot=_t,mt=Jt)},setOp:function(It,_t,Jt){(xt!==It||Ot!==_t||rt!==Jt)&&(n.stencilOp(It,_t,Jt),xt=It,Ot=_t,rt=Jt)},setLocked:function(It){C=It},setClear:function(It){Yt!==It&&(n.clearStencil(It),Yt=It)},reset:function(){C=!1,Z=null,st=null,ot=null,mt=null,xt=null,Ot=null,rt=null,Yt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},g=new WeakMap,x=[],M=null,f=!1,m=null,w=null,P=null,A=null,R=null,S=null,p=null,b=new he(0,0,0),U=0,I=!1,F=null,G=null,D=null,V=null,q=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,tt=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=tt>=1):Y.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=tt>=2);let nt=null,bt={},Tt=n.getParameter(n.SCISSOR_BOX),Qt=n.getParameter(n.VIEWPORT),K=new ge().fromArray(Tt),yt=new ge().fromArray(Qt);function Et(C,Z,st,ot){let mt=new Uint8Array(4),xt=n.createTexture();n.bindTexture(C,xt),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<st;Ot++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(Z+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return xt}let Nt={};Nt[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(n.DEPTH_TEST),a.setFunc(_r),Ie(!1),ci(Ch),Mt(n.CULL_FACE),ke(Xs);function Mt(C){u[C]!==!0&&(n.enable(C),u[C]=!0)}function qt(C){u[C]!==!1&&(n.disable(C),u[C]=!1)}function qe(C,Z){return C===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===Z&&h[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),h[n.DRAW_FRAMEBUFFER]=Z,h[n.READ_FRAMEBUFFER]=Z,!0):h[C]===Z?!1:(n.bindFramebuffer(C,Z),h[C]=Z,!0)}function Ut(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),h[C]||null}function _e(C,Z){let st=x,ot=!1;if(C){st=g.get(Z),st===void 0&&(st=[],g.set(Z,st));let mt=C.textures;if(st.length!==mt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,Ot=mt.length;xt<Ot;xt++)st[xt]=n.COLOR_ATTACHMENT0+xt;st.length=mt.length,ot=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,ot=!0);ot&&n.drawBuffers(st)}function Pe(C){return M!==C?(n.useProgram(C),M=C,!0):!1}let te={[qs]:n.FUNC_ADD,[Wd]:n.FUNC_SUBTRACT,[Xd]:n.FUNC_REVERSE_SUBTRACT};te[qd]=n.MIN,te[Yd]=n.MAX;let dn={[Zd]:n.ZERO,[Ml]:n.ONE,[Jd]:n.SRC_COLOR,[Dh]:n.SRC_ALPHA,[ef]:n.SRC_ALPHA_SATURATE,[Qd]:n.DST_COLOR,[Kd]:n.DST_ALPHA,[$d]:n.ONE_MINUS_SRC_COLOR,[va]:n.ONE_MINUS_SRC_ALPHA,[tf]:n.ONE_MINUS_DST_COLOR,[jd]:n.ONE_MINUS_DST_ALPHA,[nf]:n.CONSTANT_COLOR,[sf]:n.ONE_MINUS_CONSTANT_COLOR,[rf]:n.CONSTANT_ALPHA,[af]:n.ONE_MINUS_CONSTANT_ALPHA};function ke(C,Z,st,ot,mt,xt,Ot,rt,Yt,It){if(C===Xs){f===!0&&(qt(n.BLEND),f=!1);return}if(f===!1&&(Mt(n.BLEND),f=!0),C!==yl){if(C!==m||It!==I){if((w!==qs||R!==qs)&&(n.blendEquation(n.FUNC_ADD),w=qs,R=qs),It)switch(C){case Pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ph:n.blendFunc(n.ONE,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Bt("WebGLState: Invalid blending: ",C);break}else switch(C){case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ph:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ih:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",C);break}P=null,A=null,S=null,p=null,b.set(0,0,0),U=0,m=C,I=It}return}mt=mt||Z,xt=xt||st,Ot=Ot||ot,(Z!==w||mt!==R)&&(n.blendEquationSeparate(te[Z],te[mt]),w=Z,R=mt),(st!==P||ot!==A||xt!==S||Ot!==p)&&(n.blendFuncSeparate(dn[st],dn[ot],dn[xt],dn[Ot]),P=st,A=ot,S=xt,p=Ot),(rt.equals(b)===!1||Yt!==U)&&(n.blendColor(rt.r,rt.g,rt.b,Yt),b.copy(rt),U=Yt),m=C,I=!1}function $n(C,Z){C.side===Je?qt(n.CULL_FACE):Mt(n.CULL_FACE);let st=C.side===Cn;Z&&(st=!st),Ie(st),C.blending===Pr&&C.transparent===!1?ke(Xs):ke(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ot=C.stencilWrite;o.setTest(ot),ot&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),On(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):qt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(C){F!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),F=C)}function ci(C){C!==Gd?(Mt(n.CULL_FACE),C!==G&&(C===Ch?n.cullFace(n.BACK):C===Vd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qt(n.CULL_FACE),G=C}function fn(C){C!==D&&(H&&n.lineWidth(C),D=C)}function On(C,Z,st){C?(Mt(n.POLYGON_OFFSET_FILL),(V!==Z||q!==st)&&(V=Z,q=st,a.getReversed()&&(Z=-Z,st=-st),n.polygonOffset(Z,st))):qt(n.POLYGON_OFFSET_FILL)}function Kn(C){C?Mt(n.SCISSOR_TEST):qt(n.SCISSOR_TEST)}function jn(C){C===void 0&&(C=n.TEXTURE0+j-1),nt!==C&&(n.activeTexture(C),nt=C)}function N(C,Z,st){st===void 0&&(nt===null?st=n.TEXTURE0+j-1:st=nt);let ot=bt[st];ot===void 0&&(ot={type:void 0,texture:void 0},bt[st]=ot),(ot.type!==C||ot.texture!==Z)&&(nt!==st&&(n.activeTexture(st),nt=st),n.bindTexture(C,Z||Nt[C]),ot.type=C,ot.texture=Z)}function Qn(){let C=bt[nt];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Le(){try{n.compressedTexImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function De(){try{n.compressedTexImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function ut(){try{n.texSubImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function $e(){try{n.texSubImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function Ft(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function Ht(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function T(){try{n.texStorage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function _(){try{n.texStorage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function O(){try{n.texImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function it(){try{n.texImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function Q(C){return d[C]!==void 0?d[C]:n.getParameter(C)}function lt(C,Z){d[C]!==Z&&(n.pixelStorei(C,Z),d[C]=Z)}function dt(C){K.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),K.copy(C))}function J(C){yt.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),yt.copy(C))}function $(C,Z){let st=c.get(Z);st===void 0&&(st=new WeakMap,c.set(Z,st));let ot=st.get(C);ot===void 0&&(ot=n.getUniformBlockIndex(Z,C.name),n.uniformBlockBinding(Z,ot,ot),st.set(C,ot))}function ht(C,Z,st){let mt=c.get(Z).get(C);l[mt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,mt,st),l[mt]=st)}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},nt=null,bt={},h={},l={},g=new WeakMap,x=[],M=null,f=!1,m=null,w=null,P=null,A=null,R=null,S=null,p=null,b=new he(0,0,0),U=0,I=!1,F=null,G=null,D=null,V=null,q=null,K.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:qt,bindFramebuffer:qe,getBoundFramebuffer:Ut,drawBuffers:_e,useProgram:Pe,setBlending:ke,setMaterial:$n,setFlipSided:Ie,setCullFace:ci,setLineWidth:fn,setPolygonOffset:On,setScissorTest:Kn,activeTexture:jn,bindTexture:N,unbindTexture:Qn,compressedTexImage2D:Le,compressedTexImage3D:De,texImage2D:O,texImage3D:it,pixelStorei:lt,getParameter:Q,updateUBOMapping:$,uniformBlockBinding:ht,texStorage2D:T,texStorage3D:_,texSubImage2D:ut,texSubImage3D:$e,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Ht,scissor:dt,viewport:J,reset:At}}function zv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,u=new WeakMap,d=new Set,h,g=new WeakMap,x=new Set,M=new FinalizationRegistry(T=>x.delete(T)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,_){return f?new OffscreenCanvas(T,_):yr("canvas")}function w(T,_,O){let it=1,Q=Ht(T);if((Q.width>O||Q.height>O)&&(it=O/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let lt=Math.floor(it*Q.width),dt=Math.floor(it*Q.height);h===void 0&&(h=m(lt,dt));let J=_?m(lt,dt):h;return J.width=lt,J.height=dt,J.getContext("2d").drawImage(T,0,0,lt,dt),zt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+lt+"x"+dt+")."),J}else return"data"in T&&zt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function P(T){return T.type===si&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function A(T){n.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(T,_,O,it,Q,lt=!1){if(T!==null){if(n[T]!==void 0)return n[T];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let dt;it&&(dt=t.get("EXT_texture_norm16"),dt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=_;if(_===n.RED&&(O===n.FLOAT&&(J=n.R32F),O===n.HALF_FLOAT&&(J=n.R16F),O===n.UNSIGNED_BYTE&&(J=n.R8),O===n.UNSIGNED_SHORT&&dt&&(J=dt.R16_EXT),O===n.SHORT&&dt&&(J=dt.R16_SNORM_EXT)),_===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.R8UI),O===n.UNSIGNED_SHORT&&(J=n.R16UI),O===n.UNSIGNED_INT&&(J=n.R32UI),O===n.BYTE&&(J=n.R8I),O===n.SHORT&&(J=n.R16I),O===n.INT&&(J=n.R32I)),_===n.RG&&(O===n.FLOAT&&(J=n.RG32F),O===n.HALF_FLOAT&&(J=n.RG16F),O===n.UNSIGNED_BYTE&&(J=n.RG8),O===n.UNSIGNED_SHORT&&dt&&(J=dt.RG16_EXT),O===n.SHORT&&dt&&(J=dt.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RG8UI),O===n.UNSIGNED_SHORT&&(J=n.RG16UI),O===n.UNSIGNED_INT&&(J=n.RG32UI),O===n.BYTE&&(J=n.RG8I),O===n.SHORT&&(J=n.RG16I),O===n.INT&&(J=n.RG32I)),_===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGB8UI),O===n.UNSIGNED_SHORT&&(J=n.RGB16UI),O===n.UNSIGNED_INT&&(J=n.RGB32UI),O===n.BYTE&&(J=n.RGB8I),O===n.SHORT&&(J=n.RGB16I),O===n.INT&&(J=n.RGB32I)),_===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),O===n.UNSIGNED_INT&&(J=n.RGBA32UI),O===n.BYTE&&(J=n.RGBA8I),O===n.SHORT&&(J=n.RGBA16I),O===n.INT&&(J=n.RGBA32I)),_===n.RGB&&(O===n.UNSIGNED_SHORT&&dt&&(J=dt.RGB16_EXT),O===n.SHORT&&dt&&(J=dt.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),_===n.RGBA){let $=lt?ia:ne.getTransfer(Q);O===n.FLOAT&&(J=n.RGBA32F),O===n.HALF_FLOAT&&(J=n.RGBA16F),O===n.UNSIGNED_BYTE&&(J=$===me?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&dt&&(J=dt.RGBA16_EXT),O===n.SHORT&&dt&&(J=dt.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function p(T,_){let O;return T?_===null||_===Vn||_===Ys?O=n.DEPTH24_STENCIL8:_===si?O=n.DEPTH32F_STENCIL8:_===Ir&&(O=n.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Vn||_===Ys?O=n.DEPTH_COMPONENT24:_===si?O=n.DEPTH_COMPONENT32F:_===Ir&&(O=n.DEPTH_COMPONENT16),O}function b(T,_){return P(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ue&&T.minFilter!==Qe?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function U(T){let _=new WeakRef(T);i.get(T).__ref=_,x.add(_),M.register(T,_,_)}function I(T){let _=i.get(T).__ref;_!==void 0&&(x.delete(_),M.unregister(_))}function F(T){D(T.target)}function G(T){V(T.target)}function D(T){T.removeEventListener("dispose",F),I(T),j(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&d.delete(T)}function V(T){T.removeEventListener("dispose",G),I(T),tt(T)}function q(){for(let T of x){let _=T.deref();_!==void 0&&(_.isRenderTarget===!0?V(_):D(_))}x.clear(),d.clear()}function j(T){let _=i.get(T);if(_.__webglInit===void 0)return;let O=T.source,it=g.get(O);if(it){let Q=it[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&H(T),Object.keys(it).length===0&&g.delete(O)}i.remove(T)}function H(T){let _=i.get(T);n.deleteTexture(_.__webglTexture);let O=T.source,it=g.get(O);delete it[_.__cacheKey],a.memory.textures--}function tt(T){let _=i.get(T);_.__depthDisposeCallback&&_.__depthDisposeCallback();let O=T.depthTexture;if(O&&O.renderTarget===T&&D(O),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let lt=0;lt<_.__webglFramebuffer[Q].length;lt++)n.deleteFramebuffer(_.__webglFramebuffer[Q][lt]);else n.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)n.deleteFramebuffer(_.__webglFramebuffer[Q]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let it=T.textures;for(let Q=0,lt=it.length;Q<lt;Q++){let dt=i.get(it[Q]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(it[Q])}i.remove(T)}let Y=0;function nt(){Y=0}function bt(){return Y}function Tt(T){Y=T}function Qt(){let T=Y;return T>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,T}function K(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.mipmapsAutoUpdate),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function yt(T,_){let O=i.get(T);if(T.isVideoTexture&&$e(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let it=T.image;if(it===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(O,T,_);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+_)}function Et(T,_){let O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){ke(O,T,_);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+_)}function Nt(T,_){let O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){ke(O,T,_);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+_)}function Mt(T,_){let O=i.get(T);if(T.version>0&&O.__version!==T.version){$n(O,T,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+_)}let qt={[vr]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[$o]:n.MIRRORED_REPEAT},qe={[Ue]:n.NEAREST,[Sl]:n.NEAREST_MIPMAP_NEAREST,[Hh]:n.NEAREST_MIPMAP_LINEAR,[Qe]:n.LINEAR,[cf]:n.LINEAR_MIPMAP_NEAREST,[yi]:n.LINEAR_MIPMAP_LINEAR},Ut={[ff]:n.NEVER,[jh]:n.ALWAYS,[pf]:n.LESS,[Ca]:n.LEQUAL,[mf]:n.EQUAL,[Kh]:n.GEQUAL,[gf]:n.GREATER,[xf]:n.NOTEQUAL};function _e(T,_){let O=_.magFilter,it=_.minFilter;if(_.type===si&&_.format!==Ii&&_.format!==Oi&&t.has("OES_texture_float_linear")===!1&&((O!==Ue||it!==Ue&&it!==Sl)&&Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Ue,it=it!==Ue&&it!==Qe&&_.mipmaps.length>0?Sl:Ue),n.texParameteri(T,n.TEXTURE_WRAP_S,qt[_.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,qt[_.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,qt[_.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,qe[O]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,qe[it]),_.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ut[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ue||_.minFilter!==Hh&&_.minFilter!==yi||_.type===si&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Pe(T,_){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",F),U(_));let it=_.source,Q=g.get(it);Q===void 0&&(Q={},g.set(it,Q));let lt=K(_);if(lt!==T.__cacheKey){Q[lt]===void 0&&(Q[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[lt].usedTimes++;let dt=Q[T.__cacheKey];dt!==void 0&&(Q[T.__cacheKey].usedTimes--,dt.usedTimes===0&&H(_)),T.__cacheKey=lt,T.__webglTexture=Q[lt].texture}return O}function te(T,_,O){return Math.floor(Math.floor(T/O)/_)}function dn(T,_,O,it){let lt=T.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,O,it,_.data);else{lt.sort((At,C)=>At.start-C.start);let dt=0;for(let At=1;At<lt.length;At++){let C=lt[dt],Z=lt[At],st=C.start+C.count,ot=te(Z.start,_.width,4),mt=te(C.start,_.width,4);Z.start<=st+1&&ot===mt&&te(Z.start+Z.count-1,_.width,4)===ot?C.count=Math.max(C.count,Z.start+Z.count-C.start):(++dt,lt[dt]=Z)}lt.length=dt+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let At=0,C=lt.length;At<C;At++){let Z=lt[At],st=Math.floor(Z.start/4),ot=Math.ceil(Z.count/4),mt=st%_.width,xt=Math.floor(st/_.width),Ot=ot,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(n.TEXTURE_2D,0,mt,xt,Ot,rt,O,it,_.data)}T.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function ke(T,_,O){let it=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(it=n.TEXTURE_3D);let Q=Pe(T,_),lt=_.source;e.bindTexture(it,T.__webglTexture,n.TEXTURE0+O);let dt=i.get(lt);if(lt.version!==dt.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let rt=ne.getPrimaries(ne.workingColorSpace),Yt=_.colorSpace===ri?null:ne.getPrimaries(_.colorSpace),It=_.colorSpace===ri||rt===Yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let $=w(_.image,!1,s.maxTextureSize);$=Ft(_,$);let ht=r.convert(_.format,_.colorSpace),At=r.convert(_.type),C=S(_.internalFormat,ht,At,_.normalized,_.colorSpace,_.isVideoTexture);_e(it,_);let Z,st=_.mipmaps,ot=_.isVideoTexture!==!0,mt=dt.__version===void 0||Q===!0,xt=lt.dataReady,Ot=b(_,$);if(_.isDepthTexture)C=p(_.format===Oi,_.type),mt&&(ot?e.texStorage2D(n.TEXTURE_2D,1,C,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,C,$.width,$.height,0,ht,At,null));else if(_.isDataTexture)if(st.length>0){ot&&mt&&e.texStorage2D(n.TEXTURE_2D,Ot,C,st[0].width,st[0].height);for(let rt=0,Yt=st.length;rt<Yt;rt++)Z=st[rt],ot?xt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Z.width,Z.height,ht,At,Z.data):e.texImage2D(n.TEXTURE_2D,rt,C,Z.width,Z.height,0,ht,At,Z.data);_.generateMipmaps=!1}else ot?(mt&&e.texStorage2D(n.TEXTURE_2D,Ot,C,$.width,$.height),xt&&dn(_,$,ht,At)):e.texImage2D(n.TEXTURE_2D,0,C,$.width,$.height,0,ht,At,$.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ot&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,C,st[0].width,st[0].height,$.depth);for(let rt=0,Yt=st.length;rt<Yt;rt++)if(Z=st[rt],_.format!==Hn)if(ht!==null)if(ot){if(xt)if(_.layerUpdates.size>0){let It=iu(Z.width,Z.height,_.format,_.type);for(let _t of _.layerUpdates){let Jt=Z.data.subarray(_t*It/Z.data.BYTES_PER_ELEMENT,(_t+1)*It/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,_t,Z.width,Z.height,1,ht,Jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,$.depth,ht,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,C,Z.width,Z.height,$.depth,0,Z.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?xt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,$.depth,ht,At,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,C,Z.width,Z.height,$.depth,0,ht,At,Z.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ot&&mt&&e.texStorage2D(n.TEXTURE_2D,Ot,C,st[0].width,st[0].height);for(let rt=0,Yt=st.length;rt<Yt;rt++)Z=st[rt],_.format!==Hn?ht!==null?ot?xt&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,C,Z.width,Z.height,0,Z.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?xt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Z.width,Z.height,ht,At,Z.data):e.texImage2D(n.TEXTURE_2D,rt,C,Z.width,Z.height,0,ht,At,Z.data)}else if(_.isDataArrayTexture)if(ot){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,C,$.width,$.height,$.depth),xt)if(_.layerUpdates.size>0){let rt=iu($.width,$.height,_.format,_.type);for(let Yt of _.layerUpdates){let It=$.data.subarray(Yt*rt/$.data.BYTES_PER_ELEMENT,(Yt+1)*rt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Yt,$.width,$.height,1,ht,At,It)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ht,At,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,$.width,$.height,$.depth,0,ht,At,$.data);else if(_.isData3DTexture)ot?(mt&&e.texStorage3D(n.TEXTURE_3D,Ot,C,$.width,$.height,$.depth),xt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ht,At,$.data)):e.texImage3D(n.TEXTURE_3D,0,C,$.width,$.height,$.depth,0,ht,At,$.data);else if(_.isFramebufferTexture){if(mt)if(ot)e.texStorage2D(n.TEXTURE_2D,Ot,C,$.width,$.height);else{let rt=$.width,Yt=$.height;for(let It=0;It<Ot;It++)e.texImage2D(n.TEXTURE_2D,It,C,rt,Yt,0,ht,At,null),rt>>=1,Yt>>=1}}else if(_.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==rt){rt.appendChild($),d.add(_),rt.onpaint=Jt=>{let Ye=Jt.changedElements;for(let hi of d)Ye.includes(hi.image)&&(hi.needsUpdate=!0)},rt.requestPaint();return}let Yt;try{Yt=rt.getElementImageDefaultSize($)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;rt.requestPaint();return}let It=Math.ceil(Yt.width),_t=Math.ceil(Yt.height);if(It===0||_t===0)return;(mt||T.__width!==It||T.__height!==_t)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,It,_t,0,n.RGBA,n.UNSIGNED_BYTE,null),T.__width=It,T.__height=_t),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:It,height:_t}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(ot&&mt){let rt=Ht(st[0]);e.texStorage2D(n.TEXTURE_2D,Ot,C,rt.width,rt.height)}for(let rt=0,Yt=st.length;rt<Yt;rt++)Z=st[rt],ot?xt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ht,At,Z):e.texImage2D(n.TEXTURE_2D,rt,C,ht,At,Z);_.generateMipmaps=!1}else if(ot){if(mt){let rt=Ht($);e.texStorage2D(n.TEXTURE_2D,Ot,C,rt.width,rt.height)}xt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,At,$)}else e.texImage2D(n.TEXTURE_2D,0,C,ht,At,$);P(_)&&_.mipmapsAutoUpdate===!0&&A(it),dt.__version=lt.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function $n(T,_,O){if(_.image.length!==6)return;let it=Pe(T,_),Q=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+O);let lt=i.get(Q);if(Q.version!==lt.__version||it===!0){e.activeTexture(n.TEXTURE0+O);let dt=ne.getPrimaries(ne.workingColorSpace),J=_.colorSpace===ri?null:ne.getPrimaries(_.colorSpace),$=_.colorSpace===ri||dt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ht=_.isCompressedTexture||_.image[0].isCompressedTexture,At=_.image[0]&&_.image[0].isDataTexture,C=[];for(let _t=0;_t<6;_t++)!ht&&!At?C[_t]=w(_.image[_t],!0,s.maxCubemapSize):C[_t]=At?_.image[_t].image:_.image[_t],C[_t]=Ft(_,C[_t]);let Z=C[0],st=r.convert(_.format,_.colorSpace),ot=r.convert(_.type),mt=S(_.internalFormat,st,ot,_.normalized,_.colorSpace),xt=_.isVideoTexture!==!0,Ot=lt.__version===void 0||it===!0,rt=Q.dataReady,Yt=b(_,Z);_e(n.TEXTURE_CUBE_MAP,_);let It;if(_.isDepthTexture){if(mt=p(_.format===Oi,_.type),Ot)if(xt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,Z.width,Z.height);else for(let _t=0;_t<6;_t++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,Z.width,Z.height,0,st,ot,null)}else if(ht){xt&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,mt,Z.width,Z.height);for(let _t=0;_t<6;_t++){It=C[_t].mipmaps;for(let Jt=0;Jt<It.length;Jt++){let Ye=It[Jt];_.format!==Hn?st!==null?xt?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,Ye.width,Ye.height,st,Ye.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,mt,Ye.width,Ye.height,0,Ye.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,Ye.width,Ye.height,st,ot,Ye.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,mt,Ye.width,Ye.height,0,st,ot,Ye.data)}}}else{if(It=_.mipmaps,xt&&Ot){It.length>0&&Yt++;let _t=Ht(C[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,mt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(At){xt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,C[_t].width,C[_t].height,st,ot,C[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,C[_t].width,C[_t].height,0,st,ot,C[_t].data);for(let Jt=0;Jt<It.length;Jt++){let hi=It[Jt].image[_t].image;xt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,hi.width,hi.height,st,ot,hi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,mt,hi.width,hi.height,0,st,ot,hi.data)}}else{xt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,st,ot,C[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,st,ot,C[_t]);for(let Jt=0;Jt<It.length;Jt++){let Ye=It[Jt];xt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,st,ot,Ye.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,mt,st,ot,Ye.image[_t])}}}P(_)&&_.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),lt.__version=Q.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Ie(T,_,O,it,Q,lt){let dt=r.convert(O.format,O.colorSpace),J=r.convert(O.type),$=S(O.internalFormat,dt,J,O.normalized,O.colorSpace),ht=i.get(_),At=i.get(O);if(At.__renderTarget=_,!ht.__hasExternalTextures){let C=Math.max(1,_.width>>lt),Z=Math.max(1,_.height>>lt);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,lt,$,C,Z,_.depth,0,dt,J,null):e.texImage2D(Q,lt,$,C,Z,0,dt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),ut(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,Q,At.__webglTexture,0,De(_)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,Q,At.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ci(T,_,O){if(n.bindRenderbuffer(n.RENDERBUFFER,T),_.depthBuffer){let it=_.depthTexture,Q=it&&it.isDepthTexture?it.type:null,lt=p(_.stencilBuffer,Q),dt=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ut(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(_),lt,_.width,_.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(_),lt,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,lt,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,T)}else{let it=_.textures;for(let Q=0;Q<it.length;Q++){let lt=it[Q],dt=r.convert(lt.format,lt.colorSpace),J=r.convert(lt.type),$=S(lt.internalFormat,dt,J,lt.normalized,lt.colorSpace);ut(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(_),$,_.width,_.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(_),$,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,$,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fn(T,_,O){let it=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(_.depthTexture);Q.__renderTarget=_;let lt=it?_.depthTexture.image[0]:_.depthTexture.image;(!Q.__webglTexture||lt.width!==_.width||lt.height!==_.height)&&(lt.width=_.width,lt.height=_.height,_.depthTexture.needsUpdate=!0),it?Mt(_.depthTexture,0):yt(_.depthTexture,0);let dt=Q.__webglTexture,J=De(_),$=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,ht=_.depthTexture.format===Oi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ii)ut(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,$,dt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,$,dt,0);else if(_.depthTexture.format===Oi)ut(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,$,dt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,$,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function On(T){let _=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let it=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),it){let Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=it}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(O)for(let it=0;it<6;it++)fn(_.__webglFramebuffer[it],T,it);else T.texture.mipmaps.length>0?fn(_.__webglFramebuffer[0],T,0):fn(_.__webglFramebuffer,T,0);else if(O){_.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[it]),_.__webglDepthbuffer[it]===void 0)_.__webglDepthbuffer[it]=n.createRenderbuffer(),ci(_.__webglDepthbuffer[it],T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=_.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,lt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ci(_.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Kn(T,_,O){let it=i.get(T);_!==void 0&&Ie(it.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&On(T)}function jn(T){let _=T.texture,O=i.get(T),it=i.get(_);T.addEventListener("dispose",G),U(T);let Q=T.textures,lt=T.isWebGLCubeRenderTarget===!0,dt=Q.length>1;if(dt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=_.version,a.memory.textures++),lt){O.__webglFramebuffer=[];for(let J=0;J<6;J++)if(_.mipmaps.length>0){O.__webglFramebuffer[J]=[];for(let $=0;$<_.mipmaps.length;$++)O.__webglFramebuffer[J][$]=n.createFramebuffer()}else O.__webglFramebuffer[J]=n.createFramebuffer()}else{if(_.mipmaps.length>0){O.__webglFramebuffer=[];for(let J=0;J<_.mipmaps.length;J++)O.__webglFramebuffer[J]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(dt)for(let J=0,$=Q.length;J<$;J++){let ht=i.get(Q[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&ut(T)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let $=Q[J];O.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[J]);let ht=r.convert($.format,$.colorSpace),At=r.convert($.type),C=S($.internalFormat,ht,At,$.normalized,$.colorSpace,T.isXRRenderTarget===!0),Z=De(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,C,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,O.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),ci(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),_e(n.TEXTURE_CUBE_MAP,_);for(let J=0;J<6;J++)if(_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)Ie(O.__webglFramebuffer[J][$],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else Ie(O.__webglFramebuffer[J],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);P(_)?A(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let J=0,$=Q.length;J<$;J++){let ht=Q[J],At=i.get(ht),C=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(C=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(C,At.__webglTexture),_e(C,ht),Ie(O.__webglFramebuffer,T,ht,n.COLOR_ATTACHMENT0+J,C,0),P(ht)&&A(C)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,it.__webglTexture),_e(J,_),_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)Ie(O.__webglFramebuffer[$],T,_,n.COLOR_ATTACHMENT0,J,$);else Ie(O.__webglFramebuffer,T,_,n.COLOR_ATTACHMENT0,J,0);P(_)?A(J):_.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&On(T)}function N(T){let _=T.textures;for(let O=0,it=_.length;O<it;O++){let Q=_[O];if(P(Q)&&Q.mipmapsAutoUpdate===!0){let lt=R(T),dt=i.get(Q).__webglTexture;e.bindTexture(lt,dt),A(lt),e.unbindTexture()}}}let Qn=[];function Le(T){if(T.samples>0){if(ut(T)===!1){let _=T.textures,O=T.width,it=T.height,Q=n.COLOR_BUFFER_BIT,lt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(T),J=_.length>1;if(J)for(let ht=0;ht<_.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<_.length;ht++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let At=i.get(_[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,O,it,0,0,O,it,Q,n.NEAREST),l===!0&&(Qn.length=0,Qn.push(n.COLOR_ATTACHMENT0+ht),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Qn.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<_.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let At=i.get(_[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,At,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let _=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function De(T){return Math.min(s.maxSamples,T.samples)}function ut(T){let _=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function $e(T){let _=a.render.frame;u.get(T)!==_&&(u.set(T,_),T.update())}function Ft(T,_){let O=T.colorSpace,it=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Vs&&O!==ri&&(ne.getTransfer(O)===me?(it!==Hn||Q!==Pn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",O)),_}function Ht(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=nt,this.getTextureUnits=bt,this.setTextureUnits=Tt,this.setTexture2D=yt,this.setTexture2DArray=Et,this.setTexture3D=Nt,this.setTextureCube=Mt,this.rebindTextures=Kn,this.setupRenderTarget=jn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=On,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=ut,this.dispose=q}function Gv(n,t){function e(i,s=ri){let r,a=ne.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wh)return n.BYTE;if(i===Xh)return n.SHORT;if(i===Ir)return n.UNSIGNED_SHORT;if(i===bl)return n.INT;if(i===Vn)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===Sn)return n.HALF_FLOAT;if(i===Zh)return n.ALPHA;if(i===Jh)return n.RGB;if(i===Hn)return n.RGBA;if(i===Ii)return n.DEPTH_COMPONENT;if(i===Oi)return n.DEPTH_STENCIL;if(i===Sa)return n.RED;if(i===Al)return n.RED_INTEGER;if(i===ws)return n.RG;if(i===El)return n.RG_INTEGER;if(i===Rl)return n.RGBA_INTEGER;if(i===ba||i===wa||i===Ta||i===Aa)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cl||i===Pl||i===Il||i===Ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Ea||i===Bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dl||i===Nl)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ul)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fl)return r.COMPRESSED_R11_EAC;if(i===Ol)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ea)return r.COMPRESSED_RG11_EAC;if(i===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kl||i===zl||i===Gl||i===Vl||i===Hl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===Jl||i===$l||i===Kl||i===jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ql)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$l)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ql||i===tc||i===ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ql)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nc||i===ic||i===Ra||i===sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ui({vertexShader:Vv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new ns(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends Li{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,g=null,x=null,M=typeof XRWebGLBinding<"u",f=new fu,m={},w=e.getContextAttributes(),P=null,A=null,R=[],S=[],p=new Zt,b=null,U=null,I=new je;I.viewport=new ge;let F=new je;F.viewport=new ge;let G=[I,F],D=new vl,V=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let yt=R[K];return yt===void 0&&(yt=new br,R[K]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(K){let yt=R[K];return yt===void 0&&(yt=new br,R[K]=yt),yt.getGripSpace()},this.getHand=function(K){let yt=R[K];return yt===void 0&&(yt=new br,R[K]=yt),yt.getHandSpace()};function j(K){let yt=S.indexOf(K.inputSource);if(yt===-1)return;let Et=R[yt];Et!==void 0&&(Et.update(K.inputSource,K.frame,c||a),Et.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",tt);for(let K=0;K<R.length;K++){let yt=S[K];yt!==null&&(S[K]=null,R[K].disconnect(yt))}V=null,q=null,f.reset();for(let K in m)delete m[K];if(t.setRenderTarget(P),g=null,h=null,d=null,s=null,A=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(p.width,p.height,!1),U!==null){let K=U.camera;K.fov=U.fov,K.zoom=U.zoom,K.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",H),s.addEventListener("inputsourceschange",tt),w.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Nt=null,Mt=null;w.depth&&(Mt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=w.stencil?Oi:Ii,Nt=w.stencil?Ys:Vn);let qt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(qt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),A=new tn(h.textureWidth,h.textureHeight,{format:Hn,type:Pn,depthTexture:new vi(h.textureWidth,h.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Et={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new tn(g.framebufferWidth,g.framebufferHeight,{format:Hn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function tt(K){for(let yt=0;yt<K.removed.length;yt++){let Et=K.removed[yt],Nt=S.indexOf(Et);Nt>=0&&(S[Nt]=null,R[Nt].disconnect(Et))}for(let yt=0;yt<K.added.length;yt++){let Et=K.added[yt],Nt=S.indexOf(Et);if(Nt===-1){for(let qt=0;qt<R.length;qt++)if(qt>=S.length){S.push(Et),Nt=qt;break}else if(S[qt]===null){S[qt]=Et,Nt=qt;break}if(Nt===-1)break}let Mt=R[Nt];Mt&&Mt.connect(Et)}}function Y(K,yt){yt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(yt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let yt=K.near,Et=K.far;f.texture!==null&&(f.depthNear>0&&(yt=f.depthNear),f.depthFar>0&&(Et=f.depthFar)),D.near=F.near=I.near=yt,D.far=F.far=I.far=Et,(V!==D.near||q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,q=D.far),D.layers.mask=K.layers.mask|6,I.layers.mask=D.layers.mask&-5,F.layers.mask=D.layers.mask&-3;let Nt=K.parent,Mt=D.cameras;Y(D,Nt);for(let qt=0;qt<Mt.length;qt++)Y(Mt[qt],Nt);D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&K.isPerspectiveCamera&&(U={camera:K,fov:K.fov,zoom:K.zoom}),nt(K,D,Nt)};function nt(K,yt,Et){Et===null?K.matrix.copy(yt.matrixWorld):(K.matrix.copy(Et.matrixWorld),K.matrix.invert(),K.matrix.multiply(yt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(yt.projectionMatrix),K.projectionMatrixInverse.copy(yt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=jo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=K)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(K){return m[K]};let bt=null;function Tt(K,yt){if(u=yt.getViewerPose(c||a),x=yt,u!==null){let Et=u.views;g!==null&&(t.setRenderTargetFramebuffer(A,g.framebuffer),t.setRenderTarget(A));let Nt=!1;Et.length!==D.cameras.length&&(D.cameras.length=0,Nt=!0);for(let Ut=0;Ut<Et.length;Ut++){let _e=Et[Ut],Pe=null;if(g!==null)Pe=g.getViewport(_e);else{let dn=d.getViewSubImage(h,_e);Pe=dn.viewport,Ut===0&&(t.setRenderTargetTextures(A,dn.colorTexture,dn.depthStencilTexture),t.setRenderTarget(A))}let te=G[Ut];te===void 0&&(te=new je,te.layers.enable(Ut),te.viewport=new ge,G[Ut]=te),te.matrix.fromArray(_e.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(_e.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Ut===0&&(D.matrix.copy(te.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Nt===!0&&D.cameras.push(te)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=i.getBinding();let Ut=d.getDepthInformation(Et[0]);Ut&&Ut.isValid&&Ut.texture&&f.init(Ut,s.renderState)}if(Mt&&Mt.includes("camera-access")&&M){t.state.unbindTexture(),d=i.getBinding();for(let Ut=0;Ut<Et.length;Ut++){let _e=Et[Ut].camera;if(_e){let Pe=m[_e];Pe||(Pe=new ma,m[_e]=Pe);let te=d.getCameraImage(_e);Pe.sourceTexture=te}}}}for(let Et=0;Et<R.length;Et++){let Nt=S[Et],Mt=R[Et];Nt!==null&&Mt!==void 0&&Mt.update(Nt,yt,c||a)}bt&&bt(K,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),x=null}let Qt=new Jf;Qt.setAnimationLoop(Tt),this.setAnimationLoop=function(K){bt=K},this.dispose=function(){}}},Wv=new re,rp=new Gt;rp.set(-1,0,0,0,1,0,0,0,1);function Xv(n,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,tu(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,w,P,A){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),h(f,m),m.isMeshPhysicalMaterial&&g(f,m,A)):m.isMeshMatcapMaterial?(r(f,m),x(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),M(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,w,P):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Cn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Cn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let w=t.get(m),P=w.envMap,A=w.envMapRotation;P&&(f.envMap.value=P,f.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(A)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(rp),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,w,P){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*w,f.scale.value=P*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function h(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function g(f,m,w){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function M(f,m){let w=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function qv(n,t,e,i){let s={},r={};function a(w,P){let A=P.program;i.uniformBlockBinding(w,A,s[w.id])}function o(w,P){let A=s[w.id];A===void 0&&(x(w),A=l(w),s[w.id]=A,w.addEventListener("dispose",f));let R=P.program;i.updateUBOMapping(w,R);let S=t.render.frame;r[w.id]!==S&&(c(w),r[w.id]=S)}function l(w){let P=n.createBuffer(),A=w.__size,R=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,A,R),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function c(w){let P=s[w.id],A=w.uniforms,R=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let S=0,p=A.length;S<p;S++){let b=A[S];if(Array.isArray(b))for(let U=0,I=b.length;U<I;U++)u(b[U],S,U,R);else u(b,S,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(w,P,A,R){if(h(w,P,A,R)===!0){let S=w.__offset,p=w.value;if(Array.isArray(p)){let b=0;for(let U=0;U<p.length;U++){let I=p[U],F=M(I,!0);d(I,w.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,w.__data)}}function d(w,P,A){typeof w=="number"||typeof w=="boolean"?P[A]=w:w.isMatrix3?(P[A]=w.elements[0],P[A+1]=w.elements[1],P[A+2]=w.elements[2],P[A+3]=0,P[A+4]=w.elements[3],P[A+5]=w.elements[4],P[A+6]=w.elements[5],P[A+7]=0,P[A+8]=w.elements[6],P[A+9]=w.elements[7],P[A+10]=w.elements[8],P[A+11]=0):ArrayBuffer.isView(w)?P.set(w.subarray(0,P.length-A),A):w.toArray(P,A)}function h(w,P,A,R){let S=w.value,p=P+"_"+A;if(Array.isArray(S)){R[p]===void 0&&(R[p]=[]);let b=R[p],U=!1;for(let I=0;I<S.length;I++)g(S[I],b,I)===!0&&(U=!0);return U}return g(S,R,p)}function g(w,P,A){if(P[A]===void 0)return typeof w=="number"||typeof w=="boolean"?P[A]=w:ArrayBuffer.isView(w)?P[A]=w.slice():P[A]=w.clone(),!0;{let R=P[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return P[A]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(R.equals(w)===!1)return R.copy(w),!0}}return!1}function x(w){let P=w.uniforms,A=0,R=16;for(let p=0,b=P.length;p<b;p++){let U=Array.isArray(P[p])?P[p]:[P[p]];for(let I=0,F=U.length;I<F;I++){let G=U[I],D=Array.isArray(G.value)?G.value:[G.value],V=Array.isArray(P[p])||Array.isArray(G.value),q=A;for(let H=0,tt=D.length;H<tt;H++){let Y=D[H],nt=M(Y,V),bt=A%R,Tt=bt%nt.boundary,Qt=bt+Tt;A+=Tt,Qt!==0&&R-Qt<nt.storage&&(A+=R-Qt),H===0&&(q=A),A+=nt.storage}let j=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new j((A-q)/Float32Array.BYTES_PER_ELEMENT),G.__offset=q}}let S=A%R;return S>0&&(A+=R-S),w.__size=A,w.__cache={},this}function M(w,P){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=16,A.storage=48):w.isMatrix4?(A.boundary=16,A.storage=64):w.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(A.boundary=16,A.storage=w.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",w),P===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function f(w){let P=w.target;P.removeEventListener("dispose",f),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function m(){for(let w in s)n.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:m}}var Yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function Zv(){return Bi===null&&(Bi=new sl(Yv,16,16,ws,Sn),Bi.name="DFG_LUT",Bi.minFilter=Qe,Bi.magFilter=Qe,Bi.wrapS=ei,Bi.wrapT=ei,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var dc=class{constructor(t={}){let{canvas:e=_f(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:g=Pn}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let M=g,f=new Set([Rl,El,Al]),m=new Set([Pn,Vn,Ir,Ys,wl,Tl]),w=new Uint32Array(4),P=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,p=[],b=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,G=null,D=null,V=null,q=null;this._outputColorSpace=on;let j=0,H=0,tt=null,Y=-1,nt=null,bt=new ge,Tt=new ge,Qt=null,K=new he(0),yt=0,Et=e.width,Nt=e.height,Mt=1,qt=null,qe=null,Ut=new ge(0,0,Et,Nt),_e=new ge(0,0,Et,Nt),Pe=!1,te=new _i,dn=new rl,ke=!1,$n=!1,Ie=new re,ci=new W,fn=new ge,On={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kn=!1;function jn(){return tt===null?Mt:1}let N=i;function Qn(v,L){return e.getContext(v,L)}let Le,De,ut,$e,Ft,Ht,T,_,O,it,Q,lt,dt,J,$,ht,At,C,Z,st,ot,mt,xt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",_t,!1),N===null){let L="webgl2";if(N=Qn(L,v),N===null)throw Qn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(v){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Bt("WebGLRenderer: "+v.message),v}function Ot(){Le=new r_(N),Le.init(),ot=new Gv(N,Le),De=new Zx(N,Le,t,ot),ut=new kv(N,Le),De.reversedDepthBuffer&&h&&ut.buffers.depth.setReversed(!0),D=N.createFramebuffer(),V=N.createFramebuffer(),q=N.createFramebuffer(),$e=new l_(N),Ft=new Tv,Ht=new zv(N,Le,ut,Ft,De,ot,$e),T=new s_(I),_=new og(N),mt=new qx(N,_),O=new a_(N,_,$e,mt),it=new h_(N,O,_,mt,$e),C=new c_(N,De,Ht),$=new Jx(Ft),Q=new wv(I,T,Le,De,mt,$),lt=new Xv(I,Ft),dt=new Ev,J=new Dv(Le),At=new Xx(I,T,ut,it,x,l),ht=new Bv(I,it,De),xt=new qv(N,$e,De,ut),Z=new Yx(N,Le,$e),st=new o_(N,Le,$e),$e.programs=Q.programs,I.capabilities=De,I.extensions=Le,I.properties=Ft,I.renderLists=dt,I.shadowMap=ht,I.state=ut,I.info=$e}M!==Pn&&(U=new d_(M,e.width,e.height,o,s,r));let rt=new pu(I,N);this.xr=rt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let v=Le.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Le.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(v){v===void 0||v===Mt||(Mt=v,this.setSize(Et,Nt,!1))},this.getSize=function(v){return v.set(Et,Nt)},this.setSize=function(v,L,X=!0){if(rt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=v,Nt=L,e.width=Math.floor(v*Mt),e.height=Math.floor(L*Mt),X===!0&&(e.style.width=v+"px",e.style.height=L+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(Et*Mt,Nt*Mt).floor()},this.setDrawingBufferSize=function(v,L,X){Et=v,Nt=L,Mt=X,e.width=Math.floor(v*X),e.height=Math.floor(L*X),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,v,L)},this.setEffects=function(v){if(M===Pn){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(bt)},this.getViewport=function(v){return v.copy(Ut)},this.setViewport=function(v,L,X,B){v.isVector4?Ut.set(v.x,v.y,v.z,v.w):Ut.set(v,L,X,B),ut.viewport(bt.copy(Ut).multiplyScalar(jn()).round())},this.getScissor=function(v){return v.copy(_e)},this.setScissor=function(v,L,X,B){v.isVector4?_e.set(v.x,v.y,v.z,v.w):_e.set(v,L,X,B),ut.scissor(Tt.copy(_e).multiplyScalar(jn()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(v){ut.setScissorTest(Pe=v)},this.setOpaqueSort=function(v){qt=v},this.setTransparentSort=function(v){qe=v},this.getClearColor=function(v){return v.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,X=!0){let B=0;if(v){let k=!1;if(tt!==null){let ft=tt.texture.format;k=f.has(ft)}if(k){let ft=tt.texture.type,Rt=m.has(ft),pt=At.getClearColor(),St=At.getClearAlpha(),Dt=pt.r,kt=pt.g,ee=pt.b;Rt?(w[0]=Dt,w[1]=kt,w[2]=ee,w[3]=St,N.clearBufferuiv(N.COLOR,0,w)):(P[0]=Dt,P[1]=kt,P[2]=ee,P[3]=St,N.clearBufferiv(N.COLOR,0,P))}else B|=N.COLOR_BUFFER_BIT}L&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),G=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),U!==null&&U.dispose(),At.dispose(),dt.dispose(),J.dispose(),Ht.dispose(),Ft.dispose(),T.dispose(),it.dispose(),O.dispose(),mt.dispose(),xt.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",rd),rt.removeEventListener("sessionend",ad),Ns.stop()};function Yt(v){v.preventDefault(),ra("WebGLRenderer: Context Lost."),F=!0}function It(){ra("WebGLRenderer: Context Restored."),F=!1;let v=$e.autoReset,L=ht.enabled,X=ht.autoUpdate,B=ht.needsUpdate,k=ht.type;Ot(),$e.autoReset=v,ht.enabled=L,ht.autoUpdate=X,ht.needsUpdate=B,ht.type=k}function _t(v){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Jt(v){let L=v.target;L.removeEventListener("dispose",Jt),Ye(L)}function Ye(v){hi(v),Ft.remove(v)}function hi(v){let L=Ft.get(v).programs;L!==void 0&&(L.forEach(function(X){Q.releaseProgram(X)}),(v.isShaderMaterial||v.isNodeMaterial)&&Q.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,X,B,k,ft){L===null&&(L=On);let Rt=k.isMesh&&k.matrixWorld.determinantAffine()<0,pt=vm(v,L,X,B,k);ut.setMaterial(B,Rt);let St=X.index,Dt=1;if(B.wireframe===!0){if(St=O.getWireframeAttribute(X),St===void 0)return;Dt=2}let kt=X.drawRange,ee=X.attributes.position,Pt=kt.start*Dt,Kt=(kt.start+kt.count)*Dt;ft!==null&&(Pt=Math.max(Pt,ft.start*Dt),Kt=Math.min(Kt,(ft.start+ft.count)*Dt)),St!==null?(Pt=Math.max(Pt,0),Kt=Math.min(Kt,St.count)):ee!=null&&(Pt=Math.max(Pt,0),Kt=Math.min(Kt,ee.count));let ze=Kt-Pt;if(ze<0||ze===1/0)return;mt.setup(k,B,pt,X,St);let be,Me=Z;if(St!==null&&(be=_.get(St),Me=st,Me.setIndex(be)),k.isMesh)B.wireframe===!0?(ut.setLineWidth(B.wireframeLinewidth*jn()),Me.setMode(N.LINES)):Me.setMode(N.TRIANGLES);else if(k.isLine){let gn=B.linewidth;gn===void 0&&(gn=1),ut.setLineWidth(gn*jn()),k.isLineSegments?Me.setMode(N.LINES):k.isLineLoop?Me.setMode(N.LINE_LOOP):Me.setMode(N.LINE_STRIP)}else k.isPoints?Me.setMode(N.POINTS):k.isSprite&&Me.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Me.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let gn=k._multiDrawStarts,Ct=k._multiDrawCounts,En=k._multiDrawCount,pe=St?_.get(St).bytesPerElement:1,Us=Ft.get(B).currentProgram.getUniforms();for(let xn=0;xn<En;xn++)Us.setValue(N,"_gl_DrawID",xn),Me.render(gn[xn]/pe,Ct[xn])}else if(k.isInstancedMesh)Me.renderInstances(Pt,ze,k.count);else if(X.isInstancedBufferGeometry){let gn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ct=Math.min(X.instanceCount,gn);Me.renderInstances(Pt,ze,Ct)}else Me.render(Pt,ze)};function sd(v,L,X,B){G!==null&&v.isNodeMaterial&&G.setObject(B,v),ke===!0&&$.setState(v,X,!1),v.transparent===!0&&v.side===Je&&v.forceSinglePass===!1?(v.side=Cn,v.needsUpdate=!0,Kr(v,L,B),v.side=Ss,v.needsUpdate=!0,Kr(v,L,B),v.side=Je):Kr(v,L,B)}this.compile=function(v,L,X=null){X===null&&(X=v),G!==null&&G.renderStart(v,L,X),S=J.get(X),S.init(L),b.push(S),X.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),v!==X&&v.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),S.setupLights(),G!==null&&G.updateLights(S.state.lightsArray),$n=this.localClippingEnabled,ke=$.init(this.clippingPlanes,$n),ke===!0&&$.setGlobalState(this.clippingPlanes,L),G!==null&&ht.render(S.state.shadowsArray,X,L);let B=new Set;return v.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ft=k.material;if(ft)if(Array.isArray(ft))for(let Rt=0;Rt<ft.length;Rt++){let pt=ft[Rt];sd(pt,X,L,k),B.add(pt)}else sd(ft,X,L,k),B.add(ft)}),S=b.pop(),G!==null&&G.renderEnd(),B},this.compileAsync=function(v,L,X=null){let B=this.compile(v,L,X);return new Promise(k=>{function ft(){if(B.forEach(function(Rt){let St=Ft.get(Rt).currentProgram;(St===void 0||St.isReady())&&B.delete(Rt)}),B.size===0){k(v);return}setTimeout(ft,10)}Le.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let jc=null;function xm(v){jc&&jc(v)}function rd(){Ns.stop()}function ad(){Ns.start()}let Ns=new Jf;Ns.setAnimationLoop(xm),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(v){jc=v,rt.setAnimationLoop(v),v===null?Ns.stop():Ns.start()},rt.addEventListener("sessionstart",rd),rt.addEventListener("sessionend",ad),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;G!==null&&G.renderStart(v,L);let X=rt.enabled===!0&&rt.isPresenting===!0,B=U!==null&&(tt===null||X)&&U.begin(I,tt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(L),L=rt.getCamera()),v.isScene===!0&&v.onBeforeRender(I,v,L,tt),S=J.get(v,b.length),S.init(L),S.state.textureUnits=Ht.getTextureUnits(),b.push(S),Ie.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?dn.setFromArrayCamera(L):te.setFromProjectionMatrix(Ie,ni,L.reversedDepth),$n=this.localClippingEnabled,ke=$.init(this.clippingPlanes,$n),R=dt.get(v,p.length),R.init(),p.push(R),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Rt=I.xr.getDepthSensingMesh();Rt!==null&&Qc(Rt,L,-1/0,I.sortObjects)}Qc(v,L,0,I.sortObjects),R.finish(),G!==null&&G.updateLights(S.state.lightsArray),I.sortObjects===!0&&R.sort(qt,qe),Kn=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Kn&&At.addToRenderList(R,v),this.info.autoReset===!0&&this.info.reset(),ke===!0&&$.beginShadows();let k=S.state.shadowsArray;if(ht.render(k,v,L),ke===!0&&$.endShadows(),(B&&U.hasRenderPass())===!1){let Rt=R.opaque,pt=R.transmissive;if(S.setupLights(),L.isArrayCamera){let St=L.cameras;if(pt.length>0)for(let Dt=0,kt=St.length;Dt<kt;Dt++){let ee=St[Dt];ld(Rt,pt,v,ee)}Kn&&At.render(v);for(let Dt=0,kt=St.length;Dt<kt;Dt++){let ee=St[Dt];od(R,v,ee,ee.viewport)}}else pt.length>0&&ld(Rt,pt,v,L),Kn&&At.render(v),od(R,v,L)}tt!==null&&H===0&&(Ht.updateMultisampleRenderTarget(tt),Ht.updateRenderTargetMipmap(tt)),B&&U.end(I),v.isScene===!0&&v.onAfterRender(I,v,L),mt.resetDefaultState(),Y=-1,nt=null,b.pop(),b.length>0?(S=b[b.length-1],Ht.setTextureUnits(S.state.textureUnits),ke===!0&&$.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,G!==null&&G.renderEnd()};function Qc(v,L,X,B){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)X=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){let Rt=L.isArrayCamera?dn:te;if(!v.frustumCulled||v.intersectsFrustum(Rt)){B&&fn.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Ie);let pt=it.update(v),St=v.material;St.visible&&R.push(v,pt,St,X,fn.z,null,L)}}else if(v.isMesh||v.isLine||v.isPoints){let Rt=L.isArrayCamera?dn:te;if(!v.frustumCulled||v.intersectsFrustum(Rt)){let pt=it.update(v),St=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),fn.copy(v.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),fn.copy(pt.boundingSphere.center)),fn.applyMatrix4(v.matrixWorld).applyMatrix4(Ie)),Array.isArray(St)){let Dt=pt.groups;for(let kt=0,ee=Dt.length;kt<ee;kt++){let Pt=Dt[kt],Kt=St[Pt.materialIndex];Kt&&Kt.visible&&R.push(v,pt,Kt,X,fn.z,Pt,L)}}else St.visible&&R.push(v,pt,St,X,fn.z,null,L)}}}let ft=v.children;for(let Rt=0,pt=ft.length;Rt<pt;Rt++)Qc(ft[Rt],L,X,B)}function od(v,L,X,B){let{opaque:k,transmissive:ft,transparent:Rt}=v;S.setupLightsView(X),ke===!0&&$.setGlobalState(I.clippingPlanes,X),B&&ut.viewport(bt.copy(B)),k.length>0&&uo(k,L,X),ft.length>0&&uo(ft,L,X),Rt.length>0&&uo(Rt,L,X),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function ld(v,L,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[B.id]===void 0){let Pt=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[B.id]=new tn(1,1,{generateMipmaps:!0,type:Pt?Sn:Pn,minFilter:yi,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let ft=S.state.transmissionRenderTarget[B.id],Rt=B.viewport||bt;ft.setSize(Rt.z*I.transmissionResolutionScale,Rt.w*I.transmissionResolutionScale);let pt=I.getRenderTarget(),St=I.getActiveCubeFace(),Dt=I.getActiveMipmapLevel();I.setRenderTarget(ft),I.getClearColor(K),yt=I.getClearAlpha(),yt<1&&I.setClearColor(16777215,.5),I.clear(),Kn&&At.render(X);let kt=I.toneMapping;I.toneMapping=Fi;let ee=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),S.setupLightsView(B),ke===!0&&$.setGlobalState(I.clippingPlanes,B),uo(v,X,B),Ht.updateMultisampleRenderTarget(ft),Ht.updateRenderTargetMipmap(ft),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Kt=0,ze=L.length;Kt<ze;Kt++){let be=L[Kt],{object:Me,geometry:gn,material:Ct,group:En}=be;if(Ct.side===Je&&Me.layers.test(B.layers)){let pe=Ct.side;Ct.side=Cn,Ct.needsUpdate=!0,cd(Me,X,B,gn,Ct,En),Ct.side=pe,Ct.needsUpdate=!0,Pt=!0}}Pt===!0&&(Ht.updateMultisampleRenderTarget(ft),Ht.updateRenderTargetMipmap(ft))}I.setRenderTarget(pt,St,Dt),I.setClearColor(K,yt),ee!==void 0&&(B.viewport=ee),I.toneMapping=kt}function uo(v,L,X){let B=L.isScene===!0?L.overrideMaterial:null;for(let k=0,ft=v.length;k<ft;k++){let Rt=v[k],{object:pt,geometry:St,group:Dt}=Rt,kt=Rt.material;kt.allowOverride===!0&&B!==null&&(kt=B),pt.layers.test(X.layers)&&cd(pt,L,X,St,kt,Dt)}}function cd(v,L,X,B,k,ft){G!==null&&k.isNodeMaterial&&G.setObject(v,k),v.onBeforeRender(I,L,X,B,k,ft),v.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),k.onBeforeRender(I,L,X,B,v,ft),k.transparent===!0&&k.side===Je&&k.forceSinglePass===!1?(k.side=Cn,k.needsUpdate=!0,I.renderBufferDirect(X,L,B,k,v,ft),k.side=Ss,k.needsUpdate=!0,I.renderBufferDirect(X,L,B,k,v,ft),k.side=Je):I.renderBufferDirect(X,L,B,k,v,ft),v.onAfterRender(I,L,X,B,k,ft)}function hd(v){let L=0;for(let X of v)X.texture!==null&&L++;return L}function Kr(v,L,X){L.isScene!==!0&&(L=On);let B=Ft.get(v),k=S.state.lights,ft=S.state.shadowsArray,Rt=k.state.version,pt=Q.getParameters(v,k.state,ft,L,X,S.state.lightProbeGridArray),St=Q.getProgramCacheKey(pt),Dt=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;let kt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=T.get(v.envMap||B.environment,kt),B.envMapRotation=B.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,Dt===void 0&&(v.addEventListener("dispose",Jt),Dt=new Map,B.programs=Dt,B.programVariants=new Map);let ee=Dt.get(St);if(ee!==void 0){if(B.currentProgram===ee&&B.lightsStateVersion===Rt)return dd(v,pt),ee}else pt.uniforms=Q.getUniforms(v),G!==null&&v.isNodeMaterial&&G.build(v,X,pt),v.onBeforeCompile(pt,I),ee=Q.acquireProgram(pt,St),Dt.set(St,ee),B.uniforms=pt.uniforms;let Pt=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Pt.clippingPlanes=$.uniform),dd(v,pt),B.needsLights=Mm(v),B.lightsStateVersion=Rt,B.needsLights&&(Pt.ambientLightColor.value=k.state.ambient,Pt.sunLights.value=k.state.sun,Pt.sunLightShadows.value=k.state.sunShadow,Pt.directionalLights.value=k.state.directional,Pt.directionalLightShadows.value=k.state.directionalShadow,Pt.spotLights.value=k.state.spot,Pt.spotLightShadows.value=k.state.spotShadow,Pt.rectAreaLights.value=k.state.rectArea,Pt.ltc_1.value=k.state.rectAreaLTC1,Pt.ltc_2.value=k.state.rectAreaLTC2,Pt.pointLights.value=k.state.point,Pt.pointLightShadows.value=k.state.pointShadow,Pt.hemisphereLights.value=k.state.hemi,Pt.sunShadowMatrix.value=k.state.sunShadowMatrix,Pt.sunShadowCascade.value=k.state.sunShadowCascade,Pt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Pt.spotLightMatrix.value=k.state.spotLightMatrix,Pt.spotLightMap.value=k.state.spotLightMap,Pt.pointShadowMatrix.value=k.state.pointShadowMatrix),B.numLightProbeGrids=hd(S.state.lightProbeGridArray),B.currentProgram=ee,B.uniformsList=null,ee}function _m(v,L,X,B,k){let ft=Ft.get(v),Rt=ft.currentProgram.id+","+B+","+k,pt=ft.programVariants.get(Rt);return pt===void 0?(pt=Kr(v,L,X),ft.programVariants.set(Rt,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=B,ft.toneMapping=k),pt}function ud(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=Lr.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function dd(v,L){let X=Ft.get(v);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function vm(v,L,X,B,k){L.isScene!==!0&&(L=On),Ht.resetTextureUnits();let ft=L.fog,Rt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,pt=tt===null?I.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ne.workingColorSpace,St=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Dt=T.get(B.envMap||Rt,St),kt=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ee=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Pt=!!X.morphAttributes.position,Kt=!!X.morphAttributes.normal,ze=!!X.morphAttributes.color,be=Fi;B.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(be=I.toneMapping);let Me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,gn=Me!==void 0?Me.length:0,Ct=Ft.get(B),En=S.state.lights;if(ke===!0&&($n===!0||v!==nt)){let Ae=v===nt&&B.id===Y;$.setState(B,v,Ae)}let pe=!1,Us=!1;B.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==En.state.version||k.isBatchedMesh&&Ct.batching===!1||!k.isBatchedMesh&&Ct.batching===!0||k.isBatchedMesh&&Ct.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ct.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ct.instancing===!1||!k.isInstancedMesh&&Ct.instancing===!0||k.isSkinnedMesh&&Ct.skinning===!1||!k.isSkinnedMesh&&Ct.skinning===!0||k.isInstancedMesh&&Ct.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ct.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ct.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ct.instancingMorph===!1&&k.morphTexture!==null||Ct.envMap!==Dt||B.fog===!0&&Ct.fog!==ft||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==$.numPlanes||Ct.numIntersection!==$.numIntersection)||Ct.vertexAlphas!==kt||Ct.vertexTangents!==ee||Ct.morphTargets!==Pt||Ct.morphNormals!==Kt||Ct.morphColors!==ze||Ct.morphTargetsCount!==gn||Ct.numLightProbeGrids!==hd(S.state.lightProbeGridArray)?pe=!0:(Ct.outputColorSpace!==pt||Ct.toneMapping!==be)&&(Us=!0):(pe=!0,Ct.__version=B.version);let xn=Ct.currentProgram;(pe===!0||Us===!0)&&(xn=Us===!0?_m(B,L,k,pt,be):Kr(B,L,k),G&&B.isNodeMaterial&&G.onUpdateProgram(B,xn,Ct));let fo=!1,fs=!1,Fs=!1,ce=xn.getUniforms(),an=Ct.uniforms;if(ut.useProgram(xn.program)&&(fo=!0,fs=!0,Fs=!0),B.id!==Y&&(Y=B.id,fs=!0),fo||nt!==v){ut.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ce.setValue(N,"projectionMatrix",v.projectionMatrix),ce.setValue(N,"viewMatrix",v.matrixWorldInverse);let Ke=ce.map.cameraPosition;Ke!==void 0&&Ke.setValue(N,ci.setFromMatrixPosition(v.matrixWorld)),De.logarithmicDepthBuffer&&ce.setValue(N,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ce.setValue(N,"isOrthographic",v.isOrthographicCamera===!0),nt!==v&&(nt=v,fs=!0,Fs=!0)}if(Ct.needsLights&&(En.state.sunShadowMap.length>0&&ce.setValue(N,"sunShadowMap",En.state.sunShadowMap,Ht),En.state.directionalShadowMap.length>0&&ce.setValue(N,"directionalShadowMap",En.state.directionalShadowMap,Ht),En.state.spotShadowMap.length>0&&ce.setValue(N,"spotShadowMap",En.state.spotShadowMap,Ht),En.state.pointShadowMap.length>0&&ce.setValue(N,"pointShadowMap",En.state.pointShadowMap,Ht)),k.isSkinnedMesh){ce.setOptional(N,k,"bindMatrix"),ce.setOptional(N,k,"bindMatrixInverse");let Ae=k.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ce.setValue(N,"boneTexture",Ae.boneTexture,Ht))}k.isBatchedMesh&&(ce.setOptional(N,k,"batchingTexture"),ce.setValue(N,"batchingTexture",k._matricesTexture,Ht),ce.setOptional(N,k,"batchingIdTexture"),ce.setValue(N,"batchingIdTexture",k._indirectTexture,Ht),ce.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&ce.setValue(N,"batchingColorTexture",k._colorsTexture,Ht));let ui=X.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&C.update(k,X,xn),(fs||Ct.receiveShadow!==k.receiveShadow)&&(Ct.receiveShadow=k.receiveShadow,ce.setValue(N,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(an.envMapIntensity.value=L.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Zv()),fs){if(ce.setValue(N,"toneMappingExposure",I.toneMappingExposure),Ct.needsLights&&ym(an,Fs),ft&&B.fog===!0&&lt.refreshFogUniforms(an,ft),lt.refreshMaterialUniforms(an,B,Mt,Nt,S.state.transmissionRenderTarget[v.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Ae=A,Ke=0;for(let Ei of S.state.lightProbeGridArray)Ei.texture!==null&&(Ae.textures[Ke]=Ei.texture,Ae.min[Ke]=Ei.boundingBox.min,Ae.max[Ke]=Ei.boundingBox.max,Ae.resolution[Ke]=Ei.resolution,Ae.intensity[Ke]=Ei.intensity,Ke++);for(let Ei in Ae)Ae[Ei].length=Ke;an.probesSH.value=Ae.textures,an.probesMin.value=Ae.min,an.probesMax.value=Ae.max,an.probesResolution.value=Ae.resolution,an.probesIntensity.value=Ae.intensity}Lr.upload(N,ud(Ct),an,Ht)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Lr.upload(N,ud(Ct),an,Ht),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ce.setValue(N,"center",k.center),ce.setValue(N,"modelViewMatrix",k.modelViewMatrix),ce.setValue(N,"normalMatrix",k.normalMatrix),ce.setValue(N,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){let Ae=B.uniformsGroups;for(let Ke=0,Ei=Ae.length;Ke<Ei;Ke++){let pd=Ae[Ke];xt.update(pd,xn),xt.bind(pd,xn)}}return xn}function ym(v,L){v.ambientLightColor.needsUpdate=L,v.sunLights.needsUpdate=L,v.sunLightShadows.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function Mm(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(v,L,X){let B=Ft.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ft.get(v.texture).__webglTexture=L,Ft.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:X,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let X=Ft.get(v);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(v,L=0,X=0){tt=v,j=L,H=X;let B=null,k=!1,ft=!1;if(v){let pt=Ft.get(v);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(N.FRAMEBUFFER,pt.__webglFramebuffer),bt.copy(v.viewport),Tt.copy(v.scissor),Qt=v.scissorTest,ut.viewport(bt),ut.scissor(Tt),ut.setScissorTest(Qt),Y=-1;return}else if(pt.__webglFramebuffer===void 0)Ht.setupRenderTarget(v);else if(pt.__hasExternalTextures)Ht.rebindTextures(v,Ft.get(v.texture).__webglTexture,Ft.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let kt=v.depthTexture;if(pt.__boundDepthTexture!==kt){if(kt!==null&&Ft.has(kt)&&(v.width!==kt.image.width||v.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(v)}}let St=v.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(ft=!0);let Dt=Ft.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Dt[L])?B=Dt[L][X]:B=Dt[L],k=!0):v.samples>0&&Ht.useMultisampledRTT(v)===!1?B=Ft.get(v).__webglMultisampledFramebuffer:Array.isArray(Dt)?B=Dt[X]:B=Dt,bt.copy(v.viewport),Tt.copy(v.scissor),Qt=v.scissorTest}else bt.copy(Ut).multiplyScalar(Mt).round(),Tt.copy(_e).multiplyScalar(Mt).round(),Qt=Pe;if(X!==0&&(B=D),ut.bindFramebuffer(N.FRAMEBUFFER,B)&&ut.drawBuffers(v,B),ut.viewport(bt),ut.scissor(Tt),ut.setScissorTest(Qt),k){let pt=Ft.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,pt.__webglTexture,X)}else if(ft){let pt=L;for(let St=0;St<v.textures.length;St++){let Dt=Ft.get(v.textures[St]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+St,Dt.__webglTexture,X,pt)}}else if(v!==null&&X!==0){let pt=Ft.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pt.__webglTexture,X)}Y=-1};function fd(v){let L=Ft.get(v);return(L.__readFormat!==v.format||L.__readType!==v.type)&&(L.__readFormat=v.format,L.__readType=v.type,L.__formatReadable=De.textureFormatReadable(v.format),L.__typeReadable=De.textureTypeReadable(v.type)),L}this.readRenderTargetPixels=function(v,L,X,B,k,ft,Rt,pt=0){if(!(v&&v.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ft.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt]),Array.isArray(St)&&(St=St[0]),St){let Dt=ut.getBoundFramebuffer(N.READ_FRAMEBUFFER);ut.bindFramebuffer(N.READ_FRAMEBUFFER,St);try{let kt=v.textures[pt],ee=kt.format,Pt=kt.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pt);let Kt=fd(kt);if(Kt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-B&&X>=0&&X<=v.height-k&&N.readPixels(L,X,B,k,ot.convert(ee),ot.convert(Pt),ft)}finally{ut.bindFramebuffer(N.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(v,L,X,B,k,ft,Rt,pt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ft.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt]),Array.isArray(St)&&(St=St[0]),St)if(L>=0&&L<=v.width-B&&X>=0&&X<=v.height-k){let Dt=ut.getBoundFramebuffer(N.READ_FRAMEBUFFER);ut.bindFramebuffer(N.READ_FRAMEBUFFER,St);let kt=v.textures[pt],ee=kt.format,Pt=kt.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pt);let Kt=fd(kt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ze),N.bufferData(N.PIXEL_PACK_BUFFER,ft.byteLength,N.STREAM_READ),N.readPixels(L,X,B,k,ot.convert(ee),ot.convert(Pt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(N.READ_FRAMEBUFFER,Dt);let be=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await yf(N,be,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ze),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ft),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ze),N.deleteSync(be),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,X=0){let B=Math.pow(2,-X),k=Math.floor(v.image.width*B),ft=Math.floor(v.image.height*B),Rt=L!==null?L.x:0,pt=L!==null?L.y:0;Ht.setTexture2D(v,0),ut.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Rt,pt,k,ft),ut.unbindTexture()},this.copyTextureToTexture=function(v,L,X=null,B=null,k=0,ft=0){let Rt,pt,St,Dt,kt,ee,Pt,Kt,ze,be=v.isCompressedTexture?v.mipmaps[ft]:v.image;if(X!==null)Rt=X.max.x-X.min.x,pt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Dt=X.min.x,kt=X.min.y,ee=X.isBox3?X.min.z:0;else{let ce=Math.pow(2,-k);Rt=Math.floor(v.width*ce),pt=Math.floor(v.height*ce),v.isDataArrayTexture?St=be.depth:v.isData3DTexture?St=Math.floor(be.depth*ce):St=1,Dt=0,kt=0,ee=0}B!==null?(Pt=B.x,Kt=B.y,ze=B.z):(Pt=0,Kt=0,ze=0);let Me=ot.convert(L.format),gn=ot.convert(L.type),Ct;L.isData3DTexture?(Ht.setTexture3D(L,0),Ct=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ht.setTexture2DArray(L,0),Ct=N.TEXTURE_2D_ARRAY):(Ht.setTexture2D(L,0),Ct=N.TEXTURE_2D),ut.activeTexture(N.TEXTURE0),ut.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),ut.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ut.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let En=ut.getParameter(N.UNPACK_ROW_LENGTH),pe=ut.getParameter(N.UNPACK_IMAGE_HEIGHT),Us=ut.getParameter(N.UNPACK_SKIP_PIXELS),xn=ut.getParameter(N.UNPACK_SKIP_ROWS),fo=ut.getParameter(N.UNPACK_SKIP_IMAGES);ut.pixelStorei(N.UNPACK_ROW_LENGTH,be.width),ut.pixelStorei(N.UNPACK_IMAGE_HEIGHT,be.height),ut.pixelStorei(N.UNPACK_SKIP_PIXELS,Dt),ut.pixelStorei(N.UNPACK_SKIP_ROWS,kt),ut.pixelStorei(N.UNPACK_SKIP_IMAGES,ee);let fs=v.isDataArrayTexture||v.isData3DTexture,Fs=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let ce=Ft.get(v),an=Ft.get(L),ui=Ft.get(ce.__renderTarget),Ae=Ft.get(an.__renderTarget);ut.bindFramebuffer(N.READ_FRAMEBUFFER,ui.__webglFramebuffer),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ke=0;Ke<St;Ke++)fs&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ft.get(v).__webglTexture,k,ee+Ke),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ft.get(L).__webglTexture,ft,ze+Ke)),N.blitFramebuffer(Dt,kt,Dt+Rt,kt+pt,Pt,Kt,Pt+Rt,Kt+pt,N.DEPTH_BUFFER_BIT,N.NEAREST);ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||v.isRenderTargetTexture||Ft.has(v)){let ce=Ft.get(v),an=Ft.get(L);ut.bindFramebuffer(N.READ_FRAMEBUFFER,V),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,q);for(let ui=0;ui<St;ui++)fs?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ce.__webglTexture,k,ee+ui):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ce.__webglTexture,k),Fs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,an.__webglTexture,ft,ze+ui):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,an.__webglTexture,ft),k!==0?N.blitFramebuffer(Dt,kt,Dt+Rt,kt+pt,Pt,Kt,Pt+Rt,Kt+pt,N.COLOR_BUFFER_BIT,N.NEAREST):Fs?N.copyTexSubImage3D(Ct,ft,Pt,Kt,ze+ui,Dt,kt,Rt,pt):N.copyTexSubImage2D(Ct,ft,Pt,Kt,Dt,kt,Rt,pt);ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Fs?v.isDataTexture||v.isData3DTexture?N.texSubImage3D(Ct,ft,Pt,Kt,ze,Rt,pt,St,Me,gn,be.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Ct,ft,Pt,Kt,ze,be.width,be.height,St,Me,be.data):N.texSubImage3D(Ct,ft,Pt,Kt,ze,Rt,pt,St,Me,gn,be):v.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ft,Pt,Kt,Rt,pt,Me,gn,be.data):v.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ft,Pt,Kt,be.width,be.height,Me,be.data):N.texSubImage2D(N.TEXTURE_2D,ft,Pt,Kt,Rt,pt,Me,gn,be);ut.pixelStorei(N.UNPACK_ROW_LENGTH,En),ut.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pe),ut.pixelStorei(N.UNPACK_SKIP_PIXELS,Us),ut.pixelStorei(N.UNPACK_SKIP_ROWS,xn),ut.pixelStorei(N.UNPACK_SKIP_IMAGES,fo),ft===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Ct),ut.unbindTexture()},this.initRenderTarget=function(v){Ft.get(v).__webglFramebuffer===void 0&&Ht.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ht.setTextureCube(v,0):v.isData3DTexture?Ht.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ht.setTexture2DArray(v,0):Ht.setTexture2D(v,0),ut.unbindTexture()},this.resetState=function(){j=0,H=0,tt=null,ut.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var z=(n=0,t=0,e=0)=>new W(n,t,e),He=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),jt=(n,t,e)=>n+(t-n)*e,Xn=(n,t,e)=>(e=He((e-n)/(t-n)),e*e*(3-2*e)),Or=matchMedia("(pointer:coarse)").matches,ue,Ur=2,Fr=2,sn=new wr,Lt=new je(70,1,.05,160);Lt.rotation.order="YXZ";sn.matrixWorldAutoUpdate=!0;var wt={uT:{value:0},uMax:{value:z(1,1,1)},uCH:{value:z(1.75,1.55,1.27)},uCS:{value:z(1.6,1.52,1.38)},uCM:{value:z(.62,.86,1.38)},uFP:{value:z()},uFD:{value:z(0,0,-1)},uFC:{value:z()},uFM:{value:new re},uFS:{value:null},uFR:{value:z()},uFU:{value:z()},uP:{value:[new ge(0,-99,0,1),new ge(0,-99,0,1)]},uPC:{value:[z(),z()]},uRT:{value:null},uRM:{value:new re},uRY:{value:-99},uFog:{value:z(.004,.005,.007)},uSn:{value:1}},Ua="precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;",op=Ua+`
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;in vec3 position,normal;in vec2 uv;in vec4 aTint;centroid out vec3 vP,vN;centroid out vec2 vUv;centroid out vec4 vTint;
#ifdef VL
in vec4 aLight;centroid out vec3 vL;
#endif
#ifdef LM
in vec2 aUv2;centroid out vec2 vUv2;
#endif
#ifdef SKIN
in vec4 aBi,aBw;uniform mat4 uB[15];
#endif
uniform float uRoll,uTime2;
void main(){vec3 p=position,n=normal;
#ifdef SKIN
p=(modelMatrix*vec4(p,1.)).xyz;mat4 m=uB[int(aBi.x+.5)]*aBw.x+uB[int(aBi.y+.5)]*aBw.y+uB[int(aBi.z+.5)]*aBw.z+uB[int(aBi.w+.5)]*aBw.w;vec4 w=m*vec4(p,1.);vN=mat3(m)*n;
#else
vec4 w=modelMatrix*vec4(p,1.);vN=mat3(normalize(modelMatrix[0].xyz),normalize(modelMatrix[1].xyz),normalize(modelMatrix[2].xyz))*n;
#endif
vP=w.xyz;vUv=uv;vTint=aTint;
#ifdef VL
vL=aLight.rgb;
#endif
#ifdef LM
vUv2=aUv2;
#endif
gl_Position=projectionMatrix*viewMatrix*vec4(w.xyz,1.);}`,Jv=Ua+`
centroid in vec3 vP,vN;centroid in vec2 vUv;centroid in vec4 vTint;out vec4 o;uniform vec3 cameraPosition;uniform mat4 viewMatrix;
uniform sampler2D uC,uN;uniform vec3 uMax,uCH,uCS,uCM,uL,uFP,uFD,uFC,uFR,uFU,uFog;uniform mat4 uFM,uRM;uniform sampler2DShadow uFS;uniform vec4 uP[2];uniform vec3 uPC[2];uniform float uRY,uT,uSn,uGlow,uClip;uniform sampler2D uRT;
#ifdef VL
centroid in vec3 vL;
#endif
#ifdef LM
centroid in vec2 vUv2;uniform sampler2D uLM;
#endif
#ifdef HALL
uniform float uShop[6];uniform vec2 uSX;
#endif
#ifdef AC
uniform vec3 uA[6];
#endif
float n2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(n2(i),n2(i+vec2(1,0)),f.x),mix(n2(i+vec2(0,1)),n2(i+vec2(1,1)),f.x),f.y);}
float ggx(float nh,float a){a*=a;float d=nh*nh*(a-1.)+1.;return a/(3.1416*d*d);}
vec3 lit(vec3 alb,vec3 N,vec3 Vw,float rough,float metal,vec3 Lv,vec3 col){vec3 l=normalize(Lv),h=normalize(l+Vw);float nl=max(dot(N,l),0.),nh=max(dot(N,h),0.),vh=max(dot(Vw,h),0.),nv=max(dot(N,Vw),.08);float a=max(rough*rough,.012);vec3 f0=mix(vec3(.04),alb,metal);vec3 F=f0+(1.-f0)*pow(1.-vh,5.);float g=.25/mix(nl*nv,1.,.35+a*.5);return (alb*(1.-metal)/3.1416+F*min(ggx(nh,a),40.)*g)*nl*col;}
float shadow(vec3 P){vec4 s=uFM*vec4(P,1.);vec3 q=s.xyz/s.w;if(s.w<0.||abs(q.x-.5)>.5||abs(q.y-.5)>.5)return 0.;float r=n2(gl_FragCoord.xy+uT)*6.28,z=q.z-.00035;float a=0.;
#ifdef HI
for(int i=0;i<8;i++){float t=(float(i)+.5)/8.;vec2 d=vec2(cos(r+t*14.),sin(r+t*14.))*sqrt(t)*.0030;a+=texture(uFS,vec3(q.xy+d,z));}return a/8.;
#else
return texture(uFS,vec3(q.xy,z));
#endif
}
void main(){
#ifdef CLIPY
if(vP.y>uClip)discard;
#endif
vec4 t=vec4(1);
#ifdef TEX
#ifdef WARP
vec2 wu=vUv*8.,wc=floor(clamp(wu,vec2(0.),vec2(7.999))),wl=clamp(wu-wc,0.,1.);float wf=vTint.a,wk=wf*16.*wl.x*(1.-wl.x)*wl.y*(1.-wl.y);vec3 wq=vP*2.6;vec2 wn=vec2(vn(wq.xz+wq.y*1.7),vn(wq.zx*1.1+wq.y*2.3+19.))-.5;vec2 ws=vec2(vn(vP.xz*7.+vP.y*5.),vn(vP.zx*7.+vP.y*6.+5.))-.5;wl=clamp(wl+(wn*.30+ws*.05)*min(wk,1.),.004,.996);t=texture(uC,(wc+wl)/8.);t.a*=mix(1.,.45+.75*vn(vP.xz*1.9+vP.y*2.7+3.),wf);
#else
t=texture(uC,vUv);
#endif
#endif
#ifdef CUT
if(t.a<.45)discard;
#endif
vec3 alb=t.rgb*pow(clamp(vTint.rgb,0.,1.),vec3(2.2));vec3 N=normalize(vN);
#ifdef TWO
if(!gl_FrontFacing)N=-N;
#endif
vec3 Vw=normalize(cameraPosition-vP);float dist=length(cameraPosition-vP),rough=.55,metal=0.;
#ifdef EMI
vec3 e=alb*uGlow;o=vec4(e+uFog*.0,1.);return;
#endif
#ifdef NRM
vec3 nr=texture(uN,vUv).rgb;rough=nr.b;vec2 nn=nr.rg*2.-1.;vec3 dp1=dFdx(vP),dp2=dFdy(vP);vec2 du1=dFdx(vUv),du2=dFdy(vUv);vec3 p2=cross(dp2,N),p1=cross(N,dp1);vec3 Tn=p2*du1.x+p1*du2.x,Bn=p2*du1.y+p1*du2.y;float im=inversesqrt(max(max(dot(Tn,Tn),dot(Bn,Bn)),1e-12));N=normalize(Tn*im*nn.x+Bn*im*nn.y+N*sqrt(max(0.,1.-dot(nn,nn))));
#endif
#ifdef METAL
metal=.75;
#endif
#ifdef PMAT
float pm=floor(vTint.a*255.+.5);rough=pm==1.?.38:pm==2.?.3:pm==3.?.3:pm==4.?.88:PMAT;metal=pm==2.?.8:0.;
#endif
#ifdef DIRT
{float d=vn(vP.xz*.55)*.6+vn(vP.xz*1.7+7.)*.4;float w=ss2(.45,.85,d);alb*=1.-.42*w;rough=mix(rough,min(1.,rough+.34),w);float pud=ss2(.64,.70,vn(vP.xz*.42+31.)*.75+vn(vP.xz*2.1)*.25);rough=mix(rough,.05,pud);alb*=1.-.45*pud;N=normalize(mix(N,normalize(vN),pud));}
#endif
vec3 E=vec3(0);
#ifdef VL
vec3 L=clamp(vL,0.,1.);L=L*L*uMax;
#endif
#ifdef LM
vec2 q=vec2(vUv2.x/3.,vUv2.y);vec3 L=vec3(texture(uLM,q).r,texture(uLM,q+vec2(1./3.,0)).r,texture(uLM,q+vec2(2./3.,0)).r);L=L*L*uMax;
#endif
#if defined(VL)||defined(LM)
float oth=uL.y;
#ifdef HALL
{float x=clamp((vP.x-uSX.x)/uSX.y-.5,0.,1.999);int i=int(x);float f=x-float(i);float a=mix(uShop[i],uShop[i+1],f),b=mix(uShop[i+3],uShop[i+4],f);oth=mix(a,b,smoothstep(-5.,5.,vP.z));}
E=L.r*uL.x*uCH+L.g*oth*uCS+L.b*uL.z*uCM;
#else
E=L.r*uL.x*uCS+L.g*oth*uCH+L.b*uL.z*uCM;
#endif
#endif
#ifdef AC
vec3 n3=N*N;E=n3.x*(N.x>0.?uA[0]:uA[1])+n3.y*(N.y>0.?uA[2]:uA[3])+n3.z*(N.z>0.?uA[4]:uA[5]);
#endif
#ifdef DECAL
o=vec4(0);float al=t.a;if(al<.01)discard;rough=.85;
#endif
float nv=max(dot(N,Vw),0.);vec3 f0=mix(vec3(.04),alb,metal);vec3 F=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-nv,5.);
vec3 c=alb*(1.-metal)*E+F*E*(metal>0.?1.6:.55)*(1.-rough*.6);
#ifdef REFL
if(abs(vP.y-uRY)<.03){vec4 r=uRM*vec4(vP,1.);vec2 ru=r.xy/r.w+N.xz*.035;vec3 rc=textureLod(uRT,ru,min(6.,rough*8.5)).rgb;float fr=.045+.75*pow(1.-max(dot(normalize(vN),Vw),0.),4.);c+=rc*fr*pow(1.-rough*.85,1.4);}
#endif
{vec3 Lv=uFP-vP;float d=length(Lv);vec3 l=Lv/d;float ca=dot(-l,uFD);if(ca>.78&&uFC.x>0.){vec2 g=vec2(dot(-l,uFR),dot(-l,uFU))/ca;float r=length(g);float core=exp(-r*r*46.)*1.5+.50*smoothstep(.46,.20,r)+.12*smoothstep(.60,.40,r)*(.8+.2*sin(r*70.));core*=.93+.07*vn(g*9.+3.);if(core>.001){float sh=uSn>.5?shadow(vP+normalize(vN)*(.012+.0012*d)):1.;c+=lit(alb,N,Vw,rough,metal,Lv,uFC*core/(d*d*.26+1.5))*sh;}}}
for(int i=0;i<2;i++){vec3 Lv=uP[i].xyz-vP;float d2=dot(Lv,Lv);if(d2<uP[i].w*uP[i].w){float w=1.-d2/(uP[i].w*uP[i].w);c+=lit(alb,N,Vw,max(rough,.3),metal,Lv,uPC[i]*w*w/(d2+.15));}}
c=clamp(c,0.,40.);if(!(c.r+c.g+c.b<130.))c=vec3(0);
#ifdef SHADE
c+=alb*uGlow;
#endif
#ifdef GLASS
float f=.05+.75*pow(1.-nv,5.);vec3 s=vec3(0);{vec3 Lv=uFP-vP;vec3 h=normalize(normalize(Lv)+Vw);float d=length(Lv);s=uFC*pow(max(abs(dot(N,h)),0.),900.)*.9/(d*d*.2+1.);}
o=vec4(E*alb*.03+E*f*.22+s,.03+f*.22+min(.6,s.x));return;
#endif
#ifdef SKY
{float sn=vn(vUv*vec2(9.,5.))*.7+vn(vUv*vec2(31.,19.))*.3;vec3 g=vec3(.0035,.0055,.010)+uCM*uL.z*.010*smoothstep(.35,.8,sn);c=g+E*vec3(.02);}
#endif
float fg=1.-exp(-dist*.012);c=mix(c,uFog,fg*.6);
#ifdef DECAL
o=vec4(c,al);
#else
o=vec4(c,1.);
#endif
}`.replace("float n2(vec2",`float ss2(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}
float n2(vec2`),$v=op,Kv=Ua+`centroid in vec3 vP;centroid in vec2 vUv;uniform sampler2D uC;uniform float uClip;void main(){
#ifdef CLIPY
if(vP.y>uClip)discard;
#endif
#ifdef CUT
if(texture(uC,vUv).a<.45)discard;
#endif
}`,ln=!0,lp=n=>ln=n;function Mi(n,t={},e={}){let i={...n};ln&&(i.HI=1);let s={...wt,uL:{value:z(1,1,1)},uGlow:{value:1},uClip:{value:99},uRoll:{value:0},uTime2:{value:0},uC:{value:null},uN:{value:null},...t},r=new _s({glslVersion:Zs,vertexShader:op,fragmentShader:Jv,uniforms:s,defines:i,...e}),a={};for(let o of["SKIN","CLIPY","CUT"])i[o]&&(a[o]=1);return r.dm=i.GLASS||i.DECAL||i.SKY||i.EMI||i.NOSH?null:new _s({glslVersion:Zs,vertexShader:$v,fragmentShader:Kv,uniforms:s,defines:a,colorWrite:!1,side:Je}),r}var Na,Ks,zi,Wn=[],gu,xu,cp,rs={},In=new je(66,1,.12,34),Ln=new je,we={fade:0,red:0,vig:1,gr:1,exp:1,lens:0,sat:1},Ts={res:1,gamma:1};function hp(n){ue=new dc({canvas:n,antialias:!1,powerPreference:"high-performance",stencil:!1}),ue.autoClear=!0,ue.info.autoReset=!1,ue.setClearColor(66051,1),ue.outputColorSpace=Vs,ue.sortObjects=!0,gu=new Ne(new ns(2,2)),xu=new wr,xu.add(gu),cp=new Ws;let t=(e,i)=>new _s({glslVersion:Zs,depthTest:!1,depthWrite:!1,vertexShader:Ua+"in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0,1);}",fragmentShader:Ua+"in vec2 v;out vec4 o;"+e,uniforms:i});rs.dn=t("uniform sampler2D a;uniform vec2 p;uniform float k;void main(){vec3 c=texture(a,v).rgb*4.;c+=texture(a,v+p).rgb+texture(a,v-p).rgb+texture(a,v+vec2(p.x,-p.y)).rgb+texture(a,v-vec2(p.x,-p.y)).rgb;c/=8.;if(k>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.45,1.6,l);c=min(c,vec3(9.));}o=vec4(c,1);}",{a:{value:null},p:{value:new Zt},k:{value:0}}),rs.up=t("uniform sampler2D a,b;uniform vec2 p;void main(){vec3 c=vec3(0);c+=texture(a,v+vec2(-2,0)*p).rgb+texture(a,v+vec2(2,0)*p).rgb+texture(a,v+vec2(0,2)*p).rgb+texture(a,v+vec2(0,-2)*p).rgb;c+=2.*(texture(a,v+vec2(-1,1)*p).rgb+texture(a,v+vec2(1,1)*p).rgb+texture(a,v+vec2(1,-1)*p).rgb+texture(a,v+vec2(-1,-1)*p).rgb);o=vec4(c/12.+texture(b,v).rgb,1);}",{a:{value:null},b:{value:null},p:{value:new Zt}}),rs.fin=t(`uniform sampler2D a,b;uniform float t,fade,red,vig,gr,ex,lens,sat;uniform vec2 px;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 agx(vec3 c){const mat3 m=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);c=m*c;c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;float l=dot(c,vec3(.2126,.7152,.0722));c=pow(c,vec3(1.22));c=l+(c-l)*1.22;const mat3 i=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return clamp(i*c,0.,1.);}
void main(){vec2 c=v-.5;float r=dot(c,c);vec2 u=v+c*r*lens;vec3 k=texture(a,u).rgb;if(gr>0.){vec2 d=c*r*.0065;k.r=texture(a,u+d).r;k.b=texture(a,u-d).b;}k+=texture(b,u).rgb*.075;k*=ex;k*=1.-vig*smoothstep(.10,.62,r);k=agx(k);float l=dot(k,vec3(.3,.59,.11));k=mix(vec3(l),k,sat);k=mix(k,vec3(.25,.0,.0),red*smoothstep(.05,.5,r));k+=(h(v*917.+fract(t)*7.)-.5)*.045*gr*(1.-l*.6);k*=1.-fade;o=vec4(k,1);}`,{a:{value:null},b:{value:null},t:{value:0},fade:{value:0},red:{value:0},vig:{value:1},gr:{value:1},ex:{value:1},lens:{value:0},sat:{value:1},px:{value:new Zt}}),up()}function up(){zi?.dispose();let n=ln?1536:768;zi=new tn(n,n,{depthTexture:new vi(n,n,Vn),format:Sa,type:Pn}),zi.depthTexture.compareFunction=Ca,zi.depthTexture.minFilter=zi.depthTexture.magFilter=Qe,wt.uFS.value=zi.depthTexture,ue.setRenderTarget(zi),ue.clear(),ue.setRenderTarget(null)}function Fa(){let n=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,ln?1.5:1)*Ts.res;Ur=Math.max(2,Math.round(n*e)),Fr=Math.max(2,Math.round(t*e)),ue.setPixelRatio(1),ue.setSize(Ur,Fr,!1);let i=(s,r,a={})=>new tn(Math.max(1,s|0),Math.max(1,r|0),{type:Sn,format:Hn,depthBuffer:!1,...a});Na?.dispose(),Ks?.dispose(),Wn.forEach(s=>s.forEach(r=>r.dispose())),Na=i(Ur,Fr,{depthBuffer:!0,samples:ln?4:2}),Ks=ln?i(Ur/2,Fr/2,{depthBuffer:!0,generateMipmaps:!0,minFilter:yi}):null,wt.uRT.value=Ks?Ks.texture:null,Wn=[];for(let s=1;s<=(ln?6:4);s++)Wn.push([i(Ur>>s,Fr>>s),i(Ur>>s,Fr>>s)]);Lt.aspect=n/t,Lt.updateProjectionMatrix(),up()}var mu=(n,t)=>{gu.material=n,ue.setRenderTarget(t),ue.render(xu,cp)},Da=new zn,ss=new ge,ap=new ge;function dp(n,t){if(ue.info.reset(),Lt.updateMatrixWorld(),wt.uFC.value.x>.001&&wt.uSn.value>.5){In.position.copy(wt.uFP.value),In.up.set(0,1,0),In.lookAt(z().copy(wt.uFP.value).add(wt.uFD.value)),In.updateMatrixWorld(),wt.uFM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(In.projectionMatrix).multiply(In.matrixWorldInverse),wt.uFR.value.setFromMatrixColumn(In.matrixWorld,0),wt.uFU.value.setFromMatrixColumn(In.matrixWorld,1);let s=n(In,1),r=[];wt.uFS.value=null;for(let a of s)r.push(a.material),a.material=a.material.dm;ue.setRenderTarget(zi),ue.clear(),ue.render(sn,In),s.forEach((a,o)=>a.material=r[o]),wt.uFS.value=zi.depthTexture}else In.position.copy(wt.uFP.value),In.lookAt(z().copy(wt.uFP.value).add(wt.uFD.value)),In.updateMatrixWorld(),wt.uFR.value.setFromMatrixColumn(In.matrixWorld,0),wt.uFU.value.setFromMatrixColumn(In.matrixWorld,1);if(wt.uRY.value=-99,Ks&&t!==null){Ln.copy(Lt);let s=Lt.position,r=z(0,0,-1).applyQuaternion(Lt.quaternion),a=z(0,1,0).applyQuaternion(Lt.quaternion);Ln.position.set(s.x,2*t-s.y,s.z),Ln.up.set(-a.x,a.y,-a.z).multiplyScalar(1);let o=z(s.x+r.x,2*t-(s.y+r.y),s.z+r.z);Ln.up.set(a.x,-a.y,a.z).negate(),Ln.up.multiplyScalar(-1),Ln.up.set(a.x,-a.y,a.z),Ln.lookAt(o),Ln.projectionMatrix.copy(Lt.projectionMatrix),Ln.updateMatrixWorld(),wt.uRM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Ln.projectionMatrix).multiply(Ln.matrixWorldInverse),Da.setFromNormalAndCoplanarPoint(z(0,1,0),z(0,t+.01,0)).applyMatrix4(Ln.matrixWorldInverse),ss.set(Da.normal.x,Da.normal.y,Da.normal.z,Da.constant);let l=Ln.projectionMatrix;ap.set((Math.sign(ss.x)+l.elements[8])/l.elements[0],(Math.sign(ss.y)+l.elements[9])/l.elements[5],-1,(1+l.elements[10])/l.elements[14]),ss.multiplyScalar(2/ss.dot(ap)),l.elements[2]=ss.x,l.elements[6]=ss.y,l.elements[10]=ss.z+1,l.elements[14]=ss.w,n(Ln,2),wt.uRT.value=null,ue.setRenderTarget(Ks),ue.clear(),ue.render(sn,Ln),wt.uRT.value=Ks.texture,wt.uRY.value=t}n(Lt,0),ue.setRenderTarget(Na),ue.clear(),ue.render(sn,Lt);let e=Na.texture;Wn.forEach(([s],r)=>{let a=rs.dn.uniforms;a.a.value=e,a.k.value=r?0:1,a.p.value.set(1/s.width,1/s.height),mu(rs.dn,s),e=s.texture});for(let s=Wn.length-2;s>=0;s--){let r=rs.up.uniforms;r.a.value=s===Wn.length-2?Wn[s+1][0].texture:Wn[s+1][1].texture,r.b.value=Wn[s][0].texture,r.p.value.set(1/Wn[s+1][0].width,1/Wn[s+1][0].height),mu(rs.up,Wn[s][1])}let i=rs.fin.uniforms;i.a.value=Na.texture,i.b.value=Wn[0][1].texture,i.t.value=wt.uT.value,i.fade.value=we.fade,i.red.value=we.red,i.vig.value=we.vig,i.gr.value=we.gr,i.ex.value=we.exp*Ts.gamma,i.lens.value=we.lens,i.sat.value=we.sat,mu(rs.fin,null)}function fp(n,t,e){e(n,3);let i=wt.uRY.value;wt.uRY.value=-99,ue.setRenderTarget(t),ue.clear(),ue.render(sn,n),ue.setRenderTarget(null),wt.uRY.value=i}function pp(n){n.forEach(r=>ue.initTexture(r));let t=new tn(16,16,{type:Sn}),e=[];sn.traverse(r=>{(r.isMesh||r.isGroup)&&(e.push([r,r.visible,r.frustumCulled]),r.visible=!0,r.frustumCulled=!1)}),ue.setRenderTarget(t),ue.render(sn,Lt);let i=[];sn.traverse(r=>{r.isMesh&&(i.push([r,r.material]),r.material.dm?r.material=r.material.dm:r.visible=!1)});let s=wt.uFS.value;wt.uFS.value=null,ue.setRenderTarget(zi),ue.render(sn,Lt),wt.uFS.value=s,i.forEach(([r,a])=>r.material=a),e.forEach(([r,a,o])=>{r.visible=a,r.frustumCulled=o}),ue.setRenderTarget(null),t.dispose()}var Mc={};po(Mc,{C:()=>fe,ESC:()=>vc,ZN:()=>Un,bin:()=>xc,bright:()=>wu,cell:()=>yc,chunk:()=>ka,chunks:()=>Br,collide:()=>Eu,dyn:()=>Gi,dynSol:()=>Gr,flat:()=>za,free:()=>Tn,freeNear:()=>Ga,geo:()=>Va,grid:()=>Ha,item:()=>qn,lights:()=>bu,loadWorld:()=>Su,los:()=>as,lvl:()=>oe,makeMat:()=>Mu,path:()=>Au,probes:()=>As,ramp:()=>Wa,sample:()=>Te,shop:()=>at,shopAt:()=>ae,tall:()=>Tu,tex:()=>kr,vis:()=>_c,zone:()=>Wt,zoneAt:()=>ve});var Es="?v=4",Un=["W1","W2","E1","E2","C","N1","F"],Wt={},at={},Br={},fe={W:null,sol:[],marks:{},tex:{},items:{},people:null,screens:[]};Un.forEach(n=>Wt[n]={on:!0,lv:1,tgt:1,flick:0,dieAt:1e9,moon:1});var _p=async n=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());async function xc(n){let t=await fetch(n);if(!t.ok)throw Error(n);let e=await _p(await t.arrayBuffer()),i=new DataView(e.buffer).getUint32(0,!0);return{h:JSON.parse(new TextDecoder().decode(e.subarray(4,4+i))),b:e.buffer,o:4+i}}var vp=new xa;function kr(n,t,e=!0){let i=n;return fe.tex[i]||(fe.tex[i]=new Promise((s,r)=>vp.load("t/"+n+".webp"+Es,a=>{if(a.wrapS=a.wrapT=e?vr:ei,a.colorSpace=t?on:ri,a.anisotropy=ln?8:2,a.generateMipmaps=!0,a.minFilter=yi,!ln&&a.image.width>512){let o=document.createElement("canvas"),l=/goods|signs|decal|posters|arts|mdl/.test(n)||n.endsWith("_c")?2:1;l>1&&(o.width=a.image.width/l,o.height=a.image.height/l,o.getContext("2d").drawImage(a.image,0,0,o.width,o.height),a.image=o)}s(a)},void 0,r)))}function Va({h:n,b:t,o:e},i){let s=new Ni,r=i.n,a=new Uint16Array(t,e+i.u,r*2),o=new Float32Array(r*2);for(let c=0;c<r;c++)o[c*2]=a[c*2]/65535*i.us[0]+i.ul[0],o[c*2+1]=a[c*2+1]/65535*i.us[1]+i.ul[1];let l=(c,u,d,h,g)=>{let x=new ua(new c(t,e+u,r*d),d);return new da(x,h,0,g)};return s.setAttribute("position",l(Uint16Array,i.p,4,3,!0)),s.setAttribute("normal",l(Int8Array,i.q,4,3,!0)),s.setAttribute("uv",new Ve(o,2)),s.setAttribute("aTint",new Ve(new Uint8Array(t,e+i.c,r*4),4,!0)),i.l!==void 0&&s.setAttribute("aLight",new Ve(new Uint8Array(t,e+i.l,r*4),4,!0)),i.w!==void 0&&s.setAttribute("aUv2",new Ve(new Uint16Array(t,e+i.w,r*2),2,!0)),i.si!==void 0&&(s.setAttribute("aBi",new Ve(new Uint8Array(t,e+i.si,r*4),4,!1)),s.setAttribute("aBw",new Ve(new Uint8Array(t,e+i.sw,r*4),4,!0))),s.setIndex(new Ve(i.big?new Uint32Array(t,e+i.i,i.t):new Uint16Array(t,e+i.i,i.t),1)),s.boundingSphere=new xi(z(.5,.5,.5),.87),s.boundingBox=new gi(z(),z(1,1,1)),s}var jv=new Set(["glass","sky","lamp","lampX","lampO","sign","signF","glow","shade","skin","mirror"]),Qv={tvs:"signs",scrs:"signs",glows:"signs",mdc0:"mdl0",mdc1:"mdl1",mdc2:"mdl2"},mp=new Set(["mdl0","mdl1","mdl2","mdc0","mdc1","mdc2","decalb","goods","signs","decal","leaf","posters","arts","tvs","scrs","glows"]),vu=new Set(["floorA","floorB","vinyl","wood","lamin"]);async function Mu(n,t={},e={}){let i={...t},s={...e},r={};if(!jv.has(n)){i.TEX=1;let a=Qv[n]||n;s.uC={value:await kr(a+"_c",!0,!mp.has(n))},mp.has(n)||(i.NRM=1,s.uN={value:await kr(a+"_n",!1)})}return(vu.has(n)||n==="mosaic")&&vu.has(n)&&!t.AC&&(i.DIRT=1,i.REFL=1),(n==="metal"||n==="mirror")&&(i.METAL=1),["lamp","lampX","lampO","sign","signF","glow","glows","tvs","scrs"].includes(n)&&(i.EMI=1),n==="shade"&&(i.SHADE=1,r.side=Je),n==="glass"&&(i.GLASS=1,Object.assign(r,{transparent:!0,depthWrite:!1,side:Je,blending:yl,blendSrc:Ml,blendDst:va})),n==="sky"&&(i.SKY=1,r.side=Je),(n==="decal"||n==="decalb")&&(i.DECAL=1,Object.assign(r,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),(n==="leaf"||n.startsWith("mdc"))&&(i.CUT=1,i.TWO=1,r.side=Je),n.startsWith("mdl")&&(i.TWO=1,r.side=Je),Mi(i,s,r)}var zr={lamp:4.2,lampX:.02,lampO:9,sign:2.6,signF:2.2,glow:2.2,glows:1.5,tvs:1.3,scrs:1.5,shade:.5};async function ka(n,t,e,i,s,r){let a=await xc("d/"+t+".bin"+Es),o=a.h,l=new Ge;l.name=n;let c={value:z(1,1,1)},u=e==="hall"?{HALL:1}:{},d={uL:c},h;o.lm&&(h=await new Promise((x,M)=>vp.load("d/"+t+".webp"+Es,x,void 0,M)),h.generateMipmaps=!1,h.minFilter=h.magFilter=Qe,h.colorSpace=ri),e==="hall"&&(d.uShop={value:[0,0,0,0,0,0]},d.uSX={value:new Zt(n[0]==="E"?13:-55,14)});let g={name:n,g:l,uL:c,uni:d,kind:e,z:i,sh:s,gl:[],lo:z(1e9,1e9,1e9),hi:z(-1e9,-1e9,-1e9),ms:[],on:!0};for(let x of o.meshes){let M={...d};x.w!==void 0&&(M.uLM={value:h});let f=await Mu(x.m,{...u,...x.w!==void 0?{LM:1}:{VL:1}},M),m=new Ne(Va(a,x),f);m.scale.fromArray(x.sc),m.position.fromArray(x.lo),m.matrixAutoUpdate=!1,m.updateMatrix(),m.frustumCulled=!0,m.renderOrder=x.m.startsWith("decal")?5:x.m==="glass"?8:vu.has(x.m)?2:x.m==="sky"?3:0,m.userData.m=x.m,zr[x.m]&&(f.uniforms.uGlow={value:zr[x.m]},g.gl.push([x.m,f.uniforms.uGlow])),l.add(m),g.ms.push(m),g.lo.min(z().fromArray(x.lo)),g.hi.max(z().fromArray(x.lo).add(z().fromArray(x.sc)))}return l.matrixAutoUpdate=!1,sn.add(l),Br[n]=g,r&&r(),g}var As=null;async function Su(n){let t=fe.W=await(await fetch("d/world.json"+Es)).json();wt.uMax.value.fromArray(t.max),fe.sol=t.sol,fe.marks=t.marks;let e=[];for(let r of Un)e.push(()=>ka(r,r,"hall",r,null,n));e.push(()=>ka("OUT","OUT","out","C",null,n));for(let r in t.units){let a=t.units[r];if(!a.s)continue;let o=-a.r*Math.PI/180;at[r]={k:r,name:t.names[r],z:a.z,p:z().fromArray(a.p),r:a.r,lv:1,on:!0,f:z(),n:z(),c:null,marks:t.marks[r]||[]};let l=at[r];l.loc=(c,u,d=0)=>z(l.p.x+Math.cos(o)*c-Math.sin(o)*u,l.p.y+d,l.p.z-(-Math.sin(o)*c+Math.cos(o)*u)*1).setZ(l.p.z-(Math.sin(a.r*Math.PI/180)*c+Math.cos(a.r*Math.PI/180)*u)).setX(l.p.x+Math.cos(a.r*Math.PI/180)*c-Math.sin(a.r*Math.PI/180)*u),l.f=l.loc(7,0),l.n=l.loc(7,-1).sub(l.f),e.push(()=>ka(r,r,"shop",a.z,r,n),()=>ka(r+"_f",r+"_f","front",a.z,r,n))}e.push(async()=>{let r=await _p(await(await fetch("d/probes.bin"+Es)).arrayBuffer()),a=t.np;As={n:a,p:new Float32Array(r.buffer,0,a*3),v:new Uint8Array(r.buffer,a*12,a*18)},n()}),n.total=e.length+2;let i=0;await Promise.all([0,1,2,3].map(async()=>{for(;i<e.length;)await e[i++]()}));let s=await xc("d/items.bin"+Es);for(let r=0;r<s.h.meshes.length;r++){let a=s.h.meshes[r];(fe.items[s.h.of[r]]??=[]).push({m:a,g:Va(s,a)})}fe.grip=s.h.grip,n(),fe.people=await xc("d/people.bin"+Es),fe.moves=await(await fetch("d/moves.json"+Es)).json(),n(),iy()}async function qn(n,t={},e={}){let i=new Ge,s={value:[0,1,2,3,4,5].map(()=>z(.05,.05,.05))};for(let{m:r,g:a}of fe.items[n]){let o=await Mu(r.m,{AC:1,...t},{uA:s,...e});r.m==="skin"&&(o.defines.PMAT=".5"),zr[r.m]&&(o.uniforms.uGlow={value:zr[r.m]});let l=new Ne(a,o),c=new Ge;l.scale.fromArray(r.sc),l.position.fromArray(r.lo),l.renderOrder=r.m==="glass"?8:0,i.add(l)}return i.userData.A=s.value,i.traverse(r=>r.frustumCulled=!1),i}var oe=n=>n>2.7?1:0;function ve(n){let t=oe(n.y),e=n.x,i=-n.z;return i>13&&!(Math.abs(e)>13)?t?"F":"N1":!t&&i>13&&e>6.9&&i>19?"N1":e<-13?t?"W2":"W1":e>13?t?"E2":"E1":"C"}function ae(n){for(let t in at){let e=at[t];if(Math.abs(n.y-e.p.y)>3)continue;let i=e.r*Math.PI/180,s=n.x-e.p.x,r=-(n.z-e.p.z),a=s*Math.cos(i)+r*Math.sin(i),o=-s*Math.sin(i)+r*Math.cos(i);if(a>0&&a<14&&o>.1&&o<11)return e}return null}var za={reduce:!1};function bu(n,t,e=1){for(let i of Un){let s=Wt[i],r=s.on?1:0;if(s.flick>0)if(s.flick-=t,za.reduce)r=s.on?.55+.2*Math.sin(n*2):0;else{let a=Math.sin(n*2.7+i.charCodeAt(0))+Math.sin(n*7.3)*.6+Math.sin(n*1.13)*.5;r=a>.35?1:a>.1?.35:.08}s.lv=jt(s.lv,r,1-Math.exp(-t*(r>s.lv?14:22)))}for(let i in at){let s=at[i],r=s.on?1:0;s.on&&s.odd&&!za.reduce&&(r=Math.sin(n*1.3+s.p.x)+Math.sin(n*3.9+s.p.z)>1.62?.45:1),s.lv=jt(s.lv,r,1-Math.exp(-t*18))}for(let i in Br){let s=Br[i],r=Wt[s.z].lv;if(s.kind==="hall"){s.uL.value.set(r,0,1);let a=s.uni.uShop.value;if(i==="N1")a.fill(at.arcade.lv*1);else if(i==="C")a.fill(.15);else if(i==="F")a.fill(0);else for(let o in at){let l=at[o];if(l.z===i){let c=Math.round((Math.min(l.p.x,l.loc(14,0).x)-(i[0]==="E"?13:-55))/14)+(l.n.z>0?0:3);a[c]=l.lv}}for(let[o,l]of s.gl)l.value=zr[o]*(o==="lamp"?Math.max(r,.004):o==="signF"?r:o==="shade"?0:o==="glow"?Math.max(.25,r):1)}else if(s.sh){let a=at[s.sh];s.uL.value.set(a.lv,r,1);for(let[o,l]of s.gl)l.value=zr[o]*(o==="sign"||o==="lamp"||o==="shade"||o==="scrs"||o==="tvs"?a.scr!==void 0&&(o==="scrs"||o==="tvs")?a.scr:a.lv:o==="glow"?Math.max(.12,a.lv):1)*(o==="lamp"?Math.max(.002,1):1)}}}function Te(n,t,e){if(!As)return;let i=0,s=1e9,r=As.p;for(let g=0;g<As.n;g++){let x=r[g*3+1]-n.y-1.1;if(x>2||x<-2)continue;let M=r[g*3]-n.x,f=r[g*3+2]-n.z,m=M*M+f*f;m<s&&(s=m,i=g)}let a=Wt[ve(n)].lv,o=e===void 0?ae(n):e,l=o?o.lv:.25,c=wt.uMax.value,u=wt.uCH.value,d=wt.uCS.value,h=wt.uCM.value;for(let g=0;g<6;g++){let x=i*18+g*3,M=(As.v[x]/255)**2*c.x*a,f=(As.v[x+1]/255)**2*c.y*l,m=(As.v[x+2]/255)**2*c.z;t[g].set(M*u.x+f*d.x+m*h.x,M*u.y+f*d.y+m*h.y,M*u.z+f*d.z+m*h.z)}}function wu(n){let t=Wt[ve(n)],e=ae(n);return e?Math.max(e.lv,t.lv*.4):t.lv}var ty={W1:["W1","W2","C","E1","N1"],W2:["W2","W1","C","E2","F"],E1:["E1","E2","C","W1","N1"],E2:["E2","E1","C","W2","F"],C:Un,N1:["N1","C"],F:["F","C","W2","E2","E1","W1"]},gc=new _i,gp=new re,Oa=new gi,Gi=[];function _c(n,t){gp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),gc.setFromProjectionMatrix(gp);let e=n.position,i=t===2?Lt.position.y:e.y,s=ve(z(e.x,i,e.z)),r=ty[s],a=oe(i),o=[],l=t===1?30:t===2?38:ln?200:75;for(let c in Br){let u=Br[c],d=r.includes(u.z);if(d&&(Oa.set(u.lo,u.hi),d=Oa.distanceToPoint(e)<l&&gc.intersectsBox(Oa)),d&&u.kind==="out"&&(d=s==="C"&&e.z>8&&t!==1),d&&u.sh){let h=at[u.sh],g=(e.x-h.f.x)*h.n.x+(e.z-h.f.z)*h.n.z,x=Math.hypot(e.x-h.f.x,e.z-h.f.z);u.kind==="shop"?(d=g>-.4?oe(h.p.y)===a?x<(t===1?26:ln?60:30):x<18&&ln:ae(z(e.x,i,e.z))===h,t===2&&x>16&&(d=!1)):d=g>-.6||ae(z(e.x,i,e.z))===h,d&&g<-.6&&ae(z(e.x,i,e.z))!==h&&(d=!1)}if(u.g.visible=d,t===1&&d)for(let h of u.ms)h.material.dm&&(Oa.copy(h.geometry.boundingBox).applyMatrix4(h.matrix),gc.intersectsBox(Oa)&&o.push(h),h.visible=!0);if(d)for(let h of u.ms)h.visible=t===1?!!h.material.dm:!(t===2&&h.userData.m==="decal")}for(let c of Gi){let u=c.on!==!1&&!(t===1&&c.noShadow)&&!(t===3&&c.view)&&!(t===2&&c.view)&&!(t!==3&&c.camOnly);if(u&&!c.view){let d=c.p||c.g.position;u=d.distanceTo(e)<(t===1?26:t===2?22:60)&&gc.intersectsSphere(new xi(z(d.x,d.y+(c.cy??1),d.z),c.r??1.4))}c.g.visible=u,u&&t===1&&c.g.traverse(d=>{d.isMesh&&d.material.dm&&o.push(d)}),u&&c.g.traverse(d=>{d.isMesh&&(d.visible=t!==1||!!d.material.dm)})}return o}var Rs=-57,Cs=-39,wn=.5,ye=229,Si=130,Ha=[new Uint8Array(ye*Si),new Uint8Array(ye*Si)],Tu=[new Uint8Array(ye*Si),new Uint8Array(ye*Si)],yu=new Map,yp=(n,t)=>(n|0)*1e3+(t|0),Gr=[],vc=[{x0:-.66,x1:8,z:-6.15,s:1},{x0:-8,x1:.66,z:6.15,s:-1}];function Wa(n){for(let t of vc)if(Math.abs(n.z-t.z)<1.25&&n.x>t.x0-.02&&n.x<t.x1+.02)return 5*(t.s>0?n.x-t.x0:t.x1-n.x)/8.66;return null}var ey=(n,t)=>{let e=-t;if(Math.abs(n)<8&&Math.abs(e)<8)return!0;let i=Math.abs(n);return Math.abs(e)<2.6&&(i>16&&i<31.5||i>36.5&&i<50)},ny=(n,t,e)=>{let i=-t,s=Math.abs(n);return e?ey(n,t)?!1:s<=55&&s>=13&&Math.abs(i)<18||s<13&&i>-13&&i<33.2:s<=55&&s>=13&&Math.abs(i)<18||s<13&&Math.abs(i)<13||s<5&&i>-24&&i<=-13||s<7&&i>=13&&i<37||n>=7&&n<18&&i>20&&i<34?!0:n>-13&&n<=-7&&i>19.4&&i<32.2};function iy(){for(let n of fe.sol)for(let t=Math.floor(n[0]/2);t<=Math.floor(n[1]/2);t++)for(let e=Math.floor(n[4]/2);e<=Math.floor(n[5]/2);e++){let i=yp(t+100,e+100),s=yu.get(i);s||yu.set(i,s=[]),s.push(n)}for(let n=0;n<2;n++){let t=Ha[n],e=Tu[n],i=n*5;for(let s=0;s<ye;s++)for(let r=0;r<Si;r++)ny(Rs+(s+.5)*wn,Cs+(r+.5)*wn,n)||(t[r*ye+s]=1);for(let s of fe.sol){if(s[3]<i+.3||s[2]>i+1.6)continue;let r=.24;for(let a=Math.max(0,Math.floor((s[0]-r-Rs)/wn));a<=Math.min(ye-1,Math.floor((s[1]+r-Rs)/wn));a++)for(let o=Math.max(0,Math.floor((s[4]-r-Cs)/wn));o<=Math.min(Si-1,Math.floor((s[5]+r-Cs)/wn));o++){let l=Rs+(a+.5)*wn,c=Cs+(o+.5)*wn;l>s[0]-r&&l<s[1]+r&&c>s[4]-r&&c<s[5]+r&&(t[o*ye+a]=1),s[3]>i+1.5&&l>s[0]-.26&&l<s[1]+.26&&c>s[4]-.26&&c<s[5]+.26&&(e[o*ye+a]=1)}}}}var yc=(n,t)=>[He(Math.floor((n-Rs)/wn),0,ye-1),He(Math.floor((t-Cs)/wn),0,Si-1)],Tn=(n,t,e)=>{let[i,s]=yc(n,t);return!Ha[e][s*ye+i]};function Ga(n,t,e){let[i,s]=yc(n,t);for(let r=0;r<8;r++)for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++)if(Math.max(Math.abs(a),Math.abs(o))===r){let l=i+a,c=s+o;if(l>=0&&c>=0&&l<ye&&c<Si&&!Ha[e][c*ye+l])return[l,c]}return[i,s]}function as(n,t){let e=oe(n.y);if(e!==oe(t.y))return!1;let i=Math.hypot(t.x-n.x,t.z-n.z),s=Math.ceil(i/.35);for(let r=1;r<s;r++){let a=r/s,o=jt(n.x,t.x,a),l=jt(n.z,t.z,a),[c,u]=yc(o,l);if(Tu[e][u*ye+c])return!1;for(let d of Gr)if(d.on&&d.l===e&&o>d.b[0]&&o<d.b[1]&&l>d.b[2]&&l<d.b[3])return!1}return!0}var Ba=new Float32Array(ye*Si),_u=new Int32Array(ye*Si);function Au(n,t,e,i){let[s,r]=Ga(n.x,n.z,e),[a,o]=Ga(t.x,t.z,e),l=r*ye+s,c=o*ye+a,u=Ha[e];Ba.fill(1e9),_u.fill(-1);let d=[],h=[],g=(A,R)=>{let S=d.length;for(d.push(A),h.push(R);S;){let p=S-1>>1;if(h[p]<=R)break;d[S]=d[p],h[S]=h[p],S=p}d[S]=A,h[S]=R},x=()=>{let A=d[0],R=d.pop(),S=h.pop();if(d.length){let p=0;for(;;){let b=p*2+1;if(b>=d.length||(b+1<d.length&&h[b+1]<h[b]&&b++,h[b]>=S))break;d[p]=d[b],h[p]=h[b],p=b}d[p]=R,h[p]=S}return A},M=A=>{let R=Math.abs(A%ye-a),S=Math.abs((A/ye|0)-o);return Math.max(R,S)+.41*Math.min(R,S)};Ba[l]=0,g(l,M(l));let f=0,m=l,w=M(l);for(;d.length&&f++<26e3;){let A=x();if(A===c){m=c;break}let R=A%ye,S=A/ye|0,p=M(A);p<w&&(w=p,m=A);for(let b=0;b<8;b++){let U=[1,-1,0,0,1,1,-1,-1][b],I=[0,0,1,-1,1,-1,1,-1][b],F=R+U,G=S+I;if(F<0||G<0||F>=ye||G>=Si)continue;let D=G*ye+F;if(u[D]||b>3&&(u[S*ye+F]||u[G*ye+R])||i&&!i(Rs+(F+.5)*wn,Cs+(G+.5)*wn))continue;let V=!1;for(let j of Gr)if(j.on&&j.l===e){let H=Rs+(F+.5)*wn,tt=Cs+(G+.5)*wn;if(H>j.b[0]-.2&&H<j.b[1]+.2&&tt>j.b[2]-.2&&tt<j.b[3]+.2){V=!0;break}}if(V)continue;let q=Ba[A]+(b>3?1.41:1);q<Ba[D]&&(Ba[D]=q,_u[D]=A,g(D,q+M(D)))}}let P=[];for(let A=m;A>=0&&A!==l;A=_u[A])P.push(z(Rs+(A%ye+.5)*wn,e*5,Cs+((A/ye|0)+.5)*wn));return P.reverse(),P.full=m===c,P}function Eu(n,t=.27,e=1.7){let i=!1;for(let s=0;s<3;s++){let r=Math.floor(n.x/2),a=Math.floor(n.z/2);for(let o=r-1;o<=r+1;o++)for(let l=a-1;l<=a+1;l++){let c=yu.get(yp(o+100,l+100));if(c)for(let u of c)u[3]<n.y+.32||u[2]>n.y+e||(i=xp(n,t,u[0],u[1],u[4],u[5])||i)}for(let o of Gr)o.on&&o.l===oe(n.y)&&(i=xp(n,t,o.b[0],o.b[1],o.b[2],o.b[3])||i)}return i}function xp(n,t,e,i,s,r){let a=He(n.x,e,i),o=He(n.z,s,r),l=n.x-a,c=n.z-o,u=l*l+c*c;if(u>=t*t)return!1;if(u>1e-9)u=Math.sqrt(u),n.x=a+l/u*t,n.z=o+c/u*t;else{let d=[n.x-e,i-n.x,n.z-s,r-n.z],h=d.indexOf(Math.min(...d));h===0?n.x=e-t:h===1?n.x=i+t:h===2?n.z=s-t:n.z=r+t}return!0}var Xc={};po(Xc,{NIGHTS:()=>qp,P:()=>y,PAGES:()=>qu,S:()=>E,begin:()=>$u,build:()=>Ju,dbg:()=>wy,die:()=>ju,draw:()=>Wc,haunt:()=>Qu,hit:()=>hn,inView:()=>Qs,input:()=>Yi,keys:()=>Jn,paper:()=>Ji,quit:()=>Hc,save:()=>$r,set:()=>An,step:()=>ao});var Sc=new Set,Tp={},We,bc;var ai={armL:[0,0,-34],armR:[0,0,34],foreL:[-12,0,0],foreR:[-12,0,0]},Mp=[ai,{...ai,armL:[8,0,-20],foreL:[62,40,-20],hips:[0,0,3],chest:[0,6,-4],head:[0,18,4],thighL:[0,0,4],armR:[-6,0,33]},{...ai,thighL:[-22,0,2],shinL:[8,0,0],thighR:[16,0,-2],shinR:[14,0,0],armL:[16,0,-33],armR:[-18,0,33],chest:[0,-6,0]},{...ai,armL:[-62,0,-26],armR:[-66,0,24],foreL:[-14,0,0],foreR:[-10,0,0],head:[8,0,0],chest:[5,0,0]},{...ai,thighL:[-86,6,4],thighR:[-84,-6,-4],shinL:[84,0,0],shinR:[82,0,0],armL:[-18,0,-30],armR:[-18,0,30],foreL:[-12,0,0],foreR:[-12,0,0],chest:[3,0,0]},{...ai,head:[34,0,3],chest:[7,0,0]},{...ai,armL:[0,0,-38],armR:[0,0,38]},{...ai,armR:[-30,0,-70],foreR:[-28,0,-40],head:[0,-14,-5],hips:[0,0,-3]},{...ai,armL:[-84,14,-18],armR:[-88,-14,18],foreL:[-20,0,0],foreR:[-20,0,0],head:[-6,0,14],chest:[10,0,0]},{...ai,armL:[-158,0,-24],armR:[-150,0,30],foreL:[-14,0,0],foreR:[-30,0,0],head:[-22,0,10],thighL:[0,0,3],thighR:[-34,0,-3],shinR:[62,0,0]},{...ai,armL:[-112,0,-30],armR:[-62,0,30],foreL:[-10,0,0],foreR:[-34,0,0],handL:[-50,0,0],handR:[-50,0,0],head:[-66,0,12],chest:[-8,10,0],thighL:[-48,0,14],shinL:[92,0,0],thighR:[-92,0,-14],shinR:[96,0,0]},{...ai,armL:[-62,0,-30],armR:[-112,0,30],foreL:[-34,0,0],foreR:[-10,0,0],handL:[-50,0,0],handR:[-50,0,0],head:[-66,0,-12],chest:[-8,-10,0],thighL:[-92,0,14],shinL:[96,0,0],thighR:[-48,0,-14],shinR:[92,0,0]}];function Ap(){let n=fe.people;We=n.h.bones,bc=n.h.par;for(let t of n.h.meshes)Tp[t.m]={g:Va(n,t),m:t,piv:n.h.piv[t.m].map(e=>z().fromArray(e))}}var Xa=new Mn,js=new Fe,bi=new re,oi=new re,sy=z(1,1,1),ry=n=>n.d,le=class{constructor(t,e=0,i={}){let s=this.kind=t,r=Tp[s];this.d=r,this.A=[0,1,2,3,4,5].map(()=>z()),this.B=We.map(()=>new re);let a=Mi({SKIN:1,AC:1,PMAT:i.rough||".34"},{uB:{value:this.B},uA:{value:this.A}});this.mesh=new Ne(r.g,a),this.mesh.scale.fromArray(r.m.sc),this.mesh.position.fromArray(r.m.lo),this.mesh.frustumCulled=!1,this.g=new Ge,this.g.add(this.mesh),this.mesh.matrixAutoUpdate=!1,this.mesh.updateMatrix(),this.mesh.matrixWorldAutoUpdate=!1,this.mesh.matrixWorld.copy(this.mesh.matrix),this.pos=z(),this.yaw=0,this.lean=0,this.tilt=new Fe,this.r=We.map(()=>new Fe),this.q=We.map(()=>new Fe),this.lift=0,this.dy={g:this.g,p:this.pos,r:1.3,on:!0},this.set(e),Gi.push(this.dy),sn.add(this.g),Sc.add(this),this.t=Math.random()*9}set(t,e=1){let i=typeof t=="number"?Mp[t]:t;return this.pose=t,We.forEach((s,r)=>{let a=i[s]||[0,0,0];js.setFromEuler(Xa.set(a[0]*Math.PI/180,a[1]*Math.PI/180,a[2]*Math.PI/180,"ZYX")),e>=1?this.q[r].copy(js):this.q[r].slerp(js,e)}),this.lift=t===4||i===Mp[4]?-.44:t===6?.1:0,this}head(t,e=0){let i=We.indexOf("head");return this.q[i].setFromEuler(Xa.set(e,t,0,"YXZ")),this}look(t,e=1.3){let i=this.pos.y+1.5,s=Math.atan2(t.x-this.pos.x,t.z-this.pos.z)-this.yaw,r=He(Math.atan2(Math.sin(s),Math.cos(s)),-e,e),a=Math.hypot(t.x-this.pos.x,t.z-this.pos.z);return this.head(r,-He(Math.atan2(t.y-i,a),-.6,.6))}place(t,e){return this.pos.copy(t),e!==void 0&&(this.yaw=e),this}justHead(){return this.only=!0,this.lift=0,this}crawl(t,e=.45){let i=Math.floor(t*2)%2;return this.set(i?10:11,e),this.lift=.3+.03*Math.abs(Math.sin(t*6.28)),this.tilt.setFromAxisAngle(z(1,0,0),1.32),this}up(t=!0){if(this.only){let s=We.indexOf("head"),r=ry(this).piv[s];bi.makeRotationY(this.yaw),oi.makeRotationFromQuaternion(this.tilt),bi.multiply(oi),bi.setPosition(this.pos.x,this.pos.y+.105,this.pos.z),oi.makeTranslation(-r.x,-r.y-.105,-r.z-.01),bi.multiply(oi);let a=new re().makeScale(0,0,0).setPosition(this.pos);return We.forEach((o,l)=>this.B[l].copy(l===s?bi:a)),t&&Te(this.pos,this.A,this.sh),this}bi.makeRotationY(this.yaw),this.pose===6?(oi.makeRotationX(-Math.PI/2),bi.multiply(oi)):this.tilt.w<.99999&&(oi.makeRotationFromQuaternion(this.tilt),bi.multiply(oi)),bi.setPosition(this.pos.x,this.pos.y+this.lift+(this.bob||0),this.pos.z),this.pose===6&&(oi.makeTranslation(0,-.8,0),bi.multiply(oi));let e=this.d,i=this.W??=We.map(()=>new re);return We.forEach((s,r)=>{let a=e.piv[r],o=this.W[r];o.compose(a,this.q[r],sy),oi.makeTranslation(-a.x,-a.y,-a.z),o.multiply(oi),bc[r]>=0?o.premultiply(this.W[bc[r]]):o.premultiply(bi)}),We.forEach((s,r)=>this.B[r].copy(this.W[r])),this.only&&We.forEach((s,r)=>{s!=="head"&&this.B[r].makeScale(0,0,0).setPosition(this.pos)}),t&&Te(this.pos,this.A,this.sh),this}at(t,e){let i=We.indexOf(t);return(e||z()).clone().add(this.d.piv[i]).applyMatrix4(this.W[i])}kill(){Sc.delete(this);let t=Gi.indexOf(this.dy);t>=0&&Gi.splice(t,1),sn.remove(this.g),this.mesh.material.dispose(),this.dead=!0}},ay=[["thighL","uL","kL","thighL","shinL"],["shinL","kL","tL","shinL","footL"],["thighR","uR","kR","thighR","shinR"],["shinR","kR","tR","shinR","footR"],["armL","aL","fL","armL","foreL"],["foreL","fL","hL","foreL","handL"],["armR","aR","fR","armR","foreR"],["foreR","fR","hR","foreR","handR"]],Sp=z(),bp=z(),wp=new Fe,oy=new Fe;function Vr(n,t,e,i=1){let s=fe.moves[t],r=fe.moves.k,a=s.f.length,o=(e%1+1)%1*a,l=Math.floor(o)%a,c=(l+1)%a,u=o-Math.floor(o),d=S=>{let p=r.indexOf(S)*3;return z(jt(s.f[l][p],s.f[c][p],u),jt(s.f[l][p+1],s.f[c][p+1],u),jt(s.f[l][p+2],s.f[c][p+2],u))},h={},g=d("uL").sub(d("uR")).normalize(),x=Math.atan2(-g.z,g.x),M=d("aL").sub(d("aR")).normalize(),f=Math.atan2(-M.z,M.x),m=d("neck").sub(d("hip")).normalize(),w=new Fe().setFromEuler(Xa.set(0,x*.8,Math.asin(He(g.y,-.3,.3)),"YXZ")),P=new Fe().setFromUnitVectors(z(0,1,0),m).multiply(new Fe().setFromEuler(Xa.set(0,f*.8,0))),A=(S,p,b)=>{let U=We.indexOf(S);h[S]=p,js.copy(p),b&&js.premultiply(oy.copy(h[b]).invert()),n.q[U].slerp(js,i)};A("hips",w),A("chest",P,"hips");for(let[S,p,b,U,I]of ay){Sp.copy(n.d.piv[We.indexOf(I)]).sub(n.d.piv[We.indexOf(U)]).normalize(),bp.copy(d(b)).sub(d(p)).normalize();let F=We[bc[We.indexOf(S)]],G=h[F],D=Sp.clone().applyQuaternion(G);wp.setFromUnitVectors(D,bp),A(S,wp.clone().multiply(G),F)}for(let S of"LR")n.q[We.indexOf("foot"+S)].slerp(js.copy(h["shin"+S]).invert().multiply(new Fe().setFromEuler(Xa.set(t==="run"?.15:.05,0,0))),i*.8),n.q[We.indexOf("hand"+S)].identity();let R=1e9;n.bob=0,n.up(!1);for(let S of"LR")R=Math.min(R,n.at("foot"+S,z(0,-.09,0)).y,n.at("foot"+S,z(0,-.085,.16)).y);n.bob=n.pos.y-R}var qa=(n,t)=>fe.moves[t].s*n.d.piv[We.indexOf("thighL")].y;var Rc={};po(Rc,{L:()=>Cp,any:()=>Yn,at:()=>et,has:()=>ly,hush:()=>$a,play:()=>se,set:()=>Ec,start:()=>Ac,stopAll:()=>Hr,subs:()=>Is,tick:()=>Cu,vol:()=>os});var xe,Ps,Ja,Ya,Za,Tc={};var os={all:1,mus:1},Is={on:!1,fn:null},Ep={ring:"phone ringing",breath0:"heavy breathing",breath1:"breathing",breath2:"someone holds their breath",breath3:"breath",roll0:"shutter rattling",slam:"shutter slams",bang0:"banging on metal",bang1:"banging on metal",bang2:"banging on glass",relay:"lights shut down",creak0:"creaking",creak1:"creaking",creak2:"creaking",creak3:"cracking",laugh:"a child laughs",knock:"knocking",chime:"clocks strike",tile:"something falls",fall:"something heavy falls",glass:"glass breaks",pl0:"stiff footsteps",pl1:"stiff footsteps",key:"keys jingle",coin:"a coin drops",scream0:"scream",scream1:"scream",wet:"wet footsteps",drag:"something is dragged"},Cp=["step0","step1","step2","step3","step4","step5","cstep0","cstep1","cstep2","cstep3","pl0","pl1","pl2","pl3","roll0","roll1","roll2","slam","bang0","bang1","bang2","relay","breaker","click","click1","lock","key","coin","drag","drag1","paper","soft","tile","glass","fall","ring","breath0","breath1","breath2","breath3","creak0","creak1","creak2","creak3","laugh","chime","wet","knock","scream0","scream1","door","thud","hum","rumble","wind","drip","drip1","static","lab","tick","muz0","muz1","muz2","muz3","dread","run","done","morning"];function Ac(){if(xe){xe.resume();return}xe=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),Ps=xe.createGain();let n=xe.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=8,n.release.value=.18,Ps.connect(n).connect(xe.destination),Ya=xe.createGain(),Ja=xe.createGain(),Ya.connect(Ps),Ja.connect(Ps),Za=xe.createGain(),Za.gain.value=.34;let t=xe.createGain();t.gain.value=.5,[.079,.127,.181,.233].forEach((e,i)=>{let s=xe.createDelay(1),r=xe.createGain(),a=xe.createBiquadFilter(),o=xe.createStereoPanner();s.delayTime.value=e,r.gain.value=.62,a.type="lowpass",a.frequency.value=2300,o.pan.value=i%2?.7:-.7,Za.connect(s),s.connect(a),a.connect(r),r.connect(s),a.connect(o),o.connect(t)}),t.connect(Ya),Ec(),Cp.forEach(async e=>{try{Tc[e]=await xe.decodeAudioData(await(await fetch("a/"+e+".mp3")).arrayBuffer())}catch{}})}var ly=n=>!!Tc[n];function Ec(){Ps&&(Ps.gain.setTargetAtTime(os.all*.9,xe.currentTime,.05),Ja.gain.setTargetAtTime(os.mus*.8,xe.currentTime,.1))}function $a(n){Ps&&Ps.gain.setTargetAtTime(n?0:os.all*.9,xe.currentTime,.12)}function cy(n){let t=z().copy(n).sub(Lt.position),e=z(0,0,-1).applyQuaternion(Lt.quaternion),i=Math.atan2(e.x*t.z-e.z*t.x,e.x*t.x+e.z*t.z);return Math.abs(i)<.6?"ahead":Math.abs(i)>2.4?"behind":i>0?"right":"left"}var Ru=class{constructor(t,e){this.n=t,this.o=e,this.p=e.p,this.v=e.v??1,this.g=xe.createGain(),this.g.gain.value=0,this.f=xe.createBiquadFilter(),this.f.type="lowpass",this.f.frequency.value=18e3,this.s=xe.createBufferSource(),this.s.buffer=Tc[t],this.s.loop=!!e.loop,this.s.connect(this.f),this.f.connect(this.g),e.p?(this.pn=xe.createPanner(),this.pn.panningModel=e.hr?"HRTF":"equalpower",this.pn.distanceModel="inverse",this.pn.refDistance=e.ref??2,this.pn.rolloffFactor=e.roll??1.3,this.g.connect(this.pn),this.pn.connect(e.mus?Ja:Ya),e.dry||this.pn.connect(Za)):(this.g.connect(e.mus?Ja:Ya),e.wet&&this.g.connect(Za)),this.s.start(xe.currentTime+(e.wait||0),e.at||0),this.fade(this.v,e.fi??.01),wc.add(this),this.s.onended=()=>{this.off=!0,wc.delete(this)},this.up(!0)}up(t){if(!this.p||this.off)return;let e=this.p,i=this.pn;i.positionX?(i.positionX.value=e.x,i.positionY.value=e.y,i.positionZ.value=e.z):i.setPosition(e.x,e.y,e.z);let s=Lt.position,r=1;oe(e.y)!==oe(s.y)?r=.35:e.distanceTo(s)>1.5&&!as(s,e)&&(r=.45),this.o.muf&&(r*=this.o.muf());let a=r>=1?18e3:r>.4?1500:650;this.f.frequency.setTargetAtTime(a,xe.currentTime,t?.001:.15)}fade(t,e=.3){this.v=t,this.g.gain.cancelScheduledValues(xe.currentTime),this.g.gain.setTargetAtTime(t,xe.currentTime,Math.max(.002,e/3))}stop(t=.15){if(!this.off){this.fade(0,t);try{this.s.stop(xe.currentTime+t*1.6+.02)}catch{}}}},wc=new Set;function se(n,t={}){return!xe||!Tc[n]?{stop(){},fade(){},off:!0}:(Is.on&&Is.fn&&Ep[n]&&!t.quiet&&Is.fn("["+Ep[n]+(t.p?", "+cy(t.p):"")+"]"),new Ru(n,t))}var et=(n,t,e=1,i={})=>se(n,{p:t.clone?t.clone():t,v:e,...i}),Yn=(n,t)=>n+(Math.random()*t|0),Rp=0;function Cu(n){if(!xe)return;let t=xe.listener,e=Lt.position,i=z(0,0,-1).applyQuaternion(Lt.quaternion);t.positionX?(t.positionX.value=e.x,t.positionY.value=e.y,t.positionZ.value=e.z,t.forwardX.value=i.x,t.forwardY.value=i.y,t.forwardZ.value=i.z,t.upX.value=0,t.upY.value=1,t.upZ.value=0):(t.setPosition(e.x,e.y,e.z),t.setOrientation(i.x,i.y,i.z,0,1,0)),(Rp+=n)>.12&&(Rp=0,wc.forEach(s=>s.up()))}function Hr(n=.3){wc.forEach(t=>t.stop(n))}var Uc={};po(Uc,{black:()=>Zn,cap:()=>Gu,card:()=>Lu,clock:()=>hy,credits:()=>Bu,dot:()=>ku,keep:()=>Xi,load:()=>Lc,night:()=>Dc,on:()=>Ic,over:()=>Du,page:()=>Uu,pages:()=>Fu,pause:()=>Ou,play:()=>Nc,saved:()=>Qa,set:()=>Hi,settings:()=>Dp,state:()=>pn,store:()=>Pc,strip:()=>zu,title:()=>Xr,won:()=>Nu});var rn=n=>document.querySelector(n);var Vi=(n,t)=>{try{let e=localStorage.getItem("em-"+n);return e===null?t:JSON.parse(e)}catch{return t}},Wr=(n,t)=>{try{t===null?localStorage.removeItem("em-"+n):localStorage.setItem("em-"+n,JSON.stringify(t))}catch{}},Iu=matchMedia("(pointer:coarse)").matches,Hi=Object.assign({hi:!Iu,vol:.9,mus:.9,sens:1,gamma:1,jump:"full",flick:!1,bob:!0,subs:!1},Vi("set",{})),Pc={get:Vi,put:Wr},Ls={},Ic=n=>Ls=n,Lp=()=>{Wr("set",Hi),Ls.set&&Ls.set()},pn={at:"load"},Wi=n=>{pn.at=n,document.body.dataset.s=n;for(let e of document.querySelectorAll(".scr"))e.hidden=e.id!==n;let t=rn("#"+n+" button:not([disabled])");t&&!Iu&&t.focus({preventScroll:!0})},Lc=n=>{rn("#load i").style.width=Math.round(n*100)+"%"},Dc=()=>Vi("night",1);function Xr(){let n=Vi("save",null),t=Dc(),e=[];n&&e.push(["100","Continue","cont",n.mode==="five"?"Night "+n.night:"One night"]),e.push(["101","One night","one","8 shops"],["102","Five nights","five","Night "+t],["103","Overtime","over",Vi("best",0)?"Best "+Vi("best",0):"No end"],["104","After hours","closed","Nobody here"],["201","Settings","set",""],["202","Lost pages","pages",Vi("pages",[]).length+" of 8"],["203","Credits","cred",""]),rn("#rows").innerHTML=e.map(i=>`<li><button data-a="${i[2]}"><b>${i[0]}</b><span>${i[1]}</span><em>${i[3]}</em></button></li>`).join(""),Wi("title")}var Ka=(n,t)=>`<div class="seg" role="group">${t.map(([e,i])=>`<button data-k="${n}" data-v='${JSON.stringify(e)}' aria-pressed="${Hi[n]===e}">${i}</button>`).join("")}</div>`,Cc=(n,t,e)=>`<input type="range" min="${t}" max="${e}" step=".05" value="${Hi[n]}" data-r="${n}" aria-label="${n}">`,ja="title";function Dp(n){ja=n||ja,rn("#form").innerHTML=[["Picture",Ka("hi",[[!1,"Low"],[!0,"High"]])],["Brightness",Cc("gamma",.5,1.8)],[Iu?"Touch speed":"Mouse speed",Cc("sens",.3,2.5)],["Volume",Cc("vol",0,1)],["Music",Cc("mus",0,1)],["Jumpscares",Ka("jump",[["full","Full"],["reduced","Softer"],["off","Off"]])],["Flicker",Ka("flick",[[!1,"Normal"],[!0,"Calm"]])],["Head bob",Ka("bob",[[!0,"On"],[!1,"Off"]])],["Sound captions",Ka("subs",[[!0,"On"],[!1,"Off"]])]].map(t=>`<div class="row"><span>${t[0]}</span>${t[1]}</div>`).join(""),Wi("set")}function Lu(n,t,e){rn("#cd").innerHTML=`<header><b>TIME CARD</b><span>No. 00${n+13}</span></header><dl><dt>Name</dt><dd class="hw">you</dd><dt>Job</dt><dd class="hw">night guard</dd><dt>Shift</dt><dd class="hw">${t==="five"?["Mon","Tue","Wed","Thu","Fri"][n-1]:t==="one"?"Sun":t==="over"?"overtime":"day off"}</dd></dl><table><tr><th>IN</th><th>OUT</th></tr><tr><td><i class="st">NOV ${13+n} 2004<br>10:0${n} PM</i></td><td></td></tr></table>`,Wi("card");let i=0,s=()=>{i||(i=1,e())};setTimeout(()=>Ls.snd("breaker"),650),setTimeout(s,2900),rn("#card").onclick=s}var Np=n=>{let t=Math.floor(n/60*22)+602;return(Math.floor(t/60)%12||12)+":"+String(t%60).padStart(2,"0")+(Math.floor(t/60)>=12&&Math.floor(t/60)<24?" AM":" PM")},hy=Np;function Du(n){if(document.exitPointerLock?.(),rn("#ctxt").innerHTML=`<span>CAM ${10+(n.t*7|0)%14}</span><span>NOV ${13+n.night} 2004  ${Np(n.t)}</span>`,n.mode==="over"){let t=Math.max(Vi("best",0),n.score);Wr("best",t),rn("#cnum").textContent=`${n.score} shops closed, best ${t}`}else rn("#cnum").textContent=`${n.done.size} of ${n.list.length} shops closed`;Wi("over")}function Nu(n){document.exitPointerLock?.();let t=n.mode==="five";t&&Wr("night",Math.min(5,n.night+1));let e=t&&n.night===5;e&&Wr("beat",!0),rn("#cd2").innerHTML=`<header><b>TIME CARD</b><span>No. 00${n.night+13}</span></header><table><tr><th>IN</th><th>OUT</th></tr><tr><td><i class="st s">NOV ${13+n.night} 2004<br>10:0${n.night} PM</i></td><td><i class="st">NOV ${14+n.night} 2004<br>${n.mode==="closed"?"11:30 PM":"6:00 AM"}</i></td></tr></table><p class="hw">${e?"You can go home now.":n.mode==="closed"?"All quiet.":`${n.list.length} shops closed`}</p><div class="bt">${t&&!e?'<button data-a="five">Next night</button>':'<button data-a="again">Clock in again</button>'}<button data-a="quit">Leave</button></div>`,Wi("won"),setTimeout(()=>Ls.snd("breaker"),700)}var Up=["Nov 2. New job. Easy. Close the shops, lock the doors, go home. The last man left in a hurry. His coat is still in the locker.","Nov 5. I counted the mannequins in the big clothes shop. Eight. I counted again on my way back. Nine.","Nov 6. They do not walk. I never see them walk. I look away and they are somewhere else. So I do not look away.","Nov 8. The one on the floor does not care if you look. It does not like the flashlight. Hold it on him.","Nov 9. There is a shop on level 2 that is not on the map. The sign says STORE. Do not go in. Just close it.","Nov 11. Something in the photo booth. Four pictures of me. I only sat down for three.","Nov 13. My keys are ringing in the west hall. I have my keys here in my hand.","Nov 14. My face feels stiff. I will stand here for a bit. If you find my cap, please do not put it on."];function Uu(n,t){let e=rn("#page");rn("#ptx").textContent=Up[n],e.hidden=!1;let i=0,s=()=>{i||(i=1,e.hidden=!0,removeEventListener("mousedown",s),removeEventListener("keydown",s),t())};setTimeout(()=>{addEventListener("mousedown",s),addEventListener("keydown",s),e.onclick=s},500)}function Fu(){let n=Vi("pages",[]);ja="title",rn("#plist").innerHTML=Up.map((t,e)=>n.includes(e)?`<li>${t}</li>`:'<li class="no">Not found</li>').join(""),Wi("pages")}var Xi=n=>Wr("save",n),Qa=()=>Vi("save",null);function Nc(){Wi("play")}function Ou(){Wi("pause")}function Bu(){ja="title",Wi("cred")}var Pp=-1,Pu=0;function ku(n,t){n!==Pp&&(Pp=n,rn("#dot").dataset.k=n,rn("#act").dataset.k=n),t=Math.max(0,Math.min(1,t)),(Math.abs(t-Pu)>.01||t===0&&Pu)&&(Pu=t,rn("#ring").style.strokeDashoffset=(1-t)*88)}function Zn(n){let t=rn("#black");t.style.transition="none",t.style.opacity=1,setTimeout(()=>{t.style.transition="opacity .12s",t.style.opacity=0},n*1e3)}function zu(n){let t=rn("#strip");t.hidden=!1;let e=0,i=()=>{e||(e=1,t.hidden=!0,n())};setTimeout(()=>t.onclick=i,300),setTimeout(i,3600)}var Ip;function Gu(n){let t=rn("#cap");t.textContent=n,t.hidden=!1,clearTimeout(Ip),Ip=setTimeout(()=>t.hidden=!0,2200)}document.addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;if(t.dataset.k&&t.dataset.v){Hi[t.dataset.k]=JSON.parse(t.dataset.v),t.parentNode.querySelectorAll("button").forEach(i=>i.setAttribute("aria-pressed",i===t)),Lp(),Ls.snd("click");return}let e=t.dataset.a;e&&(Ls.snd("click"),e==="set"?Dp(pn.at==="pause"?"pause":"title"):e==="back"?ja==="pause"?Wi("pause"):Xr():Ls.go(e))});document.addEventListener("input",n=>{let t=n.target.dataset.r;t&&(Hi[t]=+n.target.value,Lp())});var An=Hi,Xt=(n=1,t)=>t===void 0?Math.random()*n:n+Math.random()*(t-n),Vt=n=>n[Math.random()*n.length|0],so=n=>{n=[...n];for(let t=n.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[n[t],n[e]]=[n[e],n[t]]}return n},y={p:z(-9.6,0,-22.2),v:z(),yaw:-Math.PI/2,pitch:0,step:0,bob:0,run:0,stam:1,h:1.66,light:!0,bat:1,shake:0,zoom:0,alive:!0,paper:0,want:0},Jn={},Yi={x:0,y:0,act:!1,run:!1,md:0},E={on:!1,mode:"one",night:1,t:0,list:[],done:new Set,fuses:2,phase:"shift",mon:[],out:[],cool:35,tension:0,last:"",seen:new Set,scares:0,evt:[]},kc={music:["odd","phone","foot","again","head"],toys:["monkey","odd","phone","teddy","teddy"],shoes:["foot","odd","phone","head"],pets:["cage","foot","phone","odd","again"],clothes:["curtain","odd","foot","head"],books:["phone","foot","odd","again","head"],video:["tv","phone","odd","again"],volt:["tv","phone","odd","again"],furn:["odd","phone","foot","teddy"],photo:["strip","odd","phone","head"],candy:["foot","odd","phone","teddy"],sport:["odd","foot","phone","head"],clock:["chime","odd","phone","head"],arcade:["p2","odd","phone","again"]},uy={music:"muz0",toys:"muz3",shoes:"muz1",pets:"muz1",clothes:"muz0",books:"muz1",video:"muz0",volt:"muz0",furn:"muz1",photo:"muz3",candy:"muz3",sport:"muz0",clock:"muz3",arcade:"muz0"},Oe={},Nn=[],hs,us,Hu,qr,eo,no,Xe=null,Zu=null,wi=0,Zi={},cs=0,Zr=[],gt={},Jr=[],ct=(n,t)=>Zr.push({t:n,f:t}),Re=n=>n*Math.PI/180,Fn=(n,t)=>n.marks.filter(e=>e.n===t),Gc=n=>n.reduce((t,e)=>!t||e.p[1]>t.p[1]+.01?e:t,null),Ce=n=>z().fromArray(n.p),Se=()=>Lt.position,er=(n,t=.8)=>z().copy(n).sub(Se()).normalize().dot(z(0,0,-1).applyQuaternion(Lt.quaternion))>t,Qs=(n,t=.7)=>new _i().setFromProjectionMatrix(new re().multiplyMatrices(Lt.projectionMatrix,Lt.matrixWorldInverse)).intersectsSphere(new xi(n,t)),Wu=n=>y.light&&y.bat>.02&&Se().distanceTo(n)<24&&z().copy(n).sub(Se()).normalize().dot(wt.uFD.value)>.86,mn=n=>Qs(n,.6)&&oe(n.y)===oe(y.p.y)&&as(Se(),n)&&(Wu(n)||wu(n)>.35||Se().distanceTo(n)<3.2),Yr=(n,t,e=[0,0,1,1])=>{let i=new ns(n,t),s=i.attributes.uv;for(let r=0;r<4;r++)s.setXY(r,jt(e[0],e[2],s.getX(r)),jt(e[1],e[3],s.getY(r)));return i.setAttribute("aTint",new Ve(new Uint8Array(16).fill(255),4,!0)),i};function Dn(n,t={}){return Gi.push(n.userData.d={g:n,p:t.p||n.position,r:t.r??1,cy:t.cy??0,on:!0,...t}),sn.add(n),n}function Vc(n){let t=Gi.indexOf(n?.userData.d);t>=0&&Gi.splice(t,1),n&&sn.remove(n)}async function Ju(n){Ap();let t=new Ge,e=await qn("torch");e.rotation.y=Math.PI,t.add(e);let i=new Ge,s=await qn("clip");i.add(s),Oe={hr:t,hl:i,torch:e,clip:s},eo=document.createElement("canvas"),eo.width=640,eo.height=880,no=new Tr(eo),no.colorSpace=on,no.anisotropy=4;let r=Mi({AC:1,TEX:1,SHADE:1,PMAT:".8"},{uC:{value:no},uGlow:{value:0},uA:{value:s.userData.A}});Oe.pm=r;let a=new Ne(Yr(.212,.292),r);a.position.set(0,-.012,.004),s.add(a);for(let d of[t,i])Dn(d,{view:!0,noShadow:!0}),d.traverse(h=>h.frustumCulled=!1);n&&n(),Oe.rec=await qn("receiver"),Dn(Oe.rec,{view:!0,noShadow:!0}),Oe.rec.userData.d.on=!1;for(let d in at){let h=at[d];h.sh=await qn(d==="extra"?"solid":"grille",{CLIPY:1},{uClip:{value:h.p.y+3.08}}),h.sh.rotation.y=Re(h.r);let g=h.loc(7,.27);h.sh.position.copy(g),Dn(h.sh,{r:3.6,cy:1.4,p:z(g.x,h.p.y,g.z)}),h.st=await qn("strap"),h.st.rotation.y=Re(h.r),h.st.position.copy(h.loc(7,.24)),Dn(h.st,{r:1.2});let x=h.loc(4.3,.27),M=h.loc(9.7,.27);h.sol={on:!1,l:oe(h.p.y+.1),b:[Math.min(x.x,M.x)-.08,Math.max(x.x,M.x)+.08,Math.min(x.z,M.z)-.08,Math.max(x.z,M.z)+.08]},Gr.push(h.sol)}for(let d of[22.2,29.6]){let h=new Ge,g=[0,1,2,3,4,5].map(()=>z()),x=new Ne(Yr(.28,1.2),Mi({AC:1,METAL:1},{uA:{value:g}}));x.rotation.x=-Math.PI/2,x.geometry.attributes.aTint.array.fill(110),h.add(x),h.position.set(-7.12,.006,-d),Te(h.position,g),Dn(h,{r:1}),gt["sill"+d]=h,h.A=g}await em();let o=fe.marks.N1.find(d=>d.n==="breaker");Jr=[];for(let d=0;d<7;d++){let h=await qn("lever");h.rotation.y=Re(o.r);let g=z(-.18,1.84-d*.185-1.2,.025).applyAxisAngle(z(0,1,0),Re(o.r));h.position.copy(Ce(o)).add(g),Dn(h,{r:.3}),h.z=["W1","W2","E1","E2","C","N1","F"][d],Jr.push(h)}n&&n();for(let d of["cymL","cymR","strip","cap","ball","tile","teddy","cart"])gt[d]=Dn(await qn(d),{r:.6,on:!1});gt.torch=Dn(await qn("torch"),{r:.5,on:!1}),gt.curt=[];for(let d of Fn(at.clothes,"curtain")){let h=Dn(await qn("curtain"),{r:1.4,cy:1});h.position.copy(Ce(d)),h.rotation.y=Re(d.r),gt.curt.push(h)}gt.cd=[];for(let d=0;d<3;d++){let h=Dn(await qn("cdoor"),{r:.5,on:!1});gt.cd.push(h)}gt.fish=[];{let d=so(Fn(at.pets,"tank"));for(let h=0;h<Math.min(d.length,ln?16:8);h++){let g=d[h],x=Dn(await qn(["fish","fish1","fish2","fish1"][h%4]),{r:.3});x.m=g,x.c=Ce(g),x.t=Xt(20),x.v=Xt(.35,.8);let M=h%4?Xt(1.1,1.6):Xt(.6,1);x.scale.setScalar(M),Te(x.c,x.userData.A,at.pets),gt.fish.push(x)}}Hu=new tn(320,200,{type:Sn}),qr=new je(58,1.6,.1,50),gt.tv=Dn(new Ge,{r:.8,on:!1});let l=new Ne(Yr(1,1),Mi({EMI:1,TEX:1},{uC:{value:Hu.texture},uGlow:{value:3}}));gt.tv.add(l),gt.tv.m=l;let c=await kr("signs_c",!0,!1);gt.p2=Dn(new Ge,{r:.6,on:!1}),gt.p2.add(new Ne(Yr(.54,.38,[.127,.607,.249,.666]),Mi({EMI:1,TEX:1},{uC:{value:c},uGlow:{value:3}}))),gt.p2.children[0].rotation.x=-.08;let u=await kr("decal_c",!0,!1);gt.dt=u,hs=new le("guard"),hs.dy.camOnly=!0,hs.dy.on=!1,us=new le("f0",5),us.dy.camOnly=!0,us.dy.on=!1;for(let d in at)for(let h of Fn(at[d],"man")){let g={tee:"teem",dress:"dress",coat:"coatf",suit:"suit"}[h.wear]||Vt(["f0","m0","f0"]),x=new le(g,h.pose||0);x.place(Ce(h),Re(h.r+(d==="extra"?0:180))),x.sh=at[d],x.home={p:x.pos.clone(),y:x.yaw},x.shop=d,x.up(),Nn.push(x)}n&&n()}function Ji(){let n=eo.getContext("2d"),t=640;n.fillStyle="#efe7d2",n.fillRect(0,0,t,880),n.fillStyle="#e4d9bd",n.fillRect(0,0,t,6),n.fillStyle="#26221c",n.font="700 34px CourierM",n.fillText("NIGHT CLOSING CHECKLIST",42,86),n.font="400 22px CourierM",n.fillText("Nov 2004     Guard: "+(E.night+13),42,122),n.fillRect(42,140,556,3);let e=190,i=E.list.length>9?44:56;for(let r of E.list){let a=at[r];if(n.strokeStyle="#26221c",n.lineWidth=3,n.strokeRect(44,e-24,28,28),n.fillStyle="#26221c",n.font="700 30px CourierM",n.fillText(a.name.replace(/^./,o=>o.toUpperCase()),92,e),n.font="400 20px CourierM",n.textAlign="right",n.fillText((oe(a.p.y+.1)?"level 2 ":"level 1 ")+{W:"west",E:"east",N:"north"}[a.z[0]],548,e),n.textAlign="left",E.done.has(r)&&(n.strokeStyle="#1c2f8a",n.lineWidth=6,n.lineCap="round",n.beginPath(),n.moveTo(46,e-12),n.lineTo(56,e),n.lineTo(80,e-34),n.stroke()),a.bad){n.strokeStyle="#a3201c",n.lineWidth=5;for(let o=0;o<3;o++)n.beginPath(),n.moveTo(88,e-20+o*7),n.bezierCurveTo(200,e-30+o*9,300,e+4-o*3,420,e-18+o*6),n.stroke()}e+=i}n.fillStyle="#26221c",n.fillRect(42,e-20,556,2),n.font="400 23px CourierM",(E.phase==="run"?["","LEAVE."]:E.mode==="over"?["Closed so far: "+E.score,"Fuses left: "+E.fuses]:["Music off. Look inside.","Shutter down. Lock it.","Fuses left in breaker room: "+E.fuses]).forEach((r,a)=>n.fillText(r,44,e+16+a*32)),E.phase==="run"?(n.font="90px MarkerM",n.fillStyle="#a3201c",n.fillText("GET OUT",100,e+190)):E.note&&(n.font="34px MarkerM",n.fillStyle="#1c2f8a",n.save(),n.translate(60,e+160),n.rotate(-.05),E.note.split(`
`).forEach((r,a)=>n.fillText(r,0,a*40)),n.restore()),E.scrawl&&(n.save(),n.translate(320,470),n.rotate(-.12),n.font="104px MarkerM",n.fillStyle="#a3201c",n.textAlign="center",E.scrawl.split(" ").forEach((r,a,o)=>n.fillText(r,0,(a-(o.length-1)/2)*120)),n.restore()),no.needsUpdate=!0}var qp=[4,5,6,7,8],Fp=[`Halls go dark one by one.
Do not stay in a dark one.`,`They do not move
while you look at them.`,`If a shop sounds wrong
it is wrong.`,"Count the shops.","Last night. Good luck."];function $u(n,t=1,e){E.mode=n,E.night=t,E.t=0,E.done=new Set,E.fuses=2,E.phase="shift",E.cool=n==="closed"?1e9:20,E.tension=0,E.last="",E.out=[],E.scares=0,E.cnt={},E.lq=0,E.pay=null,E.teddy=!1,E.score=0,E.spare=0,E.nextDie=110,E.seen.clear(),E.evt=[],E.on=!0,Zr=[],Xe=null,E.note=n==="five"?Fp[t-1]:n==="one"?Fp[3]:n==="over"?`They open again.
Keep closing.`:"Take your time.",E.mon.forEach(l=>l.b.kill()),E.mon=[],E.extra=0,E.next=0,Hr(.2),Object.assign(we,{fade:1,red:0,lens:0,sat:1,exp:1});let i=Object.keys(kc),s=n==="closed"?14:n==="five"?qp[t-1]:n==="over"?3:8;E.list=e?e.list:so(i).slice(0,s).sort((l,c)=>at[l].z<at[c].z?-1:1);for(let l of Un)Object.assign(Wt[l],{on:!0,flick:0,dead:!1});let r=n==="five"?[1.35,1.2,1.05,.95,.88][t-1]:1,a=so(["W1","W2","E1","E2","F"]);a.splice(3,0,"N1"),a.push("C"),E.dies=n==="closed"||n==="over"?[]:a.map((l,c)=>({z:l,t:(100+c*88)*r*(s<6?.82:s>7?1.12:1)}));for(let l in at){let c=at[l],u=E.list.includes(l);Object.assign(c,{todo:u,on:u,h:u?2.9:0,locked:!u,done:!1,bad:!1,radio:u,odd:null,scr:void 0,step:0}),c.mus?.stop(.1),c.mus=null,tr(c)}at.extra.h=0,at.extra.on=!1,at.extra.locked=!0,Xu(!0),Nn=Nn.filter(l=>(l.tmp&&l.kill(),!l.tmp));for(let l of Nn)l.place(l.home.p,l.home.y),l.dy.on=!0,l.moved=!1,l.head(0),l.up();E.list.forEach(l=>{at[l].odd=n==="closed"?null:{type:Vt(kc[l])}});for(let l of["tv","curtain"])if(Math.random()<.5){let c=l==="tv"?Vt(["video","volt"]):"clothes";at[c].odd&&(at[c].odd.type=l)}E.list.forEach(l=>at[l].odd&&zc(at[l])),e&&(e.done.forEach(l=>{let c=at[l];E.done.add(l),Object.assign(c,{h:0,locked:!0,on:!1,done:!0,radio:!1,odd:null}),tr(c)}),Xu(),E.t=e.t,E.fuses=e.f,E.dies.forEach((l,c)=>{let u=e.dies[c];u&&(l.z=u.z,l.t=u.t),l.t<E.t&&(l.gone=!0,Wt[l.z].on=!1,Wt[l.z].dead=!0)}),E.list.forEach(l=>at[l].odd&&zc(at[l])));let o=fe.marks.N1.find(l=>l.n==="start");y.p.copy(Ce(o)),y.p.y=0,y.v.set(0,0,0),y.yaw=-Math.PI/2,y.pitch=-.03,Object.assign(y,{light:!0,bat:1,stam:1,alive:!0,paper:0,want:0,shake:0,zoom:0});{let l=nm();gt.pg.forEach((c,u)=>c.userData.d.on=!l.includes(u))}Lt.fov=70,Lt.updateProjectionMatrix(),Jr.forEach(l=>l.a=0),Ji(),y.want=1,y.peek=5,Zi={lab:se("lab",{v:.1,loop:1,fi:3}),wind:se("wind",{v:0,loop:1}),rum:se("rumble",{v:0,loop:1}),dread:se("dread",{v:0,loop:1,mus:1}),hums:Un.map(l=>({z:l,p:z({W1:-34,W2:-34,E1:34,E2:34,C:0,N1:0,F:0}[l],{W2:9,E2:9,F:9}[l]||4,{N1:-25,F:-25}[l]||0)}))},Zi.hums.forEach(l=>l.s=se("hum",{p:l.p,v:0,loop:1,ref:9,roll:1.6})),Zi.drip=et("drip",z(-10,0,-28.6),.5,{loop:1}),Zi.dr2=et("drip1",z(0,1,0),.35,{loop:1,ref:3}),ct(1.2,()=>{E.list.forEach(Yp)})}var $r=()=>E.on&&E.phase==="shift"&&E.mode!=="closed"&&E.mode!=="over"?{mode:E.mode,night:E.night,t:E.t,list:E.list,done:[...E.done],f:E.fuses,dies:E.dies.map(n=>({z:n.z,t:n.t}))}:null;function Yp(n){let t=at[n];if(!t.radio||t.mus)return;let e=Gc(Fn(t,"radio"));e&&(t.mus=et(uy[n],Ce(e),.55,{loop:1,ref:2.6,roll:1.5,at:Math.random()*20,mus:0,fi:1,muf:()=>t.h<.1?.4:1}))}function tr(n){n.h=He(n.h,0,2.92),n.sh.position.y=n.p.y+n.h,n.st.position.y=n.p.y+n.h,n.st.userData.d.on=n.h>1,n.sol.on=n.h<1.45,n.sh.userData.d.cy=1.4}function Xu(n){for(let t of["cymL","cymR","strip","tv","p2","teddy"])gt[t].userData.d.on=!1;gt.cd.forEach(t=>t.userData.d.on=!1),gt.curt.forEach(t=>{t.scale.x=.3,t.position.y=Ce(Fn(at.clothes,"curtain")[0]).y,t.busy=!1});for(let t in at){let e=at[t].odd;e?.b&&e.b.kill(),e?.snd?.stop?.(),e?.pr?.forEach(Vc),n&&(at[t].odd=null)}}var dy=[.876,.001,.999,.124];function Zp(n,t,e){let i=Mi({DECAL:1,TEX:1,AC:1},{uC:{value:gt.dt},uA:{value:[0,1,2,3,4,5].map(()=>z())}},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),s=new Ge,r=new Ne(Yr(e?-.4:.4,.4,dy),i);e&&(i.side=Je),r.rotation.set(-Math.PI/2,0,t+Math.PI,"YXZ"),r.rotation.order="YXZ",r.rotation.set(-Math.PI/2,t+Math.PI,0),r.renderOrder=6,s.add(r);let a=z(Math.cos(t),0,-Math.sin(t)).multiplyScalar(e?.11:-.11);return s.position.copy(n).add(a),s.position.y+=.012,Dn(s,{r:.4}),Te(s.position,i.uniforms.uA.value),s.A=i.uniforms.uA.value,s}function fy(n,t=.62){let e=[],i=0,s=!1;for(let r=0;r<n.length-1;r++){let a=n[r],o=n[r+1],l=a.distanceTo(o),c=Math.atan2(o.x-a.x,o.z-a.z);for(;i<l;)e.push(Zp(z().lerpVectors(a,o,i/l),c,s=!s)),i+=t;i-=l}return e}function zc(n){let t=n.odd,e=n.k,i=s=>Gc(Fn(n,s));switch(t.type){case"odd":{let s=Vt(Fn(n,"odd"));t.b=new le(Vt(["f0","m0","f0"]),s.pose||0),t.b.sh=n,t.b.place(Ce(s),Re(s.r+(e==="books"&&s.pose===4?0:180))),t.b.up(),t.p=t.b.pos.clone().setY(t.b.pos.y+1.15);break}case"phone":t.p=Ce(i("phone")),t.ph=0;break;case"again":t.p=Ce(i("radio")),t.n=0;break;case"head":{let s=i("phone"),r=z(.34,-.1,.12).applyAxisAngle(z(0,1,0),Re(s.r));t.b=new le(Vt(["f0","m0"])).justHead(),t.b.sh=n,t.b.place(Ce(s).add(r).setY(s.p[1]-.105),Re(s.r)),t.b.up(),t.p=t.b.pos.clone().setY(t.b.pos.y+.12);break}case"teddy":{let s=Vt(Fn(n,"odd").filter(o=>!(o.pose>=4))),r=Ce(s),a=gt.teddy;a.scale.setScalar(2.1),a.position.copy(r),a.rotation.y=Re(s.r+180),a.userData.d.on=!0,Te(r,a.userData.A,n),t.p=r.clone().setY(r.y+.5);break}case"foot":{let s=Fn(n,"foot")[0];t.pr=fy(s.path.map(r=>n.loc(r[0],r[1]))),t.p=n.loc(...s.path.at(-1)).setY(n.p.y+.05);break}case"tv":{let s=Fn(n,"tv").filter(o=>e==="volt"?o.p[1]<1.4&&o.p[1]>.9:o.p[1]-n.p.y<2.6),r=e==="volt"?s.sort((o,l)=>z().fromArray(o.p).distanceTo(n.loc(7,5.4))-z().fromArray(l.p).distanceTo(n.loc(7,5.4)))[0]:s[0],a=gt.tv;a.position.copy(Ce(r)).add(z(0,0,.045).applyAxisAngle(z(0,1,0),Re(r.r))),a.rotation.y=Re(r.r),a.children[0].scale.set(r.w*.98,r.h*.98,1),t.p=Ce(r);break}case"monkey":{let s=i("monkey");t.p=Ce(s),t.r=Re(s.r);break}case"cage":{let s=so(Fn(n,"cage")).slice(0,3);t.c=s.map((r,a)=>{let o=gt.cd[a];return o.position.copy(Ce(r)).add(z(-.13,-.16,.012).applyAxisAngle(z(0,1,0),Re(r.r))),o.rotation.y=Re(r.r)-1.9,o.r0=Re(r.r),o.open=!0,o}),t.p=t.c[0].position;break}case"curtain":{let s=Math.random()*3|0,r=gt.curt[s];t.g=r,r.busy=!0,r.scale.x=1,t.p=r.position.clone().setY(r.position.y+1.2);let a=z(0,0,-.5).applyAxisAngle(z(0,1,0),r.rotation.y);t.b=new le("f0",0),t.b.sh=n,t.b.place(r.position.clone().add(a),r.rotation.y),t.b.up();break}case"strip":{let s=i("strip");gt.strip.position.copy(Ce(s)).add(z(0,.03,.03).applyAxisAngle(z(0,1,0),Re(s.r))),gt.strip.rotation.y=Re(s.r),t.p=gt.strip.position.clone();break}case"p2":{let s=Vt(Fn(n,"arcade").filter(r=>r.p[1]<1.5));gt.p2.position.copy(Ce(s)).add(z(0,.01,-.262).applyAxisAngle(z(0,1,0),Re(s.r))),gt.p2.rotation.y=Re(s.r),t.p=Ce(s).setY(1.15);break}case"chime":t.p=Ce(i("phone")).setY(1.6),t.p=n.loc(6.8,10.4,1.4),t.p=n.loc(1.2,10.4,1.3);break}}function qi(n,t){let e=n.odd;e&&(n.odd=null,e.snd?.stop?.(.1),E.tension=Math.max(0,E.tension-.2),t||ct(.35,()=>se("done",{v:0,mus:1})),ct(Xt(2,6),()=>E.cool=Math.min(E.cool,Xt(4,12))))}function py(n,t){let e=n.odd,i=e.p?e.p.distanceTo(y.p):99;if(!(i>38&&e.type!=="tv"))switch(e.type){case"phone":e.ph===0&&(e.t=(e.t??Xt(3))-t,e.t<0&&(e.t=4.2,e.snd=et("ring",e.p,.8,{ref:3,roll:1.1})));break;case"monkey":{for(let[s,r]of[["cymL",-1],["cymR",1]]){let a=gt[s];a.userData.d.on=!0;let o=Math.abs(Math.sin(cs*5.2));a.position.copy(e.p).add(z(r*.062,-.025,-.02).applyAxisAngle(z(0,1,0),e.r)),a.rotation.y=e.r+r*(-.05+o*.75),s==="cymL"&&(o<.12&&!e.k&&i<20&&(e.k=!0,et(Vt(["pl1","pl2"]),e.p,.55,{quiet:e.q}),e.q=!0),o>.5&&(e.k=!1))}break}case"tv":if(gt.tv.userData.d.on=!0,i<20&&(e.t=(e.t||0)-t,e.t<0)){e.t=ln?.05:.12;let s=z(Math.sin(y.yaw),0,Math.cos(y.yaw)),r=2.6,a=y.p.clone().addScaledVector(s,r);for(;r>.7&&!Tn(a.x,a.z,oe(y.p.y));)r-=.3,a.copy(y.p).addScaledVector(s,r);qr.position.set(a.x,y.p.y+2.15,a.z),qr.lookAt(y.p.x,y.p.y+1.25,y.p.z),qr.updateMatrixWorld(),qr.updateProjectionMatrix(),hs.place(y.p.clone().addScaledVector(s,.05),y.yaw+Math.PI),hs.up(),e.look=(e.look||0)+(er(e.p,.9)&&i<6?.06:0);let o=e.look>1.6;us.dy.on=o,o&&(us.place(y.p.clone().addScaledVector(s,.95).add(z(Math.cos(y.yaw)*.5,0,-Math.sin(y.yaw)*.5)),y.yaw+Math.PI),us.up()),hs.dy.on=!0,e.draw=!0}break;case"cage":e.c.forEach(s=>s.userData.d.on=!0);break;case"curtain":e.g.scale.x=1+.02*Math.sin(cs*2.1),e.g.rotation.x=.018*Math.sin(cs*2.1),i<9&&(e.t=(e.t??1)-t,e.t<0&&(e.t=5.5,et("breath1",e.p,.5,{ref:1.5})));break;case"strip":gt.strip.userData.d.on=!0;break;case"again":!n.radio&&n.h>1.2&&(e.t=(e.t??2.6)-t,e.t<0&&(e.t=void 0,e.n++,n.radio=!0,et("click",e.p,.8),n.mus=et("muz2",e.p,.7,{loop:1,ref:2.6,roll:1.4})));break;case"head":if(i<9&&!mn(e.p)){let s=Math.atan2(y.p.x-e.b.pos.x,y.p.z-e.b.pos.z);Math.abs(Math.sin((s-e.b.yaw)/2))>.1&&(e.b.yaw=s,e.b.up(),i<5&&et("pl0",e.p,.25,{quiet:1}))}break;case"teddy":{let s=gt.teddy;if(s.userData.d.on=!0,i<14){let r=Math.atan2(y.p.x-s.position.x,y.p.z-s.position.z);s.rotation.y+=Math.atan2(Math.sin(r-s.rotation.y),Math.cos(r-s.rotation.y))*Math.min(1,t*(mn(e.p)?.7:9))}e.t=(e.t??3)-t,e.t<0&&i<9&&(e.t=Xt(7,12),et("laugh",e.p,.35,{ref:1.6}));break}case"p2":gt.p2.userData.d.on=An.flick?!0:Math.sin(cs*3.2)>-.3,i<14&&(e.t=(e.t??2)-t,e.t<0&&(e.t=Xt(5,9),et("coin",e.p,.7)));break;case"chime":e.t=(e.t??Xt(4))-t,e.t<0&&(e.t=7,e.snd=et("chime",e.p,.9,{ref:4}));break;case"foot":break;case"odd":i<14&&e.b.pose!==4&&e.b.pose!==6&&!mn(e.b.pos.clone().setY(e.b.pos.y+1.4))&&e.b.look(Se(),1.35).up();break}}function Jp(){let n=[],t=y.p;if(Xe)return n;let e=(s,r,a,o,l={})=>n.push({p:s,r,d:a,f:o,...l});for(let s in at){let r=at[s];if(Math.abs(r.p.y-t.y)>2.5||r.f.distanceTo(t)>15)continue;let a=(t.x-r.f.x)*r.n.x+(t.z-r.f.z)*r.n.z,o=r.odd;if(r.radio&&r.h>1){let l=Gc(Fn(r,"radio"));l&&e(Ce(l),.34,2.1,()=>{r.radio=!1,r.mus?.stop(.05),r.mus=null,et("click",Ce(l),.8),r.odd?.type==="again"&&r.odd.n>=1&&qi(r)})}if(!r.locked&&a>.05){let l=r.loc(7,.2,r.h>1?r.h-.98:Math.max(.12,r.h+.05));r.h>.015?e(l,r.h>1?.42:.8,2.6,null,{pull:r}):e(r.loc(7,.2,.1),.5,2.5,()=>Qp(r),{hold:.8,key:1})}if(o&&r.h>1.2&&o.p){let l=o.type;l==="odd"?e(o.p,.55,2.2,()=>my(r),{hold:.7}):l==="phone"?e(o.p,.3,2.1,()=>gy(r,o)):l==="foot"?e(o.p,.6,2.6,()=>{o.pr.forEach((c,u)=>ct(u*.03,()=>Vc(c))),et("soft",o.p,.5),qi(r),E.mode!=="closed"&&ct(Xt(3,7),()=>rm())},{hold:1.1,snd:"wet"}):l==="tv"?e(o.p,.4,2.7,()=>{et("click1",o.p,.9),gt.tv.userData.d.on=!1,us.dy.on=hs.dy.on=!1;let c=o.look>1.6;qi(r),c&&An.jump!=="off"&&ct(.5,()=>{et("breath3",y.p.clone().add(z(Math.sin(y.yaw),1.5,Math.cos(y.yaw))),.9)})}):l==="monkey"?e(o.p,.25,2.1,()=>{et("click",o.p,.7),gt.cymL.rotation.y=o.r-.6,gt.cymR.rotation.y=o.r+.6,qi(r)}):l==="cage"?o.c.forEach(c=>c.open&&e(c.position.clone().add(z(0,.16,0)),.3,2.3,()=>{c.open=!1,c.rotation.y=c.r0,et("click1",c.position,.8),o.c.every(u=>!u.open)&&qi(r)})):l==="curtain"?e(o.p,.6,2,()=>{let c=o.g;et("soft",o.p,.9);let u=1,d=()=>{u-=.12,c.scale.x=Math.max(.3,u),u>.3&&ct(.016,d)};d(),c.rotation.x=0,o.b.look(Se()).up(),r.odd=null;let h=o.b;An.jump==="full"&&(hn(.7),y.shake=.5),E.evt.push({b:h,far:7,f:()=>h.kill()})}):l==="strip"?e(o.p,.25,2,()=>{gt.strip.userData.d.on=!1,se("paper",{v:.8}),Xe="strip",zu(()=>{Xe=null,qi(r)})}):l==="p2"?e(o.p,.45,2.1,()=>{et("click1",o.p,.9),gt.p2.userData.d.on=!1,qi(r)}):l==="head"?e(o.p,.3,2.1,()=>{let c=o.b;Xe="x",Zn(.22),et("pl3",o.p,.9),et("soft",o.p,.6,{wait:.2}),ct(.35,()=>{c.kill(),Xe=null,r.odd=null,E.cool=Math.min(E.cool,6)})},{hold:.5}):l==="teddy"?e(o.p,.6,2.2,()=>{gt.teddy.userData.d.on=!1,et("soft",o.p,.9),qi(r),ct(Xt(20,40),()=>E.teddy=!0)},{hold:.6}):l==="chime"&&e(o.p,.7,2.4,()=>{et("click",o.p,.8),qi(r)})}}if(t.x<-7&&t.z<-27&&t.y<1)for(let s of Jr)!Wt[s.z].on&&E.fuses>0&&E.phase==="shift"&&e(s.position.clone().add(z(.06,0,0)),.11,1.9,()=>xy(s),{hold:.5});for(let s of fe.marks.C.concat(fe.marks.W1,fe.marks.E1,fe.marks.N1))s.n==="payphone"&&E.pay&&z().fromArray(s.p).distanceTo(E.pay.p)<.1&&e(E.pay.p,.4,2.2,()=>{let r=E.pay;E.pay=null,r.s?.stop?.(.05),jp(r.p,()=>{})});E.phase==="shift"&&gt.pg.forEach((s,r)=>s.userData.d.on&&e(s.position,.3,2.3,()=>im(r)));let i=fe.marks.C.find(s=>s.n==="exit");return(E.phase==="run"||E.mode==="closed"&&E.done.size===E.list.length)&&e(z().fromArray(i.p).setY(1.1),1.6,3.4,()=>lm()),n}function $p(){let n=Se(),t=z(0,0,-1).applyQuaternion(Lt.quaternion),e=null,i=1e9;for(let s of Jp()){let r=z().copy(s.p).sub(n),a=r.dot(t);if(a<0||a>s.d+.5||r.length()>s.d+s.r)continue;let o=r.addScaledVector(t,-a).length();o<s.r*(Or?1.35:1)&&o/s.r+a*.12<i&&(i=o/s.r+a*.12,e=s)}return e}var Op=!1,to=0,Fc=null;function Kp(n){let t=Yi.act,e=$p();if(Fc){let i=Fc;t&&!Xe&&i.h>0&&i.f.distanceTo(y.p)<4.2&&(y.p.x-i.f.x)*i.n.x+(y.p.z-i.f.z)*i.n.z>.03&&er(i.loc(7,.2,1.2),.1)?e={pull:i}:Fc=null}else t&&e?.pull&&(Fc=e.pull);if(Zu=e,ku(e?e.pull||e.hold?2:1:0,e&&e.hold?wi/e.hold:0),e?.pull){let i=e.pull;if(t){let s=.95+He(Yi.md,0,90)*.045;i.h-=s*n*(i.h>2.2?.8:1),to-=n,to<0&&(to=.62,et(Yn("roll",3),i.loc(7,.2,1.6),.75,{quiet:to<-1})),y.shake=Math.max(y.shake,.05),i.h<=.012&&(i.h=0,et("slam",i.loc(7,.2,.2),1,{ref:4}),y.shake=.35,E.down=i,to=0,Yi.act=!1,wi=-.35),tr(i)}}else e?.hold?t?(wi<=0&&wi+n>0&&e.key&&et("key",e.p,.7),e.snd&&wi<=0&&et(e.snd,e.p,.5),wi+=n,wi>=e.hold&&(wi=-.3,Yi.act=!1,e.f())):wi=0:(t&&!Op&&e&&e.f(),wi=t?wi:0);Op=t;for(let i in at){let s=at[i];!s.locked&&s.h>0&&s.h<2.6&&!(e?.pull===s&&t)&&!s.ajar&&(s.h+=n*.1,tr(s))}}function my(n){let t=n.odd.b;Xe="x",Zn(.2),et("drag",t.pos,.9),et("drag1",t.pos,.8,{wait:.3}),ct(.45,()=>{let e=n.loc(Vt([1.4,12.6]),10.2),i=Ga(e.x,e.z,oe(n.p.y+.1));t.place(z(-57+(i[0]+.5)*.5,n.p.y,-39+(i[1]+.5)*.5),Re(n.r)+Math.PI),t.set(0).head(0).up(),Xe=null,n.odd=null,t.stay=!0,Nn.push(Object.assign(t,{home:{p:t.pos.clone(),y:t.yaw},shop:n.k,tmp:!0})),E.cool=Math.min(E.cool,8)})}function jp(n,t){Xe="phone",Oe.rec.userData.d.on=!0,et("click1",n,.8),y.zoom=1,ct(.8,()=>se("breath0",{v:.95})),ct(4.6,()=>se("breath3",{v:1})),ct(6.4,()=>{et("click1",n,.8),Xe=null,y.zoom=0,Oe.rec.userData.d.on=!1,t()})}function gy(n,t){t.ph=1,t.snd?.stop?.(.02),jp(t.p,()=>qi(n))}function xy(n){let t=Wt[n.z];E.fuses--,t.on=!0,t.dead=!1,t.flick=1.6,n.a=0,et("breaker",n.position,1),ct(.3,()=>et("relay",z(...{W1:[-30,3,0],W2:[-30,8,0],E1:[30,3,0],E2:[30,8,0],C:[0,4,0],N1:[0,3,-25],F:[0,8,-25]}[n.z]),1,{ref:12}));let e=E.dies.find(i=>i.z===n.z);e&&(e.gone=!1,e.warn=!1,e.t=E.t+150),Ji(),Ku(),E.scares<14&&An.jump==="full"&&E.night>0&&!E.seen.has("panel")&&E.t>200&&(E.seen.add("panel"),ct(1.4,()=>{let i=new le("m0",0);i.place(z(-8,0,-29.6),-Math.PI/2),i.up(),E.evt.push({b:i,look:.55,f:()=>{hn(.9),i.look(Se()).up()},then:()=>E.evt.push({b:i,far:6,f:()=>i.kill()})})}))}function Qp(n){if(n.radio){et("lock",n.loc(7,.2,.1),.5),et("bang2",n.loc(7,1,1),0),n.mus?.fade(1,.1),ct(.9,()=>n.mus?.fade(.55,.8)),y.shake=.1;return}if(n.locked=!0,et("lock",n.loc(7,.2,.1),1),ct(.35,()=>{n.on=!1,et("click1",n.loc(7,2,2),.8)}),n.k==="extra"){E.extra=2,n.mus?.stop(1),n.mus=null;return}E.done.add(n.k),n.done=!0,se("paper",{v:.4}),n.bad&&(n.bad=!1);let t=n.odd;if(Ji(),y.want=1,y.peek=2.2,t?(n.odd=null,ct(Xt(14,30),()=>sm(n,t))):E.cool=Math.min(E.cool,Xt(3,16)),E.mode==="over"){E.score++,E.score%3===0&&E.fuses++,E.list=E.list.filter(e=>e!==n.k),Ji(),ct(Math.max(2,9-E.score*.4),Yu),E.score%4===0&&ct(6,Yu);return}Ku(),E.done.size===E.list.length?ct(t?40:5,om):E.done.size===Math.min(3,E.list.length-1)&&E.mode!=="closed"&&(E.night>1||E.mode==="one")&&ct(12,tm)}var Ku=()=>Xi($r());function tm(){if(E.extra||E.phase!=="shift")return;E.extra=1;let n=at.extra;n.locked=!1,n.on=!0,n.h=1.25,n.ajar=!0,tr(n),n.mus=et("muz2",n.loc(7,6,1.5),.6,{loop:1,ref:3,roll:1.3}),et("roll1",n.loc(7,0,1.5),.7)}var qu=[[-10.55,.775,-23.86,.4],[3,.575,.5,1.2],[-9.45,5.758,-17.2,.7],[-21.4,.475,.3,1.4],[21.4,.475,-.4,2],[3.6,5.012,10.7,.3],[36.4,5.012,-5.2,1],[3.9,.012,19.4,2.2]];async function em(){gt.pg=[];for(let n=0;n<8;n++){let t=new Ge,e=[0,1,2,3,4,5].map(()=>z()),i={value:_y(n)},s=new Ne(Yr(.2,.27),Mi({AC:1,TEX:1,SHADE:1,PMAT:".8"},{uA:{value:e},uC:i,uGlow:{value:.05}}));s.rotation.x=-Math.PI/2,t.add(s),t.position.fromArray(qu[n]),t.rotation.y=qu[n][3],t.A=e,Dn(t,{r:.3}),gt.pg.push(t)}}function _y(n){let t=document.createElement("canvas");t.width=200,t.height=270;let e=t.getContext("2d");e.fillStyle="#e9dfc2",e.fillRect(0,0,200,270),e.fillStyle="#1c2b6a",e.font="22px MarkerM",e.fillText(String(n+1),16,34),e.strokeStyle="#1c2b6a",e.lineWidth=3;for(let s=0;s<9;s++){e.beginPath(),e.moveTo(16,62+s*21);for(let r=1;r<12;r++)e.lineTo(16+r*(13+s%3),62+s*21+Math.sin(r*2.3+s+n)*4);e.stroke()}let i=new Tr(t);return i.colorSpace=on,i}var nm=()=>Pc.get("pages",[]);function im(n){let t=nm();t.includes(n)||(t.push(n),Pc.put("pages",t)),gt.pg[n].userData.d.on=!1,se("paper",{v:.9}),Xe="page",Uu(n,()=>{Xe=null,An.jump!=="off"&&E.mode!=="closed"&&Math.random()<.5&&ct(Xt(1,3),()=>Ti.steps.ok()&&Ti.steps.go())})}function Yu(){if(E.mode!=="over"||E.phase!=="shift")return;let n=Object.keys(kc).filter(i=>!E.list.includes(i)&&at[i].f.distanceTo(y.p)>8);if(!n.length)return;let t=Vt(n),e=at[t];E.list.push(t),E.done.delete(t),Object.assign(e,{todo:!0,on:!0,h:2.9,locked:!1,done:!1,bad:!1,radio:!0,ajar:!1,odd:{type:Vt(kc[t].filter(i=>!["tv","curtain"].includes(i)||!E.list.some(s=>at[s].odd?.type===i)))}});for(let i of["teddy","head","cage","strip","monkey","p2","foot"])e.odd.type===i&&E.list.some(s=>s!==t&&at[s].odd?.type===i)&&(e.odd.type="odd");tr(e),zc(e),Yp(t),et("roll1",e.loc(7,0,2),1,{ref:7}),et("relay",e.loc(7,0,3),.8,{ref:7}),Ji(),y.want=1,y.peek=2.4}var ro=class{constructor(t,e){this.k=t,this.b=new le(t==="guard"?"guard":Vt(t==="crawl"?["f0","m0"]:["f0","m0","dress"]),0,{}),this.bm=0,this.b.place(e,Xt(6)),this.path=[],this.re=0,this.st=0,this.v=0,this.ph=0,this.pause=Xt(2),this.state="roam",this.lost=0,this.n=0,this.b.up(),this.key=0}dark(t,e){let i=z(t,this.b.pos.y+.1,e);return E.phase==="run"||!Wt[ve(i)].on||Wt[ve(i)].lv<.25}tick(t){if(this.hid){let g=Un.filter(x=>!Wt[x].on);if(!g.length)return;for(let x=0;x<30;x++){let M=Xt(-54,54),f=Xt(-32,6),m=Math.random()<.5?0:1,w=z(M,m*5,f),P=w.clone().setY(w.y+.1);if(Tn(M,f,m)&&g.includes(ve(P))&&w.distanceTo(y.p)>15&&!ae(P)&&!mn(w.clone().setY(w.y+1.3))){this.hid=!1,this.b.dy.on=!0,this.b.place(w);break}}if(this.hid)return}let e=this.b,i=oe(e.pos.y),s=oe(y.p.y),r=e.pos.distanceTo(y.p),a=e.pos.clone().setY(e.pos.y+1.35),o=mn(a)||r<14&&mn(e.pos.clone().setY(e.pos.y+.6)),l=E.phase==="run"||!Wt[ve(y.p)].on,c=this.k==="doll",u=this.k==="crawl";u&&(o&&Wu(a.clone().setY(e.pos.y+.5))&&r<13?(this.bm+=t,this.bm>.75&&this.state!=="flee"&&(this.state="flee",this.ft=Xt(7,12),this.path=[],this.re=0,et("creak1",e.pos,1,{ref:4}))):this.bm=Math.max(0,this.bm-t),this.state==="flee"&&(this.ft-=t)<0&&(this.state="roam"));let d=i===s&&r<(c?30:18)&&as(a,Se());if(c){if(o)return this.fz=(this.fz||0)+t,this.v=0,!this.shown&&r<16&&(this.shown=!0),Wu(a)&&r<3.5&&(y.bat=Math.max(.05,y.bat-t*.03)),this.end(r,o,t);this.fz=0}if(d&&l&&this.state!=="flee"?(this.state!=="hunt"&&(this.re=0,this.path=[]),this.state="hunt",this.lost=0):this.state==="hunt"&&(this.lost+=t,this.lost>(l?9:3)&&(this.state="roam")),this.re-=t,this.re<0||!this.path.length){this.re=this.state==="hunt"?.45:3;let g=(M,f)=>this.dark(M,f),x=null;if(this.state==="flee"){let M=0;for(let f=0;f<26;f++){let m=this.wander();m&&m.distanceTo(y.p)>M&&m.clone().sub(e.pos).normalize().dot(y.p.clone().sub(e.pos).normalize())<-.1&&(M=m.distanceTo(y.p),x=m)}}else i===s&&(this.state==="hunt"||Math.random()<.55)?x=y.p:i!==s&&this.state==="hunt"&&(x=null);if((!x||!l&&this.state!=="hunt")&&(x=this.goal&&this.path.length?this.goal:this.wander()),this.goal=x,x&&(this.path=Au(e.pos,x,i,g),this.path.length||(this.goal=null)),i!==s&&!o&&E.t-(this.hop||0)>25&&r>14&&(l||Math.random()<.3)){let M=Vt([z(9.2,5,-6.1),z(-9.2,5,6.1)]),f=s?M:z(M.x>0?-2:2,0,M.z);f.distanceTo(y.p)>12&&!mn(f.clone().setY(f.y+1.4))&&this.dark(f.x,f.z)&&(this.hop=E.t,e.place(f),this.path=[],et(c?"pl2":"step1",f,1,{ref:5}))}}let h=E.phase==="run"?c?3.4:u?4.1:4.35:this.state==="flee"?5.6:this.state==="hunt"?c?3.1:u?3.9:4.25+E.night*.06:c?1.3:u?1.7:1.35;if(this.v=jt(this.v,this.path.length?h:0,1-Math.exp(-t*5)),this.path.length){let g=this.path[0],x=g.x-e.pos.x,M=g.z-e.pos.z,f=Math.hypot(x,M);if(f<.3)this.path.shift();else{let m=Math.min(f,this.v*t),w=e.pos.x+x/f*m,P=e.pos.z+M/f*m;!this.dark(w,P)&&this.dark(e.pos.x,e.pos.z)?(this.path=[],this.v=0,this.edge=(this.edge||0)+t):(e.pos.x=w,e.pos.z=P);let A=Math.atan2(x,M);e.yaw+=Math.atan2(Math.sin(A-e.yaw),Math.cos(A-e.yaw))*(1-Math.exp(-t*8)),this.ph+=m/(u?1:qa(e,this.v>2.6?"run":"walk"));let R=Math.floor(this.ph*2);R!==this.sf&&(this.sf=R,et(c||u?Yn("pl",4):Yn("step",6),e.pos,c?.75:.8,{ref:3.2,roll:1.2,quiet:this.n++%6}),!c&&!u&&R%5===0&&et("key",e.pos,.45,{ref:3}))}}c?(this.v>.2&&(this.pt=(this.pt||0)-t,this.pt<0&&(this.pt=.4,e.set(this.state==="hunt"?Vt([3,8,2]):Vt([2,0,7])))),e.look(Se(),.9),r<3&&e.set(8)):u?e.crawl(this.ph,.35):this.v>.15?Vr(e,this.v>2.6?"run":"walk",this.ph,.6):(e.set(0,.1),e.bob=0,r<14&&e.look(Se(),1.1)),e.up(),this.end(r,o,t)}wander(){let t=oe(this.b.pos.y);for(let e=0;e<14;e++){let i=Xt(-54,54),s=Xt(-32,6.4);if(Tn(i,s,t)&&this.dark(i,s)&&!ae(z(i,t*5+.1,s)))return z(i,t*5,s)}return null}end(t,e,i){y.alive&&t<(this.k==="crawl"?1.15:.95)&&oe(this.b.pos.y)===oe(y.p.y)&&(E.phase==="run"||!Wt[ve(y.p)].on||this.state==="hunt"&&Wt[ve(y.p)].lv<.3)&&!(this.k==="doll"&&e&&t>.7)&&this.state!=="flee"&&ju(this)}};function sm(n,t){if(E.phase!=="shift")return;n.done=!1,n.bad=!0,E.done.delete(n.k),n.locked=!1,n.h=.9,n.ajar=!0,tr(n),E.list.includes(n.k)||E.list.push(n.k);for(let a of["tv","cymL","cymR","p2","strip","teddy"])t.type==={teddy:"teddy",tv:"tv",cymL:"monkey",cymR:"monkey",p2:"p2",strip:"strip"}[a]&&(gt[a].userData.d.on=!1);t.pr?.forEach(Vc),t.b?.kill(),us.dy.on=hs.dy.on=!1,et("bang0",n.loc(7,.2,1),1,{ref:6,roll:.8}),ct(1.3,()=>et("roll2",n.loc(7,.2,1),1,{ref:6,roll:.8})),t.g&&(t.g.busy=!1),Ji(),y.want=1,y.peek=2.5;let e=oe(n.p.y+.1),i=n.loc(7,-1.2),s=i;if((Wt[n.z].on||mn(i.clone().setY(i.y+1.3)))&&Un.filter(o=>!Wt[o].on).length)for(let o=0;o<40;o++){let l=Xt(-54,54),c=Xt(-32,6),u=Math.random()<.5?0:1,d=z(l,u*5,c);if(Tn(l,c,u)&&!Wt[ve(d.clone().setY(d.y+.1))].on&&d.distanceTo(y.p)>16&&!ae(d.clone().setY(d.y+.1))){s=d;break}}let r=new ro(["doll","crawl","guard"].filter(a=>!E.mon.some(o=>o.k===a)).sort(()=>Math.random()-.5)[0]||Vt(["doll","crawl"]),s);Wt[ve(s.clone().setY(s.y+.1))].on&&(r.hid=!0,r.b.dy.on=!1),E.mon.push(r)}function ju(n){if(!y.alive)return;y.alive=!1,E.phase="dead",Xe="dead";let t=n.b;t.lift=0,Hr(.05);let e=z(-Math.sin(y.yaw),0,-Math.cos(y.yaw)),i=Math.atan2(-(t.pos.x-y.p.x),-(t.pos.z-y.p.z)),s=0,r=An.jump;t.set(8),t.dy.r=5;let a=y.yaw,o=y.pitch;se(Vt(["scream0","scream1"]),{v:r==="off"?0:r==="reduced"?.35:1}),hn(r==="off"?.15:r==="reduced"?.4:1),se("fall",{v:.8});let l=()=>{s+=1/60;let c=Xn(0,.16,s);y.yaw=a+Math.atan2(Math.sin(i-a),Math.cos(i-a))*c,y.pitch=jt(o,.04,c);let u=y.p.clone().add(z(-Math.sin(i),0,-Math.cos(i)).multiplyScalar(jt(1.05,t.kind==="guard"?.62:.56,Xn(.05,.3,s))));t.place(u.setY(y.p.y+(t.kind[0]==="f"||t.kind==="dress"||t.kind==="coatf"?.285:.14)),Math.atan2(y.p.x-u.x,y.p.z-u.z)),t.tilt.setFromEuler(new Mn(.02,0,.022*Math.sin(s*50)*(s<.7))),t.head(Math.sin(s*46)*.12*(r==="full"),-.05+.05*Math.sin(s*61)),t.up();let d=1.7;t.A.forEach((h,g)=>h.lerp(z(d,d*.85,d*.7).multiplyScalar(g===4?1:.35),.8)),y.shake=r==="off"?0:.8*(1-s),Lt.fov=jt(Lt.fov,48,.2),Lt.updateProjectionMatrix(),we.red=Xn(.2,.8,s),r==="off"?we.fade=Xn(0,.3,s):s>.85&&(we.fade=1),s<1?ct(0,l):ct(1.1,()=>vy(n))};l()}function vy(n){let t=y.p.clone();E.shot=!0,y.light=!1;let e=n.b;e.tilt.identity(),e.place(t.clone().add(z(Xt(.6,1),0,Xt(-.4,.4))),Xt(6)),e.set(5).up(),gt.cap.userData.d.on=!0,gt.cap.position.copy(t).add(z(-.4,0,.3)),gt.cap.rotation.y=2,Te(gt.cap.position,gt.cap.userData.A),gt.torch.userData.d.on=!0,gt.torch.position.copy(t).add(z(.15,.035,.55)),gt.torch.rotation.y=1.1,Te(gt.torch.position,gt.torch.userData.A);let i=null,s=0;for(let r=0;r<16;r++){let a=r/16*6.28;for(let o of[5.5,4,2.8]){let l=t.clone().add(z(Math.cos(a)*o,0,Math.sin(a)*o));Tn(l.x,l.z,oe(t.y))&&as(l.clone().setY(t.y+1),t.clone().setY(t.y+1))&&o>s&&(s=o,i=l)}}i=i||t.clone().add(z(2,0,2)),E.cctv={p:i.setY(t.y+3),t:t.clone().setY(t.y+.6),f:z(Math.sin(1.1),0,Math.cos(1.1))},y.over=!0,we.fade=0,we.red=0,we.sat=.12,we.lens=.35,Du(E),se("static",{v:.16,loop:1}),se("dread",{v:.5,loop:1,mus:1})}function hn(n=1){let t=n*(An.jump==="reduced"?.45:1);se("pl3",{v:.9*t,quiet:1}),se("breath3",{v:.55*t,quiet:1})}var de=(n,t,e=.5,i=40)=>{for(let s=0;s<i;s++){let r=y.yaw+Xt(-e,e),a=Xt(n,t),o=z(y.p.x-Math.sin(r)*a,y.p.y,y.p.z-Math.cos(r)*a);if(Wa(y.p)===null&&Tn(o.x,o.z,oe(y.p.y))&&as(Se(),o.clone().setY(o.y+1.2)))return o}return null},li=(n,t)=>{for(let e=0;e<30;e++){let i=y.yaw+Math.PI+Xt(-.7,.7),s=Xt(n,t),r=z(y.p.x-Math.sin(i)*s,y.p.y,y.p.z-Math.cos(i)*s);if(Tn(r.x,r.z,oe(y.p.y))&&as(Se(),r.clone().setY(r.y+1.2)))return r}return null},cn=(n,t=y.p)=>(n.yaw=Math.atan2(t.x-n.pos.x,t.z-n.pos.z),n);function rm(){if(!y.alive)return;let n=li(4,7);if(!n)return;let t=Math.atan2(y.p.x-n.x,y.p.z-n.z),e=y.p.clone().add(z(-Math.sin(t),0,-Math.cos(t)).multiplyScalar(.9));et("wet",n,.7);let i=[],s=Math.floor(n.distanceTo(e)/.62);for(let r=0;r<s;r++)ct(r*.34,()=>i.push(Zp(n.clone().lerp(e,r/s),t,r%2)));ct(22,()=>i.forEach(Vc))}var Ti={turn:{q:1,ok:()=>Oc(n=>1,2.5,9),go:()=>{let n=Oc(()=>1,2.5,9),t=0,e=()=>{n.dead||(mn(n.pos.clone().setY(n.pos.y+1.5))||n.look(Se(),1.5).up(),t++<240&&ct(.1,e))};e()}},step:{q:1,ok:()=>Oc(n=>!mn(n.pos.clone().setY(n.pos.y+1)),3,14)&&!ae(y.p),go:()=>{let n=Oc(e=>!mn(e.pos.clone().setY(e.pos.y+1)),3,14),t=at[n.shop];t&&(n.moved=!0,cn(n.place(t.loc(Xt(5,9),Xt(.8,2)))).set(3).up(),et("pl1",n.pos,.7))}},stand:{q:1,ok:()=>de(16,30,.35),go:()=>{let n=de(16,30,.35),t=cn(new le(Vt(["f0","m0","guard"]),0).place(n));t.up();let e=Wt[ve(n)];e.on&&(e.flick=1.4),ct(e.on?1.3:Xt(2,4),()=>t.kill())}},steps:{q:1,ok:()=>li(5,9),go:()=>{let n=li(5,9),t=Vt(["step","pl"]),e=0,i=()=>{let s=n.clone().lerp(y.p,e*.11);s.distanceTo(y.p)<1.6||mn(s.clone().setY(s.y+1))||(et(Yn(t,4),s,.7,{quiet:e%4}),e++<7&&ct(.52,i))};i()}},laugh:{q:1,ok:()=>E.t>90,go:()=>{let n=li(8,16)||y.p.clone().add(z(9,0,4));et("laugh",n,.55,{ref:4})}},ball:{q:1,ok:()=>de(7,11,.4),go:()=>{let n=de(7,11,.4),t=gt.ball,e=z(Math.cos(y.yaw),0,-Math.sin(y.yaw)),i=n.clone().addScaledVector(e,-4);t.userData.d.on=!0;let s=0,r=()=>{s+=.016;let a=3.4*(1-Math.exp(-s*.55))*2;t.position.copy(i).addScaledVector(e,a),t.rotation.z=-a/.13,Te(t.position,t.userData.A),s<7?ct(.016,r):E.evt.push({b:{pos:t.position},far:16,f:()=>t.userData.d.on=!1})};r(),et("soft",i,.5)}},tile:{ok:()=>de(3,6,.3),go:()=>{let n=de(3,6,.3),t=gt.tile,e=ae(n),i=n.y+(e?3.5:oe(y.p.y)?4.3:4.2);t.userData.d.on=!0;let s=0,r=()=>{if(s+=.016,t.position.set(n.x,Math.max(n.y+.01,i-4.9*s*s),n.z),t.rotation.set(s*1.1,s,s*.8),t.position.y<=n.y+.02){t.rotation.set(0,1,0),et("tile",n,1),et("thud",n,.7),y.shake=.35,Te(t.position,t.userData.A);return}Te(n,t.userData.A),ct(.016,r)};et("creak3",n.clone().setY(i),.6),ct(.5,r)}},bang:{ok:()=>Bc(6),go:()=>{let n=Bc(6),t=n.loc(7,.4,1.1);et(Vt(["bang0","bang1"]),t,1,{ref:5}),y.shake=.5;let e=n.h,i=0,s=()=>{i+=.03,n.sh.position.x=n.loc(7,.27).x+Math.sin(i*90)*.02*(1-i),i<1?ct(.03,s):n.sh.position.copy(n.loc(7,.27,n.h))};if(s(),An.jump==="full"){let r=new le("f0",8);r.sh=n,r.place(n.loc(7,.72),Re(n.r)),r.look(Se()).up(),hn(.6),E.evt.push({b:r,away:1,f:()=>r.kill()})}}},back:{ok:()=>li(1.25,2.1)&&!E.mon.length,go:()=>{let n=li(1.25,2),t=cn(new le(Vt(["f0","m0"]),0).place(n)).set(8);t.up(),et("breath2",n.clone().setY(n.y+1.5),.8),E.evt.push({b:t,look:.6,f:()=>{hn(1),y.shake=.6,t.look(Se()).up()},then:()=>{let e=Wt[ve(y.p)];e.on&&(e.flick=.9),ct(e.on?.6:.45,()=>{Zn(.12),t.kill()})}}),ct(26,()=>t.dead||mn(t.pos)||t.kill())}},crowd:{ok:()=>Wt[ve(y.p)].on&&!ae(y.p)&&/[WE]/.test(ve(y.p)),go:()=>{let n=Wt[ve(y.p)];n.flick=2.6,et("relay",y.p.clone().setY(y.p.y+3),.8);let t=[];for(let e=0;e<11;e++){let i=de(6,19,.7);if(i&&!t.some(s=>s.pos.distanceTo(i)<1.3)){let s=cn(new le(Vt(["f0","m0","dress","suit"]),Vt([0,0,5,3])).place(i));s.up(),t.push(s)}}ct(2.4,()=>{Zn(.1),t.forEach(e=>e.kill())})}},drop:{ok:()=>y.p.y<1&&!ae(y.p)&&/[WEC]/.test(ve(y.p))&&de(3.2,6,.35),go:()=>{let n=de(3.2,6,.35),t=new le(Vt(["m0","f0"]),2);t.tilt.setFromEuler(new Mn(2.6,Xt(3),0));let e=8.6,i=0;et("creak3",n.clone().setY(6),.7);let s=()=>{if(i+=9.8*.016,e-=i*.016,t.place(n.clone().setY(Math.max(.25,e))),e<=.3){t.tilt.setFromEuler(new Mn(1.5,Xt(3),.2)),t.place(n.clone().setY(.14)).up(),et("fall",n,1,{ref:5}),et("pl3",n,1),et("thud",n,1),hn(.75),y.shake=.8,E.evt.push({b:t,far:13,f:()=>t.kill()});return}t.up(),ct(.016,s)};ct(.55,s)}},cross:{ok:()=>de(9,15,.25)&&!ae(y.p),go:()=>{let n=de(9,15,.25),t=z(Math.cos(y.yaw),0,-Math.sin(y.yaw)),e=Vt([-1,1]),i=new le("m0",2),s=n.clone().addScaledVector(t,-5*e),r=n.clone().addScaledVector(t,5*e);i.yaw=Math.atan2(r.x-s.x,r.z-s.z);let a=0,o=0,l=0;hn(.45);let c=()=>{a+=.016*4.7,i.place(s.clone().addScaledVector(t,a*e)),o+=.016*4.7/qa(i,"run"),Vr(i,"run",o,1),i.dy.on=Tn(i.pos.x,i.pos.z,oe(i.pos.y))||a>1&&a<9,i.up(),Math.floor(o*2)!==l&&(l=Math.floor(o*2),et(Yn("pl",4),i.pos,.9,{ref:4,quiet:1})),a<10?ct(.016,c):i.kill()};c()}},pay:{q:1,ok:()=>!E.pay&&zp()[0]&&ve(y.p)!=="F",go:()=>{let n=zp()[0];E.pay={p:n,s:null};let t=0,e=()=>{E.pay&&(E.pay.s=et("ring",n,.9,{ref:4,roll:1}),t++<7?ct(4.2,e):E.pay=null)};e()}},music:{q:1,ok:()=>E.done.size>1,go:()=>{let n=at[Vt([...E.done])],t=et("muz2",n.loc(7,8,1.2),.6,{loop:1,ref:3,roll:1.2});ct(13,()=>t.stop(.05)),ct(13.05,()=>et("click",n.loc(7,8,1.2),1,{ref:4}))}},cap:{q:1,ok:()=>de(6,13,.4)&&!E.seen.has("cap"),go:()=>{let n=de(6,13,.4),t=gt.cap,e=gt.torch;E.seen.add("cap"),t.userData.d.on=e.userData.d.on=!0,t.position.copy(n),t.rotation.y=1,e.position.copy(n).add(z(.5,.035,.2)),e.rotation.y=y.yaw,Te(n,t.userData.A),Te(n,e.userData.A),wt.uP.value[1].set(n.x+.5-Math.sin(y.yaw)*-.4,n.y+.25,n.z+.2,5),wt.uPC.value[1].set(.5,.42,.28),E.evt.push({b:{pos:n},near:2.4,f:()=>{et("key",li(4,8)||n,.8),E.evt.push({b:{pos:n},far:11,f:()=>{t.userData.d.on=e.userData.d.on=!1,wt.uPC.value[1].set(0,0,0);let i=new le("guard",0).place(n);cn(i).up(),E.evt.push({b:i,look:.7,f:()=>hn(.6),then:()=>E.evt.push({b:i,near:4,f:()=>{Zn(.12),i.kill()}})}),ct(60,()=>i.dead||i.kill())}})}})}},knock:{q:1,ok:()=>E.done.size>0,go:()=>{let n=at[[...E.done].sort((t,e)=>at[t].f.distanceTo(y.p)-at[e].f.distanceTo(y.p))[0]];et("knock",n.loc(7,.4,1.2),1,{ref:4,roll:1})}},arcade:{q:1,ok:()=>at.arcade.done&&y.p.distanceTo(at.arcade.f)<28&&y.p.y<1,go:()=>{let n=at.arcade;n.scr=1,et("coin",n.loc(5,5,1),1,{ref:6}),et("muz0",n.loc(7,6,2),.6,{ref:4}),ct(5,()=>{n.scr=void 0,et("relay",n.loc(7,4,2),.8,{ref:5})})}},glass:{ok:()=>Bp(),go:()=>{let n=Bp(),t=at[n.shop];if(!n)return;let e=n.home.p.clone().sub(t.f),i=n.home.p.clone().addScaledVector(t.n,e.dot(t.n)*-1-.36);cn(n.place(i)).set(8),n.look(Se(),1.4).up(),n.moved=!0,et("bang2",i.clone().setY(i.y+1.3),1,{ref:4}),et("glass",i,.25,{ref:2}),hn(.7),y.shake=.6,E.evt.push({b:n,far:9,f:()=>{n.place(n.home.p,n.home.y).set(0).up()}})}},hang:{ok:()=>!ae(y.p)&&de(1.7,2.5,.2)&&y.sp>.8,go:()=>{let n=de(1.7,2.5,.2),t=cn(new le(Vt(["f0","m0"]),9).place(n));t.dy.cy=-1,t.dy.r=2.4,et("creak3",n.clone().setY(n.y+4),.8);let e=0,i=y.p.y+3.28,s=()=>{e+=.016;let r=Xn(0,.16,e)*(1-Xn(1.5,2,e)),a=Math.sin(e*5)*.16*Math.exp(-e*.9);t.tilt.setFromEuler(new Mn(0,0,Math.PI+a)),t.pos.set(n.x,i+1.9*(1-r),n.z),t.up(),e<2.05?ct(.016,s):t.kill()};ct(.45,()=>{hn(1),et("pl3",n,1),y.shake=.7,s()})}},crawl:{ok:()=>!ae(y.p)&&de(9,14,.25),go:()=>{let n=de(9,14,.25),t=cn(new le(Vt(["f0","m0"]),10).place(n)),e=0,i=0;et("creak1",n,.9,{ref:5});let s=()=>{e+=.016;let r=t.pos.distanceTo(y.p),a=e<.7?0:6.2;cn(t),t.pos.x+=Math.sin(t.yaw)*a*.016,t.pos.z+=Math.cos(t.yaw)*a*.016,t.pos.y=y.p.y,t.crawl(e*2.6,.5).up();let o=Math.floor(e*10);if(a&&o!==i&&(i=o,et(Yn("pl",4),t.pos,.9,{ref:4,quiet:o%8})),r<1.25||e>5){hn(1),y.shake=1,Zn(.22),t.kill();return}ct(.016,s)};s()}},blackout:{ok:()=>y.light&&y.bat>.2&&!ae(y.p)&&!Wt[ve(y.p)].on&&de(1.3,2,.2),go:()=>{y.cut=1.5,se("click1",{v:.8}),se("breath3",{v:.7,wait:.5}),ct(1.35,()=>{let n=de(1.2,1.9,.15);if(!n)return;let t=cn(new le(Vt(["f0","m0","guard"]),0).place(n));t.look(Se()).up(),hn(1),y.shake=.8,ct(.55,()=>{y.cut=.35,ct(.12,()=>t.kill())})})}},charge:{ok:()=>!ae(y.p)&&de(16,27,.18),go:()=>{let n=de(16,27,.18),t=cn(new le("guard",0).place(n));t.up();let e=0,i=0,s=0;et("key",n,1,{ref:9});let r=()=>{e+=.016;let a=e<1.1?0:7.2;if(cn(t),t.pos.x+=Math.sin(t.yaw)*a*.016,t.pos.z+=Math.cos(t.yaw)*a*.016,a){i+=a*.016/qa(t,"run"),Vr(t,"run",i,.8);let o=Math.floor(i*2);o!==s&&(s=o,et(Yn("step",6),t.pos,1,{ref:6,quiet:1}))}if(t.up(),t.pos.distanceTo(y.p)<1.5||e>6){hn(.9),y.shake=.9,Zn(.3),t.kill();return}ct(.016,r)};r()}},slam:{ok:()=>Bc(7),go:()=>{let n=Bc(7),t=[],e=n.sh.position.y;for(let a=0;a<7;a++){let o=new le(Vt(["f0","m0","dress","suit"]),Vt([0,5,3]));o.sh=n,o.place(n.loc(4.9+a*.7,.9+a%2*.75),Re(n.r)),o.look(Se(),1.3).up(),t.push(o)}et("bang1",n.loc(7,.2,1),1,{ref:6}),et("roll0",n.loc(7,.2,2),1,{ref:5}),hn(.8),y.shake=.6;let i=0,s=n.on;n.on=!0;let r=()=>{i+=.016;let a=Xn(0,.28,i)*(1-Xn(1.5,1.72,i));n.sh.position.y=e+a*2.3,i<1.75?ct(.016,r):(n.sh.position.y=e,n.on=s,et("slam",n.loc(7,.2,.2),1,{ref:5}),t.forEach(o=>o.kill()))};r()}},rise:{ok:()=>kp(),go:()=>{let[n,t]=kp(),e=Ce(t).addScaledVector(n.n,-.78).setY(n.p.y),i=new le(Vt(["f0","m0","dress"]),0);i.sh=n,i.place(e.clone().setY(e.y-1.05),Re(n.r)),i.up(),et("creak0",e.clone().setY(e.y+1),.8);let s=0,r=()=>{s+=.016,i.pos.y=e.y-1.05*(1-Xn(0,2.6,s)),i.look(Se(),1.2).up(),s<2.7?ct(.016,r):(hn(.55),E.evt.push({b:i,away:1,f:()=>i.kill()}),ct(20,()=>i.dead||i.kill()))};r()}},paper:{ok:()=>y.want!==1&&li(1.3,2.2),go:()=>{E.scrawl=Vt(["BEHIND YOU","TURN AROUND","IT SEES YOU"]),Ji(),y.want=1,y.peek=3.2,se("paper",{v:.8}),ct(1.1,()=>{Ti.back.ok()&&Ti.back.go()}),ct(3.6,()=>{E.scrawl=null,Ji()})}},flash:{ok:()=>!An.flick&&!ae(y.p)&&de(8,10.5,.2),go:()=>{let n=de(8,10.5,.2),t=cn(new le(Vt(["f0","m0","suit"]),Vt([0,3,7])).place(n));t.dy.on=!1;let e=n.clone();for(let i=0;i<4;i++)ct(.25+i*.85,()=>{let s=e.clone().lerp(y.p,[0,.34,.62,.84][i]);cn(t.place(s)).set([0,7,3,8][i]),t.look(Se()).up(),t.dy.on=!0,et("click1",y.p.clone().setY(y.p.y+1.6),1),wt.uP.value[0].set(Se().x,Se().y+.2,Se().z,16),wt.uPC.value[0].set(26,27,30),i===3&&(hn(1),y.shake=.8),ct(.13,()=>{wt.uPC.value[0].set(0,0,0),i<3?t.dy.on=!1:ct(.25,()=>{Zn(.15),t.kill()})})})}},screens:{ok:()=>{let n=ae(y.p);return n&&n.on&&/volt|video|arcade/.test(n.k)},go:()=>{let n=ae(y.p),t=0,e=et("static",y.p.clone().setY(y.p.y+1.5),1,{loop:1,ref:4});n.scr=0,ct(.8,()=>{n.scr=2.6,hn(.5)});let i=()=>{An.flick||(n.scr=t%2?2.6:1.1),t++<8?ct(.36,i):(n.scr=void 0,e.stop(.03),et("relay",y.p,.7))};ct(.9,i)}},esc:{ok:()=>ve(y.p)==="C"&&y.p.y<1&&Math.abs(y.p.z)<12,go:()=>{let n=vc[y.p.z<0?0:1],t=[];for(let r=0;r<6;r++){let a=new le(Vt(["f0","m0","dress","coatf"]),0);a.u=.96-r*.13,t.push(a)}let e=et("proj",z(0,2,n.z),1,{loop:1,ref:7});et("relay",z(0,2,n.z),.8,{ref:6});let i=0,s=()=>{i+=.016;for(let r of t){r.u=Math.max(.03,r.u-.0011);let a=n.s>0?jt(n.x0,n.x1,r.u):jt(n.x1,n.x0,r.u);r.place(z(a,r.u*5,n.z+.6*(t.indexOf(r)%2?1:-1)),n.s>0?-Math.PI/2:Math.PI/2),r.look(Se(),1.4).up()}i<11?ct(.016,s):(e.stop(.05),et("relay",z(0,2,n.z),1,{ref:6}),Zn(.25),t.forEach(r=>r.kill()))};s()}},watchers:{q:1,ok:()=>y.p.y<1&&/[WE]/.test(ve(y.p))&&!ae(y.p),go:()=>{let n=[],t=-Math.sin(y.yaw),e=y.p.z>0?-1:1;for(let a=0;a<8;a++){let o=y.p.x+(t||1)*(5+a*1.7)+Xt(-.4,.4),l=new le(Vt(["f0","m0","dress","suit","coatf"]),Vt([0,5])),c=z(o,5,e*3.15);if(!Tn(c.x,c.z,1)){l.kill();continue}cn(l.place(c)),l.head(0,.5).up(),n.push(l)}if(!n.length)return;let i=0,s=()=>{let a=n.some(o=>Qs(o.pos.clone().setY(6.4),.2)&&er(o.pos.clone().setY(6.4),.86));i+=a?1:0,i>10||E.t-r>40?(Zn(.13),n.forEach(o=>o.kill())):ct(.2,s)},r=E.t;s()}},head:{q:1,ok:()=>!ae(y.p)&&de(6,9,.25),go:()=>{let n=de(6,9,.25),t=new le(Vt(["f0","m0"])).justHead(),e=y.p.clone().lerp(n,.16);t.dy.cy=.1,t.dy.r=.4;let i=0,s=0,r=Math.atan2(e.x-n.x,e.z-n.z);et("pl3",n,1);let a=n.distanceTo(e),o=()=>{i+=.016;let l=a*(1-Math.exp(-i*1.1));t.place(n.clone().lerp(e,l/a).setY(n.y),r),t.tilt.setFromAxisAngle(z(1,0,0),l/.105),t.up();let c=Math.floor(l/.33);c!==s&&(s=c,et("pl1",t.pos,.5*Math.exp(-i*.5),{quiet:1})),i<4.6?ct(.016,o):(t.tilt.identity(),t.up(),E.evt.push({b:t,far:12,f:()=>t.kill()}))};o()}},cart:{q:1,ok:()=>!ae(y.p)&&de(7,12,.3),go:()=>{let n=de(7,12,.3),t=gt.cart,e=z(Math.cos(y.yaw),0,-Math.sin(y.yaw)).multiplyScalar(Vt([-1,1])),i=n.clone().addScaledVector(e,-3.4);if(!Tn(i.x,i.z,oe(y.p.y)))return;t.userData.d.on=!0,t.rotation.set(0,Math.atan2(e.x,e.z)+Math.PI,0);let s=0,r=-1,a=()=>{s+=.016;let o=6.2*(1-Math.exp(-s*.7));t.position.copy(i).addScaledVector(e,o),t.position.y=y.p.y;let l=Math.floor(s/.8);l!==r&&s<3&&(r=l,et(Yn("roll",3),t.position,.5*Math.exp(-s*.5),{quiet:1})),Te(t.position,t.userData.A),s<4.5?ct(.016,a):E.evt.push({b:{pos:t.position},far:15,f:()=>t.userData.d.on=!1})};a()}},bear:{q:1,ok:()=>!ae(y.p)&&!gt.teddy.userData.d.on&&de(7,11,.35),go:()=>{let n=gt.teddy;n.scale.setScalar(1.5);let t=0,e=r=>{n.position.copy(r),n.rotation.y=Math.atan2(y.p.x-r.x,y.p.z-r.z),Te(r,n.userData.A),n.userData.d.on=!0};e(de(7,11,.35));let i=E.t,s=()=>{if(E.phase!=="shift"||E.t-i>60||ae(y.p)){mn(n.position.clone().setY(n.position.y+.4))?ct(1,s):n.userData.d.on=!1;return}let r=n.position.distanceTo(y.p);if(!Qs(n.position,.5)&&r>1.8){let a=de(0,0,0)||null,o=y.p.clone().lerp(n.position,.55);Tn(o.x,o.z,oe(y.p.y))&&(e(o.setY(y.p.y)),t++,et("soft",o,.5),t>2&&et("laugh",o,.7,{ref:2}))}if(t>2&&r<2.6&&Qs(n.position,.3)){ct(1.2,()=>{Zn(.12),n.userData.d.on=!1});return}ct(1.1,s)};ct(2,s)}},double:{q:1,ok:()=>!ae(y.p)&&de(15,25,.3),go:()=>{let n=de(15,25,.3),t=new le("guard",0),e=z(Math.cos(y.yaw),0,-Math.sin(y.yaw)).multiplyScalar(Vt([-1,1])),i=n.clone().addScaledVector(e,5);t.place(n,Math.atan2(e.x,e.z));let s=0,r=0,a=0,o=()=>{s+=.016;let l=1.25;t.pos.addScaledVector(e,l*.016),r+=l*.016/qa(t,"walk"),Vr(t,"walk",r,.7),s>2&&s<3.6&&t.look(Se(),1.4),t.up(),wt.uP.value[1].set(t.pos.x+e.x*1.6,t.pos.y+1,t.pos.z+e.z*1.6,7),wt.uPC.value[1].set(2.2,1.9,1.4);let c=Math.floor(r*2);c!==a&&(a=c,et(Yn("step",6),t.pos,.8,{ref:6,quiet:c%6}),c%4===0&&et("key",t.pos,.5,{ref:5})),s<4.6&&Tn(t.pos.x,t.pos.z,oe(t.pos.y))?ct(.016,o):(wt.uPC.value[1].set(0,0,0),t.kill())};o()}},ear:{q:1,ok:()=>E.t>60,go:()=>{et("breath2",y.p.clone().add(z(Math.sin(y.yaw)*.4+Math.cos(y.yaw)*.3,1.55,Math.cos(y.yaw)*.4-Math.sin(y.yaw)*.3)),1,{hr:1})}},door:{q:1,ok:()=>li(6,14),go:()=>{let n=li(6,14);et("creak2",n,1,{ref:4}),ct(2.4,()=>et("door",n,1,{ref:5}))}},prints:{q:1,ok:()=>!ae(y.p)&&li(4,7),go:()=>rm()},turnall:{q:1,ok:()=>{let n=ae(y.p);return n&&Nn.filter(t=>t.shop===n.k&&!t.dead).length>2},go:()=>{let n=ae(y.p),t=0,e=()=>{for(let i of Nn)if(i.shop===n.k&&!i.dead&&i.pose!==4&&!mn(i.pos.clone().setY(i.pos.y+1.4))){let s=Math.atan2(y.p.x-i.pos.x,y.p.z-i.pos.z);Math.abs(Math.sin((s-i.yaw)/2))>.12&&(i.yaw=s,i.head(0).up(),t++%3===0&&et("pl0",i.pos,.35,{quiet:t>1}))}ae(y.p)===n&&ct(.4,e)};e()}},lamps:{q:1,ok:()=>Wt[ve(y.p)].on,go:()=>{let n=Wt[ve(y.p)];n.flick=2.2,et("creak3",y.p.clone().setY(y.p.y+3.4),.6);let t=de(10,18,.3);t&&ct(.9,()=>{let e=cn(new le("m0",5).place(t));e.up(),ct(1.2,()=>e.kill())})}},chairs:{ok:()=>ve(y.p)==="F"&&y.p.y>4,go:()=>{let n=li(4,8);n&&(et("fall",n,.9,{ref:4}),et("creak0",n,.5),ct(1.2,()=>{let t=cn(new le("dress",0).place(n)).set(4);t.up(),E.evt.push({b:t,look:.6,f:()=>0,then:()=>E.evt.push({b:t,away:1,f:()=>t.kill()})}),ct(30,()=>t.dead||t.kill())}))}}},Oc=(n,t,e)=>Nn.filter(i=>!i.dead&&i.dy.on&&i.shop!=="extra"&&Math.abs(i.pos.y-y.p.y)<1.5&&i.pose!==4&&n(i)).map(i=>[i.pos.distanceTo(y.p),i]).filter(i=>i[0]>t&&i[0]<e).sort((i,s)=>i[0]-s[0])[0]?.[1],Bp=()=>Nn.filter(n=>!n.dead&&n.home&&!n.tmp&&!n.moved&&n.shop!=="extra"&&n.pos.distanceTo(y.p)<4.6&&Math.abs(n.pos.y-y.p.y)<1&&Math.abs(n.home.p.clone().sub(at[n.shop].f).dot(at[n.shop].n))<1.4&&(y.p.x-at[n.shop].f.x)*at[n.shop].n.x+(y.p.z-at[n.shop].f.z)*at[n.shop].n.z>.3&&er(n.pos.clone().setY(n.pos.y+1.3),.45))[0],kp=()=>{let n=ae(y.p);if(!n||!n.on||n.odd?.b)return null;let t=Gc(Fn(n,"phone"));if(!t)return null;let e=Ce(t).distanceTo(y.p);return e>2.2&&e<8&&er(Ce(t),.6)?[n,t]:null},Bc=n=>Object.values(at).filter(t=>t.k!=="extra"&&t.h<.05&&t.f.distanceTo(y.p)<n&&Math.abs(t.p.y-y.p.y)<1&&(y.p.x-t.f.x)*t.n.x+(y.p.z-t.f.z)*t.n.z>.3&&er(t.loc(7,.3,1.3),.35))[0],zp=()=>[...fe.marks.C,...fe.marks.W1,...fe.marks.E1,...fe.marks.N1].filter(n=>n.n==="payphone").map(n=>z().fromArray(n.p)).filter(n=>n.distanceTo(y.p)<26&&n.distanceTo(y.p)>4&&Math.abs(n.y-y.p.y)<2);function am(n){if(E.mode==="closed"||E.phase!=="shift"||Xe||(E.tension=He(E.tension+n*.006+(Wt[ve(y.p)].on?0:n*.012)),E.cool-=n,E.cool>0||E.t<20||E.mon.some(i=>!i.hid&&i.b.pos.distanceTo(y.p)<9)))return;let t=E.lq>=2||E.lq>=1&&Math.random()<.45,e=Object.keys(Ti).filter(i=>i!==E.last&&!!Ti[i].q!==t&&(E.cnt?.[i]||0)<(Ti[i].q?6:3));An.jump==="off"&&t&&(e=[]),e=so(e);for(let i of e)if(Ti[i].ok()){E.last=i,(E.cnt??={})[i]=(E.cnt[i]||0)+1,t?(E.lq=0,E.scares++,Ti[i].go(),E.cool=Xt(22,42)*(E.night>3?.75:1)):(E.lq=(E.lq||0)+1,Ti[i].go(),E.cool=Xt(7,17));return}E.cool=3,t&&(E.lq=0)}function yy(n){if(!(!gt.fish||y.p.distanceTo(at.pets.f)>22))for(let t of gt.fish){t.t+=n*t.v;let e=Re(t.m.r),i=Math.max(.05,t.m.w*.5-.08*t.scale.x),s=Math.sin(t.t)*i,r=Math.cos(t.t),a=Math.sin(t.t*1.7+t.v*9)*t.m.h*.35,o=Math.sin(t.t*.63+t.v*5)*.06;t.position.copy(t.c).add(z(s,a,o).applyAxisAngle(z(0,1,0),e));let l=Math.atan2(r,.35)*1;t.rotation.set(0,e+l*1.22+Math.sin(t.t*14)*.1,0)}}function My(){yy(1/60),E.evt=E.evt.filter(n=>{if(n.b.dead)return!1;let t=n.b.pos,e=t.distanceTo(y.p),i=t.clone().setY(t.y+1.4),s=!1;return n.look&&(s=Qs(i,.3)&&er(i,n.look)),n.far&&(s=e>n.far&&!mn(i)),n.near&&(s=e<n.near),n.away&&(s=!Qs(i,.9)),s?(n.f(),n.then&&n.then(),!1):!0})}function om(){if(E.phase!=="shift"||E.done.size<E.list.length)return;if(E.mode==="closed"){se("done",{mus:1,v:1});return}E.phase="run",Xi(null),Ji(),y.want=1,y.peek=3,E.mon.forEach(t=>t.re=0),Zi.lab?.stop(.2),Zi.hums.forEach(t=>t.s.fade(0,.2));let n=Un.slice().sort((t,e)=>Gp(e)-Gp(t));n.forEach((t,e)=>ct(1.4+e*.75,()=>{Wt[t].on=!1,Wt[t].flick=0,et("relay",io(t),1,{ref:14}),y.shake=Math.max(y.shake,.15)}));for(let t in at)at[t].on=!1,at[t].mus?.stop(.3);ct(1.4+n.length*.75+1.2,()=>{E.run=se("run",{v:0,loop:1,mus:1}),E.run.fade(.95,3);let t=(i,s,r)=>{for(let a=0;a<60;a++){let o=Xt(-50,50),l=Xt(-32,6),c=oe(y.p.y),u=z(o,c*5,l),d=u.distanceTo(y.p);if(Tn(o,l,c)&&d>s&&d<r&&!ae(u.clone().setY(u.y+.1))&&!mn(u.clone().setY(u.y+1.3))){let h=new ro(i,u);h.state="hunt",E.mon.push(h);return}}};E.mon.some(i=>i.k==="guard")||t("guard",17,30);let e=E.extra===1?6:2+(E.night>3);for(let i=0;i<e;i++)t(i===1?"crawl":"doll",12,34);if(y.p.y>2){let i=E.mon.at(-1)}for(let[i,s]of[[-3.6,15.5],[3.7,17.5],[-3.4,20],[6.5,11],[-7,10.6],[2.6,-9.5],[-9.5,-2]]){let r=cn(new le(Vt(["f0","m0","suit","coatf"]),0).place(z(i,0,s)));r.up(),E.evt.push({b:r,near:.6,f:()=>0}),E.out.push(r)}})}var io=n=>z({W1:-34,W2:-34,E1:34,E2:34,C:0,N1:0,F:0}[n],{W2:8,E2:8,F:8}[n]||3,{N1:-25,F:-25}[n]||0),Gp=n=>io(n).distanceTo(y.p);function lm(){if(E.phase==="won")return;E.phase="won",Xe="won",y.alive=!0,et("door",z(0,1,23.6),1),Hr(1.2);let n=0,t=()=>{n+=1/60,we.fade=Xn(0,1.2,n),n<1.3?ct(0,t):(se("morning",{mus:1,v:.8}),se("wind",{v:.25,loop:1}),E.on=!1,Nu(E))};t(),Xi(null)}function cm(){for(let n of[...Sc])n!==hs&&n!==us&&!(Nn.includes(n)&&!n.tmp)&&n.kill();Nn=Nn.filter(n=>!n.dead);for(let n of["ball","tile","cap","torch","cart","teddy"])gt[n].userData.d.on=!1;wt.uPC.value.forEach(n=>n.set(0,0,0));for(let n in at)at[n].sh.position.copy(at[n].loc(7,.27,at[n].h||0))}function Qu(n,t){cm();let e=z(t[0]-n[0],0,t[2]-n[2]).normalize(),i=n[1]>4?5:0;for(let s=0,r=0;s<30&&r<2;s++){let a=Xt(6,15),o=Xt(-2.4,2.4),l=z(n[0]+e.x*a-e.z*o,i,n[2]+e.z*a+e.x*o);if(!Tn(l.x,l.z,i?1:0))continue;let c=new le(Vt(["f0","m0","dress","guard","suit"]),Vt([0,0,5,1]));c.place(l,Math.atan2(n[0]-l.x,n[2]-l.z)+(Math.random()<.5?0:Xt(6))),c.up(),r++}}function Hc(){E.on=!1,Hr(.4),E.mon.forEach(n=>n.b.kill()),E.mon=[],E.out.forEach(n=>n.kill()),E.out=[],y.over=!1,E.shot=!1,E.evt=[],Zr=[],Xu(!0),cm(),Object.assign(we,{sat:1,lens:0,red:0,fade:0}),wt.uPC.value.forEach(n=>n.set(0,0,0))}var Vp=z();function Sy(n){let t=Xe&&Xe!=="x"||!y.alive,e=(Jn.KeyW||Jn.ArrowUp?1:0)-(Jn.KeyS||Jn.ArrowDown?1:0)-Yi.y,i=(Jn.KeyD||Jn.ArrowRight?1:0)-(Jn.KeyA||Jn.ArrowLeft?1:0)+Yi.x;t&&(e=i=0);let s=Math.hypot(e,i);s>1&&(e/=s,i/=s);let r=(Jn.ShiftLeft||Jn.ShiftRight||Yi.run)&&e>.3&&y.stam>.02&&s>.2;y.stam=He(y.stam+(r?-n/(E.phase==="run"?14:7.5):n/6)),y.stam<=.02&&(y.tired=1.4),y.tired=(y.tired||0)-n;let a=(r&&y.tired<0?4.75:2.75)*(Zu?.pull&&Yi.act?.25:1),o=Math.sin(y.yaw),l=Math.cos(y.yaw);Vp.set((i*l-e*o)*a,0,(-i*o-e*l)*a),y.v.lerp(Vp,1-Math.exp(-n*(s>.1?10:13)));let c=Math.ceil(y.v.length()*n/.12)||1;for(let x=0;x<c;x++){y.p.x+=y.v.x*n/c,y.p.z+=y.v.z*n/c,Eu(y.p);for(let M of Nn)if(M.dy.on&&Math.abs(M.pos.y-y.p.y)<.8){let f=y.p.x-M.pos.x,m=y.p.z-M.pos.z,w=Math.hypot(f,m);w<.5&&w>.01&&(y.p.x+=f/w*(.5-w),y.p.z+=m/w*(.5-w))}}let u=Wa(y.p),d;u!==null&&Math.abs(He(u,0,5)-y.p.y)<1.1?d=He(u,0,5):d=y.p.y>2.5?5:0,y.p.y=jt(y.p.y,d,1-Math.exp(-n*22)),Math.abs(y.p.y-d)<.004&&(y.p.y=d);let h=Math.hypot(y.v.x,y.v.z);y.step+=h*n,y.bob+=h*n;let g=r?1.05:.78;if(y.step>g&&h>.5){y.step=0;let x=ae(y.p),M=x&&/music|books|video|volt|photo|clock|arcade|extra/.test(x.k);se(M?Yn("cstep",4):Yn("step",6),{v:(r?.5:.3)*(M?.7:1),wet:!M})}y.sp=h}var ls=0,Ds=z(),Hp=0,Wp=0,Vu=0;function by(n){let t=y.bob*4.03,e=He(y.sp/4);ls=jt(ls,e,1-Math.exp(-n*7));let i=An.bob?1:.15;y.shake=Math.max(0,y.shake-n*1.6);let s=y.shake*y.shake*.05;if(y.over){let f=E.cctv;Lt.position.copy(f.p),Lt.up.set(0,1,0),Lt.lookAt(f.t),Lt.fov=62,Lt.updateProjectionMatrix(),Oe.hr.userData.d.on=Oe.hl.userData.d.on=!1,wt.uFP.value.copy(gt.torch.position).add(z(0,.06,0)).addScaledVector(f.f,.18),wt.uFD.value.copy(f.f),wt.uFC.value.set(1,.88,.68).multiplyScalar(9);return}if(Lt.position.set(y.p.x+Math.cos(y.yaw)*Math.sin(t)*.022*ls*i+(Math.random()-.5)*s,y.p.y+y.h+Math.abs(Math.cos(t))*.036*ls*i-.018*ls+(Math.random()-.5)*s,y.p.z-Math.sin(y.yaw)*Math.sin(t)*.022*ls*i),Lt.rotation.set(He(y.pitch,-1.45,1.45)+(Math.random()-.5)*s*.6,y.yaw,Math.sin(t)*.0035*ls*i+(Math.random()-.5)*s*.5),y.alive){let f=70+(y.sp>3.4?5:0)-y.zoom*16;Lt.fov=jt(Lt.fov,f,1-Math.exp(-n*6)),Lt.updateProjectionMatrix()}Lt.updateMatrixWorld();let r=y.yaw-Hp,a=y.pitch-Wp;Hp=y.yaw,Wp=y.pitch,Ds.x=jt(Ds.x,He(r*2.2,-.12,.12),.12),Ds.y=jt(Ds.y,He(a*2.2,-.12,.12),.12),y.peek>0&&(y.peek-=n,y.peek<=0&&(y.want=0)),y.paper=jt(y.paper,y.want&&!Xe?1:0,1-Math.exp(-n*7));let o=y.paper,l=Lt.aspect>1?1:.62,c=Lt.matrixWorld,u=(f,m,w,P,A,R,S)=>{f.quaternion.copy(Lt.quaternion).multiply(new Fe().setFromEuler(new Mn(A,R,S,"YXZ"))),f.position.set(m+Ds.x*.25+Math.sin(t)*.006*ls,w-Ds.y*.25-Math.abs(Math.cos(t))*.008*ls,P).applyMatrix4(c)},d=Zu&&Yi.act?1:0;if(y.reach=jt(y.reach||0,d,1-Math.exp(-n*9)),u(Oe.hr,.2*l+.02,-.185-(y.light?0:.05)+y.reach*.03,-.34-y.reach*.06,.1,.16,0),u(Oe.hl,jt(-.1,0,o),jt(-.62,-.02,o),jt(-.42,-.36,o),jt(-.9,-.08,o),jt(.3,0,o),0),Oe.hr.userData.d.on=!y.over&&Xe!=="strip"&&Xe!=="page"&&y.alive,Oe.hl.userData.d.on=Oe.hr.userData.d.on&&o>.02,Oe.rec.userData.d.on&&u(Oe.rec,.2*l,-.02,-.22,0,-.5,.3),Vu-=n,Vu<0){Vu=.12,Te(y.p,Oe.torch.userData.A);for(let f of[Oe.clip,Oe.rec])f.userData.A.forEach((m,w)=>m.copy(Oe.torch.userData.A[w]));for(let f of[Oe.clip,Oe.torch])f.userData.A.forEach(m=>m.addScalar(y.light?.02:.004))}Oe.pm.uniforms.uGlow.value=jt(.03,.3,o)*(y.light?1:.25),y.light&&y.alive?y.bat=Math.max(0,y.bat-n/(E.phase==="run"?600:300)):y.bat=Math.min(1,y.bat+n/70);let h=y.light?1:0;y.cut>0&&(y.cut-=n,h=0),y.bat<.22&&!An.flick&&(h*=Math.sin(cs*21)+Math.sin(cs*13.7)>-1.1+(y.bat<.1?.9:0)?1:.25),h*=.35+.65*Xn(0,.35,y.bat);let g=E.mon.reduce((f,m)=>m.hid?f:Math.min(f,m.b.pos.distanceTo(y.p)),99);g<9&&!An.flick&&(h*=Math.random()<.93-(9-g)*.02?1:.3),y.fl=jt(y.fl||0,h,1-Math.exp(-n*40));let x=y.bat<.4?jt(.62,.8,y.bat/.4):.8;wt.uFP.value.set(.17*l,-.15,-.52).applyMatrix4(c);let M=z(Ds.x*-.5,0+Ds.y*-.5-.02,-6).applyMatrix4(c);wt.uFD.value.lerp(M.sub(wt.uFP.value).normalize(),1-Math.exp(-n*16)).normalize(),wt.uFC.value.set(1,x+.11,x*.86).multiplyScalar(58*y.fl)}var Xp=0;function ao(n,t){if(cs+=n,wt.uT.value=cs%97,za.reduce=An.flick,!t){let e=Zr;Zr=[];for(let i of e)i.t-=n,i.t<=0?i.f():Zr.push(i);if(E.on){if((E.phase==="shift"||E.phase==="run")&&(E.t+=n),y.over||(Sy(n),y.alive&&Kp(n)),E.mode==="over"&&E.phase==="shift"&&E.t>E.nextDie){E.nextDie=E.t+Math.max(26,80-E.score*3.5);let r=Vt(Un.filter(a=>Wt[a].on&&!E.dies.some(o=>o.z===a&&!o.gone)));r&&(E.dies=E.dies.filter(a=>a.z!==r),E.dies.push({z:r,t:E.t+14}))}if(E.phase==="shift")for(let r of E.dies)r.gone||(!r.warn&&E.t>r.t-14&&(r.warn=!0,Wt[r.z].flick=1.6,et("creak3",io(r.z).setY(io(r.z).y+1),.4,{ref:8}),ct(6,()=>Wt[r.z].on&&(Wt[r.z].flick=1.2))),E.t>r.t&&(r.gone=!0,Wt[r.z].flick=0,Wt[r.z].on=!1,Wt[r.z].dead=!0,et("relay",io(r.z),1,{ref:16,roll:.8}),ve(y.p)===r.z&&(y.shake=.3,E.tension=1),E.cool=Math.min(E.cool,6),Ku()));for(let r of Jr){let a=Wt[r.z].on?0:1;r.a=jt(r.a??0,a,1-Math.exp(-n*12)),r.rotation.z=0,r.rotation.x=0,r.children.forEach(o=>o.rotation.x=jt(-.5,.7,r.a))}for(let r of E.list)at[r].odd&&py(at[r],n);at.clothes.odd?.type!=="curtain"&&gt.curt.forEach(r=>r.busy||(r.rotation.x=0)),E.mon.forEach(r=>y.alive&&E.phase!=="won"&&!r.b.dead&&r.tick(n)),am(n),My();let i=E.mon.reduce((r,a)=>a.hid?r:Math.min(r,a.b.pos.distanceTo(y.p)+(oe(a.b.pos.y)!==oe(y.p.y)?12:0)),99),s=!Wt[ve(y.p)].on;y.alive&&E.phase!=="won"&&(Zi.dread?.fade(E.mode==="closed"?.12:E.phase==="run"?0:.1+(s?.1:0),6),Zi.rum?.fade(s?.42:.1,1),Zi.wind?.fade(y.p.y>4?.16:.05,1.5),Zi.hums.forEach(r=>r.s.fade(Wt[r.z].lv*.36,.12))),we.red=y.alive?jt(we.red,Xn(7,1.5,i)*.55,.05):we.red}if((Xp-=n)<0){Xp=.35;for(let i of Nn)i.dy.on&&i.pos.distanceTo(Lt.position)<26&&i.up();for(let i in at)at[i].f.distanceTo(y.p)<40&&(Te(at[i].loc(7,-1),at[i].sh.userData.A,at[i]),at[i].st.userData.A.forEach((s,r)=>s.copy(at[i].sh.userData.A[r])));for(let i of gt.pg)i.userData.d.on&&i.position.distanceTo(y.p)<30&&Te(i.position,i.A);for(let i of E.out)i.up();Jr.forEach(i=>Te(i.position,i.userData.A));for(let i of[22.2,29.6])Te(gt["sill"+i].position,gt["sill"+i].A);gt.curt.forEach(i=>Te(i.position,i.userData.A,at.clothes));for(let i of["cymL","cymR","strip","cap","torch","ball","tile","teddy","cart"])gt[i].userData.d.on&&Te(gt[i].position,gt[i].userData.A);gt.cd.forEach(i=>i.userData.d.on&&Te(i.position,i.userData.A))}}bu(cs,n),E.on&&by(n),Cu(n)}var wy={V:z,pages:em,reopen:Yu,readPage:im,Mon:ro,place:zc,hands:Kp,look:$p,acts:Jp,lock:Qp,getOut:sm,finale:om,openExtra:tm,win:lm,director:am,Person:le,gait:Vr,FR:Ti,die:ju,get mans(){return Nn},items:gt,wait:(n,t)=>ct(n,t)};function Wc(){for(let t of["video","volt"])if(at[t].odd?.draw&&E.on){at[t].odd.draw=!1;let e=wt.uFP.value.clone(),i=wt.uFC.value.clone();wt.uFC.value.set(0,0,0),gt.tv.userData.d.on=!1,fp(qr,Hu,_c),gt.tv.userData.d.on=!0,wt.uFP.value.copy(e),wt.uFC.value.copy(i)}let n=Wa(y.p);dp(_c,Lt.position.y>2.7+0?5:0)}var lo=document.getElementById("c"),{P:Be,S:ds,keys:$c,input:un}=Xc,Ai=Hi;lp(!!Ai.hi);var ed=!1,Ty="one",co=0,nr=0,hm=0,qc=0,Yc=0;try{hp(lo)}catch(n){throw document.getElementById("err").hidden=!1,n}var Jc=[[[-14,1.7,2.4],[-40,1.4,-1],.35],[[-20,6.6,5],[-46,6.2,-4],.25],[[9,6.7,9.5],[-6,2.8,-5],.3],[[0,1.6,-14],[0,1.7,-36],.3],[[10,6.6,-15],[-7,6.1,-31],.3],[[30,1.7,5.6],[17,1.5,-5],.3],[[-48,1.6,-3],[-47,1.4,-12],.18]];function td(n){let[t,e,i]=Jc[nr],s=z().fromArray(e).sub(z().fromArray(t)).normalize();Lt.position.fromArray(t).addScaledVector(s,(n-co)*i),Lt.lookAt(z().fromArray(e)),Lt.fov=58,Lt.updateProjectionMatrix(),Be.p.copy(Lt.position),Be.p.y-=1.6}function nd(){ds.on=!1,Jn.menu=!0;for(let n of Un)Object.assign(Wt[n],{on:/W1|C|F/.test(n),flick:0});for(let n in at){let t=at[n];t.on=/music|toys|clothes|arcade|candy/.test(n),t.h=t.on?2.9:0,t.radio=!1,t.sh.position.y=t.p.y+t.h,t.st.position.y=t.p.y+t.h,t.st.userData.d.on=t.on}wt.uFC.value.set(0,0,0),Object.assign(we,{fade:0,red:0,sat:1,lens:0})}var id=()=>{if(!Or)try{lo.requestPointerLock?.({unadjustedMovement:!0})?.catch?.(()=>lo.requestPointerLock())}catch{}};function Zc(n,t,e){Ty=n,Ac(),Hc(),Lu(t,n,()=>{Nc(),id(),$u(n,t,e),we.fade=1;let i=0,s=()=>{i+=.03,we.fade=Math.max(0,1-i),i<1&&setTimeout(s,30)};s(),e||Xi(null)})}Ic({snd:n=>se(n,{v:.5}),set(){os.all=Ai.vol,os.mus=Ai.mus,Is.on=Ai.subs,Ec(),Ts.gamma=Ai.gamma,!!Ai.hi!==ln&&ed&&(clearTimeout(pn.r),Xi($r()||Qa()),pn.r=setTimeout(()=>location.reload(),250))},go(n){if(Ac(),n==="one"||n==="closed"||n==="over")Zc(n,1);else if(n==="five")Zc("five",Dc());else if(n==="cont"){let t=Qa();t?Zc(t.mode,t.night,t):Xr()}else n==="again"?Zc(ds.mode,ds.night):n==="res"?(Nc(),id(),$a(!1)):n==="quit"?(Xi($r()||null),Hc(),nd(),co=-1e9,Xr(),$a(!1),Ay()):n==="cred"?Bu():n==="pages"&&Fu()}});Ts.gamma=Ai.gamma;os.all=Ai.vol;os.mus=Ai.mus;Is.on=Ai.subs;Is.fn=Gu;var um,Ay=()=>{um?.stop?.(.2),setTimeout(()=>{ds.on||(um=se("dread",{v:.5,loop:1,mus:1}))},700)},ho=()=>{if(pn.at==="play"&&ds.on&&Be.alive){Ou(),$a(!0),document.exitPointerLock?.(),un.act=!1;for(let n in $c)$c[n]=0;Xi($r()||Qa())}};document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&!Or&&ho()});addEventListener("blur",ho);document.addEventListener("visibilitychange",()=>document.hidden&&ho());addEventListener("keydown",n=>{if(!n.repeat){if(["Tab","Space","ArrowUp","ArrowDown"].includes(n.code)&&pn.at==="play"&&n.preventDefault(),$c[n.code]=1,pn.at!=="play"){n.code==="Escape"&&(pn.at==="pause"?Ic&&document.querySelector("#pause [data-a=res]").click():(pn.at==="set"||pn.at==="cred"||pn.at==="pages")&&document.querySelector("#"+pn.at+" [data-a=back]").click());return}n.code==="KeyF"&&(Be.light=!Be.light,se("click1",{v:.6})),(n.code==="Tab"||n.code==="KeyQ")&&(Be.want=Be.want?0:1,Be.peek=0,se("paper",{v:.35})),n.code==="KeyE"&&(un.act=!0),(n.code==="Escape"||n.code==="KeyP")&&ho()}});addEventListener("keyup",n=>{$c[n.code]=0,n.code==="KeyE"&&(un.act=!1)});addEventListener("mousedown",n=>{if(!(pn.at!=="play"||Or)){if(!document.pointerLockElement){n.target===lo&&id();return}n.button===0&&(un.act=!0),n.button===2&&(Be.want=Be.want?0:1,Be.peek=0,se("paper",{v:.35}))}});addEventListener("mouseup",n=>n.button===0&&(un.act=!1));addEventListener("contextmenu",n=>n.preventDefault());var dm=(n,t)=>{if(!Be.alive||Be.over)return;let e=.0021*Ai.sens*(Lt.fov/70);Be.yaw-=n*e,Be.pitch=Math.max(-1.45,Math.min(1.45,Be.pitch-t*e))};addEventListener("mousemove",n=>{if(document.pointerLockElement&&pn.at==="play"){let t=Math.max(-220,Math.min(220,n.movementX)),e=Math.max(-220,Math.min(220,n.movementY));un.act&&e>0&&document.getElementById("dot").dataset.k==="2"&&(un.md+=e),dm(t,e)}});var Kc={},oo=document.getElementById("stick");lo.addEventListener("touchstart",n=>{for(let t of n.changedTouches){let e=t.clientX<innerWidth*.42;Kc[t.identifier]={x:t.clientX,y:t.clientY,x0:t.clientX,y0:t.clientY,l:e},e&&(oo.style.display="block",oo.style.left=t.clientX+"px",oo.style.top=t.clientY+"px")}n.preventDefault()},{passive:!1});addEventListener("touchmove",n=>{for(let t of n.changedTouches){let e=Kc[t.identifier];if(e)if(e.l){let i=(t.clientX-e.x0)/52,s=(t.clientY-e.y0)/52,r=Math.hypot(i,s);r>1&&(i/=r,s/=r),un.x=i,un.y=s,un.run=r>1.7,oo.firstElementChild.style.transform=`translate(${i*34}px,${s*34}px)`}else dm((t.clientX-e.x)*2.6,(t.clientY-e.y)*2.6),un.act&&(un.md+=Math.max(0,t.clientY-e.y)*2),e.x=t.clientX,e.y=t.clientY}},{passive:!1});var fm=n=>{for(let t of n.changedTouches)Kc[t.identifier]?.l&&(un.x=un.y=0,un.run=!1,oo.style.display="none"),delete Kc[t.identifier]};addEventListener("touchend",fm);addEventListener("touchcancel",fm);var pm=document.getElementById("act");pm.addEventListener("touchstart",n=>{un.act=!0,n.preventDefault()},{passive:!1});pm.addEventListener("touchend",n=>{un.act=!1,n.preventDefault()});document.getElementById("bl").onclick=()=>{Be.light=!Be.light,se("click1",{v:.6})};document.getElementById("bp").onclick=()=>{Be.want=Be.want?0:1,Be.peek=0,se("paper",{v:.35})};document.getElementById("bm").onclick=ho;addEventListener("resize",()=>{Fa()});function mm(n){if(requestAnimationFrame(mm),!ed||window.emStop)return;let t=Math.min(.05,(n-hm)/1e3||.016);hm=n,gm(t,n)}function gm(n,t){let e=pn.at,i=e==="pause"||e==="set"&&ds.on||e==="cred"&&ds.on;if(!ds.on&&!Be.over){if(t/1e3-co>9){co=t/1e3,nr=(nr+1)%Jc.length;let s=Wt;s.W1.flick=9,s.F.flick=nr===4?9:0,Qu(Jc[nr][0],Jc[nr][1])}ao(n,!1),td(t/1e3)}else ao(n,i);un.md=0,(!i||Yc%6===0)&&Wc(),Yc++,!i&&n<.05&&Yc>90&&(qc=jt(qc,n,.03),qc>1/38&&Ts.res>.55&&(Ts.res-=.12,Fa(),qc=1/60,Yc=0))}window.em={G:Xc,W:Mc,S:ds,P:Be,U:wt,fin:we,cam:Lt,ui:Uc,A:Rc,opt:Ts,size:Fa,tick:gm,scene:sn,menuScene:nd,setCut(n){nr=n,co=performance.now()/1e3}};(async()=>{try{await Promise.all(["700 30px CourierM","400 22px CourierM","40px MarkerM"].map(e=>document.fonts.load(e)));let n=0,t=()=>{n++,Lc(Math.min(1,n/(t.total+4)))};Fa(),await Su(t),await Ju(t),nd(),td(0),pp(await Promise.all(Object.values(fe.tex))),ed=!0,ao(.016,!1),td(0),Wc(),Lc(1),setTimeout(()=>{Xr(),window.emReady=1},250)}catch(n){console.error(n),document.getElementById("err").hidden=!1,document.getElementById("err").textContent="The game could not load. Please reload the page."}})();requestAnimationFrame(mm);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
