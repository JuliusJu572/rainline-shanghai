var Dm=0,yu=1,km=2;var _u=1,cl=2,Vn=3,Sn=0,Si=1,rt=2,vs=0,sr=1,Gn=2,wu=3,Mu=4,Um=5,Us=100,Nm=101,Fm=102,Om=103,Bm=104,zm=200,Hm=201,Vm=202,Gm=203,Oc=204,Bc=205,Wm=206,qm=207,Xm=208,jm=209,Ym=210,Km=211,$m=212,Jm=213,Zm=214,ll=0,hl=1,fl=2,rr=3,ul=4,dl=5,pl=6,ml=7,gl=0,Qm=1,e0=2,ys=0,t0=1,i0=2,n0=3,xl=4,s0=5,r0=6,a0=7,au="attached",o0="detached",Su=300,br=301,vr=302,pa=303,bl=304,No=306,Tn=1e3,Nn=1001,$r=1002,bi=1003,vl=1004;var yr=1005;var vi=1006,ma=1007;var zi=1008;var Ti=1009,Tu=1010,Au=1011,ga=1012,yl=1013,Wn=1014,un=1015,qn=1016,_l=1017,wl=1018,xa=1020,Eu=35902,Ru=35899,Cu=1021,Iu=1022,en=1023,Jr=1026,ba=1027,Ml=1028,Sl=1029,Pu=1030,Tl=1031;var Al=1033,Fo=33776,Oo=33777,Bo=33778,zo=33779,El=35840,Rl=35841,Cl=35842,Il=35843,Pl=36196,Ll=37492,Dl=37496,kl=37808,Ul=37809,Nl=37810,Fl=37811,Ol=37812,Bl=37813,zl=37814,Hl=37815,Vl=37816,Gl=37817,Wl=37818,ql=37819,Xl=37820,jl=37821,Yl=36492,Kl=36494,$l=36495,Jl=36283,Zl=36284,Ql=36285,eh=36286;var ar=2300,or=2301,Fc=2302,ou=2400,cu=2401,lu=2402,c0=2500;var Lu=0,Ho=1,va=2,l0=3200,h0=3201;var th=0,f0=1,_s="",Ut="srgb",yi="srgb-linear",ro="linear",Nt="srgb";var nr=7680;var hu=519,u0=512,d0=513,p0=514,Du=515,m0=516,g0=517,x0=518,b0=519,zc=35044,Xn=35048;var ku="300 es",wn=2e3,ao=2001;var fs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}},Ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jp=1234567,to=Math.PI/180,cr=180/Math.PI;function Mn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ri[r&255]+Ri[r>>8&255]+Ri[r>>16&255]+Ri[r>>24&255]+"-"+Ri[e&255]+Ri[e>>8&255]+"-"+Ri[e>>16&15|64]+Ri[e>>24&255]+"-"+Ri[t&63|128]+Ri[t>>8&255]+"-"+Ri[t>>16&255]+Ri[t>>24&255]+Ri[i&255]+Ri[i>>8&255]+Ri[i>>16&255]+Ri[i>>24&255]).toLowerCase()}function ut(r,e,t){return Math.max(e,Math.min(t,r))}function Uu(r,e){return(r%e+e)%e}function Qg(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function ex(r,e,t){return r!==e?(t-r)/(e-r):0}function io(r,e,t){return(1-t)*r+t*e}function tx(r,e,t,i){return io(r,e,1-Math.exp(-t*i))}function ix(r,e=1){return e-Math.abs(Uu(r,e*2)-e)}function nx(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function sx(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function rx(r,e){return r+Math.floor(Math.random()*(e-r+1))}function ax(r,e){return r+Math.random()*(e-r)}function ox(r){return r*(.5-Math.random())}function cx(r){r!==void 0&&(jp=r);let e=jp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lx(r){return r*to}function hx(r){return r*cr}function fx(r){return(r&r-1)===0&&r!==0}function ux(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function dx(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function px(r,e,t,i,n){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),h=a((e+i)/2),f=s((e-i)/2),u=a((e-i)/2),d=s((i-e)/2),p=a((i-e)/2);switch(n){case"XYX":r.set(o*h,c*f,c*u,o*l);break;case"YZY":r.set(c*u,o*h,c*f,o*l);break;case"ZXZ":r.set(c*f,c*u,o*h,o*l);break;case"XZX":r.set(o*h,c*p,c*d,o*l);break;case"YXY":r.set(c*d,o*h,c*p,o*l);break;case"ZYZ":r.set(c*p,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function _n(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function kt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Nu={DEG2RAD:to,RAD2DEG:cr,generateUUID:Mn,clamp:ut,euclideanModulo:Uu,mapLinear:Qg,inverseLerp:ex,lerp:io,damp:tx,pingpong:ix,smoothstep:nx,smootherstep:sx,randInt:rx,randFloat:ax,randFloatSpread:ox,seededRandom:cx,degToRad:lx,radToDeg:hx,isPowerOfTwo:fx,ceilPowerOfTwo:ux,floorPowerOfTwo:dx,setQuaternionFromProperEuler:px,normalize:kt,denormalize:_n},Pe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_i=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],f=i[n+3],u=s[a+0],d=s[a+1],p=s[a+2],g=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=g;return}if(f!==g||c!==u||l!==d||h!==p){let x=1-o,m=c*u+l*d+h*p+f*g,b=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let M=Math.sqrt(v),S=Math.atan2(M,m*b);x=Math.sin(x*S)/M,o=Math.sin(o*S)/M}let y=o*b;if(c=c*x+u*y,l=l*x+d*y,h=h*x+p*y,f=f*x+g*y,x===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],f=s[a],u=s[a+1],d=s[a+2],p=s[a+3];return e[t]=o*p+h*f+c*d-l*u,e[t+1]=c*p+h*u+l*f-o*d,e[t+2]=l*p+h*d+o*u-c*f,e[t+3]=h*p-o*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),f=o(s/2),u=c(i/2),d=c(n/2),p=c(s/2);switch(a){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(a-n)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(s+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(s-l)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-n)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+n*l-s*c,this._y=n*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*n+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=n*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),h=2*(o*t-s*n),f=2*(s*i-a*t);return this.x=t+c*l+a*f-o*h,this.y=i+c*h+o*l-s*f,this.z=n+c*f+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-s*o,this.y=s*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return If.copy(this).projectOnVector(e),this.sub(If)}reflect(e){return this.sub(If.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},If=new k,Yp=new _i,ct=class r{constructor(e,t,i,n,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,c,l)}set(e,t,i,n,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],g=n[0],x=n[3],m=n[6],b=n[1],v=n[4],y=n[7],M=n[2],S=n[5],T=n[8];return s[0]=a*g+o*b+c*M,s[3]=a*x+o*v+c*S,s[6]=a*m+o*y+c*T,s[1]=l*g+h*b+f*M,s[4]=l*x+h*v+f*S,s[7]=l*m+h*y+f*T,s[2]=u*g+d*b+p*M,s[5]=u*x+d*v+p*S,s[8]=u*m+d*y+p*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*s*h+i*o*c+n*s*l-n*a*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*s,d=l*s-a*c,p=t*f+i*u+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=f*g,e[1]=(n*l-h*i)*g,e[2]=(o*i-n*a)*g,e[3]=u*g,e[4]=(h*t-n*c)*g,e[5]=(n*s-o*t)*g,e[6]=d*g,e[7]=(i*c-l*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pf.makeScale(e,t)),this}rotate(e){return this.premultiply(Pf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pf=new ct;function Fu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Zr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function v0(){let r=Zr("canvas");return r.style.display="block",r}var Kp={};function Qr(r){r in Kp||(Kp[r]=!0,console.warn(r))}function y0(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var $p=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jp=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mx(){let r={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Nt&&(n.r=hs(n.r),n.g=hs(n.g),n.b=hs(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(n.r=Kr(n.r),n.g=Kr(n.g),n.b=Kr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_s?ro:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[yi]:{primaries:e,whitePoint:i,transfer:ro,toXYZ:$p,fromXYZ:Jp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:$p,fromXYZ:Jp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),r}var yt=mx();function hs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Kr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ur,Hc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ur===void 0&&(Ur=Zr("canvas")),Ur.width=e.width,Ur.height=e.height;let n=Ur.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Ur}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=hs(s[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hs(t[i]/255)*255):t[i]=hs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gx=0,ea=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Lf(n[a].image)):s.push(Lf(n[a]))}else s=Lf(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Lf(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Hc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xx=0,Df=new k,ui=class r extends fs{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=Nn,n=Nn,s=vi,a=zi,o=en,c=Ti,l=r.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Mn(),this.name="",this.source=new ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Df).x}get height(){return this.source.getSize(Df).y}get depth(){return this.source.getSize(Df).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case $r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case $r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=Su;ui.DEFAULT_ANISOTROPY=1;var xt=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],g=c[2],x=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(p+x)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(d+1)/2,M=(m+1)/2,S=(h+u)/4,T=(f+g)/4,A=(p+x)/4;return v>y&&v>M?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=S/i,s=T/i):y>M?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=S/n,s=A/n):M<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(M),i=T/s,n=A/s),this.set(i,n,s,t),this}let b=Math.sqrt((x-p)*(x-p)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(x-p)/b,this.y=(f-g)/b,this.z=(u-h)/b,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vc=class extends fs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let n={width:e,height:t,depth:i.depth},s=new ui(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:vi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ea(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends Vc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oo=class extends ui{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bi,this.minFilter=bi,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gc=class extends ui{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bi,this.minFilter=bi,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bn):bn.fromBufferAttribute(s,a),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hc.copy(i.boundingBox)),hc.applyMatrix4(e.matrixWorld),this.union(hc)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xa),fc.subVectors(this.max,Xa),Nr.subVectors(e.a,Xa),Fr.subVectors(e.b,Xa),Or.subVectors(e.c,Xa),Rs.subVectors(Fr,Nr),Cs.subVectors(Or,Fr),Qs.subVectors(Nr,Or);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-Qs.z,Qs.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,Qs.z,0,-Qs.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-Qs.y,Qs.x,0];return!kf(t,Nr,Fr,Or,fc)||(t=[1,0,0,0,1,0,0,0,1],!kf(t,Nr,Fr,Or,fc))?!1:(uc.crossVectors(Rs,Cs),t=[uc.x,uc.y,uc.z],kf(t,Nr,Fr,Or,fc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new k,new k,new k,new k,new k,new k,new k,new k],bn=new k,hc=new Fi,Nr=new k,Fr=new k,Or=new k,Rs=new k,Cs=new k,Qs=new k,Xa=new k,fc=new k,uc=new k,er=new k;function kf(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){er.fromArray(r,s);let o=n.x*Math.abs(er.x)+n.y*Math.abs(er.y)+n.z*Math.abs(er.z),c=e.dot(er),l=t.dot(er),h=i.dot(er);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var bx=new Fi,ja=new k,Uf=new k,hi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bx.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);let t=ja.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ja,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(Uf)),this.expandByPoint(ja.copy(e.center).sub(Uf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rs=new k,Nf=new k,dc=new k,Is=new k,Ff=new k,pc=new k,Of=new k,lr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Nf.copy(e).add(t).multiplyScalar(.5),dc.copy(t).sub(e).normalize(),Is.copy(this.origin).sub(Nf);let s=e.distanceTo(t)*.5,a=-this.direction.dot(dc),o=Is.dot(this.direction),c=-Is.dot(dc),l=Is.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*c-o,u=a*o-c,p=s*h,f>=0)if(u>=-p)if(u<=p){let g=1/h;f*=g,u*=g,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-s,-c),s),d=u*(u+2*c)+l):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+u*(u+2*c)+l);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(Nf).addScaledVector(dc,u),d}intersectSphere(e,t){rs.subVectors(e.center,this.origin);let i=rs.dot(this.direction),n=rs.dot(rs)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,n=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,n=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,i,n,s){Ff.subVectors(t,e),pc.subVectors(i,e),Of.crossVectors(Ff,pc);let a=this.direction.dot(Of),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Is.subVectors(this.origin,e);let c=o*this.direction.dot(pc.crossVectors(Is,pc));if(c<0)return null;let l=o*this.direction.dot(Ff.cross(Is));if(l<0||c+l>a)return null;let h=-o*Is.dot(Of);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class r{constructor(e,t,i,n,s,a,o,c,l,h,f,u,d,p,g,x){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,c,l,h,f,u,d,p,g,x)}set(e,t,i,n,s,a,o,c,l,h,f,u,d,p,g,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Br.setFromMatrixColumn(e,0).length(),s=1/Br.setFromMatrixColumn(e,1).length(),a=1/Br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,g=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=u-g*l,t[9]=-o*c,t[2]=g-u*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,p=l*h,g=l*f;t[0]=u+g*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=g+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,p=l*h,g=l*f;t[0]=u-g*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,g=o*f;t[0]=c*h,t[4]=p*l-d,t[8]=u*l+g,t[1]=c*f,t[5]=g*l+u,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,p=o*c,g=o*l;t[0]=c*h,t[4]=g-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*f+p,t[10]=u-g*f}else if(e.order==="XZY"){let u=a*c,d=a*l,p=o*c,g=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+g,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=g*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vx,e,yx)}lookAt(e,t,i){let n=this.elements;return Zi.subVectors(e,t),Zi.lengthSq()===0&&(Zi.z=1),Zi.normalize(),Ps.crossVectors(i,Zi),Ps.lengthSq()===0&&(Math.abs(i.z)===1?Zi.x+=1e-4:Zi.z+=1e-4,Zi.normalize(),Ps.crossVectors(i,Zi)),Ps.normalize(),mc.crossVectors(Zi,Ps),n[0]=Ps.x,n[4]=mc.x,n[8]=Zi.x,n[1]=Ps.y,n[5]=mc.y,n[9]=Zi.y,n[2]=Ps.z,n[6]=mc.z,n[10]=Zi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],g=i[6],x=i[10],m=i[14],b=i[3],v=i[7],y=i[11],M=i[15],S=n[0],T=n[4],A=n[8],_=n[12],w=n[1],E=n[5],R=n[9],I=n[13],L=n[2],D=n[6],U=n[10],V=n[14],O=n[3],z=n[7],W=n[11],K=n[15];return s[0]=a*S+o*w+c*L+l*O,s[4]=a*T+o*E+c*D+l*z,s[8]=a*A+o*R+c*U+l*W,s[12]=a*_+o*I+c*V+l*K,s[1]=h*S+f*w+u*L+d*O,s[5]=h*T+f*E+u*D+d*z,s[9]=h*A+f*R+u*U+d*W,s[13]=h*_+f*I+u*V+d*K,s[2]=p*S+g*w+x*L+m*O,s[6]=p*T+g*E+x*D+m*z,s[10]=p*A+g*R+x*U+m*W,s[14]=p*_+g*I+x*V+m*K,s[3]=b*S+v*w+y*L+M*O,s[7]=b*T+v*E+y*D+M*z,s[11]=b*A+v*R+y*U+M*W,s[15]=b*_+v*I+y*V+M*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],g=e[7],x=e[11],m=e[15];return p*(+s*c*f-n*l*f-s*o*u+i*l*u+n*o*d-i*c*d)+g*(+t*c*d-t*l*u+s*a*u-n*a*d+n*l*h-s*c*h)+x*(+t*l*f-t*o*d-s*a*f+i*a*d+s*o*h-i*l*h)+m*(-n*o*h-t*c*f+t*o*u+n*a*f-i*a*u+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],g=e[13],x=e[14],m=e[15],b=f*x*l-g*u*l+g*c*d-o*x*d-f*c*m+o*u*m,v=p*u*l-h*x*l-p*c*d+a*x*d+h*c*m-a*u*m,y=h*g*l-p*f*l+p*o*d-a*g*d-h*o*m+a*f*m,M=p*f*c-h*g*c-p*o*u+a*g*u+h*o*x-a*f*x,S=t*b+i*v+n*y+s*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=b*T,e[1]=(g*u*s-f*x*s-g*n*d+i*x*d+f*n*m-i*u*m)*T,e[2]=(o*x*s-g*c*s+g*n*l-i*x*l-o*n*m+i*c*m)*T,e[3]=(f*c*s-o*u*s-f*n*l+i*u*l+o*n*d-i*c*d)*T,e[4]=v*T,e[5]=(h*x*s-p*u*s+p*n*d-t*x*d-h*n*m+t*u*m)*T,e[6]=(p*c*s-a*x*s-p*n*l+t*x*l+a*n*m-t*c*m)*T,e[7]=(a*u*s-h*c*s+h*n*l-t*u*l-a*n*d+t*c*d)*T,e[8]=y*T,e[9]=(p*f*s-h*g*s-p*i*d+t*g*d+h*i*m-t*f*m)*T,e[10]=(a*g*s-p*o*s+p*i*l-t*g*l-a*i*m+t*o*m)*T,e[11]=(h*o*s-a*f*s-h*i*l+t*f*l+a*i*d-t*o*d)*T,e[12]=M*T,e[13]=(h*g*n-p*f*n+p*i*u-t*g*u-h*i*x+t*f*x)*T,e[14]=(p*o*n-a*g*n-p*i*c+t*g*c+a*i*x-t*o*x)*T,e[15]=(a*f*n-h*o*n+h*i*c-t*f*c-a*i*u+t*o*u)*T,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,f=o+o,u=s*l,d=s*h,p=s*f,g=a*h,x=a*f,m=o*f,b=c*l,v=c*h,y=c*f,M=i.x,S=i.y,T=i.z;return n[0]=(1-(g+m))*M,n[1]=(d+y)*M,n[2]=(p-v)*M,n[3]=0,n[4]=(d-y)*S,n[5]=(1-(u+m))*S,n[6]=(x+b)*S,n[7]=0,n[8]=(p+v)*T,n[9]=(x-b)*T,n[10]=(1-(u+g))*T,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=Br.set(n[0],n[1],n[2]).length(),a=Br.set(n[4],n[5],n[6]).length(),o=Br.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],vn.copy(this);let l=1/s,h=1/a,f=1/o;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=f,vn.elements[9]*=f,vn.elements[10]*=f,t.setFromRotationMatrix(vn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=wn,c=!1){let l=this.elements,h=2*s/(t-e),f=2*s/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n),p,g;if(c)p=s/(a-s),g=a*s/(a-s);else if(o===wn)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===ao)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=wn,c=!1){let l=this.elements,h=2/(t-e),f=2/(i-n),u=-(t+e)/(t-e),d=-(i+n)/(i-n),p,g;if(c)p=1/(a-s),g=a/(a-s);else if(o===wn)p=-2/(a-s),g=-(a+s)/(a-s);else if(o===ao)p=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Br=new k,vn=new Ye,vx=new k(0,0,0),yx=new k(1,1,1),Ps=new k,mc=new k,Zi=new k,Zp=new Ye,Qp=new _i,hn=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],f=n[2],u=n[6],d=n[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qp.setFromEuler(this),this.setFromQuaternion(Qp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_x=0,em=new k,zr=new _i,as=new Ye,gc=new k,Ya=new k,wx=new k,Mx=new _i,tm=new k(1,0,0),im=new k(0,1,0),nm=new k(0,0,1),sm={type:"added"},Sx={type:"removed"},Hr={type:"childadded",child:null},Bf={type:"childremoved",child:null},_t=class r extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new k,t=new hn,i=new _i,n=new k(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ye},normalMatrix:{value:new ct}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(tm,e)}rotateY(e){return this.rotateOnAxis(im,e)}rotateZ(e){return this.rotateOnAxis(nm,e)}translateOnAxis(e,t){return em.copy(e).applyQuaternion(this.quaternion),this.position.add(em.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tm,e)}translateY(e){return this.translateOnAxis(im,e)}translateZ(e){return this.translateOnAxis(nm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?gc.copy(e):gc.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Ya,gc,this.up):as.lookAt(gc,Ya,this.up),this.quaternion.setFromRotationMatrix(as),n&&(as.extractRotation(n.matrixWorld),zr.setFromRotationMatrix(as),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sm),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sx),Bf.child=e,this.dispatchEvent(Bf),Bf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sm),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,e,wx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,Mx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};_t.DEFAULT_UP=new k(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new k,os=new k,zf=new k,cs=new k,Vr=new k,Gr=new k,rm=new k,Hf=new k,Vf=new k,Gf=new k,Wf=new xt,qf=new xt,Xf=new xt,ks=class r{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),yn.subVectors(e,t),n.cross(yn);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){yn.subVectors(n,t),os.subVectors(i,t),zf.subVectors(e,t);let a=yn.dot(yn),o=yn.dot(os),c=yn.dot(zf),l=os.dot(os),h=os.dot(zf),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,p=(a*h-o*c)*u;return s.set(1-d-p,p,d)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,i,n,s,a,o,c){return this.getBarycoord(e,t,i,n,cs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,cs.x),c.addScaledVector(a,cs.y),c.addScaledVector(o,cs.z),c)}static getInterpolatedAttribute(e,t,i,n,s,a){return Wf.setScalar(0),qf.setScalar(0),Xf.setScalar(0),Wf.fromBufferAttribute(e,t),qf.fromBufferAttribute(e,i),Xf.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Wf,s.x),a.addScaledVector(qf,s.y),a.addScaledVector(Xf,s.z),a}static isFrontFacing(e,t,i,n){return yn.subVectors(i,t),os.subVectors(e,t),yn.cross(os).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),os.subVectors(this.a,this.b),yn.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;Vr.subVectors(n,i),Gr.subVectors(s,i),Hf.subVectors(e,i);let c=Vr.dot(Hf),l=Gr.dot(Hf);if(c<=0&&l<=0)return t.copy(i);Vf.subVectors(e,n);let h=Vr.dot(Vf),f=Gr.dot(Vf);if(h>=0&&f<=h)return t.copy(n);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Vr,a);Gf.subVectors(e,s);let d=Vr.dot(Gf),p=Gr.dot(Gf);if(p>=0&&d<=p)return t.copy(s);let g=d*l-c*p;if(g<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(Gr,o);let x=h*p-d*f;if(x<=0&&f-h>=0&&d-p>=0)return rm.subVectors(s,n),o=(f-h)/(f-h+(d-p)),t.copy(n).addScaledVector(rm,o);let m=1/(x+g+u);return a=g*m,o=u*m,t.copy(i).addScaledVector(Vr,a).addScaledVector(Gr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},xc={h:0,s:0,l:0};function jf(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=yt.workingColorSpace){if(e=Uu(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=jf(a,s,e+1/3),this.g=jf(a,s,e),this.b=jf(a,s,e-1/3)}return yt.colorSpaceToWorking(this,n),this}setStyle(e,t=Ut){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=_0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=Kr(e.r),this.g=Kr(e.g),this.b=Kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return yt.workingToColorSpace(Ci.copy(this),e),Math.round(ut(Ci.r*255,0,255))*65536+Math.round(ut(Ci.g*255,0,255))*256+Math.round(ut(Ci.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Ci.copy(this),t);let i=Ci.r,n=Ci.g,s=Ci.b,a=Math.max(i,n,s),o=Math.min(i,n,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(n-s)/f+(n<s?6:0);break;case n:c=(s-i)/f+2;break;case s:c=(i-n)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Ci.copy(this),t),e.r=Ci.r,e.g=Ci.g,e.b=Ci.b,e}getStyle(e=Ut){yt.workingToColorSpace(Ci.copy(this),e);let t=Ci.r,i=Ci.g,n=Ci.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Ls),this.setHSL(Ls.h+e,Ls.s+t,Ls.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ls),e.getHSL(xc);let i=io(Ls.h,xc.h,t),n=io(Ls.s,xc.s,t),s=io(Ls.l,xc.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ci=new Re;Re.NAMES=_0;var Tx=0,Oi=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=sr,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(i.blending=this.blending),this.side!==Sn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oc&&(i.blendSrc=this.blendSrc),this.blendDst!==Bc&&(i.blendDst=this.blendDst),this.blendEquation!==Us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mt=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var li=new k,bc=new Pe,Ax=0,Ft=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ax++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zc,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bc.fromBufferAttribute(this,t),bc.applyMatrix3(e),this.setXY(t,bc.x,bc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyMatrix3(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=_n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),n=kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),n=kt(n,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zc&&(e.usage=this.usage),e}};var lo=class extends Ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ho=class extends Ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var dt=class extends Ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ex=0,cn=new Ye,Yf=new _t,Wr=new k,Qi=new Fi,Ka=new Fi,xi=new k,Ht=class r extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fu(e)?ho:lo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ct().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,i){return cn.makeTranslation(e,t,i),this.applyMatrix4(cn),this}scale(e,t,i){return cn.makeScale(e,t,i),this.applyMatrix4(cn),this}lookAt(e){return Yf.lookAt(e),Yf.updateMatrix(),this.applyMatrix4(Yf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Qi.setFromBufferAttribute(s),this.morphTargetsRelative?(xi.addVectors(this.boundingBox.min,Qi.min),this.boundingBox.expandByPoint(xi),xi.addVectors(this.boundingBox.max,Qi.max),this.boundingBox.expandByPoint(xi)):(this.boundingBox.expandByPoint(Qi.min),this.boundingBox.expandByPoint(Qi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(Qi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ka.setFromBufferAttribute(o),this.morphTargetsRelative?(xi.addVectors(Qi.min,Ka.min),Qi.expandByPoint(xi),xi.addVectors(Qi.max,Ka.max),Qi.expandByPoint(xi)):(Qi.expandByPoint(Ka.min),Qi.expandByPoint(Ka.max))}Qi.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)xi.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(xi));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)xi.fromBufferAttribute(o,l),c&&(Wr.fromBufferAttribute(e,l),xi.add(Wr)),n=Math.max(n,i.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<i.count;A++)o[A]=new k,c[A]=new k;let l=new k,h=new k,f=new k,u=new Pe,d=new Pe,p=new Pe,g=new k,x=new k;function m(A,_,w){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,_),f.fromBufferAttribute(i,w),u.fromBufferAttribute(s,A),d.fromBufferAttribute(s,_),p.fromBufferAttribute(s,w),h.sub(l),f.sub(l),d.sub(u),p.sub(u);let E=1/(d.x*p.y-p.x*d.y);isFinite(E)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(E),x.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(E),o[A].add(g),o[_].add(g),o[w].add(g),c[A].add(x),c[_].add(x),c[w].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,_=b.length;A<_;++A){let w=b[A],E=w.start,R=w.count;for(let I=E,L=E+R;I<L;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let v=new k,y=new k,M=new k,S=new k;function T(A){M.fromBufferAttribute(n,A),S.copy(M);let _=o[A];v.copy(_),v.sub(M.multiplyScalar(M.dot(_))).normalize(),y.crossVectors(S,_);let E=y.dot(c[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,E)}for(let A=0,_=b.length;A<_;++A){let w=b[A],E=w.start,R=w.count;for(let I=E,L=E+R;I<L;I+=3)T(e.getX(I+0)),T(e.getX(I+1)),T(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let n=new k,s=new k,a=new k,o=new k,c=new k,l=new k,h=new k,f=new k;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),g=e.getX(u+1),x=e.getX(u+2);n.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),h.subVectors(a,s),f.subVectors(n,s),h.cross(f),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),f.subVectors(n,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xi.fromBufferAttribute(e,t),xi.normalize(),e.setXYZ(t,xi.x,xi.y,xi.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let g=0,x=c.length;g<x;g++){o.isInterleavedBufferAttribute?d=c[g]*o.data.stride+o.offset:d=c[g]*h;for(let m=0;m<h;m++)u[p++]=l[d++]}return new Ft(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(n[c]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],f=s[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},am=new Ye,tr=new lr,vc=new hi,om=new k,yc=new k,_c=new k,wc=new k,Kf=new k,Mc=new k,cm=new k,Sc=new k,Je=class extends _t{constructor(e=new Ht,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Mc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],f=s[c];h!==0&&(Kf.fromBufferAttribute(f,e),a?Mc.addScaledVector(Kf,h):Mc.addScaledVector(Kf.sub(t),h))}t.add(Mc)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(s),tr.copy(e.ray).recast(e.near),!(vc.containsPoint(tr.origin)===!1&&(tr.intersectSphere(vc,om)===null||tr.origin.distanceToSquared(om)>(e.far-e.near)**2))&&(am.copy(s).invert(),tr.copy(e.ray).applyMatrix4(am),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let x=u[p],m=a[x.materialIndex],b=Math.max(x.start,d.start),v=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let y=b,M=v;y<M;y+=3){let S=o.getX(y),T=o.getX(y+1),A=o.getX(y+2);n=Tc(this,m,e,i,l,h,f,S,T,A),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=x.materialIndex,t.push(n))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let b=o.getX(x),v=o.getX(x+1),y=o.getX(x+2);n=Tc(this,a,e,i,l,h,f,b,v,y),n&&(n.faceIndex=Math.floor(x/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let x=u[p],m=a[x.materialIndex],b=Math.max(x.start,d.start),v=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let y=b,M=v;y<M;y+=3){let S=y,T=y+1,A=y+2;n=Tc(this,m,e,i,l,h,f,S,T,A),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=x.materialIndex,t.push(n))}}else{let p=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let b=x,v=x+1,y=x+2;n=Tc(this,a,e,i,l,h,f,b,v,y),n&&(n.faceIndex=Math.floor(x/3),t.push(n))}}}};function Rx(r,e,t,i,n,s,a,o){let c;if(e.side===Si?c=i.intersectTriangle(a,s,n,!0,o):c=i.intersectTriangle(n,s,a,e.side===Sn,o),c===null)return null;Sc.copy(o),Sc.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Sc);return l<t.near||l>t.far?null:{distance:l,point:Sc.clone(),object:r}}function Tc(r,e,t,i,n,s,a,o,c,l){r.getVertexPosition(o,yc),r.getVertexPosition(c,_c),r.getVertexPosition(l,wc);let h=Rx(r,e,t,i,yc,_c,wc,cm);if(h){let f=new k;ks.getBarycoord(cm,yc,_c,wc,f),n&&(h.uv=ks.getInterpolatedAttribute(n,o,c,l,f,new Pe)),s&&(h.uv1=ks.getInterpolatedAttribute(s,o,c,l,f,new Pe)),a&&(h.normal=ks.getInterpolatedAttribute(a,o,c,l,f,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new k,materialIndex:0};ks.getNormal(yc,_c,wc,u.normal),h.face=u,h.barycoord=f}return h}var Bi=class r extends Ht{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,s,4),p("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(f,2));function p(g,x,m,b,v,y,M,S,T,A,_){let w=y/T,E=M/A,R=y/2,I=M/2,L=S/2,D=T+1,U=A+1,V=0,O=0,z=new k;for(let W=0;W<U;W++){let K=W*E-I;for(let J=0;J<D;J++){let he=J*w-R;z[g]=he*b,z[x]=K*v,z[m]=L,l.push(z.x,z.y,z.z),z[g]=0,z[x]=0,z[m]=S>0?1:-1,h.push(z.x,z.y,z.z),f.push(J/T),f.push(1-W/A),V+=1}}for(let W=0;W<A;W++)for(let K=0;K<T;K++){let J=u+K+D*W,he=u+K+D*(W+1),fe=u+(K+1)+D*(W+1),ve=u+(K+1)+D*W;c.push(J,he,ve),c.push(he,fe,ve),O+=6}o.addGroup(d,O,_),d+=O,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _r(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Li(r){let e={};for(let t=0;t<r.length;t++){let i=_r(r[t]);for(let n in i)e[n]=i[n]}return e}function Cx(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Ou(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var w0={clone:_r,merge:Li},Ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ix,this.fragmentShader=Px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=Cx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},hr=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ds=new k,lm=new Pe,hm=new Pe,ni=class extends hr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,lm,hm),t.subVectors(hm,lm)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(to*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*n/c,t-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qr=-90,Xr=1,ta=class extends _t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ni(qr,Xr,e,t);n.layers=this.layers,this.add(n);let s=new ni(qr,Xr,e,t);s.layers=this.layers,this.add(s);let a=new ni(qr,Xr,e,t);a.layers=this.layers,this.add(a);let o=new ni(qr,Xr,e,t);o.layers=this.layers,this.add(o);let c=new ni(qr,Xr,e,t);c.layers=this.layers,this.add(c);let l=new ni(qr,Xr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===wn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ao)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,c),e.setRenderTarget(i,4,n),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},fo=class extends ui{constructor(e=[],t=br,i,n,s,a,o,c,l,h){super(e,t,i,n,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ia=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new fo(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Bi(5,5,5),s=new $t({name:"CubemapFromEquirect",uniforms:_r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Si,blending:vs});s.uniforms.tEquirect.value=t;let a=new Je(n,s),o=t.minFilter;return t.minFilter===zi&&(t.minFilter=vi),new ta(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},ht=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lx={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,i),m=this._getHandJoint(l,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lx)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},uo=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var sa=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ra=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zc,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ni=new k,aa=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ni.fromBufferAttribute(this,t),Ni.applyMatrix4(e),this.setXYZ(t,Ni.x,Ni.y,Ni.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ni.fromBufferAttribute(this,t),Ni.applyNormalMatrix(e),this.setXYZ(t,Ni.x,Ni.y,Ni.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ni.fromBufferAttribute(this,t),Ni.transformDirection(e),this.setXYZ(t,Ni.x,Ni.y,Ni.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=_n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_n(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),n=kt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),n=kt(n,this.array),s=kt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var fm=new k,um=new xt,dm=new xt,Dx=new k,pm=new Ye,Ac=new k,$f=new hi,mm=new Ye,Jf=new lr,po=class extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=au,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ac),this.boundingBox.expandByPoint(Ac)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ac),this.boundingSphere.expandByPoint(Ac)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$f.copy(this.boundingSphere),$f.applyMatrix4(n),e.ray.intersectsSphere($f)!==!1&&(mm.copy(n).invert(),Jf.copy(e.ray).applyMatrix4(mm),!(this.boundingBox!==null&&Jf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===au?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===o0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;um.fromBufferAttribute(n.attributes.skinIndex,e),dm.fromBufferAttribute(n.attributes.skinWeight,e),fm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=dm.getComponent(s);if(a!==0){let o=um.getComponent(s);pm.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Dx.copy(fm).applyMatrix4(pm),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},oa=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},mo=class extends ui{constructor(e=null,t=1,i=1,n,s,a,o,c,l=bi,h=bi,f,u){super(null,a,o,c,l,h,n,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gm=new Ye,kx=new Ye,go=class r{constructor(e=[],t=[]){this.uuid=Mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ye;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:kx;gm.multiplyMatrices(o,t[s]),gm.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new mo(t,e,e,en,un);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let s=e.bones[i],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new oa),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,s=t.length;n<s;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},wi=class extends Ft{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},jr=new Ye,xm=new Ye,Ec=[],bm=new Fi,Ux=new Ye,$a=new Je,Ja=new hi,Mi=class extends Je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Ux)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,jr),bm.copy(e.boundingBox).applyMatrix4(jr),this.boundingBox.union(bm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,jr),Ja.copy(e.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(Ja)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if($a.geometry=this.geometry,$a.material=this.material,$a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ja.copy(this.boundingSphere),Ja.applyMatrix4(i),e.ray.intersectsSphere(Ja)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,jr),xm.multiplyMatrices(i,jr),$a.matrixWorld=xm,$a.raycast(e,Ec);for(let a=0,o=Ec.length;a<o;a++){let c=Ec[a];c.instanceId=s,c.object=this,t.push(c)}Ec.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new mo(new Float32Array(n*this.count),n,this.count,Ml,un));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zf=new k,Nx=new k,Fx=new ct,ln=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Zf.subVectors(i,t).cross(Nx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Zf),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Fx.getNormalMatrix(e),n=this.coplanarPoint(Zf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new hi,Ox=new Pe(.5,.5),Rc=new k,Ns=class{constructor(e=new ln,t=new ln,i=new ln,n=new ln,s=new ln,a=new ln){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=wn,i=!1){let n=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],f=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],b=s[12],v=s[13],y=s[14],M=s[15];if(n[0].setComponents(l-a,d-h,m-p,M-b).normalize(),n[1].setComponents(l+a,d+h,m+p,M+b).normalize(),n[2].setComponents(l+o,d+f,m+g,M+v).normalize(),n[3].setComponents(l-o,d-f,m-g,M-v).normalize(),i)n[4].setComponents(c,u,x,y).normalize(),n[5].setComponents(l-c,d-u,m-x,M-y).normalize();else if(n[4].setComponents(l-c,d-u,m-x,M-y).normalize(),t===wn)n[5].setComponents(l+c,d+u,m+x,M+y).normalize();else if(t===ao)n[5].setComponents(c,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=Ox.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Rc.x=n.normal.x>0?e.max.x:e.min.x,Rc.y=n.normal.y>0?e.max.y:e.min.y,Rc.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fs=class extends Oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wc=new k,qc=new k,vm=new Ye,Za=new lr,Cc=new hi,Qf=new k,ym=new k,fr=class extends _t{constructor(e=new Ht,t=new Fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)Wc.fromBufferAttribute(t,n-1),qc.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Wc.distanceTo(qc);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cc.copy(i.boundingSphere),Cc.applyMatrix4(n),Cc.radius+=s,e.ray.intersectsSphere(Cc)===!1)return;vm.copy(n).invert(),Za.copy(e.ray).applyMatrix4(vm);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,x=p-1;g<x;g+=l){let m=h.getX(g),b=h.getX(g+1),v=Ic(this,e,Za,c,m,b,g);v&&t.push(v)}if(this.isLineLoop){let g=h.getX(p-1),x=h.getX(d),m=Ic(this,e,Za,c,g,x,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,x=p-1;g<x;g+=l){let m=Ic(this,e,Za,c,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){let g=Ic(this,e,Za,c,p-1,d,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ic(r,e,t,i,n,s,a){let o=r.geometry.attributes.position;if(Wc.fromBufferAttribute(o,n),qc.fromBufferAttribute(o,s),t.distanceSqToSegment(Wc,qc,Qf,ym)>i)return;Qf.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Qf);if(!(l<e.near||l>e.far))return{distance:l,point:ym.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var _m=new k,wm=new k,ur=class extends fr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)_m.fromBufferAttribute(t,n),wm.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+_m.distanceTo(wm);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},xo=class extends fr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ca=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mm=new Ye,fu=new lr,Pc=new hi,Lc=new k,bo=class extends _t{constructor(e=new Ht,t=new ca){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pc.copy(i.boundingSphere),Pc.applyMatrix4(n),Pc.radius+=s,e.ray.intersectsSphere(Pc)===!1)return;Mm.copy(n).invert(),fu.copy(e.ray).applyMatrix4(Mm);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=u,g=d;p<g;p++){let x=l.getX(p);Lc.fromBufferAttribute(f,x),Sm(Lc,x,c,n,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,g=d;p<g;p++)Lc.fromBufferAttribute(f,p),Sm(Lc,p,c,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Sm(r,e,t,i,n,s,a){let o=fu.distanceSqToPoint(r);if(o<t){let c=new k;fu.closestPointToPoint(r,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var vo=class extends ui{constructor(e,t,i,n,s,a,o,c,l){super(e,t,i,n,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},dr=class extends ui{constructor(e,t,i=Wn,n,s,a,o=bi,c=bi,l,h=Jr,f=1){if(h!==Jr&&h!==ba)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,n,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yo=class extends ui{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},la=class r extends Ht{constructor(e=1,t=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,p=i*2+s,g=n+1,x=new k,m=new k;for(let b=0;b<=p;b++){let v=0,y=0,M=0,S=0;if(b<=i){let _=b/i,w=_*Math.PI/2;y=-h-e*Math.cos(w),M=e*Math.sin(w),S=-e*Math.cos(w),v=_*f}else if(b<=i+s){let _=(b-i)/s;y=-h+_*t,M=e,S=0,v=f+_*u}else{let _=(b-i-s)/i,w=_*Math.PI/2;y=h+e*Math.sin(w),M=e*Math.cos(w),S=e*Math.sin(w),v=f+u+_*f}let T=Math.max(0,Math.min(1,v/d)),A=0;b===0?A=.5/n:b===p&&(A=-.5/n);for(let _=0;_<=n;_++){let w=_/n,E=w*Math.PI*2,R=Math.sin(E),I=Math.cos(E);m.x=-M*I,m.y=y,m.z=M*R,o.push(m.x,m.y,m.z),x.set(-M*I,S,M*R),x.normalize(),c.push(x.x,x.y,x.z),l.push(w+A,T)}if(b>0){let _=(b-1)*g;for(let w=0;w<n;w++){let E=_+w,R=_+w+1,I=b*g+w,L=b*g+w+1;a.push(E,R,I),a.push(R,L,I)}}}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ha=class r extends Ht{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new k,h=new Pe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*n;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Xc=class r extends Ht{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];o(n),l(i),h(),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(s.slice(),3)),this.setAttribute("uv",new dt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let v=new k,y=new k,M=new k;for(let S=0;S<t.length;S+=3)d(t[S+0],v),d(t[S+1],y),d(t[S+2],M),c(v,y,M,b)}function c(b,v,y,M){let S=M+1,T=[];for(let A=0;A<=S;A++){T[A]=[];let _=b.clone().lerp(y,A/S),w=v.clone().lerp(y,A/S),E=S-A;for(let R=0;R<=E;R++)R===0&&A===S?T[A][R]=_:T[A][R]=_.clone().lerp(w,R/E)}for(let A=0;A<S;A++)for(let _=0;_<2*(S-A)-1;_++){let w=Math.floor(_/2);_%2===0?(u(T[A][w+1]),u(T[A+1][w]),u(T[A][w])):(u(T[A][w+1]),u(T[A+1][w+1]),u(T[A+1][w]))}}function l(b){let v=new k;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(b),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function h(){let b=new k;for(let v=0;v<s.length;v+=3){b.x=s[v+0],b.y=s[v+1],b.z=s[v+2];let y=x(b)/2/Math.PI+.5,M=m(b)/Math.PI+.5;a.push(y,1-M)}p(),f()}function f(){for(let b=0;b<a.length;b+=6){let v=a[b+0],y=a[b+2],M=a[b+4],S=Math.max(v,y,M),T=Math.min(v,y,M);S>.9&&T<.1&&(v<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),M<.2&&(a[b+4]+=1))}}function u(b){s.push(b.x,b.y,b.z)}function d(b,v){let y=b*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function p(){let b=new k,v=new k,y=new k,M=new k,S=new Pe,T=new Pe,A=new Pe;for(let _=0,w=0;_<s.length;_+=9,w+=6){b.set(s[_+0],s[_+1],s[_+2]),v.set(s[_+3],s[_+4],s[_+5]),y.set(s[_+6],s[_+7],s[_+8]),S.set(a[w+0],a[w+1]),T.set(a[w+2],a[w+3]),A.set(a[w+4],a[w+5]),M.copy(b).add(v).add(y).divideScalar(3);let E=x(M);g(S,w+0,b,E),g(T,w+2,v,E),g(A,w+4,y,E)}}function g(b,v,y,M){M<0&&b.x===1&&(a[v]=b.x-1),y.x===0&&y.z===0&&(a[v]=M/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}};var fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,c=s-1,l;for(;o<=c;)if(n=Math.floor(o+(c-o)/2),l=i[n]-a,l<0)o=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===a)return n/(s-1);let h=i[n],u=i[n+1]-h,d=(a-h)/u;return(n+d)/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),c=t||(a.isVector2?new Pe:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,n=[],s=[],a=[],o=new k,c=new Ye;for(let d=0;d<=e;d++){let p=d/e;n[d]=this.getTangentAt(p,new k)}s[0]=new k,a[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),f=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ut(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(n[d],s[d])}if(t===!0){let d=Math.acos(ut(s[0].dot(s[e]),-1,1));d/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(n[p],d*p)),a[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_o=class extends fn{constructor(e=0,t=0,i=1,n=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Pe){let i=t,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(a?s=0:s=n),this.aClockwise===!0&&!a&&(s===n?s=-n:s=s-n);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jc=class extends _o{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bu(){let r=0,e=0,t=0,i=0;function n(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){n(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,f){let u=(a-s)/l-(o-s)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,d*=h,n(a,o,u,d)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+i*o}}}var Dc=new k,eu=new Bu,tu=new Bu,iu=new Bu,Os=class extends fn{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new k){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=n[(o-1)%s]:(Dc.subVectors(n[0],n[1]).add(n[0]),l=Dc);let f=n[o%s],u=n[(o+1)%s];if(this.closed||o+2<s?h=n[(o+2)%s]:(Dc.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Dc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),x<1e-4&&(x=g),eu.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,g,x),tu.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,g,x),iu.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,g,x)}else this.curveType==="catmullrom"&&(eu.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),tu.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),iu.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return i.set(eu.calc(c),tu.calc(c),iu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new k().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tm(r,e,t,i,n){let s=(i-e)*.5,a=(n-t)*.5,o=r*r,c=r*o;return(2*t-2*i+s+a)*c+(-3*t+3*i-2*s-a)*o+s*r+t}function Bx(r,e){let t=1-r;return t*t*e}function zx(r,e){return 2*(1-r)*r*e}function Hx(r,e){return r*r*e}function no(r,e,t,i){return Bx(r,e)+zx(r,t)+Hx(r,i)}function Vx(r,e){let t=1-r;return t*t*t*e}function Gx(r,e){let t=1-r;return 3*t*t*r*e}function Wx(r,e){return 3*(1-r)*r*r*e}function qx(r,e){return r*r*r*e}function so(r,e,t,i,n){return Vx(r,e)+Gx(r,t)+Wx(r,i)+qx(r,n)}var Yc=class extends fn{constructor(e=new Pe,t=new Pe,i=new Pe,n=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new Pe){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(so(e,n.x,s.x,a.x,o.x),so(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kc=class extends fn{constructor(e=new k,t=new k,i=new k,n=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new k){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(so(e,n.x,s.x,a.x,o.x),so(e,n.y,s.y,a.y,o.y),so(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$c=class extends fn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jc=class extends fn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zc=class extends fn{constructor(e=new Pe,t=new Pe,i=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Pe){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(no(e,n.x,s.x,a.x),no(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends fn{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(no(e,n.x,s.x,a.x),no(e,n.y,s.y,a.y),no(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qc=class extends fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,c=n[a===0?a:a-1],l=n[a],h=n[a>n.length-2?n.length-1:a+1],f=n[a>n.length-3?n.length-1:a+2];return i.set(Tm(o,c.x,l.x,h.x,f.x),Tm(o,c.y,l.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new Pe().fromArray(n))}return this}},Xx=Object.freeze({__proto__:null,ArcCurve:jc,CatmullRomCurve3:Os,CubicBezierCurve:Yc,CubicBezierCurve3:Kc,EllipseCurve:_o,LineCurve:$c,LineCurve3:Jc,QuadraticBezierCurve:Zc,QuadraticBezierCurve3:wo,SplineCurve:Qc});function jx(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=M0(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(i&&(s=Zx(r,e,s,t)),r.length>80*t){o=1/0,c=1/0;let h=-1/0,f=-1/0;for(let u=t;u<n;u+=t){let d=r[u],p=r[u+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>f&&(f=p)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return Mo(s,a,t,o,c,l,0),a}function M0(r,e,t,i,n){let s;if(n===lb(r,e,t,i)>0)for(let a=e;a<t;a+=i)s=Am(a/i|0,r[a],r[a+1],s);else for(let a=t-i;a>=e;a-=i)s=Am(a/i|0,r[a],r[a+1],s);return s&&fa(s,s.next)&&(To(s),s=s.next),s}function pr(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(fa(t,t.next)||ti(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Mo(r,e,t,i,n,s,a){if(!r)return;!a&&s&&nb(r,i,n,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?Kx(r,i,n,s):Yx(r)){e.push(c.i,r.i,l.i),To(r),r=l.next,o=l.next;continue}if(r=l,r===o){a?a===1?(r=$x(pr(r),e),Mo(r,e,t,i,n,s,2)):a===2&&Jx(r,e,t,i,n,s):Mo(pr(r),e,t,i,n,s,1);break}}}function Yx(r){let e=r.prev,t=r,i=r.next;if(ti(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(n,s,a),f=Math.min(o,c,l),u=Math.max(n,s,a),d=Math.max(o,c,l),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&eo(n,o,s,c,a,l,p.x,p.y)&&ti(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Kx(r,e,t,i){let n=r.prev,s=r,a=r.next;if(ti(n,s,a)>=0)return!1;let o=n.x,c=s.x,l=a.x,h=n.y,f=s.y,u=a.y,d=Math.min(o,c,l),p=Math.min(h,f,u),g=Math.max(o,c,l),x=Math.max(h,f,u),m=uu(d,p,e,t,i),b=uu(g,x,e,t,i),v=r.prevZ,y=r.nextZ;for(;v&&v.z>=m&&y&&y.z<=b;){if(v.x>=d&&v.x<=g&&v.y>=p&&v.y<=x&&v!==n&&v!==a&&eo(o,h,c,f,l,u,v.x,v.y)&&ti(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=g&&y.y>=p&&y.y<=x&&y!==n&&y!==a&&eo(o,h,c,f,l,u,y.x,y.y)&&ti(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=g&&v.y>=p&&v.y<=x&&v!==n&&v!==a&&eo(o,h,c,f,l,u,v.x,v.y)&&ti(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=x&&y!==n&&y!==a&&eo(o,h,c,f,l,u,y.x,y.y)&&ti(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $x(r,e){let t=r;do{let i=t.prev,n=t.next.next;!fa(i,n)&&T0(i,t,t.next,n)&&So(i,n)&&So(n,i)&&(e.push(i.i,t.i,n.i),To(t),To(t.next),t=r=n),t=t.next}while(t!==r);return pr(t)}function Jx(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ab(a,o)){let c=A0(a,o);a=pr(a,a.next),c=pr(c,c.next),Mo(a,e,t,i,n,s,0),Mo(c,e,t,i,n,s,0);return}o=o.next}a=a.next}while(a!==r)}function Zx(r,e,t,i){let n=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,c=s<a-1?e[s+1]*i:r.length,l=M0(r,o,c,i,!1);l===l.next&&(l.steiner=!0),n.push(rb(l))}n.sort(Qx);for(let s=0;s<n.length;s++)t=eb(n[s],t);return t}function Qx(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=i-n}return t}function eb(r,e){let t=tb(r,e);if(!t)return e;let i=A0(t,r);return pr(i,i.next),pr(t,t.next)}function tb(r,e){let t=e,i=r.x,n=r.y,s=-1/0,a;if(fa(r,t))return t;do{if(fa(r,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let f=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&S0(n<l?i:s,n,c,l,n<l?s:i,n,t.x,t.y)){let f=Math.abs(n-t.y)/(i-t.x);So(t,r)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&ib(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function ib(r,e){return ti(r.prev,r,e.prev)<0&&ti(e.next,r,r.next)<0}function nb(r,e,t,i){let n=r;do n.z===0&&(n.z=uu(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,sb(n)}function sb(r){let e,t=1;do{let i=r,n;r=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,c--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;i=a}s.nextZ=null,t*=2}while(e>1);return r}function uu(r,e,t,i,n){return r=(r-t)*n|0,e=(e-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function rb(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function S0(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function eo(r,e,t,i,n,s,a,o){return!(r===a&&e===o)&&S0(r,e,t,i,n,s,a,o)}function ab(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!ob(r,e)&&(So(r,e)&&So(e,r)&&cb(r,e)&&(ti(r.prev,r,e.prev)||ti(r,e.prev,e))||fa(r,e)&&ti(r.prev,r,r.next)>0&&ti(e.prev,e,e.next)>0)}function ti(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function fa(r,e){return r.x===e.x&&r.y===e.y}function T0(r,e,t,i){let n=Uc(ti(r,e,t)),s=Uc(ti(r,e,i)),a=Uc(ti(t,i,r)),o=Uc(ti(t,i,e));return!!(n!==s&&a!==o||n===0&&kc(r,t,e)||s===0&&kc(r,i,e)||a===0&&kc(t,r,i)||o===0&&kc(t,e,i))}function kc(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Uc(r){return r>0?1:r<0?-1:0}function ob(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&T0(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function So(r,e){return ti(r.prev,r,r.next)<0?ti(r,e,r.next)>=0&&ti(r,r.prev,e)>=0:ti(r,e,r.prev)<0||ti(r,r.next,e)<0}function cb(r,e){let t=r,i=!1,n=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&n<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function A0(r,e){let t=du(r.i,r.x,r.y),i=du(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Am(r,e,t,i){let n=du(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function To(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function du(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lb(r,e,t,i){let n=0;for(let s=e,a=t-i;s<t;s+=i)n+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return n}var pu=class{static triangulate(e,t,i=2){return jx(e,t,i)}},Ao=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];Em(e),Rm(i,e);let a=e.length;t.forEach(Em);for(let c=0;c<t.length;c++)n.push(a),a+=t[c].length,Rm(i,t[c]);let o=pu.triangulate(i,n);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Em(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Rm(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var mr=class r extends Xc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var Tt=class r extends Ht{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,f=e/o,u=t/c,d=[],p=[],g=[],x=[];for(let m=0;m<h;m++){let b=m*u-a;for(let v=0;v<l;v++){let y=v*f-s;p.push(y,-b,0),g.push(0,0,1),x.push(v/o),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<o;b++){let v=b+l*m,y=b+l*(m+1),M=b+1+l*(m+1),S=b+1+l*m;d.push(v,y,S),d.push(y,M,S)}this.setIndex(d),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var us=class r extends Ht{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new k,u=new k,d=[],p=[],g=[],x=[];for(let m=0;m<=i;m++){let b=[],v=m/i,y=0;m===0&&a===0?y=.5/t:m===i&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let S=M/t;f.x=-e*Math.cos(n+S*s)*Math.sin(a+v*o),f.y=e*Math.cos(a+v*o),f.z=e*Math.sin(n+S*s)*Math.sin(a+v*o),p.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),x.push(S+y,1-v),b.push(l++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){let v=h[m][b+1],y=h[m][b],M=h[m+1][b],S=h[m+1][b+1];(m!==0||a>0)&&d.push(v,y,S),(m!==i-1||c<Math.PI)&&d.push(y,M,S)}this.setIndex(d),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Eo=class r extends Ht{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],c=[],l=[],h=new k,f=new k,u=new k;for(let d=0;d<=i;d++)for(let p=0;p<=n;p++){let g=p/n*s,x=d/i*Math.PI*2;f.x=(e+t*Math.cos(x))*Math.cos(g),f.y=(e+t*Math.cos(x))*Math.sin(g),f.z=t*Math.sin(x),o.push(f.x,f.y,f.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(p/n),l.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=n;p++){let g=(n+1)*d+p-1,x=(n+1)*(d-1)+p-1,m=(n+1)*(d-1)+p,b=(n+1)*d+p;a.push(g,x,b),a.push(x,m,b)}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ro=class r extends Ht{constructor(e=new wo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,c=new k,l=new Pe,h=new k,f=[],u=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(d,2));function g(){for(let v=0;v<t;v++)x(v);x(s===!1?t:0),b(),m()}function x(v){h=e.getPointAt(v/t,h);let y=a.normals[v],M=a.binormals[v];for(let S=0;S<=n;S++){let T=S/n*Math.PI*2,A=Math.sin(T),_=-Math.cos(T);c.x=_*y.x+A*M.x,c.y=_*y.y+A*M.y,c.z=_*y.z+A*M.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,f.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=t;v++)for(let y=1;y<=n;y++){let M=(n+1)*(v-1)+(y-1),S=(n+1)*v+(y-1),T=(n+1)*v+y,A=(n+1)*(v-1)+y;p.push(M,S,A),p.push(S,T,A)}}function b(){for(let v=0;v<=t;v++)for(let y=0;y<=n;y++)l.x=v/t,l.y=y/n,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Xx[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var At=class extends Oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pi=class extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Vt=class extends Oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},el=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tl=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nc(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function hb(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function fb(r){function e(n,s){return r[n]-r[s]}let t=r.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function Cm(r,e,t){let i=r.length,n=new r.constructor(i);for(let s=0,a=0;a!==i;++s){let o=t[s]*e;for(let c=0;c!==e;++c)n[a++]=r[o+c]}return n}function E0(r,e,t,i){let n=1,s=r[0];for(;s!==void 0&&s[i]===void 0;)s=r[n++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[n++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[n++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=r[n++];while(s!==void 0)}var ds=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},il=class extends ds{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case cu:s=e,o=2*t-i;break;case lu:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case cu:a=e,c=2*i-t;break;case lu:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(n-t),g=p*p,x=g*p,m=-u*x+2*u*g-u*p,b=(1+u)*x+(-1.5-2*u)*g+(-.5+u)*p+1,v=(-1-d)*x+(1.5+d)*g+.5*p,y=d*x-d*g;for(let M=0;M!==o;++M)s[M]=m*a[h+M]+b*a[l+M]+v*a[c+M]+y*a[f+M];return s}},nl=class extends ds{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(n-t),f=1-h;for(let u=0;u!==o;++u)s[u]=a[l+u]*f+a[c+u]*h;return s}},sl=class extends ds{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Wi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nc(t,this.TimeBufferType),this.values=Nc(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Nc(e.times,Array),values:Nc(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new il(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ar:t=this.InterpolantFactoryMethodDiscrete;break;case or:t=this.InterpolantFactoryMethodLinear;break;case Fc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return or;case this.InterpolantFactoryMethodSmooth:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&hb(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Fc,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(n)c=!0;else{let f=o*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let g=t[f+p];if(g!==t[u+p]||g!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Wi.prototype.ValueTypeName="";Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=or;var ps=class extends Wi{constructor(e,t,i){super(e,t,i)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ar;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Wi{constructor(e,t,i,n){super(e,t,i,n)}};Co.prototype.ValueTypeName="color";var On=class extends Wi{constructor(e,t,i,n){super(e,t,i,n)}};On.prototype.ValueTypeName="number";var rl=class extends ds{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t),l=e*o;for(let h=l+o;l!==h;l+=4)_i.slerpFlat(s,0,a,l-o,a,l,c);return s}},Bn=class extends Wi{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};Bn.prototype.ValueTypeName="quaternion";Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Wi{constructor(e,t,i){super(e,t,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ar;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var zn=class extends Wi{constructor(e,t,i,n){super(e,t,i,n)}};zn.prototype.ValueTypeName="vector";var Io=class{constructor(e="",t=-1,i=[],n=c0){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=Mn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(db(i[a]).scale(n));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=i.length;s!==a;++s)t.push(Wi.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=fb(c);c=Cm(c,1,h),l=Cm(l,1,h),!n&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new On(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let f=h[1],u=n[f];u||(n[f]=u=[]),u.push(l)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(f,u,d,p,g){if(d.length!==0){let x=[],m=[];E0(d,x,m,p),x.length!==0&&g.push(new f(u,x,m))}},n=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let f=0;f<l.length;f++){let u=l[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let g=0;g<u[p].morphTargets.length;g++)d[u[p].morphTargets[g]]=-1;for(let g in d){let x=[],m=[];for(let b=0;b!==u[p].morphTargets.length;++b){let v=u[p];x.push(v.time),m.push(v.morphTarget===g?1:0)}n.push(new On(".morphTargetInfluence["+g+"]",x,m))}c=d.length*a}else{let d=".bones["+t[f].name+"]";i(zn,d+".position",u,"pos",n),i(Bn,d+".quaternion",u,"rot",n),i(zn,d+".scale",u,"scl",n)}}return n.length===0?null:new this(s,c,n,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ub(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return On;case"vector":case"vector2":case"vector3":case"vector4":return zn;case"color":return Co;case"quaternion":return Bn;case"bool":case"boolean":return ps;case"string":return ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function db(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ub(r.type);if(r.times===void 0){let t=[],i=[];E0(r.keys,t,i,"value"),r.times=t,r.values=i}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Fn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},al=class{constructor(e,t,i){let n=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},R0=new al,Hn=class{constructor(e){this.manager=e!==void 0?e:R0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls={},mu=class extends Error{constructor(e,t){super(e),this.response=t}},ua=class extends Hn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Fn.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(ls[e]!==void 0){ls[e].push({onLoad:t,onProgress:i,onError:n});return}ls[e]=[],ls[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ls[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,g=0,x=new ReadableStream({start(m){b();function b(){f.read().then(({done:v,value:y})=>{if(v)m.close();else{g+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:d});for(let S=0,T=h.length;S<T;S++){let A=h[S];A.onProgress&&A.onProgress(M)}m.enqueue(y),b()}},v=>{m.error(v)})}}});return new Response(x)}else throw new mu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Fn.add(`file:${e}`,l);let h=ls[e];delete ls[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=ls[e];if(h===void 0)throw this.manager.itemError(e),l;delete ls[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Yr=new WeakMap,da=class extends Hn{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Fn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=Yr.get(a);f===void 0&&(f=[],Yr.set(a,f)),f.push({onLoad:t,onError:n})}return a}let o=Zr("img");function c(){h(),t&&t(this);let f=Yr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Yr.delete(this),s.manager.itemEnd(e)}function l(f){h(),n&&n(f),Fn.remove(`image:${e}`);let u=Yr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Yr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fn.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var gs=class extends Hn{constructor(e){super(e)}load(e,t,i,n){let s=new ui,a=new da(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,n),s}},gr=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Po=class extends gr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nu=new Ye,Im=new k,Pm=new k,Lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Im.setFromMatrixPosition(e.matrixWorld),t.position.copy(Im),Pm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pm),t.updateMatrixWorld(),nu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gu=class extends Lo{constructor(){super(new ni(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=cr*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||n!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=n,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Do=class extends gr{constructor(e,t,i=0,n=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new gu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Lm=new Ye,Qa=new k,su=new k,xu=class extends Lo{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pe(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Qa.setFromMatrixPosition(e.matrixWorld),i.position.copy(Qa),su.copy(i.position),su.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(su),i.updateMatrixWorld(),n.makeTranslation(-Qa.x,-Qa.y,-Qa.z),Lm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lm,i.coordinateSystem,i.reversedDepth)}},ko=class extends gr{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},xs=class extends hr{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bu=class extends Lo{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new bu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},xr=class extends Ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ru=new WeakMap,Uo=class extends Hn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Fn.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{if(ru.has(a)===!0)n&&n(ru.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Fn.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){n&&n(l),ru.set(c,l),Fn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Fn.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ol=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zu="\\[\\]\\.:\\/",pb=new RegExp("["+zu+"]","g"),Hu="[^"+zu+"]",mb="[^"+zu.replace("\\.","")+"]",gb=/((?:WC+[\/:])*)/.source.replace("WC",Hu),xb=/(WCOD+)?/.source.replace("WCOD",mb),bb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),vb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),yb=new RegExp("^"+gb+xb+bb+vb+"$"),_b=["material","materials","bones","map"],vu=class{constructor(e,t,i){let n=i||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},qt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pb,"")}static parseTrackName(e){let t=yb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);_b.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[n];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=vu;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XM=new Float32Array(1);function Vu(r,e,t,i){let n=wb(i);switch(t){case Cu:return r*e;case Ml:return r*e/n.components*n.byteLength;case Sl:return r*e/n.components*n.byteLength;case Pu:return r*e*2/n.components*n.byteLength;case Tl:return r*e*2/n.components*n.byteLength;case Iu:return r*e*3/n.components*n.byteLength;case en:return r*e*4/n.components*n.byteLength;case Al:return r*e*4/n.components*n.byteLength;case Fo:case Oo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Bo:case zo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Il:return Math.max(r,16)*Math.max(e,8)/4;case El:case Cl:return Math.max(r,8)*Math.max(e,8)/2;case Pl:case Ll:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Dl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case ql:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Yl:case Kl:case $l:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Jl:case Zl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ql:case eh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wb(r){switch(r){case Ti:case Tu:return{byteLength:1,components:1};case ga:case Au:case qn:return{byteLength:2,components:1};case _l:case wl:return{byteLength:2,components:4};case Wn:case yl:case un:return{byteLength:4,components:1};case Eu:case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Z0(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Tb(r){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(r.bindBuffer(l,o),f.length===0)r.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],g=f[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let g=f[d];r.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(r.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:s,update:a}}var Ab=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eb=`#ifdef USE_ALPHAHASH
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
#endif`,Rb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ib=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Db=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kb=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ub=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ob=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bb=`#ifdef USE_IRIDESCENCE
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
#endif`,zb=`#ifdef USE_BUMPMAP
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
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Kb=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,$b=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jb=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iv="gl_FragColor = linearToOutputTexel( gl_FragColor );",nv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,rv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,av=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,bv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Sv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Av=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uv=`#if defined( USE_POINTS_UV )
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
#endif`,Nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`#ifdef USE_MORPHTARGETS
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
#endif`,Vv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yv=`#ifdef USE_NORMALMAP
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
#endif`,Kv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,t2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,c2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,l2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,h2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,f2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u2=`#ifdef USE_SKINNING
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
#endif`,d2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p2=`#ifdef USE_SKINNING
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
#endif`,m2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v2=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,y2=`#ifdef USE_TRANSMISSION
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
#endif`,_2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A2=`uniform sampler2D t2D;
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
}`,E2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P2=`#include <common>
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
}`,L2=`#if DEPTH_PACKING == 3200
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
}`,D2=`#define DISTANCE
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
}`,k2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F2=`uniform float scale;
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
}`,O2=`uniform vec3 diffuse;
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
}`,B2=`#include <common>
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
}`,z2=`uniform vec3 diffuse;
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
}`,H2=`#define LAMBERT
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
}`,V2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,G2=`#define MATCAP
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
}`,W2=`#define MATCAP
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
}`,q2=`#define NORMAL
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
}`,X2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,j2=`#define PHONG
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
}`,Y2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,K2=`#define STANDARD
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
}`,$2=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,J2=`#define TOON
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
}`,Z2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Q2=`uniform float size;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ty=`#include <common>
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
}`,iy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ny=`uniform float rotation;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Ab,alphahash_pars_fragment:Eb,alphamap_fragment:Rb,alphamap_pars_fragment:Cb,alphatest_fragment:Ib,alphatest_pars_fragment:Pb,aomap_fragment:Lb,aomap_pars_fragment:Db,batching_pars_vertex:kb,batching_vertex:Ub,begin_vertex:Nb,beginnormal_vertex:Fb,bsdfs:Ob,iridescence_fragment:Bb,bumpmap_pars_fragment:zb,clipping_planes_fragment:Hb,clipping_planes_pars_fragment:Vb,clipping_planes_pars_vertex:Gb,clipping_planes_vertex:Wb,color_fragment:qb,color_pars_fragment:Xb,color_pars_vertex:jb,color_vertex:Yb,common:Kb,cube_uv_reflection_fragment:$b,defaultnormal_vertex:Jb,displacementmap_pars_vertex:Zb,displacementmap_vertex:Qb,emissivemap_fragment:ev,emissivemap_pars_fragment:tv,colorspace_fragment:iv,colorspace_pars_fragment:nv,envmap_fragment:sv,envmap_common_pars_fragment:rv,envmap_pars_fragment:av,envmap_pars_vertex:ov,envmap_physical_pars_fragment:bv,envmap_vertex:cv,fog_vertex:lv,fog_pars_vertex:hv,fog_fragment:fv,fog_pars_fragment:uv,gradientmap_pars_fragment:dv,lightmap_pars_fragment:pv,lights_lambert_fragment:mv,lights_lambert_pars_fragment:gv,lights_pars_begin:xv,lights_toon_fragment:vv,lights_toon_pars_fragment:yv,lights_phong_fragment:_v,lights_phong_pars_fragment:wv,lights_physical_fragment:Mv,lights_physical_pars_fragment:Sv,lights_fragment_begin:Tv,lights_fragment_maps:Av,lights_fragment_end:Ev,logdepthbuf_fragment:Rv,logdepthbuf_pars_fragment:Cv,logdepthbuf_pars_vertex:Iv,logdepthbuf_vertex:Pv,map_fragment:Lv,map_pars_fragment:Dv,map_particle_fragment:kv,map_particle_pars_fragment:Uv,metalnessmap_fragment:Nv,metalnessmap_pars_fragment:Fv,morphinstance_vertex:Ov,morphcolor_vertex:Bv,morphnormal_vertex:zv,morphtarget_pars_vertex:Hv,morphtarget_vertex:Vv,normal_fragment_begin:Gv,normal_fragment_maps:Wv,normal_pars_fragment:qv,normal_pars_vertex:Xv,normal_vertex:jv,normalmap_pars_fragment:Yv,clearcoat_normal_fragment_begin:Kv,clearcoat_normal_fragment_maps:$v,clearcoat_pars_fragment:Jv,iridescence_pars_fragment:Zv,opaque_fragment:Qv,packing:e2,premultiplied_alpha_fragment:t2,project_vertex:i2,dithering_fragment:n2,dithering_pars_fragment:s2,roughnessmap_fragment:r2,roughnessmap_pars_fragment:a2,shadowmap_pars_fragment:o2,shadowmap_pars_vertex:c2,shadowmap_vertex:l2,shadowmask_pars_fragment:h2,skinbase_vertex:f2,skinning_pars_vertex:u2,skinning_vertex:d2,skinnormal_vertex:p2,specularmap_fragment:m2,specularmap_pars_fragment:g2,tonemapping_fragment:x2,tonemapping_pars_fragment:b2,transmission_fragment:v2,transmission_pars_fragment:y2,uv_pars_fragment:_2,uv_pars_vertex:w2,uv_vertex:M2,worldpos_vertex:S2,background_vert:T2,background_frag:A2,backgroundCube_vert:E2,backgroundCube_frag:R2,cube_vert:C2,cube_frag:I2,depth_vert:P2,depth_frag:L2,distanceRGBA_vert:D2,distanceRGBA_frag:k2,equirect_vert:U2,equirect_frag:N2,linedashed_vert:F2,linedashed_frag:O2,meshbasic_vert:B2,meshbasic_frag:z2,meshlambert_vert:H2,meshlambert_frag:V2,meshmatcap_vert:G2,meshmatcap_frag:W2,meshnormal_vert:q2,meshnormal_frag:X2,meshphong_vert:j2,meshphong_frag:Y2,meshphysical_vert:K2,meshphysical_frag:$2,meshtoon_vert:J2,meshtoon_frag:Z2,points_vert:Q2,points_frag:ey,shadow_vert:ty,shadow_frag:iy,sprite_vert:ny,sprite_frag:sy},Se={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},jn={basic:{uniforms:Li([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Li([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Re(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Li([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Li([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Li([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Re(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Li([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Li([Se.points,Se.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Li([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Li([Se.common,Se.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Li([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Li([Se.sprite,Se.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:Li([Se.common,Se.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:Li([Se.lights,Se.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};jn.physical={uniforms:Li([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var ih={r:0,b:0,g:0},wr=new hn,ry=new Ye;function ay(r,e,t,i,n,s,a){let o=new Re(0),c=s===!0?0:1,l,h,f=null,u=0,d=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function g(v){let y=!1,M=p(v);M===null?m(o,c):M&&M.isColor&&(m(M,1),y=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(v,y){let M=p(y);M&&(M.isCubeTexture||M.mapping===No)?(h===void 0&&(h=new Je(new Bi(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:_r(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),wr.copy(y.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ry.makeRotationFromEuler(wr)),h.material.toneMapped=yt.getTransfer(M.colorSpace)!==Nt,(f!==M||u!==M.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,d=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Je(new Tt(2,2),new $t({name:"BackgroundMaterial",uniforms:_r(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=yt.getTransfer(M.colorSpace)!==Nt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,d=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(ih,Ou(r)),i.buffers.color.setClear(ih.r,ih.g,ih.b,y,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),c=y,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(o,c)},render:g,addToRenderList:x,dispose:b}}function oy(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,a=!1;function o(w,E,R,I,L){let D=!1,U=f(I,R,E);s!==U&&(s=U,l(s.object)),D=d(w,I,R,L),D&&p(w,I,R,L),L!==null&&e.update(L,r.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,y(w,E,R,I),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return r.createVertexArray()}function l(w){return r.bindVertexArray(w)}function h(w){return r.deleteVertexArray(w)}function f(w,E,R){let I=R.wireframe===!0,L=i[w.id];L===void 0&&(L={},i[w.id]=L);let D=L[E.id];D===void 0&&(D={},L[E.id]=D);let U=D[I];return U===void 0&&(U=u(c()),D[I]=U),U}function u(w){let E=[],R=[],I=[];for(let L=0;L<t;L++)E[L]=0,R[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:I,object:w,attributes:{},index:null}}function d(w,E,R,I){let L=s.attributes,D=E.attributes,U=0,V=R.getAttributes();for(let O in V)if(V[O].location>=0){let W=L[O],K=D[O];if(K===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),W===void 0||W.attribute!==K||K&&W.data!==K.data)return!0;U++}return s.attributesNum!==U||s.index!==I}function p(w,E,R,I){let L={},D=E.attributes,U=0,V=R.getAttributes();for(let O in V)if(V[O].location>=0){let W=D[O];W===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(W=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(W=w.instanceColor));let K={};K.attribute=W,W&&W.data&&(K.data=W.data),L[O]=K,U++}s.attributes=L,s.attributesNum=U,s.index=I}function g(){let w=s.newAttributes;for(let E=0,R=w.length;E<R;E++)w[E]=0}function x(w){m(w,0)}function m(w,E){let R=s.newAttributes,I=s.enabledAttributes,L=s.attributeDivisors;R[w]=1,I[w]===0&&(r.enableVertexAttribArray(w),I[w]=1),L[w]!==E&&(r.vertexAttribDivisor(w,E),L[w]=E)}function b(){let w=s.newAttributes,E=s.enabledAttributes;for(let R=0,I=E.length;R<I;R++)E[R]!==w[R]&&(r.disableVertexAttribArray(R),E[R]=0)}function v(w,E,R,I,L,D,U){U===!0?r.vertexAttribIPointer(w,E,R,L,D):r.vertexAttribPointer(w,E,R,I,L,D)}function y(w,E,R,I){g();let L=I.attributes,D=R.getAttributes(),U=E.defaultAttributeValues;for(let V in D){let O=D[V];if(O.location>=0){let z=L[V];if(z===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),z!==void 0){let W=z.normalized,K=z.itemSize,J=e.get(z);if(J===void 0)continue;let he=J.buffer,fe=J.type,ve=J.bytesPerElement,q=fe===r.INT||fe===r.UNSIGNED_INT||z.gpuType===yl;if(z.isInterleavedBufferAttribute){let ee=z.data,ye=ee.stride,Fe=z.offset;if(ee.isInstancedInterleavedBuffer){for(let Ae=0;Ae<O.locationSize;Ae++)m(O.location+Ae,ee.meshPerAttribute);w.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ae=0;Ae<O.locationSize;Ae++)x(O.location+Ae);r.bindBuffer(r.ARRAY_BUFFER,he);for(let Ae=0;Ae<O.locationSize;Ae++)v(O.location+Ae,K/O.locationSize,fe,W,ye*ve,(Fe+K/O.locationSize*Ae)*ve,q)}else{if(z.isInstancedBufferAttribute){for(let ee=0;ee<O.locationSize;ee++)m(O.location+ee,z.meshPerAttribute);w.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ee=0;ee<O.locationSize;ee++)x(O.location+ee);r.bindBuffer(r.ARRAY_BUFFER,he);for(let ee=0;ee<O.locationSize;ee++)v(O.location+ee,K/O.locationSize,fe,W,K*ve,K/O.locationSize*ee*ve,q)}}else if(U!==void 0){let W=U[V];if(W!==void 0)switch(W.length){case 2:r.vertexAttrib2fv(O.location,W);break;case 3:r.vertexAttrib3fv(O.location,W);break;case 4:r.vertexAttrib4fv(O.location,W);break;default:r.vertexAttrib1fv(O.location,W)}}}}b()}function M(){A();for(let w in i){let E=i[w];for(let R in E){let I=E[R];for(let L in I)h(I[L].object),delete I[L];delete E[R]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let E=i[w.id];for(let R in E){let I=E[R];for(let L in I)h(I[L].object),delete I[L];delete E[R]}delete i[w.id]}function T(w){for(let E in i){let R=i[E];if(R[w.id]===void 0)continue;let I=R[w.id];for(let L in I)h(I[L].object),delete I[L];delete R[w.id]}}function A(){_(),a=!0,s!==n&&(s=n,l(s.object))}function _(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:_,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:x,disableUnusedAttributes:b}}function cy(r,e,t){let i;function n(l){i=l}function s(l,h){r.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,f){f!==0&&(r.drawArraysInstanced(i,l,h,f),t.update(h,i,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];t.update(d,i,1)}function c(l,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)a(l[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g]*u[g];t.update(p,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ly(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(T){return!(T!==en&&i.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let A=T===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ti&&i.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==un&&!A)}function c(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),x=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:M,maxSamples:S}}function hy(r){let e=this,t=null,i=0,n=!1,s=!1,a=new ln,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||n;return n=u,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,g=f.clipIntersection,x=f.clipShadows,m=r.get(f);if(!n||p===null||p.length===0||s&&!x)s?h(null):l();else{let b=s?0:i,v=b*4,y=m.clippingState||null;c.value=y,y=h(p,u,v,d);for(let M=0;M!==v;++M)y[M]=t[M];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,p){let g=f!==null?f.length:0,x=null;if(g!==0){if(x=c.value,p!==!0||x===null){let m=d+g*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<m)&&(x=new Float32Array(m));for(let v=0,y=d;v!==g;++v,y+=4)a.copy(f[v]).applyMatrix4(b,o),a.normal.toArray(x,y),x[y+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function fy(r){let e=new WeakMap;function t(a,o){return o===pa?a.mapping=br:o===bl&&(a.mapping=vr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===pa||o===bl)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ia(c.height);return l.fromEquirectangularTexture(r,a),e.set(a,l),a.addEventListener("dispose",n),t(l.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var _a=4,C0=[.125,.215,.35,.446,.526,.582],Tr=20,Gu=new xs,I0=new Re,Wu=null,qu=0,Xu=0,ju=!1,Sr=(1+Math.sqrt(5))/2,ya=1/Sr,P0=[new k(-Sr,ya,0),new k(Sr,ya,0),new k(-ya,0,Sr),new k(ya,0,Sr),new k(0,Sr,-ya),new k(0,Sr,ya),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],uy=new k,rh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100,s={}){let{size:a=256,position:o=uy}=s;Wu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Xu=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,n,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=D0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wu,qu,Xu),this._renderer.xr.enabled=ju,e.scissorTest=!1,nh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===br||e.mapping===vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Xu=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:qn,format:en,colorSpace:yi,depthBuffer:!1},n=L0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=L0(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dy(s)),this._blurMaterial=py(s,e,t)}return n}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,Gu)}_sceneToCubeUV(e,t,i,n,s){let c=new ni(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(I0),f.toneMapping=ys,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(n),f.clearDepth(),f.setRenderTarget(null));let g=new mt({name:"PMREM.Background",side:Si,depthWrite:!1,depthTest:!1}),x=new Je(new Bi,g),m=!1,b=e.background;b?b.isColor&&(g.color.copy(b),e.background=null,m=!0):(g.color.copy(I0),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[v],s.y,s.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[v]));let M=this._cubeSize;nh(n,y*M,v>2?M:0,M,M),f.setRenderTarget(n),m&&f.render(x,c),f.render(e,c)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===br||e.mapping===vr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=k0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=D0());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;nh(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Gu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=P0[(n-s-1)%P0.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Je(this._lodPlanes[n],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Tr-1),g=s/p,x=isFinite(s)?1+Math.floor(h*g):Tr;x>Tr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Tr}`);let m=[],b=0;for(let T=0;T<Tr;++T){let A=T/g,_=Math.exp(-A*A/2);m.push(_),T===0?b+=_:T<x&&(b+=2*_)}for(let T=0;T<m.length;T++)m[T]=m[T]/b;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-i;let y=this._sizeLods[n],M=3*y*(n>v-_a?n-v+_a:0),S=4*(this._cubeSize-y);nh(t,M,S,3*y,2*y),c.setRenderTarget(t),c.render(f,Gu)}};function dy(r){let e=[],t=[],i=[],n=r,s=r-_a+1+C0.length;for(let a=0;a<s;a++){let o=Math.pow(2,n);t.push(o);let c=1/o;a>r-_a?c=C0[a-r+_a-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,g=3,x=2,m=1,b=new Float32Array(g*p*d),v=new Float32Array(x*p*d),y=new Float32Array(m*p*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,A=S>2?0:-1,_=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];b.set(_,g*p*S),v.set(u,x*p*S);let w=[S,S,S,S,S,S];y.set(w,m*p*S)}let M=new Ht;M.setAttribute("position",new Ft(b,g)),M.setAttribute("uv",new Ft(v,x)),M.setAttribute("faceIndex",new Ft(y,m)),e.push(M),n>_a&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function L0(r,e,t){let i=new Ii(r,e,t);return i.texture.mapping=No,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nh(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function py(r,e,t){let i=new Float32Array(Tr),n=new k(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:nd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function D0(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function k0(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function nd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function my(r){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===pa||c===bl,h=c===br||c===vr;if(l||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new rh(r)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&n(d)?(t===null&&(t=new rh(r)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function n(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function gy(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Qr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function xy(r,e,t,i){let n={},s=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete n[u.id];let d=s.get(u);d&&(e.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)e.update(u[d],r.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,p=f.attributes.position,g=0;if(d!==null){let b=d.array;g=d.version;for(let v=0,y=b.length;v<y;v+=3){let M=b[v+0],S=b[v+1],T=b[v+2];u.push(M,S,S,T,T,M)}}else if(p!==void 0){let b=p.array;g=p.version;for(let v=0,y=b.length/3-1;v<y;v+=3){let M=v+0,S=v+1,T=v+2;u.push(M,S,S,T,T,M)}}else return;let x=new(Fu(u)?ho:lo)(u,1);x.version=g;let m=s.get(f);m&&e.remove(m),s.set(f,x)}function h(f){let u=s.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function by(r,e,t){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,d){r.drawElements(i,d,s,u*a),t.update(d,i,1)}function l(u,d,p){p!==0&&(r.drawElementsInstanced(i,d,s,u*a,p),t.update(d,i,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];t.update(x,i,1)}function f(u,d,p,g){if(p===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<u.length;m++)l(u[m]/a,d[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(i,d,0,s,u,0,g,0,p);let m=0;for(let b=0;b<p;b++)m+=d[b]*g[b];t.update(m,i,1)}}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function vy(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function yy(r,e,t){let i=new WeakMap,n=new xt;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let _=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),g===!0&&(v=3);let y=o.attributes.position.count*v,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*M*4*f),T=new oo(S,y,M,f);T.type=un,T.needsUpdate=!0;let A=v*4;for(let w=0;w<f;w++){let E=x[w],R=m[w],I=b[w],L=y*M*4*w;for(let D=0;D<E.count;D++){let U=D*A;d===!0&&(n.fromBufferAttribute(E,D),S[L+U+0]=n.x,S[L+U+1]=n.y,S[L+U+2]=n.z,S[L+U+3]=0),p===!0&&(n.fromBufferAttribute(R,D),S[L+U+4]=n.x,S[L+U+5]=n.y,S[L+U+6]=n.z,S[L+U+7]=0),g===!0&&(n.fromBufferAttribute(I,D),S[L+U+8]=n.x,S[L+U+9]=n.y,S[L+U+10]=n.z,S[L+U+11]=I.itemSize===4?n.w:1)}}u={count:f,texture:T,size:new Pe(y,M)},i.set(o,u),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(r,"morphTargetBaseInfluence",p),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function _y(r,e,t,i){let n=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,f=e.get(c,h);if(n.get(f)!==l&&(e.update(f),n.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),n.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;n.get(u)!==l&&(u.update(),n.set(u,l))}return f}function a(){n=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var Q0=new ui,U0=new dr(1,1),e1=new oo,t1=new Gc,i1=new fo,N0=[],F0=[],O0=new Float32Array(16),B0=new Float32Array(9),z0=new Float32Array(4);function Ma(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=N0[n];if(s===void 0&&(s=new Float32Array(n),N0[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function di(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function pi(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function oh(r,e){let t=F0[e];t===void 0&&(t=new Int32Array(e),F0[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function wy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function My(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(di(t,e))return;r.uniform2fv(this.addr,e),pi(t,e)}}function Sy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(di(t,e))return;r.uniform3fv(this.addr,e),pi(t,e)}}function Ty(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(di(t,e))return;r.uniform4fv(this.addr,e),pi(t,e)}}function Ay(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(di(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),pi(t,e)}else{if(di(t,i))return;z0.set(i),r.uniformMatrix2fv(this.addr,!1,z0),pi(t,i)}}function Ey(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(di(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),pi(t,e)}else{if(di(t,i))return;B0.set(i),r.uniformMatrix3fv(this.addr,!1,B0),pi(t,i)}}function Ry(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(di(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),pi(t,e)}else{if(di(t,i))return;O0.set(i),r.uniformMatrix4fv(this.addr,!1,O0),pi(t,i)}}function Cy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Iy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(di(t,e))return;r.uniform2iv(this.addr,e),pi(t,e)}}function Py(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(di(t,e))return;r.uniform3iv(this.addr,e),pi(t,e)}}function Ly(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(di(t,e))return;r.uniform4iv(this.addr,e),pi(t,e)}}function Dy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ky(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(di(t,e))return;r.uniform2uiv(this.addr,e),pi(t,e)}}function Uy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(di(t,e))return;r.uniform3uiv(this.addr,e),pi(t,e)}}function Ny(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(di(t,e))return;r.uniform4uiv(this.addr,e),pi(t,e)}}function Fy(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(U0.compareFunction=Du,s=U0):s=Q0,t.setTexture2D(e||s,n)}function Oy(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||t1,n)}function By(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||i1,n)}function zy(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||e1,n)}function Hy(r){switch(r){case 5126:return wy;case 35664:return My;case 35665:return Sy;case 35666:return Ty;case 35674:return Ay;case 35675:return Ey;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Iy;case 35668:case 35672:return Py;case 35669:case 35673:return Ly;case 5125:return Dy;case 36294:return ky;case 36295:return Uy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return zy}}function Vy(r,e){r.uniform1fv(this.addr,e)}function Gy(r,e){let t=Ma(e,this.size,2);r.uniform2fv(this.addr,t)}function Wy(r,e){let t=Ma(e,this.size,3);r.uniform3fv(this.addr,t)}function qy(r,e){let t=Ma(e,this.size,4);r.uniform4fv(this.addr,t)}function Xy(r,e){let t=Ma(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function jy(r,e){let t=Ma(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Yy(r,e){let t=Ma(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Ky(r,e){r.uniform1iv(this.addr,e)}function $y(r,e){r.uniform2iv(this.addr,e)}function Jy(r,e){r.uniform3iv(this.addr,e)}function Zy(r,e){r.uniform4iv(this.addr,e)}function Qy(r,e){r.uniform1uiv(this.addr,e)}function e_(r,e){r.uniform2uiv(this.addr,e)}function t_(r,e){r.uniform3uiv(this.addr,e)}function i_(r,e){r.uniform4uiv(this.addr,e)}function n_(r,e,t){let i=this.cache,n=e.length,s=oh(t,n);di(i,s)||(r.uniform1iv(this.addr,s),pi(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Q0,s[a])}function s_(r,e,t){let i=this.cache,n=e.length,s=oh(t,n);di(i,s)||(r.uniform1iv(this.addr,s),pi(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||t1,s[a])}function r_(r,e,t){let i=this.cache,n=e.length,s=oh(t,n);di(i,s)||(r.uniform1iv(this.addr,s),pi(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||i1,s[a])}function a_(r,e,t){let i=this.cache,n=e.length,s=oh(t,n);di(i,s)||(r.uniform1iv(this.addr,s),pi(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||e1,s[a])}function o_(r){switch(r){case 5126:return Vy;case 35664:return Gy;case 35665:return Wy;case 35666:return qy;case 35674:return Xy;case 35675:return jy;case 35676:return Yy;case 5124:case 35670:return Ky;case 35667:case 35671:return $y;case 35668:case 35672:return Jy;case 35669:case 35673:return Zy;case 5125:return Qy;case 36294:return e_;case 36295:return t_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return a_}}var Ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Hy(t.type)}},$u=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},Ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function H0(r,e){r.seq.push(e),r.map[e.id]=e}function c_(r,e,t){let i=r.name,n=i.length;for(Yu.lastIndex=0;;){let s=Yu.exec(i),a=Yu.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){H0(t,l===void 0?new Ku(o,r,e):new $u(o,r,e));break}else{let f=t.map[o];f===void 0&&(f=new Ju(o),H0(t,f)),t=f}}}var wa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),a=e.getUniformLocation(t,s.name);c_(s,a,this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function V0(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var l_=37297,h_=0;function f_(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var G0=new ct;function u_(r){yt._getMatrix(G0,yt.workingColorSpace,r);let e=`mat3( ${G0.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(r)){case ro:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function W0(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+f_(r.getShaderSource(e),o)}else return s}function d_(r,e){let t=u_(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function p_(r,e){let t;switch(e){case t0:t="Linear";break;case i0:t="Reinhard";break;case n0:t="Cineon";break;case xl:t="ACESFilmic";break;case r0:t="AgX";break;case a0:t="Neutral";break;case s0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sh=new k;function m_(){yt.getLuminanceCoefficients(sh);let r=sh.x.toFixed(4),e=sh.y.toFixed(4),t=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function x_(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function b_(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(e,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Vo(r){return r!==""}function q0(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function X0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(r){return r.replace(v_,__)}var y_=new Map;function __(r,e){let t=ft[e];if(t===void 0){let i=y_.get(e);if(i!==void 0)t=ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Zu(t)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function j0(r){return r.replace(w_,M_)}function M_(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Y0(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function S_(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===_u?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===cl?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function T_(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case br:case vr:e="ENVMAP_TYPE_CUBE";break;case No:e="ENVMAP_TYPE_CUBE_UV";break}return e}function A_(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case vr:e="ENVMAP_MODE_REFRACTION";break}return e}function E_(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case gl:e="ENVMAP_BLENDING_MULTIPLY";break;case Qm:e="ENVMAP_BLENDING_MIX";break;case e0:e="ENVMAP_BLENDING_ADD";break}return e}function R_(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function C_(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=S_(t),l=T_(t),h=A_(t),f=E_(t),u=R_(t),d=g_(t),p=x_(s),g=n.createProgram(),x,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Vo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Vo).join(`
`),m.length>0&&(m+=`
`)):(x=[Y0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),m=[Y0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ys?"#define TONE_MAPPING":"",t.toneMapping!==ys?ft.tonemapping_pars_fragment:"",t.toneMapping!==ys?p_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,d_("linearToOutputTexel",t.outputColorSpace),m_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vo).join(`
`)),a=Zu(a),a=q0(a,t),a=X0(a,t),o=Zu(o),o=q0(o,t),o=X0(o,t),a=j0(a),o=j0(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=b+x+a,y=b+m+o,M=V0(n,n.VERTEX_SHADER,v),S=V0(n,n.FRAGMENT_SHADER,y);n.attachShader(g,M),n.attachShader(g,S),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function T(E){if(r.debug.checkShaderErrors){let R=n.getProgramInfoLog(g)||"",I=n.getShaderInfoLog(M)||"",L=n.getShaderInfoLog(S)||"",D=R.trim(),U=I.trim(),V=L.trim(),O=!0,z=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,M,S);else{let W=W0(n,M,"vertex"),K=W0(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+W+`
`+K)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||V==="")&&(z=!1);z&&(E.diagnostics={runnable:O,programLog:D,vertexShader:{log:U,prefix:x},fragmentShader:{log:V,prefix:m}})}n.deleteShader(M),n.deleteShader(S),A=new wa(n,g),_=b_(n,g)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=n.getProgramParameter(g,l_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=S,this}var I_=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ed(e),t.set(e,i)),i}},ed=class{constructor(e){this.id=I_++,this.code=e,this.usedTimes=0}};function P_(r,e,t,i,n,s,a){let o=new co,c=new Qu,l=new Set,h=[],f=n.logarithmicDepthBuffer,u=n.vertexTextures,d=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,w,E,R,I){let L=R.fog,D=I.geometry,U=_.isMeshStandardMaterial?R.environment:null,V=(_.isMeshStandardMaterial?t:e).get(_.envMap||U),O=V&&V.mapping===No?V.image.height:null,z=p[_.type];_.precision!==null&&(d=n.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,K=W!==void 0?W.length:0,J=0;D.morphAttributes.position!==void 0&&(J=1),D.morphAttributes.normal!==void 0&&(J=2),D.morphAttributes.color!==void 0&&(J=3);let he,fe,ve,q;if(z){let Pt=jn[z];he=Pt.vertexShader,fe=Pt.fragmentShader}else he=_.vertexShader,fe=_.fragmentShader,c.update(_),ve=c.getVertexShaderID(_),q=c.getFragmentShaderID(_);let ee=r.getRenderTarget(),ye=r.state.buffers.depth.getReversed(),Fe=I.isInstancedMesh===!0,Ae=I.isBatchedMesh===!0,Qe=!!_.map,st=!!_.matcap,N=!!V,it=!!_.aoMap,ze=!!_.lightMap,De=!!_.bumpMap,ke=!!_.normalMap,Ct=!!_.displacementMap,Ue=!!_.emissiveMap,nt=!!_.metalnessMap,gi=!!_.roughnessMap,ai=_.anisotropy>0,F=_.clearcoat>0,C=_.dispersion>0,$=_.iridescence>0,se=_.sheen>0,ce=_.transmission>0,ne=ai&&!!_.anisotropyMap,Xe=F&&!!_.clearcoatMap,_e=F&&!!_.clearcoatNormalMap,Ge=F&&!!_.clearcoatRoughnessMap,We=$&&!!_.iridescenceMap,ge=$&&!!_.iridescenceThicknessMap,Le=se&&!!_.sheenColorMap,Ze=se&&!!_.sheenRoughnessMap,qe=!!_.specularMap,Ee=!!_.specularColorMap,lt=!!_.specularIntensityMap,G=ce&&!!_.transmissionMap,xe=ce&&!!_.thicknessMap,we=!!_.gradientMap,Be=!!_.alphaMap,ue=_.alphaTest>0,ae=!!_.alphaHash,Ve=!!_.extensions,at=ys;_.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(at=r.toneMapping);let Xt={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:he,fragmentShader:fe,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Ae,batchingColor:Ae&&I._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&I.instanceColor!==null,instancingMorph:Fe&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?r.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:yi,alphaToCoverage:!!_.alphaToCoverage,map:Qe,matcap:st,envMap:N,envMapMode:N&&V.mapping,envMapCubeUVHeight:O,aoMap:it,lightMap:ze,bumpMap:De,normalMap:ke,displacementMap:u&&Ct,emissiveMap:Ue,normalMapObjectSpace:ke&&_.normalMapType===f0,normalMapTangentSpace:ke&&_.normalMapType===th,metalnessMap:nt,roughnessMap:gi,anisotropy:ai,anisotropyMap:ne,clearcoat:F,clearcoatMap:Xe,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ge,dispersion:C,iridescence:$,iridescenceMap:We,iridescenceThicknessMap:ge,sheen:se,sheenColorMap:Le,sheenRoughnessMap:Ze,specularMap:qe,specularColorMap:Ee,specularIntensityMap:lt,transmission:ce,transmissionMap:G,thicknessMap:xe,gradientMap:we,opaque:_.transparent===!1&&_.blending===sr&&_.alphaToCoverage===!1,alphaMap:Be,alphaTest:ue,alphaHash:ae,combine:_.combine,mapUv:Qe&&g(_.map.channel),aoMapUv:it&&g(_.aoMap.channel),lightMapUv:ze&&g(_.lightMap.channel),bumpMapUv:De&&g(_.bumpMap.channel),normalMapUv:ke&&g(_.normalMap.channel),displacementMapUv:Ct&&g(_.displacementMap.channel),emissiveMapUv:Ue&&g(_.emissiveMap.channel),metalnessMapUv:nt&&g(_.metalnessMap.channel),roughnessMapUv:gi&&g(_.roughnessMap.channel),anisotropyMapUv:ne&&g(_.anisotropyMap.channel),clearcoatMapUv:Xe&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:_e&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&g(_.sheenRoughnessMap.channel),specularMapUv:qe&&g(_.specularMap.channel),specularColorMapUv:Ee&&g(_.specularColorMap.channel),specularIntensityMapUv:lt&&g(_.specularIntensityMap.channel),transmissionMapUv:G&&g(_.transmissionMap.channel),thicknessMapUv:xe&&g(_.thicknessMap.channel),alphaMapUv:Be&&g(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ke||ai),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Qe||Be),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:I.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:J,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&E.length>0,shadowMapType:r.shadowMap.type,toneMapping:at,decodeVideoTexture:Qe&&_.map.isVideoTexture===!0&&yt.getTransfer(_.map.colorSpace)===Nt,decodeVideoTextureEmissive:Ue&&_.emissiveMap.isVideoTexture===!0&&yt.getTransfer(_.emissiveMap.colorSpace)===Nt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===rt,flipSided:_.side===Si,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ve&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&_.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function m(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)w.push(E),w.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(b(w,_),v(w,_),w.push(r.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function b(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function v(_,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){let w=p[_.type],E;if(w){let R=jn[w];E=w0.clone(R.uniforms)}else E=_.uniforms;return E}function M(_,w){let E;for(let R=0,I=h.length;R<I;R++){let L=h[R];if(L.cacheKey===w){E=L,++E.usedTimes;break}}return E===void 0&&(E=new C_(r,w,_,s),h.push(E)),E}function S(_){if(--_.usedTimes===0){let w=h.indexOf(_);h[w]=h[h.length-1],h.pop(),_.destroy()}}function T(_){c.remove(_)}function A(){c.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:A}}function L_(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function D_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function K0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function $0(){let r=[],e=0,t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function a(f,u,d,p,g,x){let m=r[e];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:g,group:x},r[e]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=g,m.group=x),e++,m}function o(f,u,d,p,g,x){let m=a(f,u,d,p,g,x);d.transmission>0?i.push(m):d.transparent===!0?n.push(m):t.push(m)}function c(f,u,d,p,g,x){let m=a(f,u,d,p,g,x);d.transmission>0?i.unshift(m):d.transparent===!0?n.unshift(m):t.unshift(m)}function l(f,u){t.length>1&&t.sort(f||D_),i.length>1&&i.sort(u||K0),n.length>1&&n.sort(u||K0)}function h(){for(let f=e,u=r.length;f<u;f++){let d=r[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:o,unshift:c,finish:h,sort:l}}function k_(){let r=new WeakMap;function e(i,n){let s=r.get(i),a;return s===void 0?(a=new $0,r.set(i,[a])):n>=s.length?(a=new $0,s.push(a)):a=s[n],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function U_(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Re};break;case"SpotLight":t={position:new k,direction:new k,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new k,halfWidth:new k,halfHeight:new k};break}return r[e.id]=t,t}}}function N_(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var F_=0;function O_(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function B_(r){let e=new U_,t=N_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let n=new k,s=new Ye,a=new Ye;function o(l){let h=0,f=0,u=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let d=0,p=0,g=0,x=0,m=0,b=0,v=0,y=0,M=0,S=0,T=0;l.sort(O_);for(let _=0,w=l.length;_<w;_++){let E=l[_],R=E.color,I=E.intensity,L=E.distance,D=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=R.r*I,f+=R.g*I,u+=R.b*I;else if(E.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(E.sh.coefficients[U],I);T++}else if(E.isDirectionalLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,O=t.get(E);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,i.directionalShadow[d]=O,i.directionalShadowMap[d]=D,i.directionalShadowMatrix[d]=E.shadow.matrix,b++}i.directional[d]=U,d++}else if(E.isSpotLight){let U=e.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(R).multiplyScalar(I),U.distance=L,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,i.spot[g]=U;let V=E.shadow;if(E.map&&(i.spotLightMap[M]=E.map,M++,V.updateMatrices(E),E.castShadow&&S++),i.spotLightMatrix[g]=V.matrix,E.castShadow){let O=t.get(E);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,i.spotShadow[g]=O,i.spotShadowMap[g]=D,y++}g++}else if(E.isRectAreaLight){let U=e.get(E);U.color.copy(R).multiplyScalar(I),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),i.rectArea[x]=U,x++}else if(E.isPointLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let V=E.shadow,O=t.get(E);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,O.shadowCameraNear=V.camera.near,O.shadowCameraFar=V.camera.far,i.pointShadow[p]=O,i.pointShadowMap[p]=D,i.pointShadowMatrix[p]=E.shadow.matrix,v++}i.point[p]=U,p++}else if(E.isHemisphereLight){let U=e.get(E);U.skyColor.copy(E.color).multiplyScalar(I),U.groundColor.copy(E.groundColor).multiplyScalar(I),i.hemi[m]=U,m++}}x>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let A=i.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==g||A.rectAreaLength!==x||A.hemiLength!==m||A.numDirectionalShadows!==b||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==M||A.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=x,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,A.directionalLength=d,A.pointLength=p,A.spotLength=g,A.rectAreaLength=x,A.hemiLength=m,A.numDirectionalShadows=b,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=M,A.numLightProbes=T,i.version=F_++)}function c(l,h){let f=0,u=0,d=0,p=0,g=0,x=h.matrixWorldInverse;for(let m=0,b=l.length;m<b;m++){let v=l[m];if(v.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(x),f++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(x),d++}else if(v.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),a.identity(),s.copy(v.matrixWorld),s.premultiply(x),a.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),u++}else if(v.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:o,setupView:c,state:i}}function J0(r){let e=new B_(r),t=[],i=[];function n(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function z_(r){let e=new WeakMap;function t(n,s=0){let a=e.get(n),o;return a===void 0?(o=new J0(r),e.set(n,[o])):s>=a.length?(o=new J0(r),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function G_(r,e,t){let i=new Ns,n=new Pe,s=new Pe,a=new xt,o=new el({depthPacking:h0}),c=new tl,l={},h=t.maxTextureSize,f={[Sn]:Si,[Si]:Sn,[rt]:rt},u=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:H_,fragmentShader:V_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ht;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Je(p,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_u;let m=this.type;this.render=function(S,T,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;let _=r.getRenderTarget(),w=r.getActiveCubeFace(),E=r.getActiveMipmapLevel(),R=r.state;R.setBlending(vs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=m!==Vn&&this.type===Vn,L=m===Vn&&this.type!==Vn;for(let D=0,U=S.length;D<U;D++){let V=S[D],O=V.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let z=O.getFrameExtents();if(n.multiply(z),s.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/z.x),n.x=s.x*z.x,O.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/z.y),n.y=s.y*z.y,O.mapSize.y=s.y)),O.map===null||I===!0||L===!0){let K=this.type!==Vn?{minFilter:bi,magFilter:bi}:{};O.map!==null&&O.map.dispose(),O.map=new Ii(n.x,n.y,K),O.map.texture.name=V.name+".shadowMap",O.camera.updateProjectionMatrix()}r.setRenderTarget(O.map),r.clear();let W=O.getViewportCount();for(let K=0;K<W;K++){let J=O.getViewport(K);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),R.viewport(a),O.updateMatrices(V,K),i=O.getFrustum(),y(T,A,O.camera,V,this.type)}O.isPointLightShadow!==!0&&this.type===Vn&&b(O,A),O.needsUpdate=!1}m=this.type,x.needsUpdate=!1,r.setRenderTarget(_,w,E)};function b(S,T){let A=e.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ii(n.x,n.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(T,null,A,u,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(T,null,A,d,g,null)}function v(S,T,A,_){let w=null,E=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)w=E;else if(w=A.isPointLight===!0?c:o,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let R=w.uuid,I=T.uuid,L=l[R];L===void 0&&(L={},l[R]=L);let D=L[I];D===void 0&&(D=w.clone(),L[I]=D,T.addEventListener("dispose",M)),w=D}if(w.visible=T.visible,w.wireframe=T.wireframe,_===Vn?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:f[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=r.properties.get(w);R.light=A}return w}function y(S,T,A,_,w){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Vn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let I=e.update(S),L=S.material;if(Array.isArray(L)){let D=I.groups;for(let U=0,V=D.length;U<V;U++){let O=D[U],z=L[O.materialIndex];if(z&&z.visible){let W=v(S,z,_,w);S.onBeforeShadow(r,S,T,A,I,W,O),r.renderBufferDirect(A,null,I,W,S,O),S.onAfterShadow(r,S,T,A,I,W,O)}}}else if(L.visible){let D=v(S,L,_,w);S.onBeforeShadow(r,S,T,A,I,D,null),r.renderBufferDirect(A,null,I,D,S,null),S.onAfterShadow(r,S,T,A,I,D,null)}}let R=S.children;for(let I=0,L=R.length;I<L;I++)y(R[I],T,A,_,w)}function M(S){S.target.removeEventListener("dispose",M);for(let A in l){let _=l[A],w=S.target.uuid;w in _&&(_[w].dispose(),delete _[w])}}}var W_={[ll]:hl,[fl]:pl,[ul]:ml,[rr]:dl,[hl]:ll,[pl]:fl,[ml]:ul,[dl]:rr};function q_(r,e){function t(){let G=!1,xe=new xt,we=null,Be=new xt(0,0,0,0);return{setMask:function(ue){we!==ue&&!G&&(r.colorMask(ue,ue,ue,ue),we=ue)},setLocked:function(ue){G=ue},setClear:function(ue,ae,Ve,at,Xt){Xt===!0&&(ue*=at,ae*=at,Ve*=at),xe.set(ue,ae,Ve,at),Be.equals(xe)===!1&&(r.clearColor(ue,ae,Ve,at),Be.copy(xe))},reset:function(){G=!1,we=null,Be.set(-1,0,0,0)}}}function i(){let G=!1,xe=!1,we=null,Be=null,ue=null;return{setReversed:function(ae){if(xe!==ae){let Ve=e.get("EXT_clip_control");ae?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),xe=ae;let at=ue;ue=null,this.setClear(at)}},getReversed:function(){return xe},setTest:function(ae){ae?ee(r.DEPTH_TEST):ye(r.DEPTH_TEST)},setMask:function(ae){we!==ae&&!G&&(r.depthMask(ae),we=ae)},setFunc:function(ae){if(xe&&(ae=W_[ae]),Be!==ae){switch(ae){case ll:r.depthFunc(r.NEVER);break;case hl:r.depthFunc(r.ALWAYS);break;case fl:r.depthFunc(r.LESS);break;case rr:r.depthFunc(r.LEQUAL);break;case ul:r.depthFunc(r.EQUAL);break;case dl:r.depthFunc(r.GEQUAL);break;case pl:r.depthFunc(r.GREATER);break;case ml:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Be=ae}},setLocked:function(ae){G=ae},setClear:function(ae){ue!==ae&&(xe&&(ae=1-ae),r.clearDepth(ae),ue=ae)},reset:function(){G=!1,we=null,Be=null,ue=null,xe=!1}}}function n(){let G=!1,xe=null,we=null,Be=null,ue=null,ae=null,Ve=null,at=null,Xt=null;return{setTest:function(Pt){G||(Pt?ee(r.STENCIL_TEST):ye(r.STENCIL_TEST))},setMask:function(Pt){xe!==Pt&&!G&&(r.stencilMask(Pt),xe=Pt)},setFunc:function(Pt,ns,Un){(we!==Pt||Be!==ns||ue!==Un)&&(r.stencilFunc(Pt,ns,Un),we=Pt,Be=ns,ue=Un)},setOp:function(Pt,ns,Un){(ae!==Pt||Ve!==ns||at!==Un)&&(r.stencilOp(Pt,ns,Un),ae=Pt,Ve=ns,at=Un)},setLocked:function(Pt){G=Pt},setClear:function(Pt){Xt!==Pt&&(r.clearStencil(Pt),Xt=Pt)},reset:function(){G=!1,xe=null,we=null,Be=null,ue=null,ae=null,Ve=null,at=null,Xt=null}}}let s=new t,a=new i,o=new n,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,g=!1,x=null,m=null,b=null,v=null,y=null,M=null,S=null,T=new Re(0,0,0),A=0,_=!1,w=null,E=null,R=null,I=null,L=null,D=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,O=r.getParameter(r.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=V>=2);let z=null,W={},K=r.getParameter(r.SCISSOR_BOX),J=r.getParameter(r.VIEWPORT),he=new xt().fromArray(K),fe=new xt().fromArray(J);function ve(G,xe,we,Be){let ue=new Uint8Array(4),ae=r.createTexture();r.bindTexture(G,ae),r.texParameteri(G,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(G,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ve=0;Ve<we;Ve++)G===r.TEXTURE_3D||G===r.TEXTURE_2D_ARRAY?r.texImage3D(xe,0,r.RGBA,1,1,Be,0,r.RGBA,r.UNSIGNED_BYTE,ue):r.texImage2D(xe+Ve,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ue);return ae}let q={};q[r.TEXTURE_2D]=ve(r.TEXTURE_2D,r.TEXTURE_2D,1),q[r.TEXTURE_CUBE_MAP]=ve(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[r.TEXTURE_2D_ARRAY]=ve(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),q[r.TEXTURE_3D]=ve(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(r.DEPTH_TEST),a.setFunc(rr),De(!1),ke(yu),ee(r.CULL_FACE),it(vs);function ee(G){h[G]!==!0&&(r.enable(G),h[G]=!0)}function ye(G){h[G]!==!1&&(r.disable(G),h[G]=!1)}function Fe(G,xe){return f[G]!==xe?(r.bindFramebuffer(G,xe),f[G]=xe,G===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=xe),G===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=xe),!0):!1}function Ae(G,xe){let we=d,Be=!1;if(G){we=u.get(xe),we===void 0&&(we=[],u.set(xe,we));let ue=G.textures;if(we.length!==ue.length||we[0]!==r.COLOR_ATTACHMENT0){for(let ae=0,Ve=ue.length;ae<Ve;ae++)we[ae]=r.COLOR_ATTACHMENT0+ae;we.length=ue.length,Be=!0}}else we[0]!==r.BACK&&(we[0]=r.BACK,Be=!0);Be&&r.drawBuffers(we)}function Qe(G){return p!==G?(r.useProgram(G),p=G,!0):!1}let st={[Us]:r.FUNC_ADD,[Nm]:r.FUNC_SUBTRACT,[Fm]:r.FUNC_REVERSE_SUBTRACT};st[Om]=r.MIN,st[Bm]=r.MAX;let N={[zm]:r.ZERO,[Hm]:r.ONE,[Vm]:r.SRC_COLOR,[Oc]:r.SRC_ALPHA,[Ym]:r.SRC_ALPHA_SATURATE,[Xm]:r.DST_COLOR,[Wm]:r.DST_ALPHA,[Gm]:r.ONE_MINUS_SRC_COLOR,[Bc]:r.ONE_MINUS_SRC_ALPHA,[jm]:r.ONE_MINUS_DST_COLOR,[qm]:r.ONE_MINUS_DST_ALPHA,[Km]:r.CONSTANT_COLOR,[$m]:r.ONE_MINUS_CONSTANT_COLOR,[Jm]:r.CONSTANT_ALPHA,[Zm]:r.ONE_MINUS_CONSTANT_ALPHA};function it(G,xe,we,Be,ue,ae,Ve,at,Xt,Pt){if(G===vs){g===!0&&(ye(r.BLEND),g=!1);return}if(g===!1&&(ee(r.BLEND),g=!0),G!==Um){if(G!==x||Pt!==_){if((m!==Us||y!==Us)&&(r.blendEquation(r.FUNC_ADD),m=Us,y=Us),Pt)switch(G){case sr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Gn:r.blendFunc(r.ONE,r.ONE);break;case wu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case sr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Gn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case wu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,v=null,M=null,S=null,T.set(0,0,0),A=0,x=G,_=Pt}return}ue=ue||xe,ae=ae||we,Ve=Ve||Be,(xe!==m||ue!==y)&&(r.blendEquationSeparate(st[xe],st[ue]),m=xe,y=ue),(we!==b||Be!==v||ae!==M||Ve!==S)&&(r.blendFuncSeparate(N[we],N[Be],N[ae],N[Ve]),b=we,v=Be,M=ae,S=Ve),(at.equals(T)===!1||Xt!==A)&&(r.blendColor(at.r,at.g,at.b,Xt),T.copy(at),A=Xt),x=G,_=!1}function ze(G,xe){G.side===rt?ye(r.CULL_FACE):ee(r.CULL_FACE);let we=G.side===Si;xe&&(we=!we),De(we),G.blending===sr&&G.transparent===!1?it(vs):it(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);let Be=G.stencilWrite;o.setTest(Be),Be&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ue(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ee(r.SAMPLE_ALPHA_TO_COVERAGE):ye(r.SAMPLE_ALPHA_TO_COVERAGE)}function De(G){w!==G&&(G?r.frontFace(r.CW):r.frontFace(r.CCW),w=G)}function ke(G){G!==Dm?(ee(r.CULL_FACE),G!==E&&(G===yu?r.cullFace(r.BACK):G===km?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ye(r.CULL_FACE),E=G}function Ct(G){G!==R&&(U&&r.lineWidth(G),R=G)}function Ue(G,xe,we){G?(ee(r.POLYGON_OFFSET_FILL),(I!==xe||L!==we)&&(r.polygonOffset(xe,we),I=xe,L=we)):ye(r.POLYGON_OFFSET_FILL)}function nt(G){G?ee(r.SCISSOR_TEST):ye(r.SCISSOR_TEST)}function gi(G){G===void 0&&(G=r.TEXTURE0+D-1),z!==G&&(r.activeTexture(G),z=G)}function ai(G,xe,we){we===void 0&&(z===null?we=r.TEXTURE0+D-1:we=z);let Be=W[we];Be===void 0&&(Be={type:void 0,texture:void 0},W[we]=Be),(Be.type!==G||Be.texture!==xe)&&(z!==we&&(r.activeTexture(we),z=we),r.bindTexture(G,xe||q[G]),Be.type=G,Be.texture=xe)}function F(){let G=W[z];G!==void 0&&G.type!==void 0&&(r.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function C(){try{r.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{r.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function se(){try{r.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ce(){try{r.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(){try{r.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xe(){try{r.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{r.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ge(){try{r.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function We(){try{r.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{r.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Le(G){he.equals(G)===!1&&(r.scissor(G.x,G.y,G.z,G.w),he.copy(G))}function Ze(G){fe.equals(G)===!1&&(r.viewport(G.x,G.y,G.z,G.w),fe.copy(G))}function qe(G,xe){let we=l.get(xe);we===void 0&&(we=new WeakMap,l.set(xe,we));let Be=we.get(G);Be===void 0&&(Be=r.getUniformBlockIndex(xe,G.name),we.set(G,Be))}function Ee(G,xe){let Be=l.get(xe).get(G);c.get(xe)!==Be&&(r.uniformBlockBinding(xe,Be,G.__bindingPointIndex),c.set(xe,Be))}function lt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},z=null,W={},f={},u=new WeakMap,d=[],p=null,g=!1,x=null,m=null,b=null,v=null,y=null,M=null,S=null,T=new Re(0,0,0),A=0,_=!1,w=null,E=null,R=null,I=null,L=null,he.set(0,0,r.canvas.width,r.canvas.height),fe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ee,disable:ye,bindFramebuffer:Fe,drawBuffers:Ae,useProgram:Qe,setBlending:it,setMaterial:ze,setFlipSided:De,setCullFace:ke,setLineWidth:Ct,setPolygonOffset:Ue,setScissorTest:nt,activeTexture:gi,bindTexture:ai,unbindTexture:F,compressedTexImage2D:C,compressedTexImage3D:$,texImage2D:We,texImage3D:ge,updateUBOMapping:qe,uniformBlockBinding:Ee,texStorage2D:_e,texStorage3D:Ge,texSubImage2D:se,texSubImage3D:ce,compressedTexSubImage2D:ne,compressedTexSubImage3D:Xe,scissor:Le,viewport:Ze,reset:lt}}function X_(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,C){return d?new OffscreenCanvas(F,C):Zr("canvas")}function g(F,C,$){let se=1,ce=ai(F);if((ce.width>$||ce.height>$)&&(se=$/Math.max(ce.width,ce.height)),se<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ne=Math.floor(se*ce.width),Xe=Math.floor(se*ce.height);f===void 0&&(f=p(ne,Xe));let _e=C?p(ne,Xe):f;return _e.width=ne,_e.height=Xe,_e.getContext("2d").drawImage(F,0,0,ne,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ne+"x"+Xe+")."),_e}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),F;return F}function x(F){return F.generateMipmaps}function m(F){r.generateMipmap(F)}function b(F){return F.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?r.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(F,C,$,se,ce=!1){if(F!==null){if(r[F]!==void 0)return r[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ne=C;if(C===r.RED&&($===r.FLOAT&&(ne=r.R32F),$===r.HALF_FLOAT&&(ne=r.R16F),$===r.UNSIGNED_BYTE&&(ne=r.R8)),C===r.RED_INTEGER&&($===r.UNSIGNED_BYTE&&(ne=r.R8UI),$===r.UNSIGNED_SHORT&&(ne=r.R16UI),$===r.UNSIGNED_INT&&(ne=r.R32UI),$===r.BYTE&&(ne=r.R8I),$===r.SHORT&&(ne=r.R16I),$===r.INT&&(ne=r.R32I)),C===r.RG&&($===r.FLOAT&&(ne=r.RG32F),$===r.HALF_FLOAT&&(ne=r.RG16F),$===r.UNSIGNED_BYTE&&(ne=r.RG8)),C===r.RG_INTEGER&&($===r.UNSIGNED_BYTE&&(ne=r.RG8UI),$===r.UNSIGNED_SHORT&&(ne=r.RG16UI),$===r.UNSIGNED_INT&&(ne=r.RG32UI),$===r.BYTE&&(ne=r.RG8I),$===r.SHORT&&(ne=r.RG16I),$===r.INT&&(ne=r.RG32I)),C===r.RGB_INTEGER&&($===r.UNSIGNED_BYTE&&(ne=r.RGB8UI),$===r.UNSIGNED_SHORT&&(ne=r.RGB16UI),$===r.UNSIGNED_INT&&(ne=r.RGB32UI),$===r.BYTE&&(ne=r.RGB8I),$===r.SHORT&&(ne=r.RGB16I),$===r.INT&&(ne=r.RGB32I)),C===r.RGBA_INTEGER&&($===r.UNSIGNED_BYTE&&(ne=r.RGBA8UI),$===r.UNSIGNED_SHORT&&(ne=r.RGBA16UI),$===r.UNSIGNED_INT&&(ne=r.RGBA32UI),$===r.BYTE&&(ne=r.RGBA8I),$===r.SHORT&&(ne=r.RGBA16I),$===r.INT&&(ne=r.RGBA32I)),C===r.RGB&&($===r.UNSIGNED_INT_5_9_9_9_REV&&(ne=r.RGB9_E5),$===r.UNSIGNED_INT_10F_11F_11F_REV&&(ne=r.R11F_G11F_B10F)),C===r.RGBA){let Xe=ce?ro:yt.getTransfer(se);$===r.FLOAT&&(ne=r.RGBA32F),$===r.HALF_FLOAT&&(ne=r.RGBA16F),$===r.UNSIGNED_BYTE&&(ne=Xe===Nt?r.SRGB8_ALPHA8:r.RGBA8),$===r.UNSIGNED_SHORT_4_4_4_4&&(ne=r.RGBA4),$===r.UNSIGNED_SHORT_5_5_5_1&&(ne=r.RGB5_A1)}return(ne===r.R16F||ne===r.R32F||ne===r.RG16F||ne===r.RG32F||ne===r.RGBA16F||ne===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(F,C){let $;return F?C===null||C===Wn||C===xa?$=r.DEPTH24_STENCIL8:C===un?$=r.DEPTH32F_STENCIL8:C===ga&&($=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Wn||C===xa?$=r.DEPTH_COMPONENT24:C===un?$=r.DEPTH_COMPONENT32F:C===ga&&($=r.DEPTH_COMPONENT16),$}function M(F,C){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==bi&&F.minFilter!==vi?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function S(F){let C=F.target;C.removeEventListener("dispose",S),A(C),C.isVideoTexture&&h.delete(C)}function T(F){let C=F.target;C.removeEventListener("dispose",T),w(C)}function A(F){let C=i.get(F);if(C.__webglInit===void 0)return;let $=F.source,se=u.get($);if(se){let ce=se[C.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&_(F),Object.keys(se).length===0&&u.delete($)}i.remove(F)}function _(F){let C=i.get(F);r.deleteTexture(C.__webglTexture);let $=F.source,se=u.get($);delete se[C.__cacheKey],a.memory.textures--}function w(F){let C=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(C.__webglFramebuffer[se]))for(let ce=0;ce<C.__webglFramebuffer[se].length;ce++)r.deleteFramebuffer(C.__webglFramebuffer[se][ce]);else r.deleteFramebuffer(C.__webglFramebuffer[se]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[se])}else{if(Array.isArray(C.__webglFramebuffer))for(let se=0;se<C.__webglFramebuffer.length;se++)r.deleteFramebuffer(C.__webglFramebuffer[se]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let se=0;se<C.__webglColorRenderbuffer.length;se++)C.__webglColorRenderbuffer[se]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[se]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let $=F.textures;for(let se=0,ce=$.length;se<ce;se++){let ne=i.get($[se]);ne.__webglTexture&&(r.deleteTexture(ne.__webglTexture),a.memory.textures--),i.remove($[se])}i.remove(F)}let E=0;function R(){E=0}function I(){let F=E;return F>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+n.maxTextures),E+=1,F}function L(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function D(F,C){let $=i.get(F);if(F.isVideoTexture&&nt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&$.__version!==F.version){let se=F.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q($,F,C);return}}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,$.__webglTexture,r.TEXTURE0+C)}function U(F,C){let $=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){q($,F,C);return}t.bindTexture(r.TEXTURE_2D_ARRAY,$.__webglTexture,r.TEXTURE0+C)}function V(F,C){let $=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){q($,F,C);return}t.bindTexture(r.TEXTURE_3D,$.__webglTexture,r.TEXTURE0+C)}function O(F,C){let $=i.get(F);if(F.version>0&&$.__version!==F.version){ee($,F,C);return}t.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture,r.TEXTURE0+C)}let z={[Tn]:r.REPEAT,[Nn]:r.CLAMP_TO_EDGE,[$r]:r.MIRRORED_REPEAT},W={[bi]:r.NEAREST,[vl]:r.NEAREST_MIPMAP_NEAREST,[yr]:r.NEAREST_MIPMAP_LINEAR,[vi]:r.LINEAR,[ma]:r.LINEAR_MIPMAP_NEAREST,[zi]:r.LINEAR_MIPMAP_LINEAR},K={[u0]:r.NEVER,[b0]:r.ALWAYS,[d0]:r.LESS,[Du]:r.LEQUAL,[p0]:r.EQUAL,[x0]:r.GEQUAL,[m0]:r.GREATER,[g0]:r.NOTEQUAL};function J(F,C){if(C.type===un&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===vi||C.magFilter===ma||C.magFilter===yr||C.magFilter===zi||C.minFilter===vi||C.minFilter===ma||C.minFilter===yr||C.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(F,r.TEXTURE_WRAP_S,z[C.wrapS]),r.texParameteri(F,r.TEXTURE_WRAP_T,z[C.wrapT]),(F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY)&&r.texParameteri(F,r.TEXTURE_WRAP_R,z[C.wrapR]),r.texParameteri(F,r.TEXTURE_MAG_FILTER,W[C.magFilter]),r.texParameteri(F,r.TEXTURE_MIN_FILTER,W[C.minFilter]),C.compareFunction&&(r.texParameteri(F,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(F,r.TEXTURE_COMPARE_FUNC,K[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===bi||C.minFilter!==yr&&C.minFilter!==zi||C.type===un&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");r.texParameterf(F,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,n.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function he(F,C){let $=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",S));let se=C.source,ce=u.get(se);ce===void 0&&(ce={},u.set(se,ce));let ne=L(C);if(ne!==F.__cacheKey){ce[ne]===void 0&&(ce[ne]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ce[ne].usedTimes++;let Xe=ce[F.__cacheKey];Xe!==void 0&&(ce[F.__cacheKey].usedTimes--,Xe.usedTimes===0&&_(C)),F.__cacheKey=ne,F.__webglTexture=ce[ne].texture}return $}function fe(F,C,$){return Math.floor(Math.floor(F/$)/C)}function ve(F,C,$,se){let ne=F.updateRanges;if(ne.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,C.width,C.height,$,se,C.data);else{ne.sort((ge,Le)=>ge.start-Le.start);let Xe=0;for(let ge=1;ge<ne.length;ge++){let Le=ne[Xe],Ze=ne[ge],qe=Le.start+Le.count,Ee=fe(Ze.start,C.width,4),lt=fe(Le.start,C.width,4);Ze.start<=qe+1&&Ee===lt&&fe(Ze.start+Ze.count-1,C.width,4)===Ee?Le.count=Math.max(Le.count,Ze.start+Ze.count-Le.start):(++Xe,ne[Xe]=Ze)}ne.length=Xe+1;let _e=r.getParameter(r.UNPACK_ROW_LENGTH),Ge=r.getParameter(r.UNPACK_SKIP_PIXELS),We=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,C.width);for(let ge=0,Le=ne.length;ge<Le;ge++){let Ze=ne[ge],qe=Math.floor(Ze.start/4),Ee=Math.ceil(Ze.count/4),lt=qe%C.width,G=Math.floor(qe/C.width),xe=Ee,we=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,lt),r.pixelStorei(r.UNPACK_SKIP_ROWS,G),t.texSubImage2D(r.TEXTURE_2D,0,lt,G,xe,we,$,se,C.data)}F.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,_e),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ge),r.pixelStorei(r.UNPACK_SKIP_ROWS,We)}}function q(F,C,$){let se=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(se=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(se=r.TEXTURE_3D);let ce=he(F,C),ne=C.source;t.bindTexture(se,F.__webglTexture,r.TEXTURE0+$);let Xe=i.get(ne);if(ne.version!==Xe.__version||ce===!0){t.activeTexture(r.TEXTURE0+$);let _e=yt.getPrimaries(yt.workingColorSpace),Ge=C.colorSpace===_s?null:yt.getPrimaries(C.colorSpace),We=C.colorSpace===_s||_e===Ge?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let ge=g(C.image,!1,n.maxTextureSize);ge=gi(C,ge);let Le=s.convert(C.format,C.colorSpace),Ze=s.convert(C.type),qe=v(C.internalFormat,Le,Ze,C.colorSpace,C.isVideoTexture);J(se,C);let Ee,lt=C.mipmaps,G=C.isVideoTexture!==!0,xe=Xe.__version===void 0||ce===!0,we=ne.dataReady,Be=M(C,ge);if(C.isDepthTexture)qe=y(C.format===ba,C.type),xe&&(G?t.texStorage2D(r.TEXTURE_2D,1,qe,ge.width,ge.height):t.texImage2D(r.TEXTURE_2D,0,qe,ge.width,ge.height,0,Le,Ze,null));else if(C.isDataTexture)if(lt.length>0){G&&xe&&t.texStorage2D(r.TEXTURE_2D,Be,qe,lt[0].width,lt[0].height);for(let ue=0,ae=lt.length;ue<ae;ue++)Ee=lt[ue],G?we&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,Ee.width,Ee.height,Le,Ze,Ee.data):t.texImage2D(r.TEXTURE_2D,ue,qe,Ee.width,Ee.height,0,Le,Ze,Ee.data);C.generateMipmaps=!1}else G?(xe&&t.texStorage2D(r.TEXTURE_2D,Be,qe,ge.width,ge.height),we&&ve(C,ge,Le,Ze)):t.texImage2D(r.TEXTURE_2D,0,qe,ge.width,ge.height,0,Le,Ze,ge.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){G&&xe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Be,qe,lt[0].width,lt[0].height,ge.depth);for(let ue=0,ae=lt.length;ue<ae;ue++)if(Ee=lt[ue],C.format!==en)if(Le!==null)if(G){if(we)if(C.layerUpdates.size>0){let Ve=Vu(Ee.width,Ee.height,C.format,C.type);for(let at of C.layerUpdates){let Xt=Ee.data.subarray(at*Ve/Ee.data.BYTES_PER_ELEMENT,(at+1)*Ve/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,at,Ee.width,Ee.height,1,Le,Xt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,Ee.width,Ee.height,ge.depth,Le,Ee.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ue,qe,Ee.width,Ee.height,ge.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?we&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,Ee.width,Ee.height,ge.depth,Le,Ze,Ee.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ue,qe,Ee.width,Ee.height,ge.depth,0,Le,Ze,Ee.data)}else{G&&xe&&t.texStorage2D(r.TEXTURE_2D,Be,qe,lt[0].width,lt[0].height);for(let ue=0,ae=lt.length;ue<ae;ue++)Ee=lt[ue],C.format!==en?Le!==null?G?we&&t.compressedTexSubImage2D(r.TEXTURE_2D,ue,0,0,Ee.width,Ee.height,Le,Ee.data):t.compressedTexImage2D(r.TEXTURE_2D,ue,qe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?we&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,Ee.width,Ee.height,Le,Ze,Ee.data):t.texImage2D(r.TEXTURE_2D,ue,qe,Ee.width,Ee.height,0,Le,Ze,Ee.data)}else if(C.isDataArrayTexture)if(G){if(xe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Be,qe,ge.width,ge.height,ge.depth),we)if(C.layerUpdates.size>0){let ue=Vu(ge.width,ge.height,C.format,C.type);for(let ae of C.layerUpdates){let Ve=ge.data.subarray(ae*ue/ge.data.BYTES_PER_ELEMENT,(ae+1)*ue/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ae,ge.width,ge.height,1,Le,Ze,Ve)}C.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Le,Ze,ge.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,qe,ge.width,ge.height,ge.depth,0,Le,Ze,ge.data);else if(C.isData3DTexture)G?(xe&&t.texStorage3D(r.TEXTURE_3D,Be,qe,ge.width,ge.height,ge.depth),we&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Le,Ze,ge.data)):t.texImage3D(r.TEXTURE_3D,0,qe,ge.width,ge.height,ge.depth,0,Le,Ze,ge.data);else if(C.isFramebufferTexture){if(xe)if(G)t.texStorage2D(r.TEXTURE_2D,Be,qe,ge.width,ge.height);else{let ue=ge.width,ae=ge.height;for(let Ve=0;Ve<Be;Ve++)t.texImage2D(r.TEXTURE_2D,Ve,qe,ue,ae,0,Le,Ze,null),ue>>=1,ae>>=1}}else if(lt.length>0){if(G&&xe){let ue=ai(lt[0]);t.texStorage2D(r.TEXTURE_2D,Be,qe,ue.width,ue.height)}for(let ue=0,ae=lt.length;ue<ae;ue++)Ee=lt[ue],G?we&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,Le,Ze,Ee):t.texImage2D(r.TEXTURE_2D,ue,qe,Le,Ze,Ee);C.generateMipmaps=!1}else if(G){if(xe){let ue=ai(ge);t.texStorage2D(r.TEXTURE_2D,Be,qe,ue.width,ue.height)}we&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Le,Ze,ge)}else t.texImage2D(r.TEXTURE_2D,0,qe,Le,Ze,ge);x(C)&&m(se),Xe.__version=ne.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function ee(F,C,$){if(C.image.length!==6)return;let se=he(F,C),ce=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+$);let ne=i.get(ce);if(ce.version!==ne.__version||se===!0){t.activeTexture(r.TEXTURE0+$);let Xe=yt.getPrimaries(yt.workingColorSpace),_e=C.colorSpace===_s?null:yt.getPrimaries(C.colorSpace),Ge=C.colorSpace===_s||Xe===_e?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let We=C.isCompressedTexture||C.image[0].isCompressedTexture,ge=C.image[0]&&C.image[0].isDataTexture,Le=[];for(let ae=0;ae<6;ae++)!We&&!ge?Le[ae]=g(C.image[ae],!0,n.maxCubemapSize):Le[ae]=ge?C.image[ae].image:C.image[ae],Le[ae]=gi(C,Le[ae]);let Ze=Le[0],qe=s.convert(C.format,C.colorSpace),Ee=s.convert(C.type),lt=v(C.internalFormat,qe,Ee,C.colorSpace),G=C.isVideoTexture!==!0,xe=ne.__version===void 0||se===!0,we=ce.dataReady,Be=M(C,Ze);J(r.TEXTURE_CUBE_MAP,C);let ue;if(We){G&&xe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Be,lt,Ze.width,Ze.height);for(let ae=0;ae<6;ae++){ue=Le[ae].mipmaps;for(let Ve=0;Ve<ue.length;Ve++){let at=ue[Ve];C.format!==en?qe!==null?G?we&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve,0,0,at.width,at.height,qe,at.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve,lt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve,0,0,at.width,at.height,qe,Ee,at.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve,lt,at.width,at.height,0,qe,Ee,at.data)}}}else{if(ue=C.mipmaps,G&&xe){ue.length>0&&Be++;let ae=ai(Le[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Be,lt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(ge){G?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Le[ae].width,Le[ae].height,qe,Ee,Le[ae].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,lt,Le[ae].width,Le[ae].height,0,qe,Ee,Le[ae].data);for(let Ve=0;Ve<ue.length;Ve++){let Xt=ue[Ve].image[ae].image;G?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve+1,0,0,Xt.width,Xt.height,qe,Ee,Xt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve+1,lt,Xt.width,Xt.height,0,qe,Ee,Xt.data)}}else{G?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,qe,Ee,Le[ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,lt,qe,Ee,Le[ae]);for(let Ve=0;Ve<ue.length;Ve++){let at=ue[Ve];G?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve+1,0,0,qe,Ee,at.image[ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve+1,lt,qe,Ee,at.image[ae])}}}x(C)&&m(r.TEXTURE_CUBE_MAP),ne.__version=ce.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function ye(F,C,$,se,ce,ne){let Xe=s.convert($.format,$.colorSpace),_e=s.convert($.type),Ge=v($.internalFormat,Xe,_e,$.colorSpace),We=i.get(C),ge=i.get($);if(ge.__renderTarget=C,!We.__hasExternalTextures){let Le=Math.max(1,C.width>>ne),Ze=Math.max(1,C.height>>ne);ce===r.TEXTURE_3D||ce===r.TEXTURE_2D_ARRAY?t.texImage3D(ce,ne,Ge,Le,Ze,C.depth,0,Xe,_e,null):t.texImage2D(ce,ne,Ge,Le,Ze,0,Xe,_e,null)}t.bindFramebuffer(r.FRAMEBUFFER,F),Ue(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,ce,ge.__webglTexture,0,Ct(C)):(ce===r.TEXTURE_2D||ce>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,se,ce,ge.__webglTexture,ne),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Fe(F,C,$){if(r.bindRenderbuffer(r.RENDERBUFFER,F),C.depthBuffer){let se=C.depthTexture,ce=se&&se.isDepthTexture?se.type:null,ne=y(C.stencilBuffer,ce),Xe=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=Ct(C);Ue(C)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_e,ne,C.width,C.height):$?r.renderbufferStorageMultisample(r.RENDERBUFFER,_e,ne,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,ne,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Xe,r.RENDERBUFFER,F)}else{let se=C.textures;for(let ce=0;ce<se.length;ce++){let ne=se[ce],Xe=s.convert(ne.format,ne.colorSpace),_e=s.convert(ne.type),Ge=v(ne.internalFormat,Xe,_e,ne.colorSpace),We=Ct(C);$&&Ue(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,We,Ge,C.width,C.height):Ue(C)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,We,Ge,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,Ge,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ae(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=i.get(C.depthTexture);se.__renderTarget=C,(!se.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),D(C.depthTexture,0);let ce=se.__webglTexture,ne=Ct(C);if(C.depthTexture.format===Jr)Ue(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ce,0,ne):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ce,0);else if(C.depthTexture.format===ba)Ue(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ce,0,ne):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Qe(F){let C=i.get(F),$=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let se=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),se){let ce=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,se.removeEventListener("dispose",ce)};se.addEventListener("dispose",ce),C.__depthDisposeCallback=ce}C.__boundDepthTexture=se}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let se=F.texture.mipmaps;se&&se.length>0?Ae(C.__webglFramebuffer[0],F):Ae(C.__webglFramebuffer,F)}else if($){C.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[se]),C.__webglDepthbuffer[se]===void 0)C.__webglDepthbuffer[se]=r.createRenderbuffer(),Fe(C.__webglDepthbuffer[se],F,!1);else{let ce=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ne=C.__webglDepthbuffer[se];r.bindRenderbuffer(r.RENDERBUFFER,ne),r.framebufferRenderbuffer(r.FRAMEBUFFER,ce,r.RENDERBUFFER,ne)}}else{let se=F.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),Fe(C.__webglDepthbuffer,F,!1);else{let ce=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ne=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ne),r.framebufferRenderbuffer(r.FRAMEBUFFER,ce,r.RENDERBUFFER,ne)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function st(F,C,$){let se=i.get(F);C!==void 0&&ye(se.__webglFramebuffer,F,F.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),$!==void 0&&Qe(F)}function N(F){let C=F.texture,$=i.get(F),se=i.get(C);F.addEventListener("dispose",T);let ce=F.textures,ne=F.isWebGLCubeRenderTarget===!0,Xe=ce.length>1;if(Xe||(se.__webglTexture===void 0&&(se.__webglTexture=r.createTexture()),se.__version=C.version,a.memory.textures++),ne){$.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer[_e]=[];for(let Ge=0;Ge<C.mipmaps.length;Ge++)$.__webglFramebuffer[_e][Ge]=r.createFramebuffer()}else $.__webglFramebuffer[_e]=r.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer=[];for(let _e=0;_e<C.mipmaps.length;_e++)$.__webglFramebuffer[_e]=r.createFramebuffer()}else $.__webglFramebuffer=r.createFramebuffer();if(Xe)for(let _e=0,Ge=ce.length;_e<Ge;_e++){let We=i.get(ce[_e]);We.__webglTexture===void 0&&(We.__webglTexture=r.createTexture(),a.memory.textures++)}if(F.samples>0&&Ue(F)===!1){$.__webglMultisampledFramebuffer=r.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let _e=0;_e<ce.length;_e++){let Ge=ce[_e];$.__webglColorRenderbuffer[_e]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,$.__webglColorRenderbuffer[_e]);let We=s.convert(Ge.format,Ge.colorSpace),ge=s.convert(Ge.type),Le=v(Ge.internalFormat,We,ge,Ge.colorSpace,F.isXRRenderTarget===!0),Ze=Ct(F);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ze,Le,F.width,F.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.RENDERBUFFER,$.__webglColorRenderbuffer[_e])}r.bindRenderbuffer(r.RENDERBUFFER,null),F.depthBuffer&&($.__webglDepthRenderbuffer=r.createRenderbuffer(),Fe($.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ne){t.bindTexture(r.TEXTURE_CUBE_MAP,se.__webglTexture),J(r.TEXTURE_CUBE_MAP,C);for(let _e=0;_e<6;_e++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ge=0;Ge<C.mipmaps.length;Ge++)ye($.__webglFramebuffer[_e][Ge],F,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge);else ye($.__webglFramebuffer[_e],F,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);x(C)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Xe){for(let _e=0,Ge=ce.length;_e<Ge;_e++){let We=ce[_e],ge=i.get(We),Le=r.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Le=F.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Le,ge.__webglTexture),J(Le,We),ye($.__webglFramebuffer,F,We,r.COLOR_ATTACHMENT0+_e,Le,0),x(We)&&m(Le)}t.unbindTexture()}else{let _e=r.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(_e=F.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(_e,se.__webglTexture),J(_e,C),C.mipmaps&&C.mipmaps.length>0)for(let Ge=0;Ge<C.mipmaps.length;Ge++)ye($.__webglFramebuffer[Ge],F,C,r.COLOR_ATTACHMENT0,_e,Ge);else ye($.__webglFramebuffer,F,C,r.COLOR_ATTACHMENT0,_e,0);x(C)&&m(_e),t.unbindTexture()}F.depthBuffer&&Qe(F)}function it(F){let C=F.textures;for(let $=0,se=C.length;$<se;$++){let ce=C[$];if(x(ce)){let ne=b(F),Xe=i.get(ce).__webglTexture;t.bindTexture(ne,Xe),m(ne),t.unbindTexture()}}}let ze=[],De=[];function ke(F){if(F.samples>0){if(Ue(F)===!1){let C=F.textures,$=F.width,se=F.height,ce=r.COLOR_BUFFER_BIT,ne=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Xe=i.get(F),_e=C.length>1;if(_e)for(let We=0;We<C.length;We++)t.bindFramebuffer(r.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer);let Ge=F.texture.mipmaps;Ge&&Ge.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let We=0;We<C.length;We++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ce|=r.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ce|=r.STENCIL_BUFFER_BIT)),_e){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Xe.__webglColorRenderbuffer[We]);let ge=i.get(C[We]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ge,0)}r.blitFramebuffer(0,0,$,se,0,0,$,se,ce,r.NEAREST),c===!0&&(ze.length=0,De.length=0,ze.push(r.COLOR_ATTACHMENT0+We),F.depthBuffer&&F.resolveDepthBuffer===!1&&(ze.push(ne),De.push(ne),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,De)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),_e)for(let We=0;We<C.length;We++){t.bindFramebuffer(r.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.RENDERBUFFER,Xe.__webglColorRenderbuffer[We]);let ge=i.get(C[We]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+We,r.TEXTURE_2D,ge,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let C=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function Ct(F){return Math.min(n.maxSamples,F.samples)}function Ue(F){let C=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function nt(F){let C=a.render.frame;h.get(F)!==C&&(h.set(F,C),F.update())}function gi(F,C){let $=F.colorSpace,se=F.format,ce=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||$!==yi&&$!==_s&&(yt.getTransfer($)===Nt?(se!==en||ce!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),C}function ai(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=V,this.setTextureCube=O,this.rebindTextures=st,this.setupRenderTarget=N,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ue}function j_(r,e){function t(i,n=_s){let s,a=yt.getTransfer(n);if(i===Ti)return r.UNSIGNED_BYTE;if(i===_l)return r.UNSIGNED_SHORT_4_4_4_4;if(i===wl)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Eu)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Ru)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tu)return r.BYTE;if(i===Au)return r.SHORT;if(i===ga)return r.UNSIGNED_SHORT;if(i===yl)return r.INT;if(i===Wn)return r.UNSIGNED_INT;if(i===un)return r.FLOAT;if(i===qn)return r.HALF_FLOAT;if(i===Cu)return r.ALPHA;if(i===Iu)return r.RGB;if(i===en)return r.RGBA;if(i===Jr)return r.DEPTH_COMPONENT;if(i===ba)return r.DEPTH_STENCIL;if(i===Ml)return r.RED;if(i===Sl)return r.RED_INTEGER;if(i===Pu)return r.RG;if(i===Tl)return r.RG_INTEGER;if(i===Al)return r.RGBA_INTEGER;if(i===Fo||i===Oo||i===Bo||i===zo)if(a===Nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===El||i===Rl||i===Cl||i===Il)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===El)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Il)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pl||i===Ll||i===Dl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Pl||i===Ll)return a===Nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Dl)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===kl||i===Ul||i===Nl||i===Fl||i===Ol||i===Bl||i===zl||i===Hl||i===Vl||i===Gl||i===Wl||i===ql||i===Xl||i===jl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===kl)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ul)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nl)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fl)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ol)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zl)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hl)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vl)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gl)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wl)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jl)return a===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yl||i===Kl||i===$l)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Yl)return a===Nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jl||i===Zl||i===Ql||i===eh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Jl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ql)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xa?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var Y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K_=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $t({vertexShader:Y_,fragmentShader:K_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Tt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},id=class extends fs{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,g=typeof XRWebGLBinding<"u",x=new td,m={},b=t.getContextAttributes(),v=null,y=null,M=[],S=[],T=new Pe,A=null,_=new ni;_.viewport=new xt;let w=new ni;w.viewport=new xt;let E=[_,w],R=new ol,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=M[q];return ee===void 0&&(ee=new na,M[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=M[q];return ee===void 0&&(ee=new na,M[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=M[q];return ee===void 0&&(ee=new na,M[q]=ee),ee.getHandSpace()};function D(q){let ee=S.indexOf(q.inputSource);if(ee===-1)return;let ye=M[ee];ye!==void 0&&(ye.update(q.inputSource,q.frame,l||a),ye.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){n.removeEventListener("select",D),n.removeEventListener("selectstart",D),n.removeEventListener("selectend",D),n.removeEventListener("squeeze",D),n.removeEventListener("squeezestart",D),n.removeEventListener("squeezeend",D),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",V);for(let q=0;q<M.length;q++){let ee=S[q];ee!==null&&(S[q]=null,M[q].disconnect(ee))}I=null,L=null,x.reset();for(let q in m)delete m[q];e.setRenderTarget(v),d=null,u=null,f=null,n=null,y=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(n,t)),f},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(v=e.getRenderTarget(),n.addEventListener("select",D),n.addEventListener("selectstart",D),n.addEventListener("selectend",D),n.addEventListener("squeeze",D),n.addEventListener("squeezestart",D),n.addEventListener("squeezeend",D),n.addEventListener("end",U),n.addEventListener("inputsourceschange",V),b.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Fe=null,Ae=null;b.depth&&(Ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=b.stencil?ba:Jr,Fe=b.stencil?xa:Wn);let Qe={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Qe),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Ii(u.textureWidth,u.textureHeight,{format:en,type:Ti,depthTexture:new dr(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ye={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,t,ye),n.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ii(d.framebufferWidth,d.framebufferHeight,{format:en,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),ve.setContext(n),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(q){for(let ee=0;ee<q.removed.length;ee++){let ye=q.removed[ee],Fe=S.indexOf(ye);Fe>=0&&(S[Fe]=null,M[Fe].disconnect(ye))}for(let ee=0;ee<q.added.length;ee++){let ye=q.added[ee],Fe=S.indexOf(ye);if(Fe===-1){for(let Qe=0;Qe<M.length;Qe++)if(Qe>=S.length){S.push(ye),Fe=Qe;break}else if(S[Qe]===null){S[Qe]=ye,Fe=Qe;break}if(Fe===-1)break}let Ae=M[Fe];Ae&&Ae.connect(ye)}}let O=new k,z=new k;function W(q,ee,ye){O.setFromMatrixPosition(ee.matrixWorld),z.setFromMatrixPosition(ye.matrixWorld);let Fe=O.distanceTo(z),Ae=ee.projectionMatrix.elements,Qe=ye.projectionMatrix.elements,st=Ae[14]/(Ae[10]-1),N=Ae[14]/(Ae[10]+1),it=(Ae[9]+1)/Ae[5],ze=(Ae[9]-1)/Ae[5],De=(Ae[8]-1)/Ae[0],ke=(Qe[8]+1)/Qe[0],Ct=st*De,Ue=st*ke,nt=Fe/(-De+ke),gi=nt*-De;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(gi),q.translateZ(nt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ae[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let ai=st+nt,F=N+nt,C=Ct-gi,$=Ue+(Fe-gi),se=it*N/F*ai,ce=ze*N/F*ai;q.projectionMatrix.makePerspective(C,$,se,ce,ai,F),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function K(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let ee=q.near,ye=q.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(ye=x.depthFar)),R.near=w.near=_.near=ee,R.far=w.far=_.far=ye,(I!==R.near||L!==R.far)&&(n.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,L=R.far),R.layers.mask=q.layers.mask|6,_.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;let Fe=q.parent,Ae=R.cameras;K(R,Fe);for(let Qe=0;Qe<Ae.length;Qe++)K(Ae[Qe],Fe);Ae.length===2?W(R,_,w):R.projectionMatrix.copy(_.projectionMatrix),J(q,R,Fe)};function J(q,ee,ye){ye===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(ye.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=cr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(q){return m[q]};let he=null;function fe(q,ee){if(h=ee.getViewerPose(l||a),p=ee,h!==null){let ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Fe=!1;ye.length!==R.cameras.length&&(R.cameras.length=0,Fe=!0);for(let N=0;N<ye.length;N++){let it=ye[N],ze=null;if(d!==null)ze=d.getViewport(it);else{let ke=f.getViewSubImage(u,it);ze=ke.viewport,N===0&&(e.setRenderTargetTextures(y,ke.colorTexture,ke.depthStencilTexture),e.setRenderTarget(y))}let De=E[N];De===void 0&&(De=new ni,De.layers.enable(N),De.viewport=new xt,E[N]=De),De.matrix.fromArray(it.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(it.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(ze.x,ze.y,ze.width,ze.height),N===0&&(R.matrix.copy(De.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Fe===!0&&R.cameras.push(De)}let Ae=n.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let N=f.getDepthInformation(ye[0]);N&&N.isValid&&N.texture&&x.init(N,n.renderState)}if(Ae&&Ae.includes("camera-access")&&g){e.state.unbindTexture(),f=i.getBinding();for(let N=0;N<ye.length;N++){let it=ye[N].camera;if(it){let ze=m[it];ze||(ze=new yo,m[it]=ze);let De=f.getCameraImage(it);ze.sourceTexture=De}}}}for(let ye=0;ye<M.length;ye++){let Fe=S[ye],Ae=M[ye];Fe!==null&&Ae!==void 0&&Ae.update(Fe,ee,l||a)}he&&he(q,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),p=null}let ve=new Z0;ve.setAnimationLoop(fe),this.setAnimationLoop=function(q){he=q},this.dispose=function(){}}},Mr=new hn,$_=new Ye;function J_(r,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Ou(r)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function n(x,m,b,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(x,m):m.isMeshToonMaterial?(s(x,m),f(x,m)):m.isMeshPhongMaterial?(s(x,m),h(x,m)):m.isMeshStandardMaterial?(s(x,m),u(x,m),m.isMeshPhysicalMaterial&&d(x,m,y)):m.isMeshMatcapMaterial?(s(x,m),p(x,m)):m.isMeshDepthMaterial?s(x,m):m.isMeshDistanceMaterial?(s(x,m),g(x,m)):m.isMeshNormalMaterial?s(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?c(x,m,b,v):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Si&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Si&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let b=e.get(m),v=b.envMap,y=b.envMapRotation;v&&(x.envMap.value=v,Mr.copy(y),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),x.envMapRotation.value.setFromMatrix4($_.makeRotationFromEuler(Mr)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,b,v){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*b,x.scale.value=v*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,b){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Si&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let b=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Z_(r,e,t,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,v){let y=v.program;i.uniformBlockBinding(b,y)}function l(b,v){let y=n[b.id];y===void 0&&(p(b),y=h(b),n[b.id]=y,b.addEventListener("dispose",x));let M=v.program;i.updateUBOMapping(b,M);let S=e.render.frame;s[b.id]!==S&&(u(b),s[b.id]=S)}function h(b){let v=f();b.__bindingPointIndex=v;let y=r.createBuffer(),M=b.__size,S=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,M,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,y),y}function f(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let v=n[b.id],y=b.uniforms,M=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let S=0,T=y.length;S<T;S++){let A=Array.isArray(y[S])?y[S]:[y[S]];for(let _=0,w=A.length;_<w;_++){let E=A[_];if(d(E,S,_,M)===!0){let R=E.__offset,I=Array.isArray(E.value)?E.value:[E.value],L=0;for(let D=0;D<I.length;D++){let U=I[D],V=g(U);typeof U=="number"||typeof U=="boolean"?(E.__data[0]=U,r.bufferSubData(r.UNIFORM_BUFFER,R+L,E.__data)):U.isMatrix3?(E.__data[0]=U.elements[0],E.__data[1]=U.elements[1],E.__data[2]=U.elements[2],E.__data[3]=0,E.__data[4]=U.elements[3],E.__data[5]=U.elements[4],E.__data[6]=U.elements[5],E.__data[7]=0,E.__data[8]=U.elements[6],E.__data[9]=U.elements[7],E.__data[10]=U.elements[8],E.__data[11]=0):(U.toArray(E.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,R,E.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(b,v,y,M){let S=b.value,T=v+"_"+y;if(M[T]===void 0)return typeof S=="number"||typeof S=="boolean"?M[T]=S:M[T]=S.clone(),!0;{let A=M[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return M[T]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function p(b){let v=b.uniforms,y=0,M=16;for(let T=0,A=v.length;T<A;T++){let _=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,E=_.length;w<E;w++){let R=_[w],I=Array.isArray(R.value)?R.value:[R.value];for(let L=0,D=I.length;L<D;L++){let U=I[L],V=g(U),O=y%M,z=O%V.boundary,W=O+z;y+=z,W!==0&&M-W<V.storage&&(y+=M-W),R.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=V.storage}}}let S=y%M;return S>0&&(y+=M-S),b.__size=y,b.__cache={},this}function g(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function x(b){let v=b.target;v.removeEventListener("dispose",x);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),r.deleteBuffer(n[v.id]),delete n[v.id],delete s[v.id]}function m(){for(let b in n)r.deleteBuffer(n[b]);a=[],n={},s={}}return{bind:c,update:l,dispose:m}}var ah=class{constructor(e={}){let{canvas:t=v0(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Ut;let S=0,T=0,A=null,_=-1,w=null,E=new xt,R=new xt,I=null,L=new Re(0),D=0,U=t.width,V=t.height,O=1,z=null,W=null,K=new xt(0,0,U,V),J=new xt(0,0,U,V),he=!1,fe=new Ns,ve=!1,q=!1,ee=new Ye,ye=new k,Fe=new xt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function st(){return A===null?O:1}let N=i;function it(P,X){return t.getContext(P,X)}try{let P={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",ue,!1),N===null){let X="webgl2";if(N=it(X,P),N===null)throw it(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ze,De,ke,Ct,Ue,nt,gi,ai,F,C,$,se,ce,ne,Xe,_e,Ge,We,ge,Le,Ze,qe,Ee,lt;function G(){ze=new gy(N),ze.init(),qe=new j_(N,ze),De=new ly(N,ze,e,qe),ke=new q_(N,ze),De.reversedDepthBuffer&&u&&ke.buffers.depth.setReversed(!0),Ct=new vy(N),Ue=new L_,nt=new X_(N,ze,ke,Ue,De,qe,Ct),gi=new fy(y),ai=new my(y),F=new Tb(N),Ee=new oy(N,F),C=new xy(N,F,Ct,Ee),$=new _y(N,C,F,Ct),ge=new yy(N,De,nt),_e=new hy(Ue),se=new P_(y,gi,ai,ze,De,Ee,_e),ce=new J_(y,Ue),ne=new k_,Xe=new z_(ze),We=new ay(y,gi,ai,ke,$,d,c),Ge=new G_(y,$,De),lt=new Z_(N,Ct,De,ke),Le=new cy(N,ze,Ct),Ze=new by(N,ze,Ct),Ct.programs=se.programs,y.capabilities=De,y.extensions=ze,y.properties=Ue,y.renderLists=ne,y.shadowMap=Ge,y.state=ke,y.info=Ct}G();let xe=new id(y,N);this.xr=xe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let P=ze.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ze.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(U,V,!1))},this.getSize=function(P){return P.set(U,V)},this.setSize=function(P,X,Z=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,V=X,t.width=Math.floor(P*O),t.height=Math.floor(X*O),Z===!0&&(t.style.width=P+"px",t.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(U*O,V*O).floor()},this.setDrawingBufferSize=function(P,X,Z){U=P,V=X,O=Z,t.width=Math.floor(P*Z),t.height=Math.floor(X*Z),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(E)},this.getViewport=function(P){return P.copy(K)},this.setViewport=function(P,X,Z,Q){P.isVector4?K.set(P.x,P.y,P.z,P.w):K.set(P,X,Z,Q),ke.viewport(E.copy(K).multiplyScalar(O).round())},this.getScissor=function(P){return P.copy(J)},this.setScissor=function(P,X,Z,Q){P.isVector4?J.set(P.x,P.y,P.z,P.w):J.set(P,X,Z,Q),ke.scissor(R.copy(J).multiplyScalar(O).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(P){ke.setScissorTest(he=P)},this.setOpaqueSort=function(P){z=P},this.setTransparentSort=function(P){W=P},this.getClearColor=function(P){return P.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,Z=!0){let Q=0;if(P){let j=!1;if(A!==null){let de=A.texture.format;j=de===Al||de===Tl||de===Sl}if(j){let de=A.texture.type,Ie=de===Ti||de===Wn||de===ga||de===xa||de===_l||de===wl,He=We.getClearColor(),Oe=We.getClearAlpha(),$e=He.r,et=He.g,je=He.b;Ie?(p[0]=$e,p[1]=et,p[2]=je,p[3]=Oe,N.clearBufferuiv(N.COLOR,0,p)):(g[0]=$e,g[1]=et,g[2]=je,g[3]=Oe,N.clearBufferiv(N.COLOR,0,g))}else Q|=N.COLOR_BUFFER_BIT}X&&(Q|=N.DEPTH_BUFFER_BIT),Z&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),We.dispose(),ne.dispose(),Xe.dispose(),Ue.dispose(),gi.dispose(),ai.dispose(),$.dispose(),Ee.dispose(),lt.dispose(),se.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Un),xe.removeEventListener("sessionend",Hp),Js.stop()};function we(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=Ct.autoReset,X=Ge.enabled,Z=Ge.autoUpdate,Q=Ge.needsUpdate,j=Ge.type;G(),Ct.autoReset=P,Ge.enabled=X,Ge.autoUpdate=Z,Ge.needsUpdate=Q,Ge.type=j}function ue(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ae(P){let X=P.target;X.removeEventListener("dispose",ae),Ve(X)}function Ve(P){at(P),Ue.remove(P)}function at(P){let X=Ue.get(P).programs;X!==void 0&&(X.forEach(function(Z){se.releaseProgram(Z)}),P.isShaderMaterial&&se.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,Z,Q,j,de){X===null&&(X=Ae);let Ie=j.isMesh&&j.matrixWorld.determinant()<0,He=jg(P,X,Z,Q,j);ke.setMaterial(Q,Ie);let Oe=Z.index,$e=1;if(Q.wireframe===!0){if(Oe=C.getWireframeAttribute(Z),Oe===void 0)return;$e=2}let et=Z.drawRange,je=Z.attributes.position,vt=et.start*$e,zt=(et.start+et.count)*$e;de!==null&&(vt=Math.max(vt,de.start*$e),zt=Math.min(zt,(de.start+de.count)*$e)),Oe!==null?(vt=Math.max(vt,0),zt=Math.min(zt,Oe.count)):je!=null&&(vt=Math.max(vt,0),zt=Math.min(zt,je.count));let ii=zt-vt;if(ii<0||ii===1/0)return;Ee.setup(j,Q,He,Z,Oe);let jt,Wt=Le;if(Oe!==null&&(jt=F.get(Oe),Wt=Ze,Wt.setIndex(jt)),j.isMesh)Q.wireframe===!0?(ke.setLineWidth(Q.wireframeLinewidth*st()),Wt.setMode(N.LINES)):Wt.setMode(N.TRIANGLES);else if(j.isLine){let Ke=Q.linewidth;Ke===void 0&&(Ke=1),ke.setLineWidth(Ke*st()),j.isLineSegments?Wt.setMode(N.LINES):j.isLineLoop?Wt.setMode(N.LINE_LOOP):Wt.setMode(N.LINE_STRIP)}else j.isPoints?Wt.setMode(N.POINTS):j.isSprite&&Wt.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Wt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))Wt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ke=j._multiDrawStarts,Qt=j._multiDrawCounts,St=j._multiDrawCount,$i=Oe?F.get(Oe).bytesPerElement:1,kr=Ue.get(Q).currentProgram.getUniforms();for(let Ji=0;Ji<St;Ji++)kr.setValue(N,"_gl_DrawID",Ji),Wt.render(Ke[Ji]/$i,Qt[Ji])}else if(j.isInstancedMesh)Wt.renderInstances(vt,ii,j.count);else if(Z.isInstancedBufferGeometry){let Ke=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Qt=Math.min(Z.instanceCount,Ke);Wt.renderInstances(vt,ii,Qt)}else Wt.render(vt,ii)};function Xt(P,X,Z){P.transparent===!0&&P.side===rt&&P.forceSinglePass===!1?(P.side=Si,P.needsUpdate=!0,lc(P,X,Z),P.side=Sn,P.needsUpdate=!0,lc(P,X,Z),P.side=rt):lc(P,X,Z)}this.compile=function(P,X,Z=null){Z===null&&(Z=P),m=Xe.get(Z),m.init(X),v.push(m),Z.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),P!==Z&&P.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();let Q=new Set;return P.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let de=j.material;if(de)if(Array.isArray(de))for(let Ie=0;Ie<de.length;Ie++){let He=de[Ie];Xt(He,Z,j),Q.add(He)}else Xt(de,Z,j),Q.add(de)}),m=v.pop(),Q},this.compileAsync=function(P,X,Z=null){let Q=this.compile(P,X,Z);return new Promise(j=>{function de(){if(Q.forEach(function(Ie){Ue.get(Ie).currentProgram.isReady()&&Q.delete(Ie)}),Q.size===0){j(P);return}setTimeout(de,10)}ze.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Pt=null;function ns(P){Pt&&Pt(P)}function Un(){Js.stop()}function Hp(){Js.start()}let Js=new Z0;Js.setAnimationLoop(ns),typeof self<"u"&&Js.setContext(self),this.setAnimationLoop=function(P){Pt=P,xe.setAnimationLoop(P),P===null?Js.stop():Js.start()},xe.addEventListener("sessionstart",Un),xe.addEventListener("sessionend",Hp),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(X),X=xe.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,X,A),m=Xe.get(P,v.length),m.init(X),v.push(m),ee.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),fe.setFromProjectionMatrix(ee,wn,X.reversedDepth),q=this.localClippingEnabled,ve=_e.init(this.clippingPlanes,q),x=ne.get(P,b.length),x.init(),b.push(x),xe.enabled===!0&&xe.isPresenting===!0){let de=y.xr.getDepthSensingMesh();de!==null&&Rf(de,X,-1/0,y.sortObjects)}Rf(P,X,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(z,W),Qe=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Qe&&We.addToRenderList(x,P),this.info.render.frame++,ve===!0&&_e.beginShadows();let Z=m.state.shadowsArray;Ge.render(Z,P,X),ve===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=x.opaque,j=x.transmissive;if(m.setupLights(),X.isArrayCamera){let de=X.cameras;if(j.length>0)for(let Ie=0,He=de.length;Ie<He;Ie++){let Oe=de[Ie];Gp(Q,j,P,Oe)}Qe&&We.render(P);for(let Ie=0,He=de.length;Ie<He;Ie++){let Oe=de[Ie];Vp(x,P,Oe,Oe.viewport)}}else j.length>0&&Gp(Q,j,P,X),Qe&&We.render(P),Vp(x,P,X);A!==null&&T===0&&(nt.updateMultisampleRenderTarget(A),nt.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(y,P,X),Ee.resetDefaultState(),_=-1,w=null,v.pop(),v.length>0?(m=v[v.length-1],ve===!0&&_e.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function Rf(P,X,Z,Q){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||fe.intersectsSprite(P)){Q&&Fe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ee);let Ie=$.update(P),He=P.material;He.visible&&x.push(P,Ie,He,Z,Fe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||fe.intersectsObject(P))){let Ie=$.update(P),He=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Fe.copy(P.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Fe.copy(Ie.boundingSphere.center)),Fe.applyMatrix4(P.matrixWorld).applyMatrix4(ee)),Array.isArray(He)){let Oe=Ie.groups;for(let $e=0,et=Oe.length;$e<et;$e++){let je=Oe[$e],vt=He[je.materialIndex];vt&&vt.visible&&x.push(P,Ie,vt,Z,Fe.z,je)}}else He.visible&&x.push(P,Ie,He,Z,Fe.z,null)}}let de=P.children;for(let Ie=0,He=de.length;Ie<He;Ie++)Rf(de[Ie],X,Z,Q)}function Vp(P,X,Z,Q){let j=P.opaque,de=P.transmissive,Ie=P.transparent;m.setupLightsView(Z),ve===!0&&_e.setGlobalState(y.clippingPlanes,Z),Q&&ke.viewport(E.copy(Q)),j.length>0&&cc(j,X,Z),de.length>0&&cc(de,X,Z),Ie.length>0&&cc(Ie,X,Z),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function Gp(P,X,Z,Q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Q.id]===void 0&&(m.state.transmissionRenderTarget[Q.id]=new Ii(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?qn:Ti,minFilter:zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let de=m.state.transmissionRenderTarget[Q.id],Ie=Q.viewport||E;de.setSize(Ie.z*y.transmissionResolutionScale,Ie.w*y.transmissionResolutionScale);let He=y.getRenderTarget(),Oe=y.getActiveCubeFace(),$e=y.getActiveMipmapLevel();y.setRenderTarget(de),y.getClearColor(L),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear(),Qe&&We.render(Z);let et=y.toneMapping;y.toneMapping=ys;let je=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),m.setupLightsView(Q),ve===!0&&_e.setGlobalState(y.clippingPlanes,Q),cc(P,Z,Q),nt.updateMultisampleRenderTarget(de),nt.updateRenderTargetMipmap(de),ze.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let zt=0,ii=X.length;zt<ii;zt++){let jt=X[zt],Wt=jt.object,Ke=jt.geometry,Qt=jt.material,St=jt.group;if(Qt.side===rt&&Wt.layers.test(Q.layers)){let $i=Qt.side;Qt.side=Si,Qt.needsUpdate=!0,Wp(Wt,Z,Q,Ke,Qt,St),Qt.side=$i,Qt.needsUpdate=!0,vt=!0}}vt===!0&&(nt.updateMultisampleRenderTarget(de),nt.updateRenderTargetMipmap(de))}y.setRenderTarget(He,Oe,$e),y.setClearColor(L,D),je!==void 0&&(Q.viewport=je),y.toneMapping=et}function cc(P,X,Z){let Q=X.isScene===!0?X.overrideMaterial:null;for(let j=0,de=P.length;j<de;j++){let Ie=P[j],He=Ie.object,Oe=Ie.geometry,$e=Ie.group,et=Ie.material;et.allowOverride===!0&&Q!==null&&(et=Q),He.layers.test(Z.layers)&&Wp(He,X,Z,Oe,et,$e)}}function Wp(P,X,Z,Q,j,de){P.onBeforeRender(y,X,Z,Q,j,de),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(y,X,Z,Q,P,de),j.transparent===!0&&j.side===rt&&j.forceSinglePass===!1?(j.side=Si,j.needsUpdate=!0,y.renderBufferDirect(Z,X,Q,j,P,de),j.side=Sn,j.needsUpdate=!0,y.renderBufferDirect(Z,X,Q,j,P,de),j.side=rt):y.renderBufferDirect(Z,X,Q,j,P,de),P.onAfterRender(y,X,Z,Q,j,de)}function lc(P,X,Z){X.isScene!==!0&&(X=Ae);let Q=Ue.get(P),j=m.state.lights,de=m.state.shadowsArray,Ie=j.state.version,He=se.getParameters(P,j.state,de,X,Z),Oe=se.getProgramCacheKey(He),$e=Q.programs;Q.environment=P.isMeshStandardMaterial?X.environment:null,Q.fog=X.fog,Q.envMap=(P.isMeshStandardMaterial?ai:gi).get(P.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,$e===void 0&&(P.addEventListener("dispose",ae),$e=new Map,Q.programs=$e);let et=$e.get(Oe);if(et!==void 0){if(Q.currentProgram===et&&Q.lightsStateVersion===Ie)return Xp(P,He),et}else He.uniforms=se.getUniforms(P),P.onBeforeCompile(He,y),et=se.acquireProgram(He,Oe),$e.set(Oe,et),Q.uniforms=He.uniforms;let je=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(je.clippingPlanes=_e.uniform),Xp(P,He),Q.needsLights=Kg(P),Q.lightsStateVersion=Ie,Q.needsLights&&(je.ambientLightColor.value=j.state.ambient,je.lightProbe.value=j.state.probe,je.directionalLights.value=j.state.directional,je.directionalLightShadows.value=j.state.directionalShadow,je.spotLights.value=j.state.spot,je.spotLightShadows.value=j.state.spotShadow,je.rectAreaLights.value=j.state.rectArea,je.ltc_1.value=j.state.rectAreaLTC1,je.ltc_2.value=j.state.rectAreaLTC2,je.pointLights.value=j.state.point,je.pointLightShadows.value=j.state.pointShadow,je.hemisphereLights.value=j.state.hemi,je.directionalShadowMap.value=j.state.directionalShadowMap,je.directionalShadowMatrix.value=j.state.directionalShadowMatrix,je.spotShadowMap.value=j.state.spotShadowMap,je.spotLightMatrix.value=j.state.spotLightMatrix,je.spotLightMap.value=j.state.spotLightMap,je.pointShadowMap.value=j.state.pointShadowMap,je.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.currentProgram=et,Q.uniformsList=null,et}function qp(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=wa.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function Xp(P,X){let Z=Ue.get(P);Z.outputColorSpace=X.outputColorSpace,Z.batching=X.batching,Z.batchingColor=X.batchingColor,Z.instancing=X.instancing,Z.instancingColor=X.instancingColor,Z.instancingMorph=X.instancingMorph,Z.skinning=X.skinning,Z.morphTargets=X.morphTargets,Z.morphNormals=X.morphNormals,Z.morphColors=X.morphColors,Z.morphTargetsCount=X.morphTargetsCount,Z.numClippingPlanes=X.numClippingPlanes,Z.numIntersection=X.numClipIntersection,Z.vertexAlphas=X.vertexAlphas,Z.vertexTangents=X.vertexTangents,Z.toneMapping=X.toneMapping}function jg(P,X,Z,Q,j){X.isScene!==!0&&(X=Ae),nt.resetTextureUnits();let de=X.fog,Ie=Q.isMeshStandardMaterial?X.environment:null,He=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:yi,Oe=(Q.isMeshStandardMaterial?ai:gi).get(Q.envMap||Ie),$e=Q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,et=!!Z.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),je=!!Z.morphAttributes.position,vt=!!Z.morphAttributes.normal,zt=!!Z.morphAttributes.color,ii=ys;Q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ii=y.toneMapping);let jt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Wt=jt!==void 0?jt.length:0,Ke=Ue.get(Q),Qt=m.state.lights;if(ve===!0&&(q===!0||P!==w)){let Ui=P===w&&Q.id===_;_e.setState(Q,P,Ui)}let St=!1;Q.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Qt.state.version||Ke.outputColorSpace!==He||j.isBatchedMesh&&Ke.batching===!1||!j.isBatchedMesh&&Ke.batching===!0||j.isBatchedMesh&&Ke.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ke.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ke.instancing===!1||!j.isInstancedMesh&&Ke.instancing===!0||j.isSkinnedMesh&&Ke.skinning===!1||!j.isSkinnedMesh&&Ke.skinning===!0||j.isInstancedMesh&&Ke.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ke.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ke.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ke.instancingMorph===!1&&j.morphTexture!==null||Ke.envMap!==Oe||Q.fog===!0&&Ke.fog!==de||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==_e.numPlanes||Ke.numIntersection!==_e.numIntersection)||Ke.vertexAlphas!==$e||Ke.vertexTangents!==et||Ke.morphTargets!==je||Ke.morphNormals!==vt||Ke.morphColors!==zt||Ke.toneMapping!==ii||Ke.morphTargetsCount!==Wt)&&(St=!0):(St=!0,Ke.__version=Q.version);let $i=Ke.currentProgram;St===!0&&($i=lc(Q,X,j));let kr=!1,Ji=!1,qa=!1,ei=$i.getUniforms(),an=Ke.uniforms;if(ke.useProgram($i.program)&&(kr=!0,Ji=!0,qa=!0),Q.id!==_&&(_=Q.id,Ji=!0),kr||w!==P){ke.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ei.setValue(N,"projectionMatrix",P.projectionMatrix),ei.setValue(N,"viewMatrix",P.matrixWorldInverse);let Gi=ei.map.cameraPosition;Gi!==void 0&&Gi.setValue(N,ye.setFromMatrixPosition(P.matrixWorld)),De.logarithmicDepthBuffer&&ei.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ei.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,Ji=!0,qa=!0)}if(j.isSkinnedMesh){ei.setOptional(N,j,"bindMatrix"),ei.setOptional(N,j,"bindMatrixInverse");let Ui=j.skeleton;Ui&&(Ui.boneTexture===null&&Ui.computeBoneTexture(),ei.setValue(N,"boneTexture",Ui.boneTexture,nt))}j.isBatchedMesh&&(ei.setOptional(N,j,"batchingTexture"),ei.setValue(N,"batchingTexture",j._matricesTexture,nt),ei.setOptional(N,j,"batchingIdTexture"),ei.setValue(N,"batchingIdTexture",j._indirectTexture,nt),ei.setOptional(N,j,"batchingColorTexture"),j._colorsTexture!==null&&ei.setValue(N,"batchingColorTexture",j._colorsTexture,nt));let on=Z.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&ge.update(j,Z,$i),(Ji||Ke.receiveShadow!==j.receiveShadow)&&(Ke.receiveShadow=j.receiveShadow,ei.setValue(N,"receiveShadow",j.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(an.envMap.value=Oe,an.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&X.environment!==null&&(an.envMapIntensity.value=X.environmentIntensity),Ji&&(ei.setValue(N,"toneMappingExposure",y.toneMappingExposure),Ke.needsLights&&Yg(an,qa),de&&Q.fog===!0&&ce.refreshFogUniforms(an,de),ce.refreshMaterialUniforms(an,Q,O,V,m.state.transmissionRenderTarget[P.id]),wa.upload(N,qp(Ke),an,nt)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(wa.upload(N,qp(Ke),an,nt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ei.setValue(N,"center",j.center),ei.setValue(N,"modelViewMatrix",j.modelViewMatrix),ei.setValue(N,"normalMatrix",j.normalMatrix),ei.setValue(N,"modelMatrix",j.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Ui=Q.uniformsGroups;for(let Gi=0,Cf=Ui.length;Gi<Cf;Gi++){let Zs=Ui[Gi];lt.update(Zs,$i),lt.bind(Zs,$i)}}return $i}function Yg(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function Kg(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,X,Z){let Q=Ue.get(P);Q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ue.get(P.texture).__webglTexture=X,Ue.get(P.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:Z,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){let Z=Ue.get(P);Z.__webglFramebuffer=X,Z.__useDefaultFramebuffer=X===void 0};let $g=N.createFramebuffer();this.setRenderTarget=function(P,X=0,Z=0){A=P,S=X,T=Z;let Q=!0,j=null,de=!1,Ie=!1;if(P){let Oe=Ue.get(P);if(Oe.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(Oe.__webglFramebuffer===void 0)nt.setupRenderTarget(P);else if(Oe.__hasExternalTextures)nt.rebindTextures(P,Ue.get(P.texture).__webglTexture,Ue.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let je=P.depthTexture;if(Oe.__boundDepthTexture!==je){if(je!==null&&Ue.has(je)&&(P.width!==je.image.width||P.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(P)}}let $e=P.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ie=!0);let et=Ue.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(et[X])?j=et[X][Z]:j=et[X],de=!0):P.samples>0&&nt.useMultisampledRTT(P)===!1?j=Ue.get(P).__webglMultisampledFramebuffer:Array.isArray(et)?j=et[Z]:j=et,E.copy(P.viewport),R.copy(P.scissor),I=P.scissorTest}else E.copy(K).multiplyScalar(O).floor(),R.copy(J).multiplyScalar(O).floor(),I=he;if(Z!==0&&(j=$g),ke.bindFramebuffer(N.FRAMEBUFFER,j)&&Q&&ke.drawBuffers(P,j),ke.viewport(E),ke.scissor(R),ke.setScissorTest(I),de){let Oe=Ue.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,Oe.__webglTexture,Z)}else if(Ie){let Oe=X;for(let $e=0;$e<P.textures.length;$e++){let et=Ue.get(P.textures[$e]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+$e,et.__webglTexture,Z,Oe)}}else if(P!==null&&Z!==0){let Oe=Ue.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Oe.__webglTexture,Z)}_=-1},this.readRenderTargetPixels=function(P,X,Z,Q,j,de,Ie,He=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe){ke.bindFramebuffer(N.FRAMEBUFFER,Oe);try{let $e=P.textures[He],et=$e.format,je=$e.type;if(!De.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-Q&&Z>=0&&Z<=P.height-j&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+He),N.readPixels(X,Z,Q,j,qe.convert(et),qe.convert(je),de))}finally{let $e=A!==null?Ue.get(A).__webglFramebuffer:null;ke.bindFramebuffer(N.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(P,X,Z,Q,j,de,Ie,He=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe)if(X>=0&&X<=P.width-Q&&Z>=0&&Z<=P.height-j){ke.bindFramebuffer(N.FRAMEBUFFER,Oe);let $e=P.textures[He],et=$e.format,je=$e.type;if(!De.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.bufferData(N.PIXEL_PACK_BUFFER,de.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+He),N.readPixels(X,Z,Q,j,qe.convert(et),qe.convert(je),0);let zt=A!==null?Ue.get(A).__webglFramebuffer:null;ke.bindFramebuffer(N.FRAMEBUFFER,zt);let ii=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await y0(N,ii,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,de),N.deleteBuffer(vt),N.deleteSync(ii),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,Z=0){let Q=Math.pow(2,-Z),j=Math.floor(P.image.width*Q),de=Math.floor(P.image.height*Q),Ie=X!==null?X.x:0,He=X!==null?X.y:0;nt.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,Ie,He,j,de),ke.unbindTexture()};let Jg=N.createFramebuffer(),Zg=N.createFramebuffer();this.copyTextureToTexture=function(P,X,Z=null,Q=null,j=0,de=null){de===null&&(j!==0?(Qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=j,j=0):de=0);let Ie,He,Oe,$e,et,je,vt,zt,ii,jt=P.isCompressedTexture?P.mipmaps[de]:P.image;if(Z!==null)Ie=Z.max.x-Z.min.x,He=Z.max.y-Z.min.y,Oe=Z.isBox3?Z.max.z-Z.min.z:1,$e=Z.min.x,et=Z.min.y,je=Z.isBox3?Z.min.z:0;else{let on=Math.pow(2,-j);Ie=Math.floor(jt.width*on),He=Math.floor(jt.height*on),P.isDataArrayTexture?Oe=jt.depth:P.isData3DTexture?Oe=Math.floor(jt.depth*on):Oe=1,$e=0,et=0,je=0}Q!==null?(vt=Q.x,zt=Q.y,ii=Q.z):(vt=0,zt=0,ii=0);let Wt=qe.convert(X.format),Ke=qe.convert(X.type),Qt;X.isData3DTexture?(nt.setTexture3D(X,0),Qt=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(nt.setTexture2DArray(X,0),Qt=N.TEXTURE_2D_ARRAY):(nt.setTexture2D(X,0),Qt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);let St=N.getParameter(N.UNPACK_ROW_LENGTH),$i=N.getParameter(N.UNPACK_IMAGE_HEIGHT),kr=N.getParameter(N.UNPACK_SKIP_PIXELS),Ji=N.getParameter(N.UNPACK_SKIP_ROWS),qa=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,jt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,jt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,$e),N.pixelStorei(N.UNPACK_SKIP_ROWS,et),N.pixelStorei(N.UNPACK_SKIP_IMAGES,je);let ei=P.isDataArrayTexture||P.isData3DTexture,an=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){let on=Ue.get(P),Ui=Ue.get(X),Gi=Ue.get(on.__renderTarget),Cf=Ue.get(Ui.__renderTarget);ke.bindFramebuffer(N.READ_FRAMEBUFFER,Gi.__webglFramebuffer),ke.bindFramebuffer(N.DRAW_FRAMEBUFFER,Cf.__webglFramebuffer);for(let Zs=0;Zs<Oe;Zs++)ei&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.get(P).__webglTexture,j,je+Zs),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.get(X).__webglTexture,de,ii+Zs)),N.blitFramebuffer($e,et,Ie,He,vt,zt,Ie,He,N.DEPTH_BUFFER_BIT,N.NEAREST);ke.bindFramebuffer(N.READ_FRAMEBUFFER,null),ke.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(j!==0||P.isRenderTargetTexture||Ue.has(P)){let on=Ue.get(P),Ui=Ue.get(X);ke.bindFramebuffer(N.READ_FRAMEBUFFER,Jg),ke.bindFramebuffer(N.DRAW_FRAMEBUFFER,Zg);for(let Gi=0;Gi<Oe;Gi++)ei?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,on.__webglTexture,j,je+Gi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,on.__webglTexture,j),an?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ui.__webglTexture,de,ii+Gi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ui.__webglTexture,de),j!==0?N.blitFramebuffer($e,et,Ie,He,vt,zt,Ie,He,N.COLOR_BUFFER_BIT,N.NEAREST):an?N.copyTexSubImage3D(Qt,de,vt,zt,ii+Gi,$e,et,Ie,He):N.copyTexSubImage2D(Qt,de,vt,zt,$e,et,Ie,He);ke.bindFramebuffer(N.READ_FRAMEBUFFER,null),ke.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else an?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Qt,de,vt,zt,ii,Ie,He,Oe,Wt,Ke,jt.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(Qt,de,vt,zt,ii,Ie,He,Oe,Wt,jt.data):N.texSubImage3D(Qt,de,vt,zt,ii,Ie,He,Oe,Wt,Ke,jt):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,de,vt,zt,Ie,He,Wt,Ke,jt.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,de,vt,zt,jt.width,jt.height,Wt,jt.data):N.texSubImage2D(N.TEXTURE_2D,de,vt,zt,Ie,He,Wt,Ke,jt);N.pixelStorei(N.UNPACK_ROW_LENGTH,St),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,$i),N.pixelStorei(N.UNPACK_SKIP_PIXELS,kr),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ji),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qa),de===0&&X.generateMipmaps&&N.generateMipmap(Qt),ke.unbindTexture()},this.initRenderTarget=function(P){Ue.get(P).__webglFramebuffer===void 0&&nt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?nt.setTextureCube(P,0):P.isData3DTexture?nt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?nt.setTexture2DArray(P,0):nt.setTexture2D(P,0),ke.unbindTexture()},this.resetState=function(){S=0,T=0,A=null,ke.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var{abs:B,atan2:Yn,cos:le,exp:An,floor:Ne,hypot:Et,max:H,min:te,PI:pe,pow:w5,round:Te,sign:oi,sin:ie,sqrt:Kn}=Math,Ce=pe*2,En=pe/180,Y=(r,e=0,t=1)=>r<e?e:r>t?t:r,me=(r,e,t)=>r+(e-r)*t,n1=r=>r*r*(3-2*r),re=(r,e,t)=>n1(Y((t-r)/(e-r))),It=(r,e,t,i)=>me(r,e,1-An(-t*i)),tn=(r,e)=>(r%e+e)%e,sd=(r,e)=>tn(e-r+pe,Ce)-pe;function tt(r=1){let e=r>>>0||1;return function(){return e^=e<<13,e^=e>>>17,e^=e<<5,(e>>>0)/4294967296}}var Q_=(r,e)=>Ne(r()*e),wt=(r,e)=>e[Q_(r,e.length)];function s1(r){let e=r.slice(1).map(([i,n],s)=>(n-r[s][1])/(i-r[s][0])),t=r.map((i,n)=>{let s=e[n-1]||0,a=e[n]||0;return s*a>0?2*s*a/(s+a):0});return i=>{if(i<=r[0][0])return r[0][1];let n=0,s=r.length-1;if(i>=r[s][0])return r[s][1];for(;s-n>1;){let h=n+s>>1;i>=r[h][0]?n=h:s=h}let a=r[n],o=r[s],c=o[0]-a[0],l=(i-a[0])/c;return me(a[1],o[1],n1(l))+c*l*(1-l)*((1-l)*t[n]-l*t[s])}}function Rn(r,e=!0){if(!Number.isFinite(r)||r<0)return"—";let t=i=>String(Ne(i)).padStart(2,"0");return t(r/60)+":"+t(r%60)+(e?"."+t(r*100%100):"")}var Sa=r=>r<995?Te(H(r,0)/10)*10+" m":(r/1e3).toFixed(1)+" km",ws=r=>1.75+3.5*r,ch=r=>H(0,Ne(r/3.5));var Go=new Map,rd=new TextDecoder,e3={initial:16e5,surfaces:5e6,map:7e6,traffic:2e6};async function t3(r){if(r==="map"&&typeof DecompressionStream>"u")return null;let e=window.rainStart?.[r];try{let t=e?new Response(await e):await fetch("./start/"+r+".bin");if(!t?.ok||!t.body)return null;let n=await(r==="map"?new Response(t.body.pipeThrough(new DecompressionStream("gzip"))):t).arrayBuffer();if(n.byteLength<8||n.byteLength>e3[r])return null;let s=new DataView(n).getUint32(4,!0);if(s>7680||s+8>n.byteLength||rd.decode(new Uint8Array(n,0,4))!=="RAIN")return null;let a=JSON.parse(rd.decode(new Uint8Array(n,8,s))),o=new Map,c=s+8;for(let[l,h]of a){if(!Number.isSafeInteger(h)||h<=0||c+h>n.byteLength)return null;o.set(l,new Uint8Array(n,c,h)),c+=h}return c===n.byteLength?o:null}catch{return null}}async function lh(r,e){return Go.has(r)||Go.set(r,t3(r)),(await Go.get(r))?.get(e)}var r1=()=>{Go.clear(),delete window.rainStart};async function Ta(r,e="map"){let t=e==="map"?"data/"+r+".json":r,i=await lh(e,t);if(i)try{return JSON.parse(rd.decode(i))}catch{}let n=await fetch("./"+t);if(!n.ok)throw Error("Missing "+t);return n.json()}async function a1(r,e){let t="models/"+e+".glb",i=e.includes("/")?await lh("traffic",t):await window.rainStart?.[e];if(i){let n=i instanceof ArrayBuffer?i:i.slice().buffer;try{return await r.parseAsync(n,"./models/")}catch{}}return r.loadAsync("./"+t)}async function ad(r,e,t=!0){let i="mobile/"+e+".webp",n=t?await lh("initial","initial/"+e+".webp"):await lh("surfaces",i);if(n){let s=URL.createObjectURL(new Blob([n],{type:"image/webp"}));try{return await r.loadAsync(s)}catch{}finally{URL.revokeObjectURL(s)}}return r.loadAsync("./"+i).catch(()=>r.loadAsync("./assets/"+e+".webp"))}var zs=["gold","noon","cloud","aggregate","aggregateN","distress","chip","pits","wall","mould","stain","canopy","trees","bark","highrise","lanehouse","curtain","office","apartment","shops","roof","grass","weeds","pavers","slab","leather","river","bund"],i3=()=>new Promise(r=>requestAnimationFrame(r)),hh=class{constructor(e){this.m=e,this.cursor=0,this.minCursor=0,this.images=new da}enable(e){this.active=e,!e&&!this.smallWork&&this.minCursor<zs.length&&(this.smallWork=Promise.all([this.mobile(),this.mobile()]).finally(()=>{this.smallWork=null,Go.delete("surfaces"),!this.active&&this.minCursor<zs.length&&this.enable(!1)})),e&&!this.work&&this.cursor<zs.length&&(this.work=Promise.all([this.worker(),this.worker(),this.worker()]).finally(()=>{this.work=null,this.active&&this.cursor<zs.length&&this.enable(!0)}))}async mobile(){for(;!this.active&&this.minCursor<zs.length;){let e=zs[this.minCursor++],t=this.m.tex[e];if(t)try{await this.replace(t,await ad(this.images,e,!1))}catch{}}}async replace(e,t){!t||t.width<=e.image.width&&t.height<=e.image.height||(await i3(),!(t.width<=e.image.width&&t.height<=e.image.height)&&(e.dispose(),e.image=t,e.needsUpdate=!0))}async worker(){for(;this.active&&this.cursor<zs.length;){let e=zs[this.cursor++],t=this.m.tex[e];if(t)try{let i=await this.images.loadAsync("./assets/"+e+".webp");await this.replace(t,i),t.anisotropy>1&&(t.anisotropy=4)}catch{}}}};var Ai=29059.467,pt=9185.74,Hs=3.5,od=[[0,"浦星公路"],[710,"芦恒路"],[1480,"三林"],[1920,"外环济阳路立交"],[3250,"上浦路"],[3760,"中环济阳路立交"],[4600,"前滩"],[5070,"杨思路"],[5785,"川杨河"],[6110,"德州路"],[6530,"耀华路"],[6890,"世博文化公园"],[7990,"世博大道"],[8790,"卢浦大桥"],[9580,"鲁班路立交"],[10640,"鲁班路"],[11100,"徐家汇路"],[11780,"复兴公园"],[12645,"淮海中路"],[13110,"延安东路立交"],[13815,"南京西路"],[14330,"北京西路"],[14840,"新闸路"],[15270,"苏州河"],[15470,"天目中路立交"],[16200,"中兴路"],[16900,"内环共和新路立交"],[18160,"洛川中路"],[18670,"延长路"],[19170,"大宁"],[19610,"上海马戏城"],[20110,"灵石路"],[20800,"中环共和新路立交"],[21660,"汶水路"],[22460,"场中路"],[22600,"彭浦新村"],[23100,"临汾路"],[24100,"共康路"],[25e3,"共和新路"],[25430,"通河新村"],[26340,"呼兰路"],[26940,"蕰藻浜"],[27360,"联谊路"],[27980,"外环蕰川路立交"],[28690,"蕰川公路"]];function $n(r){let e=od.length-1;for(;e>0&&od[e][0]>r;)e--;return od[e][1]}var nn=[{id:"all",name:"南北高架全线",a:0,b:Ai,from:"浦星公路",to:"蕰川公路"},{id:"expo",name:"卢浦大桥 · 世博弯",a:6210,b:10080,from:"耀华路",to:"鲁班路立交"},{id:"south",name:"前滩天际线",a:0,b:6210,from:"浦星公路",to:"耀华路"},{id:"core",name:"浦西连弯",a:10080,b:15430,from:"鲁班路立交",to:"苏州河"},{id:"jingan",name:"静安穿行",a:15430,b:21100,from:"苏州河",to:"汶水路"},{id:"rail",name:"与列车并行",a:21100,b:Ai,from:"汶水路",to:"蕰川公路"},{id:"river",name:"前滩至苏州河",a:4210,b:15430,from:"前滩",to:"苏州河"}],Di=r=>r<10544?60:80,si=(r,e)=>[(r-121.47641419)*95311,(31.19112552-e)*110875],o1=s1([[0,.33],[100,.4],[540,9.8],[1250,10.2],[1690,11.2],[2190,19.7],[2740,11.8],[3500,11.5],[4220,8.8],[4700,11],[5840,13.7],[6390,11.5],[6950,9],[7600,15.5],[8e3,23.5],[8540,44],[8811,50.4],[pt,53.8],[9561,50.4],[9810,42.6],[10360,24],[10900,12.2],[11870,13.5],[12440,11.9],[12920,13],[13350,11.5],[13820,13.5],[14400,12.3],[14700,13],[15355,9.1],[15850,9.4],[16330,12.6],[16700,14.4],[17420,20.8],[18050,11.6],[19e3,12.6],[19900,12.8],[20300,13.5],[20900,20.7],[21420,23.5],[22e3,19.9],[22800,21.4],[23700,18.7],[24410,21.6],[25080,18.5],[25740,21.3],[26765,15.2],[27135,8.8],[27385,.7],[28010,.55],[28268,7.3],[28525,11.5],[28815,5.1],[29050,.4]]);function Cn(r,e){return e===1&&(r>1410&&r<1830||r>2850&&r<3130||r>5030&&r<5280||r>6090&&r<6220||r>6410&&r<6735)}function c1(r){return B(r-pt)<375?B(r-pt-Te((r-pt)/92.5)*92.5):B(r-Te(r/67)*67)}var l1=r=>B(r-pt)<375?"B"+Te((r-pt)/92.5):Te(r/67);function oe(r,e=0,t=0,i=0){return[r.x+r.c*e+r.h*i,r.y+t+r.slope*i,r.z+r.h*e-r.c*i]}function Aa(r,e,t=0){return{x:r.x+r.c*e,y:r.y+t,z:r.z+r.h*e,a:r.a,c:r.c,h:r.h,slope:r.slope,k:r.k}}function n3(r){let e=r.line.length/3,t=r.length/(e-1),i=[];for(let s=0;s<e;s++){let a=0,o=0,c=0,l=0,h=s*t;for(let d=-6;d<=6;d++){let p=Y(s+d,0,e-1)*3,g=An(-d*d/8);a+=r.line[p]*g,o+=r.line[p+1]*g,c+=r.line[p+2]*g,l+=g}let f=re(0,40,te(h,r.length-h)),u=re(26100,26500,h);c=c/(l*20),i.push({x:me(r.line[s*3],a/l,f)/20,z:me(r.line[s*3+1],o/l,f)/20,y:o1(h),g:me(.85+Y((c-13.6)*.6,0,5),H(10.33,c-12.75),u)*.5})}let n=s=>i[Y(s,0,e-1)];for(let s=0;s<e;s++){let a=n(s-2),o=n(s+2),c=i[s];c.a=Yn(o.x-a.x,a.z-o.z),c.slope=(o.y-a.y)/H(.01,Et(o.x-a.x,o.z-a.z))}for(let s=0;s<e;s++)n(s).k=sd(n(s-3).a,n(s+3).a)/(6*t);return{get:n,n:e,ds:t,points:i}}function qi(r){let e=0;for(let i=0;i<r.length;i++){let n=r[H(0,i-1)],s=r[te(i+1,r.length-1)],a=r[i];a.a=Yn(s.x-n.x,n.z-s.z),a.c=le(a.a),a.h=ie(a.a),a.slope=(s.y-n.y)/H(.01,Et(s.x-n.x,s.z-n.z)),a.u=e+=Et(a.x-n.x,a.z-n.z)}function t(i,n=1){let s=Y(i,0,e),a=0,o=r.length-1;for(;o-a>1;){let u=a+o>>1;r[u].u<=s?a=u:o=u}let c=r[a],l=r[o],h=(s-c.u)/H(.001,l.u-c.u),f=c.a+sd(c.a,l.a)*h+(n<0?pe:0);return{x:me(c.x,l.x,h),y:me(c.y,l.y,h),z:me(c.z,l.z,h),c:le(f),h:ie(f),a:f,slope:n*me(c.slope,l.slope,h)}}return{len:e,sample:t,points:r}}var cd=class{constructor(e){let{get:t,n:i,ds:n,points:s}=n3(e);this.points=s,this.ds=n,this.n=i,this.cuts=e.lanes,this.ramps=[],this.pieces=Array.from({length:Math.ceil(Ai/200)+2},()=>[]),this.line=(a,o=1)=>{let c=Y(a/n,0,i-1),l=te(i-2,Ne(c)),h=t(l),f=t(l+1),u=c-l,d=me(h.a,f.a,u)+(o<0?pe:0),p=ie(d),g=le(d),x=a-Y(a,0,Ai),m=me(h.g,f.g,u);return{x:me(h.x,f.x,u)+p*x*o,z:me(h.z,f.z,u)-g*x*o,y:x?o1(a):me(h.y,f.y,u),g:m,a:d,c:g,h:p,slope:me(h.slope,f.slope,u)*o,k:me(h.k,f.k,u)*o}};for(let[a,o,c,l,h,f,u,d]of e.junctions){let p={dir:a,entry:o,s:c,name:l,lanes:h,road:u,id:d};p.path=this.makeRamp(p,f),p.len=p.path.len,this.ramps.push(p);for(let g=H(0,Ne((c-180)/200));g<=Ne((c+180)/200);g++)this.pieces[g].push(p)}for(let a of this.ramps)this.separate(a);this.forDir=a=>a>0?this.north:this.south,this.north=this.ramps.filter(a=>a.dir===1),this.south=this.ramps.filter(a=>a.dir===-1)}frame(e,t=1,i=0){let n=this.line(e,t);return n.x+=n.c*(n.g+i),n.z+=n.h*(n.g+i),n}lanes(e,t=1){let i=this.cuts[t>0?0:1],n=i.length-1;for(;n>0&&(e-i[n][0])*t<0;)n--;return i[n][1]}width(e,t=1){let i=this.cuts[t>0?0:1],n=i[0][1];for(let s=1;s<i.length;s++){let[a,o]=i[s],c=(e-a)*t,l=B(n-o)===1?65:98;if(c<=-l)break;if(c<l)return Hs*me(n,o,re(-l,l,c));n=o}return Hs*n}near(e){return this.pieces[Y(Ne(e/200),0,this.pieces.length-1)]}mouth(e,t,i=0){for(let n of this.near(e)){if(n.dir!==t)continue;let s=(e-n.s)*t*n.entry;if(s<i&&s>-39-i)return!0}return!1}aux(e,t){let i=0;for(let n of this.near(e)){if(n.dir!==t)continue;let s=(e-n.s)*t*n.entry;s>=0&&(i=H(i,1-re(59,146,s)))}return e>pt&&e<9660&&(i*=re(pt+265,pt+353,e)),i*Hs}next(e,t,i=-1){return this.forDir(t).find(n=>n.entry===i&&(n.s-e)*t>0)}bend(e,t,i=140){let n=0,s=0;for(let a=0;a<i;a+=20){let o=this.line(e+a*t,t).k;B(o)>B(n)&&(n=o,s=a)}return{cur:n,dist:s}}nearest(e,t,i){let n=i;for(let a=0;a<5;a++){let o=this.line(n),c=(e-o.x)*o.h-(t-o.z)*o.c;if(n+=c,B(c)<.005)break}let s=this.line(n);return{s:n,y:s.y,g:s.g,c:s.c,h:s.h,offset:(e-s.x)*s.c+(t-s.z)*s.h}}separate(e){let t=e.path.points,i=t.length,n=t.map(a=>{let o=this.nearest(a.x,a.z,e.s-e.entry*e.dir*a.u),c=o.offset>=0?1:-1,l=B(o.offset)-o.g-this.width(o.s,c)-this.aux(o.s,c),h=Hs*.5*(1+re(60,160,a.u)*(e.lanes-1)),f=(o.h*a.h+o.c*a.c)*(-e.entry*e.dir);return{...o,side:c,gap:l,w:h,align:f}}),s=[];n.forEach((a,o)=>{let c=t[o];c.u<76||a.gap>a.w+2.5||(a.align<.88||a.side!==e.dir||a.gap<a.w-2.88&&c.u>142)&&s.push(c.u)});for(let a=0;a<i;a++){let o=t[a],c=n[a],l=0;for(let u of s)l=H(l,1-re(22,149,B(u-o.u)));l*=re(8,128,o.u);let h=c.s>3740&&c.s<4580||c.y<8.34||e.s===12929;if(l>0){let u=h?H(c.y+8.26,o.y):H(.35,te(c.y-7.94,o.y));o.y=me(o.y,u,l)}let f=o.y-c.y>6.65||o.y-c.y<-4.95;if(o.u>10&&!f&&c.side===e.dir&&c.align>.9){let u=H(0,c.w+.964-c.gap)*re(7,32,o.u);c.push=te(8.1,u)}}for(let a=0;a<i;a++){let o=t[a],c=n[a];if(c.side!==e.dir||c.align<.84)continue;let l=0;for(let h=H(0,a-16);h<te(i,a+17);h++)l=H(l,(n[h].push||0)*(1-re(2,66,B(t[h].u-o.u))));l*=re(0,26,o.u),o.x+=c.c*l*e.dir,o.z+=c.h*l*e.dir}for(let a=1;a<i;a++){let o=t[a-1],c=t[a],l=Et(c.x-o.x,c.z-o.z)*.079;c.y=Y(c.y,o.y-l,o.y+l)}for(let a=0;a<2;a++){let o=t.map(c=>c.y);for(let c=1;c<i-1;c++)t[c].y=(o[c-1]+2*o[c]+o[c+1])*.25}e.path=qi(t),e.len=e.path.len}makeRamp(e,t){let i=[];for(let d=0;d<t.length;d+=2)i.push({x:t[d]/20,z:t[d+1]/20,y:0});e.entry>0&&i.reverse();let n=qi(i),s=[],a=n.len,o=-e.entry*e.dir,c=e.dir,l=this.frame(e.s,c),h=this.width(e.s,c),f=/中环|外环|内环|高架|通道/.test(e.name)?Y(l.y-7.8,7.8,16.2):.5;e.s>9300&&e.s<1e4&&(f=20.5);let u=H(12,Te(a/5));for(let d=0;d<=u;d++){let p=d/u*a,g=n.sample(p),x=e.s+o*p,m=this.frame(x,c),b=g.x-m.x,v=g.z-m.z,y=b*m.c+v*m.h,M=b*m.h-v*m.c,T=this.width(x,c)+Hs*.5+te(3,p*p*94e-5),A=me(T,H(T,y),re(15,90,p)),_=re(110,200,p),w=Aa(m,me(A,y,_));w.x+=m.h*M*re(10,105,p),w.z-=m.c*M*re(10,105,p),w.y=me(m.y,me(l.y,f,re(14,H(110,a*.94),p)),re(22,112,p)),s.push(w)}for(let d=0;d<5;d++){let p=s.map(g=>({...g}));for(let g=1;g<u;g++)for(let x of["x","z","y"])s[g][x]=p[g][x]*.5+.25*(p[g-1][x]+p[g+1][x])}return qi(s)}};async function h1(){let r=await Ta("road");return new cd(r)}var ld=new Map;function ot(r,e=1){if(Array.isArray(r))return e===1?r:r.map(i=>i*e);if(!ld.has(r)){let i=new Re(r);ld.set(r,[i.r,i.g,i.b])}let t=ld.get(r);return e===1?t:[t[0]*e,t[1]*e,t[2]*e]}var Rt=(r,e,t=1)=>[r[0]+e[0]*t,r[1]+e[1]*t,r[2]+e[2]*t],dn=(r,e)=>[r[0]-e[0],r[1]-e[1],r[2]-e[2]],Xi=(r,e)=>[r[1]*e[2]-r[2]*e[1],r[2]*e[0]-r[0]*e[2],r[0]*e[1]-r[1]*e[0]],Jt=r=>{let e=1/(Et(...r)||1);return[r[0]*e,r[1]*e,r[2]*e]},hd=(r,e,t)=>Jt(Xi(dn(e,r),dn(t,r))),Yt=(r,e,t)=>[me(r[0],e[0],t),me(r[1],e[1],t),me(r[2],e[2],t)],Me=(r,e)=>[r[0],r[1]+e,r[2]],Ea=(r,e)=>[r[0]*e,r[1]*e,r[2]*e],gt=(r,e,t,i=0)=>{let n=le(i),s=ie(i);return(a,o,c)=>[r+n*a-s*c,e+o,t+s*a+n*c]},s3=[0,0,1,0,1,1,0,1],r3=[[0,1,0],[0,-1,0]],be=class{constructor(e=!1){this.P=[],this.N=[],this.C=[],this.U=[],this.I=[],this.E=e?[]:null}get count(){return this.P.length/3}face(e,t,i,n,s=16777215,a=s3,o=null,c=null){let l=this.count,h=c||hd(e,t,i),f=ot(s);if(this.P.push(...e,...t,...i),this.N.push(...h,...h,...h),this.C.push(...f,...f,...f),this.U.push(a[0],a[1],a[2],a[3],a[4],a[5]),this.I.push(l,l+1,l+2),n&&(this.P.push(...n),this.N.push(...h),this.C.push(...f),this.U.push(a[6],a[7]),this.I.push(l,l+2,l+3)),this.E)if(o&&o.length>3)this.E.push(...o);else{o=o||[0,0,0];for(let u=0;u<(n?4:3);u++)this.E.push(...o)}}tri(e,t,i,n){this.face(e,t,i,null,n)}box(e,t,i,n,s,a=0){let o=gt(...e,a),c=t/2,l=i/2,h=n/2;this.block([o(-c,-l,h),o(c,-l,h),o(c,l,h),o(-c,l,h)],[o(-c,-l,-h),o(c,-l,-h),o(c,l,-h),o(-c,l,-h)],s)}block(e,t,i,n=3){n&1&&this.face(e[0],e[1],e[2],e[3],i),n&2&&this.face(t[1],t[0],t[3],t[2],i);for(let s=0;s<4;s++){let a=(s+1)%4;this.face(e[s],t[s],t[a],e[a],i)}}beam(e,t,i,n,s,a=3,o=1){let c=Jt(dn(t,e)),l=B(c[1])>.999?[1,0,0]:Jt([-c[2],0,c[0]]),h=Jt(Xi(l,c));function f(u,d){let p=Rt(u,l,-i*.5*d),g=Rt(u,l,i*.5*d),x=n*.5*d;return[Rt(p,h,-x),Rt(g,h,-x),Rt(g,h,x),Rt(p,h,x)]}this.block(f(e,1),f(t,o),s,a)}pipe(e,t,i,n,s=8,a=i,o=0){let c=Jt(dn(t,e)),l=B(c[1])>.999?[1,0,0]:Jt([-c[2],0,c[0]]),h=Jt(Xi(l,c)),f,u;for(let d=0;d<=s;d++){let p=Ce*d/s,g=Rt(Ea(l,le(p)),h,ie(p)),x=Rt(e,g,i),m=Rt(t,g,a);d&&(this.face(f,u,m,x,n),o&1&&this.tri(e,f,x,n),o&2&&this.tri(t,m,u,n)),f=x,u=m}}ring(e,t,i,n,s,a,o=24,c=1,l=1,h=0){let f,u;for(let d=0;d<=o;d++){let p=Ce*d/o,g=t*le(p),x=i*ie(p),m=e(g*l,n,x*l),b=e(g*c,s,x*c);d&&(this.face(f,u,b,m,a),h&1&&this.tri(e(0,n,0),f,m,a),h&2&&this.tri(e(0,s,0),b,u,a)),f=m,u=b}}ellipsoid(e,t,i,n,s,a,o=20,c=10,l=-pe/2,h=pe/2){for(let f=0;f<c;f++){let u=me(l,h,f/c),d=me(l,h,(f+1)/c);this.ring(e,t,n,s+ie(u)*i,s+ie(d)*i,a,o,H(1e-4,le(d)),H(1e-4,le(u)))}}polygon(e,t,i,n=1){let s=e.map(o=>new Pe(o[0],o[1])),a=Ao.triangulateShape(s,[]);for(let o of a){let c=e[o[2]],l=e[o[1]],h=e[o[0]];this.face([c[0],t,c[1]],[l[0],t,l[1]],[h[0],t,h[1]],null,i,[c[0]/n,c[1]/n,l[0]/n,l[1]/n,h[0]/n,h[1]/n],null,r3[0])}}geometry(){let e=new Ht;return e.setAttribute("position",new dt(this.P,3)),e.setAttribute("color",new dt(this.C,3)),e.setAttribute("normal",new dt(this.N,3)),e.setAttribute("uv",new dt(this.U,2)),this.E&&e.setAttribute("extra",new dt(this.E,3)),e.setIndex(this.I),e.computeBoundingSphere(),e}add(e,t,{cast:i=!1,receive:n=!1,layer:s=0,order:a=0,name:o=""}={}){if(!this.count)return null;let c=new Je(this.geometry(),t);return c.castShadow=i,c.receiveShadow=n,c.renderOrder=a,c.layers.set(s),c.name=o,e.add(c),c}};function Vs(r){r.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.geometry&&!e.userData.keep&&e.geometry.dispose(),e.userData.ownMat&&(e.material?.map?.dispose(),e.material?.dispose())}),r.removeFromParent()}function ci(r,e,t,i=Ut){let n=document.createElement("canvas");n.width=r,n.height=e;let s=n.getContext("2d");t(s,r,e);let a=new vo(n);return a.colorSpace=i,a.anisotropy=4,a}function f1(r=.14){return ci(128,128,(e,t,i)=>{let n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"#fff"),n.addColorStop(r,"rgba(255,255,255,.61)"),n.addColorStop(.44,"rgba(255,255,255,.13)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,t,i)})}var Ot=[{id:"ferrari458",brand:"FERRARI",model:"458 Spider",name:"法拉利 458 Spider",drive:"中置后驱",motor:"V8 · 7 挡双离合",summary:"车身低，转向快。出弯时逐渐补油，湿地留意后轮。",m:1510,base:2.65,w:1.94,l:4.53,h:1.21,power:398,drag:.405,vmax:325,mu:1.165,init:9.2,regen:.25,gripBias:.77,turn:1.1,lag:.098,stiff:1.15,roll:.041,flex:.07,ev:!1,red:9e3,idle:970,gears:[83,121,161,203,245,285,333],driveTime:.107,paint:["#db2119","#fcc22f","#eceeed","#2759a2","#262934","#8f1629"]},{id:"tesla3",brand:"TESLA",model:"Model 3",name:"特斯拉 Model 3",drive:"双电机四驱",motor:"纯电 · 单速",summary:"扭矩到得快，收电门时回收制动明显。重心低，换道利落。",m:1855,base:2.88,w:1.85,l:4.69,h:1.46,power:358,drag:.322,vmax:260,mu:1.06,init:8.28,regen:1.48,gripBias:.37,turn:.99,lag:.037,stiff:1,roll:.052,flex:.087,ev:!0,red:17800,idle:0,gears:[265],driveTime:0,paint:["#f7f9fb","#ba1920","#23519a","#171c24","#9ba3b0","#709d99"]},{id:"x5",brand:"BMW",model:"X5",name:"宝马 X5",drive:"前置四驱",motor:"直列六缸 · 8 挡自动",summary:"入弯沉稳，悬架起伏更明显。耐受细小修正，重刹要提前。",m:2210,base:2.975,w:2,l:4.92,h:1.75,power:233,drag:.558,vmax:243,mu:.968,init:5.65,regen:.19,gripBias:.28,turn:.855,lag:.245,stiff:.9,roll:.108,flex:.145,ev:!1,red:6500,idle:750,gears:[60,91,123,159,194,227,271,322],driveTime:.213,paint:["#22456a","#d3d5d4","#171a20","#848b94","#e9e8e2","#6d3b2a"]},{id:"mini",brand:"MINI",model:"Cooper S",name:"MINI Cooper S",drive:"前置前驱",motor:"四缸 · 6 挡",summary:"车身短，转向敏捷。弯中大油门会让前轮更早推向弯外。",m:1240,base:2.46,w:1.715,l:3.655,h:1.42,power:132,drag:.39,vmax:222,mu:1.04,init:5.52,regen:.45,gripBias:.21,turn:1.2,lag:.17,stiff:1.18,roll:.071,flex:.11,ev:!1,red:6850,idle:850,gears:[54,94,130,172,206,243],driveTime:.166,paint:["#eaa318","#395544","#be2221","#b4c2cb","#e6e4d3","#284783"]},{id:"peugeot2008",brand:"PEUGEOT",model:"2008",name:"标致 2008",drive:"前置前驱",motor:"涡轮增压 · 8 挡自动",summary:"轻快温和，低速跟车细腻。更适合保持车距慢慢看两侧街景。",m:1370,base:2.59,w:1.78,l:4.299,h:1.52,power:102,drag:.427,vmax:201,mu:.95,init:4.35,regen:.27,gripBias:.16,turn:.96,lag:.27,stiff:.9,roll:.092,flex:.122,ev:!1,red:6100,idle:805,gears:[47,78,104,135,161,187,214,260],driveTime:.23,paint:["#e76528","#0e597c","#cdb99d","#f0f4f4","#a62018","#5b646b"]}],fi=[{name:"晴朗",id:"sun",wet:0,rain:0,fog:0,desc:"附着力高，视野开阔"},{name:"雨后",id:"wet",wet:.72,rain:0,fog:.13,desc:"桥面有积水，棚下较干"},{name:"阵雨",id:"rain",wet:1,rain:1,fog:.42,desc:"制动距离增加，注意车辙"},{name:"江雾",id:"mist",wet:.35,rain:0,fog:1,desc:"远景隐入雾中，留意横风"}],Hi=[{name:"晨光",hour:6,night:.12,sky:"gold"},{name:"早高峰",hour:8,night:0,sky:"noon"},{name:"午间",hour:13,night:0,sky:"noon"},{name:"晚高峰",hour:18,night:.32,sky:"gold"},{name:"入夜",hour:20,night:.91,sky:"gold"},{name:"深夜",hour:1,night:1,sky:"cloud"}],Jn=[{name:"城市穿行",summary:"与车流同行，安全抵达、平顺驾驶都能得分。"},{name:"公路竞速",summary:"冲过终点，与对手争夺第一。可加入社会车辆。"},{name:"个人计时",summary:"封闭道路，挑战你的最佳影像。碰撞后无法刷新纪录。"},{name:"观景巡游",summary:"默认限速辅助。暂停后可自由环绕车身拍照。"}],Gs={stage:0,dir:1,car:0,paint:0,mode:0,time:3,weather:1,traffic:1,weekend:!1,police:!0,rivals:0,limit:!1,voice:2,sound:!0,volume:.7,view:0,assist:1,shake:.55,sensitivity:1,quality:0,controls:"touch",mirror:!0,units:0,seed:32213,ghost:!0},fh=["册那！侬哪能开车个啦！","小赤佬！开慢一眼好伐！","乡下宁！侬看路呀！","哎哟！差一眼撞着了！","做啥啦？勿要乱插呀！","侬赶啥辰光啦？","册那，开飞机啊？","落雨天，慢一眼呀！","侬眼睛生勒啥地方啦？","哎哟，吓煞我了！"],u1=[[.1,2.53],[2.97,5.65],[6,8.68],[9.23,11.7],[12.03,14.75],[15.19,17.75],[18.07,20.71],[20.99,23.66],[24.15,26.67],[27,29.64]];function Ws(r,e,t,i=!1){let n=t===1||t===3,s=(r<15500?e:-e)*(t===1?1:-1)>0,a=r>10200&&r<17900,o=[.27,s?.89:.52,.51,s?.94:.62,.4,.115][t];return i&&(o=n?.5:t===2?.7:o*.91),Math.min(1,o*(a?1.11:r<3700?.8:1))}var pn=1,Zt=2,Dt=3,Ra=4,Ms=5,ph=9,In=10,Wo=11,qs=12,a3=`
uniform float uNow, uNight, uWet, uRain, uLamp, uDay, uFog;
uniform vec3 uSun, uHorizon, uSky;
uniform vec3 uCar;
uniform float uDir,uLake;
varying vec3 vPoint;
varying vec2 vCoord;
float hash12(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float lineMask(float dist,float width){
 float aa=clamp(fwidth(dist)*.55,.006,.28);
 return 1.-smoothstep(width-aa,width+aa,abs(dist));
}
`;function ji(r,e,t,i={}){return r.customProgramCacheKey=()=>e,r.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader="varying vec3 vPoint; varying vec2 vCoord;\\n".replace("\\n",`
`)+(i.has?`attribute vec3 extra; varying vec3 vExt;
`:"")+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    vPoint=(modelMatrix*vec4(position,1.)).xyz;
    vCoord=uv;
    ${i.has?"vExt=extra;":""}
   `),n.fragmentShader=a3+(i.has?`varying vec3 vExt;
`:"")+(i.def||"")+`
`+n.fragmentShader;for(let[s,a]of Object.entries(i.after||{})){let o="#include <"+s+">";n.fragmentShader=n.fragmentShader.replace(o,o+`
`+a)}i.finish&&(n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",i.finish+`
#include <opaque_fragment>`)),i.fog&&(n.fragmentShader=n.fragmentShader.replace("#include <fog_fragment>",i.fog))},r}var Zn=`#ifdef USE_FOG
 float fd=vFogDepth*fogDensity;
 float veil=mix(.74,.99,uFog);
 float farFog=mix(1.-exp(-fd*.57),1.-exp(-fd*fd),uFog)*veil;
 farFog=mix(farFog,1.,smoothstep(7420.,9510.,vFogDepth));
 gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,farFog);
#endif`;function o3(r){let e=new Vt({vertexColors:!0,side:rt});return ji(e,"town-v5",r,{has:!0,def:`
uniform sampler2D uApt,uOffice,uLane,uHigh,uBlue;
`,after:{color_fragment:`
 vec2 win=vCoord;
 vec3 faceN=normalize(cross(dFdx(vPoint),dFdy(vPoint)));
 bool apt=vExt.x<.5;
 float seed=vExt.y,variety=fract(seed*.4931);
 float range=length(vPoint-cameraPosition);
 vec3 skin;
 float hSide=0.;
 vec2 pn=fract(win);
 if(apt){
  if(variety>.725)skin=texture2D(uLane,win/vec2(4.,4.)).rgb*1.63;
  else if(variety>.355)skin=texture2D(uHigh,win/vec2(6.,5.)).rgb*1.36;
  else skin=texture2D(uApt,win/vec2(4.,8.)).rgb*1.12;
 }else{
  if(variety>.33)skin=texture2D(uBlue,win/vec2(16.,6.)).rgb;
  else skin=texture2D(uOffice,win/vec2(10.,2.)).rgb;
 }
 float lights=hash12(floor(win)+vec2(seed,seed*7.0));
 vec3 view=normalize(vPoint-cameraPosition);
 vec3 refl=reflect(view,faceN);
 float vertical=clamp(.31+refl.y*1.77,.05,.98);
 vec3 shine=mix(uHorizon,uSky,vertical)*(.3+vertical*.36);
 float hot=pow(max(0.,dot(refl,uSun)),47.);
 vec3 base=diffuseColor.rgb;
 float group=hash12(vec2(floor(win.x*.2),seed+floor(win.y*1.)));
 float edge=1.-smoothstep(.12,.875,abs(dot(faceN,-view)));
 vec3 glass=mix(skin*1.28,shine,clamp(.09+vertical*.18+edge*.21,.0,.74))*(.73+.27*lights);
 vec3 color=apt?skin:glass;
 float ao=smoothstep(-7.,30.+seed*.18,vPoint.y);
 float foot=clamp((vPoint.y+6.)*.077,.0,1.);
 vec2 w=abs(pn-.5);
 float frame=apt?(1.-smoothstep(.337,.39,w.x))*(1.-smoothstep(.194,.238,abs(pn.y-.575))):
      (1.-smoothstep(.422,.493,w.x))*(1.-smoothstep(.26,.323,abs(pn.y-.59)));
 diffuseColor.rgb=base*color*(apt?1.17:1.14)*mix(.53,1.,ao)*mix(.66,1.,foot);
 diffuseColor.rgb*=mix(.89,1.07,group);
 float shade=smoothstep(.17,.32,abs(pn.y-.55));
 float warm=hash12(floor(win*vec2(.45,1.))+seed);
 float lit=step(lights,mix(.031,apt?.24:.49,uNight))*frame*pow(uLamp,1.38);
 vec3 tungsten=mix(vec3(.73,.842,1.),vec3(1.,.63,.309),step(.34,warm));
 lit*=mix(.26,1.,warm)*(1.-.33*shade);
 lit*=1.-.44*step(.962,pn.x);
 float cut=1.-smoothstep(86.,625.,range);
 float broad=step(.745,group)*.12;
 totalEmissiveRadiance+=tungsten*mix(lit,broad*uLamp*.49,.8*(1.-cut))*(.13+vExt.z*.18+lights*.47)*(apt?.67:.94);
 totalEmissiveRadiance+=(apt?.035:.21)*hot*uDay*vec3(1.,.89,.724);
 totalEmissiveRadiance+=shine*base*(apt?.024:.095)*frame*uDay;
 if(!apt){
  diffuseColor.rgb*=1.-.255*step(pn.x,.031);
  if(vExt.x>1.5){
   float seam=1.-smoothstep(.426,.498,w.y);
   float elevation=smoothstep(10.,608.,vPoint.y);
   vec3 ss=mix(vec3(.069,.118,.159),uHorizon*.89,smoothstep(-.26,.45,refl.y));
   float specular=pow(max(0.,dot(refl,uSun)),26.)*(1.-uRain);
   float skyline=clamp(.29+.56*elevation+dot(faceN,uSun)*.36,.09,1.);
   diffuseColor.rgb=base*(.31+.43*group+.286*seam)*(skyline+.157);
   totalEmissiveRadiance+=ss*(.017+.221*skyline)*mix(.69,1.,seam)+uDay*specular*vec3(.56,.49,.36);
   totalEmissiveRadiance+=tungsten*lit*.57+uLamp*vec3(.045,.071,.147)*group;
  }
  totalEmissiveRadiance+=vec3(.9,.55,.23)*uLamp*.18*step(.985,fract(vCoord.y*.125))*step(.64,vExt.z);
 }
`},fog:Zn})}function c3(r){let e=new At({roughness:.82,metalness:.015,side:rt,vertexColors:!0,envMapIntensity:.23});return ji(e,"asphalt-v3",r,{has:!0,def:`
 uniform sampler2D uTar,uFine,uRough,uMirror,uWear,uPits;
 uniform mat4 uReflectPV;
 uniform float uReflect;
 float surfNoise(vec2 p){
  vec2 a=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash12(a),hash12(a+vec2(1.,0.)),f.x),mix(hash12(a+vec2(0.,1.)),hash12(a+1.),f.x),f.y);
 }
 float band(float dx,float blur){return 1.-smoothstep(.0,blur,abs(dx));}
 `,after:{color_fragment:`
 float x=vCoord.x,s=vCoord.y,span=vExt.x,aux=vExt.y,covered=max(vExt.z,0.);
 float wet=uWet*(1.-covered*.94),viewDist=length(cameraPosition-vPoint);
 float sharp=1.-smoothstep(18.,195.,viewDist);
 vec2 p=vCoord.xy;
 vec2 mac=vec2(x+.006*s,s)*vec2(.318,.122);
 vec2 uv1=vec2(p.x+p.y*.153,p.y-p.x*.153)*.102;
 vec2 uv2=vec2(p.x+p.y*.051,p.y-p.x*.051)*.158;
 vec3 rough=texture2D(uRough,uv2).rgb-.5;
 vec3 pit=texture2D(uPits,vec2(x*.089,s*.091)).rgb-.5;
 vec3 large=texture2D(uTar,uv1).rgb;
 vec3 micro=texture2D(uFine,uv2).rgb;
 vec3 wear=texture2D(uWear,vec2(x*.076,s*.071)).rgb;
 float fine=min(1.,micro.g*9.4);
 float ash=clamp((micro.g-.062)*13.,-.48,.68);
 float chip=clamp(large.g-.195,-.095,.12);
 float crack=clamp((wear.g-.121)*4.65,-.565,.45);
 float poolNoise=surfNoise(mac)*.56+.255*surfNoise(mac*3.79)+.185*surfNoise(mac*11.);
 float longMark=surfNoise(vec2(x*12.,s*.18));
 float cent=mod(x+.011*sin(s*.21),3.5)-1.75;
 float tread=abs(cent)-.822-.062*sin(s*.065);
 float worn=band(tread,.45);
 float roller=band(tread,.163)*(.2+.7*longMark);
 float shoulder=min(x,span+aux-x);
 float hump=band(cent,.91);
 float dark=clamp(1.-worn*.149-roller*.082-hump*.049,.61,1.);
 float ac=clamp(micro.g*.68+.037+chip*.161+crack*.053,.017,.223)*dark;
 float paver=band(abs(cent)-1.61+.051*(poolNoise-.5),.021+.008*longMark);
 float scuff=band(abs(cent+.068*sin(s*.023))-.96,.18)*(.44+.67*surfNoise(vec2(x*37.,s*.62)));
 float scratch=band(x-3.5*floor(x/3.5+.5)-.276-.064*surfNoise(mac*1.6),.028)*smoothstep(.50,.81,surfNoise(mac*.25));
 ac*=1.-paver*.175-scuff*.106-.58*scratch;
 ac*=1.+sharp*(ash*.204+crack*.096);
 vec3 asphalt=vec3(.993,1.,1.047)*ac*(.81+.294*poolNoise);
 float depression=.42*surfNoise(mac*.41)+.35*poolNoise+.17*worn+.127*longMark+.12*crack+.1*chip;
 float pool=smoothstep(.564,.78,depression+.129*(wet-.72))*smoothstep(.17,.94,wet);
 float water=wet*clamp(.255+.52*poolNoise+.205*worn+.238*longMark+.14*crack,.09,1.);
 float film=clamp(.66*water+.75*pool,0.,1.);
 asphalt*=1.-film*.49;
 float apron=smoothstep(-.16,.87,shoulder);
 asphalt*=mix(.58,1.,apron);
 float stripe=1.-smoothstep(1.481-fwidth(s)*.30,1.524+fwidth(s)*.3,abs(mod(s,9.)-1.5+chip*.05));
 float abrade=sharp*(chip*.109+crack*.012+ash*.016);
 float edge=lineMask(shoulder-.115+abrade,.082);
 float laneLine=lineMask(cent-1.75*sign(cent)+abrade,.077)*stripe*step(1.66,x)*step(x,span+aux-.93);
 float rub=surfNoise(vec2(x*2.,s*.36));
 float colorLoss=clamp(.77+longMark*.183+crack*.432+chip*.51+ash*.39,.153,.982);
 colorLoss*=1.-.67*smoothstep(.615,.923,rub+.27*crack-.35*ash)*sharp;
 float marking=max(edge,laneLine)*colorLoss;
 if(vExt.z<-.5)marking=edge*colorLoss;
 vec3 laneTint=vec3(.736,.726,.688)*(1.-.22*film)*(.859+fine*.253);
 diffuseColor.rgb*=mix(asphalt,laneTint,marking);
 float seam=abs(s-67.*floor(s/67.+.5));
 if(abs(s-9185.74)<375.)seam=abs(mod(s-9185.74+46.25,92.5)-46.25);
 if(vExt.z<-.5)seam=9.;
 float strip=lineMask(seam,.251)*sharp;
 float comb=abs(fract(x*8.333)-.5);
 float cut=max(lineMask(seam,.023+.031*step(.24,comb)),lineMask(seam-.159,.019))*sharp;
 float bolt=lineMask(seam-.104,.024)*lineMask(mod(x+.15,.3)-.15,.023)*sharp;
 float steelEdge=lineMask(seam-.067,.016)*sharp;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.111,.119,.123)*(.86+crack*.4),strip*.89);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.01,.013,.017),max(cut,bolt));
 diffuseColor.rgb+=vec3(.192,.201,.21)*steelEdge;
 diffuseColor.rgb*=.982-.52*covered;
 float edgeDrain=band(shoulder+.045,.148)*smoothstep(.28,.82,poolNoise+crack*.25);
 diffuseColor.rgb*=1.-.72*edgeDrain;
 `,roughnessmap_fragment:`
 roughnessFactor=clamp(.875+rough.y*1.31+crack*.236+ash*.058-.605*film-strip*.35+cut*.37,.219,.986);
 roughnessFactor=mix(roughnessFactor,.476-.09*wet,marking*.58);
 `,normal_fragment_maps:`
 vec2 bump=rough.xy*1.34+pit.xy*.93;
 vec3 perturb=mat3(viewMatrix)*vec3(bump.x,0.,bump.y);
 normal=normalize(normal+perturb*(1.17-.79*film)*sharp*(1.-.73*strip));
 `},finish:`
 float incident=clamp(dot(normalize(cameraPosition-vPoint),vec3(0.,1.,0.)),0.,1.);
 float fresnel=.035+.965*pow(1.-incident,4.7);
 float angleLoss=1.-smoothstep(18.,109.,viewDist);
 if(uReflect>.0&&uLake<.5&&wet>.04&&viewDist<159.){
  vec4 qR=uReflectPV*vec4(vPoint,1.);
  vec2 st=qR.xy/qR.w*.5+.5;
  float fade=smoothstep(.0,.083,st.x)*smoothstep(.0,.083,1.-st.x)*smoothstep(.0,.052,st.y)*smoothstep(.0,.052,1.-st.y);
  float gloss=clamp(film*.67+pool*.71,0.,1.);
  vec2 ripple=vec2(surfNoise(mac*9.)-.5,poolNoise-.5)*.025;
  vec2 jitter=(bump*vec2(.167,.42)+ripple)*mix(1.12,.171,gloss);
  float blur=mix(4.12,.62,gloss);
  vec3 specBlur=textureLod(uMirror,clamp(st+jitter,.001,.999),blur).rgb;
  specBlur+=textureLod(uMirror,clamp(st+vec2(-jitter.x,-2.28*jitter.y)-.5*ripple,.001,.999),blur+.49).rgb;
  specBlur+=textureLod(uMirror,clamp(st+vec2(.31*jitter.x,1.47*jitter.y),.001,.999),blur+.76).rgb;
  specBlur*=.333;
  float contribution=(.095+.68*fresnel)*clamp(.39*film+.514*pool,0.,1.)*fade*angleLoss;
  outgoingLight=mix(outgoingLight,specBlur,contribution*(1.-marking*.63));
 }else{
  outgoingLight+=uHorizon*.065*fresnel*film;
 }
 vec2 localCar=vec2(x-uCar.x,(s-uCar.y)*uDir);
 if(vExt.z>-.5){
  float y=localCar.y;
  float lamps=smoothstep(2.15,4.2,y)*(1.-smoothstep(12.,41.,y))*
  (1.-smoothstep(.24,1.,abs(abs(localCar.x)-.88)/max(1.35,y*.284)));
  outgoingLight+=vec3(.39,.45,.53)*lamps*uLamp*(.11+marking*.59)*(.68+.4*fine);
 }
 float pole=abs(mod(s+16.,32.)-16.);
 float light=(1.-smoothstep(0.,12.,pole))*(1.-smoothstep(.5,12.,x));
 outgoingLight+=vec3(.89,.61,.34)*uLamp*light*(.015+film*.016);
 outgoingLight*=.984+sharp*(.65*bump.x+.194*ash*(1.-film*.42)+.161*crack);
 `})}function l3(r){let e=new mt({side:rt,vertexColors:!0});return ji(e,"river",r,{fog:Zn,def:"uniform sampler2D uRough,uMirror,uWear;uniform mat4 uReflectPV;",after:{color_fragment:`
 vec2 drift=vec2(uNow*.033,uNow*.017);
 vec3 r=texture2D(uRough,vPoint.xz*.03+drift).rgb-.5;
 r+=texture2D(uRough,vPoint.xz*.08-drift.yx).rgb-.5;
 vec2 w=vPoint.xz;
 float dist=max(1.,distance(cameraPosition,vPoint));
 float detail=1.-smoothstep(140.,1410.,dist);
 float chop=sin(1.37*w.x+1.27*w.y+uNow*1.28+sin(.21*w.y-.22*w.x+uNow*.29));
 float peak=sin(.59*w.x+.87*w.y-uNow*1.477+sin(.11*w.x+uNow*.36)*3.21);
 float longWave=sin(.232*w.x-1.783*w.y+.73*uNow+sin(.39*w.y));
 float fine=sin(3.42*w.x-1.96*w.y+uNow*1.993+chop+peak)*detail;
 float coarse=.23*chop+.47*peak+.166*longWave+.228*fine;
 r.xy+=vec2(coarse*.117,.061*(longWave+.66*peak+.5*fine));
 vec3 n=normalize(vec3(r.r*.402,1.,r.g*.574));
 vec3 eye=normalize(vPoint-cameraPosition);
 float power=pow(1.-abs(dot(eye,n)),3.);
 vec3 ref=reflect(eye,n);
 float sun=pow(max(.0,dot(ref,uSun)),110.);
 vec3 bed=mix(vec3(.042,.074,.078),vec3(.127,.129,.097),clamp(.497+.216*coarse-abs(eye.y)*.28,0.,1.));
 vec3 color=mix(bed,uHorizon,.062+power*.51)*mix(.069,1.,uDay);
 vec3 micro=texture2D(uWear,vPoint.xz*vec2(.023,.052)+vec2(.013,-.03)*uNow).rgb;
 float large=texture2D(uWear,vPoint.xz*.003-drift*.069).g;
 float swell=sin(.52*vPoint.x+.9*vPoint.z+uNow*1.23+large*15.)*.47;
 if(uLake>.5){
  vec4 P=uReflectPV*vec4(vPoint,1.);
  vec2 uv=P.xy/P.w*.5+.5;
  vec2 offset=r.rg*vec2(.057,.238)+vec2(.009*(large-.123),.003*swell);
  float mixA=smoothstep(0.,.07,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
  vec3 env=textureLod(uMirror,clamp(uv+offset,.002,.998),1.35).rgb;
  env+=textureLod(uMirror,clamp(uv-offset*.7,.002,.998),1.49).rgb;
  float fresnel=pow(1.-clamp(-eye.y,0.,1.),3.);
  color=mix(color,env*.5,mixA*(.23+.49*fresnel));
 }
 color*=.791+1.04*micro.g+.28*large+.076*swell+.114*coarse;
 diffuseColor.rgb=color+(sun*.63+pow(max(.0,dot(ref,uSun)),1370.)*3.71)*vec3(1.,.76,.47)*uDay*(1.-uRain);
`}})}function h3(r){let e=new mt({vertexColors:!0,side:rt});return ji(e,"lights",r,{after:{color_fragment:`
 diffuseColor.rgb*=.31+2.9*uLamp;
 `},fog:Zn})}async function p1(r=!1){let e=new gs,t={};return await Promise.all(["aggregate","aggregateN","chip","pits","distress","wall","mould","stain","apartment","office","curtain","lanehouse","highrise","grass","bark","canopy","weeds","shops","pavers","roof","slab","leather","trees","gold","noon","cloud","river","bund"].map(async i=>{let n=await ad(e,i);["aggregateN","mould","pits","leather","gold","noon","cloud"].includes(i)||(n.colorSpace=Ut),["aggregate","aggregateN","chip","pits","distress","wall","mould","stain","apartment","office","curtain","lanehouse","highrise","grass","bark","weeds","shops","pavers","roof","slab","leather"].includes(i)&&(n.wrapS=n.wrapT=Tn,n.anisotropy=r?2:4),["gold","noon","cloud"].includes(i)&&(n.wrapS=Tn),["river","bund"].includes(i)&&(n.mapping=pa),t[i]=n})),t}var uh=class{constructor(e){this.tex=e;let t={uNow:0,uDusk:0,uNight:0,uDay:1,uLamp:0,uWet:0,uRain:0,uSky:new Re,uHorizon:new Re,uSun:new k,uSlab:e.slab,uCar:new k,uLake:0,uVista:0,uDir:1,uFog:0,uReflect:0,uMirror:null,uReflectPV:new Ye,uGrass:e.grass,uWeeds:e.weeds,uApt:e.apartment,uOffice:e.office,uTar:e.chip,uFine:e.aggregate,uRough:e.aggregateN,uPits:e.pits,uWear:e.distress,uWall:e.wall,uMould:e.mould,uStain:e.stain,uBlue:e.curtain,uHigh:e.highrise,uLane:e.lanehouse,uDome:e.noon},i=this.u=Object.fromEntries(Object.entries(t).map(([s,a])=>[s,{value:a}])),n={vertexColors:!0,side:rt};this.road=c3(i),this.street=p3(i),this.flat=new Vt(n),this.solid=ji(new Vt(n),"structure",i,{fog:Zn}),this.water=l3(i),this.roof=ji(new Vt({...n,map:e.roof}),"terracotta",i,{after:{color_fragment:`
    diffuseColor.rgb*=vec3(2.95,3.65,7.22);
    float edge=1.-smoothstep(.0,.13,vCoord.y);
    diffuseColor.rgb*=1.-edge*.42;
   `},fog:Zn}),this.shops=ji(new Vt({...n,map:e.shops}),"shop",i,{after:{color_fragment:`
    totalEmissiveRadiance+=diffuseColor.rgb*mix(vec3(.07),vec3(.594,.412,.294),uLamp);
   `}}),this.terrace=ji(new Vt(n),"roof terraces",i,{fog:Zn,def:"uniform sampler2D uSlab,uWall,uPits;",after:{color_fragment:`
    vec2 loc=vPoint.xz;
    vec3 concrete=texture2D(uSlab,loc*.112).rgb;
    vec3 wear=texture2D(uWall,loc*.021).rgb;
    vec2 tile=abs(fract(loc*vec2(.217,.0833))-.5);
    float edge=max(tile.x,tile.y);
    float gap=smoothstep(.474,.5,edge);
    diffuseColor.rgb*=vec3(.57)+concrete*1.34+wear*.472;
    diffuseColor.rgb*=1.-gap*.36-uWet*.22;
   `}}),this.pavers=new Vt({...n,map:e.pavers}),this.slab=new Vt({...n,map:e.slab}),this.building=o3(i),this.steel=ji(new At({...n,metalness:.39,roughness:.42}),"mildSteel",i,{fog:Zn}),this.glass=new At({...n,metalness:.51,roughness:.205,transparent:!0,opacity:.62,depthWrite:!1}),this.cement=u3(i),this.tree=d3(i,e.trees),this.light=h3(i),this.glow=f1(),this.grass=d1(i),this.earth=d1(i,!0),this.dark=new mt(n),this.paint=new At({...n,metalness:.18,roughness:.5})}};function f3(r,e){let t=new us(9200,44,22),i=new $t({side:Si,depthWrite:!1,fog:!1,uniforms:e.u,vertexShader:"varying vec3 vDir; void main(){vDir=position;vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*position,1.0); gl_Position=q.xyww;}",fragmentShader:`uniform sampler2D uDome;uniform float uDusk,uNight,uDay,uRain,uFog,uLamp;uniform vec3 uSun,uSky,uHorizon;varying vec3 vDir;
  void main(){
   vec3 dir=normalize(vDir);
   float az=atan(dir.z,dir.x);
   float sunAz=atan(uSun.z,uSun.x);
   float el=asin(clamp(dir.y,-1.,1.));
   vec2 uv=vec2(fract(.599+(az-sunAz)/6.283185307),clamp(el*.63661977,.002,.999));
   vec2 dx=dFdx(uv),dy=dFdy(uv);
   dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
   vec3 encoded=textureGrad(uDome,uv,dx,dy).rgb;
   vec3 x=pow(encoded,vec3(1.63934));
   vec3 field=min(vec3(28.),x/max(vec3(.008),1.-x));
   float upward=smoothstep(.0,.49,dir.y);
   float dusk=uDusk;
   vec3 sky=field*mix(vec3(1.21,1.23,1.25),vec3(1.44,.99,.82),dusk);
   float sx=clamp(dot(uSun,dir),0.,1.);
   vec3 night=mix(vec3(.067,.081,.145),vec3(.005,.009,.024),upward)*(.37+min(field,vec3(1.))*.67);
   sky=mix(sky,sky*vec3(.25,.338,.435),uRain);
   float glow=pow(sx,16.)*.40+pow(sx,159.)*.76+pow(sx,1560.)*1.6;
   sky+=vec3(1.,.565,.253)*glow*uDay*(1.-uRain)*(1.-uFog);
   float haze=mix(.029,.48,uFog*uFog);
   sky=mix(uHorizon,sky,smoothstep(-.032,haze,dir.y));
   sky=mix(sky,night,smoothstep(.365,.995,uNight));

   gl_FragColor=vec4(sky,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}),n=new Je(t,i);return n.renderOrder=-100,n.frustumCulled=!1,r.add(n),n}var dh=class{constructor(e,t){this.scene=e,this.mat=t,this.u=t.u,this.sky=f3(e,t),this.hemi=new Po(15199743,11840680,1.74),this.key=new Bs(16769724,2.04),this.key.castShadow=!0,this.fill=new Bs(10143469,.42),this.fill.position.set(-45,30,-35);let i=this.key.shadow;Object.assign(i.camera,{left:-43,right:43,top:43,bottom:-43,near:5,far:240}),i.normalBias=.043,i.bias=-181e-6,i.mapSize.set(1536,1536),i.radius=2.2,this.sun=new k,e.add(this.hemi,this.key,this.key.target,this.fill),e.fog=new uo(10662598,.00114)}set(e){let t=fi[e.weather],i=Hi[e.time],n=this.u,s=t.rain,a=e.time===3||e.time===0,o=i.night,c=this.lamp=Y(o*1.49+s*.34+t.fog*.17),l=1-o*.93,h=[1,1,.55,-1,-1,-1][e.time];this.sun.set(h,[.22,.54,1.8,.231,.41,.45][e.time],[-.63,.22,.43,-1.45,.36,-.65][e.time]).normalize(),this.key.color.set(a?16761734:16773599).lerp(new Re(10863871),H(o*.77,s*.69)),this.key.intensity=(a?3.7:3.13)*(1-s*.82)*(1-t.fog*.62)*l+.12,this.hemi.intensity=me(1.53,.43,o)*(1-s*.25),this.hemi.color.set(14346494).lerp(new Re(8494808),o),this.fill.intensity=me(.48,.19,o),this.scene.environment=this.mat.tex[o>.72?"bund":"river"],this.scene.environmentIntensity=me(.42,.18,o);let f=new Re(a?16766126:11849701).lerp(new Re(3161692),o).lerp(new Re(o>.8?2568251:10135992),Y(s*.7+t.fog));e.time===3&&!s&&f.set(14859168),this.scene.fog.color.copy(f),this.scene.fog.density=this.fog=68e-5+t.fog*.00195+o*16e-5,n.uSun.value.copy(this.sun),n.uHorizon.value.copy(f),n.uSky.value.set(o>.8?1054766:6791111),n.uDusk.value=a&&!s&&e.weather!==3?1:0,n.uNight.value=o,n.uDay.value=l,n.uLamp.value=c,n.uWet.value=t.wet,n.uRain.value=s,n.uFog.value=t.fog,n.uDome.value=this.mat.tex[s||e.weather===3?"cloud":i.sky]}move(e,t,i,n=null){let s=this.key,a=s.shadow,o=a.camera;this.u.uVista.value=n?1:0,this.scene.fog.density=this.fog*(n?me(n.place.fov<11?.258:.667,1,this.u.uFog.value):1);let c=n?Y(n.place.fov*7,150,342):43,l=n?.focus;o.right!==c&&(Object.assign(o,{left:-c,right:c,top:c,bottom:-c,near:5,far:n?2400:240}),o.updateProjectionMatrix(),a.bias=n?-62e-6:-181e-6,a.normalBias=n?.24:.043),n?(s.target.position.set(l[0],l[1]*.53,l[2]),s.position.copy(s.target.position).addScaledVector(this.sun,1100)):(s.target.position.set(t.x+t.h*18,t.y,t.z-t.c*18),s.position.copy(s.target.position).addScaledVector(this.sun,130)),this.u.uCar.value.set(e.x,e.s,e.dir),this.u.uDir.value=e.dir,this.u.uNow.value=i}};function u3(r){return ji(new At({side:rt,vertexColors:!0,metalness:.026,roughness:.88,envMapIntensity:.15}),"barrier-plinth",r,{def:"uniform sampler2D uWall,uStain,uMould;",after:{color_fragment:`
  float x=vCoord.x,y=vCoord.y;
  vec2 face=vec2(x*1.53,y*.494);
  vec3 w=texture2D(uWall,face).rgb;
  float patina=texture2D(uStain,vec2(x*.735,y*.492)).g;
  vec3 mold=texture2D(uMould,face).rgb-.5;
  float slot=abs(fract(x+.5)-.5)*5.;
  float cut=lineMask(slot,.009);
  float seam=(1.-smoothstep(.0,.051,slot));
  float wide=mix(.79,1.04,hash12(vec2(floor(x),1.)));
  float base=1.-smoothstep(.015,.235,y+patina*.134);
  float dirt=clamp((patina-.21)*5.14+(w.r-.37)*3.54,-.4,.34);
  float run=texture2D(uStain,vec2(x*4.693,.14*y+.2)).r;
  float streak=(1.-smoothstep(.18,.34,run))*smoothstep(-.04,.91,y);
  float wtr=uWet*clamp(.42+.56*base+.31*streak,.0,1.);
  float metalShade=(1.-smoothstep(.70,.854,y))*.066+.92;
  vec3 clay=mix(w,vec3(patina),.396)*wide;
  clay*=vec3(.93,.992,1.083)*(.953+.53*dirt);
  clay*=1.-.516*base-.22*streak-.14*seam;
  clay*=1.-.65*cut;
  vec2 holeCoord=vec2(fract(x*2.+.035)-.5,(y-.47)*.4);
  float recess=lineMask(length(holeCoord),.007);
  diffuseColor.rgb*=clay*metalShade*(1.-.28*wtr)*(1.-.613*recess);
  `,roughnessmap_fragment:`
    roughnessFactor=clamp(.858-wtr*.329+.28*dirt,.37,.97);
  `,normal_fragment_maps:`
    vec3 Tdir=normalize(dFdx(vPoint));
    vec3 Udir=normalize(dFdy(vPoint));
    normal=normalize(normal+mat3(viewMatrix)*(Tdir*mold.x+Udir*mold.y)*2.5);
  `}})}function d1(r,e=!1){let t=new Vt({side:rt,vertexColors:!0});return ji(t,"ground-"+e,r,{fog:Zn,def:"uniform sampler2D uGrass,uWeeds,uTar,uWall;",after:{color_fragment:`
   vec2 tile=vPoint.xz;
   vec3 grass=texture2D(uGrass,tile*.1953).rgb;
   vec3 weeds=texture2D(uWeeds,tile*.017).rgb;
   vec3 farTint=texture2D(uGrass,tile*.003).rgb;
   float high=grass.g;
   float near=1.-smoothstep(62.,465.,length(cameraPosition-vPoint));
   vec3 park=mix(weeds*.73,grass,near*.78)*vec3(.55,1.156,.67);
   park*=.73+.41*farTint.g*5.;
   ${e?`
     vec3 plaza=texture2D(uTar,tile*.095).rgb;
     float lots=smoothstep(.055,.18,texture2D(uWeeds,floor(tile*.037)*.1).g);
     vec3 soil=mix(park,plaza*vec3(.66,.653,.595),lots*.87);
     diffuseColor.rgb=soil*mix(.58,.82,near);
   `:`
     diffuseColor.rgb*=park*vec3(7.,5.6,7.);
   `}
   diffuseColor.rgb*=1.-uWet*.24;
  `}})}function d3(r,e){return ji(new Vt({side:rt,vertexColors:!0,map:e,alphaTest:.37}),"tree-cards",r,{after:{color_fragment:`
  float distanceToTree=distance(vPoint,cameraPosition);
  if(distanceToTree<156.)discard;
  diffuseColor.rgb*=vec3(.97,1.12,1.13)*mix(.86,1.15,smoothstep(.02,.84,vCoord.y));
 `}})}function m1(r,e){let t=new Vt({map:e});return ji(t,"city-lots",r,{fog:Zn,def:"uniform sampler2D uGrass,uTar,uWall,uWeeds;",after:{map_fragment:`
  vec2 at=vPoint.xz;
  float green=smoothstep(.005,.078,diffuseColor.g-diffuseColor.r);
  vec3 grain=texture2D(uGrass,at*.12).rgb;
  vec3 broad=texture2D(uWeeds,at*.0143).rgb;
  vec3 street=texture2D(uTar,at*.086).rgb;
  float lights=hash12(floor(at/vec2(13.,11.)));
  float change=hash12(floor(at/vec2(35.,41.)));
  float apron=mix(.83,1.13,change);
  vec3 speckle=mix(vec3(.614)+street*1.6,vec3(.53,.6,.69)+grain.g*2.91+broad.g*.51,green);
  diffuseColor.rgb*=speckle*(.814-.18*uWet)*apron;
  totalEmissiveRadiance+=vec3(.027,.016,.009)*uLamp*step(.63,lights)*(1.-green*.91)*diffuseColor.g*6.;
 `}})}function p3(r){let e=new Vt({side:rt,vertexColors:!0});return ji(e,"city-traffic-ways",r,{has:!0,fog:Zn,def:"uniform sampler2D uTar,uFine,uWear;",after:{color_fragment:`
  float wide=vExt.x,lanes=vExt.y;
  float x=vCoord.x,s=vCoord.y,halfW=wide*.5;
  float w=(wide-.46)/lanes,laneX=(x+halfW-.23)/w;
  float reach=distance(cameraPosition,vPoint);
  float close=1.-smoothstep(185.,700.,reach);
  float grain=texture2D(uTar,vPoint.xz*.086).g;
  float stain=texture2D(uWear,vPoint.xz*.051).g;
  float wheel=abs(fract(laneX)-.5)*w;
  float band=1.-smoothstep(.16,.51,abs(wheel-.78));
  float side=halfW-abs(x);
  float wip=(.72+grain*.94+stain*.57)*(.98-band*.135);
  float ledge=lineMask(side-.267,.095)*step(5.2,wide);
  float ix=floor(laneX+.5);
  float dash=1.-smoothstep(1.34,1.73,abs(mod(s,8.)-4.));
  float border=lineMask((laneX-ix)*w,.086)*step(.5,ix)*step(ix,lanes-.5);
  float mid=lineMask(x,.098)*(1.-step(.5,vExt.z))*step(5.51,wide);
  float prev=vColor.r>0.?s-vColor.r:10000.;
  float next=vColor.g>0.?vColor.g-s:10000.;
  float curb=min(prev,next);
  float transition=smoothstep(1.97,3.48,curb);
  float stripes=lineMask(abs(mod(x,1.)-.5),.218)*(1.-smoothstep(1.24,1.92,abs(curb)))*step(.46,side);
  float stopLine=lineMask(curb-3.28,.169)*step(.3,side);
  float paint=clamp(max(stripes,stopLine)+max(ledge,dash*border)*transition,0.,1.);
  vec3 bed=mix(vec3(.087,.093,.102),vec3(.069,.073,.083),step(1.5,vExt.z))*wip;
  bed*=.7+.3*smoothstep(0.,.68,side);
  bed=mix(bed,vec3(.71,.677,.593)*wip,paint*mix(.32,.86,close));
  bed=mix(bed,vec3(.747,.467,.104)*wip,mid*transition*.76);
  float lampSpacing=mod(s+vColor.b,32.)-16.;
  float pool=exp(-(.025*side*side+.016*lampSpacing*lampSpacing));
  vec3 view=normalize(cameraPosition-vPoint);
  vec3 halfV=normalize(view+uSun);
  float sun=pow(max(0.,halfV.y),114.)*(1.-uRain);
  float shine=.39+.47*smoothstep(.12,.27,grain);
  diffuseColor.rgb=bed*(.79-.21*uWet);
  totalEmissiveRadiance+=uLamp*pool*vec3(.13,.093,.059)*(.5+shine*.84);
  totalEmissiveRadiance+=shine*uWet*(uHorizon*.081+uDay*sun*vec3(.518,.362,.195));
 `}})}var Ei=new k,Yi=new k;function m3(r,e,t){let i=r.x,n=r.y,s=r.z,a=t.w*.5,o=t.l*.5;for(let c=0;c<4;c++){let l=e[c];if(!l||l.power<.142)continue;let h=c>1,f=h?i:s,u=c===0||c===2?-1:1,d=f*u,p=h?s+l.along*o:i-l.side*a,x=re((h?1.24:1.19)*1.21,.026,B(p)),m=re((h?a:o)-(h?.33:.82),h?a:o,d),b=re(.13,.38,n)*re(te(t.h*.921,1.437),.71,n),v=x*m*b;if(v<4e-4)continue;let y=ie(p*12+n*4+le(23*n))*.47+ie(n*37+p*5)*.38+le(p*7-n*19)*.15,M=v*l.power,S=(h?.095:.246)*M*(.945+y*.138);h?r.x-=u*S:r.z-=u*S,r.y+=M*(.025*y+.027*ie(d*14+p*3.4)+.036)}}var qo=class{constructor(e){this.car=e,this.parts=[],this.marks=Array.from({length:4},()=>new xt),this.damage=null,this.dirty=!1}prepare(){let e=this.car;e.root.updateWorldMatrix(!0,!0);let t=e.root.matrixWorld.clone().invert();e.root.traverse(i=>{if(!i.isMesh)return;let n=i;for(;n&&n!==e.root;){if(n.name?.startsWith("wheel_")||n.name==="steering_wheel"||n.userData.driver)return;n=n.parent}let s=i.geometry;if(!s.attributes.position||i.material.name==="plate")return;let a=t.clone().multiply(i.matrixWorld),o=i.geometry;i.geometry=s.clone(),this.parts.push({object:i,original:o,mx:a,back:a.clone().invert(),pos:i.geometry.attributes.position,normal:i.geometry.attributes.normal})})}respond(e){if(this.damage===e)return;this.damage=e;let t=e?.some(n=>n&&n.power>.119);if(!this.dirty&&!t)return;let i=this.car.spec;this.parts.length||this.prepare(),this.dirty=!!t;for(let n=0;n<4;n++){let s=e?.[n],a=n>1;if(!s){this.marks[n].set(0,0,0,0);continue}this.marks[n].set(s.side*i.w*.471,.61,-s.along*i.l*.462,s.power)}for(let{object:n,original:s,mx:a,back:o,pos:c,normal:l}of this.parts){let h=n.userData.licence,f=s.attributes.position,u=s.attributes.normal;for(let d=0;d<c.count;d++){if(Ei.fromBufferAttribute(f,d),t){Ei.applyMatrix4(a),Yi.copy(Ei),m3(Ei,e,i),h&&(Ei.z+=.021*oi(Ei.z));let p=Ei.distanceToSquared(Yi);if(Ei.applyMatrix4(o),l&&u){if(Yi.fromBufferAttribute(u,d),p>1e-6){let g=Y(Math.sqrt(p)*5)*.162;Yi.x+=g*le(Ei.z*37+Ei.y*31),Yi.y+=g*ie(Ei.y*39+Ei.x*14),Yi.z+=g*ie(Ei.x*42+Ei.y*11),Yi.normalize()}l.setXYZ(d,Yi.x,Yi.y,Yi.z)}}else l&&u&&(Yi.fromBufferAttribute(u,d),l.setXYZ(d,Yi.x,Yi.y,Yi.z));c.setXYZ(d,Ei.x,Ei.y,Ei.z)}c.needsUpdate=!0,l&&(l.needsUpdate=!0),n.geometry.computeBoundingSphere()}}release(){for(let{object:e,original:t}of this.parts)e.geometry.dispose(),e.geometry=t;this.parts=[]}};var sn=new _t,fd=new k,g3=new Re,x3=new k(0,0,1);function ud(r,e,t,i,n){let s=new Mi(e,t,i);return s.count=0,s.layers.set(pn),s.renderOrder=n,s.frustumCulled=!1,s.instanceMatrix.setUsage(Xn),r.add(s),s}function mh(r,e,t){r.count>=r.instanceMatrix.count||(sn.updateMatrix(),r.setMatrixAt(r.count,sn.matrix),r.setColorAt(r.count++,g3.set(e).multiplyScalar(t)))}var g1=[1515818,2500908,10074054,11719914,5329756,8397092,3487289,1842466],gh=class{constructor(e,t){this.hot=ud(e,new Bi(1,1,1),new mt({blending:Gn,transparent:!0,depthWrite:!1,fog:!1}),380,6),this.chips=ud(e,new mr(.58,0),new At({metalness:.54,roughness:.29}),175,1),this.flash=ud(e,new Tt,new mt({map:t.glow,blending:Gn,transparent:!0,depthWrite:!1}),70,7),this.sets=[this.hot,this.chips,this.flash]}draw(e,t,i,n){for(let c of this.sets)c.count=0;let s=e.elapsed,a=e.p,o=e.contacts;if(o)for(let c=o.length-1;c>=0;c--){let l=o[c],h=s-l.at;if(h<0)continue;if(h>2.2)break;if(B(a.s-l.s)>78)continue;let f=l.power,u=tt(l.seed),d=l.kind==="rail",p=d||l.kind==="side";if(f<.12||l.drag&&h>.53)continue;let g=l.side,x=l.along*a.l*.5,m=e.road.frame(l.s+l.dir*x,l.dir,l.x+g*a.w*.483),b=re(.07,.9,f),v=d?1.47:1,y=n?.62:1,M=l.v,S=re(l.drag?.074:.137,0,h)*f;if(S>.008&&(sn.position.set(...oe(m,0,.44,0)),sn.quaternion.copy(t.quaternion),sn.scale.set(1.85*S+.18,.92*S+.13,1),mh(this.flash,16762491,(l.drag?.62:2.6)*S),i.halo.point(m,0,.47,0,16744486,S*1.86,.27)),h<.85){let A=(l.drag?18:(17+83*b)*v)*y*(1-a.wet*.255);for(let _=0;_<A;_++){let w=u()*(l.drag?.037:.137),E=h-w,R=(.112+u()*.37)*(.55+.58*b),I=(u()-.5)*(d?5.5:16)*(b+.32)-(d?g*2.64:0),L=(u()-.19)*(2.3+4.86*b),D=(l.drag?.42+u()*.4:.42+u()*.61)*M-(d?8.5:5)*u(),U=.005+u()*.018,V=u(),O=.25+u()*.46;if(E<0||E>R)continue;let z=I*E,W=O+L*E-6.78*E*E,K=D*E+.76*M*w;W<.025&&(W=.03+B(W)*.172);let J=re(R,.05,E)*(.56+V*.64)*(.66+b*.54);sn.position.set(...oe(m,z,W,K)),fd.set(m.c*I+(D-.45*M)*m.h,L-13.56*E,m.h*I-(D-.45*M)*m.c);let he=fd.length();sn.quaternion.setFromUnitVectors(x3,fd.normalize()),sn.scale.set(U,U*1.12,.026+he*(.0045+V*.0094)),mh(this.hot,V<.35?16739355:V<.84?16755763:16773042,J*(6+V*8)),V>.71&&(sn.quaternion.copy(t.quaternion),sn.scale.setScalar(.102+U*3),mh(this.flash,16748553,J*.385))}}if(l.drag)continue;let T=(d?5:13+42*b)*y;for(let A=0;A<T;A++){let _=u()*.136,w=h-_,E=(u()-.5)*(.8+b)*7-(d?g*1.66:0),R=M*me(.33,.953,u())+(u()-.58)*13,I=u()*5.1*(.55+b)-.63,L=.28+u()*.48,D=.865+u()*1.33,U=(.025+u()*.107)*(.42+.64*b),V=u()*Ce,O=u()*Ce,z=u()*Ce,W=8+u()*19,K=g1[A%g1.length];if(w<0||w>D)continue;let J=(I+Math.sqrt(I*I+19.62*L))/9.81,he=L+I*w-4.905*w*w,fe=w;if(w>J){let q=w-J,ee=(9.81*J-I)*.375;he=q*(ee-4.905*q),fe=J+.22*(1-Math.exp(-q*2.81)),he<0&&(he=.018*B(ie(w*21)))}let ve=U*re(D,D-.216,w);sn.position.set(...oe(m,E*fe,H(.014,he),R*fe+_*M*.92)),sn.rotation.set(V+W*fe,O+W*.73*fe,z+W*1.34*fe),sn.scale.set(ve,ve*(A%4?.25:.86),ve*1.82),mh(this.chips,K,1.2)}if(h<1.26&&f>.21){let A=a.wet;for(let _=0;_<12*y;_++){let w=h-u()*.096;if(w<0)continue;let E=(.69+u()*.93)*(1+w*1.68)*(.68+b*.64),R=(u()-.5)*(.76+2.78*w)-g*.68*w,I=oe(m,R,.24+u()*.42+w*(.68+u()*.71),M*w*(.07+u()*.71)),L=(.071+f*.1)*re(1.24,.09,w)*re(0,.085,w)*(.96-.45*A);i.tyres.sprite(...I,E*1.32,E,u()*Ce,L,.37+.096*A,.366+.097*A,.347+.15*A)}}}for(let c of this.sets)c.visible=c.count>0,c.count&&(c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=!0)}};var es=new k,ki=new k,Qn=new k,Ia=new k,xh=new k,v1=new Re,Ca=new Ye,dd=(r,e)=>new wi(new Float32Array(e*r),r).setUsage(Xn);function pd(r,e,t,i,n,s=Zt){let a=new Mi(e,t,i);return a.instanceMatrix.setUsage(Xn),a.layers.set(s),a.frustumCulled=!1,a.renderOrder=n,a.count=0,r.add(a),a}var bh=class{constructor(e,t){let n=new Tt(1,1).rotateX(-pe/2),s=this.source=dd(4,236);n.setAttribute("bulb",s),this.mesh=pd(e,n,new $t({uniforms:t.u,blending:Gn,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
    attribute vec4 bulb;
    varying vec4 lightPoint;
    varying vec3 rgb,xyz,planeN;
    varying vec2 coverage;
    void main(){
     vec4 p=instanceMatrix*vec4(position,1.);
     xyz=p.xyz;
     planeN=normalize(instanceMatrix[1].xyz);
     lightPoint=bulb;rgb=instanceColor;coverage=uv;
     gl_Position=projectionMatrix*viewMatrix*p;
    }
   `,fragmentShader:`
    uniform sampler2D uRough,uPits,uFine;
    uniform float uWet,uRain;
    varying vec4 lightPoint;
    varying vec3 rgb,xyz,planeN;
    varying vec2 coverage;
    void main(){
     vec3 V=cameraPosition-xyz,L=lightPoint.xyz-xyz;
     float ll=length(L),vv=length(V);
     vec3 H=normalize(L/ll+V/vv);
     vec2 tc=xyz.xz;
     vec2 rough=texture2D(uRough,tc*.166).rg-.5;
     vec2 pits=texture2D(uPits,tc*.133).rg-.5;
     vec2 fine=texture2D(uFine,tc*.279).rg;
     vec2 slopes=rough*1.14+pits*.78;
     float wetness=clamp(uWet+3.11*(fine.x-.066)-length(slopes)*.83,.07,1.);
     vec3 N=normalize(planeN+vec3(slopes.x,.0,slopes.y)*mix(.74,.24,wetness));
     float nDotH=clamp(dot(N,H),0.,1.);
     float nDotV=clamp(dot(N,V/vv),0.,1.);
     float nDotL=clamp(dot(N,L/ll),.0,1.);
     float a=mix(.29,.093,wetness)+.47*length(slopes)+.036*lightPoint.w;
     float a2=a*a;
     float k=a2/(nDotH*nDotH*(a2-1.)+1.);
     float fresnel=.093+.907*pow(1.-nDotV,3.);
     float spec=k*k*(.138+1.04*fresnel)*min(1.,3.6*nDotL);
     float diffuse=.018*nDotL;
     float attenuation=1./(1.+.124*ll*ll+.006*vv);
     float cap=pow(min(1.,length(coverage*2.-1.)),4.);
     float frame=smoothstep(.015,.46,coverage.x)*smoothstep(.015,.46,1.-coverage.x);
     float m=(1.-cap)*smoothstep(.0,.167,coverage.y)*smoothstep(.0,.173,1.-coverage.y);
     float granule=clamp(.45+fine.y*6.34+2.78*rough.y,.183,1.8);
     vec3 light=rgb*(spec*wetness*wetness*7.35+diffuse)*attenuation*granule*m*frame;
     gl_FragColor=vec4(light,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }
   `}),236,3)}start(e){this.cam=e,this.mesh.count=0}point(e,t,i,n,s,a,o=0){if(a<.011||this.mesh.count>=236)return;let c=this.mesh,l=c.count++;es.set(...oe(e,t,.029,n)),Qn.set(-e.h*e.slope,1,e.c*e.slope).normalize(),xh.copy(es).addScaledVector(Qn,i),ki.subVectors(es,this.cam.position);let h=H(.33,-ki.dot(Qn));ki.addScaledVector(Qn,h);let f=ki.length();ki.normalize(),f<.02&&ki.set(-e.h,0,e.c),Ia.crossVectors(Qn,ki).normalize();let u=Y(f*i/(h+i),.4,12),d=Y(3.41+2.45*u,3.55,23);es.addScaledVector(ki,-d*.346),Ia.multiplyScalar(2.56+u*.715+o*2.24),ki.multiplyScalar(d),Ca.makeBasis(Ia,Qn,ki).setPosition(es),c.setMatrixAt(l,Ca),c.setColorAt(l,v1.set(s).multiplyScalar(a)),this.source.setXYZW(l,xh.x,xh.y,xh.z,o)}end(){let e=this.mesh;e.visible=e.count>0,e.count&&(e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=this.source.needsUpdate=!0)}};function b3(){return ci(128,128,(r,e,t)=>{let i=tt(9034);for(let n=0;n<1580;n++){let s=i()*Ce,a=i()**.73,o=64+le(s)*a*50,c=64+ie(s)*a*49,l=1.35+14*i(),h=r.createRadialGradient(o,c,.5,o,c,l);h.addColorStop(0,"rgba(255,255,255,"+.13*(1-a)+")"),h.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=h,r.fillRect(o-l,c-l,l*2,l*2)}for(let n=0;n<390;n++){let s=i()*Ce,a=i()**.68*61,o=64+le(s)*a,c=64+ie(s)*a;r.fillStyle="rgba(255,255,255,"+(.13+i()*.54)*(1-a/82)+")",r.fillRect(o,c,.5+i()*.61,.74+i()*2.13)}})}var v3=r=>new Tt(1,1),x1=new _i,y3=new k,_3=new k(0,0,1),b1=new k,w3=new k,vh=class{constructor(e,t){this.vehicles=new Map;let n=v3();this.strength=dd(1,1050),n.setAttribute("strength",this.strength);let s=new mt({map:b3(),transparent:!0,depthWrite:!1,opacity:.89,fog:!0});s.onBeforeCompile=c=>{c.vertexShader=`attribute float strength; varying float fineMist;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
fineMist=strength;`),c.fragmentShader=`varying float fineMist;
`+c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.a*=fineMist;`)},this.haze=pd(e,n,s,1050,4,pn);let a=new Tt(1,1).rotateX(-pe/2),o=this.opacity=dd(1,520);a.setAttribute("track",o),this.ruts=pd(e,a,new $t({uniforms:t.u,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
    attribute float track;
    varying float k,offset;
    varying vec3 xyz;
    void main(){
     vec4 p=instanceMatrix*vec4(position,1.);
     xyz=p.xyz;k=track;offset=uv.x;
     gl_Position=projectionMatrix*viewMatrix*p;
    }
   `,fragmentShader:`
    uniform sampler2D uRough,uPits;
    varying float k,offset;
    varying vec3 xyz;
    void main(){
     vec2 uv=xyz.xz;
     float pits=texture2D(uPits,uv*.136).r-.5;
     float grain=texture2D(uRough,uv*.143).g-.5;
     float x=offset+grain*.21;
     float tread=smoothstep(.011,.18,x)*smoothstep(.011,.18,1.-x);
     float channel=1.-smoothstep(.1,.224,abs(fract(x*4.+.48)-.5));
     float strength=clamp(.73+grain*2.5+pits*2.04,.23,1.);
     gl_FragColor=vec4(.0017,.0027,.0033,k*strength*tread*(1.-channel*.42));
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }
   `}),520,1),this.salt=Array.from({length:1024},tt(5817)),this.frame=0}clear(){this.vehicles.clear()}begin(e,t,i,n,s,a){this.cam=e,this.t=t,this.wet=i,this.lamp=n,this.low=s,this.frame++,this.game!==a&&(this.clear(),this.game=a),this.ruts.count=this.haze.count=0}sprite(e,t,i,n,s,a,o,c,l,h){let f=this.haze;if(f.count>=1050||o<.007)return;let u=f.count++;es.set(e,t,i),x1.setFromAxisAngle(_3,a).premultiply(this.cam.quaternion),Ca.compose(es,x1,y3.set(n,s,1)),f.setMatrixAt(u,Ca),f.setColorAt(u,v1.setRGB(c,l,h)),this.strength.setX(u,o)}strip(e,t,i,n){let s=this.ruts;if(s.count>=520||n<.019)return;let a=s.count++;ki.subVectors(e,t);let o=ki.length();if(o<.018||o>7){s.count--;return}ki.multiplyScalar(1/o),Qn.set(0,1,0),Ia.crossVectors(Qn,ki).normalize(),Qn.crossVectors(ki,Ia),es.copy(e).lerp(t,.5),es.y+=.018,Ca.makeBasis(Ia.multiplyScalar(i),Qn,ki.multiplyScalar(o+.006)).setPosition(es),s.setMatrixAt(a,Ca),this.opacity.setX(a,n)}vehicle(e,t,i,n,s=!1){if(n>(this.low?38:75)||t.v<1.35)return;let a=this.t,o=s?-1:t.id,c=this.wet*(1-(t.cover||0)*.97),l=re(3,31,t.v),h=re(.14,.87,t.skid||0);if(c<.18&&h<.02&&!s&&!this.vehicles.has(o))return;let f=i.w*.41,u=i.base*.492,d=e.a+(t.yaw||0)+(t.spin||0),p=ie(d),g=le(d),x={...e,h:p,c:g},m=this.vehicles.get(o)||{path:[],time:-100,s:NaN},b=m.path;(B(t.s-m.s)>10||a-m.time>.27)&&(b.length=0);let v=h*l,y=re(.27,.99,c),M=(.31+l*.69)*y;if(!b.length||B(t.s-m.s)>(s?.46:1.33)||a-m.time>.082){let U={s:t.s,time:a,intensity:.33*M+v*(.78-y*.52)},V=s?61:13;for(let O of[-1,1])U[O]=new k(...oe(x,f*O,0,-u));b.unshift(U),b.length>V&&b.pop(),m.time=a,m.s=t.s}m.last=this.frame,this.vehicles.set(o,m);let S=re(41,16,n),T=re(72,24,n),A=M*l,_=s?1.5:.67;if((s||!this.low)&&S>0)for(let U=1;U<b.length;U++){let V=b[U-1],O=b[U],z=O.intensity*re(_,_*.155,a-V.time)*S;if(!(z<.02))for(let W of[-1,1])this.strip(V[W],O[W],.301,z)}if(A+v<.06||T<=0)return;let w=s?this.low?14:32:n>28?7:15,E=(1-this.lamp*.755)*(.76+v*.12),R=t.braking?.12:.05*this.lamp,I=this.salt,L=3.26,D=s?.73:1;for(let U=0;U<w;U++)for(let V of[-1,1]){let O=(U+155+(V<0?325:0)+B(o)*7)%864,z=(U/w+I[O]*.023+a*L)%1,W=I[O+21],K=.23+W*.21+z*(.68+W*.78)*(1.13+t.v*.125),J=b[0][V],he=null,fe=0;for(let Fe=1;Fe<b.length;Fe++){let Ae=B(m.s-b[Fe].s);if(Ae>=K){he=b1.lerpVectors(b[Fe-1][V],b[Fe][V],Y((K-fe)/H(.01,Ae-fe)));break}fe=Ae}he||(he=b1.copy(J).add(w3.set(-p*K,-e.slope*K,g*K)));let ve=V*(.07+(W-.34)*z*(1.28+l*.47))+.03,q=.07+(I[O+14]*.63+.091)*z*(.66+l*.58),ee=.37+(.74+.86*I[O+37])*(.16+z)*(.77+l*.87),ye=(A*.132+v*.157)*T*(1-z*.84)*te(1,z*15)*D;this.sprite(he.x+ve*g,he.y+q,he.z+ve*p,ee*(1.15+z*.52),ee*.93,I[O+7]*Ce,ye,E*.81+R*(1-z),E*.911,E)}}end(){for(let[e,t]of this.vehicles)t.last<this.frame-3&&this.vehicles.delete(e);for(let e of[this.haze,this.ruts])e.visible=e.count>0,e.count&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0));this.strength.needsUpdate=this.opacity.needsUpdate=!0}};function md(r,e){if(e===Lu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===va||e===Ho){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let i=t.count-2,n=[];if(e===va)for(let a=1;a<=i;a++)n.push(t.getX(0)),n.push(t.getX(a)),n.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(n.push(t.getX(a)),n.push(t.getX(a+1)),n.push(t.getX(a+2))):(n.push(t.getX(a+2)),n.push(t.getX(a+1)),n.push(t.getX(a)));n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var yh=class extends Hn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Nd(t)})}load(e,t,i,n){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=bs.extractUrlBase(e);a=bs.resolveURL(l,this.path)}else a=bs.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){n?n(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new ua(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===S1){try{a[bt.KHR_BINARY_GLTF]=new Fd(e)}catch(f){n&&n(f);return}s=JSON.parse(a[bt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Wd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let f=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(f){case bt.KHR_MATERIALS_UNLIT:a[f]=new yd;break;case bt.KHR_DRACO_MESH_COMPRESSION:a[f]=new Od(s,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:a[f]=new Bd;break;case bt.KHR_MESH_QUANTIZATION:a[f]=new zd;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,s){i.parse(e,t,n,s)})}};function M3(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vd=class{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new Re(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],yi);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Bs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ko(h),l.distance=f;break;case"spot":l=new Do(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ts(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),n=Promise.resolve(l),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},yd=class{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return mt}extendParams(e,t,i){let n=[];e.color=new Re(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],yi),e.opacity=a[3]}s.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",s.baseColorTexture,Ut))}return Promise.all(n)}},_d=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=n.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},wd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Pe(o,o)}return Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=n.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=n.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],yi)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ut)),a.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(o[0],o[1],o[2],yi),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=n.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Cd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(o[0],o[1],o[2],yi),a.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,Ut)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let s=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Dd=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=n.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},kd=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=n.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},Ud=class{constructor(e){this.name=bt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],s=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=n.byteOffset||0,l=n.byteLength||0,h=n.count,f=n.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,n.mode,n.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(d),h,f,u,n.mode,n.filter),d})})}else return null}},Nd=class{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let l of n.primitives)if(l.mode!==mn.TRIANGLES&&l.mode!==mn.TRIANGLE_STRIP&&l.mode!==mn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,d=[];for(let p of f){let g=new Ye,x=new k,m=new _i,b=new k(1,1,1),v=new Mi(p.geometry,p.material,u);for(let y=0;y<u;y++)c.TRANSLATION&&x.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&b.fromBufferAttribute(c.SCALE,y),v.setMatrixAt(y,g.compose(x,m,b));for(let y in c)if(y==="_COLOR_0"){let M=c[y];v.instanceColor=new wi(M.array,M.itemSize,M.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,c[y]);_t.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},S1="glTF",Xo=12,y1={JSON:1313821514,BIN:5130562},Fd=class{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==S1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-Xo,s=new DataView(e,Xo),a=0;for(;a<n;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===y1.JSON){let l=new Uint8Array(e,Xo+a,o);this.content=i.decode(l)}else if(c===y1.BIN){let l=Xo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Od=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let f=Vd[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=Vd[h]||h.toLowerCase();if(a[h]!==void 0){let u=i.accessors[e.attributes[h]],d=Pa[u.componentType];l[f]=d.name,c[f]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(f,u){n.decodeDracoFile(h,function(d){for(let p in d.attributes){let g=d.attributes[p],x=c[p];x!==void 0&&(g.normalized=x)}f(d)},o,l,yi,u)})})}},Bd=class{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},zd=class{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}},_h=class extends ds{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=n-t,f=(i-t)/h,u=f*f,d=u*f,p=e*l,g=p-l,x=-2*d+3*u,m=d-u,b=1-x,v=m-u+f;for(let y=0;y!==o;y++){let M=a[g+y+o],S=a[g+y+c]*h,T=a[p+y+o],A=a[p+y]*h;s[y]=b*M+v*S+x*T+m*A}return s}},S3=new _i,Hd=class extends _h{interpolate_(e,t,i,n){let s=super.interpolate_(e,t,i,n);return S3.fromArray(s).normalize().toArray(s),s}},mn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Pa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_1={9728:bi,9729:vi,9984:vl,9985:ma,9986:yr,9987:zi},w1={33071:Nn,33648:$r,10497:Tn},gd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},T3={CUBICSPLINE:void 0,LINEAR:or,STEP:ar},xd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function A3(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new At({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Sn})),r.DefaultMaterial}function Ar(r,e,t){for(let i in t.extensions)r[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ts(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function E3(r,e,t){let i=!1,n=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let f=e[l];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(n=!0),f.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(r);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let f=e[l];if(i){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):r.attributes.position;a.push(u)}if(n){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):r.attributes.normal;o.push(u)}if(s){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):r.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],f=l[1],u=l[2];return i&&(r.morphAttributes.position=h),n&&(r.morphAttributes.normal=f),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function R3(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)r.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function C3(r){let e,t=r.extensions&&r.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+bd(t.attributes):e=r.indices+":"+bd(r.attributes)+":"+r.mode,r.targets!==void 0)for(let i=0,n=r.targets.length;i<n;i++)e+=":"+bd(r.targets[i]);return e}function bd(r){let e="",t=Object.keys(r).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+r[t[i]]+";";return e}function Gd(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function I3(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var P3=new Ye,Wd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new M3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);n=i&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||s&&a<98?this.textureLoader=new gs(this.options.manager):this.textureLoader=new Uo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ua(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return Ar(s,o,n),ts(o,n),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,s=t.length;n<s;n++){let a=t[n].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let n=0,s=e.length;n<s;n++){let a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())s(h,o.children[l])};return s(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let s=e(t[n]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":n=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(s,a){i.load(bs.resolveURL(t.uri,n.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let a=gd[n.type],o=Pa[n.componentType],c=n.normalized===!0,l=new o(n.count*a);return Promise.resolve(new Ft(l,a,c))}let s=[];return n.bufferView!==void 0?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),n.sparse!==void 0&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=gd[n.type],l=Pa[n.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,u=n.byteOffset||0,d=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,p=n.normalized===!0,g,x;if(d&&d!==f){let m=Math.floor(u/d),b="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+m+":"+n.count,v=t.cache.get(b);v||(g=new l(o,m*d,n.count*d/h),v=new ra(g,d/h),t.cache.add(b,v)),x=new aa(v,c,u%d/h,p)}else o===null?g=new l(n.count*c):g=new l(o,u,n.count*c),x=new Ft(g,c,p);if(n.sparse!==void 0){let m=gd.SCALAR,b=Pa[n.sparse.indices.componentType],v=n.sparse.indices.byteOffset||0,y=n.sparse.values.byteOffset||0,M=new b(a[1],v,n.sparse.count*m),S=new l(a[2],y,n.sparse.count*c);o!==null&&(x=new Ft(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let T=0,A=M.length;T<A;T++){let _=M[T];if(x.setX(_,S[T*c]),c>=2&&x.setY(_,S[T*c+1]),c>=3&&x.setZ(_,S[T*c+2]),c>=4&&x.setW(_,S[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=p}return x})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){let n=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(s.samplers||{})[a.sampler]||{};return h.magFilter=_1[u.magFilter]||vi,h.minFilter=_1[u.minFilter]||zi,h.wrapS=w1[u.wrapS]||Tn,h.wrapT=w1[u.wrapT]||Tn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==bi&&h.minFilter!==vi,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,n=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=n.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let u=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(f){return new Promise(function(u,d){let p=u;t.isImageBitmapLoader===!0&&(p=function(g){let x=new ui(g);x.needsUpdate=!0,u(x)}),t.load(bs.resolveURL(f,s.path),p,void 0,d)})}).then(function(f){return l===!0&&o.revokeObjectURL(c),ts(f,a),f.userData.mimeType=a.mimeType||I3(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,i,n){let s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[bt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new ca,Oi.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new Fs,Oi.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(n||s||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),n&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return At}loadMaterial(e){let t=this,i=this.json,n=this.extensions,s=i.materials[e],a,o={},c=s.extensions||{},l=[];if(c[bt.KHR_MATERIALS_UNLIT]){let f=n[bt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,s,t))}else{let f=s.pbrMetallicRoughness||{};if(o.color=new Re(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],yi),o.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,Ut)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=rt);let h=s.alphaMode||xd.OPAQUE;if(h===xd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===xd.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==mt&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Pe(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;o.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&a!==mt&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==mt){let f=s.emissiveFactor;o.emissive=new Re().setRGB(f[0],f[1],f[2],yi)}return s.emissiveTexture!==void 0&&a!==mt&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ut)),Promise.all(l).then(function(){let f=new a(o);return s.name&&(f.name=s.name),ts(f,s),t.associations.set(f,{materials:e}),s.extensions&&Ar(n,f,s),f})}createUniqueName(e){let t=qt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function s(o){return i[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return M1(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=C3(l),f=n[h];if(f)a.push(f.promise);else{let u;l.extensions&&l.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=M1(new Ht,l,t),n[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,n=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?A3(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let d=0,p=h.length;d<p;d++){let g=h[d],x=a[d],m,b=l[d];if(x.mode===mn.TRIANGLES||x.mode===mn.TRIANGLE_STRIP||x.mode===mn.TRIANGLE_FAN||x.mode===void 0)m=s.isSkinnedMesh===!0?new po(g,b):new Je(g,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),x.mode===mn.TRIANGLE_STRIP?m.geometry=md(m.geometry,Ho):x.mode===mn.TRIANGLE_FAN&&(m.geometry=md(m.geometry,va));else if(x.mode===mn.LINES)m=new ur(g,b);else if(x.mode===mn.LINE_STRIP)m=new fr(g,b);else if(x.mode===mn.LINE_LOOP)m=new xo(g,b);else if(x.mode===mn.POINTS)m=new bo(g,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(m.geometry.morphAttributes).length>0&&R3(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),ts(m,s),x.extensions&&Ar(n,m,x),t.assignFinalMaterial(m),f.push(m)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return s.extensions&&Ar(n,f[0],s),f[0];let u=new ht;s.extensions&&Ar(n,u,s),t.associations.set(u,{meshes:e});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ni(Nu.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new xs(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ts(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,s=t.joints.length;n<s;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let s=n.pop(),a=n,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let f=a[l];if(f){o.push(f);let u=new Ye;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new go(o,c)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],s=n.name?n.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let f=0,u=n.channels.length;f<u;f++){let d=n.channels[f],p=n.samplers[d.sampler],g=d.target,x=g.node,m=n.parameters!==void 0?n.parameters[p.input]:p.input,b=n.parameters!==void 0?n.parameters[p.output]:p.output;g.node!==void 0&&(a.push(this.getDependency("node",x)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",b)),l.push(p),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],p=f[2],g=f[3],x=f[4],m=[];for(let v=0,y=u.length;v<y;v++){let M=u[v],S=d[v],T=p[v],A=g[v],_=x[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let w=i._createAnimationTracks(M,S,T,A,_);if(w)for(let E=0;E<w.length;E++)m.push(w[E])}let b=new Io(s,void 0,m);return ts(b,n),b})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(s){let a=i._getNodeRef(i.meshCache,n.mesh,s);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=n.weights.length;c<l;c++)o.morphTargetInfluences[c]=n.weights[c]}),a})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=n.children||[];for(let l=0,h=o.length;l<h;l++)a.push(i.getDependency("node",o[l]));let c=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,P3)});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?n.createUniqueName(s.name):"",o=[],c=n._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(n.getDependency("camera",s.camera).then(function(l){return n._getNodeRef(n.cameraCache,s.camera,l)})),n._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new oa:l.length>1?h=new ht:l.length===1?h=l[0]:h=new _t,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(s.name&&(h.userData.name=s.name,h.name=a),ts(h,s),s.extensions&&Ar(i,h,s),s.matrix!==void 0){let f=new Ye;f.fromArray(s.matrix),h.applyMatrix4(f)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(s.mesh!==void 0&&n.meshCache.refs[s.mesh]>1){let f=n.associations.get(h);n.associations.set(h,{...f})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,s=new ht;i.name&&(s.name=n.createUniqueName(i.name)),ts(s,i),i.extensions&&Ar(t,s,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(n.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,f=c.length;h<f;h++)s.add(c[h]);let l=h=>{let f=new Map;for(let[u,d]of n.associations)(u instanceof Oi||u instanceof ui)&&f.set(u,d);return h.traverse(u=>{let d=n.associations.get(u);d!=null&&f.set(u,d)}),f};return n.associations=l(s),s})}_createAnimationTracks(e,t,i,n,s){let a=[],o=e.name?e.name:e.uuid,c=[];Xs[s.path]===Xs.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(Xs[s.path]){case Xs.weights:l=On;break;case Xs.rotation:l=Bn;break;case Xs.translation:case Xs.scale:l=zn;break;default:switch(i.itemSize){case 1:l=On;break;case 2:case 3:default:l=zn;break}break}let h=n.interpolation!==void 0?T3[n.interpolation]:or,f=this._getArrayFromAccessor(i);for(let u=0,d=c.length;u<d;u++){let p=new l(c[u]+"."+Xs[s.path],t.array,f,h);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Gd(t.constructor),n=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)n[s]=t[s]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof Bn?Hd:_h;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function L3(r,e,t){let i=e.attributes,n=new Fi;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(n.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),o.normalized){let h=Gd(Pa[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new k,c=new k;for(let l=0,h=s.length;l<h;l++){let f=s[l];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){let g=Gd(Pa[u.componentType]);c.multiplyScalar(g)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}r.boundingBox=n;let a=new hi;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,r.boundingSphere=a}function M1(r,e,t){let i=e.attributes,n=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(let a in i){let o=Vd[a]||a.toLowerCase();o in r.attributes||n.push(s(i[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});n.push(a)}return yt.workingColorSpace!==yi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yt.workingColorSpace}" not supported.`),ts(r,e),L3(r,e,t),Promise.all(n).then(function(){return e.targets!==void 0?E3(r,e.targets,t):r})}var T1=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(n,{}).then(function(m){s=m.instance,s.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),v=0;v<m.length;++v){var y=m.charCodeAt(v);b[v]=y>96?y-97:y>64?y-39:y+4}for(var M=0,v=0;v<m.length;++v)b[M++]=b[v]<60?i[b[v]]:(b[v]-60)*64+b[++v];return b.buffer.slice(0,M)}function c(m,b,v,y,M,S,T){var A=m.exports.sbrk,_=y+3&-4,w=A(_*M),E=A(S.length),R=new Uint8Array(m.exports.memory.buffer);R.set(S,E);var I=b(w,y,M,E,S.length);if(I==0&&T&&T(w,_,M),v.set(R.subarray(w,w+y*M)),A(w-A(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(v){var y=v.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function p(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+x.name+";"+c.toString()+x.toString(),v=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(v),M=f.length;M<m;++M)f[M]=d(y);for(var M=m;M<f.length;++M)f[M].object.postMessage({});f.length=m,URL.revokeObjectURL(y)}function g(m,b,v,y,M){for(var S=f[0],T=1;T<f.length;++T)f[T].pending<S.pending&&(S=f[T]);return new Promise(function(A,_){var w=new Uint8Array(v),E=++u;S.pending+=m,S.requests[E]={resolve:A,reject:_},S.object.postMessage({id:E,count:m,size:b,source:w,mode:y,filter:M},[w.buffer])})}function x(m){var b=m.data;if(!b.id)return self.close();self.ready.then(function(v){try{var y=new Uint8Array(b.count*b.size);c(v,v.exports[b.mode],y,b.count,b.size,b.source,v.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:y},[y.buffer])}catch(M){self.postMessage({id:b.id,count:b.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,b,v,y,M){c(s,s.exports.meshopt_decodeVertexBuffer,m,b,v,y,s.exports[l[M]])},decodeIndexBuffer:function(m,b,v,y){c(s,s.exports.meshopt_decodeIndexBuffer,m,b,v,y)},decodeIndexSequence:function(m,b,v,y){c(s,s.exports.meshopt_decodeIndexSequence,m,b,v,y)},decodeGltfBuffer:function(m,b,v,y,M,S){c(s,s.exports[h[M]],m,b,v,y,s.exports[l[S]])},decodeGltfBufferAsync:function(m,b,v,y,M){return f.length>0?g(m,b,v,h[y],l[M]):a.then(function(){var S=new Uint8Array(m*b);return c(s,s.exports[h[y]],S,m,b,v,s.exports[l[M]]),S})}}})();function Gt(r,e,t,i,n,s=10,a=i,o=!1){let c=Jt(dn(t,e)),l=Jt(Xi(c,B(c[1])>.99?[1,0,0]:[0,1,0])),h=Xi(c,l),f=r.count,u=ot(n);for(let d=0;d<s;d++){let p=d*Ce/s,g=Rt(Ea(l,le(p)),h,ie(p)),x=f+2*d,m=f+(d+1)%s*2;r.P.push(...Rt(e,g,i),...Rt(t,g,a)),r.N.push(...g,...g),r.U.push(d/s,0,d/s,1),r.C.push(...u,...u),r.I.push(x,m,m+1,x,m+1,x+1)}if(o){let d=(p,g)=>{let x=(f+2*p+g)*3;return[r.P[x],r.P[x+1],r.P[x+2]]};for(let p=1;p<s-1;p++)r.tri(d(0,0),d(p+1,0),d(p,0),n),r.tri(d(0,1),d(p,1),d(p+1,1),n)}}function qd(r,e,t){let{steel:i,emitter:n}=r,s=11910849,a=t;i.box([0,.026,0],.375,.054,.441,5990511),i.box([0,.068,0],.312,.033,.34,10003368),Gt(i,[0,.078,0],[0,.384,0],.143,8424852,14,.111,!0),Gt(i,[0,.31,0],[0,a-1.007,0],.104,s,14,.069,!0),Gt(i,[0,.321,0],[0,.357,0],.123,5135718,12,.123,!0),Gt(i,[0,a-1.116,0],[0,a-.951,0],.087,6977406,12,.088,!0),i.box([.092,.71,0],.014,.42,.087,5662573),i.box([.103,.71,0],.016,.389,.076,10463661);for(let o of[-1,1])for(let c of[-1,1])Gt(i,[o*.136,.04,c*.153],[o*.136,.103,c*.153],.023,6845558,6,.023,!0);for(let o of e?[-1,1]:[1]){let c=[0,a-1.032,0],l=[.153*o,a-.18,0],h=[1.763*o,a-.045,0],f=c;for(let p=1;p<=9;p++){let g=p/9,x=Yt(Yt(c,l,g),Yt(l,h,g),g);Gt(i,f,x,.064-g*.018,s,8,.062-g*.018),f=x}let u=(p,g,x=0)=>[o*p,g+a,x];Gt(i,h,u(2.58,.025),.049,s,8,.04),Gt(i,u(2.252,-.005),u(2.486,.016),.065,7832458,8,.069,!0);let d=(p,g,x)=>[u(p,x-.077,g),u(p,x-.077,-g),u(p,x+.062,-g),u(p,x+.062,g)];i.block(d(2.39,.091,0),d(2.62,.216,.025),8424854),i.block(d(2.62,.216,.025),d(3.42,.188,.079),9674147),i.block(d(3.42,.188,.079),d(3.528,.102,.107),9082526),i.box(u(3.003,-.046),.823,.059,.326,4543840),n.box(u(3.003,-.085),.771,.026,.277,16769454);for(let p of[-.044,.044])i.box(u(3.004,-.101,p),.78,.007,.009,8093043);for(let p=0;p<4;p++)i.box(u(2.505+p*.062,.094),.022,.036,.243,6386298)}}function D3({steel:r},e=!1){let t=e?7898250:8559273;r.box([0,.012,0],.239,.024,.229,6846849),r.box([0,.036,0],.151,.032,.174,t),r.box([0,.106,0],.094,.119,.104,t),r.box([0,.136,0],.129,.037,.146,t);for(let i of[-1,1])for(let n of[-1,1])Gt(r,[i*.094,.022,n*.083],[i*.094,.047,n*.083],.014,7829369,6,.014,!0)}function k3({steel:r,marker:e}){r.box([0,0,0],.04,.124,.238,4476759),r.box([.017,0,0],.028,.112,.222,10137014),e.box([.037,0,0],.018,.078,.188,16758067);for(let t of[-1,1])r.box([.046,0,.098*t],.008,.091,.016,6647929)}function U3({steel:r}){r.box([0,0,0],.18,.013,.737,3555136);for(let e=0;e<13;e++)r.box([.02,.013,e*.052-.312],.104,.013,.025,7502198);r.box([.079,.017,0],.02,.015,.719,9607580)}function La(r,e){let t={steel:new be,emitter:new be,marker:new be};return r(t),Object.keys(t).filter(i=>t[i].count).map(i=>({geo:t[i].geometry(),mat:e[i],category:i}))}var wh=class{constructor(e){let i={steel:new At({side:rt,vertexColors:!0,roughness:.378,metalness:.413,envMapIntensity:.67}),emitter:e.light,marker:new At({vertexColors:!0,roughness:.238,metalness:.12,emissive:4924675})};this.items={center:La(n=>qd(n,!0,8.63),i),one:La(n=>qd(n,!1,8.35),i),bridge:La(n=>qd(n,!1,7.16),i),hold:La(D3,i),marker:La(k3,i),drain:La(U3,i)}}batch(e){let t={},i=new _t;function n(a,o,c,l,h=1,f=0){i.position.set(...oe(o,c,l,f)),i.rotation.set(a==="drain"?Math.atan(o.slope)*h:0,-o.a+(h<0?pe:0),0,"YXZ"),i.updateMatrix(),(t[a]||=[]).push(i.matrix.clone())}return{place:n,finish:()=>{for(let[a,o]of Object.entries(t)){let c=["hold","drain","marker"].includes(a);for(let{mat:l,geo:h,category:f}of this.items[a]){let u=new Mi(h,l,o.length);for(let d=0;d<o.length;d++)u.setMatrixAt(d,o[d]);u.userData.keep=!0,u.name="fixture · "+a,u.userData.fine=c,u.castShadow=!c&&f==="steel",u.receiveShadow=!0,c&&u.layers.set(Ms),u.computeBoundingSphere(),e.add(u)}}}}}};var $d=[{id:"tour",w:1.878,h:1.807,l:5.219,base:3.088,paint:["#333739"],radius:.359},{id:"saloon",w:1.837,h:1.485,l:4.682,base:2.746,paint:["#ededee"],radius:.33}],I1={tour:{head:[.683,.887,-2.54],tail:[.702,1.02,2.504],plate:[0,.756,2.628],plateRX:-.048},saloon:{head:[.655,.732,-2.271],tail:[.698,.827,2.281],plate:[0,.676,2.354],plateRX:-.047}},Ss=1317153,A1=1052949,E1=2372417,Er=13489367;var N3=8358284,Kd=3422012;function F3(r,e,t,i,n,s){let a=i?.213:.194,o=s===2?9:s===1?17:32,c=(f,u,d)=>[f*t,u,d],l=f=>{for(let u=1;u<f.length;u++){let[d,p,g]=f[u-1],[x,m]=f[u];Gt(r,c(d,0,0),c(x,0,0),p,g,o,m)}};if(s===2){Gt(r,c(-.114,0,0),c(.119,0,0),n,1447706,o,n,!0),Gt(r,c(.12,0,0),c(.122,0,0),a,8817292,o,a,!0);return}Gt(r,c(-.112,0,0),c(.108,0,0),n*.902,A1,o,n*.902,!0),l([[-.111,n*.937,A1],[-.081,n*.998,1513756],[.078,n*.999,1842723],[.103,n*.952,1974565],[.114,n*.8,1776671],[.108,a+.016,2698029],[.111,a+.01,Er],[.11,a-.002,N3],[.098,a-.014,Kd],[.072,a-.024]]),Gt(r,c(.063,0,0),c(.077,0,0),a*.857,4738126,o,a*.857,!0),Gt(r,c(.093,0,0),c(.121,0,0),.061,6843762,o/2|0,.058,!0);let h=i?10:5;for(let f=0;f<h;f++){let u=f*Ce/h,d=le(u),p=ie(u),g=(x,m,b)=>c(b,d*x-m*p,p*x+m*d);r.beam(g(.041,0,.11),g(a,-.021,.113),.017,.031,i?9738653:9606811,0,.64),s===0&&(r.beam(g(.076,-.008,.115),g(a,.031,.114),.012,.014,Er,0,1.16),r.beam(g(.052,.008,.114),g(a,-.019,.118),.007,.009,Er),(f%2===0||!i)&&Gt(r,g(.041,0,.121),g(.041,0,.124),.008,Kd,6,.008,!0))}Gt(r,c(.12,0,0),c(.126,0,0),.029,2238514,10,.028,!0)}function O3(r,e){let t=r.id==="tour",i=r.h,n=r.w*.5,s=r.l*.5,a=r.radius,o=t?-1.597:-1.399,c=o+r.base,l={paint:new be,details:new be,metals:new be,glass:new be,head:new be,tail:new be},{paint:h,metals:f,details:u,glass:d,head:p,tail:g}=l,x=e<2,m=e===0,b=t?[[-s,.918,.851,.791],[-2.41,.966,.91,.831],[-1.94,1.013,.934,.89],[-1.52,1.049,.939,.951],[-1.395,1.109,.938,.973],[-.531,1.723,.938,.994],[-.27,1.787,.939,1.008],[.23,1.806,.939,1.035],[1.551,1.806,.939,1.081],[2.115,1.78,.927,1.102],[2.371,1.732,.894,1.112],[2.517,1.503,.883,1.113],[s,1.129,.837,1.11]]:[[-s,.793,.788,.712],[-2.19,.846,.86,.766],[-1.82,.899,.906,.815],[-1.31,.938,.914,.842],[-1.109,.969,.918,.862],[-.354,1.398,.916,.896],[-.111,1.466,.918,.901],[.362,1.485,.916,.922],[.737,1.459,.914,.931],[1.012,1.41,.919,.945],[1.808,1.036,.91,.978],[2.085,1.006,.886,.979],[s,.98,.831,.954]],v=b.length-1,y=(R,I)=>{if(R<-s)return b[0][I];for(let L=0;L<v;L++){let D=b[L],U=b[L+1];if(R<=U[0])return me(D[I],U[I],(R-D[0])/(U[0]-D[0]))}return b[v][I]},M=(R,I)=>y(R,2)-.047*re(.565,.194,I)-.013*re(.419,.577,I)+.013*re(.58,.721,I),S=R=>y(R,2)-.024-(t?.142:.168)*re(0,.458,y(R,1)-y(R,3)),T=(R,I,L)=>[L*me(y(R,2)-.012,S(R),I),me(y(R,3),y(R,1)-.066,I),R],A=(R,I,L)=>[L*S(R)*I,y(R,1)-.043*I*I-.023*I**10,R],_=(R,I,L,D=0)=>[L*(M(R,I)+D),I,R],w=e===2?[0,.84,1]:[0,.32,.67,.86,.953,1];for(let R of[-1,1]){for(let D=0;D<v;D++){let U=b[D][0],V=b[D+1][0],O=D===4||!t&&D===9||t&&D>=10?d:h,z=O===d?E1:16777215;for(let J=1;J<w.length;J++){let he=w[J-1],fe=w[J];O.face(A(U,he,R),A(U,fe,R),A(V,fe,R),A(V,he,R),z)}let W=D>=4&&D<10;(W?d:h).face(T(U,0,R),T(U,1,R),T(V,1,R),T(V,0,R),W?E1:16777215),h.face(_(U,y(U,3),R),_(V,y(V,3),R),T(V,0,R),T(U,0,R),16777215),W&&x&&(u.beam(T(U,.01,R),T(V,.01,R),.026,.039,Ss,0),f.beam(T(U,0,R),T(V,0,R),.028,.017,Pn,0),u.beam(T(U,.946,R),T(V,.946,R),.041,.053,Ss,0),f.beam(T(U,1,R),T(V,1,R),.039,.023,Pn,0))}let I=[[-s,.229],[-s+.026,.213],[-s+.063,.207],[-s+.112,.2]],L=a+.041;for(let D of[o,c]){let U=e===2?6:e===1?12:22;I.push([D-L-.023,.19]);for(let V=0;V<=U;V++)I.push([D-L*le(V/U*pe),a+L*ie(V/U*pe)]);I.push([D+L+.023,.19])}I.push([s-.135,.207],[s-.081,.22],[s-.037,.229],[s,.24]);for(let[D]of b)I.some(U=>B(U[0]-D)<.082)||I.push([D,.196]);for(let[D]of[...I])if(te(B(D-o),B(D-c))<L-.002){let U=te(B(D-o),B(D-c));I.find(V=>V[0]===D)[1]=a+Kn(H(0,L*L-U*U))}I.sort((D,U)=>D[0]-U[0]);for(let D=1;D<I.length;D++){let[U,V]=I[D-1],[O,z]=I[D],W=V>.226||z>.226,K=(fe,ve)=>{let q=y(fe,3);return(x?[ve,me(ve,q,.192),me(ve,q,.59),me(ve,q,.817),me(ve,q,.926),q]:[ve,me(ve,q,.79),q]).map(ee=>_(fe,ee,R))},J=K(U,V),he=K(O,z);for(let fe=1;fe<J.length;fe++)h.face(J[fe-1],J[fe],he[fe],he[fe-1],16777215);u.face(J[0],he[0],[R*.551,z,O],[R*.551,V,U],Ss),W&&x&&u.beam(J[0],he[0],.018,.023,t?2698803:2435373,0)}if(x){let D=b[4][0],U=b[10][0],V=t?[[D,-.546,.067],[.182,.221,.093],[1.42,1.401,.083],[2.351,2.119,.117]]:[[D,-.339,.059],[.18,.221,.081],[1.702,.967,.143]];for(let[K,J,he]of V){let fe=T(K,.033,R),ve=T(J,.955,R);u.beam(fe,ve,.041,he*.71,Ss),m&&f.beam([fe[0]+R*.024,fe[1],fe[2]],Rt(ve,[R*.024,0,0]),.012,.008,5791589)}let O=t?1.423:1.199;for(let K of[D+.079,.21,O]){let J=K===O?t?.765:.772:.275,he=[y(K,3),.844,.79,.671,.487,.305,J].filter(ve=>ve>=J&&ve<=y(K,3)),fe;for(let ve of he){let q=re(y(K,3),J,ve),ee=_(K-.029*re(0,.6,q)-.021*q,ve,R,.014);fe&&u.beam(fe,ee,.0065,.0085,2303017,0),fe=ee}}for(let K of t?[.033,.402]:[.043,1.069]){let J=y(K,3)-.102;u.beam(_(K-.086,J,R,.006),_(K+.078,J+.007,R,.009),.026,.025,3422530),f.beam(_(K-.079,J+.009,R,.024),_(K+.068,J+.016,R,.019),.021,.019,12369857)}f.beam(_(o+.41,.245,R),_(c-.412,.245,R),.032,.031,Pn),t&&(u.beam(_(1.101,1.025,R),_(2.414,1.042,R),.01,.021,Ss),f.beam(A(-.335,.79,R),A(2.32,.799,R),.046,.041,Pn)),u.beam(_(D+.095,.293,R,.006),_(O-.36,.293,R,.006),.011,.01,2368809);let z=t?-.884:-.751,W=t?1.12:.976;u.beam(_(z,.912,R),[R*(n+.083),W,z],.068,.055,Ss),u.ellipsoid(gt(R*(n+.071),W,z),.119,.069,.081,0,Ss,12,6),h.ellipsoid(gt(R*(n+.071),W+.003,z-.012),.118,.066,.076,0,16777215,14,5,0,pe/2),f.beam([R*(n+.151),W+.007,z+.033],[R*(n+.124),W+.007,z-.081],.014,.01,13357780)}}return u.box([0,.206,0],1.516,.082,r.l-.24,1645343),u.box([0,.586,0],1.12,.657,r.l-.42,2171943),B3(l,r,t,b,m,x,A),{parts:l,z0:o,z1:c}}var Pn=12042956;function B3(r,e,t,i,n,s,a){let o=e.l*.5,c=e.w*.5,{paint:l,details:h,metals:f,head:u,tail:d}=r;for(let p of[-1,1]){let g=p>0,x=g?i.at(-1):i[0],m=x[2],b=x[3],v=(A,_,w=0)=>[A,_,p*(o+w-.027*(A/m)**2)],y=t?.41:.34,M=g?b-.098:b-.03,S=(A,_,w,E,R,I,L)=>A.face(v(_-E*.5,w-R*.5,I),v(_+E*.5,w-R*.5,I),v(_+E*.5,w+R*.5,I),v(_-E*.5,w+R*.5,I),L),T=g?[[.22,-.046],[.287,.002],[.376,.011],[.424,.006],[.527,.018],[.598,0],[b-.203,-.016],[b-.132,-.012],[b,-.017]]:[[.22,-.034],[.283,.016],[.31,.002],[.411,-.018],[.51,-.036],[b,-.031]];for(let A of[-1,1]){let _=s?[0,.238,.422,.551,.685,.799,.856,.927,.97,1]:[0,.312,.585,.82,.933,1],w=(E,R,I)=>v(A*E*m,R,me(I,.028,re(.65,1,E)));for(let E=1;E<_.length;E++){let R=_[E-1],I=_[E];for(let L=1;L<=T.length;L++){let D=T[L-1],U=T[L],V=U?w(R,...U):a(p*o,R,A),O=U?w(I,...U):a(p*o,I,A),z=L===1?.54:L===3?.85:.984;l.face(w(R,...D),w(I,...D),O,V,[z,z,z])}}}if(g){let A=b-.072;for(let w=-4;w<4;w++){let E=w*.204,R=E+.204;h.face(v(E,A-.05,.014),v(R,A-.05,.014),v(R,A+.044,.015),v(E,A+.044,.015),1317150)}S(d,0,A+.023,1.004,.012,.023,9967388);for(let w of[-1,1]){let E=L=>v(w*L,A,.024),R=s?12:4;for(let L=0;L<R;L++){let D=L/R,U=(L+1)/R,V=(O,z)=>v(w*(.418+.419*O),A+me(-.018-.054*O,.046-.014*O,z),.053+.034*O**3);h.face(V(D,0),V(U,0),V(U,1),V(D,1),5638422);for(let O=0;O<(s?3:1);O++){let z=(J,he)=>{let fe=V(J,he);return fe[2]+=.006,fe},W=s?.096+.288*O:0,K=s?W+.166:1;d.face(z(D,W),z(U,W),z(U,K),z(D,K),15602714)}}let I=[[w*.824,o+.077],[w*.866,o+.045],[w*.884,o-.039],[w*(c-.03),o-.176],[w*(c-.006),o-.337]];for(let L=1;L<I.length;L++){let D=(U,V)=>[I[U][0],A+(.032+.011*U)-(V?.089-.013*U:0),I[U][1]];d.face(D(L-1,0),D(L,0),D(L,1),D(L-1,1),12915224)}if(s&&(f.beam(v(w*.387,A-.043,.024),v(w*.763,A-.084,.027),.009,.013,Pn),h.beam(v(w*.61,.372,.032),v(w*.774,.361,.028),.023,.069,2697521),S(d,.691*w,.378,.13,.014,.053,7278620),h.beam(v(w*.78,.253,.016),v(w*.756,A-.08,.005),.008,.008,1381913),f.beam(v(w*.788,.296,.022),v(w*.337,.293,.023),.026,.019,Er),n))for(let L=0;L<5;L++)S(f,w*(.512+.026*L),A-.163,.017,.019,.01,Er)}let _=t?.75:.674;if(S(h,0,_,.507,.169,.003,1382685),n||S(h,0,_,.45,.139,.019,1393821),t?(h.box([0,1.752,o-.226],1.578,.054,.221,Ss),l.box([0,1.779,o-.221],1.589,.029,.219,16119285),d.box([0,1.738,o-.114],.556,.016,.017,14356758),h.beam([-.373,1.173,o-.012],[.179,1.156,o+.004],.039,.017,R1)):(d.box([0,1.081,1.7],.266,.019,.036,11146517),f.beam(v(-.728,.607,.012),v(.728,.607,.012),.022,.012,Pn)),s){if(h.box(v(0,.266,.012),1.208,.077,.021,Kd),f.box(v(0,.29,.018),1.347,.019,.019,Pn),n)for(let w=-4;w<=4;w++)f.box(v(w*.064,A-.093,.007),.022,.021,.012,Pn);f.ellipsoid(gt(...v(0,A,.035)),.048,.038,.013,0,Pn,12,7)}}else{let A=t?.805:.74,_=t?.529:.504,w=t?.653:.398;h.face(v(-w,.244,.023),v(w,.244,.023),v(_,A,.032),v(-_,A,.032),Ss);for(let E of[-1,1]){let R=t?.851:.726;u.face(v(.456*E,R-.035,.04),v(.818*E,R-.059,.036),v(.801*E,R+.054,.037),v(.416*E,R+.044,.039),13955071),u.face(v(E*.812,R-.059,.036),[E*(c-.042),R+.01,-o+.33],[E*(c-.034),R+.103,-o+.288],v(E*.813,R+.054,.037),15266038),h.face(v(.607*E,.32,.031),v(.791*E,.293,.032),v(.758*E,.598,.032),v(.55*E,.615,.033),1843497),s&&(f.beam(v(.416*E,R+.052,.044),v(.799*E,R+.066,.044),.02,.017,Er),h.beam(v(.515*E,R-.021,.042),v(.788*E,R+.025,.044),.014,.015,3751232),f.beam(v(_*E,A,.029),v(w*E,.241,.019),.022,.029,Pn),u.beam(v(.68*E,.546,.041),v(.766*E,.563,.04),.02,.021,Er))}if(s)for(let E=0;E<8;E++){let R=me(w,_,E/8);f.beam(v(-R,.286+E*.065,.031),v(R,.286+E*.065,.031),.01,.011,E%3===0?9411750:4475987)}S(h,0,t?.521:.444,.505,.154,.039,R1),n||S(h,0,t?.521:.444,.443,.134,.046,1589137),f.beam(v(-.73,.225,.017),v(.73,.225,.017),.046,.02,Pn)}}}var R1=1053722,Xd=new Map;function jd(r){if(Xd.has(r))return Xd.get(r);let e=r==="paint",t=r==="glass",i=r==="metals",n=new At({vertexColors:!0,side:rt,metalness:e?.37:i?.81:t?.5:.17,roughness:t?.18:i?.26:e?.29:.54});return n.name=r,Xd.set(r,n),n}function C1(r,e,t,i,n,s){let a=r.count;for(let o=0;o<e.count;o++){let c=o*3;r.P.push(i+e.P[c],n+e.P[c+1],s+e.P[c+2]),r.N.push(e.N[c],e.N[c+1],e.N[c+2]),r.C.push(e.C[c],e.C[c+1],e.C[c+2]),r.U.push(t==="paint"?1:0,t==="head"?.5:t==="tail"?1:0)}for(let o of e.I)r.I.push(o+a)}var Yd=new Map;function Jd(r,e=0){let t=r*3+e;if(Yd.has(t))return Yd.get(t);let i=$d[r],n=r===0,{parts:s,z0:a,z1:o}=O3(i,e),c=new ht,l=new be;for(let[h,f]of Object.entries(s))!e&&h==="details"&&H3(f,n),z3(f,i,h==="paint"||h==="glass"),e?C1(l,f,h,0,0,0):f.add(c,jd(h));for(let h of[-1,1])for(let f of[a,o]){let u=new be,d=h*(i.w*.5-.115),p=i.radius;if(F3(u,r,h,n,p,e),e)C1(l,u,"details",d,p,f);else{let g=new ht;g.position.set(d,p,f),g.name="wheel_"+(f<0?"f":"r")+(h<0?"l":"r"),c.add(g),u.add(g,jd("wheeltrim"))}}return e&&l.add(c,jd("traffic")),Yd.set(t,c),c}function z3(r,e,t){let i=e.id==="tour",n=e.l*.5,s=r.P,a=r.N,o=new Map;for(let l=0;l<s.length;l+=3){let h=s[l],f=s[l+1],u=s[l+2],d=B(u),p=re(.453,.923,B(h)),g=re(n-.526,n+.093,d),x=re(.32,.552,f)*re(i?1.09:.95,.747,f),m=(.046+.058*p)*g*g,b=re(.594,.885,B(h));if(s[l]=h*(1-m*.89*p+.017*x-.005*re(.31,.245,f)),s[l+1]=f-.03*b*g*g-.022*re(1.1,1.61,f)*p+.009*x,s[l+2]=u-Math.sign(u)*(.122*p*p*p+.067*b)*g-.024*re(1,1.13,f)*g*re(.43,.834,h),t){let v=Math.round(h*340)+","+Math.round(f*340)+","+Math.round(u*340);o.has(v)||o.set(v,[]),o.get(v).push(l)}}let c=new Float32Array(s.length);for(let l=0;l<r.I.length;l+=3){let h=r.I[l]*3,f=r.I[l+1]*3,u=r.I[l+2]*3,d=[s[f]-s[h],s[f+1]-s[h+1],s[f+2]-s[h+2]],p=[s[u]-s[h],s[u+1]-s[h+1],s[u+2]-s[h+2]],g=Jt(Xi(d,p));for(let x of[h,f,u])for(let m=0;m<3;m++)c[x+m]+=g[m]}for(let l=0;l<a.length;l+=3){let h=Jt([c[l],c[l+1],c[l+2]]);for(let f=0;f<3;f++)a[l+f]=h[f]}if(t){for(let l of o.values())for(let h of l){let f=a[h],u=a[h+1],d=a[h+2],p=0,g=0,x=0;for(let b of l){let v=f*a[b]+u*a[b+1]+d*a[b+2],y=re(.34,.75,B(v))*Math.sign(v);p+=y*a[b],g+=y*a[b+1],x+=y*a[b+2]}let m=Jt([p,g,x]);for(let b=0;b<3;b++)c[h+b]=m[b]}for(let l=0;l<a.length;l++)a[l]=c[l]}}function H3(r,e){let t=e?1.19:1.027;r.box([0,t-.183,-.761],1.53,.21,.447,2106667),r.box([0,.704,e?2.18:1.795],1.66,e?.701:.476,.545,2106153);for(let i of e?[.053,.967,1.857]:[.116,1.136])for(let n of[-1,1]){let s=n*.422;r.ellipsoid(gt(s,t-.261,i),.285,.351,.088,0,3158068,10,7),r.ellipsoid(gt(s,t+.031,i),.142,.143,.079,0,3289656,9,6),i<.9&&n===-1&&(r.ellipsoid(gt(s,t-.048,i-.176),.219,.251,.103,0,2698032,10,7),r.ellipsoid(gt(s,t+.129,i-.189),.113,.157,.123,0,1775897,10,7))}}var rn=[...Ot,...$d],P1=new yh().setMeshoptDecoder(T1),Mh=new Map;function D1(r){let e="./models/"+r+".glb";if(!Mh.has(e)){let t=r.includes("/")||window.rainStart?.[r]?a1(P1,r):P1.loadAsync(e);Mh.set(e,t.then(i=>i.scene).catch(i=>{throw Mh.delete(e),i}))}return Mh.get(e)}var k1=()=>Ta("models/cars.json","traffic").then(r=>({...r,...I1}));function Yo(r,e=!1){return r>=5?Promise.resolve(Jd(r-5)):D1(rn[r].id+(e?"-lod":""))}function U1(){return Promise.all(["traffic/","city/"].flatMap((r,e)=>rn.map((t,i)=>i>=5?Jd(i-5,e+1):D1(r+t.id))))}var Zd=new Ns,V3=new Ye,Qd=new hi(new k,3.6),ap=7,Ah=8;function Sh(r,e,t,i=!1,n,s){return ci(512,152,(a,o,c)=>{if(i){let l=a.createLinearGradient(0,0,0,c);l.addColorStop(0,"#f9fffe"),l.addColorStop(1,"#4fd883"),a.fillStyle=l}else a.fillStyle=n||"#15448b";a.fillRect(0,0,o,c),a.strokeStyle=s||"#e4efff",a.lineWidth=4,a.beginPath(),a.roundRect(9,7,o-18,c-14,10),a.stroke(),a.fillStyle=s||(i?"#14272c":"#eff7ff"),a.font='700 111px "Arial Narrow",Arial,"PingFang SC",sans-serif',a.textBaseline="middle",a.textAlign="center",a.fillText(r,o/2,c*.53,o-44);for(let l of[31,481])for(let h of[17,135])a.fillStyle="rgba(20,30,40,.65)",a.beginPath(),a.arc(l,h,5,0,Ce),a.fill()})}var ep=new Map,G3={ferrari458:[.414,-2.276,.039,.441],tesla3:[.523,-2.351,.01,.48],x5:[.532,-2.478,.014,.486],mini:[.422,-1.842,.008,.441],peugeot2008:[.518,-2.161,.008,.453],tour:[.524,-2.669,0,.454],saloon:[.45,-2.399,0,.46]};function Da(r,e,t,i,n,s=0){let a=new Je(new Tt(t,i,13,5),new Vt({map:r,emissiveMap:r,emissive:5658198}));return a.position.set(...e),a.rotation.set(n,s,0,"YXZ"),a}function W3(r,e,t,i,n,s){let a=e==="tesla3"||e==="saloon"&&i%2===0,[o,c,l,h]=G3[e],f=(i*113+817)%7891,u=String.fromCharCode(65+f%7)+"·"+(a?"D":"")+(f%2?"L":"K")+String(f+1e3),d=n?"沪·警 021":s?"沪"+u:a?"沪 A·RL2026":"沪 A·RL0"+String(i+1).padStart(2,"0");ep.has(d)||ep.set(d,Sh(d,0,0,a,n?"#f3f6fd":null,n?"#111e3b":null));let p=e==="x5"?.495:a?.469:.441,g=ep.get(d),x=Da(g,t.plate,p,e==="x5"?.131:.141,t.plateRX),m=Da(g,[0,o,c],h,.141,l,pe);if(m.userData.licence=x.userData.licence=!0,r.add(x,m),!s)for(let[b,v]of[[x,p],[m,h]]){let y=new Je(new Bi(v+.016,.15,.022,13,5,1),new At({roughness:.33,color:1646633,metalness:.63}));y.userData.licence=!0,y.position.copy(b.position),y.rotation.copy(b.rotation),y.translateZ(-.012),r.add(y)}}var tp,ip;function q3(r,e=1.504,t=.064){let i=new be,n=15529972,s=(l,h,f)=>[[-h,l,t+f],[h,l,t+f],[h,l,t-f],[-h,l,t-f]],a=s(e,.324,.12),o=s(e+.041,.33,.123),c=s(e+.201,.253,.076);for(let l=0;l<4;l++){let h=(l+1)%4;i.face(a[l],a[h],o[h],o[l],1581093),i.face(o[l],o[h],c[h],c[l],l%2?1349256:n)}i.face(...c,n),i.box([0,e+.215,t],.454,.025,.132,2249809),i.add(r,new Vt({vertexColors:!0})),ip||(ip=ci(768,277,(l,h,f)=>{l.fillStyle="#164651",l.font='700 112px Arial,"PingFang SC",sans-serif',l.textAlign="center",l.fillText("申城出租",h*.56,131),l.font="700 50px Arial",l.fillText("S H A N G H A I    •    T A X I",h*.56,202),l.lineWidth=14,l.strokeStyle="#164651";for(let u=0;u<3;u++)l.beginPath(),l.moveTo(36+u*27,176),l.lineTo(84+u*27,76),l.stroke()}));for(let l of[-1,1]){let h=Da(ip,[.932*l,.65,-.38],.787,.269,.002,l*pe*.5);h.material.alphaTest=.3,h.material.side=rt,r.add(h)}tp||(tp=Sh("出 租 · TAXI",0,0,!1,"#edf4e8","#085944"));for(let l of[-1,1]){let h=Da(tp,[0,e+.119,t+l*.104],.518,.138,-.28,l===1?0:pe);h.material.emissive.set(12503997),r.add(h)}}var N1=new k(0,.342,.94);function X3(r,e){if(!(e===0))return null;let i=new be,n=new be,s=new be,a=[],o=gt(-.346,1.016,.122);i.ellipsoid(o,.176,.263,.122,-.349,2369841,12,12),i.ellipsoid(o,.213,.122,.126,-.225,2237739,16,10),i.pipe(o(0,-.284,0),o(0,-.092,0),.071,2697772,10),n.ellipsoid(o,.132,.144,.151,.016,3686475,24,16);for(let x of[-1,1])n.ellipsoid(gt(-.346+x*.051,1.028,.121),.017,.146,.154,0,13687772,14,14),i.pipe(o(x*.112,-.161,.018),o(x*.044,-.487,-.117),.025,10364972,6);s.ellipsoid(o,.128,.059,.101,.025,1584188,18,10),n.pipe(o(0,-.073,-.075),o(0,-.019,-.075),.098,1383719,18);let c=new ht;r.add(c),n.add(c,new At({vertexColors:!0,metalness:.46,roughness:.23}),{cast:!0}),s.add(c,new At({vertexColors:!0,metalness:.8,roughness:.14})),i.add(r,new Vt({vertexColors:!0}),{cast:!0});let l=new At({color:1645859,roughness:.77});for(let x of[-1,1]){let m=new k(-.346+x*.176,.812,.051),b=new Je(new la(.053,.155,4,8),l),v=new Je(new la(.046,.143,4,8),l),y=new Je(new us(.046,10,8),l);r.add(b,v,y),a.push({side:x,from:m,top:b,fore:v,glove:y})}let h=new k(0,1,0),f=new k,u=new k,d=new k,p=new k(-.346,.799,-.346);function g(x,m,b){x.position.copy(m).lerp(b,.5),x.quaternion.setFromUnitVectors(h,f.subVectors(b,m).normalize()),x.scale.y=m.distanceTo(b)/.244}return(x,m)=>{c.visible=!m;for(let{side:b,from:v,top:y,fore:M,glove:S}of a)d.set(.166*b,0,0).applyAxisAngle(N1,x).add(p),u.copy(v).lerp(d,.51),u.y-=.104,u.x+=b*.052,u.z+=.054,S.position.copy(d),g(y,v,u),g(M,u,d)}}function j3(r){let e=new be;e.box([0,1.798,.036],1.31,.112,.287,2107442),e.box([0,1.849,.029],.281,.144,.245,13357267),e.add(r,new Vt({vertexColors:!0}));let t=[];for(let n of[-1,1]){let s=n>0?2186751:16720416,a=new Je(new Bi(.523,.13,.273),new mt({color:s}));a.position.set(.405*n,1.86,.031),r.add(a),t.push(a);let o=Da(Sh("警 察 · POLICE",0,0,!1,"#132756","#f2f4fa"),[n*1.006,.902,.11],2.24,.356,0,n*pe*.5);r.add(o)}let i=Da(Sh("POLICE",0,0,!1,"#172b59","#f5f6ff"),[0,.706,2.427],1.08,.218,-.17);return r.add(i),t}var ka=class{constructor(e,t,i,{small:n=!1,police:s=!1,taxi:a=!1,ghost:o=!1,color:c,plateNumber:l=0,traffic:h=!1}={}){this.spec=rn[t],this.ghost=o,this.police=s,this.taxi=a,this.traffic=h,this.i=t,this.small=n,this.meta=i[this.spec.id],this.pivot=new ht,this.root=new ht,this.pivot.add(this.root),this.pivot.name=this.spec.id;let f=this.body=e.clone(!0);this.root.add(f);let u=this.materials={},d=this.wheels=[],p=new Map,g=o?new mt({color:8379628,transparent:!0,opacity:.21,depthWrite:!1}):null;f.traverse(x=>{if(x.name.startsWith("wheel_")&&x.name.length===8&&d.push(x),x.name==="steering_wheel"&&(this.wheel=x,this.wheelQ=x.quaternion.clone()),!x.isMesh)return;if(x.castShadow=!o,x.receiveShadow=!o,o){x.material=g,this.ghostMat=g;return}let m=x.material;if(!p.has(m)){let b=m.clone();if(m.name==="paint"&&!n){let v=new Pi;At.prototype.copy.call(v,m),v.clearcoat=1,v.clearcoatRoughness=.125,v.roughness=.245,v.metalness=.41,v.envMapIntensity=1.47,b=v}m.name==="glass"&&(b.transparent=!0,b.depthWrite=!1,b.roughness=.105,b.metalness=.31,b.opacity=t===0?.29:t>=5?.862:.68,b.envMapIntensity=1.02),(m.name==="metals"||m.name==="wheeltrim")&&(b.envMapIntensity=1.5),m.name==="paint"&&n&&(b.roughness=.211,b.metalness=.413,b.envMapIntensity=1.46),m.name==="plate"&&(b.visible=!1),m.name==="tail"&&b.emissive.setRGB(1,.011,.006),m.name==="head"&&b.emissive.setRGB(.82,.9,1),p.set(m,b),u[m.name]=b}x.material=p.get(m)}),o||(this.paint(c??this.spec.paint[0]),W3(this.root,this.spec.id,this.meta,l,s,n),a&&q3(this.root,t===6?1.477:1.504),s&&(this.bars=j3(this.root),this.paint("#f2f3f8")),n||(this.rider=X3(this.root,t),this.bodywork=new qo(this))),this.pivot.traverse(x=>{x.isMesh&&x.layers.set(n?pn:Ra)})}paint(e){let t=this.materials.paint;t&&t.color.set(e)}show(e,t,i,n,s=!1){!this.bodywork&&t.damage&&!this.ghost&&(this.bodywork=new qo(this)),this.bodywork?.respond(t.damage);let a=-(e.a+(t.yaw||0)+(t.spin||0)),o=Math.atan(e.slope);this.pivot.visible=!0,this.pivot.position.set(e.x,e.y+.011+(t.bump||0),e.z),this.pivot.rotation.set(o,a,0,"YXZ");let c=(t.pitch??(t.acc||0)*.005)*.54+(t.pushPitch||0)*.74,l=(t.roll??(t.side||0)*.012)*.71+(t.pushRoll||0)*.84;this.root.rotation.set(c,0,l);let h=t.steer??(t.yaw||0)*.55;for(let d of this.wheels){let p=d.name.indexOf("_f")>=0;d.rotation.set(-(t.wheel||0),p?-h:0,0,"YXZ"),d.userData.start||(d.userData.start=d.position.clone());let g=d.userData.start;d.position.y=g.y+c*g.z-l*g.x}let f=-Y(h*9.52,-1.93,1.93);this.wheel&&this.wheel.quaternion.copy(this.wheelQ).rotateTowards(this.wheelQ,0).premultiply(Y3.setFromAxisAngle(N1,f)),this.rider&&this.rider(f,s);let u=this.materials;return u.tail&&(u.tail.emissiveIntensity=t.braking?2.18:.066+.48*i),u.head&&(u.head.emissiveIntensity=.074+i*1.83),u.glass&&(u.glass.visible=!s),this.bars&&(this.bars[0].material.color.set(16716811).multiplyScalar(n%.32<.16?5:.35),this.bars[1].material.color.set(609279).multiplyScalar(n%.32>.16?5:.35)),this.pivot}dispose(){this.bodywork?.release(),this.pivot.removeFromParent(),this.ghostMat?.dispose();for(let e of Object.values(this.materials))e.dispose();this.root.traverse(e=>{e.isMesh&&!this.body.getObjectById(e.id)&&(e.geometry.dispose(),e.material.dispose())})}},Y3=new _i;function L1(r){let e=new At({vertexColors:!0,roughness:.39,metalness:.31});return e.onBeforeCompile=t=>{t.uniforms.uLamp=r.uLamp,t.vertexShader=`attribute vec3 paintColor; attribute vec2 signals; varying vec3 vPaint; varying vec2 vMasks; varying vec2 vSignals;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    vPaint=paintColor;vMasks=uv;vSignals=signals;
  `),t.fragmentShader=`uniform float uLamp; varying vec3 vPaint; varying vec2 vMasks; varying vec2 vSignals;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    if(vMasks.x>.9)diffuseColor.rgb*=vPaint;
    if(vSignals.y<.5&&vMasks.y>.9)totalEmissiveRadiance+=vec3(1.,.012,.005)*(.17+uLamp*.91+vSignals.x*3.7);
    if(vSignals.y<.5&&vMasks.y>.39&&vMasks.y<.62)totalEmissiveRadiance+=vec3(.83,.93,1.)*(.17+uLamp*2.72);
  `)},e}var tA=new Ye,Vi=new _t,jo=new Re,iA=new k,nA=new k,sA=new _i;function np(r,e,t,i){let n=new Mi(r,e,t);return n.count=0,n.frustumCulled=!1,n.instanceMatrix.setUsage(Xn),n.layers.set(i),n}function sp(r){r.visible=r.count>0,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}function K3(){return ci(128,256,(r,e,t)=>{r.filter="blur(7px)",r.fillStyle="rgba(0,0,0,.74)",r.beginPath(),r.roundRect(19,23,90,210,27),r.fill(),r.filter="blur(3px)",r.fillStyle="rgba(0,0,0,.88)",r.beginPath(),r.roundRect(27,40,74,176,14),r.fill();for(let i of[22,106])for(let n of[56,200])r.fillRect(i-8,n-12,16,24)})}var $3=()=>new Tt(1,1).rotateX(-pe/2),rp=class{constructor(e,t){this.shadows=np($3(),new mt({map:K3(),transparent:!0,depthWrite:!1,opacity:.88,polygonOffset:!0,polygonOffsetFactor:-1}),220,Zt),this.shadows.renderOrder=2,this.halo=new bh(e,t),this.flares=np(new Tt(1,1),new mt({map:t.glow,transparent:!0,depthWrite:!1,blending:Gn,fog:!1}),767,pn),this.flares.renderOrder=5,e.add(this.shadows,this.flares)}start(e){this.camera=e,this.shadows.count=0,this.halo.start(e),this.flares.count=0}flare(e,t,i,n,s,a,o){let c=this.flares;c.count>=765||o<.008||(Vi.position.set(e,t,i),Vi.quaternion.copy(this.camera.quaternion),Vi.scale.set(n,s,1),Vi.updateMatrix(),c.setMatrixAt(c.count,Vi.matrix),c.setColorAt(c.count++,jo.set(a).multiplyScalar(o)))}lamp(e,t,i,n,s,a=16764552){let o=this.camera,c=Et(e-o.position.x,t-o.position.y,i-o.position.z);c<285&&this.flare(e,t,i,n*(1+c*.013),n*(1+c*.013),a,s*re(285,125,c))}ground(e,t,i,n=0){let s=this.shadows;s.count>=219||(Vi.position.set(e.x,e.y+.031,e.z),Vi.rotation.set(Math.atan(e.slope),-e.a-n,0,"YXZ"),Vi.scale.set(t*1.43,1,i*1.23),Vi.updateMatrix(),s.setMatrixAt(s.count++,Vi.matrix))}end(){sp(this.shadows),this.halo.end(),sp(this.flares)}},J3=[6,2,5,6,3,1,2,4],Th=class{constructor(e,t,i,n){Object.assign(this,{scene:e,mat:n,meta:i}),this.groups=[],this.fx=new rp(e,n),this.tyres=new vh(e,n);let s=L1(n.u),a=L1(n.u);a.side=rt;for(let o=0;o<t.length+rn.length;o++){let c;(t[o]||t[o-rn.length]).traverse(f=>{f.isMesh&&(c=o<t.length?f.geometry:f.geometry.clone())});let l=184;c.setAttribute("paintColor",new wi(new Float32Array(3*l),3)),c.setAttribute("signals",new wi(new Float32Array(2*l),2));let h=np(c,o%rn.length>=5?a:s,l,o<t.length?ap:Ah);h.name="Fleet "+o,h.receiveShadow=o<rn.length,h.castShadow=o<rn.length,e.add(h),this.groups.push(h)}this.debris=new gh(e,n),this.fx.tyres=this.tyres,this.details=new Map,this.near=Array.from({length:8},()=>[]),this.library=[],this.revision=0}clear(){this.tyres.clear(),this.revision=(this.revision||0)+1;for(let e of this.details.values())e?.dispose();this.details.clear();for(let e of this.near)for(let t of e)t.pivot.visible=!1,t.key=-1}ensure(e,t,i,n=!1,s=!1){if(this.details.has(e))return this.details.get(e);this.details.set(e,null);let a=this.revision;Yo(t,!0).then(o=>{if(this.revision!==a||!this.details.has(e))return;let c=new ka(o,t,this.meta,{small:!0,police:n,ghost:s,color:i,plateNumber:31+(typeof e=="number"?e:1)});this.scene.add(c.pivot),this.details.set(e,c)}).catch(()=>{this.revision===a&&this.details.delete(e)})}neighbour(e,t,i,n){let s=e.model===3,a=s?7:t,o=this.near[a],c=o.find(f=>f.key===e.id),l=n?16:36;if(i>l&&(!c||i>l+6)||(this.library[t]||(this.library[t]={ready:!1},Yo(t,!0).then(f=>{this.library[t]={ready:!0,data:f}}).catch(()=>{})),!this.library[t].ready))return;let h=c||o.find(f=>!f.pivot.visible);if(!h){if(o.length>=(n?2:6))return;h=new ka(this.library[t].data,t,this.meta,{small:!0,color:e.paint,traffic:!0,taxi:s,plateNumber:62+a*7+o.length}),this.probe?.nearby(h),o.push(h),this.scene.add(h.pivot)}return h.key!==e.id&&(h.key=e.id,h.paint(e.paint)),h}instanced(e,t,i,n=0){let s=this.groups[e+rn.length*n],a=s.count;a>=183||(Vi.position.set(t.x,t.y+.019,t.z),Vi.rotation.set(Math.atan(t.slope),-t.a-(i.yaw||0),0,"YXZ"),Vi.scale.setScalar(1),Vi.updateMatrix(),s.setMatrixAt(a,Vi.matrix),jo.set(i.paint),s.geometry.attributes.paintColor.setXYZ(a,jo.r,jo.g,jo.b),s.geometry.attributes.signals.setXY(a,i.braking?1:0,i.parked?1:0),s.count++)}lights(e,t,i,n,s,a,o,c=!1){let l=this.fx,h=rn[e],f=this.meta[h.id],d=(this.camera.position.x-t.x)*t.h-(this.camera.position.z-t.z)*t.c<0,p=d?f.tail:f.head,g=re(240,90,n),m=(d?i.braking?1.12:a*.415+.014:a*.61+.018)*g*(c?.51:.77),b=d?16720137:13624063;if(m<.021&&i.type!=="police"&&!i.blink)return;let v=(d?.58:1.08)*(1+te(3,n*.021))*(i.braking?1.33:1);for(let y of[-1,1]){let M=p[0]*y,S=t.a+(i.yaw||0)+(i.spin||0),T={...t,a:S,h:ie(S),c:le(S)},A=oe(T,M,p[1],-p[2]+(d?-.13:.13));if(i.blink===y&&s%.72<.356&&!c?l.flare(...A,v*1.15,v,16747013,1.55*g):l.flare(...A,v,v*.82,b,m),n<95&&o>.06&&g>.02){let _=i.blink===y&&s%.72<.356&&!c,w=_?16744709:b,E=_?.45:m*(d?.68:1.33)*(c?.74:1);l.halo.point(T,M,p[1],-p[2],w,E*o,.1)}}if(i.type==="police"){let y=s%.32<.16?-1:1,M=oe(t,y*.39,1.99),S=y<0?16714780:1398783;l.flare(...M,4.07,3.25,S,2.04),l.halo.point(t,y*.39,1.98,0,S,1.81*g,1);for(let T of[-1,1])l.halo.point(t,T*1.61,1.24,.26,S,.31*g,.8)}}show(e,t,i,n,s,a,o,c,l,h=!1,f=null,u=!1,d=null){let p=this.fx,g=e.p;this.camera=i,p.start(i),i.updateMatrixWorld(),Zd.setFromProjectionMatrix(V3.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse));let x=Y((e.elapsed||0)-(e.traffic.t||0),0,.024);for(let v of this.groups)v.count=0;for(let v of this.details.values())v&&(v.pivot.visible=!1);for(let v of this.near)for(let y of v)y.pivot.visible=!1;let m=o.lamp,b=this.mat.u.uWet.value;if(this.tyres.begin(i,a,b,m,l,e),h||this.tyres.vehicle(s,g,g.c,i.position.distanceTo(n.pivot.position),!0),p.ground(s,g.w,g.l,g.yaw+g.spin),this.lights(n.i,s,g,i.position.distanceTo(n.pivot.position),a,H(m,h?.44:0),b,!0),f){let v=this.ensure("ghost",n.i,null,!1,!0);v&&B(f.s-g.s)<275&&B(f.s-g.s)>.6&&v.show(t.frame(f.s,f.dir,f.x),f,0,a)}for(let v of e.traffic.list){if(v.finished||v.gone)continue;let y=(v.s-g.s)*g.dir;if(B(y)>(l?294:446))continue;let M=v.dir,S=v.v*x,T=v.branch?v.branch.path.sample(v.branchU-S*v.branch.entry,-v.branch.entry):t.frame(v.s+S*M,M,v.x+(v.side||0)*x),A=Et(T.x-i.position.x,T.z-i.position.z,T.y-i.position.y);if(A>(l?315:446)||h&&v.dir===g.dir&&A<58)continue;Qd.center.set(T.x,T.y+.75,T.z);let _=A<12||Zd.intersectsSphere(Qd),w=u&&y<6&&A<230;if(!_&&!w)continue;let E=v.type==="rival"?v.car:J3[v.model],R=rn[E],L=(v.type==="rival"||v.type==="police")&&A<190?this.ensure(v.id,E,v.paint,v.type==="police"):v.type==="city"&&A<43&&(_||A<21)?this.neighbour(v,E,A,l):null;L?L.show(T,v,m,a):(_&&this.instanced(E,T,v,A>(l?41:89)?1:0),w&&this.instanced(E,T,v,2)),A<75&&this.tyres.vehicle(T,v,R,A),A<148&&p.ground(T,R.w,R.l,v.yaw),A<236&&this.lights(E,T,v,A,a,m,b)}d&&!h&&d.local.show(i,e,e.elapsed,l,Zd,Qd,(v,y,M,S)=>{this.instanced(v,y,M,S<49&&!l?0:1),S<145&&p.ground(y,rn[v].w,rn[v].l,0),!M.parked&&S<193&&m>.12&&this.lights(v,y,M,S,a,m,0)});for(let v of this.groups)sp(v),v.count&&(v.geometry.attributes.paintColor.needsUpdate=!0,v.geometry.attributes.signals.needsUpdate=!0);if(m>.071)for(let v of c)p.lamp(...v,1.94,m*.35);if(!h)this.debris.draw(e,i,p,l);else for(let v of this.debris.sets)v.visible=!1;this.tyres.end(),p.end()}};function Z3(r,e,t){let i=!1;for(let n=0,s=r.length-1;n<r.length;s=n++){let a=r[n],o=r[s];a[2]>t!=o[2]>t&&e<(o[0]-a[0])*(t-a[2])/(o[2]-a[2])+a[0]&&(i=!i)}return i}function F1(r,e,{at:t,vertices:i,h:n,w:s,d:a,a:o,seed:c,outline:l,near:h,tall:f,apt:u}){let d=tt(Math.floor(c*10019+479)),p=(T,A,_,w)=>{if(!l)return B(T)+_*.5<=g*.495&&B(A)+w*.5<=x*.495;for(let E of[-.5,.5])for(let R of[-.5,.5]){let I=t(T+_*E,0,A+w*R);if(!Z3(i,I[0],I[2]))return!1}return!0},g=s,x=a,m=s*a>1780;if(n<4.1||s<10||a<8||!h&&!f&&!m)return;let b=(T,A,_)=>t(T,n+_,A),v=wt(d,[10132376,10131861,11840675,10922148,8818578]),y=te(s*.34,m?19:11),M=te(a*.35,m?12.31:8),S=m?3.37:2.37;for(let T=0;T<5;T++){let A=T?(d()-.5)*(s-y):0,_=T?(d()-.5)*(a-M):0;if(p(A,_,y+1,M+1)){if(r.box(b(A,_,S*.484),y,S,M,v,o),e.box(b(A,_,S+.017),y+.48,.24,M+.51,ot(v,.72),o),m)for(let w=-2;w<=2;w++)e.box(b(A+w*(y*.17),_+M*.51,S*.61),y*.129,1.07,.16,4936016,o);break}}if(!h&&(m||f&&s*a>680))for(let T=0;T<i.length;T++){let A=i[T],_=i[(T+1)%i.length];e.beam(Me(A,n+.6),Me(_,n+.6),.38,.31,v,0)}if(m)for(let T of[-1,1]){let A=T*a*.326,_=d()>.5?1:-1,w=d()<.51,E=te(8,Math.floor(s/9));for(let R=0;R<E;R++){let I=(R-(E-1)*.5)*5.15+_*s*.11;if(p(I,A,5.4,6.66))if(w){e.box(b(I,A,.18),4.6,.46,5.3,6843244,o),e.box(b(I,A,1.06),3.8,1.77,4.53,13027005,o);for(let L of[-1,1])e.box(b(I,A+L*1.07,1.952),2.2,.065,1.86,4344913,o)}else{let L=(D,U,V)=>b(I+D,A+U,V);for(let D=0;D<3;D++){let U=-3+D*2,V=.096+D*.004,O=.62;e.face(L(-2.47,U,O),L(2.47,U,O),L(2.47,U+1.876,V),L(-2.47,U+1.876,V),ot(2836060,.842+.35*d())),e.face(L(-2.47,U,0),L(2.47,U,0),L(2.47,U,O),L(-2.47,U,O),7567995)}}}}}function Q3(r){let e={};function t(i,n){let s=new be;n(s),e[i]=s.geometry()}return t("balcony",i=>{i.box([0,0,.535],3.155,.196,1.188,15197918),i.box([0,.152,1.015],3.14,.226,.161,12696496),i.box([0,1.073,1.048],3.117,.057,.07,3689038),i.box([0,.845,1.048],3.117,.028,.039,5792613);for(let n=-6;n<=6;n++){let s=n*.248,a=1.054;i.face([s-.018,.15,a],[s+.018,.15,a],[s+.018,1.072,a],[s-.018,1.072,a],3621706),n%3===0&&i.face([s,.15,a-.02],[s,.15,a+.02],[s,1.07,a+.02],[s,1.07,a-.02],5265756)}for(let n of[-1,1])i.box([n*1.527,.58,.494],.106,.993,1.07,12829112),i.box([n*1.527,1.082,.494],.127,.082,1.13,14276559),i.box([n*1.207,-.184,.23],.189,.244,.525,9012600)}),t("bay",i=>{i.box([0,.756,.209],2.515,1.54,.454,2373701),i.box([0,.756,.46],2.421,1.414,.021,5203568),i.box([0,.342,.478],2.424,.617,.022,3757155);for(let n of[-.075,1.563])i.box([0,n,.239],2.716,.147,.568,13157559);for(let n of[-1.235,-.616,.61,1.235])i.box([n,.75,.494],.056,1.556,.067,10593176);i.box([0,.542,.486],2.52,.041,.04,7504775);for(let n of[-1,1])i.box([n*1.248,.762,.212],.076,1.51,.468,6517366)}),t("hot",i=>{i.box([0,0,.272],.832,.56,.396,14539983),i.box([-.084,0,.475],.502,.491,.026,7369582),Gt(i,[-.084,0,.474],[-.084,0,.502],.222,3751229,12,.222,!0);for(let n=-3;n<=3;n++)i.box([-.084,n*.06,.511],.452,.015,.018,10726568);i.box([.284,.143,.477],.112,.044,.013,5535621);for(let n of[-1,1])i.box([.274*n,-.334,.249],.045,.06,.487,6514019),i.box([.274*n,-.19,.034],.049,.52,.064,5592917)}),t("fanPlant",i=>{i.box([0,.72,0],2.65,1.41,1.54,10463656),i.box([0,.095,0],2.78,.19,1.67,5659739);for(let n of[-.663,.663]){Gt(i,[n,1.42,0],[n,1.6,0],.565,4739927,14,.574,!0);for(let s=-3;s<=3;s++)i.box([n,1.634,s*.134],.95,.018,.024,8752269)}for(let n=0;n<5;n++)i.box([0,.27+n*.227,.8],2.61,.074,.06,4738636)}),t("planter",i=>{i.box([0,.139,0],.55,.275,.254,10114626),i.box([0,.244,0],.59,.058,.28,12941653);for(let n=-1;n<=1;n++)i.ellipsoid(gt(.16*n,.29,0),.125,.207,.14,0,n===0?5464888:3164197,5,3)}),t("shade",i=>{for(let n=0;n<6;n++){let s=-1.35+n*.45,a=n%2?15458760:9190186;i.face([s,0,0],[s+.45,0,0],[s+.45,-.335,.95],[s,-.335,.95],a),i.face([s,-.335,.95],[s+.45,-.335,.95],[s+.45,-.465,.95],[s,-.465,.95],a)}}),e}var op=class{constructor(){this.groups={},this.obj=new _t}set(e,t,i,n=1,s=1,a=1,o=16777215){let c=this.obj;c.position.set(...t),c.rotation.y=-i,c.scale.set(n,s,a),c.updateMatrix(),(this.groups[e]||=[]).push([c.matrix.clone(),o])}flush(e,t,i){let n=new Re;for(let[s,a]of Object.entries(this.groups)){let o=new Mi(t[s],i.flat,a.length);o.userData.keep=!0,o.receiveShadow=!0,o.castShadow=s==="bay";for(let c=0;c<a.length;c++)o.setMatrixAt(c,a[c][0]),o.setColorAt(c,n.set(a[c][1]));o.name="façade · "+s,o.layers.set(Ms),o.computeBoundingSphere(),e.add(o)}}},ew=[14012610,13814467,10791590,12368043,12630438,14140851],tw=[14014938,11385532,11187384,11977669,13025465];function iw(r,e,t,i){let{vertices:n,h:s,base:a,tintColor:o,idx:c,apt:l,seed:h,w:f,d:u,at:d,a:p,x:g,z:x,roofed:m,type:b}=r,{concrete:v,trim:y,shop:M,kit:S}=t,T=c[0],A=B(c[1]),_=tt(Math.trunc(h*281532+T)),w=A<74,E=i.line(T),R=wt(_,l?ew:tw),I=l&&(b==="res"||b==="historic")&&s>=7,L=l&&s<33,D=H(1,Te((s+.47-a)/(l?3.04:3.81))),U=(s+.47-a)/D,V=n.length;for(let O=0;O<V;O++){let z=n[O],W=n[(O+1)%V];(W[0]-z[0])*(z[2]-x)-(W[2]-z[2])*(z[0]-g)<0&&([z,W]=[W,z]);let K=Yn(W[2]-z[2],W[0]-z[0]),J=Et(W[0]-z[0],W[2]-z[2]);if(J<2.11)continue;let he=le(K),fe=ie(K);if(-(E.x-z[0])*fe+(E.z-z[2])*he<-4.5)continue;let q=gt(z[0],-.47,z[2],K),ee=(st,N,it,ze,De,ke,Ct,Ue)=>st.box(q(N,it,ze),De,ke,Ct,Ue,K),ye=H(1,Te(J/(l?3.34:2.05))),Fe=J/ye,Ae=Ne(_()*3),Qe=ot(R,.94+_()*.19);if(a&&J>4){let st=H(1,Te(J/6.36)),N=b==="retail"?Ne(_()*3):l?_()<.56?0:2:_()<.5?1:3,it=_()<.5?0:1/3,ze=it+st/3,De=1-(N+1)*.25+.002,ke=De+.246;M.face(q(0,.19,.056),q(J,.19,.056),q(J,a,.056),q(0,a,.056),16777215,[it,De,ze,De,ze,ke,it,ke]);let Ct=[9581361,4019818,5271386,7239804][N];for(let Ue=0;Ue<st;Ue++){let nt=J/st;ee(v,Ue*nt,a*.5,.112,.235,a,.32,Qe),(N===2||N===0)&&(ee(y,(Ue+.5)*nt,a*.739,.426,nt-.194,.112,.84,Ct),ee(y,(Ue+.5)*nt,a*.71,.832,nt-.194,.187,.074,Ct))}ee(v,J*.5,a-.041,.16,J+.22,.207,.57,Qe),ee(v,J*.5,.29,.66,J,.185,1.31,9473669)}if(l){for(let st=0;st<=ye;st++)(st%3===Ae||st===ye)&&ee(v,st*Fe,s*.5,.09,.246,s+.42,.22,Qe),w&&st%3===Ae&&st<ye&&Gt(y,q(st*Fe+.19,.34,.188),q(st*Fe+.19,s,.188),.067,10856087,6);for(let st=0;st<D;st++){let N=a+st*U;if((st%3===1||L)&&ee(v,J*.5,N+.101,.13,J,.122,.35,R),N>77||N>45&&!w)continue;let it=Ae+1;for(let ze=0;ze<ye;ze++){let De=(ze+.5)*Fe;I&&st>0&&(ze+Ae)%3===0?(S.set("balcony",q(De,N+.226,.021),K,Fe/3.38,1,.83+Ae*.089,o),_()<.245&&S.set("planter",q(De+(_()-.5),N+1.326,1.023),K),w&&L&&_()<.135&&S.set("shade",q(De,N+2.7,.101),K,Fe/3.26)):I&&!L&&(ze+it)%3===2?S.set("bay",q(De,N+U*.264,.019),K,Fe/3.35,U/3.12,.74+_()*.36):(w||_()<.132)&&(ee(v,De,N+U*.247,.071,Fe*.784,.133,.357,Qe),w&&_()<.461&&S.set("hot",q(De+Fe*.274,N+.54,.078),K,.93,.97,.97,_()<.37?13484719:16448250))}}}else{let st=_()<.33?2:1;for(let N=0;N<=ye;N+=st){let it=N%4===Ae?.224:.092;ee(y,N*Fe,(s+a)*.5,.033,it,s-a+.7,it*1.9,R)}for(let N=1;N<=D;N++){let it=a+N*U;if(N%8===0||N===D){ee(v,J*.5,it-.46,.19,J+.18,.89,.486,5529446);for(let ze=0;ze<3;ze++)ee(y,J*.5,it-.18-ze*.26,.442,J,.067,.118,Qe)}else(w||N%3===0)&&ee(y,J*.5,it-.024,.065,J,.129,.25,Qe)}}m&&Gt(y,q(0,s+.48,.19),q(J,s+.48,.19),.099,7882033,6),ee(y,J*.5,s+.512,.011,J+.196,.157,.474,10328721)}if(!m&&s>4.6&&f>12&&u>9&&(!r.outline||f<63)){for(let O=0;O<te(5,Ne(u/3));O++)S.set("fanPlant",d(.329*f,s+.02,-.36*u+O*1.95),p,1,.69+_()*.48,.921);if(s>15&&_()<.62){let O=d(-f*.29,s+.02,u*.22);Gt(v,O,Me(O,2.61),1.19,9082259,16,1.19,!0);for(let z=0;z<3;z++)Gt(y,Me(O,.37+z*.93),Me(O,.51+z*.93),1.225,6713716,16);Gt(y,Me(O,2.62),Me(O,3.51),1.235,10791333,16,.28,!0)}}}var O1=145,Eh=class{constructor(e,t,i){this.bins=Array.from({length:203},()=>new Map),this.live=new Map,this.scene=e,this.m=t,this.road=i,this.kit=Q3(t),this.last=""}register(e){if(B(e.idx[1])>132||e.h<4)return;let t=Ne(e.idx[0]/O1);this.bins[t].set(e.idx[2],e)}create(e){let t=new ht,i=this.m,n={concrete:new be,trim:new be,shop:new be,kit:new op};for(let s of this.bins[e].values())iw(s,i,n,this.road);n.concrete.add(t,i.flat,{receive:!0,cast:!0,layer:Ms}),n.trim.add(t,i.steel,{receive:!0,layer:Ms}),n.shop.add(t,i.shops,{receive:!0}),n.kit.flush(t,this.kit,i),t.name="street fronts:"+e,this.live.set(e,t),this.scene.add(t)}move(e,t,i){let n=Ne(e/O1),s=1;if(!(this.last===n+":"+s&&!i)){this.last=n+":"+s;for(let[a,o]of this.live)B(a-n)>s&&(Vs(o),this.live.delete(a));for(let a=H(0,n-s);a<=te(n+s,this.bins.length-1);a++)this.live.has(a)||this.create(a)}}};var nw=[1640,2065,2030,1580,1250,1855,2210,1400];function B1(r,e,t,i){if(B(i)>6.15||B(t)>4.21)return null;let n=r.yaw+r.spin,s=e.yaw||0,a=le(n),o=ie(n),c=le(s),l=ie(s),h=r.w*.5-.032,f=e.w*.5-.032,u=r.l*.5-.076,d=e.l*.5-.078,p=1e3,g=0,x=0,m=(M,S)=>{let T=t*M+i*S,_=h*B(a*M-o*S)+u*B(o*M+a*S)+f*B(c*M-l*S)+d*B(l*M+c*S)-B(T);if(_<1e-5)return!1;if(_<p){let w=oi(T)||1;p=_,g=M*w,x=S*w}return!0};if(!m(a,-o)||!m(o,a)||!m(c,-l)||!m(l,c))return null;let b=B(x)>.66,v=Y(t*.65,-h,h),y=Y(i*.65,-u,u);return{depth:p,x:g,z:x,forward:b,rx:b?v:h*oi(g),rz:b?u*oi(x):y}}function z1(r,e,t,i){let{x:n,z:s,depth:a,forward:o,rx:c,rz:l}=i,h=e.c.m,f=t.type==="rival"?Ot[t.car].m:nw[t.model]||1710,u=f/(h+f),d=e.dir,p=e.side-t.side,g=e.v-t.v,x=H(0,p*n+g*s),m=B(g*n-p*s),b=x+te(7.7,m*(o?.152:.205)),v=Y(.09+re(.25,21.4,b)**.58*.91),y=r.elapsed-(t.lastContact??-10)<.632;t.lastContact=r.elapsed;let M=t.impact<=0&&e.scrape<=0&&b>1.32&&(!y||b>8.1);if(M){let I=o?s>0?"front":"back":"side";t.impact=1.07,e.scrape=.42,r.hit(t,{kind:I,power:v,side:Y(c/(e.w*.5),-1,1),along:l/(e.l*.5),force:b})}let S=te(a,.93)+.024;if(e.x-=n*S*u,t.x+=n*S*(1-u),e.s-=d*s*S*u,t.s+=d*s*S*(1-u),x<=0)return;let A=(1+(.107+.117*re(13,0,x)))*x,_=te(1.7,m*.21,A*.38)*oi(g*n-p*s),w=A*n-_*s,E=A*s+_*n;e.v=H(0,e.v-E*u),t.v=H(0,t.v+E*(1-u)),e.side=Y(e.side-w*u,-8.7,8.7),t.side=Y(t.side+w*(1-u),-7.4,7.4);let R=Y((E*c-w*l)*u/(h*78e-5+1.8),-4.66,4.66);e.spinV=Y(e.spinV+R,-5.4,5.4),t.yaw=Y(t.yaw-R*.062,-.32,.32),t.laneDelay=H(t.laneDelay,te(.41,v*.47)),t.wait=H(t.wait,.41),M&&(e.v*=1-.085*v*v,e.yaw+=Y(R*.029,-.113,.113),o||(e.rubbing=H(e.rubbing,v),e.side-=n*v*1.89),t.skid=v*.9)}function cp(r,e,t){let i=r.p,{kind:n,power:s,along:a,side:o}=e,c=n==="rail",l=n==="front",h=n==="back",f=n==="side"||c,u=f?o<0?2:3:l?0:1,d={...e,at:r.elapsed,s:i.s,x:i.x,dir:i.dir,v:i.v,other:t?.id??-1,seed:(r.crashes+7)*7907+Math.round(i.s*67)>>>0},p={power:Y((i.damage[u]?.power||0)*.78+s*(c?.71:1)),along:a,side:o,kind:n};if(i.damage=i.damage.slice(),i.damage[u]=p,t){let g=[1,0,3,2][u];t.damage=(t.damage||[null,null,null,null]).slice(),t.damage[g]={power:s*.83,along:-a,side:-o,kind:n}}for(i.lastHit=d,i.vibration=H(i.vibration,s),i.kick=s,i.bumpV+=s*(l?1.57:.95),i.pushRoll=Y(i.pushRoll-o*s*(f?.148:.082),-.19,.19),i.pushPitch=Y(i.pushPitch-a*s*(l||h?.174:.075),-.22,.22),i.interrupt=H(i.interrupt,.036+s**1.48*(c?.18:.385)),f&&(i.rubbing=H(i.rubbing,te(1,.17+s))),!c&&s>.23&&(i.skid=H(i.skid,s)),r.contacts.push(d);r.contacts.length>100||r.contacts[0].at<r.elapsed-26;)r.contacts.shift();return r.notify("hit",d),d}var sw=[{id:"sedan",l:4.7,w:1.85,h:1.48},{id:"suv",l:4.87,w:1.97,h:1.73},{id:"mpv",l:5.219,w:1.878,h:1.807},{id:"taxi",l:4.66,w:1.82,h:1.49},{id:"hatch",l:3.655,w:1.715,h:1.42},{id:"ev",l:4.65,w:1.87,h:1.45},{id:"police",l:4.92,w:2,h:1.75},{id:"compact",l:4.3,w:1.78,h:1.52}],Ih=["#edeeee","#303643","#c5c4be","#06101b","#e6e9ef","#38516c","#f3f2ed","#82848b","#9c2729","#151b1c","#657079","#e6e6e6","#c2cccf","#363841","#2c4d58"],rw=["#4ccaba","#efb845","#698dd5","#c95350","#69b576"],aw=["阿驰","小满","Kimi","念念","阿鹿","洛川"],Rh=[1,.92,.81,.79],ow=295,lp=640,hp=350,Ch=class{constructor(e){this.g=e,this.opt=e.config,this.road=e.road,this.p=e.p,this.list=[],this.rand=tt(this.opt.seed),this.nextId=0,this.planStep=0,this.spawnStep=0,this.branches=new Map,this.collideTimer=0,this.count=0,this.passed=0,this.racers=[],this.units=[],this.usedEntry=null,this.nextDispatch=0,this.t=0,this.merged=0,this.exited=0,this.wet=fi[this.opt.weather].wet,this.traffic=this.opt.mode===2?0:[0,.97,.53,1.32][this.opt.traffic],this.forward=this.p.dir,this.grid(),this.traffic&&this.seed()}grid(){let e=this.opt.mode===2?0:this.opt.rivals,t=this.p.dir;for(let i=0;i<e;i++){let n=this.p.s+t*(5.6+Ne(i/2)*7.3),s=i%2*H(1,this.road.lanes(n,t)-1),a=(this.opt.car+1+i)%Ot.length,o=Ot[a],c=this.create(n,t,s,0,"rival");c.name=aw[i],c.car=a,c.l=o.l,c.w=o.w,c.paint=o.paint[(i===0?1:2+i)%o.paint.length],c.aggression=.78+this.rand()*.21,c.target=te(48+i*2.8,o.vmax/3.6*.92)*Rh[this.opt.weather],c.launch=.13+i*.093,this.racers.push(c)}}intensity(e,t){return this.traffic*Ws(e,t,this.opt.time,this.opt.weekend)}usable(e,t){return H(1,te(this.road.lanes(e,t),Ne((this.road.width(e,t)+.44)/3.5)))}spacing(e,t){let i=this.intensity(e,t);return Y(11+17.8/H(.05,i),27,182)}cruise(e,t,i,n=1){let s=this.intensity(e,t);return Di(e)/3.6*(.997-.076*i)*n*Rh[this.opt.weather]*(1-.42*re(.57,1.2,s))}create(e,t,i,n,s="city"){let a=this.rand,o=this.nextId++,c=s==="police"?6:wt(a,[0,0,5,1,0,7,1,2,2,3,4,5,7,0,5,1,3,7]),l=sw[c],h=.86+a()*.24,f=null;if(s==="city"&&a()<.43){let d=this.road.next(e+t*170,t);d&&(d.s-e)*t<1700&&i>=this.road.lanes(e,t)-2&&(f=d)}let u={id:o,type:s,s:e,dir:t,x:ws(i),v:n??this.cruise(e,t,i,h),lane:i,l:l.l,w:l.w,h:l.h,model:c,paint:c===3?wt(a,rw):c===6?"#f3f6ff":wt(a,Ih),factor:h,aggression:.52+a()*.23,blink:0,signal:0,laneDelay:0,target:0,acc:0,wheel:a()*5,yaw:0,side:0,braking:!1,wait:a()*1.8,entry:null,exit:f,branch:null,branchU:0,branchX:0,impact:0,passed:!1,stuck:0,phase:a()*6,age:0};return this.list.push(u),u}seed(){let e=this.rand;for(let t of[1,-1])for(let i=0;i<4;i++){let n=-hp+e()*23;for(;n<lp;){let s=this.p.s+n*this.p.dir;s>=0&&s<Ai&&i<this.usable(s,t)&&(this.p.dir!==t||n>H(57,this.racers.length*6+31)||n<-35)&&this.create(s,t,i),n+=this.spacing(s,t)*(.73+.88*e())}}this.spawnRamps(!0)}free(e,t,i,n,s=null){if(this.p.dir===t&&B(this.p.s-e)<n&&B(i-this.p.x)<2.15)return!1;for(let a of this.list)if(a!==s&&!a.branch&&a.dir===t&&B(a.s-e)<n&&B(i-a.x)<2.2)return!1;return!0}spawnRamps(e=!1){let t=this.rand;for(let i of this.road.ramps){if(i.entry!==1||B(i.s-this.p.s)>830)continue;let n=i.dir,s=te(ow,i.len-5),a=3.8/H(.19,this.intensity(i.s,n));if(!this.branches.has(i)){if(this.branches.set(i,this.t+t()*a),!e&&B(i.s-this.p.s)<530)continue;let o=21+t()*85;for(;o<s;)this.rampCar(i,o),o+=(.45+t()*.8)*a*10.5}this.t<this.branches.get(i)||this.list.some(o=>o.branch===i&&o.branchU>s-24)||(this.rampCar(i,s),this.branches.set(i,this.t+a*(.56+.83*t())))}}rampCar(e,t){let i=e.s-t*e.dir,n=this.road.lanes(e.s,e.dir),s=this.create(i,e.dir,n,10+this.rand()*2);s.branch=e,s.branchU=t,s.exit=null,s.x=this.road.width(i,e.dir)+1.75,s.blink=-1}spawn(e){if(this.spawnStep-=e,this.spawnStep>0)return;this.spawnStep=.365;let t=this.rand;for(let i of[1,-1])for(let n of[1,-1]){let s=this.p.s+(n===1?lp-22:-hp+19)*this.forward;if(s<0||s>Ai)continue;let a=this.usable(s,i);for(let o=0;o<a;o++)this.free(s,i,ws(o),this.spacing(s,i)*(.8+t()*.45))&&t()<.6&&this.create(s,i,o)}this.spawnRamps()}get police(){if(this.units.length<2)return this.units[0]||null;let e=t=>B(t.s-this.p.s)+(t.branch?85:0);return e(this.units[0])<=e(this.units[1])?this.units[0]:this.units[1]}get intercept(){return this.units.find(e=>e.branch||e.entry)}markUnit(e){return e.aggression=1.01,e.target=72,this.units.push(e),this.g.notify("policeAdded",e),e}interceptAhead(){let e=this.p,t=e.dir;if(this.units.length>1||this.intercept||e.v<12||this.usedEntry)return!1;let i=this.road.forDir(t).find(d=>{let p=(d.s-e.s)*t;return d.entry===1&&d.len>83&&p>H(135,e.v*3.47)&&p<te(674,H(320,e.v*13.7))&&(this.g.end-d.s)*t>110});if(!i)return!1;let n=(i.s-e.s)*t,s=Y(n/H(12,e.v)-2.34,1.95,13.3),a=Y(s*14.95,32,i.len-11),o=this.road.lanes(i.s,t),c=a,l=this.list.filter(d=>d.branch===i),h=d=>d>27&&d<i.len-8&&l.every(p=>B(d-p.branchU)>H(14,p.v*1.18));for(let d=0;d<9&&!h(c);d++)c=a+(d%2?-1:1)*(1+Ne(d/2))*9.4;if(!h(c))return!1;let f=i.s-c*t,u=this.create(f,t,o,Y(c/s,10,17.8),"police");return Object.assign(u,{branch:i,branchU:c,exit:null,x:this.road.width(f,t)+1.75,blink:-1,source:i,intercept:!0}),this.usedEntry=i,this.markUnit(u),this.g.notify("intercept",{name:i.name,s:i.s,distance:n}),!0}dispatch(){if(this.police||!this.opt.police||this.opt.mode===2)return;let e=this.p.dir;if(this.usedEntry=null,this.nextDispatch=this.t+4.6,!this.interceptAhead())for(let t=0;t<20;t++){let i=74+Ne(t/3)*11,n=this.p.s-e*i,s=t%this.usable(n,e);if(!(n<0||n>Ai||!this.free(n,e,ws(s),9))){this.markUnit(this.create(n,e,s,te(54,this.p.v+4.5),"police"));return}}}reinforce(){this.t<this.nextDispatch||this.usedEntry||this.units.length!==1||(this.nextDispatch=this.t+.7,this.p.v*3.6>Di(this.p.s)+23&&this.interceptAhead())}retire(){for(let e of this.units)e.type="city",e.model=1,e.target=this.cruise(e.s,e.dir,e.lane),this.traffic||(e.gone=!0);this.units.length=0,this.usedEntry=null}sense(e,t,i=!1){let n=ws(t),s=e.dir,a=350,o=0,c=280,l=0,h=null,f=x=>{if(x===e||x.dir!==s||x.branch||x.finished)return;let m=(x.s-e.s)*s;if(m>a+6||m<-c-6||B(x.x-n)>2.05&&(x.lane!==t||x.laneDelay>0)&&!(x.yieldTo===t&&m>6.8&&m<58&&B(x.x-n)<4.9))return;let b=B(m)-.5*(e.l+x.l);m>0&&b<a?(a=b,o=e.v-x.v,h=x):m<=0&&b<c&&(c=b,l=x.v)};i||f(this.p);for(let x of this.list)f(x);let u=e.target,d=e.type==="city"?1.33:e.type==="police"?.49:.65,p=(d+.13*this.wet)*e.v+2.5+H(0,e.v*o/8),g=c>H(6,l*.41+H(0,l-e.v)*1.1)&&a>H(5,e.v*.4+H(0,o)*1.1);return h&&(u=te(u,H(0,h.v+Y((a-(2.2+d*e.v))*.42,-10,70)))),{speed:u,gap:a,back:c,buffer:p,closing:o,front:h,safe:g}}intent(e,t,i=!1){t!==e.lane&&(e.blink=oi(t-e.lane),e.lane=t,e.laneDelay=i?.03:e.type==="city"?.58:.18,e.signal=e.type==="city"?2.5:1.6,e.wait=e.type==="city"?3.2+this.rand()*2.1:.83)}decide(e){let t=e.dir,i=this.road;if(e.branch){if(e.branch.entry===-1){e.target=10.55;return}if(e.target=me(11.1,H(12,this.cruise(e.s,t,H(0,e.lane-1))),re(85,6,e.branchU)),e.type==="police"){let d=(e.branch.s-this.p.s)*t;e.target=Y(e.branchU/H(1,d/H(3,this.p.v)-1.43),12.9,19.7)}for(let d of this.list)d!==e&&d.branch===e.branch&&d.branchU<e.branchU&&(e.target=te(e.target,H(0,d.v+(e.branchU-d.branchU-8-e.v)*.35)));return}let n=this.usable(e.s,t),s=this.usable(e.s+t*H(e.v*4.8,90),t);e.yieldTo=null;let a=te(n,s)-1,o=e.lane>a,c=e.type==="police",l=e.type!=="city";if(e.entry){let d=(e.s-e.entry.s)*t,p=n-1;if(d<10){e.target=this.cruise(e.s,t,p);return}let g=this.sense(e,p);if(g.safe||d>67||i.aux(e.s+t*23,t)<3.06)this.intent(e,p,!0),e.entry=null,this.merged++;else{e.target=Y(g.speed+(g.back<5?1:-1),.2,H(1,(101-d)*.48)),g.gap<3&&(e.target=1);return}}let h=e.exit&&(e.exit.s-e.s)*t<275;e.exit&&(e.exit.s-e.s)*t<-6&&(e.exit=null,e.branchX=0);let f=this.cruise(e.s,t,e.lane,e.factor);if(l){let d=B(i.bend(e.s,t,Y(e.v*3.25,105,225)).cur),p=Kn((c?8.7:8.2)*Rh[this.opt.weather]/H(1e-5,d));if(c){let g=(this.p.s-e.s)*t;e.target=te(72,p,g<0?Y(this.p.v*.78+g*.062,7.5,28):H(0,this.p.v+Y((g-8)*.5,-25,16)));let x=Y(ch(this.p.x),0,a),m=e.lane+oi(x-e.lane),b=e.intercept&&g<-25&&g>-95;e.lane!==x&&(g<60&&g>0||b)&&!e.laneDelay&&e.wait<.3&&this.sense(e,m).safe&&this.intent(e,m,!0)}else{let g=Y((this.p.s-e.s)*t/165,-1,1);e.target=te(Ot[e.car].vmax/3.6*.954,(52+e.id*1.76+g*3.75+3.4*ie(e.s*.002+e.id))*Rh[this.opt.weather],p),e.launch>this.t&&(e.target=0)}}else e.target=f;if(o){let d=H(a,e.lane-1),p=this.sense(e,d),g=i.width(e.s+t*H(7,e.v*1.15),t)-ws(e.lane);p.safe||g<1.42&&p.back>2.2&&p.gap>2.2||g<.35?this.intent(e,d,!0):(e.blink=-1,e.signal=.61,e.yieldTo=d,p.back<2.2&&p.gap>5.7?e.target=te(e.target,H(2.85,p.speed+1.5)):e.target=te(p.speed,e.target*.86))}let u=this.sense(e,e.lane);if(!o&&e.wait<=0&&!e.entry&&(!c||(this.p.s-e.s)*t>37)){let d=null,p=l?.33:1.44;for(let g=H(0,e.lane-1);g<=te(e.lane+1,a);g++){if(e.lane===g)continue;let x=this.sense(e,g);if(!x.safe)continue;let m=x.speed-u.speed+(te(x.gap,100)-te(u.gap,100))*(l?.051:.024)+(h?(g-e.lane)*24:0)+(!l&&g>e.lane&&u.gap>75?.61:0);m>p&&(d=g,p=m)}d!==null&&this.intent(e,d)}if(e.exit&&e.lane===n-1){let d=(e.exit.s-e.s)*t;d<165&&(e.blink=1,e.signal=2,e.target=te(e.target,11.8+H(0,d)*.071)),d<92&&d>0&&(e.branchX=re(92,4,d))}if(e.laneDelay<=0&&ch(e.x)!==e.lane&&e.branchX===0){let d=this.sense(e,ch(e.x));d.speed<u.speed&&(u=d)}u.front&&(u.front===this.p&&c?e.target=te(e.target,H(0,this.p.v+(u.gap-3.3)*1.5)):e.target=te(e.target,u.speed),u.gap<H(1.8,u.closing*.48+.65)&&(e.target=te(e.target,H(0,u.front.v-H(0,u.closing*.51)))))}move(e,t){let i=e.dir,n=this.road;e.wait-=t,e.age+=t,e.skid&&(e.skid=H(0,e.skid-t*1.44)),e.impact=H(0,e.impact-t),e.signal=H(0,e.signal-t),e.laneDelay=H(0,e.laneDelay-t),!e.signal&&!e.entry&&!e.branch&&(e.blink=0);let s=e.type!=="city",a=e.type==="police",o=s?a?te(8.25,238/H(e.v,1)):te(Ot[e.car].init,Ot[e.car].power*1e3/Ot[e.car].m/H(e.v,1)):2.66,c=Y((e.target-e.v)*(s?2.6:1.38),s?-10.6:-7.6,o);e.acc=It(e.acc,c,c<-3?14:6,t),e.v=H(0,e.v+e.acc*t),e.braking=e.acc<-.83||e.v<.2||e.impact>0;let l=e.v*t;if(e.wheel+=l/.339,e.branch){let d=e.branch;if(e.branchU-=d.entry*l,e.branchU>d.len-4){e.gone=!0,this.exited++;return}e.s=d.s-d.entry*e.branchU*i,e.branchU<=0&&(e.entry=d,e.branch=null,e.branchU=0,e.x=n.width(e.s,i)+1.75,e.blink=-1,e.lane=n.lanes(e.s,i));return}if(e.s+=i*l,e.exit&&e.branchX>.94&&(e.s-e.exit.s)*i>=0){e.branch=e.exit,e.exit=null,e.branchU=H(0,(e.s-e.branch.s)*i),e.branchX=0,e.yaw=0;return}let h=ws(e.lane);e.entry?h=n.width(e.s,i)+1.75:e.branchX>0?h=me(h,n.width(e.s,i)+1.75,e.branchX):h=te(h,n.width(e.s,i)-1.08);let f=s?4.45:2.4,u=Y((h-e.x)*(s?3.6:2.25),-f,f)*re(.02,4,e.v);e.laneDelay>0&&(u=0),e.side=It(e.side,u,s?8:5,t),e.x+=e.side*t,e.yaw=It(e.yaw,Y(Yn(e.side,H(e.v,4)),-.128,.128),9,t),s&&!a&&!e.finished&&(e.s-this.g.end)*i>=0&&(e.finished=this.g.elapsed)}separate(){let e=this.list.filter(i=>!i.finished&&!i.branch&&!i.gone);e.sort((i,n)=>n.s*n.dir-i.s*i.dir);let t=!0;for(let i=0;i<4&&t;i++){t=!1;for(let n=1;n<e.length;n++){let s=e[n];for(let a=n-1;a>=0;a--){let o=e[a];if(s.dir!==o.dir)continue;let c=(o.s-s.s)*s.dir;if(c>6.25)break;let l=s.x-o.x,h=B(l);if(h>(s.w+o.w)*.5+.045)continue;let f=(s.l+o.l)*.5+.17-c;if(!(f<=0)&&!(f<1e-5)){if(t=!0,h>1.26&&f>.72&&i<3){let u=oi(l)*(.5*(s.w+o.w)+.05-h),d=s.side*l<0?Y(s.x+u,s.left,s.right)-s.x:0,p=Y(o.x+d-u,o.left,o.right)-o.x;if(d=Y(s.x+u+p,s.left,s.right)-s.x,B(d-p-u)<.001){s.x+=d,o.x+=p;for(let g of[s,o])(g===s?l:-l)*g.side<0&&(g.side*=.05,g.laneDelay=.2);continue}}s.s-=s.dir*f,s.right=this.road.width(s.s,s.dir)+this.road.aux(s.s,s.dir)-s.left+.114,s.x=te(s.x,s.right),s.v>o.v&&(s.v=H(0,o.v-.4),s.braking=!0,s.acc=te(s.acc,-1.5))}}}}}contacts(e){let t=this.p,i=t.dir;for(let n of this.list){if(n.dir!==i||n.branch||n.finished||n.gone)continue;let s=n.x-t.x,a=(n.s-t.s)*i;if(B(a)>24)continue;let o=this.g.elapsed>.21&&t.grace<=0?B1(t,n,s,a):null;o?z1(this.g,t,n,o):!n.passed&&n.type==="city"&&a<-3&&a>-6&&t.v-n.v>1.8&&t.s*i>this.g.start*i+12&&(n.passed=!0,this.passed++,B(s)<2.68&&t.v>11&&this.g.nearMiss(n,s)),n.type==="city"&&a<-3.8&&a>-11&&B(s)<1.69&&B(t.side)>1.18&&s*t.side>0&&t.v>9&&this.g.call("cut")}}step(e){if(this.t+=e,this.traffic&&this.spawn(e),this.planStep-=e,this.planStep<=0){this.planStep+=.138;for(let i of this.list)this.decide(i)}for(let i of this.list)this.move(i,e);this.contacts(e);for(let i of this.list){if(i.branch||i.gone||i.finished)continue;let n=i.w*.5+.108,s=this.road.width(i.s,i.dir)+this.road.aux(i.s,i.dir)-n+.114;i.left=n,i.right=s;let a=Y(i.x,n,s);B(i.x-a)>.001&&((i.x-a)*i.side>0&&(i.side*=.5),i.x=a)}this.separate();let t=0;for(let i of this.list){let n=(i.s-this.p.s)*this.forward;i.gone||i.type==="city"&&(n<-hp||n>lp||i.s<-35||i.s>Ai+35)||(this.list[t++]=i)}this.list.length=t}};var H1=(r,e)=>r.map(t=>{let[i,n]=si(...t);return{x:i,y:e,z:n}}),cw=r=>Te(r.x*5)*5e5+Te(r.z*5),V1=(r,e)=>Ne(r/32)*2048+Ne(e/32);function lw(r){let e=new Map;for(let t of r.ramps)for(let i of t.path.points){if(i.u<69)continue;let n=V1(i.x,i.z);e.has(n)||e.set(n,[]),e.get(n).push(i)}return function(i,n=5.7){let s=null,a=n;for(let o=-1;o<=1;o++)for(let c=-1;c<=1;c++){let l=e.get(V1(i.x+o*32,i.z+c*32));if(l)for(let h of l){let f=Et(h.x-i.x,h.z-i.z);f<a&&B(h.c*i.c+h.h*i.h)>.58&&(a=f,s=h)}}return s}}function G1(r,e,t){let i=lw(e),n=new Map,s=[],a=(o,c,l)=>{let h=cw(o);n.has(h)||n.set(h,{samples:[],weight:0,sum:0});let f=n.get(h);return f.weight+=c,f.sum+=c*o.y,f.samples.push({p:o,kind:l}),f};for(let[,o,c,l]of r.streets)for(let h of H1(o,l))a(h,2.6,"surface");for(let[o,c]of[[r.elevated,!1],[r.interchanges,!0]])for(let l of o){let[h,f,u,d,p]=l,g=H1(f,p);if(g.length<2)continue;let x=qi(g);if(x.len<1)continue;let m=H(1,Math.ceil(x.len/7.4)),b=[],v={name:u,width:h,h:p,layer:d,link:c,dir:l.at(-1),n:m,pts:b,src:x,anchors:[]};s.push(v);for(let y=0;y<=m;y++){let M=y*x.len/m,S=x.sample(M);S.u=M,S.low=.136,S.high=79,S.base=p,S.weight=c?.12:.29,b.push(S)}for(let y=0;y<g.length;y++){let M=g[y],S=y===0||y===g.length-1,T=a(M,c?p<1?1.5:1:2.45,S?"end":"middle"),A=null;if(S&&c){let _=i(M);if(_){A=_.y;let w=b[S&&y===0?0:m],E=(w.x-_.x)*_.h-(w.z-_.z)*_.c;w.join={x:_.x+E*_.h,z:_.z-E*_.c,y:_.y+E*_.slope}}}A!=null&&(T.weight+=14,T.sum+=A*14),v.anchors.push({i:Te(M.u/x.len*m),anchor:T})}}for(let o of s){let{pts:c,n:l,name:h,h:f,link:u,width:d}=o;for(let{i:g,anchor:x}of o.anchors){if(x.samples.length<2&&x.weight<3)continue;let m=c[g],b=x.sum/x.weight;m.weight=20,m.base=b,x.samples.some(v=>v.kind==="surface")&&(m.street=!0)}let p=0;for(let g=0;g<=l;g++){let x=c[g],m=t(x.x,x.z);if(!m)continue;if(m.dist<46+d*.5){let M=m.s>3920&&m.s<4410||m.s>15530&&m.s<16040;p||(p=f>m.y||M||h==="北横通道"?1:-1),m.y<7.8&&(p=1);let S=re(48+d*.5,21+d*.5,m.dist),T=e.nearest(x.x,x.z,m.s),A=T.offset>0?1:-1,_=B(T.offset)-T.g-e.width(T.s,A)-e.aux(T.s,A)-d*.5;S>.066&&_<3.48&&(p>0?x.low=me(.136,m.y+7.55,S):x.high=me(79,H(.36,m.y-7.5),S))}if(!u||m.dist>47||m.y>4.55||x.y>m.y+6.36)continue;let b=e.nearest(x.x,x.z,m.s),v=b.offset<0?-1:1,y=b.g+e.width(b.s,v)+e.aux(b.s,v)+d*.5+.64-B(b.offset);y>0&&y<12&&(x.x+=y*v*b.c,x.z+=y*v*b.h)}for(let g of c)g.y=Y(g.base,g.low,g.high)}for(let o=0;o<105;o++)for(let{pts:c,n:l}of s)for(let h=0;h<=l;h++){let f=o%2===1?h:l-h,u=c[f],d=c[H(0,f-1)],p=c[te(l,f+1)],g=u.weight,x=(u.base*g+(d.y+p.y)*7.18)/(g+14.36);u.y=Y(x,u.low,u.high)}for(let{pts:o,n:c,anchors:l}of s)for(let{i:h,anchor:f}of l){if(h!==0&&h!==c||o[h].weight<2)continue;let u=o[h].join,d=Y(u?u.y-.055:o[h].base,o[h].low,o[h].high)-o[h].y,p=u?u.x-o[h].x:0,g=u?u.z-o[h].z:0;for(let x=H(0,h-8);x<=te(c,h+8);x++){let m=o[x],b=B(o[h].u-m.u),v=re(58,0,b);m.y=Y(m.y+d*v,m.low,m.high),u&&(m.x+=p*v,m.z+=g*v,m.taper=re(1,23,b))}}return s}var hw=[6,6,6,5,1,1,6,3,4,6,1],fw=[2336687,16228136,6399170,9156971],Ph=class{constructor(e,t){this.rand=tt(31861),this.routes=[],this.road=e,this.nearest=t,this.parked=new Map,typeof window<"u"&&fetch("./data/parking.bin").then(i=>i.ok?i.arrayBuffer():null).then(i=>{i&&this.readParking(i)}).catch(()=>{})}readParking(e){let t=new DataView(e),i=tt(5141);for(let n=0;n+6<=t.byteLength;n+=6){let s=t.getUint16(n,!0)/6-5700,a=t.getUint16(n+2,!0)*.5-21500,o=t.getUint16(n+4,!0)*pe*2/65535,c=Ne(s/120),l=Ne(a/120),h=c*1024+l;this.parked.has(h)||this.parked.set(h,[]),this.parked.get(h).push({i:wt(i,[1,2,6,6,4,4,3,1]),paint:wt(i,Ih),parked:!0,f:{x:s,z:a,a:o,y:-.2,slope:0,h:ie(o),c:le(o)}})}}lots(e,t,i,n,s){let a=e.position,o=t?155:322,c=t?26:104,l=[];for(let h=Ne((a.x-o)/120);h<=Ne((a.x+o)/120);h++)for(let f=Ne((a.z-o)/120);f<=Ne((a.z+o)/120);f++){let u=this.parked.get(h*1024+f);if(u)for(let d of u){let p=d.f,g=(p.x-a.x)**2+(p.z-a.z)**2+a.y*a.y;g>o*o||(n.center.set(p.x,p.y+.8,p.z),i.intersectsSphere(n)&&(d.d=g,l.push(d)))}}l.sort((h,f)=>h.d-f.d);for(let h=0;h<te(c,l.length);h++){let f=l[h];s(f.i,f.f,f,Math.sqrt(f.d))}}add(e,t,i,n){let s=this.rand;if(e.len<(n?89:122)||t<4.24)return;let a=Y(Te((t-.55)/3.38),1,4),o=e.sample(e.len*.5);if(!n&&e.len<154&&!i&&s()<.5)return;let c=H(1,Te(e.len/(n?43:53)));for(let l=0;l<a;l++){if(n&&a>2&&l===1&&s()<.32)continue;let h=i||+(l+.5>a*.5)*2-1,f=h*(l-(a-1)*.5)*(t-.48)/a,u=[],d=s(),p=(n?13.1:7.9)+s()*(n?6.8:3.9);for(let g=0;g<c;g++){let x=wt(s,hw),m=x===6&&s()<.19,b=m?wt(s,fw):wt(s,Ih);u.push({i:x,paint:b,taxi:m,offset:(g+d+s()*.35)/c*e.len,keep:s(),braking:!1,blink:0,yaw:0})}this.routes.push({path:e,x:f,dir:h,viaduct:n,speed:p,fleet:u,X:o.x,Z:o.z,margin:e.len*.5})}}show(e,t,i,n,s,a,o){let c=t.p,l=t.config,h=l.mode===2?0:[0,1,.52,1.45][l.traffic];if(this.lots(e,n,s,a,o),h===0)return;let f=Ws(c.s,c.dir,l.time,l.weekend),u=n?40:125,d=n?247:437,p=0,g=te(.95,(.195+.655*f)*h),x=1-.382*f;for(let m of this.routes){let{X:b,Z:v,margin:y,path:M,x:S,dir:T,speed:A,fleet:_,viaduct:w}=m;if(B(b-e.position.x)>d+y||B(v-e.position.z)>d+y)continue;let E=d+(w&&!n?115:0);for(let R of _){if(R.keep>g+(w?.099:0))continue;let I=tn(R.offset+i*A*x*T,M.len),L=Aa(M.sample(I,T),S,.024),D=L.x-e.position.x,U=L.y-e.position.y,V=L.z-e.position.z;if(D*D+U*U+V*V>E*E||(a.center.set(L.x,L.y+.76,L.z),!s.intersectsSphere(a)))continue;let O=this.nearest(L.x,L.z);if(!(O&&O.dist<28&&L.y>O.y-3.55&&L.y<O.y+5.8&&O.dist<this.road.width(O.s,c.dir)+this.road.aux(O.s,c.dir)+3.85)&&(R.braking=!w&&I>M.len-19&&R.keep<.43||A<12&&Math.sin(i*.47+R.offset)>.88,o(R.i,L,R,Math.sqrt(D*D+U*U+V*V)),++p===u))return}}}};var W1=r=>Te(r.x*2)*131072+Te(r.z*2),Lh=class{constructor(e){this.nodes=new Map;for(let[t,i,,n]of e.streets)if(!(n>.6||t<5.4))for(let s of i){let[a,o]=si(...s),c=W1({x:a,z:o}),l=this.nodes.get(c)||{count:0,w:0};l.count++,l.w=H(l.w,t),this.nodes.set(c,l)}}set(e,t,i,n=!1){let s=e.points,a=s.length,o=h=>this.nodes.get(W1(s[h])),c=h=>{let f=o(h);return e.len<39||n||t<6.35||s[h].y>.7||!f||f.count<3?0:te(e.len*.23,f.w*.59+3.15)},l=B(s[0].x*3.41-s[0].z*2.217)%32;return{mark:[c(0),c(a-1)?e.len-c(a-1):0,l],attr:[t,Y(Te((t-.36)/3.37),1,5),n?2:B(i||0)],half:t*.5,phase:l}}};function fp(r,e,t,i,n,s){let{half:a,mark:o,attr:c}=r;i.face(n(-a,0),n(a,0),s(a,0),s(-a,0),o,[-a,e.u,a,e.u,a,t.u,-a,t.u],c)}function q1(r,e,t,i){let{half:n,phase:s,mark:a}=e;if(n<2.8||r.len<13)return;let o=n>5?2.83:1.89,c=a[0]>0?a[0]+1.97:.35,l=a[1]>0?a[1]-1.97:r.len-.35,h=r.points;for(let u=0;u<h.length-1;u++){let d=h[u],p=h[u+1];if(p.u<=c||d.u>=l||d.y>.35)continue;d.u<c&&(d=r.sample(c)),p.u>l&&(p=r.sample(l));let g=t(d.z);for(let x of[-1,1]){let m=n*x,b=(n+o)*x,v=Et(p.x-d.x,p.z-d.z);g.quay.face(oe(d,m,-.026),oe(d,b,-.026),oe(p,b,-.026),oe(p,m,-.026),12828594,[0,0,o*.36,0,o*.36,v*.36,0,v*.36]),g.trim.face(oe(d,m,-.016),oe(d,m+.26*x,-.016),oe(p,m+.26*x,-.016),oe(p,m,-.016),9014918)}}if(r.len<44||n<3.15)return;let f=n>4.2?8.35:6.71;for(let u=16-s;u<l-4;u+=32){if(u<c+4)continue;let d=r.sample(u);for(let p of n>5?[-1,1]:[1]){let g=p*(n+.61),x=oe(d,g),m=i(x[0],x[2]);if(m&&m.dist<30)continue;let{trim:b,light:v}=t(x[2]);b.beam(x,oe(d,g,f-.26),.146,.13,5857638,0,.54);let y=oe(d,g-p*1.513,f);if(b.beam(oe(d,g,f-.54),y,.077,.078,8226182,0),b.box(y,.861,.12,.417,4475467,d.a),v.box(oe(d,g-p*1.614,f-.075),.615,.064,.361,16766113,d.a),u>l-40&&a[1]>0&&p===1){let M=oe(d,g-.17,4.44);b.box(M,.545,1.54,.41,2304300,d.a);for(let S of[-1,0,1]){let T=(Ne(s)%3===0?1:-1)===S,A=S>0?14892581:4904580;(T?v:b).box(oe(d,g-.17,4.44+S*.446,.232),.273,.278,.08,T?A:3289909,d.a)}}}}}var up=class extends be{constructor(e,t){super(),this.P=new Float32Array(e*3),this.N=new Int8Array(e*3),this.C=new Uint8ClampedArray(e*3),this.I=e>65534?new Uint32Array(t):new Uint16Array(t),this.n=0,this.k=0}get count(){return this.n}face(e,t,i,n,s){let a=hd(e,t,i),o=ot(s),c=this.n,l=c*3,h=this.k,f=Math.round(127*a[0]),u=Math.round(127*a[1]),d=Math.round(127*a[2]),p=o[0]*255,g=o[1]*255,x=o[2]*255;for(let m=0;m<(n?4:3);m++){let b=m===0?e:m===1?t:m===2?i:n;this.P[l]=b[0],this.P[l+1]=b[1],this.P[l+2]=b[2],this.N[l]=f,this.N[l+1]=u,this.N[l+2]=d,this.C[l]=p,this.C[l+1]=g,this.C[l+2]=x,l+=3}this.I[h]=c,this.I[h+1]=c+1,this.I[h+2]=c+2,this.k+=3,this.n+=3,n&&(this.I[h+3]=c,this.I[h+4]=c+2,this.I[h+5]=c+3,this.k+=3,this.n++)}geometry(){if(this.n*3!==this.P.length||this.k!==this.I.length)throw Error("Sector tessellation mismatch");let e=new Ht;return e.setAttribute("position",new Ft(this.P,3)),e.setAttribute("color",new Ft(this.C,3,!0)),e.setAttribute("normal",new Ft(this.N,3,!0)),e.setIndex(new Ft(this.I,1)),e.computeBoundingSphere(),e}},X1=r=>(r&1)+(r>>1&1),Ko=class{constructor(){this.data=[],this.vertices=0,this.indices=0,this.mesh=null}record(e,t,i,n,s=0){this.data.push(e,...ot(t),...i),this.vertices+=n*4+s*3,this.indices+=n*6+s*3}box(e,t,i,n,s,a=0){this.record(0,s,[...e,t,i,n,a],6)}beam(e,t,i,n,s,a=3,o=1){this.record(1,s,[...e,...t,i,n,a,o],4+X1(a))}pipe(e,t,i,n,s=8,a=i,o=0){this.record(2,n,[...e,...t,i,s,a,o],s,s*X1(o))}face(e,t,i,n,s){n?this.record(3,s,[...e,...t,...i,...n],1):this.record(4,s,[...e,...t,...i],0,1)}polygon(...e){be.prototype.polygon.call(this,...e)}finish(e,t,i){return this.data=Float32Array.from(this.data),this.root=e,this.mat=t,this.options=i,typeof window>"u"&&this.show(!0),this}show(e,t=!1){if(!this.vertices)return;if(this.mesh){this.mesh.visible=e,!e&&!t&&typeof window<"u"&&(Vs(this.mesh),this.mesh=null);return}if(!e)return;let i=this.data,n=new up(this.vertices,this.indices),s=0,a=()=>[i[s++],i[s++],i[s++]];for(;s<i.length;){let o=i[s++],c=a();o===0?n.box(a(),i[s++],i[s++],i[s++],c,i[s++]):o===1?n.beam(a(),a(),i[s++],i[s++],c,i[s++],i[s++]):o===2?n.pipe(a(),a(),i[s++],c,i[s++],i[s++],i[s++]):n.face(a(),a(),a(),o===3?a():null,c)}this.mesh=n.add(this.root,this.mat,this.options)}};function uw(r,e){let t=[];for(let[i,n,s]of[["上海地铁1号线",1,30040],["上海地铁8号线",8,335]]){let a=[];for(let[c,l,h]of e.rail)if(!(c<5||i!==h))for(let f of l){let[u,d]=si(...f),p=a.at(-1);p&&Et(u-p.x,d-p.z)<.4||a.push({x:u,y:c,z:d})}let o=[];if(n===1){let c=0;for(let l=1;l<a.length;l++)a[l].z>a[c].z&&(c=l);o.push(a.slice(0,c+1),a.slice(c+1))}else o.push(a);for(let[c,l]of o.entries()){if(l.length<2)continue;let h=qi(l),f=c===0?-1:1,u=Math.ceil(h.len/6),d=[];for(let g=0;g<=u;g++){let x=g/u*h.len,m=h.sample(x),b=r.nearest(m.x,m.z,c===0?s-x:20870+x);if(n===1&&b.s>26007){let v=me(b.offset,f*2.35,re(26007,26611,b.s)*re(29400,28980,b.s));m.x+=b.c*(v-b.offset),m.z+=b.h*(v-b.offset)}n===1&&(m.y=me(.29,9,re(20845,21142,b.s))),m.s=b.s,d.push(m)}let p=qi(d);t.push({line:n,d:f,track:p})}}return t}function dw(r,e,t,i,n){let s=-100;for(let a=0;a<t.points.length-1;a++){let o=t.points[a],c=t.points[a+1],l=n(o.z),h=l.b,f=l.trim,u=(x,m,b)=>oe(o,x,m,b),d=(x,m,b)=>oe(c,x,m,b);h.face(u(-1.96,-.067),u(1.96,-.067),d(1.96,-.067),d(-1.96,-.067),6579811),h.face(u(-1.27,-1.52),d(-1.27,-1.52),d(1.27,-1.52),u(1.27,-1.52),7765118);for(let x of[-1,1])h.face(u(x*1.961,-.062),u(x*1.92,-.52),d(x*1.92,-.52),d(x*1.96,-.062),12238784),h.face(u(x*1.92,-.52),u(x*1.27,-1.52),d(x*1.27,-1.52),d(x*1.92,-.52),11120046),h.beam(u(x*.718,.09),d(x*.718,.09),.126,.166,6051668,0),f.beam(u(x*.718,.162),d(x*.718,.162),.101,.048,9869722,0);if(o.s<20880&&r===1)continue;let p=r===8||o.s>26040,g=r===8?-1:1;if(h.beam(u(g*1.894,.264),d(g*1.894,.264),.153,.769,11184806,0),p){for(let x of[.82,1.12])f.beam(u(g*1.945,x),d(g*1.945,x),.047,.048,5531247,0);for(let x=0;x<3;x++){let m=Yt(u(g*1.945,.43),d(g*1.945,.43),x/3);f.beam(m,Me(m,.72),.056,.048,7832456)}for(let x=0;x<7;x++){let m=x/7;f.beam(Yt(u(-1.22,.019),d(-1.22,.019),m),Yt(u(1.22,.019),d(1.22,.019),m),.26,.135,7234395,0)}if(o.s<2700||B(o.s-26765)>106&&B(o.s-28515)>104){for(let x of[5.43,5.92])f.beam(u(0,x),d(0,x),.026,.034,2566956,0);a%5===0&&(h.pipe(u(g*1.943,-.34),u(g*1.943,6.31),.116,8029577,6,.083),f.beam(u(g*1.94,5.84),u(-g*.355,5.94),.067,.079,10001566),f.beam(u(g*1.94,4.82),u(g*.655,5.9),.075,.088,9279902))}}if(o.u-s>28.2&&o.y>2.35){s=o.u;let x=o.y-1.53;h.box(u(0,-o.y+.5*x),1.524,x+.38,1.74,10198425,o.a),h.box(u(0,-1.855),3.273,.83,1.981,11974061,o.a),f.box(u(0,-1.528),2.476,.43,1.21,5790294,o.a)}}}function dp(r,e,t){let i=new ht,n=new be,s=new be,a=new be,o=e===8?18.98:22.27,c=e===8?1.29:1.471,l=o/2,h=e===8?3569322:12333875;n.box([0,1.986,0],c*2,2.92,o,14212571),n.box([0,3.51,0],c*1.81,.259,o-.057,12568518),n.box([0,.656,0],1.991,.95,o*.866,3422524),n.box([0,1.246,0],c*2+.052,.413,o,h),n.box([0,.786,0],c*2+.06,.15,o,9014929),n.box([0,3.204,0],c*2+.062,.067,o,9213590);for(let u of[-1,1]){n.box([0,.5,u*o*.337],2.49,.634,2.757,3290423),n.box([0,3.82,u*o*.242],1.936,.364,3.916,8753046);for(let p=-4;p<=4;p++)n.box([0,4.012,u*o*.242+p*.32],1.67,.049,.113,5265504);let d=e===8?4:5;for(let p=0;p<d;p++){let g=o*((p+.51)/d-.5);n.box([u*(c+.012),1.905,g],.052,2.266,1.526,5792355);for(let m of[-1,1])n.box([u*(c+.041),1.91,g+.369*m],.031,2.236,.716,13225420),s.box([u*(c+.062),2.378,g+.361*m],.033,1.042,.531,3360601),n.box([u*(c+.055),1.274,g+.365*m],.034,.275,.705,h);if(p===d-1)continue;let x=g+o/d*.5;s.box([u*(c+.024),2.293,x],.042,1.295,o/d-1.923,2506060),n.box([u*(c+.061),2.287,x],.061,1.302,.065,4608596),a.box([u*(c+.048),2.84,x],.021,.041,o/d-2.145,12771550)}}if(t){let u=t;n.box([0,2.19,u*(l+.095)],c*1.956,2.52,.325,3426129),n.box([0,1.353,u*(l+.161)],c*1.967,.812,.291,h),s.box([0,2.53,u*(l+.264)],c*1.748,1.16,.056,1519938),a.box([0,3.27,u*(l+.271)],1.21,.1,.048,16761444);for(let d of[-1,1])a.box([c*.68*d,1.435,u*(l+.324)],.404,.203,.052,u===1?16720923:16775391)}else n.box([0,2.021,-l-.275],2.073,2.579,.596,2436144);return n.add(i,r.flat,{receive:!0}),s.add(i,r.steel),a.add(i,r.light),i}function j1(r,e,t){let i=e.line(r),n=t(i.z).b,s=t(i.z).trim,a=166;for(let o=-1;o<=1;o+=2)for(let c=0;c<24;c++){let l=e.line(r-a*.5+c*a/24),h=e.line(r-a*.5+(c+1)*a/24),f=te(7.45,l.g-1.25),u=te(7.45,h.g-1.25),d=(x,m,b)=>[x.x+x.c*m*o,b,x.z+x.h*m*o],p=(x,m)=>d(l,x,m),g=(x,m)=>d(h,x,m);n.face(p(3.96,10.13),p(f,10.13),g(u,10.13),g(3.96,10.13),12760995),n.face(p(f,7.7),g(u,7.7),g(u,10.13),p(f,10.13),10592664),n.face(p(f,10.13),g(u,10.13),g(u,14.533),p(f,14.533),4741989),n.face(p(0,16.001),p(f+.224,14.912),g(u+.224,14.912),g(0,16.001),10398896),n.beam(p(f,14.728),g(u,14.728),.432,.653,11452357,0),n.beam(p(f+.207,10.144),g(u+.207,10.144),.143,.46,12133160,0),n.beam(p(f,8.023),p(f,14.885),.389,.287,14737881),s.beam(p(f+.082,12.44),g(u+.082,12.44),.235,.14,6977401,0);for(let x=1;x<=3;x++)s.beam(Yt(p(f,9.72),g(u,9.72),x*.25),Yt(p(f,14.52),g(u,14.52),x*.25),.083,.073,9542558);c%3===0&&n.beam(p(f-.941,0),p(f-.941,9.72),1.026,1.174,8817025)}}var Dh=class{constructor(e,t,i,n,s){this.network=uw(i,n.terrain),this.trains=[];for(let{line:a,d:o,track:c}of this.network){dw(a,o,c,i,s);let l=a===1?8:7,h=a===1?22.93:19.58,f=dp(t,a,0),u=dp(t,a,-1),d=dp(t,a,1);for(let p=0;p<(a===1?4:1);p++){let g=Array.from({length:l},(x,m)=>m===0?u.clone():m===l-1?d.clone():f.clone());e.add(...g),this.trains.push({line:a,d:o,track:c,len:h,cars:g,off:p*c.len/4+(o===1?1720:a===8?210:525)})}}j1(26765,i,s),j1(28515,i,s)}move(e,t){for(let i of this.trains){let{line:n,d:s,track:a,len:o,cars:c}=i,l=tn(i.off+t*(n===8?13.72:s>0?16.72:17.29),a.len+o*c.length);for(let[h,f]of c.entries()){let u=l-h*o,d=Y(Te(u/a.len*(a.points.length-1)),0,a.points.length-1);if(f.visible=u>0&&u<a.len&&B(a.points[d].s-e)<(n===8?680:1060),!f.visible)continue;let p=a.sample(u);f.rotation.set(Math.atan(p.slope),-p.a,0,"YXZ"),f.position.set(p.x,p.y+.177,p.z)}}}};var pw=[[-1293,2570],[-1453,2106],[-1532,1719],[-1527,1348],[-1430,1001],[-1265,707],[-1038,480],[-800,319],[-557,166],[-291,78],[0,-11],[401,-109],[810,-218],[1020,-270],[1196,-345],[1363,-424],[1580,-611],[1780,-866],[1937,-1121],[2110,-1423],[2305,-1782]];function mw(){let r=new Os(pw.map(([e,t])=>new k(e,0,t)),!1,"centripetal");return qi(r.getPoints(564).map(({x:e,y:t,z:i})=>({x:e,y:t,z:i})))}var $o=14737109,Y1=4015691,Rr=6451062,gw=1848894,xw=8595746,bw=[2637379,4207923,2112338,4087127,2836301,5527122],vw=[2184561,9650987,12288848,9910583,4749696,3950666,11712173,6585167];function yw(r){return new $t({uniforms:r.u,transparent:!0,depthWrite:!1,side:rt,forceSinglePass:!0,vertexShader:`varying vec2 v;
 void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;
 uniform sampler2D uRough,uWear;
 uniform float uNow,uDay;
 void main(){
  float x=abs(v.x*2.-1.);
  float y=v.y;
  vec2 t=vec2(v.x*2.,v.y*4.-.142*uNow);
  vec3 r=texture2D(uRough,t*vec2(4.7,3.6)).xyz-.5;
  float noise=texture2D(uWear,t+vec2(.0,-uNow*.161)).g*3.5;
  float arm=x-.077-.845*y+r.y*.072+noise*.067;
  float hull=1.-smoothstep(.016,.047+y*.089,abs(arm));
  float crest=sin(y*116.-uNow*2.6+noise*3.29);
  float wake=hull*(.69+.29*crest);
  float inner=(1.-smoothstep(.032,.25+(y-.38)*.17,x+noise*.14))*smoothstep(.31,.4,y)*.81;
  float fade=(1.-smoothstep(.34,1.,y))*smoothstep(0.,.06,y);
  float f=fade*clamp((wake+inner)*(.27+noise+r.x*1.6),.0,.71);
  gl_FragColor=vec4(vec3(.76,.891,.925)*(.12+.71*uDay),f);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`})}function _w(r,e,t,i){let n=new ht,s=new be,a=new be,o=new be,c=tt(e*73123+743),l=e%7===2,h=e%7===4,f=e%7===0||e%7===6,u=h?28:l?51:f?91:58+c()*29,d=h?8.35:l?12:f?15:9.8+c()*3.1,p=h?1.75:l?1.73:2.61,g=l?14278104:wt(c,bw),x=(_,w,E)=>[[-.4*w,.51*E],[-.5*w,E],[-.49*w,-.28*E],[-.395*w,-.5*E],[.395*w,-.5*E],[.49*w,-.28*E],[.5*w,E],[.4*w,.51*E]].map(([R,I])=>[R,I,u*_]),m=[[-.501,.205,1.24],[-.482,.502,1.18],[-.436,.808,1.06],[-.361,.994,1.02],[-.31,1,1],[.35,1,1],[.468,.95,1],[.492,.7,1]],b;for(let[_,w,E]of m){let R=x(_,w*d,p*E);if(b){for(let I=1;I<6;I++)s.face(b[I],R[I],R[I+1],b[I+1],I===1||I===5?g:xw);s.face(b[1],b[6],R[6],R[1],l?$o:7960436);for(let I of[1,6])o.beam(b[I],R[I],.2,.15,Y1)}else s.face(R[1],R[6],R[5],R[2],g);b=R}s.face(b[1],b[2],b[5],b[6],g);let v=l?0:u*.374,y=h?u*.4:l?u*.713:11,M=l?3:2;for(let _=0;_<M;_++){let w=v-(h?u*.277:0),E=p+_*2.56,R=y*(1-.092*_),I=d*(.73+.057*_);s.box([0,E+1.29,w],I,2.56,R,$o),s.box([0,E+1.55,w],I+.14,1.08,R+.13,gw),s.box([0,E+2.56,w],I+.72,.26,R+.46,$o);for(let L of[-1,1]){for(let D=-R*.488;D<R*.5;D+=2.4)o.box([L*(I*.5+.09),E+1.54,w+D],.14,1.12,.24,$o);for(let D=-3;D<=3;D++)o.box([D*I*.137,E+1.56,w+L*(R*.5+.097)],.17,1.09,.13,$o);l&&a.box([L*(I*.5+.112),E+1.26,w],.07,.32,R-.67,15910791)}}let S=(_,w,E)=>{s.pipe([0,w,_],[0,w+E,_],.122,Rr,6,.071),s.box([0,w+E*.73,_],2.34,.132,.123,Rr),s.box([0,w+E*.64,_],1.37,.12,.12,Rr),a.box([0,w+E+.063,_],.32,.36,.33,16762501)};S(v-(h?u*.28:0),p+M*2.56,4.63),S(-u*.446,p,2.71);for(let _ of[-1,1]){let w=p+M*2.56,E=_*d*.353,R=v-(h?u*.28:0);a.box([E,w+.12,R],.51,.32,.4,_<0?15675425:4845433),s.box([E*.686,w+.56,R+2],.82,1.03,1.04,6448996),s.box([E*.686,w+1.1,R+2],.6,.17,.59,1712931),o.beam([_*d*.438,p+.38,-u*.351],[_*d*.438,p+.38,u*.41],.078,.082,Rr);for(let I=-5;I<=6;I++){let L=u*I/16;o.pipe([_*d*.438,p,L],[_*d*.438,p+.48,L],.057,Rr,5),(I+1)%2===0&&s.box([_*d*.501,.99,L],.41,1.13,.93,1252129)}}if(f)for(let _=0;_<3;_++)for(let w=0;w<9;w++)for(let E=-2;E<=2;E++){if(_===2&&c()<.44)continue;let R=E*2.55,I=p+1.33+_*2.66,L=-31+w*6.68,D=wt(c,vw);s.box([R,I,L],2.46,2.5,6.26,D),o.box([R,I+1.26,L],2.16,.07,5.95,ot(D,.78+c()*.26))}else if(!h&&!l){let _=c()>.55?4:3;for(let w=0;w<_;w++){let E=.65*u/_,R=-u*.36+(w+.5)*E;s.box([0,p+.7,R],d*.824,1.44,E-.56,4603186),s.box([0,p+1.36,R],d*.858,.38,E-.43,8483937),s.box([0,p+1.62,R],d*.75,.26,E-1,ot(3158838,.7+c()*.6));for(let I of[-1,1])o.box([I*d*.353,p+1.76,R],.14,.16,E-.43,13023116)}}else if(h){s.box([0,2.01,u*.298],d*.733,.69,u*.213,13074981);for(let _ of[-1,1])s.pipe([_*1.39,1.3,u*.391],[_*1.39,2.53,u*.391],.46,Rr,8,.48,2)}s.add(n,r.solid,{receive:!0,cast:!0}),a.add(n,r.light),o.add(n,r.solid,{layer:Dt});let T=new Tt(1,1);T.rotateX(pe/2),T.translate(0,0,.5);let A=new Je(T,i);return A.layers.set(Zt),A.position.set(0,.01,-u*.483),A.scale.set(d*4.74,1,u*2.89),A.renderOrder=3,n.add(A),t.add(n),{group:n,wake:A,l:u,w:d}}var kh=class{constructor(e,t){this.path=mw(),this.wave=yw(t);let i=[0,288,997,1612,1990,3090,3650,4056,4495,4774,5467,6020,3305,2362];this.fleet=i.map((n,s)=>({..._w(t,s,e,this.wave),base:n,dir:s%2?1:-1,speed:[3.7,3.96,4.84,4.65][s%4],lane:[54,49,108,109][s%4]}))}move(e,t){for(let i of this.fleet){let{group:n,base:s,dir:a,speed:o,lane:c,wake:l}=i,h=tn(s+e*a*o,this.path.len),f=this.path.sample(h,a),u=te(h,this.path.len-h),d=oe(f,c,0),p=1-Y(u/190);n.position.set(d[0],-.154+.074*ie(e*1.12+s)-p*15,d[2]),n.rotation.y=-f.a,n.rotation.z=.0063*ie(e*1.31+s*.7),l.position.y=-n.position.y-.036,l.rotation.z=-n.rotation.z,l.visible=p<.02&&t,n.visible=t||B(d[0])<1048}}};function K1(r,e){let t=tt(19171);for(let[i,n]of r.quays||[]){let s=qi(n.map(([c,l])=>({x:c,z:l,y:0}))),a=i?1.71:.74,o=i?7.1:3.44;for(let c=1;c<s.points.length;c++){let l=s.points[c-1],h=s.points[c],f=H(1,Math.ceil((h.u-l.u)/14.31));for(let u=0;u<f;u++){let d=me(l.u,h.u,u/f),p=me(l.u,h.u,(u+1)/f),g=s.sample(d),x=s.sample(p),{b:m,trim:b,quay:v,light:y}=e(g.z),M=(A,_)=>oe(g,A,_),S=(A,_)=>oe(x,A,_),T=ot(8487294,.71+t()*.23);m.face(M(-.43,-1.56),S(-.43,-1.56),S(-.43,a),M(-.43,a),T),m.face(M(-.52,.16),S(-.52,.16),S(-.51,.31),M(-.51,.31),5132623),v.face(M(-.46,a),S(-.46,a),S(o,a),M(o,a),11973807,[0,d/5,0,p/5,1.3,p/5,1.3,d/5]),m.face(M(o,a),S(o,a),S(o+2.2,-.22),M(o+2.2,-.22),6780496),b.beam(M(-.39,a+.05),S(-.39,a+.05),.39,.24,14539474,0),b.beam(M(-.03,a+1.16),S(-.03,a+1.16),.113,.094,5398632,0),i&&(b.beam(M(.03,a+.65),S(.03,a+.65),.073,.055,5264217,0),m.face(M(3.94,a+.043),S(3.94,a+.043),S(6.01,a+.043),M(6.01,a+.043),9193536),y.beam(M(-.61,a-.13),S(-.61,a-.13),.18,.14,14135417,0));for(let A=0;A<Math.ceil((p-d)/4.85);A++){let _=oe(s.sample(d+A*4.85),-.04,a+.59);b.box(_,.13,1.18,.13,6055527)}if(t()<.35){let A=s.sample(d);if(!i&&B(g.x+1200)<900&&B(g.z+5800)<250)continue;b.pipe(M(o-.39,a-.22),M(o-.39,a+3.61),.117,5525325,5,.086),y.box(M(o-.39,a+3.72),.59,.23,.54,16768682,g.a),b.box(M(o-.42,a+3.89),.61,.14,.55,Y1,g.a),p-d>7.6&&(b.box(M(3.42,a+.42),.64,.18,2.75,7883063,g.a),b.box(M(3.69,a+.72),.14,.45,2.76,8868937,g.a),b.box(M(3.42,a+.18),.46,.4,1.84,4737605,g.a))}}}}for(let[i,n]of r.docks||[]){let{b:s,trim:a,light:o}=e(n[0][1]);if(n.length<3||!i)continue;let c=1.74+t()*.81;s.polygon(n.slice(0,-1),c,10130055);for(let l=1;l<n.length;l++){let h=n[l-1],f=n[l],u=(p,g)=>[me(h[0],f[0],p),g,me(h[1],f[1],p)],d=Et(f[0]-h[0],f[1]-h[1]);if(s.face(u(0,c),u(1,c),u(1,c-.81),u(0,c-.81),5787978),d>11){a.beam(u(0,c+1.1),u(1,c+1.1),.1,.1,7570821);for(let p=0;p<d;p+=7.9){let g=p/d;a.pipe(u(g,-.7),u(g,c-.12),.46,4342335,7),a.box(u(g,c+.48),.127,1.19,.13,Rr)}d>19&&t()<.6&&o.beam(u(0,c+.02),u(1,c+.02),.21,.18,10053695)}}}}var ww=`
 attribute vec4 stem;
 varying vec3 chroma;
 varying vec2 leafUV;
 varying float fog,edge;
 uniform float uVista,uDay,uNight,uFog,uWet;
 uniform vec3 uSun;
 void main(){
  float h=stem.z;
  float shape=floor(stem.w);
  float variation=fract(stem.w);
  vec2 delta=stem.xy-cameraPosition.xz;
  float dist=max(.01,length(delta));
  vec2 side=vec2(-delta.y,delta.x)/dist;
  vec2 rect=shape<.5?vec2(.002,.285):shape<1.5?vec2(.286,.45):shape<2.5?vec2(.452,.731):vec2(.737,.998);
  float w=(rect.y-rect.x)*2.63*h*(.91+variation*.243);
  vec3 p=vec3(stem.x,-.32,stem.y);
  float scatter=exp(-(.000368-uVista*.00018+uFog*.00152)*dist);
  fog=(1.-scatter)*.93;
  #ifdef GROUND
   p.xz+=vec2(position.x*w,position.y*h*.69)-uSun.xz*min(h*.35,4.17);
   p.y=-.094;
   leafUV=uv;
   edge=.33*scatter;
   chroma=vec3(.008,.014,.009);
  #else
   p.xz+=side*w*position.x;
   p.y+=uv.y*h;
   float twist=step(.5,fract(variation*7.));
   leafUV=vec2(mix(rect.x,rect.y,abs(uv.x-twist)),mix(.038,.998,uv.y));
   vec3 green=mix(vec3(.456,.766,.45),vec3(.94,.869,.556),variation*variation);
   float top=.39+.75*smoothstep(.02,.88,uv.y);
   float facing=dot(side,uSun.xz);
   float light=.86+.34*facing*position.x+clamp(dot(-delta/dist,uSun.xz),.0,1.)*.21;
   chroma=green*light*top*(1.32*uDay+.028)*(.87+variation*.32)*(1.-uWet*.22);
   edge=.205+.15*(1.-smoothstep(143.,728.,dist));
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }
`,Mw=`
 uniform sampler2D crown;
 uniform vec3 uHorizon;
 varying vec3 chroma;
 varying vec2 leafUV;
 varying float fog,edge;
 void main(){
  #ifdef GROUND
   vec2 center=leafUV*2.-1.;
   float visibility=1.-smoothstep(.13,1.,dot(center,center));
   gl_FragColor=vec4(chroma,edge*visibility);
  #else
   vec4 tex=texture2D(crown,leafUV);
   if(tex.a<edge)discard;
   vec3 color=mix(tex.rgb*chroma,uHorizon*.79,fog);
   gl_FragColor=vec4(color,1.);
  #endif
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`;function $1(r,e){return new $t({uniforms:{...r.u,crown:{value:r.tex.trees}},vertexShader:ww,fragmentShader:Mw,defines:e?{GROUND:1}:{},side:rt,depthWrite:!e,transparent:e,forceSinglePass:!0})}var Uh=class{constructor(e,t){this.cells=[],this.last=null,!(typeof window>"u")&&(this.ready=fetch("./data/groves.bin").then(i=>i.ok?i.arrayBuffer():Promise.reject(i.status)).then(i=>this.unpack(e,t,i)).catch(i=>console.warn("Woodland data unavailable",i)))}unpack(e,t,i){let n=new Uint8Array(i),s=tt(89726),a=new Map,o=c=>(n[c+1]>>2<<8)+(n[c+3]>>2);for(let c=0;c<n.length;c+=5){let l=o(c);a.set(l,(a.get(l)||0)+1)}for(let[c,l]of a)a.set(c,{a:new Float32Array(l*4),j:0});for(let c=0;c<n.length;c+=5){let l=a.get(o(c)),h=l.a,f=l.j;h[f]=(n[c]+256*n[c+1]-24e3)*.5,h[f+1]=(n[c+2]+256*n[c+3]-44500)*.5,h[f+2]=(n[c+4]&63)*.25,h[f+3]=(n[c+4]>>6)+s()*.999,l.j+=4}this.rows=a,this.base=new Tt(1,1),this.scene=e,this.wood=$1(t,!1),this.shade=$1(t,!0);for(let[c,l]of a){l.x=(c>>8)*512-12e3+256,l.z=(c&255)*512-22250+256,l.k=c;for(let h=l.j-4;h>0;h-=4){let f=Ne(s()*(1+h*.25))*4;for(let u=0;u<4;u++){let d=l.a,p=d[h+u];d[h+u]=d[f+u],d[f+u]=p}}this.cells.push(l)}this.last=null}bind(e){let t=new xr,i=this.base;for(let s of["position","uv"])t.setAttribute(s,i.getAttribute(s));t.setAttribute("stem",new wi(e.a,4)),t.setIndex(i.index),t.boundingSphere=new hi(new k(e.x,9,e.z),377);let n=(s,a)=>{let o=new Je(t,s);return o.name="Neighbourhood planting",o.renderOrder=2,o.layers.set(a),this.scene.add(o),o};e.geo=t,e.trees=n(this.wood,Dt),e.floor=n(this.shade,Zt)}move(e,t,i=null){if(!this.cells.length)return;let n=this.last;if(!(n&&n.low===t&&n.focus===i&&B(n.x-e.x)<86&&B(n.z-e.z)<86)){this.last={x:e.x,z:e.z,low:t,focus:i};for(let s of this.cells){let a=(h,f)=>H(0,B(h-s.x)-256)**2+H(0,B(f-s.z)-256)**2,o=te(a(e.x,e.z),i?a(i[0],i[2]):1/0),c=i?t?1030:1740:t?651:1320;if(o>c**2){s.geo&&(s.trees.visible=s.floor.visible=!1,o>(c+1210)**2&&(s.trees.removeFromParent(),s.floor.removeFromParent(),s.geo.dispose(),s.geo=s.trees=s.floor=null));continue}s.geo||this.bind(s),s.trees.visible=!0,s.floor.visible=!t&&o<(i?1170:665)**2;let l=t?o<162e3?.62:.4:o>121e4?.74:1;s.geo.instanceCount=Ne(s.j*.25*l)}}}};var J1=[[-3,-10],[-3,-9],[-3,-8],[-3,-7],[-2,-10],[-2,-9],[-2,-8],[-2,-7],[-2,-6],[-2,-5],[-2,-4],[-2,-3],[-2,-2],[-1,-10],[-1,-9],[-1,-8],[-1,-7],[-1,-6],[-1,-5],[-1,-4],[-1,-3],[-1,-2],[-1,-1],[-1,0],[-1,1],[-1,2],[-1,3],[0,-5],[0,-4],[0,-3],[0,-2],[0,-1],[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,-1],[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[2,5]];var Nh=1024,Fh=class{constructor(e,t){this.scene=e,this.m=t,this.loader=new gs,this.tiles=J1.map(([s,a])=>({i:s,j:a,x:s*Nh*2,z:a*Nh*2})),this.active=new Map,this.last=NaN;let i=this.geometry=new Tt(2048,2048,8,8);i.rotateX(-Math.PI/2);let n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,(5+n.getX(s)*1280)/1290,(5+n.getY(s)*1280)/1290)}move(e,t,i,n){if(typeof window>"u"||!i&&B(n-this.last)<128)return;this.last=n;let s=[];for(let c of this.tiles){let l=Et(H(0,B(c.x-e.x)-Nh),H(0,B(c.z-e.z)-Nh));c.dist=l,l<(t?535:1280)&&s.push(c)}s.sort((c,l)=>c.dist-l.dist);let a=t?4:7;for(let c of s.slice(0,a)){if(this.active.has(c))continue;let l={};this.active.set(c,l),this.loader.load((this.m.compact?"./mobile/districts/":"./districts/")+c.i+"_"+c.j+".webp",h=>{if(this.active.get(c)!==l){h.dispose();return}h.colorSpace=Ut,h.anisotropy=t?1:4;let f=new Je(this.geometry,m1(this.m.u,h));f.name="Urban land cover",f.position.set(c.x,-.215,c.z),f.layers.set(Zt),f.receiveShadow=!0,l.mesh=f,this.scene.add(f)},void 0,()=>{this.active.get(c)===l&&this.active.delete(c)})}let o=[...this.active].sort((c,l)=>c[0].dist-l[0].dist);for(let[c,{mesh:l}]of o.slice(a))l&&(l.removeFromParent(),l.material.map.dispose(),l.material.dispose()),this.active.delete(c)}};var Sw=`
attribute vec4 tower;
attribute vec4 shape;
attribute vec3 tone;
attribute vec2 feature;
varying vec3 color;
varying float range,facade,id,office,high;
varying vec2 win;
varying vec2 wallUV;
varying vec3 refl,point;
uniform float uNight,uDay;
uniform vec3 uSun;
void main(){
 float c=shape.z,s=shape.w;
 mat2 turn=mat2(c,s,-s,c);
 vec2 xz=turn*(position.xz*shape.xy)+tower.xy;
 vec3 p=vec3(xz.x,(position.y+.5)*tower.z+feature.x,xz.y);
 vec4 view=modelViewMatrix*vec4(p,1.);
 range=length(view.xyz);
 gl_Position=projectionMatrix*view;
 float w=dot(shape.xy,abs(normal.zx));
 office=tower.w;
 vec2 walls=vec2(office>.5?2.1:3.72,office>.5?3.81:3.);
 win=uv*max(vec2(1.),floor(vec2(w,tower.z)/walls+.5));
 wallUV=uv;
 vec2 n=turn*normal.xz;
 vec3 N=vec3(n.x,normal.y,n.y);
 refl=reflect(normalize(p-cameraPosition),N);point=p;
 float shade=dot(N,uSun);
 facade=1.-abs(normal.y);
 id=feature.y;
 high=p.y;
 float ambient=mix(.34,.646,smoothstep(.0,54.,p.y));
 float sun=max(.0,shade)*.672;
 color=tone*((ambient+sun)*uDay+.041)*mix(.425,1.,smoothstep(-2.,19.,p.y));
}
`,Tw=`
uniform float uNight,uLamp,uFog,uDay,uVista,uRain;
uniform vec3 uHorizon,uSky,uSun;
uniform sampler2D uApt,uOffice,uBlue,uLane,uHigh,uWall;
varying vec3 color,refl,point;
varying float range,facade,id,office,high;
varying vec2 win;
varying vec2 wallUV;
float grab(vec2 p){
 vec3 v=fract(p.xyx*vec3(.153,.134,.107));
 v+=dot(v,v.zxy+25.5);
 return fract((v.x+v.y)*v.z);
}
void main(){
 vec3 col=color;
 vec2 panel=abs(fract(win)-.5);
 float seed=fract(id*17.51);
 float detail=1.-smoothstep(1110.+uVista*1470.,2480.+uVista*3910.,range);
 if(facade>.5 && office<1.5){
  vec2 room=floor(win);
  float light=grab(room+id);
  float block=grab(floor(win*vec2(.264,1.))+floor(id)*2.);
  bool glass=office>.5;
  float mask=step(panel.x,glass?.447:.353)*step(panel.y,glass?.34:.28);
  vec3 skin;
  if(glass){
   if(seed>.37)skin=texture2D(uBlue,win/vec2(16.,6.)).rgb;
   else skin=texture2D(uOffice,win/vec2(10.,2.)).rgb;
   skin=mix(vec3(.366,.46,.54),skin,detail);
   vec3 reflection=mix(uHorizon,uSky,clamp(.29+refl.y*1.36,.0,.83));
   float glint=pow(max(.0,dot(refl,uSun)),47.)*(1.-uRain);
   float column=step(.42,abs(fract(win.x*.20)-.5));
   float stripe=step(.468,abs(fract(win.y*.158)-.5));
   col*=skin*(1.51+block*.36);
   col+=reflection*(.039+mask*.057)*(.65+seed*.62);
   col+=(glint*.365*uDay)*vec3(1.,.84,.58);
   col*=1.-.27*stripe+.11*column;
  }else{
   if(seed>.673)skin=texture2D(uHigh,win/vec2(6.,5.)).rgb;
   else if(seed>.284)skin=texture2D(uApt,win/vec2(4.,8.)).rgb;
   else skin=texture2D(uLane,win/vec2(4.,4.)).rgb;
   col*=mix(vec3(.65),skin*1.26,detail)*(.85+.22*block);
   float band=1.-smoothstep(.14,.4,panel.y);
   col*=1.-.14*band;
  }
  float frame=1.-smoothstep(.87,.992,max(abs(wallUV.x*2.-1.),abs(wallUV.y*2.-1.)));
  col*=.892+.108*frame;
  float selected=step(glass?.56:.836,light)*step(.226,block);
  vec3 led=mix(vec3(.69,.879,1.),vec3(1.,.63,.287),step(.343,block));
  col+=led*(mask*selected*(.047+.166*block)+step(.945,block)*.052)*uLamp;
  if(glass&&seed>.575)col+=vec3(.795,.589,.42)*uLamp*.367*step(.988,wallUV.y);
 }else{
  vec2 t=point.xz*.073;
  vec2 tile=abs(fract(t*1.3)-.5);
  float curb=smoothstep(.43,.493,max(tile.x,tile.y));
  float stain=texture2D(uWall,t).r;
  col*=(.716+.33*stain-.237*curb);
  vec2 cap=abs(wallUV-.5);
  col*=.88+.18*step(.46,max(cap.x,cap.y));
  if(office>2.5)col+=vec3(.929,.558,.267)*uLamp*.36*facade;
 }
 float haze=(.000407-uVista*.000246+uFog*.00167)*range;
 float cover=1.-exp(-haze);
 cover*=mix(1.,.83,smoothstep(24.,235.,high));
 cover=mix(cover,1.,smoothstep(4640.+uVista*1440.,7080.+uVista*1830.,range));
 col=mix(col,uHorizon*.82,cover);
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`,Aw=[14339511,13485492,13752023,11971234,15589327,13945554,11713731],Ew=[8825279,6455190,6718106,10137281,7768211,8099736,10200488],Rw=[7436412,9474451,7568762,10394e3,6581367],Oh=class{constructor(e,t,i){let n=new $t({uniforms:i.u,vertexShader:Sw,fragmentShader:Tw}),s=tt(47423),a=new Re,o=new Map;this.knots=[];for(let[l,h,f,u,d,p,g]of t){let A=function(w,E,R,I,L,D,U,V,O,z=1){a.set(O).multiplyScalar(S*z);let W=l+E*v-R*y,K=h+E*y+R*v;w?m.caps.push(W,K,D,V,I,L,v,y,a.r,a.g,a.b,U,T):(m.tower.push(W,K,D,V),m.shape.push(I,L,v,y),m.tone.push(a.r,a.g,a.b),m.feature.push(U,T))},x=Ne((h+19e3)/1120)*64+Ne(l/1210);o.has(x)||o.set(x,{tower:[],shape:[],tone:[],feature:[],caps:[]});let m=o.get(x),b=-p*En,v=le(b),y=ie(b);d>97&&u>26&&s()>.42&&(g=1);let M=l===1797&&h===-5035?13077561:wt(s,g?Ew:Aw),S=.74+s()*.37,T=s()*100;A(!1,0,0,f,u,d+1,-1,g,M);let _=wt(s,Rw);if(d>45&&f>14&&u>10){let w=g?.78:.66,E=g?2.7+s()*3.5:1+s()*1.41;s()>.85&&g&&A(!0,0,0,f+.66,u+.66,1.21,d-1.05,3,5397863),A(!0,0,0,f*w,u*w,E,d-.17,2,_),g&&d>94&&s()>.33&&A(!0,0,0,f*.471,u*.48,3+s()*4,d+E-.3,2,_,.865);let R=te(7,2.6+f*.078);if(s()>.28)for(let I of[-1,1])A(!0,I*(f*.5-R*.53),0,R,u+1.2,d+1.43,-1,g,M,1.27)}else if(d>6&&f>10&&u>7)if(!g&&d<25&&f<65&&s()>.5)A(!0,0,0,f+.52,u+.73,1.26,d-.43,2,wt(s,[10376001,7750459,4608362])),A(!0,0,0,f*.93,u*.492,1.05,d+.65,2,9586231);else{let w=s()>.5?.23:-.23;A(!0,f*(s()-.5)*.56,w*u,te(14,f*.43),te(8,u*.36),1.44+s()*.95,d-.18,2,_)}}let c=new Bi;for(let l of o.values()){let h=l.tower.length/4;for(let p=l.caps,g=0;g<p.length;g+=13)l.tower.push(p[g],p[g+1],p[g+2],p[g+3]),l.shape.push(p[g+4],p[g+5],p[g+6],p[g+7]),l.tone.push(p[g+8],p[g+9],p[g+10]),l.feature.push(p[g+11],p[g+12]);let f=new xr;for(let p of["position","normal","uv"])f.setAttribute(p,c.attributes[p]);f.setIndex(c.index);let u=new Fi;for(let p=0;p<l.tower.length;p+=4)u.expandByPoint(new k(l.tower[p],l.tower[p+2]+l.feature[p/2],l.tower[p+1]));u.min.y=0,u.expandByScalar(92);for(let p of["tower","shape","tone","feature"])f.setAttribute(p,new wi(new Float32Array(l[p]),p==="tone"?3:p==="feature"?2:4));f.instanceCount=l.tower.length/4,f.boundingBox=u,f.boundingSphere=u.getBoundingSphere(new hi);let d=new Je(f,n);d.name="Urban blocks",d.layers.set(ph),d.renderOrder=1,this.knots.push({mesh:d,bbox:u,base:h,count:f.instanceCount}),e.add(d)}}move(e,t,i=null){for(let{mesh:n,bbox:s,base:a,count:o}of this.knots){let c=s.distanceToPoint(e),l=i?s.distanceToPoint(Cw.set(...i)):1/0;n.visible=c<(t?2860:5410)||l<(t?1930:2830),n.geometry.instanceCount=te(c,l)<(t?995:2440)?o:a}}},Cw=new k;function Ua(r,e,t,i,n,s,a=7){let o=Jt(dn(t,e)),c=Jt(Xi(o,[0,0,1])),l=Xi(o,c),h=r.count,f=Et(...dn(e,t));for(let u=0;u<=a;u++){let d=Ce*u/a,p=u/a,g=Rt(Ea(c,le(d)),l,ie(d)),x=h+2*u;r.P.push(...Rt(e,g,i),...Rt(t,g,n)),r.N.push(...g,...g),r.U.push(p,0,p,f*.51),r.C.push(...ot(s,.74),...ot(s)),u<a&&r.I.push(x,x+2,x+3,x,x+3,x+1)}}function Iw(r,e,t,i,n,s,a,o,c){let l=Ea(Jt(t),n),h=Jt(Xi(l,[le(o),c()*.65,ie(o)])),f=s%2*.5+.002,u=s>1?.002:.502,d=[f,u,f+.496,u,f+.496,u+.496,f,u+.496];c()>.5&&(d=[d[2],u,f,u,f,u+.496,f+.496,u+.496]);let p=Rt(e,h,-i/2),g=Rt(e,h,i/2),x=Rt(e,l);r.face(p,g,Rt(x,h,i*.53),Rt(x,h,-i*.53),a,d,null,Jt(Rt(Jt(t),[0,.98,0])))}function Pw(r,e=!0){let t=new be,i=new be,n=tt(r*801+673),s=16051939,a=r===4,o=a?.72:r===2?2.23:3.13,c=a?1.7:r===2?11.7:10.4,l=(n()-.5)*.73,h=(n()-.5)*.56,f=[0,-.5,0],u=[l*.17,o*.55,h*.47],d=[l,o,h],p=a?.08:.19+n()*.112;if(Ua(t,f,u,p*1.235,p,s,9),Ua(t,u,d,p*1.06,p*.87,s,8),e&&!a)for(let x=0;x<6;x++)Ua(t,[l*.05,.52,0],[le(x)*.632,-.05,ie(x)*.632],p*.55,.081,11972247,5);let g=a?6:r===2?14:11;for(let x=0;x<g;x++){let m=2.39996*x+n()*.6,b=x/(g-1),v=(a?.92:r===2?1.43:3.42)*(.51+n()*.45)*(1-b*b*.72),y=[l+le(m)*v,o+(c-o)*(.174+.524*b+.18*n()),h+ie(m)*v],M=Yt(u,d,.63+n()*.37),S=Yt(d,y,.458);S[0]+=(n()-.5)*.54,S[2]+=(n()-.5)*.42;let T=p*(.16+n()*.24);a||(Ua(t,M,S,T*1.62,T,s,e?7:4),Ua(t,S,y,T,.024,s,e?5:3));let A=e?a?3:5:2;for(let _=0;_<A;_++){let w=m+2.139*_+n()*.2,E=(a?.32:r===2?.92:1.3)*(.55+n()*.75),R=[le(w)*E,.61*E+n()*E*1.18,ie(w)*E],I=Yt(S,y,.29+n()*.71);e&&_%2===0&&!a&&Ua(t,I,Rt(I,R,.91),.035,.01,s,5);let L=Rt(I,R,.233);for(let D=0;D<(e?4:3);D++){let U=a?2:r===0?0:r===3?1:r===1?3:n()<.53?0:1,V=(a?.862:r===2?1.96:2.36)*(.71+n()*.56)*(e?1:1.41),O=ot(15592152,(.49+.51*b)*(.74+n()*.43)),z=Jt([R[0]+(n()-.5)*2,.39+n()*.91,R[2]+(n()-.5)*2]);D===2&&(z[1]=-.44),Iw(i,L,z,V,V*(.87+n()*.31),U,O,D*1.571+w,n)}}}return{stems:t.geometry(),leaves:i.geometry()}}var Z1=(r,e)=>r*4096+e,mp=class{constructor(e,t){this.grid=new Map;for(let i of[t.terrain.rail,t.terrain.streets,t.terrain.elevated,t.terrain.interchanges])for(let[n,s]of i){let a=null;for(let o of s){let[c,l]=si(...o);a&&this.add(...a,c,l,i===t.terrain.rail?1.98:n*.5+.81),a=[c,l]}}for(let i of e.ramps)for(let n=1;n<i.path.points.length;n++){let s=i.path.points[n-1],a=i.path.points[n];this.add(s.x,s.z,a.x,a.z,i.lanes*1.82+1.43)}for(let[i,n,s,a,o,c]of t.buildings){let[l,h]=si(i,n),f=c*pe/180,u=H(a-o,0)*.5;this.add(l-le(f)*u,h+ie(f)*u,l+le(f)*u,h-ie(f)*u,te(o,a)*.54)}}add(e,t,i,n,s){let a=i-e,o=n-t,c=1/(a*a+o*o||1),l=[e,t,a,o,c,s*s];for(let h=Ne((te(e,i)-s)*.05);h<=Ne((H(e,i)+s)*.05);h++)for(let f=Ne((te(t,n)-s)*.05);f<=Ne((H(t,n)+s)*.05);f++){let u=Z1(h,f);this.grid.has(u)||this.grid.set(u,[]),this.grid.get(u).push(l)}}blocked(e,t){let i=this.grid.get(Z1(Ne(e*.05),Ne(t*.05)));if(!i)return!1;for(let[n,s,a,o,c,l]of i){let h=e-n,f=t-s,u=Y((h*a+f*o)*c);if((h-u*a)**2+(f-u*o)**2<l)return!0}return!1}},Jo=160,Lw=[11849370,15262130,12902059,9681798,14279598,13554596];function Dw(r,e){let t=Array.from({length:Math.ceil(Ai/Jo)+1},()=>[]),i=new mp(r,e),n=tt(61985),s=(a,o,c,l,h,f)=>{if(i.blocked(a,c))return!1;let u=Ne(Y(h,0,Ai)/Jo),d=l/(f===4?1.8:10);return t[u].push({x:a,y:o,z:c,s:h,kind:f,scale:d,aspect:.75+n()*.48,yaw:Ce*n(),tint:wt(n,Lw)}),!0};for(let a=-65;a<Ai+80;a+=6.85+n()*3.65)if(!(B(a-pt)<246||B(a-15366)<27||B(a-27130)<51||B(a-5885)<32))for(let o of[-1,1]){let c=a<1850||a>26650,l=a>6680&&a<8801&&o<0,h=a>3605&&a<4060||a>27430&&a<28300,f=r.width(a,o)+r.aux(a,o),u=r.frame(a,o),d=c?12.56:4.28,p=l||h?13:c?5:a<6760||a>19900?3:2;for(let g=0;g<p;g++){let x=f+d+(g===0?(n()-.5)*2.98:n()*6+g*(5+n()*7)),[m,,b]=oe(u,x,0,n()*7.5-3.75),v=g===0?7+n()*5:6+n()*10;l&&(v*=1.15);let y=g===0?(Ne(a/730)+4)%4:Ne(n()*4);s(m,-.085,b,v,a,y)&&g<3&&i.add(m,b,m,b,3.15)}if(c||l||h||a<5900){let g=f+d-(c?2.06:1.158);for(let x=0;x<5;x++){let[m,,b]=oe(u,g+n()*.66,0,x*1.756-3.91);s(m,-.123,b,1.04+n()*1.22,a,4)}}}return t}function kw(r){let e=new Vt({map:r.tex.canopy,side:rt,alphaTest:.47,vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.windClock=r.u.uNow,t.uniforms.windRain=r.u.uRain,t.uniforms.windSun=r.u.uSun,t.uniforms.windSky=r.u.uDay,t.vertexShader=`uniform float windClock,windRain; varying float transmission;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 baseWind=instanceMatrix[3].xyz;
   float wind=sin(dot(baseWind.xz,vec2(.137,.083))+windClock*1.83+position.y*.73);
   float tip=pow(min(1.,position.y*.085),1.45);
   transformed.x+=wind*(.114+windRain*.189)*tip;
   transformed.z+=.068*tip*sin(windClock*2.11+position.x);
   transmission=.41+.58*tip;
  `),t.fragmentShader=`varying float transmission;uniform vec3 windSun;uniform float windSky;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eye=-normalize(vViewPosition);
   float backlight=pow(max(.0,dot(eye,mat3(viewMatrix)*windSun)),4.);
   vec3 leafGlow=diffuseColor.rgb*(.27+.61*backlight)*transmission*windSky;
   outgoingLight=outgoingLight*vec3(.815,.854,1.051)*(.56+.49*transmission)+leafGlow;
   #include <opaque_fragment>
  `)},e}function pp(r,e,t,i){let n=new Mi(e,t,i);return n.count=0,n.frustumCulled=!0,n.name="landscape · near",n.castShadow=!0,n.receiveShadow=!0,n.layers.set(Dt),r.add(n),n}var Ts=new _t,Uw=new Re,Bh=class{constructor(e,t,i,n){this.catalog=Dw(i,n),this.areas=[];let s=new Vt({side:rt,map:t.tex.bark,vertexColors:!0}),a=kw(t);this.sets=Array.from({length:10},(c,l)=>{let h=Pw(l%5,l<5),f=pp(e,h.stems,s,420),u=pp(e,h.leaves,a,420);return l>=5&&(f.castShadow=u.castShadow=!1,f.layers.set(Ms),u.layers.set(Ms)),[f,u]});let o=ci(128,128,(c,l,h)=>{let f=c.createRadialGradient(64,64,1,64,64,64);f.addColorStop(0,"rgba(4,10,4,.87)"),f.addColorStop(.46,"rgba(9,18,12,.41)"),f.addColorStop(1,"rgba(12,18,9,0)"),c.fillStyle=f,c.fillRect(0,0,l,h)});this.shade=pp(e,new Tt(1,1).rotateX(-pe/2),new mt({map:o,transparent:!0,opacity:.84,depthWrite:!1}),1350),this.shade.castShadow=!1,this.shade.layers.set(Zt),this.index=-1}move(e,t,i){let n=Ne(e/30);if(!i&&n===this.index&&t===this.low)return;this.index=n,this.low=t,this.shade.count=0;for(let a of this.sets)for(let o of a)o.count=0;let s=t?139:206;for(let a=H(0,Ne((e-s)/Jo));a<=te(this.catalog.length-1,Ne((e+s)/Jo));a++){let o=B(e-(a+.5)*Jo);for(let c of this.catalog[a]){let l=B(e-c.s);if(l>s||c.kind===4&&l>(t?63:125))continue;let h=this.sets[c.kind+(l<(t?44:77)?0:5)];if(h[0].count>=419)continue;let f=c.scale;Ts.position.set(c.x,c.y,c.z),Ts.rotation.set(0,c.yaw,0),Ts.scale.set(f*c.aspect,f,f*c.aspect),Ts.updateMatrix();for(let u=0;u<2;u++){let d=h[u];d.setMatrixAt(d.count,Ts.matrix),u===1&&d.setColorAt(d.count,Uw.set(c.tint)),d.count++}if(this.shade.count<1349&&l<173){Ts.position.y=-.071;let u=f*(c.kind===4?2.5:11);Ts.scale.set(u,1,u),Ts.updateMatrix(),this.shade.setMatrixAt(this.shade.count++,Ts.matrix)}}}for(let a of[...this.sets,[this.shade]])for(let o of a)o.visible=o.count>0,o.count&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.computeBoundingSphere())}};var zh=13552065,Q1=9741225;var eg=16768687;function Hh(r,e,t,i,n,s,a,o=2){let c=-n/2,l=n/2,h=Te(n/1.94),f=Te((i-t)/3.89);r.face(e(c,t,0),e(l,t,0),e(l,i,0),e(c,i,0),s,[0,0,h,0,h,f,0,f],[o,a,a%1])}function Vh(r,e,t,i=0){let{item:n,a:s}=r,[a,o]=si(n.lon,n.lat);for(let c=0;c<4;c++){let l=(c%2?n.d:n.w)*e,h=(c%2?n.w:n.d)*e,f=s+i+c*pe*.5,u=gt(a,0,o,f);t((d,p,g=0)=>u(d,p,h*.5+g),l,c,f)}}function Nw(r){let{b:e,metal:t,lights:i,win:n,at:s,item:a,a:o}=r,c=284.6;Vh(r,1,(l,h,f,u)=>{Hh(n,l,7,170,h,9346990,3.65),e.beam(l(-h*.5,6),l(-h*.5,169),2.8,2.4,13554127);for(let d=-5;d<=5;d++){let p=d*h/11,g=B(p)/h,x=140+g*57;e.beam(l(p,3,.4),l(p,x,.4),.49,.66,d%3?10724514:14802129,0),d%3===0&&i.beam(l(p,3,.87),l(p,x,.87),.22,.29,eg,0)}for(let d=11;d<158;d+=3.87){let p=h*(.49-.28*Y((d-140)/31));e.beam(l(-p,d,.12),l(p,d,.12),.45,.29,12171697,0)}for(let d of[-1,1]){let p=l(d*h*.488,170,.7),g=l(d*h*.488,143,.7),x=l(0,140,1.41),m=l(0,170,7.3);t.face(p,m,x,g,8623268),e.beam(p,x,1.83,1.87,13420995,0),i.beam(Me(p,.86),Me(x,.73),.43,.51,16767412,0)}}),Vh(r,.993,(l,h,f,u)=>{let d=h*.49;Hh(n,l,166,244,h,7376818,18.54);for(let p of[-1,1]){let g=l(d*p,165,.27),x=l(d*p,244,.27),m=l(d*p*.964,247,.27),b=s(0,c,0);e.beam(g,x,1.54,1.47,14407626),t.tri(m,l(p*1.56,247,.33),b,6585499),e.beam(x,b,2.41,2.9,13750991,3,.165),i.beam(l(d*p,173,.99),l(d*p,244,.94),.5,.47,16113854,0),i.beam(l(d*p,245,1.27),b,.72,.69,16772814,0)}for(let p=-4;p<=4;p++)e.beam(l(h*p/10,167,.25),l(h*p/10,245,.25),p%2?.36:.73,.56,Q1,0);for(let p=0;p<21;p++){let g=165+p*3.94;e.beam(l(-d,g,.14),l(d,g,.14),.64,p%5?.35:1.06,10991035,0)}e.beam(l(-d,245),l(d,245),1.6,3.75,zh),i.beam(l(-d,246,.97),l(d,246,.97),.32,.41,15255445,0),t.tri(l(0,247,.45),l(2.87,247,.46),s(0,282,0),4477290)},pe/4),i.box(s(0,c,0),.84,1,.91,16731937)}function Fw(r){let{b:e,metal:t,win:i,lights:n,at:s,a,item:o}=r,{w:c,d:l,h}=o;Vh(r,1,(f,u,d,p)=>{Hh(i,f,1,h-1.2,u,6979988,8.24);let g=18;for(let x=0;x<=g;x++){let m=u*(x/g-.5),b=213+17*ie(x*1.95+d),v=f(m,.25,.38),y=f(m,b,.68),M=x%4===2?11839636:14538441;e.beam(v,y,.69,.78,M,0);let S=m;for(let T=0;T<5;T++){let A=(x%2?1:-1)*(T%2?1:-1),_=x===0||x===g?m:m+A*(u/g)*(.157+.294*ie(x*.831+T)),w=me(b,h,T/5),E=me(b,h,(T+1)/5);if(e.beam(f(S,w,.67),f(_,E,.77),.688,.716,M,0),T>0&&(T+x)%4===1){let R=x<g?_+u/g:_-u/g;t.beam(f(S,w,.54),f(R,E,.71),.35,.4,zh,0)}x%3===0&&n.beam(f(S,w,1.07),f(_,E,1.11),.29,.32,eg,0),S=_}x%5===0&&n.beam(f(m,46,.91),f(m,b,1.09),.241,.216,15845529,0)}for(let x=35;x<h-11;x+=49)t.beam(f(-u*.5,x,.11),f(u*.5,x,.11),.62,1.46,4938343,0);t.beam(f(-u*.5,h-1.51),f(u*.5,h-1.51),1.31,2.17,11249046),n.beam(f(-u*.5,h-.32,.39),f(u*.5,h-.32,.39),.41,.43,16046503,0)}),e.box(s(0,h-1.65,0),c,1.61,l,7503491,a),e.box(s(0,h-.34,0),c*.69,1.18,l*.59,9082005,a)}function Ow(r){let{b:e,metal:t,win:i,lights:n,at:s,a,item:o,label:c,root:l}=r,{w:h,d:f,h:u}=o;e.box(s(0,5.5,0),h*1.11,11.22,f*1.138,5464944,a);let d=tt(519);Vh(r,.975,(p,g,x,m)=>{Hh(i,p,.3,u-3,g,7049911,17.71);for(let y=-5;y<=5;y++)e.beam(p(g*y/11,.09,1.34),p(g*y/11,19,1.31),.85,.84,zh);let b=14,v=24;for(let y=0;y<v;y++){let M=19+y*(u-19)/v,S=(u-19)/v,T=ot(15657699,1-.13*d()),A=g/b;for(let _=0;_<b;_++){let w=g*(_/b-.5),E=w+A*.5,R=p(w,M+S*.077,.319),I=p(E,M+S*.413,1.24),L=p(w+A,M+S*.077,.319),D=p(w,M+S*.658,.41),U=p(E,M+S*.821,1.158),V=p(w+A,M+S*.658,.41);e.face(R,I,U,D,T),e.face(I,L,V,U,ot(T,.749)),_%3===1&&x%2&&t.beam(I,U,.218,.25,zh),y===v-1&&(e.face(D,U,p(E,u,1.18),p(w,u,.32),T),e.face(U,V,p(w+A,u,.32),p(E,u,1.18),ot(T,.77)))}y%4===1&&n.beam(p(-g*.5,M,.7),p(g*.5,M,.7),.22,.23,12441339,0)}e.beam(p(-g*.5,0,.52),p(-g*.5,u,.52),1.18,1.23,14737113),x%2===0&&c(l,"SK",p(g*.306,u-4.18,1.77),9.16,5.7,m,"#ea4022")}),e.box(s(0,u-.44,0),h*.96,.69,f*.964,Q1,a),e.box(s(0,u+.82,0),h*.7,1.9,f*.57,Bw,a),n.box(s(0,u+2.11,0),.91,.99,.98,16730919)}var Bw=4212817,gp={sk:Ow,newBund:Fw,tomorrow:Nw};var Cr=15066588,Zo=13818329,zw=16766112,xp=9477540,tg=3952732;function Gh({win:r,metal:e},t,i,n,s=8229789,a=2.481){for(let o=0;o<i;o++){let c=t(o,0),l=t(o+1,0),h=t(o,1),f=t(o+1,1),u=H(1,Te(Math.hypot(l[0]-c[0],l[2]-c[2])/2.16));r.face(l,c,h,f,s,[0,0,u,0,u,n,0,n],[1,a,a%1]),e.beam(c,h,.23,.18,xp,0)}}function Hw(r){let{item:e,at:t,a:i,b:n,win:s,metal:a,detail:o,lights:c}=r,{w:l,d:h,h:f}=e,u=l*.48,d=h*.479,p=tt(379),g=(y,M)=>{let S=2*M-1,T=2*y-1,A=u*(1-.141*S*S),_=d*(1-.057*T*T);return t(T*A,39.7-4.61*(1-T*T)+3.45*S*S,_*S)},x=(y,M)=>{let S=(y*2-1)*u*.775;return t(S,.29,M*d*(.823-S*S*16e-6))},m=(y,M,S)=>{let T=y<2?1:-1;return y%2===0?t((M*2-1)*u*.7,34*S+.21,T*d*(.83-(M-.5)**2*.169)):t(T*u*(.78-(M-.5)**2*.134),34*S+.21,(M*2-1)*d*.78)};n.ring(t,u*1.46,d*1.386,-.44,.13,10788757,68,1,1,2);for(let y=0;y<5;y++)n.ring(t,u*1.266-y*1.2,d*1.25-y*1.2,.11+y*.192,.326+y*.192,y%2?11972774:12237231,72,1,1,2);n.ring(t,u*.8,d*.792,.25,33.8,5464939,48,1,1,2);for(let y=0;y<4;y++){let M=(S,T)=>m(y,S/21,T);Gh(r,M,21,8,8822178,45.61);for(let S=0;S<21;S++){let T=M(S,.03),A=M(S+1,.03);for(let _=1;_<7;_+=2){let w=M(S,_/7),E=M(S+1,_/7);n.beam(w,E,.56,.42,10200994,0)}if(S%4===2){let _=M(S,.19),w=M(S+1,.19);a.beam(_,w,2.29,.41,12105904),c.beam(Me(_,-.3),Me(w,-.3),2.19,.15,zw,0)}}}let b=7,v=22;for(let y=0;y<b;y++){let M=y/b,S=(y+1)/b,T=(y+.21)/b,A=(y+.8)/b;for(let _=0;_<v;_++){let w=_/v,E=(_+1)/v,R=(I,L,D,U=n,V=0)=>U.face(Me(g(I,w),V),Me(g(L,w),V),Me(g(L,E),V),Me(g(I,E),V),D);R(M,T,Zo),R(A,S,Zo),R(T,A,ot(tg,.876+p()*.292),a,-.49);for(let I of[T,A]){let L=g(I,w),D=g(I,E);n.face(L,D,Me(D,-.88),Me(L,-.88),13554381)}n.beam(g(M,w),g(M,E),.79,.72,Cr,0),a.beam(g(T,w),g(A,w),.24,.23,xp,0)}for(let _ of[-1,1]){let w=(E,R)=>{let I=(y+E)/b,L=g(I,_<0?0:1),D=B(2*E-1),U=x(I,_),V=(1-D**4.15)*.806,O=Yt(U,L,me(V,1,R));return O[1]+=.57*ie(pe*E),O};for(let E=0;E<18;E++){let R=E/18,I=(E+1)/18,L=w(R,0),D=w(I,0),U=w(R,1),V=w(I,1);if(n.face(L,D,V,U,ot(Cr,.883+p()*.099)),n.face(Me(L,-.27),Me(D,-.27),D,L,13226190),c.beam(Me(L,-.32),Me(D,-.32),.24,.18,15721419,0),E===0||E===17){let O=w(E===0?0:1,0);n.beam(O,w(E===0?.057:.943,1),2.21,3.61,Zo,3,1.68),n.beam(O,w(E===0?0:1,1),3.81,3.23,Cr)}}}}for(let y of[0,1]){let M=(S,T)=>{let A=B(2*S-1),_=g(y,S),w=t((y?1:-1)*u*.734,.31,(S*2-1)*d*.822),E=.792*(1-A**6.72);return Yt(w,_,me(E,1,T))};for(let S=0;S<32;S++){let T=S/32,A=(S+1)/32,_=M(T,0),w=M(A,0);n.face(_,w,M(A,1),M(T,1),Cr),n.beam(_,w,.62,.74,13094607,0),c.beam(Me(_,-.35),Me(w,-.35),.54,.3,12313599,0)}}}function Vw(r){let{at:e,item:t,b:i,metal:n,detail:s,win:a,lights:o}=r,c=t.w/2,l=t.d/2,h=t.h,f=(d,p,g=0)=>e((d*2-1)*c,3.9+h*.81*(1-(p*2-1)**2)+g,(p*2-1)*l);for(let d of[0,1]){let p=(x,m)=>{let b=f(d,x/30,-.34);return[b[0],b[1]*m,b[2]]};Gh(r,p,30,5,10399409,87.47);for(let x=0;x<30;x++)i.beam(p(x,1),p(x+1,1),1.5,.95,Cr,0);Gh(r,(x,m)=>f(x/38,d,-3.9*(1-m)),38,1)}let u=15;for(let d=0;d<u;d++)for(let p=0;p<32;p++){let g=d/u,x=(d+.5)/u,m=(d+1)/u,b=p/32,v=(p+1)/32;i.face(f(g,b),f(x,b,2.04),f(x,v,2.04),f(g,v),Cr),i.face(f(x,b,2.04),f(m,b),f(m,v),f(x,v,2.04),13357266),n.face(f((d+.59)/u,b,1.81),f((d+.887)/u,b,.61),f((d+.887)/u,v,.61),f((d+.59)/u,v,1.81),tg),d%3===1&&o.beam(f(x,b,2.26),f(x,v,2.26),.31,.23,9688537,0)}}function Gw({at:r,a:e,b:t,win:i,metal:n,lights:s}){t.ring(r,63*1.03,48*1.12,-1.71,.87,13288884,60,1,1,2);for(let l=0;l<2;l++)t.box(r(0,1.06,l?14:-9),l?50:48,.43,21,3321045,e);let c=(l,h,f=0)=>{let u=pe*(-.381+1.76*l/28),d=ie(u);return r((63*h+f)*le(u),5.3+10.26*(d*.5+.5)+4.67*(1-h),48*h*ie(u))};for(let l=0;l<28;l++){let h=c(l,1),f=c(l+1,1);t.face(h,c(l,.61),c(l+1,.61),f,l%2?Zo:Cr),n.beam(h,c(l,.61),.67,.42,xp,0),s.beam(c(l,.6),c(l+1,.6),.42,.29,11524075,0);for(let u=0;u<6;u++){let d=(p,g)=>{let x=c(p,.66+g*.047);return x[1]=1.32+g*.91,x};t.face(d(l,u),d(l+1,u),d(l+1,u+1),d(l,u+1),u%2?12370629:9410713)}t.beam(h,[h[0],1,h[2]],.86,.73,Zo)}}function Ww(r){let{b:e,metal:t,at:i,lights:n,label:s,a,root:o,item:c}=r,l=new mr(1,8),h=l.attributes.position.array,f=26.22,u=tt(7413),d=(m,b=1)=>i(h[m]*f*b,6.22+25.9*h[m+1]*b,h[m+2]*f*b),p=(m,b)=>i((h[m]+h[m+3]+h[m+6])*f*b/3,6.22+25.9*(h[m+1]+h[m+4]+h[m+7])*b/3,(h[m+2]+h[m+5]+h[m+8])*f*b/3);e.ellipsoid(i,f*.988,25.43,f*.988,6.22,7689017,40,18,-.28,pe*.5);for(let m=0;m<h.length;m+=9){let b=(h[m+1]+h[m+4]+h[m+7])/3;if(b<-.184)continue;let v=p(m,1.0366),y=.83+u()*.34;for(let M=0;M<3;M++){let S=Yt(d(m+M*3),v,.052),T=Yt(d(m+(M+1)%3*3),v,.052);t.tri(S,T,v,ot([15382902,15119219,16767639][M],y)),M===1&&b>0&&u()<.165&&n.face(S,T,Me(T,.08),Me(S,.08),15708018)}}l.dispose(),e.ring(i,24.3,24.3,-.7,5.5,11368257,48),e.ring(i,43.9,38.5,-.81,.27,11973802,56,1,1,2),e.ring(i,40.4,35.4,.24,.44,11642008,56,1,1,2);let g=gt(...i(16.1,0,.3),a);Gh(r,(m,b)=>g(19.32*le(m*Ce/64),.36+7.55*b,25.44*ie(m*Ce/64)),64,2,11581363,5.39);for(let m=0;m<4;m++)e.ring(g,19.96+m*.4,25.6+m*.5,.32+m*.125,.46+m*.125,12299937,52,1,1,2);let x=(m,b,v,y,M,S,T=t)=>T.ring(g,m,b,v,v+M,S,64,1,y,2);x(21,26.2,6.14,.95,.93,12165507),x(22.82,27.84,7,.902,1.99,14136452),x(23,28,8.76,1,.34,16304001,n),x(23.04,28.12,9.02,1,.4,14207136),x(19.48,24.03,9.32,1,3.14,10520418),x(19.62,24.16,11.03,.99,.42,15906910,n),x(19.75,24.29,12.38,1,.38,15257240);for(let m=0;m<40;m++){let b=m*Ce/40;if(le(b)<-.5)continue;let v=20.24*le(b),y=25.89*ie(b);t.pipe(g(v,.65,y),g(v,6.98,y),.144,8813408,6),m%4===0&&n.pipe(g(v,.86,y),g(v,6.88,y),.15,16766115,6)}s(o,"上 海 马 戏 城",g(23.24,8.29,0),10.54,1.34,a-pe/2,"#fff5d2")}var bp={orientalSports:Hw,aquatics:Vw,diving:Gw,circus:Ww};var Ir=11517902,qw=9215922,Xw=2570056;var jw=15116901,Na=(r,e,t,i,n,s,a=10,o=0,c=1.69)=>{let l=o+Math.hypot(t[0]-e[0],t[2]-e[2])/c,h=e[1]/3.9,f=n[1]/3.9;return r.face(e,t,i,n,s,[o,h,l,h,l,f,o,f],[2,a,a%1]),l};function Yw({b:r,metal:e,lights:t,win:i,item:n}){let[s,a]=si(n.lon,n.lat),o=gt(s,0,a),c=60,l=f=>50.14*(1-.53*f),h=(f,u,d=0)=>{let p=te(1,u/606),g=Ce*f/c,x=(l(p)+d)*(1+.104*le(3*g)+.026*le(6*g)),m=g+.465+2.0944*p;return o(x*le(m),u,x*ie(m))};for(let f=0;f<67;f++){let u=590*f/67,d=590*(f+1)/67,p=0;for(let g=0;g<c;g++){let x=h(g,u),m=h(g+1,u),b=h(g,d),v=h(g+1,d),y=(g+4)%20,M=(.88+.126*le(g*Ce/20-.27))*(y===4?.469:y===5?.675:1);p=Na(i,m,x,b,v,ot(6985393,M),12.72,p,1.89),y===4&&(r.beam(h(g,u,.4),h(g,d,.4),1.05,1.31,9680584,0),t.beam(h(g,u,1.43),h(g,d,1.43),.82,.84,8837375,0))}}for(let f of[55,118,209,286,359,429,496,548,581])for(let u=0;u<c;u++){let d=(p,g,x,m,b)=>p.face(h(u,g,m),h(u,g+x,m),h(u+1,g+x,m),h(u+1,g,m),b);d(r,f-2.26,3.27,.47,Xw),d(e,f-.1,.94,.65,Ir),d(t,f+.3,.72,.88,7714015)}r.ring(o,19,19,579,604,4216680,48,.91,1,2);for(let f=0;f<c;f++){let u=m=>625.8+6.18*le(m/c*Ce+.82),d=h(f,590),p=h(f+1,590),g=h(f,u(f),.27),x=h(f+1,u(f+1),.27);f===48||f===49||(Na(i,p,d,g,x,9021880,44.7,f*2),t.beam(Me(g,.24),Me(x,.24),1.45,1.63,9423604,0),e.beam(d,g,.42,.38,Ir,0))}for(let f of[1,17,33,49]){let u=h(f,632);t.box(u,1.31,1.48,1.39,16472389)}}function Kw({b:r,metal:e,lights:t,win:i,item:n}){let[s,a]=si(n.lon,n.lat),o=gt(s,0,a,-50*En),c=(h,f=0)=>{let u=42.42+f,d=u-33.73*(h/430)**1.245;return[[-u,0],[-u+d,d],[u-d,d],[u,0],[u-d,-d],[-u+d,-d]].map(([p,g])=>o(p,h,g))};for(let h=0;h<44;h++){let f=430*h/44,u=430*(h+1)/44,d=c(f),p=c(u);for(let g=0;g<6;g++){let x=(g+1)%6,m=g===1||g===4;Na(i,d[g],d[x],p[x],p[g],m?6062504:7575470,32.41+g*.013,0,1.71),e.beam(d[g],p[g],1.18,.94,11848670,0),g!==3&&g!==0&&t.beam(c(f,.76)[g],c(u,.76)[g],.73,.82,8834559,0),h%5===3&&r.beam(d[g],d[x],.96,.9,4610666,0)}}let l=(h,f,u)=>{let d=(f-430)/62,p=8.79-.69*d;return[[42.42,0],[42.42-p,p],[u,p],[u,-p],[42.42-p,-p]].map(([g,x])=>o(h*g,f,h*x))};for(let h of[-1,1]){let f=l(h,430,16.9),u=l(h,492,23.6);for(let d=0;d<5;d++){let p=(d+1)%5;Na(i,f[p],f[d],u[d],u[p],d===2?4214889:7902896,99.31),e.beam(f[d],u[d],1.31,1.35,Ir,0),(d===3||d===2)&&t.beam(f[d],u[d],1.73,1.71,12376063,0),r.tri(u[d],u[p],o(h*34,492,0),qw)}Na(i,o(-22.1,470,h*8.51),o(22.1,470,h*8.51),o(23.7,492,h*8.12),o(-23.7,492,h*8.12),8823998,18.74),t.beam(o(-33,492,h*8.52),o(33,492,h*8.52),1.64,1.53,11722751,0)}r.box(o(0,481,0),45,21.94,15.94,3229531,-50*En),e.box(o(0,430,0),36,1.9,17.46,12110549,-50*En),t.box(o(0,470,0),46,1.46,17.76,11919103,-50*En)}function $w({b:r,metal:e,lights:t,win:i,item:n}){let[s,a]=si(n.lon,n.lat),o=gt(s,0,a),c=[0,58,110,155,196,233,263,289,311,330,346,359,370,378.5];for(let l=0;l<c.length-1;l++){let h=c[l],f=c[l+1],u=37.75-l*1.35-H(0,l-8)*.94,d=(p,g,x=0)=>o((u+x)*le(Ce*p/8+pe/8),g,(u+x)*ie(Ce*p/8+pe/8));for(let p=0;p<8;p++){let g=p+1;Na(i,d(g,h),d(p,h),d(p,f),d(g,f),7702935,51.1643+p*.032);let x=g*pe/4,m=p%2===1?1.071:1.145,b=gt(s,0,a,x);r.box(b(u*(m-.192),.5*(h+f),0),.285*u,.96+f-h,H(u*.329,5.1),4806759,x);for(let v of[-1,1])e.beam(b(u*(m-.056),h,v*u*.163),b(u*(m-.056),f,v*u*.163),1.39,1.27,12960952,0);e.beam(d(g,h,.4),d(g,f+.72,.4),1.43,1.28,Ir,0),r.beam(d(g,f),d(p,f),2.21,2.27,10986912,0),t.beam(d(g,f+.53,1.23),d(p,f+.53,1.23),1.15,1.08,15971691,0),p%2&&t.beam(b(u*(m-.028),h,0),b(u*(m-.028),f,0),1.16,.87,jw,0)}r.ring(o,u,u,f-2,f,5004647,8,1,1,2)}e.pipe(o(0,373,0),o(0,397,0),14.28,10460827,8,4.4),r.pipe(o(0,391,0),o(0,420.5,0),2.86,Ir,8,1.05);for(let l=0;l<8;l++){let h=Ce*l/8;e.beam(o(21*le(h),356,21*ie(h)),o(3.6*le(h),395,3.6*ie(h)),1.72,1.89,12235943)}t.box(o(0,421,0),1.78,1.52,1.86,15417636)}function Jw({b:r,metal:e,lights:t,win:i,at:n}){let s=(a,o,c,l=3)=>n(le(Ce*a/l)*o,c,ie(Ce*a/l)*o);r.ring(n,45,45,0,11,9543076,36,1,1,2);for(let a=0;a<3;a++){r.pipe(s(a,12,0),s(a,12,284),4.6,14605263,14),r.pipe(s(a,47.7,.3),s(a,11.4,94),4.59,12568009,10);for(let o=117;o<262;o+=9)e.pipe(s(a,12,o),s(a,12,o+.76),4.81,10003110,9),t.beam(s(a,17.18,o),s(a,17.18,o+9),1.32,1.35,15908068,0)}r.pipe(n(0,279,0),n(0,350,0),5.18,Ir,12),r.pipe(n(0,349,0),n(0,468,0),3.11,15065033,9,.81);for(let a=361;a<464;a+=8.9)r.pipe(n(0,a,0),n(0,a+4.2,0),3.29-(a-361)*.017,9713730,10);for(let[a,o]of[[96.4,24.5],[275,21.84],[347.7,8.1]]){for(let h=0;h<18;h++){let f=(h/18-.5)*pe,u=f+pe/18;for(let d=0;d<32;d++){let p=(x,m)=>s(d+m,le(x)*o,ie(x)*o+a,32),g=B(h-8.5)<.99?2766660:h%6===0?11972525:11611731;e.face(p(f,0),p(u,0),p(u,1),p(f,1),ot(g,.88+.26*le(d*3+h*.71))),h%3===1&&t.beam(p(u,0),p(u,1),.69,.84,16267653,0),d%4===0&&r.beam(p(f,0),p(u,0),.38,.32,13864337,0)}}r.ring(n,o+1.11,o+1.11,a-1.46,a-.25,Ir,36),t.ring(n,o+1.14,o+1.14,a+.34,a+1.23,16744876,34)}for(let a=0;a<5;a++){let o=130+a*25.5;e.ellipsoid(n,10.93,9.45,10.93,o,12150130,18,7),t.ring(n,11.3,11.3,o-1.36,o+.55,16353959,20)}t.pipe(n(0,465,0),n(0,468,0),1.26,16059918,6)}var Wh={tower:Yw,swfc:Kw,jinmao:$w,pearl:Jw};var Fa=14145746,qh=9213593,Zw=1648171;var Qo=12787733,Qw=9901064,ig=5312271;function sg({b:r,metal:e,win:t,lights:i,at:n,a:s}){let a=tt(802);function o(h,f,u,d,p,g,x,m=r){m.box(n(h,f,u),d,p,g,x,s)}let c=(h,f,u,d)=>n(h===0?f:h===1?-d:h===2?-f:d,u,h===0?d:h===1?f:h===2?-d:-f);function l(h,f,u,d,p,g,x,m,b=r){b.box(c(h,f,u,d),p,g,x,m,s+h*pe*.5)}o(0,.05,0,244,.64,228,11578276);for(let h=0;h<2;h++){let f=2*h-1;o(0,6.03,f*91,240,12.34,37,7959927),o(0,12.75,f*91,242,1.16,38,12433320);for(let u of[-1,1]){o(u*120.4,7,f*91,.85,12.76,38,10000539);for(let d=-9;d<=9;d++)o(u*120.93,6.77,f*91+d*1.93,.18,12.24,.12,12566204,e);for(let d=0;d<4;d++)o(u*121,2.3+d*2.98,f*91,.22,.21,37,16245443,i)}for(let u=-9;u<=9;u++)o(u*12.5,13.07,f*91,12.2,.55,36,10920339),B(u)%4===0&&(o(u*12.5,3.51,f*91,6.4,6.6,37.5,Zw),o(u*12.5,6.93,f*91,7,.51,39.5,14340034));for(let u=0;u<24;u++){let d=71+u*1.97;o(f*d,3.74-u*.139,0,2.04,6.77-u*.278,83,u%2?9340288:10788245)}for(let u of[-1,1]){o(f*96,6.43,u*57,47,12.66,30,11643027),o(f*95,13,u*57,46,.69,30,8948100),o(f*95,13.55,u*57,39,.79,15,7828588);for(let d=-2;d<=2;d++)o(f*95+d*7,14.12,u*57,4.69,.58,10.7,5857385,e)}}o(0,3.5,0,141,7.57,140,10590098),o(0,7.4,0,142,.4,141,12564141),o(0,7.75,0,72,.36,72,6773081),o(0,18,0,36,21,36,2041132);for(let h of[-1,1])for(let f of[-1,1]){let u=f*24,d=h*24;o(u,21.26,d,21.62,26.59,21.62,8929860),o(u,8.2,d,23.4,1.13,23.4,4206897);for(let p of[-1,1])for(let g=-1;g<=1;g++){let x=g*8.8;o(u+x,21.75,d+p*10.88,4.34,26.4,1.38,Qo),o(u+p*10.88,21.75,d+x,1.38,26.4,4.34,12920602),g!==1&&(o(u+x+4.37,21.73,d+p*10.906,3.95,25.6,.35,15905413,i),o(u+p*10.967,21.73,d+x+4.37,.35,25.6,3.95,16761738,i))}}o(0,32.21,0,71,2.2,71,ig);for(let h=0;h<4;h++){let f=(d,p,g)=>c(h,d,p,g),u=(d,p)=>f((30.9+5.14*d)*p,33.06+d*4.39,30.9+5.14*d);for(let d=0;d<6;d++){let p=60+d*10;r.face(u(d,-1),u(d,1),u(d+1,1),u(d+1,-1),4793383),l(h,0,34.95+4.39*d,31+d*5.13+2.98,p+3,1.87,.36,14385234,i);for(let g=-4;g<5;g++){let x=g*p/9;r.beam(f(x,33+d*4.39,32+d*5.15),f(x+4,37.43+d*4.39,37.16+d*5.15),.92,.84,8921881,0)}}}for(let h=0;h<8;h++){let f=h===7,u=33.45+h*3.63,d=36.9+4.56*h,p=d*2,g=f?2.65:1.83,x=[9904155,11737872,11411227,12855069,12198680,12921367,13379353,13509909][h];for(let m=0;m<4;m++){let b=5+te(6,h),v=d-(f?1.5:3.3);l(m,0,u-.13,v,p-(f?2:7),g,2.07,x),l(m,0,u-g*.5-.27,v,p-(f?2.4:7.1),.29,2.68,ig),l(m,0,u+g*.5-.05,v+.23,p-(f?2:7),.23,2.29,14891297);for(let y=0;y<b;y++){let M=(y/(b-1)-.5)*(p-8),S=(p-8)/(b-1),T=y<b-1&&y%2!==h%2;l(m,M,u+.22,d-4.11,2.49,g+.49,8.94,x),l(m,M,u+.22,d+.43,2.3,g+.23,.24,15350305),T&&l(m,M+.5*S,u+.8,d-5.13,S,1.6,2.45,Qw)}}}o(0,60.18,0,140.2,2.01,140.2,11214354),o(0,61.28,0,138.6,.42,138.6,12819590),o(0,64.87,0,98,7.1,98,2370097);for(let h=0;h<4;h++){let f=(u,d,p)=>c(h,u,d,p);t.face(f(-49,61.53,49.12),f(49,61.53,49.12),f(49,68.83,49.12),f(-49,68.83,49.12),6452357,[0,0,44,0,44,2,0,2],[1,51+h,.75]),l(h,0,68.64,49,100,1.18,1.39,Qo),l(h,0,60.95,70.19,140.8,1.18,.63,13902355),l(h,0,61.76,67.48,132,.84,2,7767697,e),l(h,0,60.19,70.51,140.89,.28,.24,15814430,i);for(let u=-21;u<=21;u++)l(h,u*2.24,65.16,49.3,.21,6.77,.36,u%6?qh:13842458);for(let u=-3;u<=3;u++)l(h,u*16.93,61.88,57.9,14.8,.85,3.8,ot(4612152,.67+.33*a()));for(let u=-3;u<=3;u++)l(h,u*13.7,69.12,43.56,13.5,.45,10.1,3359570,e);l(h,0,69.49,38.33,77,.65,1.49,Qo)}o(0,68.71,0,76,.57,76,13020827),o(0,69.27,0,32.71,.38,32.71,4744829,e);for(let h of[-1,1])o(17.78*h,69.3,0,2.39,.96,76.54,Qo),o(0,69.3,17.78*h,76.54,.96,2.39,Qo);for(let h=-4;h<=4;h++)o(h*3.81,69.5,0,.14,.28,32.87,5527903)}function rg({b:r,metal:e,win:t,lights:i,at:n,a:s,item:a,detail:o,root:c,label:l}){let{w:h,d:f,h:u}=a,d=h*.5,p=f*.5,g=tt(31415),x=96,m=(A,_,w)=>n(d*A*le(w),_,p*A*ie(w)),b=(A,_,w,E,R,I=e)=>I.ring(n,d,p,_,E,R,x,w,A),v=(A,_,w,E,R,I,L=!1)=>{for(let D=0;D<x;D++){let U=D*Ce/x,V=(D+1)*Ce/x,O=ot(R,.938+g()*.087),z=m(A,_,U),W=m(A,_,V),K=m(w,E,U),J=m(w,E,V);L?t.face(W,z,K,J,O,[D*3,0,D*3+3,0,D*3+3,1,D*3,1],[1,47.8,.29]):I.face(z,K,J,W,O)}};r.ring(n,d*1.44,p*1.55,-.23,.21,11184028,x,1,1,2),r.ring(n,d*1.24,p*1.31,.27,.42,8356477,x,1,1,2);for(let A=0;A<x;A++){let _=A*Ce/x,w=(A+1)*Ce/x;if(B(ie((_+w)*2))<.35)continue;let E=ot(5597245,.74+g()*.21);r.face(m(1.28,.45,_),m(.85,7.56,_),m(.85,7.56,w),m(1.28,.45,w),E),r.face(m(.85,7.56,_),m(.716,7.57,_),m(.716,7.57,w),m(.85,7.56,w),E),r.face(m(.716,7.57,_),m(.716,.4,_),m(.716,.4,w),m(.716,7.57,w),6974048)}v(.58,.31,.6,11.45,6522006,t,!0);for(let A=0;A<12;A++){let _=Ce*A/12;if(r.pipe(m(.664,.43,_),m(.737,13.03,_),4.26,11513517,14,6.6),e.pipe(m(.666,.61,_),m(.671,1.36,_),4.41,9082007,14,4.5),A%3)continue;let w=(E,R)=>m(.64+.465*R,(1-R)*6.6+2.4+5.25*(1-E*E),_+.23*E);for(let E=0;E<14;E++){let R=-1+E/7,I=R+1/7;e.face(w(R,0),w(R,1),w(I,1),w(I,0),6784149),r.beam(w(R,0),w(R,1),.46,.41,Fa,0),r.beam(w(R,1),w(I,1),.38,.47,Fa,0)}for(let E of[-1,1])r.beam(m(.89,.4,_+E*.22),w(E,1),.53,.61,qh),i.beam(w(E,.31),w(E,1),.31,.27,9494244,0)}let y=[[.565,9.63],[.66,10.48],[.769,12.51],[.862,14.83],[.943,17.91],[.987,20.01],[1,21.47],[.998,21.91]];for(let A=1;A<y.length;A++){let[_,w]=y[A-1],[E,R]=y[A];v(_,w,E,R,A>4?12107972:9872810,e),b(E,R,E+4e-4,R+.081,6845305)}b(.998,21.9,.969,22.1,12568777),v(.966,21.67,.966,24.6,5138289,t,!0);for(let A=0;A<x;A++){let _=A*Ce/x;r.beam(m(.969,21.8,_),m(.969,24.56,_),.23,.18,qh,0)}b(.984,22.12,.984,22.49,9169919,i),b(.971,24.21,.999,24.53,14737626),b(1,24.52,1,25.04,13291985),b(.992,24.41,.993,24.55,16773325,i);let M=A=>25.02+9.92*(1-A*A);for(let A=0;A<18;A++){let _=1-A/18,w=1-(A+1)/18;v(_,M(_),H(1e-4,w),M(w),12765644,e),A%3===1&&b(_,M(_)+.05,_-.0013,M(_-.0013)+.05,9279389)}for(let A=0;A<120;A++){let _=Ce*g(),w=.142+Kn(g())*.753,E=.32+g()*.482,R=m(w,M(w)+.04,_);o.box(R,E,.26,E*.93,4609116,s)}let S=n(-71.4,23.24,-54.25),T=pe+.594;l(c,"梅 赛 德 斯 - 奔 驰 文 化 中 心",m(.994,23.37,T),37.8,2.42,s+T-pe/2,"#efece4")}var ng=[[1028,181,40,41],[1065,334,28,34],[1066,436,30,32],[1099,552,32,38],[1127,752,29,32],[1182,999,41,41]];function ag({b:r,metal:e,lights:t,glass:i,win:n}){let a=gt(1028,0,181,-.183),o=12830661;r.box(a(0,4.49,418),67,9.68,896,8029576,-.183);for(let c of[-1,1]){r.box(a(34*c,10,418),5.19,.82,896,13290439,-.183);for(let l=0;l<20;l++){let p=function(g,x){let m=34*g/d,b=44*x/d,v=B(g/d),y=B(1-2*x/d),M=12.8+6.2*v*v+6.2*y*y+4.85*v*y;return a(c*m,M,h+b)},h=l*44;n.face(a(c*33.73,.12,h),a(c*33.73,.12,h+44),a(c*33.73,9.55,h+44),a(c*33.73,9.55,h),7703443,[0,0,20,0,20,2,0,2],[1,l+.73,.2]);let f=a(33*c,33.35,h),u=a(35*c,0,h);e.beam(u,f,.56,.56,Fa),r.beam(f,a(51*c,.2,h),.23,.23,qh,0);for(let g of[-1,1])r.beam(f,a(34*c,24,h+22*g),.23,.23,Fa,0);t.beam(a(c*36.73,10.33,h),a(c*36.73,10.33,h+44),.38,.28,l%3?9294826:15705207,0);let d=6;for(let g=0;g<d;g++)for(let x=0;x<d;x++){let m=p(g,x),b=p(g+1,x),v=p(g+1,x+1),y=p(g,x+1),M=(m[0]+v[0])*.5,S=(m[2]+v[2])*.5;ng.some(([T,A])=>(M-T)**2+(S-A)**2<171)||(r.face(m,b,v,y,o),g===d-1&&e.beam(b,v,.17,.25,10067612,0))}}}for(let[c,[l,h,f,u]]of ng.entries()){let d=gt(l,0,h,-.183),p=46,g=11,x=(m,b,v=0)=>{let y=b/g,M=Ce*(m+b%2*.5)/p,S=.201+.804*y**2.33;return d(le(M)*(S*f+v),8.8+24.5*y+y**2*(ie(M+c)*2.5+le(2*M)*1.27),ie(M)*(S*u+v))};for(let m=0;m<g;m++)for(let b=0;b<p;b++){let v=x(b,m),y=x(b+1,m),M=x(b+1,m+1),S=x(b,m+1);i.face(v,S,M,y,7247786);let T=(A,_,w,E,R=e)=>R.face(A,_,Me(_,w),Me(A,w),E);T(v,y,.24,Fa),T(v,S,.31,Fa),m%2?T(v,M,.36,11385535):T(y,S,.36,11385535),m===g-1&&T(M,S,.46,c%2?6344447:10400255,t)}}}function og(r,e,t,i,n){let{w:s,d:a,h:o,id:c}=e,l=tt(c==="twinEast"?8452:62448),h=new be,f=new be,u=new be,d=new be,p=s*.48,g=a*.451,x=96,m=47;function b(T,A){let _=(1-A)*(.905+.089*ie(3*T)+.046*le(7*T)),w=o*(1.015-(1-A)**1.39)+ie(T*3+A)*ie(A*pe)*2.65;return w+=ie(11*T+A*4.82)*ie(A*pe)*1.02,w+=ie(14*T-7*A)*ie(A*pe)*.39,r(p*le(T)*_,w-.33,g*ie(T)*_)}let v=[5403975,5403461,5797953,5469254];for(let T=0;T<x;T++)for(let A=0;A<m;A++){let _=T/x*Ce,w=A/m,E=_+Ce/x,R=(A+1)/m,I=b(_,w),L=b(E,w),D=b(E,R),U=b(_,R),V=wt(l,v);h.face(I,U,D,L,V);let O=[I,U,D,L].map((z,W)=>{let K=W===0||W===3?w:R,J=W<2?_:E,he=Jt(Xi(dn(b(J,K+.002),b(J,K-.002)),dn(b(J+.002,K),b(J-.002,K))));return he[1]<0?he.map(fe=>-fe):he});h.N.splice(h.N.length-12,12,...O.flat())}let y=(T,A)=>.153+.258*A+.062*ie(3*T+A*2.3)+.028*le(T*6);for(let T=0;T<3;T++)for(let A=0;A<206;A++){let _=A/206*Ce,w=(A+1)/206*Ce,E=y(_,T),R=y(w,T),I=(U,V)=>Me(b(U,V),.34),L=I(_,E),D=I(w,R);f.face(L,I(_,E+.021),I(w,R+.021),D,11508610),A%51<20&&(d.beam(L,Me(L,.93),.088,.091,8810843),d.beam(Me(L,.93),Me(D,.93),.096,.118,11639165,0))}let M=[13554075,12109206,8625513,13030809,11387520];for(let T=0;T<1830;T++){let A=Ce*l(),_=1-Math.sqrt(l());if([0,1,2].some(z=>B(_-y(A,z)-.009)<.022)||_>.92)continue;let w=b(A,_),E=2.1+l()*5.85,R=n(w[0],w[2]);if(R&&R.dist<26)continue;let I=ot(wt(l,M),.75+l()*.46),L=[0,0,0,1,2,3][Ne(l()*6)],D=L%2*.5+.006,U=L>1?.006:.506,V=Ce*l(),O=gt(...w,V);for(let z=0;z<4;z++){let W=pe*z*.5,K=le(W),J=ie(W),he=E*(.31+l()*.25),fe=E*(.7+l()*.37),ve=Me(w,-.61),q=O(he*K,fe,he*J),ee=[J*he,0,-K*he],ye=[K*.48,.877,J*.48];u.face(Rt(ve,ee,-1),Rt(ve,ee),Rt(q,ee),Rt(q,ee,-1),I,[D,U,D+.488,U,D+.488,U+.488,D,U+.488],null,ye)}}let S=gt(...b(.36,.995));f.ring(S,8,7,-2.44,.76,11314580,24,1,1,2);for(let T=0;T<24;T++){let A=_=>S(7.88*le(_/24*Ce),.77,6.88*ie(_/24*Ce));d.beam(A(T),Me(A(T),1.17),.11,.13,6119769),d.beam(Me(A(T),1.13),Me(A(T+1),1.13),.134,.111,6711133,0)}c==="twinEast"&&(f.box(S(0,1.83,0),7.49,2.33,4.84,9012596),f.box(S(0,3.15,0),9.39,.36,6.18,11579041)),h.add(i,t.grass,{receive:!0}),f.add(i,t.solid),u.add(i,new Vt({map:t.tex.canopy,side:rt,vertexColors:!0,alphaTest:.38}),{layer:Dt}),d.add(i,t.flat,{layer:Dt})}var Oa=15001575,vp=9214367,eM=7837610;var cg=13029846;function yp(r,e,t,i,n,s,a,o,c=0){let l=H(1,Te(Et(t[0]-e[0],t[2]-e[2])/(a===0?3.34:2.05))),h=H(1,Te(i/(a===0?3.04:3.81))),f=Me(e,n),u=Me(t,n);r.face(f,u,Me(u,i),Me(f,i),s,[c,0,c+l,0,c+l,h,c,h],[a,o,o%1])}function tM(r,e,t,i,n,s,a,o){let c=[[-t/2,-i/2],[-t/2,i/2],[t/2,i/2],[t/2,-i/2]].map(([l,h])=>e(l,0,h));for(let l=0;l<4;l++)yp(r,c[l],c[(l+1)%4],n,s,a,1,o+l)}function lg(r,e,t,i,n,s,a="#ffffff"){let o=ci(1024,128,(h,f,u)=>{h.fillStyle=a,h.shadowBlur=3,h.shadowColor="rgba(0,0,0,.7)",h.textAlign="center",h.textBaseline="middle",h.font='bold 103px "PingFang SC", "Microsoft YaHei",sans-serif',h.fillText(e,f/2,u/2,f-9)}),c=new mt({map:o,transparent:!0,depthWrite:!1}),l=new Je(new Tt(i,n),c);l.position.set(...t),l.rotation.y=-s,l.layers.set(Dt),r.add(l)}function iM(r,e,t,i,n,s,a,o,c,l){let h=t.line(e.station),[f,,u]=a(0,0,0),d=h.x-f,p=h.z-u,g=Math.atan2(-d,p)-o,x=Te(g/(pe*.5)),m=o+x*pe*.5,b=B(x)%2===0,v=(b?n:i)/2+.44,y=b?i:n,M=[f-ie(m)*v,s,u+le(m)*v];lg(r,c,M,te(y*.81,c.length*4.3),te(H(2.4,s*.12),6.6),m,l)}var hg=new Set(["newBund","orientalSports","sk","opera","greenhouse","twinWest","twinEast","huadian","china","expoCenter","arena","psaStack","tomorrow","k11","circus","pearl","tower","swfc","jinmao","jinganSports","expoHall","aquatics","diving","equestrian","shanghaiRail","museum","grandTheater","newBund31"]),fg=r=>new Set(r.filter(e=>hg.has(e.id)).map(e=>e.buildingIndex).filter(e=>e!=null));var nM=16111522,sM=5295871,Xh=class{constructor(e,t,i,n,s){let a=new ht;this.root=a,a.name="Landmarks",e.add(a);let o=new Map,c=tt(84311);for(let l of t){let{w:h,d:f,h:u,deg:d,id:p,name:g,lon:x,lat:m}=l,[b,v]=si(x,m),y=-d*En,M=Wh[p]?"pudong":p==="arena"||p==="china"?"expo":Math.round(b/1550)+"/"+Math.round(v/2200);o.has(M)||o.set(M,{b:new be,metal:new be,lights:new be,win:new be(!0),glass:new be,detail:new be});let{b:S,metal:T,lights:A,win:_,glass:w,detail:E}=o.get(M),R=gt(b,0,v,y),I=(z,W,K,J,he,fe,ve,q=0)=>S.box(R(z,W,K),J,he,fe,ve,y+q),L=(z,W,K,J,he,fe=32,ve=1,q=1,ee=2)=>S.ring(R,z,W,K,J,he,fe,q,ve,ee),D=(z,W=u-5,K)=>iM(a,l,i,h,f,W,R,y,z,K),U=(z,W,K,J,he)=>tM(_,R,z,W,J,K,he,100*c()),V=(z,W,K,J,he)=>A.box(R(0,K,0),z,J,W,he,y),O={root:a,b:S,metal:T,lights:A,win:_,glass:w,detail:E,at:R,a:y,item:l,label:lg};if(p==="china")sg(O),ag(O);else if(p==="arena")rg(O);else if(p==="equestrian"||p==="jinganSports"){let z=h*.5,W=f*.5;L(z,W,0,u*.42,6454153,42,.67,.78),L(z,W,u*.42,u*.706,11780555,42,.78,1),L(z,W,u*.706,u*.81,7831439,42,1,.996),L(z,W,u*.81,u*.99,14015453,42,1,.6),L(z,W,u*.99,u,Oa,42,.6,.32);for(let K=0;K<4;K++)A.ring(R,z,W,u*(.71+K*.026),u*(.72+K*.026),K%2?11993087:sM,42,1,1);for(let K=0;K<56;K++){let J=Ce*K/56;E.beam(R(z*.67*le(J),.45,W*.67*ie(J)),R(z*.79*le(J),u*.428,W*.79*ie(J)),1.1,1.15,13094861)}}else if(p==="expoHall"||p==="expoCenter"){I(0,4.5,0,h,9,f,vp),U(h*.971,f*.973,9,u-10,12703708),I(0,u-1.22,0,h,2.44,f,cg);for(let z=-h*.49;z<h*.5;z+=5.75)I(z,u*.57,0,.78,u*.795,f*.984,14408661),p==="expoHall"&&I(z,u+.45,0,2.67,1,f*.98,Oa);V(h,f,u-2.53,.24,16768943),D(p==="expoHall"?"上海世博展览馆":"世 博 中 心",u*.74,"#ffeee1")}else if(bp[p])bp[p](O);else if(["twinWest","twinEast"].includes(p))og(R,l,n,a,s);else if(p==="greenhouse"||p==="opera"){let z=p==="greenhouse",W=p==="opera",K=z?3:1;for(let J=0;J<K;J++){let he=h*.487/K,fe=f*(W?.45:.484),ve=u*(z?1-J*.085:1),q=gt(...R((J-(K-1)*.5)*h/K,0,0),y);S.ring(q,he,fe,0,ve*.28,z?6917764:eM,36),(z?w:T).ellipsoid(q,he,ve*.81,fe,ve*.28,z?5672357:13753311,36,10,0,pe*.5);for(let ye=0;ye<32;ye++){let Fe=ye*Ce/32;for(let Ae=0;Ae<6;Ae++){let Qe=Ae*pe/12,st=Qe+pe/12,N=it=>q((he+.15)*le(Fe)*le(it),ve*(.286+.815*ie(it)),(fe+.15)*ie(Fe)*le(it));E.beam(N(Qe),N(st),z?.3:1.3,z?.5:1.4,Oa)}}if(W)for(let ye=0;ye<48;ye++)I(0,ve*.46+ye*.55,0,he*2,1.05,fe*.73,Oa,ye*.036)}}else if(Wh[p])Wh[p](O);else if(gp[p])gp[p](O);else if(p==="psaStack")S.pipe(R(0,0,0),R(0,u,0),8,10855584,18,4.51),A.beam(R(0,85,6.95),R(0,160,4.97),1.43,1.31,16008997);else if(p==="museum"||p==="grandTheater")if(I(0,u*.35,0,h,u*.7,f,10984848),p==="museum")L(h*.38,f*.39,u*.69,u,13023641),L(h*.4,f*.41,u-.65,u,13351061);else for(let z=0;z<12;z++)I(0,u*.65+z*.92,0,h+2.4*z,1.1,f+.6*z,Oa);else if(p==="shanghaiRail")U(h,f,0,u,12370109),I(0,u,0,h+2,1.3,f+1,Oa),D("上  海  站",u-3.8,"#fa3b29");else if(hg.has(p)||l.buildingIndex===null&&u>150){U(h,f,0,u,p==="k11"?9611945:p==="huadian"?11717835:10860993),I(0,u+.38,0,h,1.11,f,vp),I(0,u+1.8,0,h*.67,3,f*.7,vp),V(h+.63,f+.63,u-.39,.88,nM);for(let W of[-1,1])for(let K of[-1,1])T.box(R(W*h*.5,u*.5,K*f*.5),1.31,u,1.21,cg,y),A.box(R(W*(h*.5+.71),u*.49,K*(f*.5+.52)),.51,u*.97,.49,16772036,y);if(p==="k11"){for(let W=-h*.5+3.7;W<h*.5;W+=3.91)I(W,u*.5,0,.52,u,f+1.2,13158082);I(0,u-7,0,h+1,14,f+1,7834004),D("K11",u-6,"#fffada")}p==="huadian"&&D("中国华电",u-4),p==="newBund31"&&D("前滩 31",u-5)}else["sanlin","taikoo","comac","sml","cinesi","hospital","pearlCreative","xinlu"].includes(p)&&D(g.replace("医疗",""),u*.76,p==="hospital"?"#ee2e23":"#f5e6d5")}for(let{b:l,metal:h,lights:f,win:u,glass:d,detail:p}of o.values())l.add(a,n.solid,{receive:!0,cast:!0,layer:In}),h.add(a,n.steel,{receive:!0,cast:!0,layer:In}),f.add(a,n.light,{layer:In}),u.add(a,n.building,{receive:!0,cast:!0,layer:In}),d.add(a,n.glass,{layer:In}),p.add(a,n.flat,{layer:Dt})}};async function pg(){let r=await Promise.all(["buildings","building-index","terrain","landmarks","horizon"].map(e=>Ta(e)));return{buildings:r[0],index:r[1],terrain:r[2],landmarks:r[3],horizon:r[4]}}var rM=[14538952,14803422,11712430,14009267,14208200,13227226,12499900,15721427],aM=[11843511,9678273,12700881,9742010,12175319,9217456,12500937,10270653],oM=[10308917,9849661,11294785,9323318,9527892,4607580];function cM(r,e,t,i,n,s,a,o,c,l){let[h,f,u,d,p,g,x,m,b,v]=r,[y,M]=si(h,f),S=-g*En,T=gt(y,0,M,S),A=B(e[1])<185,_=u>48,w=x==="res"||x==="school"||x==="historic"||x==="public"&&u<25,E=100*l(),R=wt(l,w?rM:aM),I=u>8?H(2,Te(u/(w?3:3.7))):1,L=[];if(m&&m.length>=6)for(let z=0;z<m.length;z+=2)L.push([y+m[z],-.47,M-m[z+1]]);else L=[T(-d/2,-.47,p/2),T(d/2,-.47,p/2),T(d/2,-.47,-p/2),T(-d/2,-.47,-p/2)];let D=ot(w?9013382:8423569,.65+l()*.41),U=A&&u>7.2&&(x==="retail"||l()<.604)?3.92:0,V=A&&_&&l()<.21;for(let z=0;z<L.length;z++){let W=L[z],K=L[(z+1)%L.length],J=Et(K[0]-W[0],K[2]-W[2]),he=ot(R,.83+l()*.29);if(J<1.98||u<4.4?t.face(W,K,Me(K,u+.45),Me(W,u+.45),he):yp(i,W,K,u+.47-U,U,he,w?0:1,E+z*3.71),U&&t.face(W,K,Me(K,U),Me(W,U),5200225),A&&u>12){if(V){let fe=te(8,Ne(J/(w?9:6)));for(let ve=0;ve<fe;ve++){let q=Yt(W,K,ve/fe);n.beam(Me(q,U),Me(q,u+.35),.58,.67,ot(R,.82+l()*.57),0)}}if(J>3.5){let fe=Me(W,u+.36),ve=Me(K,u+.36);if(n.beam(fe,ve,.76,.65,12961471,0),_&&!w&&l()<.41&&s.beam(Me(fe,-.61),Me(ve,-.61),.84,.31,wt(l,[16758123,14203290,6995443]),0),w&&J>8&&u>27&&l()<.47)for(let q=0;q<I;q+=3)n.beam(Me(W,U+(u-U)*(q+1)/I),Me(K,U+(u-U)*(q+1)/I),.86,.36,12168611,0)}}}let O=!m&&u<32&&w&&p<37&&l()<.71;if(A&&c.register({vertices:L,h:u,base:U,tintColor:R,idx:e,apt:w,seed:E,w:d,d:p,at:T,a:S,x:y,z:M,roofed:O,type:x,outline:m}),O){let z=wt(l,oM),W=L.map(q=>Me(q,u+.44)),K=T(-d*.36,u+te(p*.23,4.1),0),J=T(d*.36,u+te(p*.23,4.1),0),he=l()>.24?wt(l,[16768202,16626578,16773091,15131107]):8892892,fe=d*.38,ve=p*.231;if(a.face(W[0],W[1],J,K,he,[0,0,fe,0,fe*.86,ve,fe*.14,ve]),a.face(W[2],W[3],K,J,he,[0,0,fe,0,fe*.86,ve,fe*.14,ve]),a.face(W[3],W[0],K,null,he,[0,0,p*.38,0,p*.19,ve]),a.face(W[1],W[2],J,null,he,[0,0,p*.38,0,p*.19,ve]),A){n.beam(K,J,.319,.226,z);for(let q=0;q<4;q++)n.beam(W[q],q===1||q===2?J:K,.178,.135,z)}}else o.polygon(L.map(z=>[z[0],z[2]]),u,D),F1(t,n,{at:T,vertices:L,h:u,w:d,d:p,a:S,seed:E,outline:m,near:A,tall:_,apt:w});if(u>90){let z=T(0,u,0);t.pipe(z,Me(z,6),.27,7305343,5,.18),s.box(Me(z,6.24),.72,.79,.73,16726067)}}var ug=500,_p=class{constructor(e,t,i,n){this.m=n,this.scene=e,this.data=i,this.facades=new Eh(e,n,t),this.houses=Array.from({length:59},()=>[]);let s=fg(i.landmarks);i.buildings.forEach((a,o)=>{s.has(o)||this.houses[Ne(i.index[o][0]/ug)].push(o)}),this.groups=new Map,this.queue=[],this.key=-1}chunk(e){let t=new ht,i=new be,n=new be(!0),s=new be,a=new be,o=new be,c=new be,l=tt(e*97+351);for(let h of this.houses[e])cM(this.data.buildings[h],this.data.index[h],i,n,s,a,o,c,this.facades,l);c.add(t,this.m.terrace,{receive:!0,layer:qs}),o.add(t,this.m.roof,{receive:!0,layer:qs}),i.add(t,this.m.solid,{receive:!0,layer:qs}),n.add(t,this.m.building,{cast:!0,receive:!0,layer:qs}),s.add(t,this.m.flat,{layer:Dt}),a.add(t,this.m.light),t.name="neighbourhood:"+e,this.groups.set(e,t),this.scene.add(t)}move(e,t=!1,i=!1){let n=Ne(e/ug),s=i?3:5;if(this.key!==n||t){this.key=n;for(let[o,c]of this.groups)B(o-n)>s+1&&(Vs(c),this.groups.delete(o));let a=[];for(let o=0;o<=s;o++)for(let c of o===0?[n]:[n+o,n-o])this.houses[c]&&!this.groups.has(c)&&a.push(c);this.queue=a}if(this.queue.length)do this.chunk(this.queue.shift());while(this.queue.length&&(t||B(this.queue[0]-n)<=1));this.facades.move(e,i,t)}};function dg(r,e,t,i,n,s,a=s()*pe){let o=[[.002,.285],[.286,.45],[.452,.731],[.737,.997]],[c,l]=wt(s,o),h=(l-c)*1.34*n,f=ot(14282189,.63+s()*.65);for(let u=0;u<2;u++){let d=a+u*pe/2,p=le(d)*h,g=ie(d)*h;r.face([e-p,t,i-g],[e+p,t,i+g],[e+p,t+n,i+g],[e-p,t+n,i-g],f,[c,.038,l,.038,l,.999,c,.999])}}function lM(r){let e=new Map,t=(i,n)=>i*2048+n;for(let i=0;i<r.points.length;i+=2){let n=r.points[i],s=Ne(n.x/115),a=Ne(n.z/115);for(let o=-1;o<=1;o++)for(let c=-1;c<=1;c++){let l=t(s+o,a+c);e.has(l)||e.set(l,[]),e.get(l).push(i)}}return(i,n)=>{let s=e.get(t(Ne(i/115),Ne(n/115)))||[],a=1/0,o=null;for(let c of s){let l=r.points[c],h=(l.x-i)**2+(l.z-n)**2;h<a&&(o=c,a=h)}return o===null?null:{dist:Kn(a),s:o*r.ds,y:r.points[o].y}}}function hM(r,e,t,i,n){let s=r.b,a=r.trim,{n:o,pts:c,width:l,dir:h}=e,f=qi(c);i.add(f,l,h,!0);let u=n.set(f,l,h,!0);for(let d=0;d<o;d++){let p=c[d],g=c[d+1],x=l*.5,m=me(.095,1,p.taper??1),b=me(.095,1,g.taper??1);if(Et(p.x-g.x,p.z-g.z)<.01)continue;let v=(M,S)=>oe(p,M*m,S),y=(M,S)=>oe(g,M*b,S);fp(u,p,g,r.paving,v,y),s.face(v(-x,-1.57),v(x,-1.57),y(x,-1.57),y(-x,-1.57),10397351);for(let M of[1,-1]){let S=x*M;s.face(v(S,m*.81),v(S,-1.57),y(S,-1.57),y(S,b*.81),11186354),!(m<.75||b<.75)&&(a.beam(v(S,.87),y(S,.87),.18,.18,3764120,0),a.beam(v(S,.35),y(S,.35),.165,.711,11844284,0))}if(d%5===0&&p.y>3.85){let M=t(p.x,p.z);(!M||M.dist>24+l*.5)&&(s.box(v(0,-p.y*.5-1.12),2.15,p.y-1.1,2.21,10002080,p.a),s.box(v(0,-2.04),l*.8,1.09,2.56,10857643,p.a))}}}var jh=class{constructor(e,t,i,n){this.landmarks=i.landmarks,this.scene=e,this.m=n,this.road=t,this.layers=new Fh(e,n),this.horizon=new Oh(e,i.horizon,n),this.skyline=new _p(e,t,i,n);let s=lM(t);this.custom=new Xh(e,i.landmarks,t,n,s);let a=i.terrain,o=new be,c=new be,l=new be,h=7370092;for(let m=-15500;m<14500;m+=650)for(let b=-23500;b<13200;b+=650)o.face([m,-.52,b+650],[m+650,-.52,b+650],[m+650,-.52,b],[m,-.52,b],h);let f=m=>m.map(b=>si(...b));for(let m of a.water)c.polygon(f(m),-.072,6849945);for(let[m,b,v]of[[a.parks,-.17,4747332],[a.plazas,-.139,10131597],[a.pitches,-.127,3899478]])for(let y of m)l.polygon(f(y),b,v);o.add(e,n.earth,{layer:Zt,receive:!0}),c.add(e,n.water,{layer:Zt}),l.add(e,n.grass,{layer:Zt,receive:!0}),this.sectors=[];let u=Array.from({length:48},()=>({paving:new be(!0),street:new be,quay:new be,light:new be,tree:new be,b:new Ko,trim:new Ko})),d=m=>u[Y(Ne((9200-m)/600),0,u.length-1)];this.local=new Ph(t,s),this.tracks=[];let p=new Lh(a);for(let[m,b]of[[a.streets,!1],[a.rail,!0]])for(let[v,y,M,S,T]of m){if(y.length<2||b&&v>4&&(M==="上海地铁1号线"||M==="上海地铁8号线"))continue;let A=b?3.17:v,_=b?v:S,w=f(y).map(([I,L])=>({x:I,y:_,z:L})),E=qi(w),R=b?null:p.set(E,A,T);b||(this.local.add(E,A,T,!1),q1(E,R,d,s)),b&&E.len>180&&v>4&&this.tracks.push(E);for(let I=0;I<w.length-1;I++){let L=w[I],D=w[I+1],U=d(L.z),V=(W,K=0)=>oe(L,W,K),O=(W,K=0)=>oe(D,W,K),z=A*.5;if(b?U.street.face(V(-z),V(z),O(z),O(-z),6185568):fp(R,L,D,U.paving,V,O),b)for(let W of[-1,1])U.b.beam(V(W*.72,.06),O(W*.72,.06),.15,.18,9145223,0);if(_>2.65){U.b.beam(V(0,-.58),O(0,-.58),A+.23,1.1,9541788,0);for(let W=0;W<D.u-L.u;W+=28){let K=me(L.x,D.x,W/(D.u-L.u)),J=me(L.z,D.z,W/(D.u-L.u)),he=s(K,J);(!he||he.dist>19||_<he.y-6)&&U.b.box([K,_*.5-.63,J],1.24,_-.97,1.31,9081235)}}}}let g=tt(247);for(let m=0;m<Ai;m+=4+g()*6)if(!(B(m-pt)<253||B(m-15366)<29||B(m-27130)<57||B(m-5885)<36))for(let b of[1,-1]){let v=t.width(m,b),y=t.frame(m,b),M=m>6790&&m<8750&&b<0?6:m<6770||m>18500?2:1;if(!(g()<.28))for(let S=0;S<M;S++){let[T,A,_]=oe(y,v+t.aux(m,b)+6+g()*11+S*(8+g()*12),-y.y-.3),w=6+g()*9.45;dg(d(_).tree,T,A,_,w,g)}}for(let m of a.parks){let b=f(m),v=b[0];for(let y=1;y<b.length;y++){let M=b[y-1],S=b[y],T=te(24,Ne(Et(M[0]-S[0],M[1]-S[1])/11));for(let A=0;A<T;A++){let _=me(M[0],S[0],A/T)+g()*3,w=me(M[1],S[1],A/T)+g()*3,E=s(_,w);(!E||E.dist>22)&&dg(d(w).tree,_,-.15,w,5+g()*10,g)}}}K1(a,d);let x=G1(a,t,s);for(let m of x)hM(d(m.pts[0].z),m,s,this.local,p);this.rail=new Dh(e,n,t,i,d);for(let[m,b]of u.entries()){let v=new ht;b.quay.add(v,n.pavers,{layer:Zt,receive:!0}),b.light.add(v,n.light,{layer:Dt}),b.street.add(v,n.flat,{layer:Zt,receive:!0}),b.paving.add(v,n.street,{layer:Zt,receive:!0,name:"Ground avenues"});let y=b.b.finish(v,n.flat,{cast:!0,receive:!0,layer:Wo,name:"Road structures"});b.tree.add(v,n.tree,{layer:Dt,receive:!0});let M=b.trim.finish(v,n.flat,{layer:Dt,name:"Street furniture"});e.add(v),this.sectors.push({root:v,b:y,trim:M,z:9200-600*m-300})}this.plants=new Bh(e,n,t,i),this.wood=new Uh(e,n)}move(e,t,i,n,s=null){i=i||this.lightweight;let a=this.road.line(e);for(let o of this.sectors){let c=B(a.z-o.z),l=i?1030:1840;o.root.visible=c<l,o.b.show(o.root.visible,c<l+375),o.trim.show(c<(i?650:935),c<l+155)}this.wood.move(a,i,s),this.layers.move(a,i,t,e),this.plants.move(e,i,t),this.horizon.move(a,i,s),this.skyline.move(e,t,i),this.rail.move(e,n)}};var fM={芦恒路:"Luheng Rd",上浦路:"Shangpu Rd",杨思路:"Yangsi Rd",耀华路:"Yaohua Rd",耀龙路:"Yaolong Rd",徐家汇路:"Xujiahui Rd",淮海中路:"Huaihai Rd (M)",延安高架路:"Yan’an Elevated Rd",北京西路:"Beijing Rd (W)",天目中路:"Tianmu Rd (M)",永兴路:"Yongxing Rd",新闸路:"Xinzha Rd",中兴路:"Zhongxing Rd",延长路:"Yanchang Rd",江场路:"Jiangchang Rd",临汾路:"Linfen Rd",共江路:"Gongjiang Rd",联谊路:"Lianyi Rd",呼玛路:"Huma Rd",广中路:"Guangzhong Rd",威海路:"Weihai Rd",中环路:"Middle Ring Rd",外环高速:"S20 Outer Ring",内环高架路:"Inner Ring Rd",卢浦大桥:"Lupu Bridge",蕰川公路:"Wenchuan Hwy",南北高架路:"N-S Elevated Rd",浦星公路:"Puxing Hwy"};function Pr(r,e,t,i,n,s=900,a=600){r.font=a+" "+n+'px Arial,"PingFang SC","Microsoft YaHei",sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(e,t,i,s)}function mg(r,e,t,i=0){r.save(),r.translate(e,t),r.rotate(i),r.beginPath(),r.moveTo(0,-52),r.lineTo(41,-8),r.lineTo(41,10),r.lineTo(9,-15),r.lineTo(9,55),r.lineTo(-9,55),r.lineTo(-9,-15),r.lineTo(-41,10),r.lineTo(-41,-8),r.closePath(),r.fill(),r.restore()}function gg(r,e,t,i,n){return ci(r,384,(s,a,o)=>{let c=s.createLinearGradient(0,0,0,o);c.addColorStop(0,"#008865"),c.addColorStop(1,"#00654e"),s.fillStyle=c,s.fillRect(0,0,a,o),s.strokeStyle="#fff",s.lineWidth=9,s.beginPath(),s.roundRect(9,9,a-18,o-18,23),s.stroke(),s.fillStyle="#f4fffe";let l=e.split(/[ （]/)[0],h=fM[l]||"Exit";if(i)s.fillStyle="#f0fcf7",s.fillRect(10,10,195,75),s.fillStyle="#00654e",Pr(s,"出口",107,50,55),s.fillStyle="#f5fff6",Pr(s,t,507,54,55),Pr(s,l,352,192,114,a-85,650),Pr(s,h,300,308,51,a-190),mg(s,a-86,306,pe*.25);else{Pr(s,e,a*.5,95,122,a-62),Pr(s,h,a*.5,189,52,a-50);for(let f=0;f<n;f++)mg(s,a*(f+.5)/n,301,pe)}})}function xg(r,e,t,i,n,s,a=!1){let o=new mt({map:e,transparent:a,alphaTest:a?.21:0,fog:!0}),c=new Je(new Tt(i,n),o);c.position.set(...t),c.rotation.y=-s,c.userData.ownMat=!0,c.layers.set(Dt),r.add(c)}function uM(r,e){return e>0?r<8500?"卢浦大桥":r<17700?"南北高架路":r<26700?"外环高速":"蕰川公路":r>17600?"内环高架路":r>9770?"卢浦大桥":r>2910?"外环高速":"浦星公路"}function bg(r,e,t,i,n,s,a){let o=t.frame(r,e),c=t.width(r,e)+t.aux(r,e),l=5.99,h=(b,v=0,y=0)=>oe(o,b,v,y),f=10202037;for(let b of[-.25,c+.72])i.pipe(h(b,0),h(b,l+1.81),.145,f,8),i.pipe(h(b,.1),h(b,1.32),.21,6517633,8);for(let b of[0,1])i.pipe(h(-.25,l+.17+b*1.31),h(c+.72,l+.17+b*1.31),.097,f,6);for(let b=0;b<c;b+=1.37)i.beam(h(b,l+.17),h(b+1.37,l+1.47),.074,.095,f);let u=t.lanes(r,e),d=c*(u>2?.6:.51),p=d*.5,g=(c+d)*.5+.48,x=gg(1024,uM(r,e),"",!1,H(1,u-1)),m=gg(704,s.name,Te(a)+" m",!0,1);for(let[b,v,y]of[[p,d-.09,x],[g,c-d+.54,m]]){i.box(h(b,l+.85,-.128),v,2.44,.115,8161422,o.a),xg(n,y,h(b,l+.85,-.195),v,2.42,o.a);for(let M of[-1,1])i.box(h(b+v*.31*M,l+.85,-.03),.075,2.22,.08,12634054,o.a)}}function vg(r,e,t,i,n){let s=t.frame(r,e),a=t.width(r,e)+t.aux(r,e)+.556,o=ci(256,256,(c,l,h)=>{for(let[f,u]of[[126,"#ffffff"],[121,"#d52323"],[101,"#fcfdfb"]])c.fillStyle=u,c.beginPath(),c.arc(128,128,f,0,pe*2),c.fill();c.fillStyle="#0c1319",Pr(c,String(Di(r)),128,138,128,178,800)});i.pipe(oe(s,a,.46),oe(s,a,3.53),.059,9346209,10);for(let c of[1.127,1.323])i.box(oe(s,a-.091,c),.253,.039,.109,8358028,s.a);for(let c of[3.01,3.37])i.box(oe(s,a,c,-.068),.92,.052,.041,10068130,s.a);xg(n,o,oe(s,a,3.2,-.102),1.19,1.19,s.a,!0),i.pipe(oe(s,a,3.2,-.088),oe(s,a,3.2,-.063),.588,8423559,30,.588,3)}function yg(r,e,t,i){let n=(a,o)=>oe(e,t+a,.028,o);r.face(n(-.105,0),n(.105,0),n(.105,3.16),n(-.105,3.16),14606297),r.tri(n(-.355,2.8),n(.355,2.8),n(0,5.25),14606297),i&&(r.face(n(0,1.6),n(.06,1.08),n(.75,2.38),n(.75,2.87),14606297),r.tri(n(.47,2.77),n(.81,2.18),n(1.11,3.84),14606297))}function _g(r){let e=[];for(let t of[1,-1]){let i=-1e4;for(let n of r.forDir(t)){if(n.entry===1)continue;let s=n.s-t*300;B(s-pt)<395&&(s=pt-t*419),!((s-i)*t<220&&B(i)<9999||s<45||s>29014)&&(e.push({kind:"exit",s,dir:t,r:n,dist:Te(B(n.s-s)/50)*50}),i=s)}for(let n=t===1?70:28986;n>0&&n<29060;n+=t*905){let s=Te(n);B(s-pt)<360||B(s-10544)<190||e.push({kind:"speed",s,dir:t})}for(let n of[10544+t*3,pt-t*540])e.push({kind:"speed",s:n,dir:t})}return e}var ec=11449527,wg=3175061;var Yh=240;function Sg(r,e,t,i,n=!1){let s=te(i*.195,2.8),a=e.y,o=(l,h,f=0)=>oe(e,t+l,-a+h,f);if(a<2.25)return;let c=n?[-1,1]:[0];for(let l of c){let h=l*H(1,i*.31);r.box(o(h,(a-2.25)*.5),s,a-2.25,2.1,9607065,e.a),r.beam(o(h,a-3.9),o(h,a-2),2.3,2.15,ec,3,1.52)}r.box(o(0,a-1.97),i*.87,1.18,2.56,11383213,e.a)}function Mg(r,e,t,i,n,s,a,o,c,l,h,f){let u=(y,M)=>oe(n,a+y*h,M),d=(y,M)=>oe(s,o+y*h,M),g=c*.2,x=l*.2,m=[[-.13,-.26],[-.13,.124],[-.071,.235],[.03,.7],[.036,.797],[.066,.83],[.355,.83],[.37,.805],[.37,-.45]],b=[12303541,13027785,14804456,14936299,16054264,15002606,12896714,12238525];for(let y=1;y<m.length;y++){let[M,S]=m[y-1],[T,A]=m[y],_=y===6?.85:S,w=y===6?1.1:A;e.face(u(M,S),d(M,S),d(T,A),u(T,A),b[y-1],[g,_,x,_,x,w,g,w])}let v=f?9281448:h===-1?5864593:6588575;Gt(t,u(.183,1.004),d(.183,1.004),.068,v,8),c%5===0&&(i.place("hold",n,a+.183*h,.83),l-c>4&&i.place("hold",n,a+.183*h,.83,1,(l-c)*.5*(n.c*(n.z-s.z)+n.h*(s.x-n.x)>0?1:-1)),c%10===0&&i.place("marker",n,a-.044*h,.516,-h),c%20===0&&h===1&&i.place("drain",n,a-.222,.009,-h)),r.face(u(.184,.953),u(.184,1.034),d(.184,1.034),d(.184,.953),v)}function dM(r,e,t,i,n,s,a,o,c){let l=Cn(o,c);if(!(l||o>1120&&o<1650||o>2780&&o<3390||o>4610&&o<5100||o>5760&&o<6600||o>10850&&o<11130||o>11860&&o<12200||o>16400&&o<16730||o>19220&&o<19440||o>22340&&o<22580))return;let f=(p,g)=>oe(i,s+.64+p,g),u=(p,g)=>oe(n,a+.64+p,g),d=l?5.44:2.82;r.beam(f(0,.72),f(0,d),.119,.139,8688280);for(let p of[1.5,d])r.beam(f(0,p),u(0,p),.096,.125,10925753,0);if(t.face(f(0,1),u(0,1),u(0,d),f(0,d),9284529),r.face(f(-.02,1),u(-.02,1),u(-.02,1.67),f(-.02,1.67),10266788),l){let p=oe(i,-.29,5.53),g=oe(n,-.29,5.53);r.beam(oe(i,-.29,.79),p,.125,.152,ec),r.beam(p,f(0,d),.22,.27,10398637);let x=oe(i,s*.5,6.45),m=oe(n,a*.5,6.45);for(let[b,v]of[[p,g],[f(0,d),u(0,d)]])r.beam(b,x,.16,.22,8293784),r.face(b,v,m,x,14541790);r.beam(x,m,.16,.17,ec,0),e.beam(f(-2.6,5.7),u(-2.6,5.7),.08,.105,16774340,0)}}function pM(r,e,t,i,n,s){let a=i.frame(n,s);if(Cn(n,s))return;if(B(n-pt)<371){let c=12.124+i.aux(n,s);r.place("bridge",a,c,.17,-1),t.push(oe(a,c-3.004,7.21)),e.box(oe(a,c,.057),.53,.31,.65,8949137,a.a);return}let o=a.g<.92&&!Cn(n,-s);if(!o||s===1){let c=o?-a.g:-.379;e.box(oe(a,c,.764),o?H(.495,2*a.g-.44):.466,.648,.524,9738906,a.a),r.place(o?"center":"one",a,c,1.076,1);for(let l of o?[-1,1]:[1])t.push(oe(a,c+3.004*l,o?9.605:9.315))}if(n%64===0&&!i.mouth(n,s,6)&&i.aux(n,s)<.02&&i.width(n,s)>12){let c=i.width(n,s)+.442;e.box(oe(a,c,.957),.357,.33,.545,9804700,a.a),r.place("one",a,c,1.098,-1),t.push(oe(a,c-3.004,9.348))}}function Tg(r,e,t,i,n,s=1.27){let a=(c,l)=>oe(e,c,l),o=(c,l)=>oe(t,c,l);r.face(a(-.25,.001),o(-.25,.001),o(.3,-.53),a(.3,-.53),12040115),r.face(a(i+.55,-.13),o(n+.55,-.13),o(n-.14,-.67),a(i-.14,-.67),10199975),r.face(a(.3,-.53),o(.3,-.53),o(n-.14,-.67),a(i-.14,-.67),9082008),r.face(a(.35,-.56),o(.35,-.56),o(.89,-s),a(.89,-s),7963529),r.face(a(i-.5,-.52),o(n-.5,-.52),o(n-1.09,-s),a(i-1.09,-s),8359060),r.face(a(.89,-s),o(.89,-s),o(n-1.09,-s),a(i-1.09,-s),8291721)}function Kh(r,e,t,i,n,s,a,o,c,l,h,f=16777215){let u=s+o+.51,d=a+c+.51;r.face(oe(e,-.37),oe(e,u),oe(t,d),oe(t,-.37),f,[-.37,i,u,i,d,n,-.37,n],[s,o,l,s,o,l,a,c,h,a,c,h],[0,1,0])}function mM(r,e,t,i,n,s,a){let o=Math.ceil(r.len/5);for(let c=0;c<o;c++){let l=c/o*r.len,h=(c+1)/o*r.len,f=3.5+re(60,160,l)*(r.lanes-1)*3.5,u=3.5+re(60,160,h)*(r.lanes-1)*3.5,d=r.path.sample(l,-r.entry),p=r.path.sample(h,-r.entry),g=Aa(d,-f*.5),x=Aa(p,-u*.5);if(r.entry<0?Kh(e,g,x,l,h,f,u,0,0,-1,-1,15461613):Kh(e,x,g,h,l,u,f,0,0,-1,-1,15461613),Tg(t,g,x,f,u,1.06),t.beam(oe(g,f+.34,.23),oe(x,u+.34,.23),.36,1.18,ec,0),n.beam(oe(g,f+.34,.93),oe(x,u+.34,.93),.135,.115,wg,0),l>32&&(t.beam(oe(g,-.32,.25),oe(x,-.32,.25),.35,1.14,ec,0),n.beam(oe(g,-.32,.93),oe(x,-.32,.93),.135,.115,wg,0)),c>4&&c%6===0&&d.y>3){let m=a.nearest(d.x,d.z,r.s-r.dir*r.entry*l);(d.y<m.y-4||B(m.offset)>m.g+a.width(m.s,m.offset>0?1:-1)+f*.6+4.4)&&Sg(t,g,f*.5,f+.66)}c%4===0&&c<10&&s.box(oe(g,f+.155,.561),.08,.139,.18,16756299,g.a)}}var $h=class{constructor(e,t,i){Object.assign(this,{scene:e,road:t,mat:i}),this.hardware=new wh(i),this.signs=_g(t),this.segments=new Map,this.center=-1e3,this.drawDist=930,this.queue=[],this.glows=[]}create(e){let t=e*Yh,i=t+Yh,n=this.road,s=this.mat,a=new ht;a.name="viaduct:"+e,a.userData.lights=[];let o=new be(!0),c=new be,l=new be,h=new be,f=new be,u=new be,d=new be,p=this.hardware.batch(a);for(let g of[1,-1]){let x=[t,i];for(let m=t+5;m<i;m+=5)x.push(m);for(let m of n.forDir(g))m.s>t&&m.s<i&&x.push(m.s);x.sort((m,b)=>m-b);for(let m=0;m<x.length-1;m++){let b=x[m],v=x[m+1],y=(b+v)*.5;if(v-b<.01)continue;let M=n.frame(b,g),S=n.frame(v,g),T=n.width(b,g),A=n.width(v,g),_=n.aux(b+.001,g),w=n.aux(v-.001,g),E=B(y-pt)<375;g>0?Kh(o,M,S,b,v,T,A,_,w,+Cn(b,g),+Cn(v,g)):Kh(o,S,M,v,b,A,T,w,_,+Cn(v,g),+Cn(b,g));let R=T+_,I=A+w;E||Tg(c,M,S,R,I,b>20100?1.64:1.32);let L=n.mouth(y,g);if(Mg(c,l,h,p,M,S,-.18,-.18,b,v,-1,E),L||(Mg(c,l,h,p,M,S,R+.25,I+.25,b,v,1,E),!E&&_<.03&&dM(c,h,f,M,S,T,A,b,g)),!E&&b%35===0&&M.y>2.65&&Sg(c,M,T*.55,T+.52,T>12),b%10===0&&b>0&&b<Ai&&n.forDir(g).find(U=>U.entry===-1&&(U.s-b)*g>80&&(U.s-b)*g<170)&&b%40===0){let U=n.lanes(b,g);for(let V=0;V<U;V++)yg(d,M,V*Hs+Hs*.5,V===U-1)}}for(let m=Math.ceil(t/32)*32;m<i;m+=32)pM(p,c,a.userData.lights,n,m,g)}p.finish();for(let g of this.signs)g.s<t||g.s>=i||(g.kind==="speed"?vg(g.s,g.dir,n,c,a):Cn(g.s,g.dir)||bg(g.s,g.dir,n,c,a,g.r,g.dist));for(let g of n.ramps)g.s>=t&&g.s<i&&mM(g,o,c,l,h,u,n);o.add(a,s.road,{layer:Zt,receive:!0,name:"pavement"}),c.add(a,s.flat,{receive:!0,cast:!0}),l.add(a,s.cement,{receive:!0,cast:!0}),h.add(a,s.steel,{receive:!0,layer:Dt}),d.add(a,s.flat,{receive:!0,layer:Zt}),f.add(a,s.glass,{layer:Dt}),u.add(a,s.light),this.scene.add(a),this.segments.set(e,a)}move(e,t=!1){let i=Ne(e/Yh),n=Math.ceil(this.drawDist/Yh);if(i!==this.center||t){this.center=i;for(let[a,o]of this.segments)B(a-i)>n+1&&(Vs(o),this.segments.delete(a));let s=[];for(let a=0;a<=n;a++)for(let o of a===0?[i]:[i+a,i-a])o>=-1&&o<=122&&!this.segments.has(o)&&s.push(o);this.queue=s}for(let[s,a]of this.segments){let o=B(s-i)<=1;if(a.userData.fine!==o){a.userData.fine=o;for(let c of a.children)c.userData.fine&&(c.visible=o)}}if(this.queue.length){do this.create(this.queue.shift());while(this.queue.length&&(t||B(this.queue[0]-i)<=1));this.glows=Array.from(this.segments.values()).flatMap(s=>s.userData.lights)}}};var tc=14804711,ic=13622242,Ba=7638941,wp=12241101;var Jh=class{constructor(e,t,i){let n=this.root=new ht;n.name="卢浦大桥";let s=new be,a=new be,o=new be,c=new be,l=new be,h=new be,f=x=>t.line(pt+x,1),u=(x,m,b)=>oe(f(x),m,b),d=(x,m,b=0,v=0)=>{let y=x/275,M=100*(1-y*y),S=(26.45-M*.2)*m,T=3.25+M-f(x).y;return u(x,S+m*b,T+v)};for(let x of[-1,1]){let m=function(b){let v=1.5+1.5*(b/275)**2;return[[-2.5,v+1.5],[2.5,v+1.5],[2.5,1.5-v],[1.44,-1.5-v],[-1.44,-1.5-v],[-2.5,1.5-v]].map(([y,M])=>d(b,x,y-.2*M,M))};for(let b=-110;b<110;b++){let v=b*2.5,y=v+2.5,M=m(v),S=m(y);for(let T=0;T<M.length;T++){let A=(T+1)%M.length;o.face(M[T],M[A],S[A],S[T],T===3?12832725:T===0?15987956:tc)}for(let T of[1,5])l.beam(Me(M[T],.023),Me(S[T],.023),.105,.085,T===5?16764578:16770238,0);if(B(v)<191)for(let T of[.86,-.86]){let A=Yt(M[0],M[1],.5+T*.21),_=Yt(S[0],S[1],.5+T*.21);h.beam(A,Me(A,1.03),.048,.08,Ba),h.beam(Me(A,1.03),Me(_,1.03),.061,.074,8887979,0)}}for(let b=0;b<28;b++){let v=-182.25+13.5*b;for(let y of[-.37,.37]){let M=v+y,S=d(M,x,0,-2.4),T=u(M,16.97*x,-.81);c.pipe(T,S,.096,8361633,6),c.pipe(T,Yt(T,S,te(.6,2.8/H(1,S[1]-T[1]))),.226,ic,8),o.box(u(M,16.97*x,-.24),1.48,.82,1.47,11846605,f(M).a)}}for(let b=-75;b<75;b++){let v=b*5,y=v+5,M=t.aux(v+pt,x),S=t.aux(y+pt,x),T=(_,w)=>u(v,(_+(_>11?M:0))*x,w),A=(_,w)=>u(y,(_+(_>11?S:0))*x,w);s.face(T(0,-.19),A(0,-.19),A(19.6,-.19),T(19.6,-.19),8818065),s.face(T(19.65,-.1),A(19.65,-.1),A(18.25,-2.79),T(18.25,-2.79),ic),s.face(T(0,-2.81),A(0,-2.81),A(18.25,-2.81),T(18.25,-2.81),wp),s.face(T(12.02,.17),A(12.02,.17),A(14.3,.17),T(14.3,.17),10131601);for(let _ of[12.32,14.22])c.beam(T(_,.1),T(_,1.42),.075,.113,Ba),c.beam(T(_,1.43),A(_,1.43),.095,.098,Ba,0),h.beam(T(_,.96),A(_,.96),.06,.045,Ba,0);l.beam(T(19.54,-.74),A(19.54,-.74),.125,.16,16767684,0),b%3===0&&h.beam(T(0,-2.93),T(18.55,-2.93),.83,.46,wp)}for(let b of[-1,1]){let v=b*274.5,y=u(v,x*26.4,-f(v).y+3.4);s.box(Me(y,-2.4),19,7.8,18.5,8951203,f(v).a),s.box(Me(y,.52),9.6,4.4,11,ic,f(v).a),s.beam(y,u(b*313,x*16,-1.29),5.71,5.1,tc),s.beam(y,u(b*272,x*15,-1),4.57,4.4,ic),s.beam(u(b*279,x*25,9-f(v).y),u(b*358,x*(16+t.aux(pt+b*358,x)),-1.5),4.61,4.63,tc),s.beam(u(b*359,x*(16+t.aux(pt+b*359,x)),-1.55),u(b*359,x*(16+t.aux(pt+b*359,x)),.2-f(b*359).y),4.3,5.65,12304574);let M=u(b*365,x*(16.8+t.aux(pt+b*365,x)),-f(b*365).y),S=f(b*365).a,T=f(b*365).y+12.1;s.box(Me(M,T*.5),6.72,T,6.25,13485749,S),s.box(Me(M,T+.36),6.92,.78,6.48,15066329,S);for(let A of[-1,1]){let _=gt(...M,S);a.box(_(0,T*.5,A*3.14),2.25,T-.8,.095,4544873,S),c.box(_(A*3.39,T*.5,0),.19,T,1.32,9081740,S),l.box(_(A*2.938,T*.5,A*3.193),.13,T-.62,.11,16772040,S)}}}for(let x=-13;x<=13;x++){let m=x*13.5,b=B(x)===13?4.1:2.1,v=B(x)===13?4.3:2.94+1.164*(x/13)**2,y=d(m,-1,0,.6),M=d(m,1,0,.6);o.beam(y,M,b,v,tc),x%2===0&&l.beam(Me(y,-v/2-.092),Me(M,-v/2-.092),.22,.18,16765350,0);for(let S of[-1,1])h.beam(d(m,S,-1.5,-1.67),d(m,S,-4.43,-.41),b*.94,.54,ic)}let p=f(0),g=gt(p.x,0,p.z,p.a);s.box(g(0,107.45,0),16.83,.55,12.76,tc,p.a),c.box(g(0,107.75,0),16.49,.14,12.61,8687768,p.a);for(let x of[-1,1]){for(let m of[-5.71,5.71])s.box(g(m,106.65,x*4.74),1.55,1.43,1.69,10989752,p.a),h.beam(g(m,106.15,x*3.93),g(m*.55,107.27,x*3.93),.27,.32,Ba);s.box(g(x*5.71,106.78,0),.69,1.16,12.52,wp,p.a),s.box(g(0,107.03,x*4.95),14.61,.38,.74,10925758,p.a);for(let m of[0,1]){let b=m?9:12,v=(y,M)=>m?g(x*8.33,M,y*6.27):g(y*8.31,M,x*6.29);for(let y=0;y<=b;y++)h.beam(v(y*2/b-1,107.74),v(y*2/b-1,109.16),.087,.073,Ba);for(let y of[108.16,108.6,109.16])h.beam(v(-1,y),v(1,y),.088,.086,8951192);l.beam(v(-1,107.77),v(1,107.77),.15,.16,16766380)}}s.add(n,i.solid,{cast:!0,receive:!0}),o.add(n,i.flat,{cast:!0,receive:!0}),c.add(n,i.steel,{cast:!0}),h.add(n,i.flat,{layer:Dt}),a.add(n,i.steel),l.add(n,i.light),e.add(n),this.navigation=new kh(n,i)}move(e,t){this.root.visible=B(pt-e)<5500,this.root.visible&&this.navigation.move(t,B(pt-e)<1880)}};var Ln=r=>document.getElementById(r),Mp=15,js=21*Mp+1,gM=["s","x","v","wheel","yaw","side","acc","branchU","roll","pitch","spin","bump","pushPitch","pushRoll","kick","vibration","steer","rpm","skid","wet","cover","blink","motor","t","input","gas","brake","rubbing"],xM=r=>({id:r.id,w:r.w,l:r.l,h:r.h,phase:r.phase,type:r.type,model:r.model,paint:r.paint,dir:r.dir,car:r.car,branch:r.branch,branchU:r.branchU,entry:r.entry,blink:r.blink,braking:r.braking,x:r.x,s:r.s,v:r.v,yaw:r.yaw,wheel:r.wheel,side:r.side,acc:r.acc,skid:r.skid||0,damage:r.damage});function Ag(r,e,t,i){if(Object.assign(i,t<1?r:e),r===e||!e||B(r.s-e.s)>13)return i;for(let n of gM)r[n]!==void 0&&e[n]!==void 0&&(i[n]=me(r[n],e[n],t));return i}var Zh=class{constructor(e){this.game=e,this.ring=new Array(js),this.next=0,this.count=0,this.out={p:{},traffic:{list:[],t:0}},this.record()}record(e=!1){let t=this.game;if(!e&&this.next>t.elapsed+1e-5||this.count&&t.elapsed===this.last)return;let i={at:t.elapsed,p:{...t.p},cars:new Map};for(let n of t.traffic.list)n.finished||n.gone||B(n.s-t.p.s)>480||i.cars.set(n.id,xM(n));this.ring[this.count++%js]=i,this.last=t.elapsed,this.next=(Ne(t.elapsed*Mp+1e-5)+1)/Mp}get earliest(){return this.ring[H(0,this.count-js)%js].at}get start(){return H(this.earliest,this.last-19)}at(e){let t=this.game,i=H(0,this.count-js),n=this.count-1;for(e=Y(e,this.earliest,this.last);i<n-1;){let f=i+n>>1;this.ring[f%js].at<=e?i=f:n=f}let s=this.ring[i%js],a=this.ring[n%js],o=Y((e-s.at)/H(1e-6,a.at-s.at)),c=this.out,l=c.traffic.list;c.p=Ag(s.p,a.p,o,c.p),s.p.damage!==a.p.damage&&a.p.lastHit?.at<=e&&(c.p.damage=a.p.damage,c.p.lastHit=a.p.lastHit),c.p.lastHit||(c.p.kick=0);let h=0;for(let[f,u]of s.cars){let d=a.cars.get(f);if(!d&&o>=1)continue;let p=l[h]||{};l[h++]=Ag(u,d||u,o,p),d&&u.damage!==d.damage&&a.p.lastHit?.other===f&&a.p.lastHit.at<=e&&(p.damage=d.damage),p.branch!==d?.branch&&d&&o>=.5&&(p.branch=d.branch,p.branchU=d.branchU)}if(o>=1)for(let[f,u]of a.cars)s.cars.has(f)||(l[h++]=Object.assign(l[h-1]||{},u));return l.length=h,c.traffic.t=c.elapsed=e,c.road=t.road,c.config=t.config,c.replay=t.replay,c.contacts=t.contacts,c}},Qh=class{constructor(e){this.app=e,this.mode="pause",this.ui=Ln("review"),this.ui.innerHTML=`<button id="reviewPlay" data-act="playReview" aria-label="播放或暂停"></button>
   <time id="reviewClock"></time><input id="reviewSeek" type="range" min="0" max="1" step=".0001" value="0" aria-label="回放进度">
   <button id="reviewRate" data-act="rateReview"></button>
   <button data-act="exitReview">退出回看</button>`,Ln("reviewSeek").addEventListener("input",t=>{this.running=!1,this.time=me(this.start,this.until,+t.target.value),this.render(!0)})}enter(){let e=this.app,t=e.game;!t||t.elapsed<.54||!["pause","finish"].includes(e.state)||(this.mode=e.state,this.running=!0,this.index=1,t.take.record(!0),this.start=this.time=t.take.start,this.until=t.take.last,e.ui.close(),e.state="replay",e.view.photo=!0,e.view.radius=8.94,e.view.raise=.245,e.view.deg=2.79,e.input.reset(),e.view.fleet.tyres.clear(),Ln("hud").hidden=!0,this.ui.hidden=!1,document.body.classList.add("orbiting"),this.render(!0))}render(e=!1){let t=this.app,i=t.game;this.shown=i.take.at(this.time),e&&(t.view.fleet.tyres.clear(),t.view.viaduct.move(this.shown.p.s));let n=H(.001,this.until-this.start),s=Rn(this.time-this.start,!1)+" / "+Rn(n,!1);Ln("reviewPlay").textContent!==(this.running?"暂停":"播放")&&(Ln("reviewPlay").textContent=this.running?"暂停":"播放"),Ln("reviewRate").textContent!==[.25,.5,1,1.5][this.index]+"×"&&(Ln("reviewRate").textContent=[.25,.5,1,1.5][this.index]+"×"),Ln("reviewClock").textContent!==s&&(Ln("reviewClock").textContent=s),Ln("reviewSeek").value=(this.time-this.start)/n}tick(e){let t=this.app,i=this.running?e*[.25,.5,1,1.5][this.index]:0;this.time=te(this.until,this.time+i),this.time>=this.until&&(this.running=!1),this.render(),t.view.draw(this.shown,i,{opt:this.shown.config,replay:!0})}act(e){let t=this.app;(e==="playReview"||e==="confirm")&&(this.time>=this.until&&(this.time=this.start),this.running=!this.running,this.render(this.time===this.start)),e==="rateReview"&&(this.index=(this.index+1)%4,this.render()),["exitReview","escape","pause","endReplay","photoExit"].includes(e)&&(t.view.photo=!1,this.ui.hidden=!0,t.state=this.mode,t.input.reset(),t.view.fleet.tyres.clear(),document.body.classList.remove("orbiting"),Ln("hud").hidden=this.mode==="finish",t.ui.open(this.mode),t.dirty=!0,this.shown=null)}};var za=9.80665,ef=class{constructor(e,t,i,n=5.25){this.road=e,this.config=t,this.c=Ot[t.car],this.w=this.c.w,this.l=this.c.l,this.type="player",this.dir=t.dir,this.s=i,this.x=n,this.v=0,this.gear=0,this.shift=0,this.shiftLock=0,this.rpm=this.c.idle,this.steer=0,this.input=0,this.yaw=0,this.side=0,this.yawRate=0,this.slip=0,this.spin=0,this.spinV=0,this.motor=0,this.gas=0,this.brake=0,this.absActive=0,this.tc=0,this.stability=0,this.pitch=0,this.roll=0,this.bump=0,this.bumpV=0,this.lateralAcc=0,this.acc=0,this.wet=0,this.wind=0,this.cover=0,this.slide=0,this.drift=0,this.skid=0,this.vibration=0,this.wheel=0,this.t=0,this.joints=[null,null,null,null],this.hits=[0,0,0,0],this.tire=[1,1,1,1],this.damage=[null,null,null,null],this.lastHit=null,this.kick=this.pushPitch=this.pushRoll=this.rubbing=this.interrupt=0,this.seam=0,this.scrape=0,this.grace=0,this.braking=!1,this.blink=0}shiftTo(e){this.gear=e,this.shift=this.c.driveTime,this.shiftLock=.5}motorStep(e,t,i){let n=this.c,s=n.gears,a=i*3.6,o=this.rpm,c=this.gear;if(this.shift=H(0,this.shift-e),this.shiftLock=H(0,this.shiftLock-e),n.ev)o=n.red*a/s[0];else{let u=.68+t*.305;this.shiftLock||(a>u*s[c]&&c<s.length-1?this.shiftTo(++c):c>0&&a<s[c-1]*(.45+.285*t)&&this.shiftTo(--c)),o=H(n.idle+t*te(3100,n.red*.39)*re(18,0,i),n.red*a/s[c])}this.rpm=It(this.rpm,o,n.ev?25:19,e),this.motor=It(this.motor,t,1/n.lag,e);let l=Y(o/n.red),h=n.power*1e3/n.m/H(1,i);return(n.ev?te(n.init,h):te(n.init*(.88+.16*re(.12,.57,l)),h*Y(.23+1.07*l-.28*l*l,.32,1)))*this.motor*(this.shift>0?.19:1)*re(n.vmax+1,n.vmax-3,a)}tires(e,t){let i=this.c;for(let n=0;n<4;n++){let s=n<2?1:-1,a=n&1?1:-1,o=this.x+a*(i.w*.412)+this.yaw*s*i.base*.5,c=this.s+this.dir*(s*i.base*.5-a*this.yaw*i.w*.412);if(c1(c)<.135+this.v*e*.52&&this.v>1){let u=l1(c);this.joints[n]!==u&&(this.joints[n]=u,this.hits[n]=.076+t*.078,this.seam=.27,this.vibration=H(this.vibration,.22),this.bumpV+=.06*te(1,this.v/15),n%2===0&&this.event?.("seam",n/2))}this.hits[n]=H(0,this.hits[n]-e);let f=(B(o-Te(o/3.5)*3.5)<.1&&c%9<3?1-t*.225:1)*(1-(.16+t*.44)*re(0,.05,this.hits[n]));this.tire[n]=f*i.mu*(1-.295*t)}}step(e,t){let i=this.c,n=this.config,s=this.dir,a=this.road,o=fi[n.weather];this.t+=e;let c=this.s,l=this.v,h=l*3.6,f=a.line(c,s),u=Di(c),d=Y(t.gas||0),p=Y(t.brake||0);this.interrupt=H(0,this.interrupt-e),this.rubbing*=An(-e*6.5),this.kick*=An(-e*5.41),this.pushPitch*=An(-e*6.17),this.pushRoll*=An(-e*5.51),d*=1-re(0,.267,this.interrupt),this.grace=H(0,this.grace-e),this.scrape=H(0,this.scrape-e),this.cover=It(this.cover,Cn(c,s)?1:0,5,e);let g=Y(o.wet*(.96+.045*ie(c*.117)+.04*ie(c*.028))*(1-this.cover*.88)-(o.id==="wet"?te(.28,this.t*46e-5):0));this.wet=g,this.seam=H(0,this.seam-e),this.tires(e,g),this.vibration*=An(-e*9),this.bumpV+=(-200*this.bump-9*this.bumpV)*e,this.bump+=this.bumpV*e,n.limit&&(d*=re(u+.1,u-2.7,h),p=H(p,re(u+.2,u+5,h)*.36)),p>.08&&(d*=Y(1-3*p)),this.gas=d,this.brake=It(this.brake,p,21,e);let x=this.motorStep(e,d,l),m=i.drag*l*l/i.m+.155,b=this.brake*11.8+(d<.04?i.regen*re(.1,4,l):0),v=x-b,y=.5*(this.tire[0]+this.tire[1]),M=.5*(this.tire[2]+this.tire[3]),S=(y+M)*.5*za,T=v<0?S:me(S,za*M*.89,i.gripBias),A=n.assist!==0;this.tc=It(this.tc,v>T?1:0,12,e),this.absActive=It(this.absActive,-v>S?1:0,13,e);let _=Y(v,-S,T);this.acc=_-m-za*f.slope,this.v=H(0,l+this.acc*e),l<.03&&!d&&p<.1&&(this.v=0),this.braking=this.brake>.06||this.acc<-1.46,this.wheel+=this.v*e/(i.h>1.6?.39:.343);let w=Y(t.steer||0,-1,1);this.input=It(this.input,w,B(w)>B(this.input)?9.8:16,e);let E=this.input*(.66+.34*B(this.input)),R=i.turn*(A?10.15:11.25),I=E*te(.445,Yn(i.base*R,l*l+5)),L=a.line(c+l*s*.33,s).k,D=me(f.k,L,.45),U=A?.817-.34*re(100,200,h):.56-.32*re(70,180,h),V=D*U,O=V*l+Math.tan(I)*l/i.base,z=(A?4.6:3.8)*this.yaw*(1-B(E)*.52),W=O-z,K=re(.1,7,l);this.steer=It(this.steer,I+i.base*V,12*i.stiff,e);let J=W*l,he=Y(B(_)/H(.3,S),0,.99),fe=S*Kn(H(.12,1-he*he*.84)),ve=fe*(i.drive==="前置前驱"?1-.26*this.motor*re(.5,5,B(J)):1),q=Y(J,-ve,ve),ee=re(610,240,B(c-pt))*(o.fog*1.12+.12)*(ie(this.t*.55)+.62*ie(c*.018))*s*re(2,22,l)*(i.h/1.55);this.wind=ee;let ye=Y((B(J)+H(0,v)*(.5+i.gripBias*.36)-za*M*.94)/7),Ae=oi(J)*ye*re(.3,3.7,B(J))*re(4,17,l)*(.27+g*.48)*(A?.64:1.08)*(i.gripBias+.43);this.drift=It(this.drift,Ae,9,e),this.stability=It(this.stability,B(this.drift)>.095?1:0,11,e),this.spinV+=(-this.spin*(A?29:20)-this.spinV*(A?8:5.9)+this.drift*8)*e,this.spin=Y(this.spin+this.spinV*e,-.34,.34),this.yawRate=It(this.yawRate,q/H(.14,l),i.stiff*(A?15.8:12.2),e);let Qe=l*le(this.yaw)/Y(1-(this.x+f.g)*f.k,.83,1.19);this.yaw=Y(this.yaw+(this.yawRate-f.k*Qe)*e,-.42,.42),this.yaw*=An(-e*((1-K)*6+re(0,1,1-B(w))*.6)),this.skid=It(this.skid,Y((B(J)-fe*.88)/4+B(Ae)*.56+this.absActive*.5),12,e);let st=l*ie(this.yaw)-this.drift*1.45+ee*.4;this.side=It(this.side,st,(A?15:11)*H(.5,1-g*.23),e),this.slide=Yn(this.side,H(l,1)),this.x+=this.side*e,this.s+=s*Qe*e,this.lateralAcc=It(this.lateralAcc,q+ee,13,e),this.roll=It(this.roll,i.roll*this.lateralAcc/za,9*i.stiff,e),this.pitch=It(this.pitch,i.flex*this.acc/za,8*i.stiff,e);let N=i.w*.5+.075,it=H(N,a.width(this.s,s)+a.aux(this.s,s)-N+.19);if(this.x<N||this.x>it){let ze=this.x<N?1:-1;this.x=Y(this.x,N,it);let De=B(this.side)+B(this.yaw)*l;if(!this.scrape&&!this.grace&&De>.24){let Ct=Y(.102+De*.071+l*.0037,.12,1);this.event?.("rail",{kind:"rail",side:-ze,along:Y(.37+De*.064,.33,.98),power:Ct,force:De}),this.scrape=.69,this.v*=Y(.957-De*.035,.56,.96)}this.v*=An(-e*.38),this.rubbing=H(this.rubbing,te(.81,this.v*.027));let ke=Y(.36+De*.18,.28,3.84);this.side=ze*ke,this.yaw=ze*te(.114,ke*1.08/H(5,l)),this.yawRate=0,this.spinV=ze*te(2.16,.23+De*.171)}}};function Tp(r,e=null){try{return JSON.parse(localStorage.getItem("rainline:"+r))??e}catch{return e}}function nc(r,e){try{return localStorage.setItem("rainline:"+r,JSON.stringify(e)),!0}catch{return!1}}var nf=()=>({...Gs,...Tp("prefs",{})});function tf(r){return["time",r.stage,r.dir,r.car,r.time,r.weather,r.assist,r.mode,r.traffic,r.rivals,+r.police,+r.limit].join("-")}function bM(r){return Tp(tf(r))}var Sp=class{constructor(e){this.g=e,this.interval=.125,this.next=0,this.samples=[],this.prev=e.config.mode===2&&e.config.ghost?Tp("ghost:"+tf(e.config)):null}step(){let e=this.g,t=e.p;e.elapsed>=this.next&&(this.samples.push([Te(t.s*10),Te(t.x*100),Te((t.yaw+t.spin)*1e3),Te(t.v*10),Te(t.roll*1e3)]),this.next+=this.interval)}at(e,t=this.samples){if(!t||e<0)return null;let i=e/this.interval,n=Ne(i),s=i-n;if(n>=t.length-1)return null;let a=t[n],o=t[n+1];return{s:me(a[0],o[0],s)*.1,x:me(a[1],o[1],s)*.01,yaw:me(a[2],o[2],s)*.001,v:me(a[3],o[3],s)*.1,roll:me(a[4],o[4],s)*.001,dir:this.g.p.dir}}gap(){let e=this.prev;if(!e||!e.length)return null;let t=0,i=e.length-1,n=this.g.p.s*10,s=this.g.p.dir;for(;t+1<i;){let o=t+i>>1;(e[o][0]-n)*s<0?t=o:i=o}let a=e[i][0]-e[t][0];return this.g.elapsed-(t+Y((n-e[t][0])/(a||1)))*this.interval}},Ys=class{constructor(e,t,i=()=>{},n=null){this.road=e,this.config={...t},this.notify=i;let s=this.config;s.mode===2&&(s.police=!1,s.rivals=0,s.traffic=0),this.tourStart=n;let a=s.dir,o=n==null?nn[s.stage]:{...nn[0],name:"地标巡游",...a===1?{a:n,from:$n(n)}:{b:n,to:$n(n)}};this.stage=o,this.start=a===1?o.a:o.b,this.end=a===1?o.b:o.a,this.total=o.b-o.a,this.from=a===1?o.from:o.to,this.to=a===1?o.to:o.from,this.done=!1,this.elapsed=0,this.travel=0,this.ticks=0,this.disqualified=!1,this.p=new ef(e,s,this.start,e.lanes(this.start,a)>2?5.25:1.75),this.p.event=(c,l)=>this.event(c,l),this.traffic=new Ch(this),this.state="off",this.heat=0,this.busted=0,this.safe=0,this.cool=0,this.suspended=0,this.alert=0,this.contacts=[],this.crashes=0,this.near=0,this.fastest=0,this.escapes=0,this.foul=0,this.overspeed=0,this.hard=0,this.callTimeout=0,this.lastCall=-1,this.lastEvent=-1,this.line=null,this.remaining=this.total,this.splitIndex=0,this.splits=[],this.rank=1,this.lastZone=$n(this.p.s),this.lastSpeed=Di(this.p.s),this.replay=new Sp(this),this.ref=bM(s),this.take=new Zh(this),this.par=0;for(let c=o.a;c<o.b;c+=50){let l=s.traffic?Ws(c,a,s.time,s.weekend):0;this.par+=te(o.b-c,50)/(Di(c)/3.6*Y(.93-.375*l,.45,.96))}}event(e,t){e==="rail"?(this.crashes++,this.disqualified=!0,cp(this,t),this.config.mode===2&&this.notify("note","擦碰护栏 · 本次不计纪录")):this.notify(e,t)}hit(e,t){this.crashes++,this.disqualified=!0,cp(this,t,e),e.type!=="police"&&this.call("hit")}nearMiss(e,t){this.near++,this.notify("pass",oi(t)),e.impact<=0&&this.call(B(this.p.side)>.7?"cut":"close")}call(e){if(!this.config.voice||this.callTimeout>0||this.elapsed<1.45)return;let i={hit:[0,2,8,9],cut:[0,4,8],close:[3,9,4],speed:[1,5,6],rain:[7,1]}[e],n=wt(this.traffic.rand,i.filter(s=>s!==this.lastCall));this.lastCall=n,this.line={text:fh[n],until:this.elapsed+2.95},this.callTimeout=8+this.traffic.rand()*6,this.notify("line",{id:n,kind:e})}patrol(e){let t=this.config,i=this.p,n=i.v*3.6,s=n-Di(i.s);s>3&&(this.overspeed+=e);let a=s>28;if(this.foul=H(0,this.foul+(a?e:-e*2)),this.foul>=1.7&&t.mode!==2&&this.traffic.traffic&&this.traffic.list.some(o=>o.type==="city"&&o.dir===i.dir&&B(o.s-i.s)<38)&&(this.call(t.weather===2&&this.traffic.rand()<.45?"rain":"speed"),this.foul=-4),!t.police||this.cool>0){this.cool=H(0,this.cool-e);return}if(this.state!=="pursuit"){this.suspended=Y(this.suspended+(s>6?e:-e*2.55),0,3);let o=this.state;this.heat=Y(this.heat+(this.suspended>=3?e*Y((s-3)*.0048,.036,.54):-e*.185)),this.state=this.heat>.001?"warning":"off",o==="off"&&this.state==="warning"&&this.notify("warning"),this.heat>=1&&(this.traffic.dispatch(),this.traffic.police&&(this.state="pursuit",this.notify("siren"),this.safe=0))}else{this.traffic.reinforce();let o=this.traffic.police;if(!o){this.state="off",this.heat=0;return}if(o.branch||o.entry){this.busted=H(0,this.busted-e*.23),this.safe=0;return}let c=B((i.s-o.s)*i.dir);if(this.busted=Y(this.busted+(c<16&&n<35||c<10&&B(i.x-o.x)<3.5?e*(n<18?.4:.122):-e*.19)),this.busted>=1){this.finish("caught");return}let l=this.traffic.units.every(h=>!h.branch&&((i.s-h.s)*i.dir>205||B(h.s-i.s)>350&&n<40));this.safe=Y(this.safe+(l?e:-e*1.9),0,4.5),this.safe>=4.5&&(this.notify("escaped"),this.traffic.retire(),this.escapes++,this.state="off",this.heat=this.safe=this.busted=this.suspended=0,this.cool=19)}}reset(){let e=this.p,t=this.road,i=e.dir,n=1.75,s=t.lanes(e.s,i);for(let a=0;a<s;a++){let o=ws(a);if(!this.traffic.list.some(c=>c.dir===i&&!c.branch&&B(c.s-e.s)<12&&B(c.x-o)<2.15)){n=o;break}}e.x=n,e.yaw=e.yawRate=e.spin=e.spinV=e.side=e.v=e.roll=e.motor=e.steer=0,e.gear=0,e.grace=2.5,e.lastHit=null,e.damage=[null,null,null,null],e.kick=e.pushPitch=e.pushRoll=e.rubbing=e.interrupt=e.bump=e.bumpV=0,this.disqualified=!0,this.crashes++,this.notify("note",this.config.mode===2?"已复位 · 本次不计纪录":"已复位")}step(e,t){if(this.done)return;if(this.ticks++,this.elapsed+=e,this.callTimeout-=e,this.config.limit&&this.traffic.traffic&&this.p.v>.1){let o=this.p,c=0;for(let l of this.traffic.list){if(l.dir!==o.dir||l.branch||B(l.x-o.x)>2.04)continue;let h=(l.s-o.s)*o.dir-(o.l+l.l)*.5,f=o.v-l.v;if(h>=0&&h<H(3.2,o.v*1.3+H(0,f)*H(0,f)/10)){let u=(f+.5*(o.v*1.1+1.85-h))*.18;c=H(c,Y(u))}}c>.03&&(t={...t,gas:0,brake:H(c,t.brake||0)})}this.p.step(e,t);let i=this.p.lastHit;i?.kind==="rail"&&this.p.rubbing>.42&&this.p.v>7&&this.elapsed-(this.contacts.at(-1)?.at??0)>.061&&(this.contacts.push({...i,at:this.elapsed,s:this.p.s,x:this.p.x,v:this.p.v,along:.71-this.traffic.rand()*1.6,seed:this.ticks*42+1,drag:!0,power:.25*this.p.rubbing+.087}),this.contacts.length>220&&this.contacts.shift()),this.ticks%3===0&&this.traffic.step(e*3),this.patrol(e);let n=this.p;this.fastest=H(this.fastest,n.v*3.6),this.remaining=H(0,(this.end-n.s)*n.dir),this.travel=Y(this.total-this.remaining,0,this.total),this.rank=1+this.traffic.racers.filter(o=>o.finished||(o.s-n.s)*n.dir>0).length,(B(n.lateralAcc)>4.7||n.acc<-5.6||n.acc>5.9)&&(this.hard+=e),this.replay.step(),this.take.record();let s=Di(n.s);s!==this.lastSpeed&&(this.notify("limit",s),this.lastSpeed=s),this.travel/this.total>=(this.splitIndex+1)*.25&&this.splitIndex<3&&(this.splits.push(this.elapsed),this.notify("split",this.splitIndex++)),this.remaining<=0&&!this.done&&this.finish("arrived")}finish(e){if(this.done)return;this.done=e,this.take.record(!0);let t=this.config;this.score=e==="caught"?0:Te(400*Y(this.par/H(1,this.elapsed))+350*Y(1-this.crashes*.21)+250*Y(1-(this.overspeed+this.hard*1.2)/H(1,this.elapsed)));let i=t.mode!==2||!this.disqualified;this.record=e==="arrived"&&i&&t.mode!==3&&(!this.ref||this.elapsed<this.ref.time),this.record&&(t.mode===2&&(this.ghostSaved=nc("ghost:"+tf(t),this.replay.samples)),this.saved=nc(tf(t),{time:this.elapsed,splits:this.splits,score:this.score})),this.notify("finish",e)}};var sf=class{constructor(e,t){this.canvas=e,this.ctx=e.getContext("2d"),this.rand=tt(602017),this.geometry=new Ht,this.coords=new Float32Array(6*1380),this.geometry.setAttribute("position",new Ft(this.coords,3).setUsage(Xn)),this.mat=new Fs({color:13885935,opacity:.27,transparent:!0,depthWrite:!1}),this.field=new ur(this.geometry,this.mat),this.field.layers.set(pn),this.field.frustumCulled=!1,this.field.renderOrder=4,this.amount=0,this.field.visible=!1,t.add(this.field),this.drops=[];for(let i=0;i<1380;i++)this.drops.push([this.rand()*46-23,this.rand()*22,this.rand()*58-29,this.rand()]);this.speed=0,this.cleared=!0}resize(e,t){this.scale=te(1.35,devicePixelRatio||1,1440/e),this.canvas.width=Te(e*this.scale),this.canvas.height=Te(t*this.scale),this.w=this.canvas.width,this.h=this.canvas.height,this.splashes=[],this.ctx.clearRect(0,0,this.w,this.h),this.cleared=!0}move(e,t,i,n,s,a,o,c){let l=s.weather===2;this.amount=It(this.amount,l?1-t.cover:0,6,i);let h=this.amount;if(h<.013||!l){this.cleared||(this.ctx.clearRect(0,0,this.w,this.h),this.cleared=!0),this.field.visible=!1;return}this.field.visible=!0,this.cleared=!1;let f=this.coords,u=Te((o?790:1380)*h);this.geometry.setDrawRange(0,u*2);let d=new k(0,0,-1).applyQuaternion(e.quaternion);this.field.position.copy(e.position),this.field.position.addScaledVector(d,11);for(let v=0;v<u;v++){let y=this.drops[v],M=y[3];y[0]=tn(y[0]+23+i*(.97+M*1.68-d.x*t.v),46)-23,y[1]=tn(y[1]+i*(-17-M*4.1),22),y[2]=tn(y[2]+29-i*d.z*t.v,58)-29;let S=v*6;f[S]=y[0],f[S+1]=y[1]-4,f[S+2]=y[2],f[S+3]=y[0]+.031-d.x*t.v*.016,f[S+4]=y[1]-4.24-M*.24,f[S+5]=y[2]-d.z*t.v*.016}this.geometry.attributes.position.needsUpdate=!0,this.mat.opacity=(a?.165:.218)*h;let p=this.ctx,g=this.w,x=this.h;if(c){p.clearRect(0,0,g,x),this.splashes.length=0;return}p.clearRect(0,0,g,x);let m=Te(i*h*g*x*63e-6+this.rand());for(let v=0;v<m;v++){let y=this.rand()*g,M=this.rand()*x;y>g*.24&&y<g*.76&&M>x*.12&&M<x*.87||this.splashes.push({x:y,y:M,s:1+this.rand()**2*4.75*this.scale,t:0,life:.67+this.rand()*1.34})}let b=0;for(let v of this.splashes){if(v.t+=i,v.t>v.life)continue;v.y+=i*v.s*1.96,v.x+=i*(v.x/g-.5)*t.v,this.splashes[b++]=v;let y=(1-v.t/v.life)*h;p.globalAlpha=.38*y,p.fillStyle="#304051",p.beginPath(),p.ellipse(v.x,v.y,v.s*.87,v.s,0,0,Ce),p.fill(),p.globalAlpha=.66*y,p.lineWidth=.4+v.s*.143,p.strokeStyle="#dbf1ff",p.beginPath(),p.arc(v.x,v.y,v.s*.83,.91,2.64),p.stroke(),p.fillStyle="white",p.beginPath(),p.arc(v.x+v.s*.33,v.y-v.s*.41,v.s*.29,0,Ce),p.fill()}this.splashes.length=b,p.globalAlpha=1}};var Eg=`
uniform mat4 cab,invProject;
uniform float windshield,swipe;
float rainHash(vec2 uv){
 vec3 p=fract(vec3(uv.xyx)*vec3(.1451,.2371,.1234));
 p+=dot(p,p.zxy+63.12);
 return fract((p.x+p.y)*p.z);
}
float lastSwipe(vec2 point){
 float arc=atan(point.y,point.x);
 float r=length(point);
 float theta=acos(clamp(1.-(arc-.054)/.831,-1.,1.));
 vec2 delta=mod(swipe+vec2(-theta,theta),6.2831853);
 float time=min(delta.x,delta.y)*.19455;
 float edge=smoothstep(.14,.17,r)*(1.-smoothstep(.699,.727,r))*
         smoothstep(.03,.075,arc)*(1.-smoothstep(1.68,1.743,arc));
 return mix(2.76,time,edge);
}
vec4 beadField(vec2 uv,float rate,float ttl,float t){
 vec2 p=uv*vec2(rate,rate*.921);
 vec2 cell=floor(p);
 float id=rainHash(cell);
 vec2 mid=vec2(rainHash(cell+vec2(53.,3.)),rainHash(cell.yx+vec2(27.,43.)));
 vec2 xy=fract(p)-.5-(mid-.5)*.597;
 float age=mod(t+id*19.,2.21);
 if(age>ttl||id<.49)return vec4(0.);
 float r=(.048+.173*id*id*id)*smoothstep(.0,.047,age)*(1.-smoothstep(1.75,2.185,age));
 xy.y*=.929+.09*mid.x;
 xy.y+=.051*sin(id*19.+t*3.76)*id;
 float q=length(xy)/max(r,.001);
 if(q>1.1)return vec4(0.);
 float glass=1.-smoothstep(.67,1.1,q);
 vec2 n=xy/max(.001,r);
 float tip=smoothstep(.31,.72,-n.y+.36*n.x)*(1.-smoothstep(.69,.96,q));
 return vec4(n*glass,tip,glass);
}
vec3 windshieldRain(vec2 uv,float depth,vec3 base){
 vec3 ray=(invProject*vec4(uv*2.-1.,1.,1.)).xyz;
 vec3 org=cab[3].xyz,d=mat3(cab)*ray;
 float dz=-org.z/d.z;
 if(dz<=.0||depth<dz+.014)return base;
 vec2 loc=org.xy+d.xy*dz;
 if(loc.x<-.499||loc.x>1.238||loc.y<.0||loc.y>.91)return base;
 float field=smoothstep(-.49,-.39,loc.x)*smoothstep(.0,.09,loc.y);
 float a=lastSwipe(loc-vec2(-.313,.0)),b=lastSwipe(loc-vec2(.354,.0));
 float age=min(a,b);
 float t=swipe*.19455;
 vec4 r=beadField(loc,81.,age,t);
 r+=beadField(loc+vec2(12.,-7.),153.,age,t);
 r+=beadField(loc+vec2(73.,-5.),324.,age,t)*.47;
 float wax=fract(length(loc+vec2(.313,0.))*226.);
 float deposit=(1.-smoothstep(.0,.242,age))*wax;
 vec2 off=r.xy*vec2(.013,.021);
 vec3 transmit=texture2D(frame,uv+off).rgb;
 vec3 refract=mix(transmit,vec3(.051,.063,.077),.19+.072*r.w);
 refract+=vec3(.52,.64,.78)*r.z*(.861-night*.44);
 vec3 c=mix(base,refract,min(.94,r.w)*.85);
 c=mix(c,vec3(.125,.169,.197),.049*deposit);
 return mix(base,c,field*windshield);
}`;var vM=`varying vec2 pos;
void main(){pos=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}`,yM=`varying vec2 pos;
uniform vec2 stride;
uniform sampler2D source;
uniform float threshold;
vec3 tap(vec2 d){
 vec3 c=texture2D(source,pos+stride*d).rgb;
 if(threshold<=0.)return c;
 float l=max(c.r,max(c.g,c.b));
 return min(vec3(6.),c)*smoothstep(.48*threshold,1.44*threshold,l);
}
void main(){
 vec3 c=tap(vec2(.0))*.125;
 c+=.125*(tap(vec2(-1.,1.))+tap(vec2(-1.,-1.))+tap(vec2(1.,1.))+tap(vec2(1.,-1.)));
 c+=.0625*(tap(vec2(-2.,0.))+tap(vec2(2.,0.))+tap(vec2(.0,2.))+tap(vec2(.0,-2.)));
 c+=.03125*(tap(vec2(-2.,-2.))+tap(vec2(2.,-2.))+tap(vec2(-2.,2.))+tap(vec2(2.,2.)));
 gl_FragColor=vec4(c,1.);
}`,_M=`
varying vec2 pos;
uniform sampler2D frame,zBuffer,hot,soft,wide;
uniform vec2 px,projection;
uniform float impact,vista,ambient,aperture,focus,speed,shakeOff,night,gold,wet;
uniform vec2 vanish;
${Eg}
float distanceAt(vec2 uv){
 return projection.x/(projection.y-texture2D(zBuffer,uv).r);
}
float noise(vec2 p){
 return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));
}
vec3 read(vec2 p){return texture2D(frame,p).rgb;}
float occ(float a,float b,float zone){
 float delta=a-b;
 return smoothstep(.03,.47,delta/zone)*(1.-smoothstep(.65,2.75,abs(delta/zone)));
}
float pair(vec2 stepUV,float z,float r){
 float a=distanceAt(pos+stepUV),b=distanceAt(pos-stepUV);
 // Opposite taps cancel slanted planes, silhouettes do not occlude the sky.
 float q=abs((a+b)*.5-z)/r;
 return (occ(z,a,r)+occ(z,b,r))*smoothstep(.043,.235,q);
}
void main(){
 float z=distanceAt(pos);
 float grain=noise(gl_FragCoord.xy);
 vec3 sample0=read(pos);
 vec3 color=sample0;
 float near=1.-smoothstep(37.,111.,z);
 float radius=clamp(.059*z,.1,.96);
 vec2 stepUV=px*clamp((radius/z)*.32/px.y,1.13,24.);
 float theta=grain*1.571;
 vec2 a=vec2(cos(theta),sin(theta)),b=vec2(-a.y,a.x);
 float occl=0.;
 if(near>0.){
  occl=pair(stepUV*a,z,radius)+pair(stepUV*b,z,radius);
  occl+=pair(stepUV*(a+b)*.29,z,radius*.56)+pair(stepUV*(a-b)*.29,z,radius*.56);
  occl=clamp(occl*.107,0.,.48)*near;
 }
 vec2 fromVanishing=pos-vanish;
 float edge=length((pos-.5)*vec2(1.28,1.05));
 float focal=smoothstep(20.,245.,z)*.89+smoothstep(120.,800.,z)*.77;
 if(aperture>0.)focal=aperture*smoothstep(.08,.93,max(0.,z-focus*.94)/max(1.,z));
 float detail=clamp(.00133/px.y,.7,1.6);
 float blur=focal*detail*mix(1.,.23,vista);
 float move=speed*smoothstep(.164,.69,edge)*smoothstep(.41,1.7,z)*(1.-smoothstep(29.,170.,z));
 if(shakeOff>.5)move*=smoothstep(.12,.193,abs(pos.x-.5))+smoothstep(.35,.55,pos.y);
 move+=impact*impact*(.64+1.5*edge);
 if(blur>.18||move>.025){
  vec2 axis=fromVanishing*move*.039;
  vec3 taps=sample0*1.12;
  float base=1.12;
  vec2 n=a;
  for(int i=0;i<10;i++){
   float t=(float(i)+grain)*.1;
   n=mat2(-.737,.676,-.676,-.737)*n;
   vec2 off=px*n*sqrt(t)*blur+(t-.5)*axis;
   float z1=distanceAt(pos+off);
   float w=mix(1.,smoothstep(.53,.95,z1/z),step(.3,blur));
   taps+=w*read(pos+off);base+=w;
  }
  color=taps/base;
 }else{
  vec3 ring=read(pos+vec2(px.x,0.))+read(pos-vec2(px.x,0.))+read(pos+vec2(0.,px.y))+read(pos-vec2(0.,px.y));
  vec3 residual=sample0-.25*ring;
  color+=clamp(residual*.17,-color*.13,color*.115);
 }
 if(impact>.03){
  vec2 split=px*impact*(pos-.5)*7.;
  color.rb=mix(color.rb,vec2(read(pos+split).r,read(pos-split).b),.74*impact);
  color*=1.+.29*impact-.46*edge*impact;
 }
 if(windshield>.03)color=windshieldRain(pos,z,color);
 color*=1.-occl*ambient;
 vec3 bloom=texture2D(hot,pos).rgb*.29+texture2D(soft,pos).rgb*.41+texture2D(wide,pos).rgb*.30;
 color+=bloom*(.098+.21*night+.026*wet);
 // A short horizontal scatter, confined to bright light sources.
 vec3 scatter=texture2D(hot,pos+vec2(.023,0.)).rgb+texture2D(hot,pos-vec2(.023,0.)).rgb;
 color+=scatter*vec3(.008,.012,.018)*(.47+night);
 float lum=dot(color,vec3(.2126,.7152,.0722));
 float dark=1.-smoothstep(.013,.42,lum);
 vec3 white=mix(vec3(1.,1.01,1.02),vec3(1.071,1.012,.931),gold);
 color*=mix(white,vec3(.923,1.02,1.084),.71*dark);
 color=mix(vec3(lum),color,.947+.082*gold);
 color*=1.-smoothstep(.25,.86,edge)*.245;
 color*=1.+.115*night;
 gl_FragColor=vec4(max(color,vec3(0.)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 vec3 rgb=gl_FragColor.rgb;
 rgb=mix(rgb,rgb*rgb*(3.-2.*rgb),.112);
 rgb+=vec3(.018,.022,.028)*(1.-smoothstep(.0,.48,rgb.g));
 gl_FragColor.rgb=rgb+(grain-.5)*.009;
}`,rf=class{constructor(e){this.active=!1;let t=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float");this.supported=t;let i=t?qn:Ti;this.target=new Ii(2,2,{type:i,depthBuffer:!0,depthTexture:new dr(2,2,Wn)}),this.blur=[0,1,2].map(()=>new Ii(2,2,{type:i,depthBuffer:!1})),this.camera=new hr;let n=new Ht;n.setAttribute("position",new dt([-1,-1,0,3,-1,0,-1,3,0],3));let s=(a,o,c)=>new $t({vertexShader:vM,fragmentShader:a,toneMapped:c,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(o).map(([l,h])=>[l,{value:h}]))});this.filter=s(yM,{stride:new Pe,source:null,threshold:1},!1),this.photo=s(_M,{frame:this.target.texture,zBuffer:this.target.depthTexture,px:new Pe,projection:new Pe,hot:this.blur[0].texture,soft:this.blur[1].texture,wide:this.blur[2].texture,impact:0,vista:0,night:0,gold:0,wet:0,cab:new Ye,invProject:new Ye,windshield:0,swipe:0,ambient:1,speed:0,aperture:0,focus:1,shakeOff:1,vanish:new Pe},!0),this.mesh=new Je(n,this.photo),this.mesh.frustumCulled=!1}resize(e,t){if(this.active=t>=2&&this.supported,!this.active)return;let{x:i,y:n}=e.getDrawingBufferSize(new Pe),s=t>2?te(4,e.capabilities.maxSamples):0;this.target.samples!==s&&(this.target.dispose(),this.target.samples=s),this.target.setSize(i,n),this.photo.uniforms.px.value.set(1/i,1/n),this.blur.forEach((a,o)=>a.setSize(H(1,Te(i/(4<<o))),H(1,Te(n/(4<<o)))))}draw(e,t,i,n,s,a,o,c,l,h=null){if(!this.active){e.render(t,i);return}e.setRenderTarget(this.target),e.render(t,i);let f=a.u.uNight.value,u=a.u.uWet.value,d=this.filter.uniforms;this.mesh.material=this.filter;for(let g=0;g<3;g++){let x=g?this.blur[g-1]:this.target;d.source.value=x.texture,d.stride.value.set((g?1.2:1.87)/x.width,(g?1.2:1.87)/x.height),d.threshold.value=g?0:1.06-.62*f,e.setRenderTarget(this.blur[g]),e.render(this.mesh,this.camera)}let p=this.photo.uniforms;p.projection.value.set(i.near*i.far/(i.far-i.near),i.far/(i.far-i.near)),p.impact.value=c||o?0:(n.kick||0)*s.shake,p.vista.value=this.sights?1:0,p.night.value=f,p.wet.value=u,p.gold.value=s.time===0||s.time===3?1-a.u.uRain.value*.77:0,p.speed.value=c||o?0:Y((n.v-12)/52)*Y(s.shake*1.75),p.windshield.value=h&&s.weather===2?1-n.cover:0,p.windshield.value>0&&(p.swipe.value=h.phase,p.cab.value.copy(h.group.matrixWorld).invert().multiply(i.matrixWorld),p.invProject.value.copy(i.projectionMatrixInverse)),p.ambient.value=.88,p.vanish.value.set(.5,.602),p.aperture.value=o?3.08:c?2.34:0,p.focus.value=l,p.shakeOff.value=s.view===0||s.view===3?1:0,this.mesh.material=this.photo,e.setRenderTarget(null),e.render(this.mesh,this.camera)}};var sc=new k;function gn(r,e,t,i,n,s){let a=2*Math.PI*n/4,o=Math.max(s-2*n,0),c=Math.PI/4;sc.copy(e),sc[i]=0,sc.normalize();let l=.5*a/(a+o),h=1-sc.angleTo(r)/c;return Math.sign(sc[t])===1?h*l:o/(a+o)+l+l*(1-h)}var af=class r extends Bi{constructor(e=1,t=1,i=1,n=2,s=.1){let a=n*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:n,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new k,l=new k,h=new k(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,g=new k,x=.5/a;for(let m=0,b=0;m<f.length;m+=3,b+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),f[m+0]=h.x*Math.sign(c.x)+l.x*s,f[m+1]=h.y*Math.sign(c.y)+l.y*s,f[m+2]=h.z*Math.sign(c.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[b+0]=gn(g,l,"z","y",s,i),d[b+1]=1-gn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),d[b+0]=1-gn(g,l,"z","y",s,i),d[b+1]=1-gn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),d[b+0]=1-gn(g,l,"x","z",s,e),d[b+1]=gn(g,l,"z","x",s,i);break;case 3:g.set(0,-1,0),d[b+0]=1-gn(g,l,"x","z",s,e),d[b+1]=1-gn(g,l,"z","x",s,i);break;case 4:g.set(0,0,1),d[b+0]=1-gn(g,l,"x","y",s,e),d[b+1]=1-gn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),d[b+0]=gn(g,l,"x","y",s,e),d[b+1]=1-gn(g,l,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};function of(r,e,t,i,n,s,a,o,c,l,h=30){r.save(),r.translate(e,t);let f=-pe*1.28,u=pe*1.56,d=f+u*Y(n/s);function p(m,b,v,y=0,M=Ce){r.strokeStyle=v,r.lineWidth=b,r.beginPath(),r.arc(0,0,m,y,M),r.stroke()}r.beginPath(),r.arc(0,0,i,0,Ce),r.fillStyle=o,r.fill(),p(i+4,10,"#181c22"),p(i,3,"#bcc0c1"),p(i*.93,i*.078,"#e94422",f+.822*u,f+u);let x=Te(s/a)*5;r.textAlign="center",r.textBaseline="middle",r.fillStyle=c,r.font="bold "+h+"px Arial";for(let m=0;m<=x;m++){let b=f+m/x*u,v=le(b),y=ie(b),M=m%5===0;r.strokeStyle=c,r.lineWidth=M?5:2,r.beginPath(),r.moveTo(v*i*.977,y*i*.977),r.lineTo(v*i*(M?.845:.927),y*i*(M?.845:.927)),r.stroke(),M&&r.fillText(String(m*a/5),v*i*.736,y*i*.736)}r.save(),r.rotate(d),r.fillStyle=l,r.shadowColor=l,r.shadowBlur=10,r.beginPath(),r.moveTo(i*.932,-3),r.lineTo(i*.932,3),r.lineTo(-i*.194,9),r.lineTo(-i*.194,-9),r.closePath(),r.fill(),r.restore(),r.fillStyle="#11151b",r.beginPath(),r.arc(0,0,i*.124,0,Ce),r.fill(),p(.123*i,2,"#51565e"),r.restore()}function wM(r,e){let t=Hi[r.time].hour*60+Math.floor(e/60);return String(Math.floor(t/60)%24).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}function MM(r,e,t,i,n,s,a){r.save(),r.translate(t,i),r.beginPath(),r.rect(0,0,n,s),r.clip(),r.fillStyle=a?"#dadee0":"#141e29",r.fillRect(0,0,n,s),r.strokeStyle=a?"#fff":"#243441";let o=tt(1811);for(let d=-1;d<17;d++){r.lineWidth=d%3?5:10,r.beginPath();let p=d*56+13+30*o();r.moveTo(p,-20),r.lineTo(p+67,s*.53),r.lineTo(p-11,s+8),r.stroke(),r.beginPath();let g=d*51+10*o();r.moveTo(-7,g+14),r.lineTo(n*.46,g-12),r.lineTo(n+1,g+45),r.stroke()}let c=e.p,l=e.road,h=c.dir,f=l.frame(c.s,h,0),u=d=>{let p=l.frame(c.s+h*d,h,0);return[n*.48+((p.x-f.x)*f.c+(p.z-f.z)*f.h)*s/630,s*.735-d*s/685]};r.lineWidth=22,r.strokeStyle=a?"white":"#071323",r.beginPath();for(let d=-201;d<532;d+=18)r.lineTo(...u(d));r.stroke(),r.lineWidth=13,r.strokeStyle="#158cf9",r.stroke(),r.translate(...u(0)),r.fillStyle="#177adc",r.strokeStyle="white",r.lineWidth=5,r.beginPath(),r.moveTo(0,-29),r.lineTo(21,16),r.lineTo(0,8),r.lineTo(-21,16),r.closePath(),r.stroke(),r.fill(),r.restore()}function SM(r,e,t,i,n){let s=i.p,a=Te(s.v*3.6),o=s.rpm/1e3,c=s.c.ev?"D":String(s.gear+1),l=Di(s.s),h=e===0?"#ff572e":e===1?"#70baff":e===2?"#ff8248":e===3?"#ffa65a":"#38e1f6",f="#edf7ff",u="#9eb3c9",d=(v,y,M,S,T=f,A=600,_="center")=>{r.font=A+" "+S+'px Arial,"PingFang SC",sans-serif',r.fillStyle=T,r.textAlign=_,r.textBaseline="middle",r.fillText(v,y,M)},p=(v,y,M,S,T,A=0)=>{r.fillStyle=T,r.beginPath(),r.roundRect(v,y,M,S,A),r.fill()},g=(v,y,M)=>{r.fillStyle="#f33b31",r.beginPath(),r.arc(v,y,M,0,Ce),r.fill(),r.fillStyle="#fafafa",r.beginPath(),r.arc(v,y,M*.79,0,Ce),r.fill(),d(l,v,y+2,M*.91,"#080f12",800)};r.clearRect(0,0,1024,512),p(0,0,1024,512,"#05080c");let x=wM(i.config,i.elapsed),m=$n(s.s);if(t){let v=e===1&&!n,y=v?"#181d22":f,M=v?"#616873":u;p(0,0,1024,512,v?"#eff1f2":"#0b1018");let S=e===1?362:0;if(MM(r,i,S,0,1024-S,512,v),e===1){d("P   R   N   D",32,30,19,M,600,"left"),d("D",136,30,20,y,900),d(a,46,112,103,y,500,"left"),d("km/h",55,176,22,M,400,"left"),g(299,78,30);for(let T of[-1,1])r.fillStyle=v?"#858a94":"#6e818d",r.beginPath(),r.moveTo(172+T*22,184),r.lineTo(172+T*107,434),r.lineTo(172+T*113,434),r.lineTo(172+T*24,184),r.fill();for(let T of i.traffic.list){let A=s.dir*(T.s-s.s);if(T.dir!==s.dir||T.branch||A<5||A>63||B(T.x-s.x)>6)continue;let _=175+(T.x-s.x)*27*(1-A/99);p(_-16,175+108/(.8+A*.075),32,22,"#8d9caa",7)}p(136,320,77,93,"#afbac7",19),p(143,360,64,30,"#46515e",7),p(141,397,21,7,"#da3135",3),p(187,397,21,7,"#da3135",3),d("21.0°       A/C       21.0°",164,470,21,M)}p(S+26,24,320,107,"#101c2cee",13),d("↑   南北高架路",S+47,62,32,f,650,"left"),d(m,S+49,105,25,"#98c4f5",500,"left"),d(x,946,43,29,y,700);return}if(e===0)p(0,80,340,346,"#0c1721"),p(684,80,340,346,"#0c1721"),of(r,512,253,211,o,10,1,"#edaa12","#1b252e","#e02414",39),d("RPM  ×1000",512,185,22,"#403626",900),p(460,336,104,95,"#14191f",9),d(c,512,387,83,"#fffaea",700),d(a,152,222,105),d("km/h",152,302,31,u),d("SPORT",143,386,28,h,900),d(x,852,151,44),d(m,846,234,30,f,500),d("DCT    AUTO",847,334,28,u);else if(e===3)r.save(),r.scale(2,1),of(r,256,256,238,a,240,20,"#20232a","#fef1d7","#ff3e21",21),p(165,291,182,69,"#0c1114",6),d(a+"  km/h",256,329,28,h),d("SPORT",256,180,15,h),d(c,256,412,59,f,600),r.restore();else{let v=e===2,y=v?"#ff6746":"#3be5f3";if(v)of(r,223,259,191,a,280,40,"#101920",f,y,30),of(r,801,259,191,o,8,1,"#101920",f,y,30),d("km/h",223,166,22,u),d("1/min ×1000",800,175,18,u);else{for(let M of[-1,1]){let S=Y(M<0?a/205:s.rpm/s.c.red);for(let T=0;T<38;T++){let A=512+M*(426-121*(T/37)**3);p(A-38,400-T*8.45,76,6.5,T<S*38?T>32?"#ff512a":h:"#25384b")}}d("PEUGEOT",512,78,25,u,500),g(227,227,58),d(c,792,227,121,f)}d(a,512,219,142,f),d("km/h",512,304,29,u,500),v&&d("D "+c,512,371,39,y),d(x,512,444,32,f,500)}let b=Y((s.rpm/s.c.red-.6)*2.66);if(e===0)for(let v=0;v<9;v++)p(349+v*36,1,31,14,v<b*9?v>6?"#5dbaff":"#ff2810":"#23191b",6)}var cf=class{constructor(e,t=!1){this.i=e,this.center=t,this.tex=ci(1024,512,()=>{}),this.tex.generateMipmaps=!1,this.tex.minFilter=vi,this.material=new mt({map:this.tex,color:16777215})}update(e,t){if(this.center&&this.last!==void 0&&Math.abs(e.elapsed-this.last)<.082)return;let i=e.p,n=this.center?TM(e.elapsed):Te(i.v*3.6)+"/"+Te(i.rpm/41)+"/"+i.gear+"/"+Math.floor(e.elapsed/60);n===this.key&&this.n===t||(this.n=t,this.key=n,this.last=e.elapsed,SM(this.tex.image.getContext("2d"),this.i,this.center,e,t),this.tex.needsUpdate=!0,this.material.color.setScalar(t?.565:.87))}dispose(){this.tex.dispose(),this.material.dispose()}},TM=r=>Math.floor(r*12);var ac=6,Lr=2171690,Dn=11779009,xn=1119e3,Rp=461070,Rg=new k,rc=new k,Ks=class extends be{piece(e,t){let i=ot(t),n=this.count,s=e.attributes.position,a=e.attributes.normal;for(let o=0;o<s.count;o++){Rg.fromBufferAttribute(s,o),rc.fromBufferAttribute(a,o);let{x:c,y:l,z:h}=Rg;this.P.push(c,l,h),this.N.push(rc.x,rc.y,rc.z);let f=.577+.423*Y(.79+rc.y*.51);this.C.push(i[0]*f,i[1]*f,i[2]*f),this.U.push((c+.31*h)*3.36,(l-.64*h)*3.36),e.index||this.I.push(n+o)}if(e.index)for(let o of e.index.array)this.I.push(n+o);e.dispose()}pill(e,t,i,n,s,a,o,c,l=0,h=0){let f=new af(n,s,a,2,o);l&&f.rotateX(l),h&&f.rotateZ(h),this.piece(f.translate(e,t,i),c)}sphere(e,t,i,n,s,a,o,c=0){let l=new us(1,20,14).scale(n,s,a);c&&l.rotateZ(c),this.piece(l.translate(e,t,i),o)}path(e,t,i,n=30,s=8,a=!1){let o=new Os(e.map(c=>new k(...c)),a);this.piece(new Ro(o,n,t,s,a),i)}bezel(e,t,i,n,s,a,o){this.piece(new Eo(1,a/n,10,64).scale(n,s,n).translate(e,t,i),o)}};function AM(r){let e=(c,l,h={})=>new At({vertexColors:!0,roughness:c,metalness:l,side:rt,envMapIntensity:.63,...h}),t=e(.76,.04,{normalMap:r.leather,normalScale:new Pe(.395,.395)}),i=e(.33,.72),n=e(.43,.208),s=e(.88,0,{normalMap:r.leather,normalScale:new Pe(.88,.88)}),a=new mt({vertexColors:!0,side:rt,color:9673899}),o=e(.44,.39);return o.onBeforeCompile=c=>{c.vertexShader=`varying vec3 localUv;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localUv=position;`),c.fragmentShader=`varying vec3 localUv;
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec2 w=vec2(localUv.x+localUv.y,localUv.y-localUv.x+localUv.z)*373.;
    float s=sin((w.x+w.y)*3.14159);
    float aa=1.-smoothstep(.6,2.,max(fwidth(w.x),fwidth(w.y)));
    float c=.5+.5*cos(w.x*3.14159)*cos(w.y*3.14159);
    diffuseColor.rgb*=.429+mix(.42,.5*c+.195*s,aa);
  `)},{hide:t,alloy:i,plastic:n,fabric:s,glow:a,weave:o}}var ff=[[2105639,3158329,12794145,10297625],[2632494,2830647,11172430,11251379],[2368810,3290425,11843773,3697065],[2434603,3356218,14407361,14246952],[1646371,2370865,9543075,4110017]],EM=[[-.274,-.506,.183,-.341],[-.286,-.526,.179,-.32],[-.292,-.499,.187,-.397],[-.274,-.483,.179,-.289],[-.334,-.472,.157,-.301]],lf=()=>({hide:new Ks,alloy:new Ks,plastic:new Ks,fabric:new Ks,glow:new Ks,weave:new Ks});function hf(r,e,t){for(let i of Object.keys(r))r[i].add(e,t[i],{receive:i!=="glow",layer:ac})}function Ap(r,e,t,i,n,s){let{plastic:a,alloy:o}=r;if(s===0||s===3){a.sphere(e,t,i-.015,n*1.063,n*1.063,.028,xn),o.bezel(e,t,i+.002,n,n,.0055,Dn),a.bezel(e,t,i+.003,n*.845,n*.845,.006,Rp);for(let c=-3;c<=3;c++){let l=c*n*.21,h=H(.01,Math.sqrt((n*.86)**2-l*l));a.box([e,t+l,i+.007],h*2,.0036,.012,2698289)}o.pill(e,t,i+.013,.026,.007,.006,.002,Dn)}else{a.pill(e,t,i,.156,.055,.026,.009,724498);for(let c=-2;c<3;c++)a.box([e,t+.0094*c,i+.013],.15,.0028,.007,3685443);o.box([e,t,i+.019],.04,.006,.004,Dn)}}function RM(r,e,t){let{hide:i,alloy:n,plastic:s,weave:a,glow:o,fabric:c}=r,l=e===0||e===4,h=p=>{let g=t*ie(p),x=t*le(p);return l&&(x=H(x,-t*.807)),e===4&&(x=te(x,t*.876)),e===1&&(x=H(x,-t*.909)),[g,x,.0025*le(p*2)]},f=Array.from({length:78},(p,g)=>h(Ce*g/78));i.path(f,l?.0188:.0173,2500138,164,22,!0);for(let p of[-1,1]){let g=[];for(let m=0;m<=18;m++)g.push(h(p*(1.13+m*.048)));i.path(g,.0208,1711392,48,16),i.sphere(p*(t-.016),.041,0,.021,.04,.019,Lr,-p*.335);let x=p*.083;n.pill(p*t*.618,-.007,-.004,t*.717,.05,.016,.008,6515312,0,x),s.pill(p*t*.61,-.005,.003,t*.703,.046,.02,.008,xn,0,x);for(let m=-1;m<=1;m++){let b=p*(t*.583+.015*m);s.pill(b,.002,.016,.013,.019,.008,.003,3487033,0,x),o.box([b,.003,.0205],.0058,.0017,.001,14214892)}n.pill(p*t*.58,-.019,.016,.029,.004,.004,.001,8752790,0,x),e!==1&&(n.pill(p*(t-.049),.028,-.076,.025,.109,.014,.008,6646128,.07,-p*.186),o.box([p*(t-.057),.066,-.064],.011,.002,.001,15658734),p===1&&o.box([p*(t-.057),.066,-.064],.002,.011,.001,15658734))}let u=l?t*.84:t;if(e!==1)for(let p of[-1,1])n.pill(.024*p,-u*.536,-.009,.033,u*.882,.014,.005,Dn,.07,p*.148),a.pill(.024*p,-u*.526,.001,.027,u*.891,.014,.005,3421500,.07,p*.148);let d=e===2?.073:.067;if(i.pill(0,-.006,.023,d*2.12,.119,.069,.033,2698033,-.044),e!==1&&n.bezel(0,.002,.059,.028,.028,.0026,Dn),e===0||e===3||e===4){let p=ff[e][3];for(let g=0;g<188;g++){let x=g/188*Ce,m=h(x),b=h(x+.022);for(let v of[m,b])v[0]*=.93,v[1]*=.93,v[2]+=.0147;i.pipe(m,b,88e-5,p,4)}}if(e===0){a.pill(0,t,.002,.156,.041,.041,.018,3357505);for(let p=-2;p<=2;p++)s.sphere(p*.021,t,.022,.005,.004,.001,4342600);n.bezel(-.104,-.041,.012,.017,.017,.003,Dn),s.sphere(-.104,-.041,.014,.016,.016,.004,12722976)}for(let p of[-1,1]){let g=p*(t+.012),x=2370098;c.sphere(g,.016,.016,.042,.061,.031,x,p*.251),c.sphere(g-p*.019,.028,.033,.026,.047,.016,3356475,-p*.41),c.sphere(g+p*.015,-.041,.031,.045,.059,.037,x,p*.35),c.sphere(g+p*.022,-.072,.046,.046,.046,.039,1317409,p*.4);for(let m=0;m<4;m++){let b=.049-m*.022;c.sphere(g-p*.007,b,-.01,.03,.014,.018,x,p*.12),c.sphere(g+p*.023,b,.026,.016,.011,.018,xn,-p*.18)}c.sphere(g-p*.043,.024,.028,.015,.038,.018,2435377,-p*.59),c.sphere(g-p*.057,.044,.019,.016,.019,.017,2172462,-p*.5),c.path([[g+p*.022,.058,.03],[g,.024,.049],[g+p*.008,-.008,.052],[g+p*.025,-.052,.069]],.0015,10921898,20),c.pill(g+p*.019,-.057,.064,.061,.024,.021,.007,1119773,.23,.28*p),c.pill(g+p*.019,-.058,.075,.041,.006,.002,.0015,ff[e][3],.18,.28*p),c.sphere(g+p*.041,-.126,.095,.058,.09,.068,1054239,p*.28)}}function CM(r,e,t,i,n,s){let{hide:a,plastic:o,alloy:c,glow:l,weave:h}=r,[f,u,d,p]=ff[e],g=e===1,x=e===2?.982:e===0?.91:e===4?.876:.894,m=[[-1.181,.016],[-1.087,.033],[-.926,.039],[-.816,.036],[-.723,.023],[-.676,.009],[-.659,-.018],[-.655,-.05],[-.658,-.087],[-.634,-.106],[-.643,-.143],[-.679,-.245],[-.824,-.39],[-1.06,-.345]];for(let v=0;v<40;v++){let y=(T,A)=>{let[_,w]=m[A];return[t+T*x,i+w-T*T*.024,_+.215*T*T]},M=v/20-1,S=M+.05;for(let T=1;T<m.length;T++){let A=y(M,T-1),_=y(M,T),w=y(S,T),E=y(S,T-1),R=T<6?u:T===8?d:T===9?Rp:f,I=T===8&&e!==1?h:a,L=I.count;I.face(A,E,w,_,R);for(let D=0;D<4;D++){let U=(L+D)*3;I.U[(L+D)*2]=I.P[U]*3.15,I.U[(L+D)*2+1]=(I.P[U+1]+I.P[U+2])*2.76}}}for(let[v,y,M,S]of[[-.702,.019,.0013,p],[-.65,-.05,.004,Dn],[-.627,-.107,.002,e===2||e===4?p:7435895]]){let T=[];for(let _=-12;_<=12;_++){let w=_/12;T.push([t+w*x,i+y-w*w*.024,v+.215*w*w])}(M>.003?c:e===2||e===4?l:a).path(T,M,S,88,5)}let b=(v,y,M,S,T,A,_=0,w=!1)=>{let E=new cf(e,v);s.push(E);let R=new Je(w?new ha(T*.5,64):new Tt(T,A),E.material);R.rotation.x=_,R.position.set(y,M,S),n.add(R)};for(let v of[-1,1]){let y=t+v*.352;o.pill(y,i+.038,-.958,.488,.01,.073,.004,xn);for(let M=0;M<6;M++)o.box([y,i+.044,-.984+M*.0105],.463,.003,.0034,3224374);g||Ap(r,t+v*(x-.145),i-.056,-.482,.057,e)}if(!g){let v=e===4,y=v?-.184:e===0?-.206:e===2?-.233:-.22,M=v?-.657:e===0?-.632:-.654,S=e===0?.344:e===3?.201:e===4?.37:.394,T=e===3?.13:e===0?.144:.155;if(e===3)o.sphere(0,y,M-.012,.11,.081,.045,xn),c.bezel(0,y,M+.019,.097,.071,.004,Dn);else{a.pill(0,y,M-.05,S+.052,T+.052,.118,.024,Lr,-.063),o.pill(0,y,M+.012,S+.022,T+.026,.036,.014,1185050,-.055);let A=[[-S*.626,i+.009,M+.059],[-S*.542,y+T*.53,M+.078],[-S*.38,y+T*.595,M+.082],[0,y+T*.622,M+.084],[S*.38,y+T*.595,M+.082],[S*.542,y+T*.53,M+.078],[S*.626,i+.009,M+.059]];for(let _=0;_<A.length-1;_++){let w=A[_],E=A[_+1],R=_===0||_===5?.014:0,I=D=>[D[0]*1.07,D[1]-.045-R,D[2]-.238];a.face(w,I(w),I(E),E,2303276);let L=D=>[D[0]*.98,i-.104,D[2]-.059];(_===0||_===5)&&o.face(w,L(w),L(E),E,1053206)}a.path(A,.0118,Lr,53,14),a.path(A.map(([_,w,E])=>[_,w+.003,E+.0116]),92e-5,p,64,5)}e===3?(o.pill(0,y,M+.022,.187,.117,.027,.012,xn),b(!1,0,y,M+.038,.182,.108)):b(!1,0,y,M+.034,S,T,-.058)}if(e===1||e===2||e===4){let v=e===1?-.232:e===2?-.217:-.215,y=t+(e===2?.006:e===1?-.015:.025),M=e===1?-.537:-.59,S=e===1?.334:e===2?.337:.31,T=e===1?.212:.141;c.pill(y,v,M-.016,S+.026,T+.027,.026,.014,Dn,-.135),o.pill(y,v,M,S+.024,T+.025,.023,.011,658188,-.135),b(!0,y,v,M+.0129,S,T,-.135),e===1&&(o.pill(t,i-.017,-.636,1.248,.019,.072,.009,xn),c.pill(t,i-.029,-.607,1.22,.005,.014,.002,9671049))}if(e===3){let v=i+.017,y=-.641;o.sphere(t,v,y-.049,.151,.151,.091,Lr),c.bezel(t,v,y+.041,.138,.138,.009,Dn),l.bezel(t,v,y+.047,.13,.13,.0027,11828033),b(!1,t,v,y+.052,.254,.254,0,!0);for(let M of[-1,1])Ap(r,t+M*.211,i-.031,-.615,.049,e)}if(e===0){for(let v=0;v<3;v++)Ap(r,t+(v-1)*.112,i+.002,-.605,.049,e);h.pill(t,i-.083,-.586,.318,.061,.041,.017,3553343);for(let v=0;v<9;v++)o.pill(t+(v-4)*.03,i-.078,-.561,.026,.023,.014,.006,v===4?11871260:1842722)}}function IM(r,e,t,i){let{hide:n,plastic:s,alloy:a,glow:o,weave:c}=r,l=t===2?.97:t===0?.915:.865,h=t===0,f=ff[t];for(let d of[-1,1]){let p=e+l*d,g=(y,M,S)=>[p-d*y,M,S],x=g(.041,i-.073,-.975),m=g(.096,.088,-.51),b=g(.156,.276,-.264),v=g(.185,.297,-.105);n.path([x,m,b,v],h?.042:.056,3026738,34,12),s.path([x,m,b,v].map(([y,M,S])=>[y+.04*d,M,S-.016]),.039,xn,32,8),n.path([x,m,b,v].map(([y,M,S])=>[y-.012*d,M,S+.041]),.008,2303787,28,6),n.pill(p,i-.194,-.028,.165,.41,1.651,.043,1580066),s.pill(p-.064*d,i-.012,-.036,.084,.051,1.36,.021,xn),a.box([p-d*.082,i+.007,-.021],.009,.005,1.31,5396833),c.pill(p-d*.088,i-.047,-.078,.023,.039,1.34,.009,3487803),o.box([p-d*.092,i-.074,-.013],.011,.0021,1.131,f[3]),a.pill(p-.127*d,i-.129,-.422,.063,.034,.18,.011,Dn),s.pill(p-.132*d,i-.134,-.427,.069,.023,.122,.009,xn)}let u=h?.259:.276;n.pill(e,u,-.207,l*1.75,.104,.175,.04,1317154),h||n.pill(e,u+.035,.363,l*1.81,.099,1.28,.037,Lr)}function PM(r,e){let t=ci(256,256,n=>{if(n.fillStyle=r===0?"#f4b82d":r===2?"#0d1115":"#24272c",n.beginPath(),n.arc(128,128,124,0,Ce),n.fill(),n.textAlign="center",n.textBaseline="middle",r===2){n.fillStyle="#fff",n.beginPath(),n.arc(128,128,80,0,Ce),n.fill();for(let s of[0,pe])n.fillStyle="#3081c0",n.beginPath(),n.moveTo(128,128),n.arc(128,128,79,s,s+pe*.5),n.closePath(),n.fill();n.font="bold 28px Arial",n.fillStyle="#eee",n.fillText("B M W",128,29)}else n.fillStyle=r===0?"#181916":"#e8e8e8",n.font="bold "+[76,88,50,64,49][r]+"px Arial",n.fillText(["458","T","","MINI","2008"][r],128,128)}),i=new Je(new ha(r===1?.024:.026,34),new Vt({map:t}));return i.position.set(0,.002,.0604),i}var Ep=new k;function LM(r,e){e.body.updateWorldMatrix(!0,!0);let t=e.body.matrixWorld.clone().invert();e.body.traverse(i=>{if(!i.isMesh||!["paint","darks","metals","lens"].includes(i.material.name))return;let n=i.geometry,s=n.attributes.position,a=t.clone().multiply(i.matrixWorld),o=n.index?.array||Array.from({length:s.count},(d,p)=>p),c=[],l=[-1.102,-1.075,-1.211,-.911,-1.167][e.i],h=d=>(Ep.fromBufferAttribute(s,d).applyMatrix4(a),Ep.z<l&&Ep.y>.32);for(let d=0;d<o.length;d+=3)(h(o[d])||h(o[d+1])||h(o[d+2]))&&c.push(o[d],o[d+1],o[d+2]);if(!c.length)return;let f=n.clone();f.setIndex(c);let u=new Je(f,i.material);u.applyMatrix4(a),u.receiveShadow=!0,r.add(u)})}var uf=class{constructor(e,t,i){let n=this.i=e.i,s=e.meta.eye;this.mat=AM(t.tex);let a=this.main=new ht,o=this.root=new ht;e.root.add(a),a.add(o),o.position.set(s[0],s[1]+.046,s[2]);let c=-s[0],l=[-.278,-.284,-.304,-.308,-.296][n],h=lf();this.displays=[],CM(h,n,c,l,o,this.displays),IM(h,c,n,l);let f=this.mirrors=new ht,u=lf();o.add(f);let d=(T,A,_,w,E,R,I=!1)=>{let L=new Je(new Tt(w,E),this.silver);L.position.set(T,A,_),L.rotation.y=R,L.scale.x=-1,f.add(L);let D=L.geometry.attributes.uv;for(let U=0;U<D.count;U++){let V=D.getX(U),O=D.getY(U);D.setXY(U,I?.55+.447*V:.104+.792*V,I?.099+.837*O:.066+.882*O)}},p=.385;this.silver=new mt({map:i,color:14475233,side:rt}),u.plastic.path([[p+.054,.278,-.536],[p+.019,.185,-.626],[p,.129,-.627]],.012,Lr),u.plastic.pill(p,.141,-.598,.291,.099,.048,.017,723981),d(p-.016,.137,-.572,.256,.074,0);let g=-.657;u.plastic.pill(g,-.114,-.748,.25,.129,.111,.047,xn),u.plastic.pill(g+.076,-.172,-.759,.172,.064,.104,.021,Lr),d(g+.048,-.106,-.679,.189,.091,0,!0),hf(u,f,this.mat),hf(h,o,this.mat);let x=this.pivot=new ht,m=this.wheel=new ht,[b,v,y,M]=EM[n];x.position.set(0,b,v),x.rotation.x=M,o.add(x),x.add(m);let S=lf();RM(S,n,y),hf(S,m,this.mat),this.mark=PM(n,y),m.add(this.mark),this.windshield=DM(o,this.mat,l),LM(a,e),a.traverse(T=>T.layers.set(ac))}update(e,t,i){let n=e.p,s=this.windshield;s.phase=t*5.14;let a=e.config.weather===2&&n.cover<.72;for(let c of s.blades)c.rotation.z=a?.054+.831*(1-le(s.phase)):.013;this.wheel.rotation.z=-Y(n.steer*13.05+n.input*.168,-1.89,1.89);let o=e.config.time>3;for(let c of this.displays)c.update(e,o);this.mirrors.visible=!!i,this.silver.color.setScalar(o?.83:.693),this.mat.glow.color.setScalar(o?.83:.525)}dispose(){this.mark.material.map.dispose(),this.mark.material.dispose();for(let e of this.displays)e.dispose();this.silver.dispose(),Object.values(this.mat).forEach(e=>e.dispose()),this.main.traverse(e=>e.geometry?.dispose()),this.main.removeFromParent()}};function DM(r,e,t){let i=new ht;i.position.set(0,t-.019,-1.108),i.rotation.x=.838,r.add(i);let n=[];for(let s=0;s<2;s++){let a=new ht,o=lf();i.add(a),a.position.set(s?.354:-.313,0,0);let c=o.plastic,l=o.alloy;c.sphere(0,0,.003,.024,.024,.011,1316377),c.path([[0,0,0],[.09,.009,.013],[.156,.011,.019],[.309,.006,.033],[.437,0,.017]],.0051,xn,21,7),l.path([[.027,0,0],[.09,.009,.01],[.174,.011,.015]],.0019,7369072,12,5),c.pill(.433,0,.009,.565,.008,.013,.003,Rp),l.pill(.433,0,0,.561,.0067,.007,.002,3751493),c.pill(.436,0,.013,.067,.012,.027,.004,1514273);for(let h of[-1,1])c.path([[.434,0,.015],[.434+h*.106,0,.019],[.434+h*.202,0,.008]],.004,1382169,14,6);hf(o,a,e),n.push(a)}return{group:i,blades:n,phase:0}}var Cp=new Map;function Cg(r){if(Cp.has(r))return Cp.get(r);let e=ci(2048,768,(t,i,n)=>{function s(a,o=2.15,c="#11141a",l=!0){let h=new Path2D(a);t.lineCap="round",t.lineJoin="round",l&&(t.save(),t.translate(.42,1.65),t.strokeStyle="rgba(255,255,255,.51)",t.lineWidth=o*.85,t.stroke(h),t.restore()),t.lineWidth=o,t.strokeStyle=c,t.stroke(h)}if(r===1){t.scale(i/1320,n/520),s("M332 208 C345 226 420 332 435 403 L920 405 M604 218 Q621 271 627 396 M911 230 Q926 249 921 303 L919 390 Q918 405 909 405",2.6,"#222328"),s("M607 229 C588 187 586 151 575 112",27,"#191b21",!1),s("M256 164 C316 147 405 121 496 114 Q586 107 680 122 Q794 137 910 222 L886 231 Q565 216 327 198 Q287 193 256 164 Z",9,"#1e2027"),s("M409 397 Q660 385 954 402",3.1,"#303139"),s("M413 407 L951 410",5,"#25272d",!1),s("M86 319 Q200 336 222 319 M1147 341 L1247 350 M175 226 Q215 220 260 217 M893 230 C921 232 1022 243 1109 252",1.9,"#33383a"),s("M109 254 Q93 286 105 317 M235 209 Q194 228 194 266",1.63);for(let[a,o]of[[372,232],[664,249]])t.save(),t.translate(a,o),t.rotate(.048),t.fillStyle="rgba(0,0,0,.61)",t.beginPath(),t.roundRect(-14,-3.2,47,8.6,3.6),t.fill(),t.restore()}else r!==0&&(t.scale(i/680,n/268),r===3&&(s("M269 122 Q262 147 268 192 Q269 199 275 199 L418 202 Q426 202 425 197 L421 123",1.39),s("M158 115 L179 75 L366 73 L404 122 Z M272 118 L272 75",5.8),s("M135 120 L404 124 M426 127 L448 132 L469 156",1.65,"#34373c"),s("M269 118 L273 77",10)),r===4&&(s("M183 91 Q209 125 219 184 L318 184 L446 189 Q454 179 453 145 L450 112 M310 99 L316 123 L317 184",1.38),s("M185 90 L216 61 L366 59 L444 111 M215 63 L220 93 M313 101 L300 57",4.7,"#111721"),s("M87 138 L108 134 M550 133 L592 144",1.27)),r===2&&(s("M177 85 Q160 112 172 132 M307 89 Q319 117 312 196 M456 103 Q463 149 456 197 M222 196 L456 197",1.11,"#16181a"),s("M443 102 L119 84 M307 92 L288 30 M171 83 L194 37",4.4,"#10131a",!1)))});return Cp.set(r,e),e}var df;function Ig(){return df||(df=ci(1024,1024,(r,e,t)=>{r.translate(e*.5,t*.5),r.fillStyle="#242528",r.fillRect(-512,-512,1024,1024);function i(s,a,o){r.beginPath(),r.arc(0,0,s,0,Ce),r.lineWidth=a,r.strokeStyle=o,r.stroke()}for(let s=334;s<498;s+=4)i(s,.88,"#313338");for(let s of[355,367,385,393,458,467,481])i(s,3,"#111314"),i(s+2,1.8,"#4f5154");for(let s=0;s<250;s++)r.rotate(Ce/250),r.fillStyle=s%2?"#191c1f":"#101213",r.fillRect(-1,467,2,16),s%16===0&&r.fillRect(-6,385,12,8);function n(s,a,o){let c=o*.674/422;r.save(),r.rotate(a-(s.length-1)*c*.5),r.textAlign="center",r.textBaseline="middle",r.font="italic 900 "+o+"px Arial";for(let l of s)r.fillStyle="#101113",r.fillText(l,1,-418.5),r.fillStyle="#545558",r.fillText(l,0,-422),r.rotate(c);r.restore()}n("R A I N L I N E",-.1,44),n("SPORT   •   RADIAL",pe,32),n("TUBELESS  XL",pe*.5,17),n("EXTRA LOAD",pe*1.5,19)}),df)}function Pg(r){let e=r.body,t=new k;e.updateWorldMatrix(!0,!0);let i=e.matrixWorld.clone().invert();if(e.traverse(n=>{if(!n.isMesh||!["paint","glass","wheeltrim","metals","lens"].includes(n.material.name))return;let s=n.geometry;if(s.attributes.shellCoord)return;let a=n.material.name==="wheeltrim",o=a?n.parent.matrixWorld.clone().invert():i.clone();o.multiply(n.matrixWorld);let c=s.attributes.position,l=new Ft(new Float32Array(c.count*3),3);for(let h=0;h<c.count;h++)t.fromBufferAttribute(c,h).applyMatrix4(o),a&&t.divideScalar(r.meta.hubs[n.parent.name]?.[1]||.345),l.setXYZ(h,t.x,t.y,t.z);s.setAttribute("shellCoord",l)}),r.i===1){let n=new be,s=new be;for(let a of[-1,1])for(let o of[0,1]){let c=(a>0?0:.004)+(o?.889:.877),l=o?.875:.943,h=o?-.013:1.156,f=(u,d,p)=>[a*(c+p+d*(o?.025:-.017)),l+u+.049*d,h+d];n.beam(f(0,-.086,0),f(0,.081,0),.018,.024,1382172),n.beam(f(0,.024,.001),f(.009,.08,.001),.022,.0028*10,1645344),s.beam(f(.004,-.079,.01),f(.004,.078,.01),.0021,.0052,6975087)}n.add(r.root,new At({vertexColors:!0,metalness:.59,roughness:.23})),s.add(r.root,new At({vertexColors:!0,metalness:.88,roughness:.18}))}}var pf=class{constructor(e,t){let i=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float");this.cube=new ia(256,{type:i?qn:Ti,generateMipmaps:!0,minFilter:zi}),this.eye=new ta(.17,3600,this.cube),this.eye.layers.set(0),this.eye.layers.enable(3),this.eye.layers.enable(12),this.eye.coordinateSystem=e.coordinateSystem,this.eye.updateCoordinateSystem(),this.phase=0,this.station=NaN,this.weather="",this.u={localEnvironment:{value:this.cube.texture},amount:{value:0},water:t.u.uWet,rain:t.u.uRain},this.prev=NaN}draw(e,t,i,n,s,a,o,c){let l=s.time*10+s.weather;if(a===1&&!o){this.u.amount.value=0,this.station=NaN;return}let h=a>3?384:a>2?256:128,f=!(Math.abs(this.station-i.s)<40)||l!==this.weather;if(h!==this.cube.width&&(this.cube.setSize(h,h),f=!0),c<this.last&&(f=!0),!f&&Math.abs(i.s-this.prev)<.5&&c-this.last<.5||!f&&a<=2&&c-this.last<.072)return;this.last=c,this.prev=i.s,this.u.amount.value=1,this.weather=l,a>=3?(this.eye.layers.enable(10),this.eye.layers.enable(3)):(this.eye.layers.disable(10),this.eye.layers.disable(3)),this.eye.position.set(n.x,n.y+1.14,n.z),this.eye.updateMatrixWorld();let u=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1;let d=this.cube.texture;d.generateMipmaps=!1;let p=f?6:a===4?2:1;for(let g=0;g<p;g++){let x=f?g:[0,1,5,4,2][this.phase++%5];g===p-1&&(d.generateMipmaps=!0),e.setRenderTarget(this.cube,x),e.render(t,this.eye.children[x])}e.setRenderTarget(null),this.station=i.s,e.shadowMap.autoUpdate=u}nearby(e){for(let t of["paint","glass"]){let i=e.materials[t];if(!i)continue;let n=t==="paint"?.118:.315;i.envMapIntensity=.78,i.customProgramCacheKey=()=>"moving-car-"+t,i.onBeforeCompile=s=>{Object.assign(s.uniforms,this.u),s.fragmentShader=`uniform samplerCube localEnvironment; uniform float amount;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 n=inverseTransformDirection(normal,viewMatrix);
     vec3 eye=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
     vec3 r=reflect(-eye,n);
     float weight=pow(clamp(1.-dot(eye,n),.0,1.),4.);
     float seen=(1.-smoothstep(16.,42.,length(vViewPosition)))*amount;
     vec3 e=textureLod(localEnvironment,r,1.65).rgb;
     e=mix(vec3(.035,.036,.042),e,smoothstep(-.36,-.09,r.y));
     float coat=seen*mix(${n.toFixed(3)},.62,weight);
     outgoingLight=mix(outgoingLight,e,coat);
     #include <opaque_fragment>`)}}}apply(e){Pg(e);let t=e.materials;for(let i of["paint","glass","metals","lens","wheeltrim"]){let n=t[i];if(!n?.isMeshStandardMaterial)continue;let s=i==="glass"||i==="lens",a=i==="paint",o=i==="wheeltrim",c=s?.47:a?.162:o?.08:.32;n.envMapIntensity=a?.56:s?.29:.85,a&&(n.clearcoatRoughness=.114,n.roughness=.267,n.metalness=.302),n.customProgramCacheKey=()=>"local-coat-"+i,n.onBeforeCompile=l=>{Object.assign(l.uniforms,this.u,{dents:{value:e.bodywork.marks},stamp:{value:Cg(e.i)},rubber:{value:Ig()}}),l.vertexShader=`attribute vec3 shellCoord; varying vec3 vSheet;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vSheet=shellCoord;
    `),l.fragmentShader=`uniform samplerCube localEnvironment;
     uniform sampler2D stamp,rubber;
     uniform vec4 dents[4];
     uniform float water,amount,rain;
     varying vec3 vSheet;
     float coatHash(vec3 p){
      vec3 a=fract(p*vec3(.1213,.1557,.1359));a+=dot(a,a.zxy+29.77);
      return fract(a.z*(a.x+a.y));
     }
     vec3 bead(vec3 xyz,float rate,float wet){
      vec3 p=xyz*rate,id=floor(p);
      float a=coatHash(id);
      vec3 offset=vec3(a,coatHash(id.yzx+2.),coatHash(id.zxy+5.))-.5;
      vec3 diff=fract(p)-.5-offset*.57;
      float size=.025+.163*wet*a;
      float d=length(diff);
      return diff*(1.-smoothstep(size*.78,size,d))*step(.29,a)*2.7;
     }
    `+l.fragmentShader.replace("#include <opaque_fragment>",`
      if(amount>.0){
       vec3 N=inverseTransformDirection(normal,viewMatrix);
       vec3 V=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
       float facing=max(.0,dot(V,N));
       float edge=pow(1.-facing,4.5);
       float closeUp=1.-smoothstep(2.3,7.6,length(vViewPosition));
       float wet=water*.52+rain*.42;
       float glitter=(coatHash(floor(vSheet*390.))-.5)*closeUp;
       vec3 droplet=vec3(0.);
       if(wet>.12&&closeUp>.0){
        droplet=bead(vSheet,47.,wet)+bead(vSheet,98.,wet)*.71;
        droplet*=wet*closeUp;
       }
       vec3 bent=normalize(N+droplet+glitter*.003);
       vec3 R=reflect(-V,bent);
       float level=${a?".43+roughnessFactor*1.44+abs(glitter)*.37":s?".52":"1.58"};
       vec3 world=textureLod(localEnvironment,R,level).rgb;
       vec3 floorColor=vec3(.049,.055,.059)*(1.-water*.48);
       world=mix(world,floorColor+.041*world,1.-smoothstep(-.36,-.064,R.y));
       float glancing=mix(${c.toFixed(3)},1.,edge);
       vec3 signal=world*mix(vec3(1.),diffuseColor.rgb,${a?".21":".061"});
       float amountReflected=glancing*${a?".52":s?".696":".36"};
       outgoingLight=outgoingLight*(1.-amountReflected*${a?".85":".53"})+signal*amountReflected;
       outgoingLight+=glitter*${a?".032":".002"}*outgoingLight;
       outgoingLight+=length(droplet)*signal*.41;
       ${a?"outgoingLight*=vec3(1.057,1.026,1.02);":""}
       ${s?"diffuseColor.a=min(1.,diffuseColor.a+edge*.34);":""}
      }
      ${a||i==="glass"?`
      vec2 projected=vec2(.5-vSheet.z/5.28,(vSheet.y+.21)/2.08);
      float sideArea=smoothstep(.612,.726,abs(vSheet.x));
      vec4 panel=texture2D(stamp,projected);
      vec3 recess=mix(.11*outgoingLight,min(outgoingLight*1.26+.037,panel.rgb),smoothstep(.025,.18,panel.g));
      outgoingLight=mix(outgoingLight,recess,sideArea*panel.a*.916);
      `:""}
      ${a?`
      for(int j=0;j<4;j++){
       vec4 mark=dents[j];
       if(mark.w<.12)continue;
       vec3 local=vSheet-mark.xyz;
       vec2 q=vec2(j>=2?local.z:local.x,local.y+.057*local.x+.081*local.z);
       float back=j>=2?abs(local.x):abs(local.z);
       float abrasion=(1.-smoothstep(.135,.395,back))*(1.-smoothstep(.026,.716,length(q*vec2(.715,2.34))))*mark.w;
       float fleck=coatHash(floor(vSheet*vec3(91.,188.,111.)));
       float line=coatHash(vec3(floor(q.y*144.+.85*sin(q.x*6.)),float(j),3.));
       float stain=clamp((.24+line*.86+fleck*.36)*abrasion,0.,1.);
       float scratch=step(.739,stain)*step(.37,fleck);
       vec3 scuff=mix(vec3(.086,.065,.048),vec3(.49,.496,.47),step(.74,line))*(.47+fleck*.48);
       outgoingLight=mix(outgoingLight*(1.-.47*stain),scuff,clamp(.165*stain+.51*scratch,.0,.72));
      }
      `:""}
      ${o?`
      float r=length(vSheet.yz);
      float mask=1.-smoothstep(.036,.10,diffuseColor.g);
      float tire=mask*smoothstep(.626,.723,r);
      vec3 logo=texture2D(rubber,vSheet.zy*.50+.5).rgb;
      float grooves=1.-smoothstep(.06,.197,abs(fract(vSheet.x*10.7)-.5));
      float tread=mix(1.,.58,grooves*smoothstep(.93,1.,r));
      vec3 shadeTire=(.135+logo*.48)*outgoingLight+logo*.236+vec3(.0024,.0028,.0034);
      outgoingLight=mix(outgoingLight,shadeTire*tread,tire);
      if(r<.615&&diffuseColor.g>.11)outgoingLight*=.78+.08*sin(317.*r);
      `:""}
      #include <opaque_fragment>`)}}}};var Va=k,Dg=new Va,VC=new Va,Lp=new Va(0,1,0),Ha=new Va,Ip=new Va,Pp=new Va,oc=new ln,As=new xt,Lg=new xt,gf=[{name:"自动",ratio:1,res:1536,shadows:!0,view:935},{name:"流畅",ratio:.92,res:1110,shadows:!1,view:680},{name:"均衡",ratio:1.25,res:1600,shadows:!0,view:885},{name:"精细",ratio:1.75,res:2180,shadows:!0,view:1120},{name:"极致",ratio:2,res:3100,shadows:!0,view:1450}],kg=gf.map(r=>r.name),bf=["追尾视角","驾驶位","引擎盖","远景跟车"],Dr=()=>matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&innerWidth<1280;var mf=(r,e,t)=>{r.position.set(...e),r.up.copy(Lp),r.lookAt(Dg.set(...t))},xf=class{constructor(e,t){this.canvas=e,this.scene=new sa;let i=this.r=new ah({canvas:e,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1,preserveDrawingBuffer:!1});i.info.autoReset=!1,i.outputColorSpace=Ut,i.toneMapping=xl,i.toneMappingExposure=1.07,i.shadowMap.type=cl,i.autoClear=!0,this.cam=new ni(54,1,.095,10500),this.cam.layers.enableAll(),this.cam.layers.disable(Ah),this.refCam=new ni,this.refCam.layers.enable(ap),this.refCam.layers.enable(pn),this.refCam.layers.enable(Dt),this.refCam.layers.enable(Ra),this.refTarget=new Ii(768,384,{type:Ti,depthBuffer:!0}),this.refTarget.texture.colorSpace=Ut,this.refTarget.texture.generateMipmaps=!0,this.refTarget.texture.minFilter=zi,this.mirrorCam=new ni(28,3.91,.38,1980),this.mirrorCam.layers.enable(qs),this.mirrorCam.layers.enable(Wo),this.mirrorCam.layers.enable(In),this.mirrorCam.layers.enable(Ah),this.mirrorCam.layers.enable(pn),this.mirrorCam.layers.enable(Zt),this.mirrorCam.layers.enable(Dt),this.mirrorTarget=new Ii(448,116),this.mirrorTarget.texture.colorSpace=Ut,this.mirrorScene=new sa,this.mirrorScreen=new xs(-1,1,1,-1,0,2),this.mirrorScreen.position.z=1;let n=new Je(new Tt(2,2),new mt({map:this.mirrorTarget.texture,toneMapped:!1,side:rt}));n.scale.x=-1,this.mirrorScene.add(n),this.lens=new rf(i),this.rain=new sf(t,this.scene),this.motion=0,this.frame=0,this.time=0,this.deg=.243,this.radius=6.75,this.raise=.118,this.rear=!1,this.quality=2,this.fps=60,this.auto=1,this.smooth=0,this.rotate=0,this.carChange=0,this.photo=!1,this.look=0,this.lastMenu=!1,this.cd=0,addEventListener("resize",()=>this.resize()),this.resize()}async init(e,t){let i=(h,f)=>h.then(u=>(t(f),u));this.compact=Dr()&&e.quality<3||e.quality===1;let[n,s,a,o,c,l]=await Promise.all([i(h1(),.11),i(p1(this.compact),.17),i(pg(),.14),i(k1(),.06),i(U1(),.1),i(Yo(e.car),.14)]);r1(),this.meta=o,this.road=n,this.mat=new uh(s),this.mat.compact=this.compact,this.lighting=new dh(this.scene,this.mat),this.probe=new pf(this.r,this.mat),this.viaduct=new $h(this.scene,n,this.mat),this.bridge=new Jh(this.scene,n,this.mat),this.city=new jh(this.scene,n,a,this.mat),this.fleet=new Th(this.scene,c,o,this.mat),this.fleet.probe=this.probe,this.showroom=new Ys(this.road,{...e,stage:1,dir:1,traffic:1,police:!1,time:4,mode:0,rivals:0}),this.showroom.p.s=8851,this.showroom.p.dir=-1,this.showroom.p.x=5.25,this.showroom.traffic.list=[],t(.1),this.setQuality(e.quality),this.opt=e,this.lighting.set(e),await this.choose(e.car,e.paint),this.viaduct.move(8851,!0),this.city.move(8851,!0,this.quality===1,0),t(.1),this.ready=!0,this.details=new hh(this.mat),requestAnimationFrame(()=>this.details.enable(!this.compact))}async choose(e,t=0){let i=++this.carChange,n=Ot[e].paint[t]||Ot[e].paint[0];if(this.car&&this.car.i===e){this.car.paint(n);return}let s=await Yo(e);i===this.carChange&&(this.interior&&(this.interior.dispose(),this.interior=null),this.car&&this.car.dispose(),this.car=new ka(s,e,this.meta,{color:n,plateNumber:e}),this.probe.apply(this.car),this.scene.add(this.car.pivot),this.showroom&&Object.assign(this.showroom.p,{w:Ot[e].w,l:Ot[e].l,c:Ot[e]}))}setQuality(e){this.index=e,this.compact=Dr()&&e<3||e===1,this.details?.enable(!this.compact),this.mat&&(this.mat.compact=this.compact);let t=e||(Dr()?2:3);if(this.quality=t,this.auto=1,this.cd=3.5,this.r.shadowMap.enabled=gf[t].shadows,this.city&&(this.city.lightweight=t<=2),this.mirrorTarget.setSize(t>3?872:t>2?665:448,t>3?223:t>2?170:115),this.mirrorCam.far=t<=2?713:1730,this.mirrorCam.updateProjectionMatrix(),t<=2?(this.mirrorCam.layers.disable(Dt),this.mirrorCam.layers.disable(In)):(this.mirrorCam.layers.enable(Dt),this.mirrorCam.layers.enable(In)),this.lighting){let i=this.lighting.key.shadow,n=[1024,512,1024,2048,3072][t];i.mapSize.x!==n&&(i.map?.dispose(),i.map=null,i.mapSize.set(n,n)),this.lighting.key.castShadow=t>=2,this.scene.traverse(s=>{s.material&&!Array.isArray(s.material)&&(s.material.needsUpdate=!0)})}this.viaduct&&(this.viaduct.drawDist=gf[t].view),this.resize()}resize(){let e=H(1,innerWidth),t=H(1,innerHeight),i=gf[this.quality],n=te(devicePixelRatio||1,i.ratio,i.res/H(e,t))*this.auto;this.r.setPixelRatio(H(.53,n)),this.r.setSize(e,t,!1),this.w=e,this.h=t,this.aspect=e/t,this.cam.aspect=e/t,this.cam.updateProjectionMatrix();let s=this.quality===4?1100:this.quality>=3?800:506;this.refTarget.setSize(Te(s*te(1,this.aspect)),Te(s*te(1,1/this.aspect))),this.lens.resize(this.r,this.quality),this.rain.resize(e,t)}configure(e){this.opt=e,this.lighting.set(e),this.index!==e.quality&&this.setQuality(e.quality)}setPlay(e){this.game=e,this.fleet.clear(),this.configure(e.config),this.photo=!1,this.look=0,this.rear=!1,this.motion=0,this.smooth=0,this.viaduct.move(e.start,!0),this.city.move(e.start,!0,this.quality===1,this.time)}resetOrbit(){this.deg=.243,this.radius=6.75,this.raise=.118}showroomView(e,t,i){let n=this.cam,s=this.aspect<.88,a=Ot[this.car.i],o=a.l,c=this.deg+ie(i*.147)*.046,l=this.radius*o/4.52,h=ie(c)*l,f=le(c)*l,u=.344+a.h*.27,d=oe(e,h,u+this.raise*l,f),p=u+.07,g=oe(e,.02,p,.09),x=s?2*Math.atan(2.39/l/this.aspect)*180/pe:Y(61/this.aspect,26,51);n.fov=x,n.clearViewOffset();let m=s?0:this.w*.15,b=s?-this.h*.105:this.h*.054;n.setViewOffset(this.w,this.h,-m,-b,this.w,this.h),mf(n,d,g),n.updateProjectionMatrix()}driverView(e,t,i,n,s){let a=e.p,o=this.cam,c=Y(a.v/69),l=i.view,h=Y(this.aspect,.38,2.55),f=h<1,u=a.vibration*i.shake;if(o.clearViewOffset(),this.photo){o.fov=f?64:47;let b=1.05+this.raise*this.radius,v=oe(t,ie(this.deg)*this.radius,H(.29,b),le(this.deg)*this.radius);mf(o,v,oe(t,0,a.c.h*.56,.07)),o.updateProjectionMatrix();return}if(this.rear){o.fov=57,mf(o,oe(t,.01,2.35,5.8),oe(t,0,.87,-2.23)),o.updateProjectionMatrix();return}let d,p,g=u*.075*ie(n*61)+a.bump*i.shake;this.smooth=It(this.smooth,(a.yaw+a.spin*.43)*.58,10,s),this.motion=It(this.motion,a.lateralAcc,6.8,s);let x=this.look;if(l===0||l===3){let b=l===3,v=(b?10.85:7.37)+c*1.1+(a.c.l-4.53)*.43+(f?1.1:0),y=(b?4.62:2.38)+(a.c.h-1.21)*.57+c*.305+g,M=this.smooth;d=oe(t,-ie(M)*v-this.motion*.031,y,-le(M)*v);let S=b?10:8.6,T=this.road.frame(a.s+a.dir*S,a.dir,a.x),A=oe(t,ie(M)*S+this.motion*.064,1.15,le(M)*S);p=[me(A[0],T.x,.29*(1-B(x)/pe)),A[1]-(b?.89:.87),me(A[2],T.z,.29*(1-B(x)/pe))],o.fov=Y(2*Math.atan(Math.tan(52*pe/360)*1.52/h)*180/pe,44,75)+c*6.15,f&&(o.fov=69+c*6.44)}else{let b=a.yaw+a.spin,v=this.car.meta,[y,M,S]=l===1?v.eye:v.hood;M+=l===1?.046:.15,d=oe(t,y*le(b)-S*ie(b),M+g*.64-a.pitch*S-a.roll*y,-S*le(b)-y*ie(b));let T=18,A=t.slope;p=[d[0]+ie(t.a+b)*T,d[1]+(A-(l===1?.086:.056)+Y(a.pitch,-.08,.09)*.36)*T,d[2]-le(t.a+b)*T],o.fov=f?76:l===1?Y(86/h+11.3,51,76)+c*4.5:52+c*5.24}o.position.set(...d),o.up.copy(Lp),o.lookAt(Ip.set(...p));let m=(a.kick||0)*i.shake;if(m>.008){let b=a.lastHit,v=(e.elapsed-b.at)*53;o.rotateY(-m*(.075*b.side+.026*ie(v*.65))),o.rotateX(m*(.039*b.along+.067*le(v*.52))),o.rotateZ(m*(.073*b.side+.033*ie(v))),o.fov+=m*(l===1?4.22:6.85),o.position.addScaledVector(Pp.set(t.h*b.along+t.c*b.side,.22,-t.c*b.along+t.h*b.side),m*(l===1?.075:.63))}o.rotateOnWorldAxis(Lp,-x*(l===1?.64:1)),o.rotateZ(this.motion*(l===1?.0018:77e-5)*i.shake+u*.004*ie(n*42)),f&&o.rotateX(-.075),o.updateProjectionMatrix()}reflection(e){let t=this.r,i=this.cam,n=this.refCam,s=this.mat.u,a=!!s.uLake.value;for(let[h,f]of[[ph,a||this.quality===4],[In,a||this.quality>=3],[Wo,a||this.quality>=3],[qs,a||this.quality>=2],[Dt,a||this.quality>=3]])f?n.layers.enable(h):n.layers.disable(h);let o=Dg.set(-e.slope*e.h,1,e.slope*e.c).normalize();Ha.set(e.x,e.y+.009,e.z),Pp.copy(i.position).sub(Ha).reflect(o).add(Ha),Ip.set(0,0,-1).applyQuaternion(i.quaternion).add(i.position).sub(Ha).reflect(o).add(Ha),n.position.copy(Pp),n.up.set(0,1,0).applyQuaternion(i.quaternion).reflect(o),n.lookAt(Ip),n.updateMatrixWorld(),n.projectionMatrix.copy(i.projectionMatrix),s.uReflectPV.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),oc.setFromNormalAndCoplanarPoint(o,Ha).applyMatrix4(n.matrixWorldInverse),As.set(oc.normal.x,oc.normal.y,oc.normal.z,oc.constant);let c=n.projectionMatrix.elements;Lg.set((oi(As.x)+c[8])/c[0],(oi(As.y)+c[9])/c[5],-1,(1+c[10])/c[14]),As.multiplyScalar(2/As.dot(Lg)),c[2]=As.x,c[6]=As.y,c[10]=As.z+1-6e-4,c[14]=As.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let l=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.refTarget),t.render(this.scene,n),t.setRenderTarget(null),t.shadowMap.autoUpdate=l,s.uMirror.value=this.refTarget.texture,s.uReflect.value=1}mirror(e,t){let i=this.r,n=this.mirrorCam,s=this.mat.u,a=s.uReflect.value;if(s.uReflect.value=0,(this.frame%2===0||this.quality>3||!this.mirrorFrame||this.frame-this.mirrorFrame>1)&&(this.mirrorFrame=this.frame,mf(n,oe(e,0,1.69,-.15),oe(e,0,1.22,-29)),i.shadowMap.autoUpdate=!1,i.setRenderTarget(this.mirrorTarget),i.render(this.scene,n),i.setRenderTarget(null),i.shadowMap.autoUpdate=!0),!t){s.uReflect.value=a;return}let{x:o,y:c,width:l,height:h}=t,f=[o,this.h-c-h,l,h];i.setViewport(...f),i.setScissor(...f),i.setScissorTest(!0),i.render(this.mirrorScene,this.mirrorScreen),i.setScissorTest(!1),i.setViewport(0,0,this.w,this.h),s.uReflect.value=a}draw(e,t,{menu:i=!1,opt:n=this.opt,mirror:s=null,replay:a=!1}={}){if(!this.ready)return;this.r.info.reset(),this.frame++,this.time+=t;let o=i?this.time:e.elapsed,c=i?this.showroom:e,l=c.p,h=this.road.frame(l.s,l.dir,l.x),f=this.quality===1;this.lighting.move(l,h,o,this.sights);let u=this.sights,d=u?u.place.s:l.s;this.lens.sights=!!u,this.city.move(d,!1,f,o+(u?.place.id==="metro"?25.4:0),u?.focus),this.viaduct.move(d),this.bridge.move(d,o);let p=!u&&!i&&n.view===1&&!this.rear&&!this.photo;this.car.show(h,l,this.lighting.lamp,o,p),p?(this.interior||(this.interior=new uf(this.car,this.mat,this.mirrorTarget.texture)),this.cam.layers.disable(Ra),this.cam.layers.enable(ac),this.interior.update(c,o,n.mirror)):(this.cam.layers.enable(Ra),this.cam.layers.disable(ac)),u||(this.cam.near=p?.068:this.photo?.107:.29),u?u.position(this.cam,this.road):i?this.showroomView(h,n,o):this.driverView(c,h,n,o,t);let g=i||a||!e.replay.prev?null:e.replay.at(e.elapsed,e.replay.prev);this.fleet.show(c,this.road,this.cam,this.car,h,o,this.lighting,this.viaduct.glows,f,i,g,!!(s||p&&n.mirror),this.city),this.rain.move(this.cam,l,t,o,n,i,f,p),this.cam.updateMatrixWorld(),u||this.probe.draw(this.r,this.scene,l,h,n,this.quality,i,o);let x=!u&&this.mat.u.uWet.value>.05&&(!f||i),m=!x&&!f&&(B(d-pt)<1425||B(d-15366)<470||B(d-27130)<550||B(d-5882)<470)&&(u||this.photo||B(this.look)>.35);this.mat.u.uLake.value=m?1:0,m?this.reflection({x:0,y:-.08,z:0,c:1,h:0,slope:0}):x?this.reflection(h):this.mat.u.uReflect.value=0,p&&n.mirror&&this.mirror(h,null),this.lens.draw(this.r,this.scene,this.cam,l,n,this.mat,i,this.photo,this.radius,p?this.interior.windshield:null),s&&!i&&!this.photo&&!this.rear&&!p&&this.mirror(h,s),this.lastMenu=i,this.calls=this.r.info.render.calls,this.tri=this.r.info.render.triangles}adaptive(e,t){e<=0||e>.5||(this.fps=It(this.fps,1/e,1.51,e),!(this.index!==0||t)&&(this.cd-=e,!(this.cd>0)&&(this.cd=3.6,this.fps<28?this.auto>.82?(this.auto-=.16,this.resize()):this.quality>1&&(this.setQuality(this.quality-1),this.index=0):this.fps>55&&this.auto<.97&&(this.auto=te(1,this.auto+.08),this.resize()))))}};var Ug={link:"M10 14L14 10M8.8 9.1L12 6a5 5 0 0 1 7.1 7.1l-3.05 3.1M15.2 14.9L12 18a5 5 0 0 1-7.1-7.1L8 7.8",garage:"M3 11l2-5c.35-1 1-1.5 2-1.5h10c1 0 1.7.5 2 1.5l2 5m-18 0h18a1 1 0 0 1 1 1v6h-1v1.5h-3.5V18h-11v1.5H3V18H2v-6a1 1 0 0 1 1-1zM5 14.5l3 .5m11-.5l-3 .5M2 9.5h2m18 0h-2",road:"M7 3L2 21M17 3l5 18M12 3v2m0 4v4m0 4v4",route:"M6 8.5a3 3 0 1 0 0-6 3 3 0 1 0 0 6zM18 21.5a3 3 0 1 0 0-6 3 3 0 1 0 0 6zM9 5.5h8a3.25 3.25 0 0 1 0 6.5H7a3.25 3.25 0 1 0 0 6.5h8",settings:"M3 6h3m4 0h11M3 12h11m4 0h3M3 18h6m4 0h8M6 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0m8 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0m-5 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0",sound:"M11 4L6 8H2v8h4l5 4V4zM15 8q4 4 0 8M18 4.5q7.5 7.5 0 15",mute:"M11 4L6 8H2v8h4l5 4V4zM16 9l6 6m0-6l-6 6",full:"M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6",help:"M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0zM9 9c0-4.5 7-4.1 6 .4-.46 1.95-3 1.55-3 4.35M12 17.4v.05",camera:"M2 8c0-1 .8-1.7 1.7-1.7H7l1.5-2.5h7L17 6.3h3.3c.9 0 1.7.7 1.7 1.7v10.3c0 .9-.8 1.7-1.7 1.7H3.7A1.7 1.7 0 0 1 2 18.3zM16.5 13a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0z",pause:"M8.3 5v14M15.7 5v14",cross:"M5.5 5.5l13 13m0-13l-13 13",flag:"M5 21V3m0 1q3-2 8 0t8 0v10q-3 2-8 0t-8 0",sun:"M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0zM12 1V3m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",wet:"M5 16a4 4 0 0 1-.1-8 6 6 0 0 1 11.6 1 3.6 3.6 0 1 1 1 7zM3 20h8m2 0h6",rain:"M5 15a4 4 0 0 1-.1-8 6 6 0 0 1 11.6 1 3.6 3.6 0 1 1 1 7zM7 18l-1 3m6-3l-1 3m6-3l-1 3",mist:"M3 8h14m2 0h2M5 12h14M3 16h4m3 0h11M12 2v2",pin:"M19 10c0 5.5-7 12-7 12S5 15.5 5 10a7 7 0 1 1 14 0zM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z",wheel:"M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0zM3 10q9-3 18 0M3 13q8 0 7 8m11-8q-8 0-7 8M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0z",tilt:"M6 3h12v18H6zM10 17.5h4M2.5 9v6m19-6v6",focus:"M4 12h4m12 0h-4M12 4v4m0 12v-4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0z",clock:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0zM12 6v6l4 2",pursuit:"M3 19h18v2H3zM5 19l1-8c.7-6 11.3-6 12 0l1 8M3 5l2 2m14 0 2-2m-9-3v2",edit:"M15 5l4 4m-1-6l3 3L8 19l-5 2 1.4-5z",eye:"M2 12q10-14 20 0-10 14-20 0zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0z",timer:"M20 13a8 8 0 1 1-16 0 8 8 0 1 1 16 0zM12 5V2M9 2h6m3 5 2-2m-8 8 3-3",tach:"M4 18a10 10 0 1 1 16 0zM12 14l5-7M6 12h1m5-6v1m6 5h-1",check:"M4 12l5 5L20 6",mirror:"M2 8c1-2 19-2 20 0l-1 8H3zM12 6V3",phone:"M10 2h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM10 18h4"},ri=(r,e=22)=>`<svg class="ic" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${r==="pause"?3.6:1.82}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Ug[r]||Ug.wheel}"/></svg>`,Ng='<svg width="53" height="33" viewBox="0 0 58 36" fill="currentColor" aria-hidden="true"><path d="M16.8 1H53q5 0 2 6l-5 9q-1 2-5 2H34l9.3 17H30.7L20 14.5l2.1-4h19l1.1-2H13z"/><path d="M11.5 11h8L7.5 35h-8zm9.4 8.5 4.3 8.2L21.5 35H13z"/></svg>',Fg='<svg class="ic" width="26" height="24" viewBox="0 0 26 24" aria-hidden="true" fill="currentColor"><g transform="skewX(-16)"><path d="M6 2h5v5H6zm10 0h5v5h-5zM11 7h5v5h-5zm10 0h5v5h-5zM6 12h5v5H6zm10 0h5v5h-5zm-5 5h5v5h-5zm10 0h5v5h-5z"/></g></svg>';var Bt=r=>document.getElementById(r);function kn(r,e){let t=Bt(r);t.textContent!==e&&(t.textContent=e)}var Og="<kbd>W</kbd><kbd>S</kbd><span>油门 / 刹车</span><kbd>A</kbd><kbd>D</kbd><span>转向</span><kbd>C</kbd><span>视角</span><kbd>Esc</kbd><span>暂停</span>",kM="<kbd>W</kbd>油门 <kbd>S</kbd>刹车 <kbd>A</kbd><kbd>D</kbd>转向 <kbd>C</kbd>视角",vf=class{constructor(){this.canvas=Bt("map"),this.g=this.canvas.getContext("2d"),this.counter=0,this.filled=Bt("progressLine").firstElementChild,this.pursuit=Bt("pursuit"),this.rev=document.querySelector(".rev i"),this.speed=document.querySelector("#speed b"),this.mirror=Bt("mirror"),this.hidden=!1,this.init=!1,Bt("keysHint").innerHTML=kM}start(e){this.hidden=!1,Bt("hud").hidden=!1,this.timer=0,this.init=!0,Bt("count").hidden=!0,Bt("line").hidden=!0,Bt("pursuit").hidden=!0,Bt("rank").hidden=!e.traffic.racers.length,this.update(e,0)}tilt(e){Bt("tiltHUD").classList.toggle("active",e),Bt("pad").hidden=e,Bt("balance").hidden=!e,Bt("calibrate").innerHTML=ri("focus",18)+"回正"}update(e,t){if(this.hidden)return;let i=e.p,n=e.config;Bt("hud").classList.toggle("drivingSeat",n.view===1);let s=Te(i.v*3.6),a=Di(i.s);this.speed.textContent!=s&&(this.speed.textContent=s),Bt("speed").classList.toggle("over",s>a+1),kn("limit",String(a)),kn("gear",i.c.ev?"D":String(i.gear+1)),this.rev.style.transform="scaleX("+Y(i.rpm/i.c.red)+")",this.rev.classList.toggle("red",i.rpm/i.c.red>.89),Bt("tc").classList.toggle("active",i.tc>.19),Bt("esc").classList.toggle("active",i.stability>.13),Bt("abs").classList.toggle("active",i.absActive>.17),Bt("seam").classList.toggle("active",i.seam>0),Bt("bank").firstElementChild.style.transform="translateX("+t*50+"px)",Bt("impact").style.opacity=Y((i.vibration-.25)*1.04),e.traffic.racers.length&&kn("rank",e.rank+" / "+(e.traffic.racers.length+1));let o=e.replay.gap();o!==null?(kn("bestDiff",(o>0?"+":"−")+B(o).toFixed(2)+" s"),Bt("bestDiff").className=o>0?"behind":"ahead"):kn("bestDiff",""),this.filled.style.transform="scaleX("+Y(e.travel/e.total)+")",kn("runTime",n.mode===3?"":Rn(e.elapsed,n.mode===2||n.mode===1)),kn("runDistance",Sa(e.remaining));let c=e.state==="pursuit",l=e.traffic.police;if(this.pursuit.hidden=e.state==="off",!this.pursuit.hidden){this.pursuit.classList.toggle("hot",c);let f=l&&(l.s-i.s)*i.dir>0?"前方":"后方",u=c?"警车在"+f+" "+Te(B(i.s-l.s))+" m":"持续超速 · 减速解除警戒",d=e.traffic.intercept;if(c&&d){let p=(d.source.s-i.s)*i.dir;u=p>12?"前方入口有警车 · "+Sa(p):"警车正从右侧汇入"}else c&&e.traffic.units.length>1&&(u="两车追捕 · 最近"+f+" "+Te(B(i.s-l.s))+" m");e.busted>.03&&(u="即将被截停 · "+Te(e.busted*100)+"%"),e.safe>.15&&(u="即将脱离追捕"),kn("pursuitLabel",u),this.pursuit.querySelector("i").style.width=100*(c?e.safe?e.safe/4.5:e.busted:e.heat)+"%"}Bt("line").hidden=!(n.voice&&e.line&&e.line.until>e.elapsed),Bt("line").hidden||kn("line",e.line.text),Bt("keysHint").classList.toggle("fade",e.elapsed>7||!Bt("line").hidden);let h=n.view!==1&&n.mirror&&innerWidth>=886&&innerHeight>=530;if(this.mirror.hidden=!h,this.mirrorRect=h?this.mirror.getBoundingClientRect():null,Bt("direction").classList.toggle("warn",e.p.s>6900&&e.p.s<7900),++this.counter%4===0||this.init){this.init=!1,this.map(e);let f=e.road.next(i.s,i.dir),u=f?B(f.s-i.s):1/0,d=$n(i.s),p=f&&(e.end-f.s)*i.dir>0?f.name.split(/[ （]/)[0]+"出口  "+Sa(u):e.to+"  "+Sa(e.remaining),g=e.road.bend(i.s,i.dir,215);B(g.cur)>.00246&&u>165&&(p=(g.cur>0?"前方右弯":"前方左弯")+"  "+(g.dist>24?Sa(g.dist):"注意车速")),B(i.s-pt)<225&&(d="卢浦大桥 · 黄浦江"),kn("current",d),kn("nextJunction",p)}}map(e){let t=this.g,i=e.p,n=i.dir,s=e.road,a=s.frame(i.s,n,i.x);t.clearRect(0,0,340,270);let o=h=>{let f=h.x-a.x,u=h.z-a.z;return[170+(f*a.c+u*a.h)*.75,198-(f*a.h-u*a.c)*.75]},c=(h,f,u)=>{t.beginPath(),h.forEach(([d,p],g)=>g?t.lineTo(d,p):t.moveTo(d,p)),t.strokeStyle=f,t.lineCap="round",t.lineJoin="round",t.lineWidth=u,t.stroke()};if(B(i.s-pt)<610){let h=s.line(pt);c([o({x:h.x-500,z:h.z-155}),o({x:h.x+500,z:h.z+155})],"#6db3e849",332)}let l=[];for(let h=-115;h<320;h+=6)l.push(o(s.frame(i.s+h*n,n,4.5)));for(let h of s.forDir(n)){let f=(h.s-i.s)*n;f<-310||f>475||c(h.path.points.map(o),"#b2b8c5b9",5.9)}c(l,"#000918aa",18),c(l,"#e4ecf492",13),c(l.slice(19),"#ff6137",7),t.fillStyle="#fff1b8";for(let h of e.traffic.racers)h.finished||(t.beginPath(),t.arc(...o(s.frame(h.s,n,h.x)),6,0,2*pe),t.fill());for(let h of e.traffic.units){h.branch&&c(h.branch.path.points.map(o),"#5da6f8",8);let f=h.branch?h.branch.path.sample(h.branchU,-h.branch.entry):s.frame(h.s,n,h.x);t.beginPath(),t.arc(...o(f),9,0,2*pe),t.fillStyle=e.elapsed%.5<.25?"#428bff":"#ff3934",t.fill()}t.save(),t.translate(170,198),t.rotate(i.yaw+i.spin),t.beginPath(),t.moveTo(0,-21),t.lineTo(-13,14),t.lineTo(0,9),t.lineTo(13,14),t.closePath(),t.lineWidth=5,t.strokeStyle="#0b1321",t.stroke(),t.fillStyle="#fff",t.fill(),t.restore()}};var Kt=r=>document.getElementById(r),zg=(r,e="",t="")=>`<div class="blockLabel">${t?ri(t):""}<div><b>${r}</b>${e?"<small>"+e+"</small>":""}</div></div>`,Ga=(r,e,t,i="",n=!1)=>`<button class="row switch ${t?"on":""}" data-toggle="${e}" role="switch" aria-checked="${!!t}" ${n?"disabled":""}>${zg(r,i)}<i></i></button>`,Es=r=>`<h3 class="sect">${r}</h3>`,is=(r,e,t,i="",n=!1)=>`<div class="options ${i}">${e.map((s,a)=>{let[o,c]=Array.isArray(s)?s:[s,a];return`<button data-key="${r}" data-value="${c}" aria-pressed="${t===c}" class="${t===c?"on":""}" ${n?"disabled":""}>${o}</button>`}).join("")}</div>`,Dp=(r,e,t,i,n)=>`<label class="range"><span>${r} <em id="value-${e}">${Te(t*100)}%</em></span><input data-input="${e}" type="range" min="${i}" max="${n}" value="${t}" step=".05" aria-label="${r}"></label>`,mi=(r,e,t="primary",i="")=>`<button class="${t}" data-act="${r}">${i?ri(i):""}${e}</button>`,UM=[["mode","玩法"],["world","时段与天气"],["settings","驾驶设置"]],kp=r=>`<div class="subnav">${UM.map(([e,t])=>`<button data-act="${e}" class="${e===r?"on":""}">${t}</button>`).join("")}</div>`,NM=r=>nn[r.stage][r.dir===1?"a":"b"],Bg=r=>String(Hi[r].hour).padStart(2,"0")+":00",FM=`<div class="prose">
 <h3>南北高架路网</h3>
 <p>按浦星公路接地段至北外环蕰川公路方向重建，包含济阳路、卢浦大桥和共和新路高架。游戏共用中线长约 29.06 km。主线以外的出口供车流进出，玩家沿主线行驶。</p>
 <p>道路与地图 © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>，经 <a href="https://download.geofabrik.de/asia/china/shanghai.html">Geofabrik</a> 提取并处理。衍生地理数据按 <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a> 开放。</p>
 <p>建筑补充来自 Yecheng Zhang、Huimin Zhao、Ying Long（2025）<a href="https://doi.org/10.17632/b4t2wxhn2y.5">CMAB V5</a>，经裁剪、配准与简化，部分楼高采用估算。采用 <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。</p>
 <p class="refs">${["road","buildings","building-index","landmarks","terrain","horizon","milestones","spans","meta"].map((r,e)=>`<a href="./data/${r}.json">${["主线与匝道","建筑","建筑索引","地标","地形","天际线","里程标","分段","原始里程"][e]}</a>`).join(" ")} <a href="./data/blockmap.json">街区</a> <a href="./data/groves.bin">树木</a> <a href="./data/parking.bin">停车位</a> <a href="./data/CITY.txt">数据说明</a></p>
 <h3>限速与还原范围</h3>
 <p>桥南主线与卢浦大桥游戏限速 60 km/h，匝道车流参考 40 km/h。浦西及北段采用 80 km/h 模拟基准。车道数以开放地图为主，缺漏部分按工程资料和邻段估计。道路高程、匝道坡度、伸缩缝和标牌为近似重建。仅供虚拟驾驶，不能用于实际导航。</p>
 <p class="refs"><a href="https://sghexport.shobserver.com/html/baijiahao/2021/02/05/353721.html">南延伸通车资料</a> <a href="https://sghexport.shobserver.com/html/baijiahao/2024/04/16/1297498.html">浦东下桥弯</a> <a href="https://ptmc.tongji.edu.cn/yyljsen/article/pdf/200706003#page=2">卢浦大桥设计</a> <a href="https://news.sohu.com/53/22/news204732253.shtml">北段设计资料</a> <a href="https://www.bilibili.com/video/BV1FeKMz9Ex8/">沿线航拍参考</a></p>
 <h3>模型、声音与图像</h3>
 <p>车辆原作来自 David_Holiday、vicent091036、BMW Car IT、cenobyte 等，依照 CC BY 4.0 适配车身比例、车轮、材质、灯组和远景版本。车辆调校均为游戏设定。</p>
 <p><a href="./models/CREDITS.txt">车辆作者、原作与许可详情</a></p>
 <p>天空、沥青、混凝土及环境反射取材于 <a href="https://polyhaven.com/">Poly Haven</a>（CC0）。建筑立面和树木采用 AI 生成素材。沪语为合成配音，读音可能与本地口音不同。</p>
 <p>使用 <a href="https://threejs.org/">Three.js</a>、<a href="https://github.com/zeux/meshoptimizer">Meshoptimizer</a> 和 <a href="./fonts/OFL.txt">Barlow Condensed</a>。<a href="./licenses.txt">软件许可</a> · <a href="./credits.txt">素材来源</a></p>
 </div>`,OM=`<div class="prose">
 <h3>第一次驾驶</h3><p>按住油门起步，松开后滑行。轻点方向修正车道，长按连续转向。大弯前先松油，驶过湿接缝时尽量把前轮摆正。</p>
 <div class="keyTable">
 <b>W / ↑</b>油门<b>S / ↓ / 空格</b>刹车<b>A · D / ← · →</b>转向<b>Shift</b>半油门与精细转向<b>C / V</b>切换视角 / 按住后视<b>Q / E</b>按住左右看<b>B / M</b>鸣笛 / 声音<b>P / Esc</b>暂停与继续<b>R / H</b>复位 / 显隐界面</div>
 <p>手柄使用左摇杆、RT 油门和 LT 刹车。Y 切换镜头，X 鸣笛，菜单键暂停或继续。</p>
 <h3>手机驾驶</h3><p>横屏握住手机，点「体感」并允许访问运动传感器。保持正对屏幕，按「回正」将当前角度设为零。两侧略微倾斜即可转向，没收到传感器数据时使用左右按键。</p>
 <h3>沿途取景</h3>
 <p>行驶中可左右拖动画面看街景，松开回正。暂停后选「附近地标」可查看沿线风景。拖动调整取景，滚轮或双指缩放，照片不带界面。主菜单「地标」可从取景点开始巡游。</p>
 <p>行车超过一秒后，暂停或结算时可回看最近 19 秒。拖动进度条定位，用倍速按钮慢放，拖动画面查看车损和周围车辆。</p>
 <h3>追捕与计分</h3>
 <p>选择好车型和路线后，点「玩法」或「时段与天气」里的「复制挑战链接」。对方打开即可使用相同的车辆、赛道和交通条件。画质、声音和体感使用各自设备的设置。</p>
 <p>持续超速会累计警戒。预警时减速可解除，追捕中需拉开距离。警车也会从前方入口驶来，留意导航上的蓝色匝道与红蓝警灯。低速被警车逼近或持续近距离跟随会被截停。</p>
 <p>城市穿行按准时抵达 40%、无碰撞 35%、平顺守速 25% 计分。公路竞速按抵达顺序排名。个人计时碰撞或复位后不存纪录。各项最佳成绩保存在当前浏览器。</p>
 <p>本作只模拟虚拟道路，请勿在现实道路上竞速。</p></div>`,yf=class{constructor(e){this.app=e,this.page=null,this.toastTimer=0,document.querySelectorAll("[data-icon]").forEach(t=>t.innerHTML=ri(t.dataset.icon)),Kt("mark").innerHTML=Ng,Kt("go").innerHTML=Fg+"开始驾驶<kbd>Enter</kbd>",Kt("helpLine").innerHTML=Og,Kt("tiltHome").innerHTML=ri("tilt")+"体感",document.addEventListener("click",t=>{let i=t.target.closest("button");if(!(!i||i.disabled)){if(t.detail!==0&&i.blur(),i.dataset.key){e.change(i.dataset.key,Number(i.dataset.value));return}if(i.dataset.toggle){let n=i.dataset.toggle;e.change(n,!e.opt[n]);return}i.dataset.act&&e.act(i.dataset.act)}}),document.addEventListener("input",t=>{let i=t.target.dataset.input;if(i){let n=Number(t.target.value);Kt("value-"+i).textContent=Te(n*100)+"%",e.change(i,n,!0)}}),Kt("veil").onclick=()=>e.act("back")}notice(e,t=2300){Kt("toast").textContent=e,Kt("toast").hidden=!1,clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>Kt("toast").hidden=!0,t)}home(){let e=this.app.opt,t=nn[e.stage],i=Jn[e.mode],n=Ot[e.car],s=t.name,a=e.dir===1?t.from:t.to,o=e.dir===1?t.to:t.from;Kt("routeHead").innerHTML=`<div class="eyebrow">上海 <span class="city">SHANGHAI</span><span class="metres">${((t.b-t.a)/1e3).toFixed(2)} KM</span></div>
  <h1 class="${s.length>7?"long":""}">${s}</h1><div class="journey">${ri("pin",18)}${a}<span class="connector"></span>${o}<span class="direction">${e.dir===1?"北行":"南行"}</span></div>`;let c=[];e.mode===2?c.push("封闭赛道"):(e.police&&c.push("追捕开启"),e.rivals&&c.push(e.rivals+" 名对手"),c.length||c.push(e.limit?"限速辅助":"自由驾驶")),Kt("selectMode").innerHTML=`${ri(["wheel","flag","timer","eye"][e.mode],24)}<strong>${i.name}</strong><span class="extra">${c.join(" · ")}</span>${ri("settings",17)}`,Kt("selectWorld").innerHTML=`${ri(fi[e.weather].id,24)}<strong>${Hi[e.time].name} · ${fi[e.weather].name}</strong><span class="extra">${Bg(e.time)}</span>${ri("settings",17)}`,Kt("modelLabel").innerHTML=`<div><small>${n.brand}</small><b>${n.model}</b></div><span class="badge">${ri("garage",26)}</span>`,Kt("speaker").innerHTML=ri(e.sound?"sound":"mute",20),Kt("tiltHome").classList.toggle("active",this.app.input.active)}close(){this.page=null,Kt("drawer").hidden=!0,Kt("veil").hidden=!0,document.body.removeAttribute("data-page"),document.querySelectorAll("nav button").forEach(e=>e.classList.toggle("selected",e.dataset.tab==="home"))}open(e,t=!1){let i=this.app,n=i.opt,s=nn[n.stage],a=Ot[n.car],o=Hi[n.time],c=fi[n.weather],l=i.game,h=e===this.page,f=h?Kt("drawerBody").scrollTop:0;this.page=e,document.body.dataset.page=e;let u=n.mode===1,d=n.mode===2,p,g="",x=mi("back","完成");if(e==="garage")p="车库",g=`<section class="garageName"><div class="eyebrow">${a.brand}</div><h3>${a.model}</h3><p>${a.drive} · ${a.motor}</p></section>
   <div class="paints">${a.paint.map((m,b)=>`<button data-key="paint" aria-label="车漆 ${b+1}" data-value="${b}" aria-pressed="${n.paint===b}" class="${b===n.paint?"picked":""}" style="--swatch:${m}"></button>`).join("")}</div>
   <div class="carSpecs"><div><b>${a.vmax}</b> km/h<small>模拟极速</small></div><div><b>${a.m}</b> kg<small>整车质量</small></div><div><b>${a.power}</b> kW<small>游戏功率</small></div></div>
   <p class="summary">${a.summary}</p>
   <div class="carsList">${Ot.map((m,b)=>`<button data-key="car" data-value="${b}" class="${n.car===b?"on":""}"><span>${m.brand} <b>${m.model}</b></span>${b===n.car?ri("check",19):""}</button>`).join("")}</div>`,x=mi("back","使用车辆");else if(e==="route")p="选择路线",g=is("dir",[["北行 · 往蕰川",1],["南行 · 往浦星",-1]],n.dir)+`<div class="routes">${nn.map((m,b)=>{let v=n.dir===1?m.from:m.to,y=n.dir===1?m.to:m.from;return`<button class="routeRow ${n.stage===b?"on":""}" data-key="stage" data-value="${b}"><div><strong>${m.name}</strong><small>${v} 至 ${y}</small></div><b>${((m.b-m.a)/1e3).toFixed(2)} <small>km</small></b></button>`}).join("")}</div><div class="note">主线双向通行。匝道供其他车辆汇入和驶出。</div>`,x=mi("sights","沿途取景","secondary","camera")+mi("back","确认路线");else if(e==="mode")p="驾驶选项",g=kp(e)+Es("玩法")+is("mode",Jn.map(m=>m.name),n.mode,"grid2")+`<p class="summary">${Jn[n.mode].summary}</p>`,d?g+=Ga("最佳影像","ghost",n.ghost,"显示同一条件下你的最快无碰撞记录"):g+=Ga("警车追捕","police",n.police,"持续超速会引起警戒")+Es("竞速对手")+is("rivals",[["无",0],["1 名",1],["3 名",3],["5 名",5]],n.rivals)+Es("社会车流")+is("traffic",["关闭","随时段","稀疏","密集"],n.traffic),g+=Ga("限速与跟车辅助","limit",n.limit,"接近限速或慢车时主动减速");else if(e==="world"){p="驾驶选项";let m=n.traffic&&!d?Ws(NM(n),n.dir,n.time,n.weekend)*[0,.97,.53,1.32][n.traffic]:0;g=kp(e)+Es("出发时间")+is("time",Hi.map((b,v)=>b.name+" "+Bg(v)),n.time,"grid2")+Ga("周末车流","weekend",n.weekend,"根据出发时段模拟车流密度",d)+Es("路面天气")+is("weather",fi.map(b=>ri(b.id,21)+b.name),n.weather,"grid2")+`<p class="summary">${c.desc}。</p><div class="density"><b>起点车流</b><span>${m>.68?"密集":m>.38?"适中":m>.01?"稀疏":"无车流"}</span><div class="track"><i style="width:${Y(m)*100}%"></i></div></div>`}else if(e==="settings")p=i.state==="home"?"驾驶选项":"设置",g=(i.state==="home"?kp(e):"")+Es("操作")+is("assist",["运动","标准辅助"],n.assist)+`<p class="summary">${n.assist?"适度修正方向并抑制甩尾，高速和湿地仍需要手动控车。":"降低弯道修正，允许更大侧滑，方向输入更直接。"}</p><button class="row" data-act="tilt">${zg("体感转向","使用手机倾斜控制方向","tilt")}<strong>${i.input.active?"关闭":"启用"}</strong></button>`+Dp("体感与手柄灵敏度","sensitivity",n.sensitivity,.55,1.7)+Es("显示")+is("quality",kg,n.quality)+is("view",bf,n.view,"grid2")+Dp("镜头震动","shake",n.shake,0,1)+Ga("后视镜","mirror",n.mirror,"驾驶位内置，车外视角需宽屏")+Es("声音")+Ga("游戏音效","sound",n.sound)+Dp("音量","volume",n.volume,0,1)+Es("沪语吐槽")+is("voice",["关闭","仅字幕","语音加字幕"],n.voice)+'<p class="summary">偶尔带有粗话，由超速、险些碰撞或抢道触发。语音为合成配音。</p>'+mi("sample","试听一句","secondary","sound");else if(e==="pause")p="已暂停",g=`<p class="summary">${l.stage.name} · ${l.from} 至 ${l.to}</p>
    <div class="carSpecs"><div><b>${(l.travel/1e3).toFixed(2)}</b> km<small>已行驶</small></div><div><b>${Rn(l.elapsed,!1)}</b><small>用时</small></div>
    <div><b>${Te(l.fastest)}</b> km/h<small>最高速度</small></div></div>
    <div class="pauseList">${mi("photo","环绕观景","secondary","camera")}${mi("sights","附近地标","secondary","eye")}${mi("settings","驾驶设置","secondary","settings")}${mi("reset","车辆复位","secondary","focus")}${mi("restart","重新出发","secondary","flag")}${mi("home","回主菜单","secondary","road")}</div>`,x=(l.elapsed>.54?mi("replay","回看最近路段","secondary","camera"):"")+mi("resume","继续驾驶");else if(e==="finish"){let m=l.done==="caught";p=m?"被截停":l.rank===1&&l.traffic.racers.length?"率先抵达":"已抵达"+l.to,g=`<section class="finish">
    <div class="eyebrow">${Jn[l.config.mode].name}</div><h3>${Rn(l.elapsed)}</h3>
    <div class="summary">${l.stage.name} · ${a.name}</div></section>`+(l.config.mode===0?`<div class="row">驾驶得分 <b>${l.score} / 1000</b></div>`:"")+(l.traffic.racers.length&&!m?`<div class="row">完成名次 <b>${l.rank} / ${1+l.traffic.racers.length}</b></div>`:"")+`<div class="row">里程 <b>${(l.travel/1e3).toFixed(2)} km</b></div><div class="row">最高时速 <b>${Te(l.fastest)} km/h</b></div>
    <div class="row">超越车辆 <b>${l.traffic.passed}</b></div><div class="row">碰撞与复位 <b>${l.crashes}</b></div>
    <p class="summary">${m?"警车持续逼近，本次驾驶结束。":l.config.mode===2&&l.disqualified?"本次有碰撞或复位，不计纪录。":l.record&&l.saved?"已刷新个人最佳成绩。":l.ref?"历史最佳 "+Rn(l.ref.time):""}</p>`,l.elapsed>.54&&(g+=mi("replay","回看最后一段","secondary","camera")),x=mi("home","主菜单","secondary")+mi("restart","再跑一次")}else(e==="credits"||e==="help")&&(p=e==="help"?"驾驶指南":"资料与署名",g=e==="help"?OM:FM,x=mi(e==="help"?"credits":"help",e==="help"?"资料与署名":"驾驶指南","secondary")+mi("back","关闭"));p&&((e==="mode"||e==="world")&&i.state==="home"&&(x=mi("copyRun","复制挑战链接","secondary","link")+x),Kt("drawerTitle").textContent=p,Kt("drawerBody").innerHTML=g,Kt("drawerBody").querySelectorAll("a").forEach(m=>{m.target="_blank",m.rel="noopener noreferrer"}),Kt("drawerFoot").innerHTML=x,Kt("veil").hidden=!1,Kt("drawer").hidden=!1,Kt("drawerBody").scrollTop=f,document.querySelectorAll("nav button").forEach(m=>m.classList.toggle("selected",m.dataset.tab===e)))}};var wf=r=>({police:r===0,traffic:[1,0,0,1][r],rivals:r===1?3:0,limit:r===3}),Up=[!1,!0],_f=r=>Array.from({length:r},(e,t)=>t),Hg={m:["mode",_f(Jn.length)],d:["dir",[1,-1]],t:["time",_f(Hi.length)],w:["weather",_f(fi.length)],color:["paint",_f(6)],weekend:["weekend",Up],p:["police",Up],r:["rivals",[0,1,3,5]],c:["traffic",[0,1,2,3]],limit:["limit",Up],aid:["assist",[0,1]]};function Wa(r){let e={...Gs,...wf(r.mode)},t=new URLSearchParams;t.set("car",Ot[r.car].id);for(let[i,[n]]of Object.entries(Hg))r[n]!==e[n]&&t.set(i,String(+r[n]));return"#run/"+nn[r.stage].id+"?"+t}function Mf(r){if(!r?.startsWith("#run/")||r.length>800)return null;let[e,t=""]=r.split("?"),i=nn.findIndex(l=>l.id===e.slice(5));if(i<0)return null;let n=new URLSearchParams(t),s=Ot.findIndex(l=>l.id===n.get("car"));if(n.has("car")&&s===-1)return null;let a={stage:i,car:s<0?Gs.car:s},o=n.get("m")??"0";if(!/^\d$/.test(o)||!Jn[+o])return null;let c={...Gs,...wf(+o)};for(let[l,[h,f]]of Object.entries(Hg)){if(!n.has(l)){a[h]=c[h];continue}let u=f.find(d=>String(+d)===n.get(l));if(u===void 0)return null;a[h]=u}return a.mode===2&&Object.assign(a,{rivals:0,police:!1,traffic:0}),a}async function Vg(r){let e=new URL(location.href);e.hash=Wa(r.opt);try{await navigator.clipboard.writeText(e.href),r.ui.notice("已复制挑战链接，含车型、路线、天气和玩法",1850)}catch{window.prompt("复制挑战链接",e.href)}}var $s=[["sanlin","济阳路 · 三林",1036,-18,47,[1260,11,7],43,"沿济阳路向北，远处是外环济阳路立交。"],["qian","前滩中心",4250,14,41,"newBund",37,"主楼和前滩 31 沿济阳路西侧展开。"],["sports","东方体育中心",4943,18,91,"orientalSports",25,"从前滩望向黄浦江边的体育馆。"],["hills","世博文化公园 · 双子山",7115,-8,44,"twinEast",29,"沿弯道抬升，山间有环坡步道。"],["sky","上海 SK 大厦",7488,-22,63,"sk",33,"回望世博文化公园南面的高楼。"],["china","中华艺术宫",8760,43,136,"china",10.9,"从卢浦大桥南引桥望向原世博会中国馆。"],["arena","梅赛德斯-奔驰文化中心",9205,45,89,"arena",12.63,"飞碟状的文化中心位于黄浦江南岸。"],["lupu","卢浦大桥",8918,-68,51,[9186,0,18],33,"钢拱跨越黄浦江，桥面连接世博与鲁班路。"],["pudong","黄浦江 · 陆家嘴",9220,47,71,"tower",10.4,"沿江向东眺望上海中心、金茂大厦和环球金融中心。"],["pearl","东方明珠",9290,55,47,"pearl",8.1,"从桥上远眺陆家嘴北端的东方明珠。"],["luban","鲁班路立交",9700,-26,73,[9970,-12,-2],34,"卢浦大桥北侧，多层匝道在这里衔接内环。"],["huaihai","复兴公园 · 淮海中路",12218,-18,36,[12425,8,18],39,"高架穿行于黄浦区的住宅与写字楼之间。"],["yanan","延安东路立交",13059,-49,88,[13367,5,-1],39,"南北高架在这里与东西走向的延安高架相交。"],["square","明天广场",13817,-42,51,"tomorrow",43,"从高架路侧望向人民广场周边的天际线。"],["circus","上海马戏城",19635,19,24,"circus",42,"共和新路旁的金色穹顶。"],["metro","共和新路 · 轨交一号线",26979,-19,15,[26796,1,3],32,"列车从呼兰路站驶出，穿行于共和新路的两幅桥面之间。"],["river","蕰藻浜",26924,53,48,[27127,0,1],35,"向北越过蕰藻浜，抵达外环蕰川路立交。"],["huangpu","黄浦江 · 世博滨江",9110,555,-18,[9186,0,-12],39.1,"从世博滨江回望卢浦大桥，货船沿江弯穿过钢拱。"]].map(([r,e,t,i,n,s,a,o])=>({id:r,name:e,s:t,x:i,y:n,to:s,fov:a,description:o})),Ki=r=>document.getElementById(r),Np=r=>String(r).padStart(2,"0"),Sf=class{constructor(e){this.app=e,this.pane=Ki("sights"),this.index=7,this.scale=1,this.urlKey="",this.pane.innerHTML=`
   <div class="vistaTop">
    <button data-act="leaveScenery" class="secondary" aria-label="返回">${ri("cross",18)}<span>返回</span></button>
    <button data-act="sunScenery" class="secondary" title="切换光线">${ri("clock",20)}<span id="vistaTime"></span></button>
    <button data-act="weatherScenery" class="secondary" id="vistaWeather" title="切换天气" aria-label="切换天气"></button>
    <button data-act="linkScenery" class="secondary" title="复制这一处的链接" aria-label="复制地标链接">${ri("link",19)}<span>复制链接</span></button>
    <button data-act="saveScenery" class="secondary" title="保存照片" aria-label="保存照片">${ri("camera",20)}<span>保存照片</span></button>
   </div>
   <div class="vistaBottom">
    <div class="vistaText">
     <div class="eyebrow" id="vistaDistance"></div>
     <h2 id="vistaTitle"></h2><p id="vistaDescription"></p>
    </div>
    <div class="vistaActions">
     <button class="circle" data-act="prevScenery" aria-label="上一处">‹</button>
     <label class="vistaSelector"><span id="vistaCount"></span>⌄
      <select id="vistaPoint" aria-label="选择沿途地标">${$s.map((a,o)=>`<option value="${o}">${Np(o+1)} · ${a.name}</option>`).join("")}</select>
     </label>
     <button class="circle" data-act="nextScenery" aria-label="下一处">›</button>
     <button class="primary" data-act="driveScenery" id="driveScenery">从这里巡游</button>
    </div>
   </div>`,Ki("vistaPoint").addEventListener("change",a=>{this.select(+a.target.value),a.target.blur()});let t=new Map,i=0,n=this.pane;n.addEventListener("pointerdown",a=>{a.target.closest("button,label,select")||(n.setPointerCapture(a.pointerId),t.set(a.pointerId,[a.clientX,a.clientY]),i=0)});let s=a=>{t.delete(a.pointerId),i=0};for(let a of["pointerup","lostpointercapture","pointercancel"])n.addEventListener(a,s);n.addEventListener("pointermove",a=>{if(!t.has(a.pointerId))return;let[o,c]=t.get(a.pointerId);if(t.set(a.pointerId,[a.clientX,a.clientY]),t.size>1){let[l,h]=t.values(),f=Math.hypot(l[0]-h[0],l[1]-h[1]);i&&f>1&&(this.scale=Y(this.scale*i/f,.46,1.86)),i=f}else this.pan=Y(this.pan-(a.clientX-o)/innerHeight*this.scale,-1.4,1.4),this.tilt=Y(this.tilt+(a.clientY-c)/innerHeight*this.scale,-.64,.9)}),n.addEventListener("wheel",a=>{a.preventDefault(),this.scale=Y(this.scale*Math.exp(a.deltaY*.001),.46,1.86)},{passive:!1}),addEventListener("keydown",a=>{this.app.state!=="sights"||a.target.matches("select")||(a.key==="ArrowLeft"||a.key==="ArrowRight")&&this.select(this.index+(a.key==="ArrowLeft"?-1:1))})}fromURL(){let[e,t=""]=location.hash.split("?"),i=$s.findIndex(n=>e==="#spot/"+n.id);return i<0?!1:(this.enter(i,new URLSearchParams(t)),!0)}enter(e,t=null){let i=this.app;if(i.state!=="home"&&i.state!=="pause")return;this.prev=i.state,this.previousMenu=i.ui.page;let n=this.index;if(i.game&&(n=$s.reduce((s,a,o)=>B(a.s-i.game.p.s)<B($s[s].s-i.game.p.s)?o:s,0)),e!=null&&$s[e]&&(n=e),this.time=i.game?.config.time??i.opt.time,this.wx=i.game?.config.weather??i.opt.weather,t){let s=(a,o,c)=>{let l=t.get(a);return l!=null&&/^\d$/.test(l)&&o[+l]?+l:c};this.time=s("t",Hi,this.time),this.wx=s("w",fi,this.wx)}this.keep={deg:i.view.deg,radius:i.view.radius,raise:i.view.raise},i.state="sights",i.ui.close(),i.input.reset(),i.audio.adjust(i.opt,!1),Ki("home").hidden=!0,Ki("hud").hidden=!0,this.pane.hidden=!1,Ki("driveScenery").hidden=!!i.game,this.select(n)}select(e){this.index=tn(e,$s.length);let t=this.app,i=this.place=$s[this.index],n=t.view;this.pan=this.tilt=this.elapsed=0,this.scale=1;let s=n.city,a=t.road;this.opts={...t.opt,stage:0,mode:3,time:this.time,weather:this.wx,mirror:!1,police:!1,rivals:0,traffic:1,dir:t.opt.dir,view:3};let o=this.session=new Ys(a,this.opts),c=o.p.dir;o.p.s=i.s,o.p.x=a.lanes(i.s,c)>=3?5.25:1.75,o.p.v=15,o.traffic.list.length=0,o.traffic.branches.clear(),o.traffic.seed(),o.traffic.list=o.traffic.list.filter(u=>B(u.s-i.s)>12||u.dir!==c),this.landmark=s.landmarks.find(u=>u.id===i.to);let[l,h]=this.landmark?si(this.landmark.lon,this.landmark.lat):[0,0],f=this.landmark?[l,this.landmark.h*(this.landmark.h>160?.51:.488),h]:oe(a.line(i.to[0]),i.to[1],i.to[2]);i.id==="pudong"&&(f[0]-=242,f[1]-=10),this.focus=f,Ki("vistaTitle").textContent=i.name,Ki("vistaDescription").textContent=i.description,Ki("vistaDistance").textContent="沿途取景　/　距浦星公路 "+(i.s/1e3).toFixed(2)+" km",Ki("vistaCount").textContent=Np(this.index+1)+" / "+Np($s.length),Ki("vistaPoint").value=String(this.index),this.describe(),n.configure(this.opts),n.fleet.clear(),n.rear=!1,n.photo=!1,n.viaduct.move(i.s,!0),n.city.move(i.s,!0,n.quality===1,n.time),n.sights=this}describe(){let e=fi[this.wx];if(Ki("vistaTime").textContent=Hi[this.time].name,Ki("vistaWeather").innerHTML=ri(e.id,20)+"<span>"+e.name+"</span>",this.urlKey="#spot/"+this.place.id+"?t="+this.time+"&w="+this.wx,this.prev==="home")try{history.replaceState(null,"",this.urlKey)}catch{}}async link(){let e=new URL(location.href);e.hash=this.urlKey;try{await navigator.clipboard.writeText(e.href),this.app.ui.notice("已复制地标链接，含时间和天气",1500)}catch{window.prompt("地标链接",e.href)}}position(e,t){let i=this.place,n=this.elapsed,s=(ie(n*.117)*12+ie(n*.062)*6)*Y(i.fov/23,.365,1),a=t.line(i.s+s),o=oe(a,i.x+ie(n*.168)*2,i.y+ie(n*.136)*1.18);e.clearViewOffset(),e.position.set(...o);let c=Math.hypot(o[0]-this.focus[0],o[1]-this.focus[1],o[2]-this.focus[2]);e.near=Y(c*.011,2.5,23),e.up.set(0,1,0),e.lookAt(...this.focus);let l=i.fov*Y((1.43/e.aspect)**.73,.89,2.32);e.fov=Y(l*this.scale,3.8,86),e.rotateOnWorldAxis(e.up,-this.pan*l*pe/180),e.rotateX(this.tilt*l*pe/180),e.updateProjectionMatrix()}tick(e){let t=this.app,i=this.session;for(this.elapsed+=e,i.elapsed+=e,i.p.s+=i.p.dir*i.p.v*e,i.p.wheel+=i.p.v*e/.347,B(i.p.s-this.place.s)>280&&(i.p.s=this.place.s,i.traffic.list=[],i.traffic.seed()),this.rest=(this.rest||0)+e;this.rest>=.025;)i.traffic.step(.025),this.rest-=.025;t.view.draw(i,e,{opt:this.opts})}exit(e=!1){let t=this.app,i=t.view;if(this.pane.hidden=!0,i.cam.near=.095,i.sights=null,i.fleet.clear(),Object.assign(i,this.keep),i.configure(t.game?.config||t.opt),t.input.reset(),t.state=this.prev,this.prev==="home"){if(location.hash===this.urlKey)try{history.replaceState(null,"",location.pathname+location.search+(t.preset?Wa(t.opt):""))}catch{}if(e)return this.session=null,t.start(this.place.s,this.opts);Ki("home").hidden=!1,i.viaduct.move(i.showroom.p.s,!0),i.city.move(i.showroom.p.s,!0,i.quality===1,i.time),t.ui.home(),this.previousMenu&&t.ui.open(this.previousMenu)}else Ki("hud").hidden=!1,i.viaduct.move(t.game.p.s,!0),i.city.move(t.game.p.s,!0,i.quality===1,i.time),t.ui.open("pause"),t.dirty=!0;this.session=null}act(e){(e==="prevScenery"||e==="nextScenery")&&this.select(this.index+(e==="nextScenery"?1:-1)),(e==="leaveScenery"||e==="escape"||e==="pause")&&this.exit(),e==="driveScenery"&&this.exit(!0),(e==="saveScenery"||e==="photo")&&this.app.snapshot(this),e==="linkScenery"&&this.link(),(e==="sunScenery"||e==="weatherScenery")&&(e==="sunScenery"?this.time=(this.time+1)%Hi.length:this.wx=(this.wx+1)%fi.length,this.session.traffic.wet=fi[this.wx].wet,Object.assign(this.opts,{time:this.time,weather:this.wx}),this.session.config.time=this.time,this.session.config.weather=this.wx,this.app.view.configure(this.opts),this.describe())}};var BM=[[0,1.046],[1.246,1.21],[2.656,1.126],[3.982,1.627],[5.809,3.194],[9.203,1.1]],zM=r=>fetch("./audio/"+r).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Tf=class{constructor(){this.lastPickup=-1,this.lastHit=-2,this.lastMotor=0,this.rand=tt(91871)}preload(){this.buffers??=["impacts.mp3","traction.wav","recoup.wav"].map(zM)}init(e){this.preload(),this.ctx=e.ctx,this.out=e.bus;let t=async(i,n)=>{try{let s=await i;if(!s)return;let a=this.ctx,o=await a.decodeAudioData(s);if(!n){this.bank=o;return}let c=a.createBufferSource(),l=a.createGain(),h=a.createBiquadFilter();c.buffer=o,c.loop=!0,c.playbackRate.value=.75,h.type="lowpass",h.frequency.value=760,h.Q.value=.14,l.gain.value=0,c.connect(h).connect(l).connect(this.out),c.start(),this[n===1?"load":"recover"]={rate:c.playbackRate,gain:l.gain,freq:h.frequency}}catch{}};this.buffers.forEach(t)}shot(e,t,i,n=0,s=0){if(!this.bank||t<.005)return;let a=this.ctx,o=a.createBufferSource(),c=a.createGain();o.buffer=this.bank,o.playbackRate.value=i;let[l,h]=BM[e],f=a.currentTime+n,u=f+h/i;if(c.gain.setValueAtTime(t,f),c.gain.setValueAtTime(t,u-.084),c.gain.exponentialRampToValueAtTime(1e-5,u),o.connect(c),s&&a.createStereoPanner){let d=a.createStereoPanner();d.pan.value=s,c.connect(d).connect(this.out)}else c.connect(this.out);o.start(f,l,h),o.stop(u+.01)}update(e,t){let i=this.ctx.currentTime,n=e.c.ev,s=n?e.motor:0,a=n?H(0,e.v):0,o=re(.5,4.6,a),c=s**.62,l=re(0,18,a),h=n?(1-re(.01,.29,s))*re(.65,5.9,a)*re(.78,2.47,-e.acc+.24):0,f=Y(.257+a*.0223,.251,1.93),u=t?.8:1,d=(m,b,v=.039)=>m.setTargetAtTime(b,i,v);if(this.load){d(this.load.rate,f,.034),d(this.load.freq,(t?850:1320)+c*1110+a*8);let m=1-.371*re(12,53,a);d(this.load.gain,(.024+c*.329)*re(.1,1.6,a)*u*m,.046)}this.recover&&(d(this.recover.rate,Y(.37+a*.015,.35,1.39),.056),d(this.recover.freq,342+l*349),d(this.recover.gain,(.04*o+.164*h+.092*c*(1-l))*u,.071)),n&&a<5.8&&this.lastMotor<.42&&s>=.42&&i-this.lastPickup>1.25&&(this.shot(0,(.16+.078*e.gas)*u,1.21+te(a,5)*.03),this.lastPickup=i),this.lastMotor=s;let p=e.rpm/60,g=o*(.03+.97*c)*(1-.52*re(12,60,a))*u,x=(o*.03+.64*g+.31*h)*u;return{rotor:p,electric:g,inverter:x,drag:h}}collision(e,t){let{power:i,side:n=0,kind:s}=e,a=this.ctx.currentTime;if(a-this.lastHit<.125&&i<.82)return;this.lastHit=a;let o=n*.63,c=.9+this.rand()*.17,l=.35+.65*i,h=s==="rail"||s==="side";h?(this.shot(1,.78*l,c*.86,0,o),i>.48&&this.shot(3,.44*i,c,.044,o)):i>.59?(this.shot(4,1.27*l,c,0,o),this.shot(3,.43*l,c*.83,.08,o*.47)):this.shot(2,.97*l,c,0,o),i>.31&&this.shot(5,i*.41,1.05+this.rand()*.34,.15+i*.13,-o*.62),t.fx(121+38*i,32,.28+.34*i,.52*l,"sine",0,o),t.fx(h?3220:1908,160,.22+i*.49,.69*l,"noise",.004,o),t.fx(74,26,.45,.29*l,"sine",.086,o*.38),h&&t.fx(4800,1300,.37+.35*i,.21*l,"noise",.096,o)}};function HM(r,e=2){let t=r.createBuffer(1,r.sampleRate*e,r.sampleRate),i=t.getChannelData(0),n=tt(5417);for(let s=0;s<i.length;s++)i[s]=n()*2-1;return t}var Af=class{constructor(){this.started=!1,this.muted=!1,this.playing=!1,this.drive=new Tf}preload(){this.speechData||(this.drive.preload(),this.speechData=fetch("./audio/hua.mp3").then(e=>e.arrayBuffer()).catch(()=>null))}start(){if(this.started){this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{});return}this.preload();let e=window.AudioContext||window.webkitAudioContext;if(e)try{let t=this.ctx=new e({latencyHint:"interactive"});this.master=t.createGain(),this.master.gain.value=.5,this.bus=t.createGain(),this.bus.gain.value=0,this.bus.connect(this.master);let i=t.createDynamicsCompressor();i.threshold.value=-8,i.ratio.value=5,this.master.connect(i).connect(t.destination),this.noise=HM(t),this.drive.init(this),this.wind=this.loop("highpass",700,.38),this.tyre=this.loop("bandpass",345,.49),this.rain=this.loop("highpass",2800,.22),this.scuff=this.loop("bandpass",838,1.16),this.skid=this.loop("bandpass",1500,2.18),this.road=this.loop("lowpass",123,.24),this.exhaust=this.loop("bandpass",149,1.86),this.continuous=[];for(let n=0;n<7;n++){let s=t.createOscillator(),a=t.createGain();s.type=n>4?"triangle":"sine",a.gain.value=0,s.frequency.value=50,s.connect(a).connect(this.bus),s.start(),this.continuous.push({o:s,g:a})}this.spatial=t.createStereoPanner?.()||t.createGain(),this.spatial.connect(this.bus),this.patrol=this.tone("triangle",0,this.spatial),this.siren2=this.tone("sine",0,this.spatial),this.squeal=this.tone("sine",0,this.bus),this.started=!0,this.speechData.then(n=>n&&t.decodeAudioData(n)).then(n=>this.lines=n).catch(()=>{}),t.resume().catch(()=>{})}catch{this.started=!1}}loop(e,t,i){let n=this.ctx,s=n.createBufferSource(),a=n.createBiquadFilter(),o=n.createGain();return a.type=e,a.frequency.value=t,a.Q.value=i,s.buffer=this.noise,s.loop=!0,s.playbackRate.value=.64+t*12e-5,o.gain.value=0,s.connect(a).connect(o).connect(this.bus),s.start(),{s,g:o,filter:a}}tone(e,t,i){let n=this.ctx,s=n.createOscillator(),a=n.createGain();return s.type=e,a.gain.value=t,s.connect(a).connect(i),s.start(),{o:s,g:a}}adjust(e,t){this.playing=t,this.muted=!e.sound,this.started&&(this.master.gain.setTargetAtTime(e.sound?e.volume*.81:0,this.ctx.currentTime,.035),this.bus.gain.setTargetAtTime(t?1:0,this.ctx.currentTime,.032))}update(e){if(!this.started||this.muted||!this.playing)return;let t=e.p,i=t.c,n=this.ctx.currentTime,s=(T,A,_=.057)=>T.setTargetAtTime(A,n,_),a=Y(.29+t.motor*.51+t.rpm/i.red*.22),o=e.config.view===1,c=this.drive.update(t,o),l=i.ev?H(6,c.rotor):H(20,t.rpm/60),h=i.id==="ferrari458"?8:i.id==="x5"?6:i.id==="peugeot2008"?3:4,f=i.ev?[1,2.01,4,7.992,14.03,1.02,3.94]:[.5,1,h*.5,h,h*1.5,1.006,.495*h],{electric:u,inverter:d,drag:p}=c,g=i.ev?[.044*u,.024*u+.014*p,.017*d,.0058*d,.0031*d,.0073*p,.009*u]:[.093,.14,.144,.071,.038,.054,.068];for(let T=0;T<this.continuous.length;T++){let{o:A,g:_}=this.continuous[T];s(A.frequency,te(5200,l*f[T]),.023),s(_.gain,i.ev?g[T]:g[T]*a*(t.shift>0?.48:1)*(1+.04*ie(n*13)),.027)}let x=Y(t.v/60);s(this.scuff.g.gain,(t.rubbing||0)*(.104+.46*x),.028),s(this.scuff.filter.frequency,570+1430*x+106*ie(n*41)),s(this.exhaust.g.gain,i.ev?0:a*.184),s(this.exhaust.filter.frequency,Y(l*h*.44,65,600)),s(this.wind.g.gain,(.001+.062*x**1.85)*(1-.5*t.cover)*(o?.63:1)),s(this.wind.filter.frequency,420+x*1380),s(this.tyre.g.gain,(.024+x*.152)*re(0,2,t.v)*(1+t.wet*.34)),s(this.tyre.filter.frequency,310+710*x),s(this.rain.g.gain,fi[e.config.weather].rain*(.043+t.v*52e-5)*(1-.77*t.cover)),s(this.road.g.gain,(.035+x*.21)*re(0,5,t.v)),s(this.skid.g.gain,t.skid*re(2,10,t.v)*.36),s(this.squeal.g.gain,t.skid*re(4,14,t.v)*.083),s(this.squeal.o.frequency,815+ie(n*19)*45+x*142);let m=e.traffic.police,b=m?Y(1.15-B(t.s-m.s)/225)*.14:0,v=e.traffic.intercept;v&&(b=H(b,.048));let y=v?.69:m?Y((m.x-t.x)/H(3,B(m.s-t.s)*.42),-.77,.77):0;this.spatial.pan&&s(this.spatial.pan,y,.13);let M=m?Y(1+Math.sign((m.s-t.s)*t.dir)*(t.v-m.v)/338,.86,1.19):1,S=(638+468*(.5+.5*ie(n*(v?8.2:5.3))))*M;s(this.patrol.o.frequency,S),s(this.siren2.o.frequency,S*1.49),s(this.patrol.g.gain,b),s(this.siren2.g.gain,b*.37)}fx(e,t,i,n,s="sine",a=0,o=0){if(!this.started||this.muted)return;let c=this.ctx,l=c.currentTime+a,h=c.createGain(),f;if(s==="noise"){f=c.createBufferSource(),f.buffer=this.noise;let u=c.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(e,l),u.frequency.exponentialRampToValueAtTime(t,l+i),f.connect(u).connect(h)}else f=c.createOscillator(),f.type=s,f.frequency.setValueAtTime(e,l),f.frequency.exponentialRampToValueAtTime(t,l+i),f.connect(h);if(h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(n,l+.009),h.gain.exponentialRampToValueAtTime(1e-4,l+i),o&&c.createStereoPanner){let u=c.createStereoPanner();u.pan.value=o,h.connect(u).connect(this.master)}else h.connect(this.master);f.start(l),f.stop(l+i+.02)}line(e){if(!this.lines||!this.started||this.muted)return;let t=this.ctx,i=t.createBufferSource(),n=t.createGain(),s=t.createBiquadFilter(),[a,o]=u1[e];s.type="lowpass",s.frequency.value=6100,i.buffer=this.lines,n.gain.value=1.42,i.connect(s).connect(n).connect(this.bus),i.start(0,a,o-a)}horn(){for(let e of[387,478])this.fx(e,e-.7,.49,.127,"triangle")}event(e,t,i){if(!(!this.started||this.muted))if(e==="seam"){let n=Y(i.p.v/41,.12,1);this.fx(92,40,.095,.17*n,"sine"),this.fx(1100,102,.082,.165*n,"noise")}else e==="hit"?this.drive.collision(typeof t=="number"?{power:t}:t,this):e==="pass"?this.fx(1448,236,.47,.173,"noise",0,t*.8):e==="line"?((t.kind==="cut"||t.kind==="hit")&&this.horn(),i.config.voice===2&&this.line(t.id)):e==="warning"?this.fx(745,698,.18,.093):e==="tick"?this.fx(720,717,.19,.09):e==="go"?this.fx(1134,1091,.38,.12):e==="click"&&this.fx(1220,780,.05,.038)}};var VM=new Set(["KeyQ","KeyE","KeyA","KeyD","KeyS","KeyW","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"]),Gg={Escape:"escape",Enter:"confirm",KeyP:"pause",KeyC:"camera",KeyR:"reset",KeyV:"rear",KeyB:"horn",KeyM:"audio",KeyT:"tilt",KeyG:"calibrate",KeyH:"hud",KeyF:"full",KeyX:"photo"},Wg=()=>screen.orientation?.angle??window.orientation??0,Ef=class{constructor(e){this.dispatch=e,this.keys=new Set,this.pointers=new Map,this.raw=0,this.zero=0,this.active=!1,this.valid=!1,this.bank=0,this.type="",this.padButtons=[],this.lastSample=0,this.waiting=!1,addEventListener("keydown",n=>{if(!(n.ctrlKey||n.metaKey||n.altKey||n.target.matches("input,select,textarea")&&n.code!=="Escape")){if(VM.has(n.code)){if(n.code==="Space"&&n.target.matches("button:focus-visible"))return;n.preventDefault(),this.keys.add(n.code)}if(Gg[n.code]){if(n.code==="Enter"&&n.target.matches("button:focus-visible"))return;n.preventDefault(),n.repeat||e(Gg[n.code])}}}),addEventListener("keyup",n=>{this.keys.delete(n.code),n.code==="KeyV"&&e("ahead")});for(let n of document.querySelectorAll("[data-hold]")){n.addEventListener("pointerdown",a=>{a.preventDefault(),n.setPointerCapture(a.pointerId),this.pointers.set(a.pointerId,n.dataset.hold),n.classList.add("down")});let s=a=>{this.pointers.delete(a.pointerId),this.held(n.dataset.hold)||n.classList.remove("down")};n.addEventListener("pointerup",s),n.addEventListener("lostpointercapture",s),n.addEventListener("pointercancel",s),n.addEventListener("contextmenu",a=>a.preventDefault())}this.pan=0,this.looking=null;let t=document.getElementById("game");t.addEventListener("pointerdown",n=>{document.getElementById("hud").hidden||this.looking||n.target.closest("button,input,select,a,#veil,#drawer")||(this.looking={id:n.pointerId,from:n.clientX},t.setPointerCapture(n.pointerId))}),t.addEventListener("pointermove",n=>{n.pointerId===this.looking?.id&&(this.pan=Y((this.looking.from-n.clientX)/te(innerWidth,innerHeight)*2.95,-1.53,1.53))});for(let n of["pointerup","lostpointercapture","pointercancel"])t.addEventListener(n,s=>{s.pointerId===this.looking?.id&&(this.looking=null,this.pan=0)});addEventListener("blur",()=>this.reset());let i=()=>{this.valid=!1,clearTimeout(this.rotateTimer),this.active&&(this.rotateTimer=setTimeout(()=>{this.calibrate(),e("recalibrated")},470))};screen.orientation?.addEventListener?.("change",i),addEventListener("orientationchange",i),this.orientation=n=>{if(n.beta==null||n.gamma==null||!this.active)return;let s=Wg()*Math.PI/180,a=n.beta*Math.PI/180,o=n.gamma*Math.PI/180,c=Math.sin(o)*Math.cos(a),l=Math.sin(a);this.raw=Math.asin(Y(c*Math.cos(s)+l*Math.sin(s),-1,1))*180/Math.PI,this.sample("orientation")},this.motion=n=>{let s=n.accelerationIncludingGravity;if(!s||s.x==null||s.y==null||!this.active||this.type==="orientation"&&performance.now()-this.lastSample<700)return;let a=Wg()*Math.PI/180,o=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1?1:-1;this.raw=o*Math.asin(Y((s.x*Math.cos(a)-s.y*Math.sin(a))/9.81,-1,1))*180/Math.PI,this.sample("motion")},addEventListener("deviceorientation",this.orientation,!0),addEventListener("devicemotion",this.motion,!0)}held(e){for(let t of this.pointers.values())if(t===e)return!0;return!1}reset(){this.keys.clear(),this.pointers.clear(),this.bank=0,this.pan=0,this.looking=null,document.querySelectorAll(".control.down").forEach(e=>e.classList.remove("down"))}sample(e){Number.isFinite(this.raw)&&(this.type=e,this.lastSample=performance.now(),this.valid||(this.valid=!0,this.calibrate(),this.waiting&&(this.waiting=!1,clearTimeout(this.timeout),this.dispatch("motionReady"))))}calibrate(){this.zero=this.raw,this.bank=0}disable(){this.active=!1,this.valid=!1,this.waiting=!1,this.type="",clearTimeout(this.timeout),this.bank=0}async enable(){if(this.waiting)return;if(!isSecureContext||!window.DeviceOrientationEvent&&!window.DeviceMotionEvent){this.disable(),this.dispatch("motionUnavailable");return}this.waiting=!0;let e;try{typeof window.DeviceOrientationEvent?.requestPermission=="function"?e=await window.DeviceOrientationEvent.requestPermission():typeof window.DeviceMotionEvent?.requestPermission=="function"&&(e=await window.DeviceMotionEvent.requestPermission())}catch{e="denied"}if(e==="denied"){this.disable(),this.dispatch("motionDenied");return}this.active=!0,this.valid=!1,this.enabledAt=performance.now(),this.dispatch("motionWait"),this.timeout=setTimeout(()=>{!this.valid&&this.waiting&&(this.disable(),this.dispatch("motionUnavailable"))},2600)}pollPad(e,t){try{let i=this.pad=navigator.getGamepads?.().find(o=>o?.connected);if(!i)return this.padButtons.length=0,!1;let n=i.buttons,s=o=>n[o]?.pressed&&!this.padButtons[o],a;e==="home"&&!t&&(s(0)||s(9))&&(a="go"),(e==="race"||e==="countdown"||e==="pause"&&t==="pause")&&s(9)&&(a="pause"),e==="race"&&(s(3)&&(a="camera"),s(8)&&(a="reset"),s(2)&&(a="horn"));for(let o=0;o<n.length;o++)this.padButtons[o]=n[o].pressed;if(a)return this.dispatch(a),!0}catch{this.pad=null}return!1}read(e,t){let i=this.keys,n=i.has("KeyA")||i.has("ArrowLeft")||this.held("left"),a=+(i.has("KeyD")||i.has("ArrowRight")||this.held("right"))-+n,o=+(i.has("KeyW")||i.has("ArrowUp")||this.held("gas")),c=+(i.has("KeyS")||i.has("ArrowDown")||i.has("Space")||this.held("brake"));if(!a&&this.active&&this.valid){let h=this.raw-this.zero,f=oi(h)*Y((B(h)-1.95)*t/23.5);performance.now()-this.lastSample>1800&&(this.disable(),this.dispatch("motionUnavailable"),f=0),this.bank=It(this.bank,f,14,e),a=this.bank}if(this.pad){let h=this.pad.buttons,f=this.pad.axes[0]||0;B(f)>.1&&(a=oi(f)*Y((B(f)-.1)*t/.9)),o=H(o,h[7]?.value||h[0]?.value||0),c=H(c,h[6]?.value||h[1]?.value||0)}(i.has("ShiftLeft")||i.has("ShiftRight"))&&(a*=.42,o*=.48);let l=this.pan||(+i.has("KeyE")-+i.has("KeyQ"))*1.13;return{gas:o,brake:c,steer:a,look:l}}};function Fp(r,e,t){let i=new Map,n=null;r.addEventListener("pointerdown",o=>{!t()||o.target.closest("button")||(i.set(o.pointerId,[o.clientX,o.clientY]),r.setPointerCapture(o.pointerId),n=null)});let s=o=>{i.delete(o.pointerId),n=null};r.addEventListener("pointerup",s),r.addEventListener("pointercancel",s),r.addEventListener("lostpointercapture",s);function a(o){let[c,l]=e.photo?[2.3,42]:[4.45,8.4];e.radius=Y(e.radius*o,c,l)}r.addEventListener("pointermove",o=>{if(!t()||!i.has(o.pointerId))return;let[c,l]=i.get(o.pointerId);if(i.set(o.pointerId,[o.clientX,o.clientY]),i.size>1){let[h,f]=i.values(),u=H(.1,Et(h[0]-f[0],h[1]-f[1]));n!==null&&a(n/u),n=u}else e.deg+=(o.clientX-c)*.008,e.raise=Y(e.raise+(o.clientY-l)*.0023,e.photo?-.08:.018,e.photo?1.72:.72)}),r.addEventListener("wheel",o=>{t()&&(o.preventDefault(),a(Math.exp(Y(o.deltaY*.001,-.25,.25))))},{passive:!1})}var Mt=r=>document.getElementById(r),qg=()=>new Promise(r=>requestAnimationFrame(r)),Op=1/120,GM=["garage","route","mode","settings","world","help","credits"],WM=()=>!document.hidden,Bp=(r,e)=>{Mt("bootMsg").textContent=r,Mt("percent").textContent=Te(e*100)+"%",document.querySelector(".loadTrack i").style.width=100*e+"%"},zp=class{constructor(){this.state="loading",this.progress=.01,this.opt=nf(),this.time=0,(!Ot[this.opt.car]||!nn[this.opt.stage]||!Jn[this.opt.mode])&&(this.opt={...Gs}),this.preset=Mf(location.hash),this.preset&&Object.assign(this.opt,this.preset),this.hud=new vf,this.input=new Ef(e=>this.act(e)),this.audio=new Af,this.ui=new yf(this),this.sights=new Sf(this),this.review=new Qh(this),this.busy=!1,this.last=0,this.frames=0,this.accum=0,this.frame=this.frame.bind(this),document.body.classList.toggle("touch",Dr()),addEventListener("pointerdown",e=>{e.pointerType==="touch"&&document.body.classList.add("touch"),!this.audio.started&&this.opt.sound&&(this.audio.start(),this.audio.adjust(this.opt,!1))},!0),document.addEventListener("visibilitychange",()=>{this.last=performance.now(),this.input.reset(),document.hidden&&["race","countdown"].includes(this.state)&&this.pause()}),addEventListener("resize",()=>document.body.classList.toggle("touch",Dr())),Mt("view").addEventListener("webglcontextlost",e=>{e.preventDefault(),this.pause(),this.ui.notice("图形资源已暂停，正在恢复…",8e3)}),Mt("view").addEventListener("webglcontextrestored",()=>{this.ui.notice("图形资源已恢复"),this.dirty=!0})}async run(){let e=this.view=new xf(Mt("view"),Mt("weather"));await e.init(this.opt,t=>{this.progress+=t,Bp(this.progress>.75?"正在布置南北高架":this.progress>.48?"正在装配车辆":"正在载入上海南北高架",H(this.progress,parseInt(Mt("percent").textContent)*.01||0))}),this.audio.preload(),this.road=e.road,Fp(Mt("orbit"),e,()=>this.state==="home"),Fp(Mt("view"),e,()=>this.state==="photo"||this.state==="replay"),this.home(),await qg(),e.draw(this.game,.016,{menu:!0,opt:this.opt}),Bp("路面就绪",1),await qg(),this.last=performance.now(),Mt("boot").classList.add("ready"),setTimeout(()=>Mt("boot").hidden=!0,520),this.sights.fromURL(),addEventListener("hashchange",()=>{if(this.state==="sights"&&this.sights.prev==="home"&&this.sights.exit(),this.state!=="home")return;if(location.hash.startsWith("#spot/")){this.sights.fromURL();return}let t=Mf(location.hash);(t||this.preset)&&(this.preset=t,this.opt={...nf(),...t},this.home(),this.view.choose(this.opt.car,this.opt.paint).catch(()=>this.ui.notice("请在车库重新选择车型")))}),requestAnimationFrame(this.frame)}home(){this.state="home",this.ui.close(),this.ui.home(),this.input.reset(),this.audio.adjust(this.opt,!1),this.view.configure(this.opt),this.view.resetOrbit(),this.view.photo=!1,this.view.fleet.clear(),this.view.rear=!1,this.view.look=0,this.game=null,this.view.game=null,this.preview=null,this.view.showroom.p.s=8844,this.view.showroom.p.x=5.25,Mt("home").hidden=!1,Mt("hud").hidden=!0,Mt("photoTools").hidden=!0,document.body.classList.remove("orbiting"),this.last=performance.now()}async start(e=null,t=null){if(this.busy)return;this.busy=!0;let i=this.opt;this.audio.start(),this.audio.adjust(i,!1),this.input.reset(),this.ui.close();try{Mt("go").disabled=!0,await this.view.choose(i.car,i.paint);let n=e==null?i:{...i,stage:0,mode:3,police:!1,rivals:0,limit:!0,traffic:i.traffic||1,time:t?.time??i.time,weather:t?.weather??i.weather},s=this.game=new Ys(this.road,n,(a,o)=>this.event(a,o),e);this.view.setPlay(s),this.state="countdown",this.preview=null,Mt("home").hidden=!0,Mt("photoTools").hidden=!0,Mt("toast").hidden=!0,this.hud.start(s),this.hud.tilt(this.input.active),this.accum=0,this.counter=2.95,this.seconds=0,this.countVal=-1,this.last=performance.now(),this.dirty=!0}catch(n){this.home(),this.ui.notice("载入车辆失败，请重试"),console.error(n)}finally{Mt("go").disabled=!1,this.busy=!1}}pause(){["race","countdown"].includes(this.state)&&(this.input.reset(),this.audio.adjust(this.opt,!1),Mt("toast").hidden=!0,this.state="pause",this.ui.open("pause"),this.dirty=!0,this.view.rear=!1,this.view.look=0)}resume(){this.state==="pause"&&(this.ui.close(),this.state=this.counter>0?"countdown":"race",this.hud.hidden=!1,Mt("hud").hidden=!1,this.audio.start(),this.audio.adjust(this.opt,this.state==="race"),this.last=performance.now(),this.input.reset())}showPhoto(){this.state==="pause"&&(this.ui.close(),this.state="photo",this.view.photo=!0,this.view.resetOrbit(),this.view.deg=2.46,Mt("hud").hidden=!0,Mt("photoTools").hidden=!1,document.body.classList.add("orbiting"))}exitPhoto(){this.state="pause",this.view.photo=!1,Mt("photoTools").hidden=!0,Mt("hud").hidden=!1,this.dirty=!0,this.ui.open("pause"),document.body.classList.remove("orbiting")}snapshot(e=null){this.view.draw(e?.session||this.game,0,{opt:e?.opts||this.game.config});let t=e?.place.name||$n(this.game.p.s);Mt("view").toBlob(n=>{if(!n)return;let s=URL.createObjectURL(n),a=document.createElement("a");a.download="雨线-"+t+".png",a.href=s,a.click(),setTimeout(()=>URL.revokeObjectURL(s),15e3)})}event(e,t){let i=this.game;this.audio.event(e,t,i),e==="policeAdded"?this.view.fleet.ensure(t.id,2,t.paint,!0):e==="intercept"?this.ui.notice(t.name.split(" ")[0]+"入口 · 注意右侧警灯",2450):e==="finish"?(this.state="finish",this.audio.adjust(this.opt,!1),setTimeout(()=>{this.game===i&&this.state==="finish"&&(this.ui.open("finish"),Mt("hud").hidden=!0)},470)):e==="note"?this.ui.notice(t):e==="escaped"?this.ui.notice("已脱离追捕",1700):e==="split"&&i.config.mode!==3?this.ui.notice("完成 "+(t+1)*25+"%  ·  "+Rn(i.elapsed),1800):e==="limit"&&this.ui.notice("前方限速 "+t+" km/h",1600)}change(e,t,i=!1){let n=this.opt;if(e==="mode"&&t!==n.mode&&Object.assign(n,wf(t)),e==="car"&&(n.paint=0),n[e]=t,this.preset)if(e in this.preset){this.preset=Mf(Wa(n));try{history.replaceState(null,"",Wa(n))}catch{}}else nc("prefs",{...nf(),[e]:t});else nc("prefs",n);this.game&&this.state!=="home"&&(this.game.config[e]=t),i||this.audio.event("click"),this.audio.adjust(n,this.state==="race"),this.view.configure(this.game?.config||n),(e==="car"||e==="paint")&&this.view.choose(n.car,n.paint).catch(()=>this.ui.notice("车辆加载暂时失败，请重新选择")),this.ui.home(),!i&&this.ui.page&&this.ui.open(this.ui.page,!0),this.dirty=!0}act(e){if(this.state==="loading"||!this.view.ready)return;if(this.state==="replay"){this.review.act(e);return}if(this.state==="sights"){this.sights.act(e);return}if(e==="sights"){this.sights.enter();return}if(e==="copyRun"&&this.state==="home"){Vg(this);return}let t=this.ui,i=this.view,n=this.input;if(e==="confirm"&&(e=t.page?t.page==="finish"?"restart":"back":this.state==="home"?"go":this.state==="pause"?"resume":this.state==="countdown"?"skip":""),e==="escape"&&(e=this.state==="photo"?"photoExit":t.page?"back":this.state==="home"?"":"pause"),!!e){if(GM.includes(e)){(this.state==="home"||this.state==="pause"&&e==="settings")&&(t.open(e),this.audio.event("click"));return}if(e==="back"&&(this.state==="pause"?t.page==="pause"?this.resume():t.open("pause"):this.state==="finish"?this.home():t.close()),e==="go"&&this.state==="home"&&this.start(),e==="restart"&&this.game&&this.start(this.game.tourStart,this.game.config),e==="home"&&this.home(),e==="pause"&&(this.state==="pause"?this.resume():this.state==="photo"?this.exitPhoto():this.pause()),e==="resume"&&this.resume(),e==="photo"&&(this.state==="race"&&this.pause(),this.showPhoto()),e==="photoExit"&&this.exitPhoto(),e==="snapshot"&&this.state==="photo"&&this.snapshot(),e==="reset"&&this.game&&["race","pause"].includes(this.state)&&(this.game.reset(),this.state==="pause"&&this.resume()),e==="camera"&&this.game&&["countdown","race"].includes(this.state)&&(this.change("view",(this.opt.view+1)%4,!0),t.notice(bf[this.opt.view],1220)),e==="rear"&&this.game&&(i.rear=!0),e==="ahead"&&(i.rear=!1),e==="horn"&&this.state==="race"&&this.audio.horn(),e==="audio"&&(this.audio.start(),this.change("sound",!this.opt.sound)),e==="sample"&&(this.audio.start(),this.opt.sound||this.change("sound",!0),this.audio.adjust(this.opt,!0),this.audio.line(6),t.notice(fh[6],2560),setTimeout(()=>this.audio.adjust(this.opt,this.state==="race"),2790)),e==="full"&&this.full(),e==="skip"&&this.state==="countdown"&&(this.counter=.01),e==="hud"&&this.state==="race"&&!Dr()&&(this.hud.hidden=!this.hud.hidden,Mt("hud").hidden=this.hud.hidden),e==="tilt"&&(n.active?(n.disable(),this.act("touch")):n.enable()),e.startsWith("motion")||e==="touch"){let s={touch:"已切换到按键转向",motionUnavailable:"未收到倾斜数据，已切换为按键转向",motionDenied:"未获得传感器权限，请使用按键转向",motionReady:"体感已开启 · 按回正重新校准",motionWait:"请握稳手机，正在校准…"};e!=="motionWait"&&(this.hud.tilt(n.active),this.ui.home(),t.page==="settings"&&t.open("settings")),t.notice(s[e]||"")}(e==="calibrate"||e==="recalibrated")&&(n.calibrate(),t.notice("已回正",950)),e==="replay"&&this.review.enter()}}async full(){try{if(document.fullscreenElement){await document.exitFullscreen();return}let e=document.documentElement;e.requestFullscreen?await e.requestFullscreen({navigationUI:"hide"}):e.webkitRequestFullscreen?e.webkitRequestFullscreen():this.ui.notice("浏览器未提供全屏功能，可直接横屏游玩")}catch{this.ui.notice("当前窗口没有全屏权限")}}tick(e,t){if(this.input.pollPad(this.state,this.ui.page))return;if(this.state==="replay"){this.review.tick(e);return}if(this.state==="sights"){this.sights.tick(e);return}let i=this.game,n=i?.config||this.opt;if(this.state==="countdown"){this.counter-=e;let a=H(0,Math.ceil(this.counter));a!==this.countVal&&(this.countVal=a,Mt("count").hidden=!1,Mt("count").textContent=a||"GO",this.audio.event(a?"tick":"go")),this.counter<=0&&(this.state="race",this.audio.adjust(n,!0))}if(this.state==="race"){this.seconds+=e,this.seconds>.59&&(Mt("count").hidden=!0),this.accum+=e;let a=this.input.read(e,n.sensitivity);if(this.view.look=It(this.view.look,a.look,8.1,e),this.state==="race")for(;this.accum>=Op&&!i.done;)i.step(Op,a),this.accum-=Op;this.hud.update(i,this.input.bank),this.audio.update(i),this.view.adaptive(t,!1)}if(this.state==="pause"||this.state==="finish"){if(!this.dirty)return;this.dirty=!1}let s=this.state==="race"||this.state==="countdown";this.view.draw(i,e,{menu:this.state==="home",opt:n,mirror:s&&!this.hud.hidden?this.hud.mirrorRect:null})}frame(e){let t=H(1e-4,(e-this.last)/1e3);if(this.state==="home"&&t<.028){requestAnimationFrame(this.frame);return}this.last=e;let i=te(t,.103);if(WM()){this.time+=i,this.frames++;try{this.tick(i,t)}catch(n){Xg(n);return}}requestAnimationFrame(this.frame)}};function Xg(r){console.error(r),Mt("boot").hidden=!1,Mt("boot").classList.remove("ready"),Bp(/webgl/i.test(r?.message)?"图形加速不可用，请启用 WebGL 2 后重试。":"载入中断，请检查网络后再试。",0),Mt("percent").innerHTML='<button onclick="location.reload()">重试</button>'}var qM=new zp;qM.run().catch(Xg);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
